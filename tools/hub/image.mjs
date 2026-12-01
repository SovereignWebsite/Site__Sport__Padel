// Make one AI picture with OpenRouter, logging the call in docs/keeper/spend.json BEFORE it is made.
// node tools/hub/image.mjs <out.png> <purpose> <prompt>
// The key is read from OPEN_ROUTER_KEY and only ever sent to openrouter.ai; it is never printed or written.
import { readFileSync, writeFileSync } from 'node:fs';
const [out, purpose, prompt] = process.argv.slice(2);
const MODEL = process.env.IMAGE_MODEL || 'google/gemini-3.1-flash-image';
const LOG = 'docs/keeper/spend.json', CAP = 0.10;
const log = JSON.parse(readFileSync(LOG, 'utf8'));
const spent = log.calls.reduce((t, c) => t + (c.cost_usd ?? c.estimate_usd), 0);
if (spent + CAP > log.budget_usd) { console.error(`budget: ${spent.toFixed(3)} spent of ${log.budget_usd}; stopping`); process.exit(1); }
const entry = { time: new Date().toISOString(), model: MODEL, purpose, estimate_usd: CAP, cost_usd: null, file: out };
log.calls.push(entry); writeFileSync(LOG, JSON.stringify(log, null, 1) + '\n');
const r = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST',
  headers: { authorization: `Bearer ${process.env.OPEN_ROUTER_KEY}`, 'content-type': 'application/json' },
  body: JSON.stringify({ model: MODEL, modalities: ['image', 'text'], usage: { include: true }, messages: [{ role: 'user', content: prompt }] }) });
const j = await r.json();
entry.cost_usd = j.usage?.cost ?? null; entry.status = r.status;
const url = j.choices?.[0]?.message?.images?.[0]?.image_url?.url;
if (url?.startsWith('data:image/')) { writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); entry.ok = true; }
else { entry.ok = false; entry.error = String(j.error?.message || 'no image in the answer').slice(0, 200); }
writeFileSync(LOG, JSON.stringify(log, null, 1) + '\n');
console.log(entry.ok ? `ok ${out} cost ${entry.cost_usd}` : `failed: ${entry.error}`);
