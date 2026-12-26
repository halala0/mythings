import http.client
import json
import threading
import unittest
from http.server import ThreadingHTTPServer

import server


class Local3dServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.httpd = ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
        cls.port = cls.httpd.server_address[1]
        server.PORT = cls.port
        server.ALLOWED_ORIGINS.update({
            f'http://127.0.0.1:{cls.port}',
            f'http://localhost:{cls.port}',
        })
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()
        cls.httpd.server_close()

    def request(self, method, path, body=b'', headers=None):
        conn = http.client.HTTPConnection('127.0.0.1', self.port, timeout=5)
        try:
            conn.request(method, path, body=body, headers=headers or {})
            resp = conn.getresponse()
            return resp.status, dict(resp.getheaders()), resp.read()
        finally:
            conn.close()

    def test_static_path_traversal_and_secret_blocking(self):
        self.assertIsNotNone(server.resolve_static_path('/'))
        self.assertIsNotNone(server.resolve_static_path('/index.html'))
        self.assertIsNone(server.resolve_static_path('/../etc/passwd'))
        self.assertIsNone(server.resolve_static_path('/.git/HEAD'))
        self.assertIsNone(server.resolve_static_path('/local3d/server.py'))
        self.assertIsNone(server.resolve_static_path('/local3d/model.ckpt'))
        self.assertIsNone(server.resolve_static_path('/node_modules/three/package.json'))

    def test_health_and_static_endpoints(self):
        status, _, body = self.request('GET', '/health')
        self.assertEqual(status, 200)
        data = json.loads(body.decode('utf-8'))
        self.assertTrue(data['ok'])
        self.assertFalse(data['busy'])

        status, headers, body = self.request('GET', '/')
        self.assertEqual(status, 200)
        self.assertIn('text/html', headers.get('Content-Type', ''))
        self.assertIn(b'mythings', body)

        status, _, _ = self.request('GET', '/local3d/server.py')
        self.assertEqual(status, 404)

    def test_post_auth_origin_and_validation(self):
        # Missing token -> 403
        status, _, _ = self.request('POST', '/generate', b'1234', {'Origin': 'null'})
        self.assertEqual(status, 403)

        # Disallowed origin -> 403
        status, _, _ = self.request(
            'POST',
            '/generate',
            b'1234',
            {'Origin': 'https://evil.example', 'X-Mythings': server.TOKEN},
        )
        self.assertEqual(status, 403)

        # Valid token & origin, invalid image header -> 400
        status, _, _ = self.request(
            'POST',
            '/generate',
            b'not-an-image',
            {'Origin': f'http://127.0.0.1:{self.port}', 'X-Mythings': server.TOKEN},
        )
        self.assertEqual(status, 400)

        # Cancel when idle -> 200 {cancelled: false}
        status, _, body = self.request(
            'POST',
            '/cancel',
            b'',
            {'Origin': 'null', 'X-Mythings': server.TOKEN},
        )
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body.decode('utf-8')), {'cancelled': False})

    def test_sync_snapshot_roundtrip_and_auth(self):
        # Missing auth -> 403
        status, _, _ = self.request('GET', '/sync/snapshot', headers={'Origin': 'null'})
        self.assertEqual(status, 403)

        orig_file = server.SYNC_FILE
        tmp_file = server.ROOT / 'test-sync-snapshot.json'
        server.SYNC_FILE = tmp_file
        try:
            if tmp_file.exists():
                tmp_file.unlink()
            headers = {'Origin': 'null', 'X-Mythings': server.TOKEN, 'Content-Type': 'application/json'}
            status, _, _ = self.request('GET', '/sync/snapshot', headers=headers)
            self.assertEqual(status, 404)

            payload = json.dumps({'format': 'mythings-backup', 'version': 3, 'state': {'items': []}}).encode('utf-8')
            status, _, body = self.request('PUT', '/sync/snapshot', payload, headers)
            self.assertEqual(status, 200)
            self.assertTrue(json.loads(body.decode('utf-8'))['ok'])

            status, _, body = self.request('GET', '/sync/snapshot', headers=headers)
            self.assertEqual(status, 200)
            self.assertEqual(json.loads(body.decode('utf-8'))['format'], 'mythings-backup')
        finally:
            if tmp_file.exists():
                tmp_file.unlink()
            server.SYNC_FILE = orig_file


if __name__ == '__main__':
    unittest.main()
