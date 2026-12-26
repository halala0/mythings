"""Loopback-only, single-job bridge between the file-based UI and TripoSR."""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import sys, subprocess, threading, secrets

ROOT=Path(__file__).resolve().parent
HOST='127.0.0.1'
PORT=47831
TOKEN=secrets.token_hex(32)
busy=threading.Lock()

class Handler(BaseHTTPRequestHandler):
    timeout=20
    def log_message(self,*args): pass
    def allowed(self):
        return (self.path=='/generate' and self.headers.get('Host')==f'{HOST}:{PORT}'
                and self.headers.get('Origin')=='null')
    def reply(self,status,body=b''):
        self.send_response(status)
        self.send_header('Access-Control-Allow-Origin','null')
        self.send_header('Access-Control-Allow-Headers','X-Mythings, Content-Type')
        self.send_header('Access-Control-Allow-Methods','POST, OPTIONS')
        self.send_header('Access-Control-Allow-Private-Network','true')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Type','model/gltf-binary')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        if body:self.wfile.write(body)
    def do_OPTIONS(self):
        self.reply(204 if self.allowed() else 403)
    def do_POST(self):
        if not self.allowed() or not secrets.compare_digest(self.headers.get('X-Mythings',''),TOKEN):
            return self.reply(403)
        length=self.headers.get('Content-Length','')
        if not length.isdecimal() or not 0<int(length)<=12*1024*1024:return self.reply(413)
        if not busy.acquire(False):return self.reply(409)
        try:
            raw=self.rfile.read(int(length))
            if not raw.startswith((b'RIFF',b'\x89PNG',b'\xff\xd8')):return self.reply(400)
            with open(ROOT/'engine.log','ab') as log:
                result=subprocess.run([str(Path(sys.executable).with_name('python.exe')),str(ROOT/'generate.py')],
                    input=raw,stdout=subprocess.PIPE,stderr=log,timeout=240,
                    creationflags=subprocess.CREATE_NO_WINDOW)
            if result.returncode or not result.stdout.startswith(b'glTF'):return self.reply(500)
            self.reply(200,result.stdout)
        except subprocess.TimeoutExpired:self.reply(504)
        finally:busy.release()

if __name__=='__main__':
    with ThreadingHTTPServer((HOST,PORT),Handler) as server:
        (ROOT/'session.js').write_text('window.localModelKey="'+TOKEN+'"','utf8')
        server.serve_forever()
