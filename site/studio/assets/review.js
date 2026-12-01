/* Notes and approval for one version of a Padel Studio film, on a static site. After the Sovereign Web Studio's
   productions review.js (Apache-2.0, by c.productions), made smaller for padel by b.padel.studio.
   In the reader's browser it (1) checks that the files served now are this version's files (the SHA-256 digest in
   manifest.json), (2) checks each published review record's signature, and (3) makes a signed review record with a
   key kept in this browser (ECDSA P-256; the private half cannot be exported). Nothing is sent anywhere: the record is
   copied or saved, and the agent commits it to the version's reviews/ folder. */
(function () {
  'use strict';
  const enc = new TextEncoder(), b64 = (u8) => btoa(String.fromCharCode(...u8)), unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = async (buf) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' };
  const el = Padel.el;
  async function digestOf(manifest) {
    const lines = [], differ = [];
    for (const f of manifest.files) { const r = await fetch('/' + f.path, { cache: 'no-store' }); const h = await hex(await r.arrayBuffer()); if (h !== f.sha256) differ.push(f.path); lines.push(`${h}  ${f.path}\n`); }
    return { digest: await hex(enc.encode(lines.join(''))), differ };
  }
  const idb = () => new Promise((ok, no) => { const r = indexedDB.open('padel-studio-review', 1); r.onupgradeneeded = () => r.result.createObjectStore('keys'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  async function myKey() {
    const db = await idb(); const got = await new Promise((ok, no) => { const r = db.transaction('keys').objectStore('keys').get('me'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    if (got) return got;
    const pair = await crypto.subtle.generateKey(ALG, false, ['sign', 'verify']);
    await new Promise((ok, no) => { const t = db.transaction('keys', 'readwrite'); t.objectStore('keys').put(pair, 'me'); t.oncomplete = ok; t.onerror = () => no(t.error); });
    return pair;
  }
  async function verify(rec) { // a published record: its key file holds raw_p256
    const k = await (await fetch(rec.key)).json(); const key = await crypto.subtle.importKey('raw', unb64(k.raw_p256), ALG, false, ['verify']);
    return { ok: await crypto.subtle.verify(SIG, key, unb64(rec.signature), enc.encode(rec.payload)), who: k.person || rec.key };
  }
  async function mount(root) {
    const base = root.dataset.version; // e.g. /studio/films/hub-trailer/v0.2/
    const manifest = await (await fetch(base + 'manifest.json', { cache: 'no-store' })).json();
    const check = el('p', { class: 'status' }, 'Checking that the files you are watching are this version’s files.');
    const name = el('input', { type: 'text', id: 'rv-name', autocomplete: 'name', required: '' });
    const dec = el('select', { id: 'rv-dec' }, el('option', { value: 'notes' }, 'Notes for the next version'), el('option', { value: 'approve' }, 'Approve this exact version'));
    const notes = el('textarea', { id: 'rv-notes', rows: '5', placeholder: 'One note per line. Start a line with a scene id and a colon to tie it to a scene, e.g. "hub: shorter".' });
    const msg = el('p', { class: 'status', role: 'status' }); const out = el('textarea', { id: 'rv-out', rows: '6', readonly: '' }); const pub = el('textarea', { id: 'rv-pub', rows: '4', readonly: '' });
    const outWrap = el('div', { hidden: '' }, el('label', { for: 'rv-out' }, 'Your signed record'), out, el('label', { for: 'rv-pub' }, 'Your public key (once)'), pub,
      el('p', {}, el('button', { type: 'button', onclick: () => Padel.download(new Blob([out.value + '\n'], { type: 'application/json' }), `review-${manifest.production}-${manifest.version}.json`) }, 'Save the record')));
    const form = el('form', { class: 'panel' },
      el('h2', {}, `Notes and approval for ${manifest.version}`), check,
      el('div', { class: 'row' }, el('label', { for: 'rv-name' }, 'Your name'), name, el('label', { for: 'rv-dec' }, 'Decision'), dec),
      el('label', { for: 'rv-notes' }, 'Notes'), notes,
      el('p', {}, el('button', { type: 'submit', class: 'primary' }, 'Sign in this browser')), msg, outWrap);
    root.append(form);
    const scenes = (await (await fetch(base + 'scenes.json')).json()).scenes.map((s) => s.id);
    const listing = el('ul', { class: 'plain' }); root.append(el('h3', {}, 'Reviews of this version'), listing);
    try { const recs = await (await fetch(base + 'reviews.json', { cache: 'no-store' })).json();
      if (!recs.length) listing.append(el('li', { class: 'muted' }, 'None yet.'));
      for (const r of recs) { const p = JSON.parse(r.payload); const v = await verify(r).catch(() => ({ ok: false, who: '?' })); listing.append(el('li', {}, `${p.reviewer}, ${p.signed_at.slice(0, 16).replace('T', ' ')}: ${p.decision === 'approve' ? 'approved' : 'notes'}${p.digest === manifest.digest ? '' : ' (for other files)'} · signature ${v.ok ? 'checks' : 'does not check'}`)); }
    } catch (e) { listing.append(el('li', { class: 'muted' }, 'None yet.')); }
    let same = false; const checked = digestOf(manifest).then((r) => { same = r.digest === manifest.digest; check.textContent = same ? `These are this version’s files: digest ${manifest.digest.slice(0, 12)}… checks.` : `Not the version’s files (${r.differ.join(', ')} differ). Reload before signing.`; }).catch((e) => { check.textContent = `The files could not be checked: ${e.message}`; });
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); msg.textContent = 'Checking the files.'; await checked; if (!same) { msg.textContent = 'Not signed: the files are not this version’s.'; return; }
      try {
        const pair = await myKey(), raw = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)), fp = (await hex(raw)).slice(0, 16);
        const who = name.value.trim(), slug = who.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'reviewer';
        const comments = notes.value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const m = l.match(/^([a-z0-9-]{2,30}):\s*(.+)$/); return m && scenes.includes(m[1]) ? { scene: m[1], text: m[2] } : { text: l }; });
        const payload = JSON.stringify({ type: 'review', production: manifest.production, version: manifest.version, digest: manifest.digest, decision: dec.value, comments, reviewer: who, role: 'person', signed_at: new Date().toISOString() });
        const signature = b64(new Uint8Array(await crypto.subtle.sign(SIG, pair.privateKey, enc.encode(payload))));
        out.value = JSON.stringify({ payload, alg: 'ECDSA-P256-SHA256', signature, key: `/keys/people/${slug}.json` }, null, 1);
        pub.value = JSON.stringify({ person: who, status: 'proposed', fingerprint: `sha256:${fp}`, raw_p256: b64(raw), how: 'Made in the reviewer’s own browser (WebCrypto, P-256) by the Padel Studio review form. The private half cannot be exported. Only the public half is here.' }, null, 1);
        outWrap.hidden = false; msg.textContent = `Signed in this browser with your key ${fp}. Nothing was sent. Give the record (and, the first time, the public key) to the studio's agent, which commits it to this version's reviews.`;
      } catch (err) { msg.textContent = `Could not sign: ${err.message}`; }
    });
  }
  window.Padel.review = { mount };
  for (const r of document.querySelectorAll('[data-review]')) mount(r).catch((e) => { r.textContent = 'The review form could not load: ' + e.message; });
})();
