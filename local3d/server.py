"""Loopback-only static & single-job TripoSR server for mythings."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import atexit
import hashlib
import datetime
import json
import mimetypes
import os
import secrets
import subprocess
import sys
import threading
import time
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent
PROJECT_ROOT = ROOT.parent.resolve()
HOST = os.environ.get('MYTHINGS_BIND', '127.0.0.1')
PORT = int(os.environ.get('MYTHINGS_PORT', '47831'))
TOKEN = secrets.token_hex(32)
SYNC_KEY = os.environ.get('MYTHINGS_SYNC_KEY', '').strip()
sync_lock = threading.Lock()
SYNC_FILE = ROOT / 'sync-snapshot.json'
MAX_LOG_BYTES = 2 * 1024 * 1024
MAX_SYNC_BYTES = 50 * 1024 * 1024

ALLOWED_ORIGINS = {
    'null',
    f'http://127.0.0.1:{PORT}',
    f'http://localhost:{PORT}',
}

BLOCKED_PREFIXES = (
    '.git',
    'node_modules',
    'local3d',
    '__pycache__',
)

BLOCKED_SUFFIXES = ('.ckpt', '.zip', '.log', '.old', '.tmp', '.part', '.py', '.cmd', '.cjs')

busy = threading.Lock()
state_lock = threading.Lock()
job_state = {
    'busy': False,
    'stage': 'idle',
    'started': 0.0,
    'proc': None,
    'cancelled': False,
}


def resolve_python_executable():
    exe = Path(sys.executable)
    if sys.platform == 'win32' and exe.name.lower() == 'pythonw.exe':
        candidate = exe.with_name('python.exe')
        if candidate.exists():
            return str(candidate)
    return str(exe)


def append_log(message):
    log_path = ROOT / 'engine.log'
    try:
        if log_path.exists() and log_path.stat().st_size > MAX_LOG_BYTES:
            backup = ROOT / 'engine.log.old'
            if backup.exists():
                backup.unlink()
            log_path.rename(backup)
        stamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        with open(log_path, 'a', encoding='utf-8', errors='replace') as f:
            f.write(f'[{stamp}] {message.rstrip()}\n')
    except OSError:
        pass


def resolve_static_path(request_path):
    parsed = urlparse(request_path)
    rel = unquote(parsed.path).lstrip('/')
    if not rel:
        rel = 'index.html'
    norm = rel.replace('\\', '/')
    if '..' in norm.split('/'):
        return None
    for prefix in BLOCKED_PREFIXES:
        if norm == prefix or norm.startswith(prefix + '/'):
            return None
    if norm == 'local3d/sync-snapshot.json':
        return None
    if norm.lower().endswith(BLOCKED_SUFFIXES):
        return None
    target = (PROJECT_ROOT / norm).resolve()
    try:
        target.relative_to(PROJECT_ROOT)
    except ValueError:
        return None
    if not target.is_file():
        return None
    return target


def cleanup_session():
    session_file = ROOT / 'session.js'
    try:
        if session_file.exists():
            session_file.unlink()
    except OSError:
        pass


def snapshot_etag(data):
    return '"' + hashlib.sha256(data).hexdigest() + '"'


class Handler(BaseHTTPRequestHandler):
    timeout = 30

    def log_message(self, *args):
        pass

    def _cors_origin(self):
        origin = self.headers.get('Origin')
        if origin in ALLOWED_ORIGINS:
            return origin
        host = self.headers.get('Host', '')
        if HOST == '0.0.0.0' and host and origin == f'http://{host}':
            return origin
        return None

    def _is_loopback_client(self):
        client_ip = (self.client_address[0] if self.client_address else '') or ''
        return client_ip in ('127.0.0.1', '::1', '::ffff:127.0.0.1')

    def _is_loopback_host(self):
        host = self.headers.get('Host', '')
        return host in (f'127.0.0.1:{PORT}', f'localhost:{PORT}')

    def _session_js_allowed(self):
        if not self._is_loopback_client() or not self._is_loopback_host():
            return False
        fetch_site = (self.headers.get('Sec-Fetch-Site') or '').strip().lower()
        if fetch_site and fetch_site not in ('same-origin', 'none'):
            return False
        referer = (self.headers.get('Referer') or '').strip()
        if referer and not (
            referer.startswith(f'http://127.0.0.1:{PORT}/')
            or referer.startswith(f'http://localhost:{PORT}/')
        ):
            return False
        origin = self.headers.get('Origin')
        if origin is not None and origin not in (f'http://127.0.0.1:{PORT}', f'http://localhost:{PORT}'):
            return False
        return True

    def _host_allowed(self):
        host = self.headers.get('Host', '')
        if HOST == '0.0.0.0' and host.endswith(f':{PORT}'):
            return True
        return self._is_loopback_host()

    def _api_origin_allowed(self):
        origin = self.headers.get('Origin')
        return self._host_allowed() and (origin is None or self._cors_origin() is not None)

    def _has_valid_token(self):
        return secrets.compare_digest(self.headers.get('X-Mythings', ''), TOKEN)

    def _has_sync_auth(self):
        if self._has_valid_token():
            return True
        auth = self.headers.get('Authorization', '')
        if SYNC_KEY and auth.startswith('Bearer '):
            return secrets.compare_digest(auth[7:].strip(), SYNC_KEY)
        return False

    def reply(self, status, body=b'', content_type='application/octet-stream', extra_headers=None):
        self.send_response(status)
        origin = self._cors_origin()
        if origin is not None:
            self.send_header('Access-Control-Allow-Origin', origin)
            self.send_header('Vary', 'Origin')
        self.send_header('Access-Control-Allow-Headers', 'X-Mythings, Authorization, Content-Type, If-Match, If-None-Match')
        self.send_header('Access-Control-Expose-Headers', 'ETag')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS')
        self.send_header('Access-Control-Allow-Private-Network', 'true')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(body)))
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        if body:
            self.wfile.write(body)

    def reply_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.reply(status, data, 'application/json; charset=utf-8')

    def do_OPTIONS(self):
        if self._api_origin_allowed() and self.path in (
            '/generate',
            '/cancel',
            '/shutdown',
            '/health',
            '/status',
            '/sync/snapshot',
        ):
            self.reply(204)
        else:
            self.reply(403)

    def do_GET(self):
        if not self._host_allowed():
            return self.reply(403)

        path = urlparse(self.path).path
        if path == '/local3d/session.js':
            if not self._session_js_allowed():
                return self.reply(403)
            body = f'window.localModelKey="{TOKEN}"\n'.encode('utf-8')
            return self.reply(
                200,
                body,
                'text/javascript; charset=utf-8',
                {
                    'Cross-Origin-Resource-Policy': 'same-origin',
                    'X-Content-Type-Options': 'nosniff',
                },
            )

        if path == '/sync/snapshot':
            if not self._api_origin_allowed() or not self._has_sync_auth():
                return self.reply(403)
            try:
                with sync_lock:
                    if not SYNC_FILE.is_file():
                        return self.reply(404, b'', 'application/json; charset=utf-8')
                    data = SYNC_FILE.read_bytes()
                return self.reply(200, data, 'application/json; charset=utf-8', {'ETag': snapshot_etag(data)})
            except OSError:
                return self.reply(500)

        if path in ('/health', '/status'):
            with state_lock:
                elapsed = round(time.time() - job_state['started'], 1) if job_state['busy'] else 0.0
                payload = {
                    'ok': True,
                    'busy': job_state['busy'],
                    'stage': job_state['stage'],
                    'elapsed': elapsed,
                    'pid': os.getpid(),
                }
            return self.reply_json(200, payload)

        target = resolve_static_path(self.path)
        if not target:
            return self.reply(404, b'Not Found', 'text/plain; charset=utf-8')

        ctype, _ = mimetypes.guess_type(str(target))
        if target.suffix == '.js':
            ctype = 'text/javascript; charset=utf-8'
        elif target.suffix == '.css':
            ctype = 'text/css; charset=utf-8'
        elif target.suffix == '.html':
            ctype = 'text/html; charset=utf-8'
        elif target.suffix == '.webmanifest':
            ctype = 'application/manifest+json; charset=utf-8'
        elif target.suffix == '.svg':
            ctype = 'image/svg+xml'
        elif not ctype:
            ctype = 'application/octet-stream'

        try:
            data = target.read_bytes()
        except OSError:
            return self.reply(500)
        self.reply(200, data, ctype)

    def do_PUT(self):
        path = urlparse(self.path).path
        if path != '/sync/snapshot':
            return self.reply(404)
        if not self._api_origin_allowed() or not self._has_sync_auth():
            return self.reply(403)
        length = self.headers.get('Content-Length', '')
        if not length.isdecimal() or not 0 < int(length) <= MAX_SYNC_BYTES:
            return self.reply(413)
        raw = self.rfile.read(int(length))
        try:
            parsed = json.loads(raw.decode('utf-8'))
            if not isinstance(parsed, dict) or parsed.get('format') != 'mythings-backup':
                return self.reply(400)
        except (UnicodeDecodeError, json.JSONDecodeError):
            return self.reply(400)

        try:
            with sync_lock:
                expected = self.headers.get('If-Match')
                if self.headers.get('If-None-Match') == '*' and SYNC_FILE.exists():
                    return self.reply(412)
                if expected and (not SYNC_FILE.exists() or snapshot_etag(SYNC_FILE.read_bytes()) != expected):
                    return self.reply(412)
                tmp = SYNC_FILE.with_suffix('.tmp')
                tmp.write_bytes(raw)
                for attempt in range(5):
                    try:
                        tmp.replace(SYNC_FILE)
                        break
                    except PermissionError:
                        if attempt == 4:
                            raise
                        time.sleep(0.02 * (attempt + 1))
            return self.reply_json(200, {'ok': True, 'bytes': len(raw)})
        except OSError:
            return self.reply(500)

    def do_POST(self):
        path = urlparse(self.path).path
        if not self._api_origin_allowed() or not self._has_valid_token():
            return self.reply(403)

        if path == '/cancel':
            with state_lock:
                proc = job_state['proc']
                if proc and proc.poll() is None:
                    job_state['cancelled'] = True
                    job_state['stage'] = 'cancelling'
                    try:
                        proc.terminate()
                    except OSError:
                        pass
                    return self.reply_json(200, {'cancelled': True})
            return self.reply_json(200, {'cancelled': False})

        if path == '/shutdown':
            self.reply_json(200, {'ok': True})
            threading.Thread(target=self.server.shutdown, daemon=True).start()
            return

        if path != '/generate':
            return self.reply(404)

        length = self.headers.get('Content-Length', '')
        if not length.isdecimal() or not 0 < int(length) <= 12 * 1024 * 1024:
            return self.reply(413)
        if not busy.acquire(False):
            return self.reply(409)

        try:
            raw = self.rfile.read(int(length))
            if not raw.startswith((b'RIFF', b'\x89PNG', b'\xff\xd8')):
                return self.reply(400)

            kwargs = {}
            if sys.platform == 'win32':
                kwargs['creationflags'] = subprocess.CREATE_NO_WINDOW

            proc = subprocess.Popen(
                [resolve_python_executable(), str(ROOT / 'generate.py')],
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                **kwargs,
            )

            with state_lock:
                job_state['busy'] = True
                job_state['stage'] = 'starting'
                job_state['started'] = time.time()
                job_state['proc'] = proc
                job_state['cancelled'] = False

            def read_stderr():
                for raw_line in iter(proc.stderr.readline, b''):
                    line = raw_line.decode('utf-8', errors='replace').strip()
                    if not line:
                        continue
                    if line.startswith('[stage] '):
                        with state_lock:
                            job_state['stage'] = line[len('[stage] '):].strip()
                    append_log(line)

            stderr_thread = threading.Thread(target=read_stderr, daemon=True)
            stderr_thread.start()

            try:
                proc.stdin.write(raw)
                proc.stdin.close()
            except OSError:
                pass

            stdout_chunks = []

            def read_stdout():
                stdout_chunks.append(proc.stdout.read())

            stdout_thread = threading.Thread(target=read_stdout, daemon=True)
            stdout_thread.start()

            try:
                proc.wait(timeout=240)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait()
                append_log('ERROR: TripoSR generation timed out after 240s')
                return self.reply(504)

            stderr_thread.join(timeout=2)
            stdout_thread.join(timeout=2)
            out_bytes = b''.join(stdout_chunks)

            with state_lock:
                was_cancelled = job_state['cancelled']

            if was_cancelled:
                return self.reply(499)
            if proc.returncode or not out_bytes.startswith(b'glTF'):
                return self.reply(500)
            self.reply(200, out_bytes, 'model/gltf-binary')
        finally:
            with state_lock:
                job_state['busy'] = False
                job_state['stage'] = 'idle'
                job_state['started'] = 0.0
                job_state['proc'] = None
                job_state['cancelled'] = False
            busy.release()


def run_server():
    atexit.register(cleanup_session)
    with ThreadingHTTPServer((HOST, PORT), Handler) as server:
        (ROOT / 'session.js').write_text(f'window.localModelKey="{TOKEN}"\n', 'utf-8')
        append_log(f'mythings local3d server started on http://{HOST}:{PORT}')
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
        finally:
            cleanup_session()
            append_log('mythings local3d server stopped')


if __name__ == '__main__':
    run_server()
