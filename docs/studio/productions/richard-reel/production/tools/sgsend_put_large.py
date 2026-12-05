#!/usr/bin/env python3
"""sgsend_put.py for large files: the same encryption and token scheme (PBKDF2 of the token, AES-GCM, SGMETA header),
but the encrypted bytes go straight to S3 through /api/presigned/upload-url, so the API's request-size cap does not apply.
  SG_SEND_ACCESS_TOKEN=... python3 -I sgsend_put_large.py FILE   -> prints the token (opens with sgsend_get.py)"""
import hashlib, json, os, secrets, struct, sys, urllib.request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
API = 'https://dev.send.sgraph.ai'
path = sys.argv[1]; token = 'rb-' + secrets.token_urlsafe(18); tid = hashlib.sha256(token.encode()).hexdigest()[:12]
meta = json.dumps({'filename': os.path.basename(path)}).encode()
plain = b'SGMETA' + struct.pack('>I', len(meta)) + meta + open(path, 'rb').read()
key = hashlib.pbkdf2_hmac('sha256', token.encode(), b'sgraph-send-v1', 600000, 32); iv = secrets.token_bytes(12)
payload = iv + AESGCM(key).encrypt(iv, plain, None)
h = {'x-sgraph-access-token': os.environ['SG_SEND_ACCESS_TOKEN']}
def call(url, data=None, ctype=None, method='POST'):
    req = urllib.request.Request(f'{API}{url}', data=data, method=method, headers={**h, **({'Content-Type': ctype} if ctype else {})})
    return urllib.request.urlopen(req, timeout=600).read()
call('/api/transfers/create', json.dumps({'file_size_bytes': len(payload), 'content_type_hint': 'application/octet-stream', 'transfer_id': tid}).encode(), 'application/json')
up = json.loads(call(f'/api/presigned/upload-url/{tid}', method='GET'))
url = up.get('upload_url') or up.get('url')
if not url: sys.exit('no upload url in reply: keys ' + ','.join(up.keys()))
urllib.request.urlopen(urllib.request.Request(url, data=payload, method='PUT', headers={'Content-Type': 'application/octet-stream'}), timeout=1200).read()
call(f'/api/transfers/complete/{tid}')
print(token)
