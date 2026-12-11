"""Isolated reproduction of a v0.8.1 -> current upgrade; serves no real saves."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json, mimetypes, subprocess

ROOT = Path(__file__).resolve().parent.parent
OLD = '3280eae5e960271798ffa06c10e83dbaf53f815b'
mode = 'old'
counts = {'old': 0, 'current': 0}
public = {p.relative_to(ROOT/'game').as_posix() for p in (ROOT/'game').rglob('*') if p.is_file() and p.suffix in ('.js','.css','.html','.png','.svg','.webmanifest')}

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args): pass
    def send(self, data, kind='application/json', status=200):
        self.send_response(status)
        self.send_header('Content-Type', kind)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        try: self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError): pass
    def do_POST(self):
        global mode
        if self.path not in ('/test-mode/old','/test-mode/current','/test-mode/failed-asset'):
            self.send(b'{}',status=404);return
        mode=self.path.rsplit('/',1)[1]
        if mode=='old':counts.update(old=0,current=0)
        self.send(json.dumps({'mode':mode}).encode())
    def do_GET(self):
        path=unquote(urlsplit(self.path).path)
        if path=='/tests/offline-upgrade.html':
            self.send((ROOT/'tests/offline-upgrade.html').read_bytes(),'text/html; charset=utf-8');return
        if path=='/test-counts':
            self.send(json.dumps(counts).encode());return
        if path=='/test-state':
            script="const L=require('./game/life');const s=L.create(Date.now());s.avatar.kind='original';s.preferences.name='升级验证伙伴';L.addFragment(s,'升级验证：这一颗梦种不能丢',s.lastAdvancedAt);console.log(JSON.stringify(s));"
            self.send(subprocess.check_output(['node','-e',script],cwd=ROOT));return
        if not path.startswith('/game/') or path[6:] not in public:
            self.send(b'{}',status=404);return
        relative=path[6:];version='old' if mode=='old' else 'current'
        if mode=='failed-asset' and relative=='assets/residents-v2.png':
            self.send(b'test network failure',status=503);return
        try:
            data=subprocess.check_output(['git','show',OLD+':game/'+relative],cwd=ROOT,stderr=subprocess.DEVNULL) if version=='old' else (ROOT/'game'/relative).read_bytes()
        except (subprocess.CalledProcessError,FileNotFoundError):
            self.send(b'{}',status=404);return
        counts[version]+=len(data)
        kind=mimetypes.guess_type(relative)[0] or 'application/octet-stream'
        if relative.endswith('.js'):kind='application/javascript'
        self.send(data,kind)

if __name__=='__main__':
    ThreadingHTTPServer(('127.0.0.1',18767),Handler).serve_forever()
