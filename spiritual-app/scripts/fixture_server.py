"""Loopback-only deterministic v2 guest server for the CI Android exercise.

Uses this checkout's actual content, no AWS connection or server credentials.
The test process controls faults in memory. There is no remote control route.
"""
from __future__ import annotations
from contextlib import contextmanager
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
from pathlib import Path
from hashlib import sha256
from threading import Thread
import json
import re
import time

ROOT=Path(__file__).resolve().parents[1]/'dist/v2'
PORT=18948
TOKEN='A'*43

class Edition:
    def __init__(self):
        self.manifest=(ROOT/'manifest.json').read_bytes()
        self.digest=sha256(self.manifest).hexdigest()
        assert json.loads((ROOT/'seed.json').read_text(encoding='utf8'))['digest']==self.digest
        self.chunks={x['sha256']:x['bytes'] for x in json.loads(self.manifest)['chunks'].values()}
        self.mode='corrupt-manifest'
        self.events=[]
        self.bytes=0

    def object(self,key):
        if key==self.digest:return self.manifest
        if key=='0'*64:return b'!' + self.manifest[1:]
        if key not in self.chunks:return None
        data=(ROOT/'objects'/(key+'.json')).read_bytes()
        assert len(data)==self.chunks[key] and sha256(data).hexdigest()==key
        return data

    def request(self,method,path,token):
        mode=self.mode
        self.events.append((mode,path.split('/')[2] if path.startswith('/v2/') else 'unknown'))
        if mode=='outage':return 503,{}
        if method=='POST' and path=='/v2/access':return 200,dict(token=TOKEN,ttl=900)
        if token!='Bearer '+TOKEN:return 401,{}
        if method!='GET':return 405,{}
        if path=='/v2/teaching':
            return 200,dict(sha256='0'*64 if mode=='corrupt-manifest' else self.digest,bytes=len(self.manifest))
        m=re.fullmatch('/v2/objects/([0-9a-f]{64})',path)
        if not m:return 404,{}
        if mode=='expired':
            self.mode='ok'
            return 401,{}
        body=self.object(m[1])
        if body is None or mode=='missing':return 404,{}
        if mode=='slow':time.sleep(3)
        if mode=='damaged':body=body[:-1]+b'!'
        self.bytes+=len(body)
        return 200,body

    def report(self):
        for pair in [('corrupt-manifest','objects'),('missing','objects'),('damaged','objects'),
                     ('slow','objects'),('outage','access'),('expired','objects'),('ok','access')]:
            assert pair in self.events,pair
        assert 0<self.bytes<2*1024*1024
        print('Test channel requests',len(self.events),'including retries. Object bytes',self.bytes,flush=True)

@contextmanager
def fixture(phone):
    edition=Edition()
    class Handler(BaseHTTPRequestHandler):
        def serve(self):
            if self.command=='POST':
                n=int(self.headers.get('Content-Length','0'))
                if not 0<=n<=1024 or self.rfile.read(n)!=b'{}':self.send_error(400);return
            if self.headers.get('Cache-Control')!='no-store':self.send_error(400);return
            status,body=edition.request(self.command,self.path,self.headers.get('Authorization'))
            if not isinstance(body,bytes):body=json.dumps(body).encode()
            self.send_response(status)
            self.send_header('Content-Type','application/json')
            self.send_header('Content-Length',str(len(body)))
            self.send_header('Cache-Control','no-store')
            self.end_headers()
            self.wfile.write(body)
        do_GET=serve
        do_POST=serve
        def log_message(self,*args):pass
    with ThreadingHTTPServer(('127.0.0.1',PORT),Handler) as server:
        port='tcp:'+str(PORT)
        phone.adb('reverse','--no-rebind',port,port)
        worker=Thread(target=server.serve_forever,daemon=True)
        worker.start()
        try:
            yield edition
        finally:
            server.shutdown()
            worker.join()
            phone.adb('reverse','--remove',port)
