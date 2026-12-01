"""Write site/studio/data/media-vault.json from the studio's media vault: each file's object ids (parts in order).
Run inside the vault's clone: python3 <repo>/docs/studio/vault-manifest.py <repo>/site/studio/data/media-vault.json
The read key is read from ~/.sw-secret/read-key-hex.txt and published on purpose: the vault holds only public files."""
import json, os, re, subprocess, sys
out = subprocess.run(['sgit', 'inspect', 'tree'], capture_output=True, text=True).stdout.splitlines()
files = {}
for line in out:
    p = line.split()
    if len(p) != 3 or not p[0].startswith('obj-'): continue
    oid, size, path = p
    m = re.match(r'(.*)\.part-(\d+)$', path)
    key = m.group(1) if m else path
    f = files.setdefault(key, {'parts': [], 'size': 0})
    f['parts'].append(oid); f['size'] += int(size)
d = {'about': 'The Padel Studio media vault: public files too big for this repository (MediaPipe Tasks Vision 1.2.3 and its pose landmarker lite model, by Google, Apache-2.0; AI-made demo clips), kept encrypted in an sgit vault and read straight from it in the browser. The read key is published on purpose: these files are public. Files over 3 MB are stored as numbered parts.',
     'vault': 'ml9r769y', 'server': 'https://dev.send.sgraph.ai',
     'read_key': open(os.path.expanduser('~/.sw-secret/read-key-hex.txt')).read().strip(), 'files': files}
json.dump(d, open(sys.argv[1], 'w'), indent=1); print(len(files), 'files')
