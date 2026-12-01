/* Read files straight from an sgit vault in the browser, like a CDN that only holds ciphertext.
   Each object is fetched from the vault server's read route and decrypted here with the read key
   (AES-256-GCM, the sgit envelope; "\0sgz1" objects are deflated before encryption). Files over 3 MB
   are stored as numbered parts and joined in order. Made by b.padel.studio. Apache-2.0, after the
   Factory's gate-template open.js. */
(function () {
  'use strict';
  const MAGIC = [0x00, 0x73, 0x67, 0x7a, 0x31];
  const hex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  async function inflate(bytes) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); }
  async function decryptor(keyHex) {
    const key = await crypto.subtle.importKey('raw', hex(keyHex), 'AES-GCM', false, ['decrypt']);
    const gcm = async (d) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, key, d.subarray(12)));
    return async (d) => {
      if (d.length > 17 && MAGIC.every((x, i) => d[i] === x)) { try { return await inflate(await gcm(d.subarray(5))); } catch (e) { /* an ordinary object whose iv starts with the magic */ } }
      return gcm(d);
    };
  }
  // open(manifestUrl) -> { get(path, onProgress) -> Uint8Array, url(path, type) -> blob: URL }
  async function open(manifestUrl) {
    const m = await (await fetch(manifestUrl)).json();
    const dec = await decryptor(m.read_key); const cache = new Map();
    async function readObject(oid) {
      const r = await fetch(`${m.server}/api/vault/read/${m.vault}/${encodeURIComponent('bare/data/' + oid)}`);
      if (!r.ok) throw new Error(`The vault answered ${r.status} for a part of a file.`);
      return dec(new Uint8Array(await r.arrayBuffer()));
    }
    async function get(path, onProgress) {
      if (cache.has(path)) return cache.get(path);
      const f = m.files[path]; if (!f) throw new Error(`${path} is not in the vault.`);
      let done = 0; const parts = await Promise.all(f.parts.map(async (oid) => { const b = await readObject(oid); done += b.length; if (onProgress) onProgress(done, f.size); return b; }));
      const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
      cache.set(path, out); return out;
    }
    async function url(path, type, onProgress) { return URL.createObjectURL(new Blob([await get(path, onProgress)], { type: type || 'application/octet-stream' })); }
    return { manifest: m, get, url };
  }
  window.Padel = window.Padel || {}; window.Padel.vault = { open };
})();
