// The shared board of Shitbox (tabel.js), a Vercel function. GET gives the board, POST { nimi, tehtud: { 1: [ids] }, punktid: { 1: points } } adds what one player has done and gives the board back.
// Stored in Upstash Redis over REST: one hash shitbox:tabel, one field per player (the nickname in lower case). Nothing is taken away: done missions add up, the best points stay.
// There are no passwords, so: only missions of the game count, points have a ceiling, the five friends always fit, others get MAHUB places and one address can add UUSI new names a day.
const crypto = require('crypto');
const VOTI = 'shitbox:tabel', LEVELID = [1, 2, 3, 4, 5], ID = /^[a-z0-9_-]{1,40}$/, SOBRAD = ['torja', 'alx', 'boge', 'kak', 'kerb'], MAHUB = 50, UUSI = 10, PUNKTE = 100000, KEHA = 65536;
// the list of missions of the game is written for the browser, so it gets a window while it is read
const KAVA = (() => { const oli = globalThis.window; globalThis.window = {}; try { require('../tabel-kava.js'); return globalThis.window.TABEL_KAVA; } finally { if (oli === undefined) delete globalThis.window; else globalThis.window = oli; } })();
const ON = Object.fromEntries(LEVELID.map(l => [l, new Set((KAVA?.[l] || []).map(q => q[0]))]));
// the same rule as in tabel.js
const nimi = s => { s = typeof s == 'string' ? s.normalize('NFC').replace(/\s+/g, ' ').trim() : ''; return /^[a-zõäöüšž0-9 ]{2,12}$/i.test(s) ? s : ''; };
const puhas = r => { const o = { tehtud: {}, punktid: {} }; for (const l of LEVELID) { const t = r?.tehtud?.[l], p = Math.floor(r?.punktid?.[l]); if (Array.isArray(t)) o.tehtud[l] = [...new Set(t.filter(i => typeof i == 'string' && ID.test(i)))].slice(0, 1000); if (p > 0) o.punktid[l] = Math.min(p, PUNKTE); } return o; };
const liida = (a, b) => { const o = puhas(a), q = puhas(b); for (const l of LEVELID) { if (q.tehtud[l]) o.tehtud[l] = [...new Set([...o.tehtud[l] || [], ...q.tehtud[l]])].slice(0, 1000); if (q.punktid[l] > (o.punktid[l] || 0)) o.punktid[l] = q.punktid[l]; } return o; };

// on Vercel req.body is already read, and reading it throws when it is broken JSON
async function keha(req) {
  const suur = Object.assign(Error('liiga suur'), { kood: 413 }); if (+req.headers['content-length'] > KEHA) throw suur;
  let b = req.body; if (b === undefined && !req.readableEnded) { const t = []; let n = 0; for await (const c of req) if ((n += c.length) <= KEHA) t.push(c); if (n > KEHA) throw suur; b = Buffer.concat(t); }
  if (typeof b != 'string' && !Buffer.isBuffer(b)) b = JSON.stringify(b ?? null);
  if (Buffer.byteLength(b) > KEHA) throw suur; return JSON.parse(String(b));
}

module.exports = async (req, res) => {
  for (const [k, v] of [['Access-Control-Allow-Origin', '*'], ['Access-Control-Allow-Methods', 'GET, POST, OPTIONS'], ['Access-Control-Allow-Headers', 'Content-Type'], ['Access-Control-Max-Age', '86400'], ['Cache-Control', 'no-store']]) res.setHeader(k, v);
  const vasta = (kood, o) => { res.statusCode = kood; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(o)); };
  if (req.method == 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method != 'GET' && req.method != 'POST') return vasta(405, { viga: 'ainult GET ja POST' });
  const env = process.env, url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL, token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return vasta(503, { viga: 'andmebaas pole ühendatud' });
  const redis = async (...kask) => { const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: JSON.stringify(kask), signal: AbortSignal.timeout(5000) }), j = await r.json(); if (!r.ok || j.error) throw Error(j.error || r.status); return j.result; };
  const loe = async () => {
    const h = await redis('HGETALL', VOTI) || [], m = Object.create(null);
    for (let i = 0; i < h.length; i += 2) try { const v = JSON.parse(h[i + 1]), n = nimi(v?.nimi); if (n && n.toLowerCase() == h[i]) m[h[i]] = { nimi: n, ...puhas(v) }; } catch { }
    return m;
  };
  let uus = null;
  if (req.method == 'POST') {
    try {
      const b = await keha(req), n = nimi(b?.nimi); if (!n) return vasta(400, { viga: 'nimi ei sobi' });
      uus = { ...puhas(b), nimi: n }; for (const l in uus.tehtud) uus.tehtud[l] = uus.tehtud[l].filter(i => ON[l].has(i));
    } catch (e) { return vasta(e.kood || 400, { viga: e.kood ? e.message : 'vigane saadetis' }); }
  }
  try {
    if (!uus) return vasta(200, { mangijad: await loe() });
    // two devices with one name: one at a time, or the later one would write over what the first one added
    const k = uus.nimi.toLowerCase(), lukk = VOTI + ':lukk:' + k; let minu = null;
    for (let i = 0; i < 30 && !(minu = await redis('SET', lukk, 1, 'NX', 'PX', 5000)); i++) await new Promise(r => setTimeout(r, 100));
    if (!minu) return vasta(503, { viga: 'proovi uuesti' });
    const lisa = async () => {
      const m = await loe(), oli = m[k];
      if (!oli && !SOBRAD.includes(k)) {
        if (Object.keys(m).filter(q => !SOBRAD.includes(q)).length >= MAHUB) return [409, { viga: 'tabel on täis', mangijad: m }];
        // Vercel writes the address into x-forwarded-for itself; only a fingerprint of it is kept, for a day
        const aadress = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim(), v = `${VOTI}:uusi:${new Date().toISOString().slice(0, 10)}:${crypto.createHash('sha256').update(VOTI + aadress).digest('hex').slice(0, 16)}`, mitu = await redis('INCR', v);
        if (mitu == 1) await redis('EXPIRE', v, 86400);
        if (mitu > UUSI) return [429, { viga: 'täna enam uusi nimesid ei saa', mangijad: m }];
      }
      m[k] = { nimi: oli?.nimi || uus.nimi, ...liida(oli, uus) }; await redis('HSET', VOTI, k, JSON.stringify(m[k]));
      return [200, { mangijad: m }];
    };
    let vastus; try { vastus = await lisa(); } finally { await redis('DEL', lukk).catch(() => { }); } // before answering: after the answer the function may be put to sleep
    vasta(...vastus);
  } catch (e) { console.error('tabel', e.message); vasta(502, { viga: 'andmebaas ei vasta' }); }
};
