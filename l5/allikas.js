// Level 5: all of Estonia on the same metres as Tallinn. Tallinn's own tiles come from l4/andmed, the rest of the country from l5/andmed: blocks of
// 16 x 16 tiles, one gzipped file each (tools/l5/andmed/VORMING.md). Loaded before linn.js, which reads window.TASE. The country's data lives in a repo of its
// own (retardi-o/shitbox-2, a folder per format); l5/andmed holds the pilot area, used on this computer and when that server does not answer.
window.TASE = (() => {
  const KAUGEL = 'https://retardi-o.github.io/shitbox-2/v3/', SIIN = 'l5/andmed/', LISA = 'l5/lisa/' /* the rest of the country, plainer: main roads, towns, woods and fields (tools/l5/andmed/eesti.py) */, TLN = 'l4/andmed/', R = 16, PLOKKE = matchMedia('(pointer:coarse)').matches ? 6 : 16;
  const varvid = 'e8e4da c4c4c0 808080 4a4a4c 2a2a2c a8392c 6e2a22 a65a44 cf7f6d d98a4e eecfaf dccfae e6d36a 6e4a30 8a6a4a 5c7a55 a9c49a 5a6e90 a9bfd0 d8b0b0 b9b6ae 8d959c 5f6468 9a9a94 3a3a3c a9503a cfc6a8 6c7c48 8fa9b8 b09a68'.split(' ').map(c => parseInt(c, 16)); // as VARVID of the converter
  let AND = new URLSearchParams(location.search).get('andmed') || (['', 'localhost', '127.0.0.1'].includes(location.hostname) ? SIIN : KAUGEL), katki = false;
  const tln = new Set(), plokid = new Map(), laetud = new Map(), nimed = new Map(), tk = (i, j) => i * 4096 + j;
  let linn = null, meta = null, asum0 = 0, hadas = 0;
  const lisad = new Map(); let lisaA = 0; // the blocks of l5/lisa and the number of their settlement
  const bitt = (i, j, m = 0) => { if (!m) return bitt(i, j, plokid) || bitt(i, j, lisad); const bi = Math.floor(i / R), bj = Math.floor(j / R), q = m.get(bi + '_' + bj); if (!q) return false; const n = (i - bi * R) + (j - bj * R) * R; return !!(q[n >> 3] >> (n & 7) & 1); };
  const olemas = { get size() { return tln.size + 1; }, set() { }, has(k) { const j = ((k + 2048) % 4096 + 4096) % 4096 - 2048, i = (k - j) / 4096; return tln.has(k) || bitt(i, j); } };
  const json = async (u, n = 3, ms = window.document ? 60000 : 0) => { for (let k = 0; ; k++) try { const r = await fetch(u, ms ? { signal: AbortSignal.timeout(ms) } : undefined); if (!r.ok) throw Error(r.status + ' ' + u); return await r.json(); } catch (e) { if (k >= n) throw e; await new Promise(ok => setTimeout(ok, 600 * (k + 1))); } };

  async function tabelid() {
    const indeks = () => AND != KAUGEL ? json(AND + 'indeks.json') : json(AND + 'indeks.json', 1, 10000).catch(() => { AND = SIIN; katki = true; return json(AND + 'indeks.json'); });
    const [a, b, c] = await Promise.all([json(TLN + 'linn.json'), indeks(), json(LISA + 'indeks.json', 1).catch(() => null)]); meta = b; asum0 = a.asumid.length;
    for (const [i, j] of a.tiles) tln.add(tk(i, j));
    for (const [bi, bj, m] of b.plokid) plokid.set(bi + '_' + bj, Uint8Array.from(atob(m), c => c.charCodeAt(0)));
    if (c) { for (const [bi, bj, m] of c.plokid) lisad.set(bi + '_' + bj, Uint8Array.from(atob(m), q => q.charCodeAt(0))); lisaA = a.asumid.length + b.asumid.length; }
    linn = { v: a.v, tanavad: a.tanavad.slice(), linnaosad: [...a.linnaosad, ...b.linnaosad, ...c ? c.linnaosad : []], asumid: a.asumid.concat(b.asumid.map(([n, v]) => [n, v + a.linnaosad.length]), c ? c.asumid.map(([n, v]) => [n, v + a.linnaosad.length + b.linnaosad.length]) : []), tiles: [], kokku: a.kokku };
    a.tanavad.forEach((n, i) => nimed.set(n, i)); return linn;
  }
  const tanav = n => { let i = nimed.get(n); if (i === undefined) { i = linn.tanavad.push(n) - 1; nimed.set(n, i); } return i; };

  async function paki(u) { let b = new Uint8Array(u); if (b[0] == 31 && b[1] == 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); return b; }
  function lugeja(b, p = 0) {
    const L = { b, get p() { return p; }, set p(v) { p = v; }, u8: () => b[p++], uv() { let v = 0, m = 1, c; do { c = b[p++]; v += (c & 127) * m; m *= 128; } while (c & 128); return v; }, zz() { const v = L.uv(); return v % 2 ? -(v + 1) / 2 : v / 2; },
      punktid(n, k) { const o = []; let x = 0, z = 0; for (let i = 0; i < n; i++) { x += L.zz(); z += L.zz(); o.push(Math.round(x * k), Math.round(z * k)); } return o; } };
    return L;
  }
  function plokk(b) { // the string table and where every tile begins
    const L = lugeja(b, 3), s = [], t = new Map(), D = new TextDecoder(); if (b[0] != 69 || b[1] != 53 || b[2] != 1 && b[2] != 2) throw Error('tundmatu kaardifail');
    for (let n = L.uv(); n > 0; n--) { const l = L.uv(); s.push(D.decode(b.subarray(L.p, L.p + l))); L.p += l; }
    for (let n = L.uv(); n > 0; n--) { const i = L.u8(), l = L.uv(); t.set(i, L.p); L.p += l; }
    return { b, s, t, v: b[2] };
  }
  // the heights are coarser than the shores: land beside a lake or a river above the sea would lie under its water, so it is lifted over it (the level is found as meri.js does)
  const sees = (p, x, z) => { let s = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > z != p[j + 1] > z && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) s = !s; return s; };
  function kaldad(d) {
    const vesi = d.a.filter(a => a[0] == 1); if (!vesi.length) return; const P = Array.from({ length: 289 }, (_, k) => [Math.min(2559, Math.max(.5, k % 17 * 160)), Math.min(2559, Math.max(.5, (k / 17 | 0) * 160))]), marg = new Set(), tasemed = [];
    for (const [, p, augud = []] of vesi) { const l = [], n = new Map(); P.forEach(([x, z], k) => { if (sees(p, x, z) && !augud.some(h => sees(h, x, z))) { l.push(k); marg.add(k); n.set(d.h[k], (n.get(d.h[k]) || 0) + 1); } }); let y = null, m = 0; for (const [h, c] of n) if (c > m) { m = c; y = h + 15; } if (y !== null && y > 5) tasemed.push([y, l]); }
    for (const [y, l] of tasemed) for (let k = 0; k < 289; k++) if (!marg.has(k) && d.h[k] >= y - 17 && d.h[k] < y + 4 && l.some(q => Math.abs(q % 17 - k % 17) <= 4 && Math.abs((q / 17 | 0) - (k / 17 | 0)) <= 4)) d.h[k] = y + 4;
  }
  // one tile in the same shape as the files of level 4 have: decimetres from its corner
  function ruudust(q, p) {
    const L = lugeja(q.b, p), n = L.u8(), H = []; let v = 0; for (let i = 0; i < n * n; i++) H.push(v += L.zz());
    const h = []; for (let z = 0; z < 17; z++) for (let x = 0; x < 17; x++) { const u = x * (n - 1) / 16, w = z * (n - 1) / 16, i = Math.min(n - 2, Math.floor(u)), j = Math.min(n - 2, Math.floor(w)), a = u - i, b = w - j, k = j * n + i; h.push(Math.round((H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + n] * (1 - a) + H[k + n + 1] * a) * b)); }
    const s = () => q.s[L.uv()], d = { h, b: [], r: [], a: [], t: null, o: [] }; let id = 0;
    for (let m = L.uv(); m > 0; m--) {
      id += L.zz(); const k = L.u8(), st = L.u8(), f = L.u8(), ht = L.uv(), y = L.uv(), fl = L.u8(), tn = fl & 1 ? tanav(s()) : -1, nr = fl & 2 ? s() : 0, nimi = fl & 4 ? s() : 0, sv = fl & 8 ? varvid[L.u8() - 1] : undefined, kv = fl & 8 ? varvid[L.u8() - 1] : undefined, as = (q.lisa ? lisaA : asum0) + L.uv(), pts = L.punktid(L.uv(), 2.5), N = pts.length / 2, uks = [];
      for (let u = L.u8(); u > 0; u--) { const e = L.uv() % N, f_ = L.u8() / 255, x0 = pts[e * 2], z0 = pts[e * 2 + 1], x1 = pts[(e + 1) % N * 2], z1 = pts[(e + 1) % N * 2 + 1]; uks.push(Math.round(x0 + (x1 - x0) * f_), Math.round(z0 + (z1 - z0) * f_), (Math.round(Math.atan2(z1 - z0, x0 - x1) * 180 / Math.PI) + 360) % 360); }
      d.b.push([id, k, st, f, ht, y, tn, nr, nimi, uks, pts, as, sv, kv]);
    }
    for (let m = L.uv(); m > 0; m--) { const q_ = L.u8(), nr = q_ & 32 ? L.uv() : 0, w = L.uv(), lvl = L.zz(), nm = L.uv(), pts = L.punktid(L.uv(), 10); let ys; if (q_ & 64) { let y = 0; ys = []; for (let i = pts.length / 2; i > 0; i--) ys.push(y += L.zz()); } d.r.push([q_ & 7, w, lvl, nm ? tanav(q.s[nm - 1]) : -1, pts, ys, q_ >> 3 & 3, nr]); }
    for (let m = L.uv(); m > 0; m--) { const t = L.u8(), rings = []; for (let r = L.uv(); r > 0; r--) rings.push(L.punktid(L.uv(), 10)); d.a.push(rings.length > 1 ? [t, rings[0], rings.slice(1)] : [t, rings[0]]); }
    d.t = L.punktid(L.uv(), 10);
    for (let m = L.uv(); m > 0; m--) { const t = L.u8(), x = L.zz(), z = L.zz(), a = L.uv(), f = L.u8(); d.o.push([t, x, z, a, f == 1 ? s() : f == 2 ? L.uv() : 0]); }
    d.l = []; if (q.v > 1) { for (let m = L.uv(); m > 0; m--) { const c = L.u8(); d.l.push([[35, 110, 330][c & 3], c >> 2, L.punktid(L.uv(), 10)]); } }
    if (q.v > 1 && L.u8()) { d.mets = []; for (let i = 0; i < 4; i++) { const v = L.u8(); for (let k = 0; k < 4; k++) d.mets.push(v >> 2 * k & 3); } }
    kaldad(d); d.n = n; return d;
  }
  // a block that does not come through is asked again, each time after a longer wait, never in a tight loop
  async function tirin(bi, bj, li) {
    for (let n = 0; ; n++) try {
      const r = await fetch(`${li ? LISA : AND}b/${bi}/${bj}.bin`, window.document && { signal: AbortSignal.timeout([20000, 30000][n] ?? 60000) }); if (!r.ok) throw Object.assign(Error(r.status + ' ' + bi + '_' + bj), { ei: r.status == 404 });
      const q = plokk(await paki(await r.arrayBuffer())); q.lisa = li; if (n) hadas--; return q;
    } catch (e) {
      if (e.ei || !window.document) { if (n) hadas--; throw e; } /* the tools in node ask once */ if (!n) hadas++; const l = document.getElementById('load'); if (l) l.textContent = 'Kaart ei tule läbi, proovin uuesti...';
      await new Promise(ok => setTimeout(ok, Math.min(15000, 1000 * 2 ** n)));
    }
  }
  function too(bi, bj, li) {
    const k = bi + '_' + bj + (li ? 'l' : ''); let q = laetud.get(k);
    if (q) { laetud.delete(k); laetud.set(k, q); return q; }
    q = tirin(bi, bj, li);
    q.catch(() => laetud.delete(k)); laetud.set(k, q); while (laetud.size > PLOKKE) laetud.delete(laetud.keys().next().value); return q;
  }
  // a block that is long in coming must not fill the loader's few places: its tiles are let go, and asked again when it is there
  const viibib = new Set(), omaL = (i, j) => !bitt(i, j, plokid) && bitt(i, j, lisad), ootel = (i, j) => viibib.has(Math.floor(i / R) + '_' + Math.floor(j / R) + (omaL(i, j) ? 'l' : ''));
  function kannata(bi, bj, li) {
    const k = bi + '_' + bj + (li ? 'l' : ''), q = too(bi, bj, li); if (!window.document) return q;
    return new Promise((ok, ei) => { const h = setTimeout(() => { viibib.add(k); ei(Error('kaardiplokk ' + k + ' viibib')); }, 8000), valmis = f => v => { clearTimeout(h); viibib.delete(k); f(v); }; q.then(valmis(ok), valmis(ei)); });
  }
  // neighbours that keep 5, 9 or 17 heights in a row do not meet at their edge, the ground had holes there: a height on an edge is taken from the
  // finest tile that shares it (Tallinn's files never change), so every tile beside it gets the same one. l5/osad/vesi.js shapes the heights first
  // (kuju) and has tiles of open water of its own (vett), which give way to any land
  let kuju = (i, j, d) => d, vett = () => null;
  const aared = new Map(), meelde = (k, q) => { aared.set(k, q); while (aared.size > 400) aared.delete(aared.keys().next().value); return q; };
  async function naaber(i, j) {
    const k = tk(i, j), vana = aared.get(k); if (vana) return vana;
    if (tln.has(k)) { const d = await kuju(i, j, await World.toob(`${TLN}t/${i}_${j}.json`, 1, 10)); return d.h?.length == 289 ? meelde(k, [18, d.h]) : null; }
    if (!bitt(i, j)) { const h = await vett(k); return h && meelde(k, [1, h]); }
    const bi = Math.floor(i / R), bj = Math.floor(j / R), q = await kannata(bi, bj, omaL(i, j)), p = q.t.get((i - bi * R) + (j - bj * R) * R); if (p === undefined) return null;
    const d = ruudust(q, p), n = d.n; return meelde(k, [n, (await kuju(i, j, d)).h]);
  }
  async function omble(i, j, n, h) {
    const l = await Promise.all([0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => k == 4 ? [n, h] : new Promise(ok => { if (globalThis.document) setTimeout(ok, 3000, null); naaber(i + (k / 3 | 0) - 1, j + k % 3 - 1).then(ok, () => ok(null)); }))), o = h.slice(), kuljed = v => v == 0 ? [0, -1] : v == 16 ? [0, 1] : [0];
    for (let z = 0; z < 17; z++) for (let x = 0; x < 17; x++) { if (x % 16 && z % 16) continue; let parim = 0, y = 0; for (const a of kuljed(x)) for (const b of kuljed(z)) { const q = l[a * 3 + b + 4]; if (!q) continue; const v = q[1][(z - b * 16) * 17 + x - a * 16]; if (q[0] > parim || q[0] == parim && v > y) { parim = q[0]; y = v; } } o[z * 17 + x] = y; }
    return o;
  }
  // the tile (i, j), or a rejection with ei: true when the map has none there
  async function ruut(i, j, n = 6, aeg = 15) {
    if (tln.has(tk(i, j))) return kuju(i, j, await World.toob(`${TLN}t/${i}_${j}.json`, n, aeg));
    const bi = Math.floor(i / R), bj = Math.floor(j / R); if (!bitt(i, j)) throw Object.assign(Error('pole ruutu ' + i + '_' + j), { ei: true });
    const q = await kannata(bi, bj, omaL(i, j)), p = q.t.get((i - bi * R) + (j - bj * R) * R); if (p === undefined) throw Object.assign(Error('pole ruutu ' + i + '_' + j), { ei: true });
    let d = ruudust(q, p); const m = d.n; delete d.n; d = await kuju(i, j, d); meelde(tk(i, j), [m, d.h]); d.h = await omble(i, j, m, d.h); return d;
  }
  async function kauge() { const [a, b] = await Promise.all([json(TLN + 'kauge.json'), json(AND + 'kauge.json')]); return a.concat(b); }
  // the streets the arrow measures along, Tallinn's and the country's in one file; Tallinn's alone when the folder has none
  const tanavad = async () => {
    const [d, l] = await Promise.all([json(AND + 'tanavad.json', 0).catch(e => { if (!e.message.startsWith('404')) throw e; return json(TLN + 'tanavad.json'); }), json(LISA + 'tanavad.json', 1).catch(() => null)]); if (!l) return d;
    // the added streets go on where the country's end: each joint names its corner there. When the big set has changed since, the nearest one within 120 m is looked for
    const n0 = d.n.length / 2; let x = 0, z = 0, J = l.yhendus; if (n0 != l.suur) { const N = []; for (let i = 0; i < l.n.length; i += 2) { x += l.n[i]; z += l.n[i + 1]; N.push([x, z]); } const R = new Map(), k = (x, z) => Math.floor(x / 1200) * 1e5 + Math.floor(z / 1200); J = J.map(([p]) => { const q = [p, -1, 1200]; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const t = k(N[p][0] + u * 1200, N[p][1] + v * 1200); (R.get(t) || R.set(t, []).get(t)).push(q); } return q; }); x = z = 0; for (let i = 0; i < n0; i++) { x += d.n[i * 2]; z += d.n[i * 2 + 1]; for (const q of R.get(k(x, z)) || []) { const m = Math.hypot(x - N[q[0]][0], z - N[q[0]][1]); if (m < q[2]) { q[2] = m; q[1] = i; } } } J = J.filter(q => q[1] >= 0).map(q => [q[0], q[1], Math.max(1, Math.round(q[2] / 10))]); } else for (let i = 0; i < n0; i++) { x += d.n[i * 2]; z += d.n[i * 2 + 1]; }
    let a = 0, u = 0, v = 0; for (let i = 0; i < d.e.length; i += 4) a += d.e[i]; for (let i = 0; i < l.n.length; i += 2) { u += l.n[i]; v += l.n[i + 1]; d.n.push(u - x, v - z); x = u; z = v; } const lisa = (p, q, m) => { d.e.push(p - a, q - p, m, 0); a = p; };
    for (let i = 0; i < l.e.length; i += 3) lisa(n0 + l.e[i], n0 + l.e[i + 1], l.e[i + 2]); for (const [p, q, m] of J) lisa(n0 + p, q, m); return d;
  };
  // the map screen and the arrow: Tallinn's picture and the country's in one
  async function kaart() {
    const [a, b, l] = await Promise.all([json(TLN + 'kaart.json'), json(AND + 'kaart.json'), json(LISA + 'kaart.json', 1).catch(() => null)]), teed = a.teed.concat(b.teed.map(([c, s, p]) => [c, s < 0 ? -1 : tanav(b.tanavad[s]), p]), l ? l.teed.map(([c, s, p]) => [c, s ? tanav(s) : -1, p]) : []); if (l) { b.mets = b.mets.concat(l.mets); b.vesi = b.vesi.concat(l.vesi); }
    const x0 = Math.min(-11264, b.piir[0]), z0 = Math.min(-18688, b.piir[1]), x1 = Math.max(11008, b.piir[0] + b.piir[2]), z1 = Math.max(8960, b.piir[1] + b.piir[3]);
    return { piir: [x0, z0, x1 - x0, z1 - z0], meri: a.meri.concat(b.meri), vesi: a.vesi.concat(b.vesi), mets: a.mets.concat(b.mets), park: a.park, teed, linnaosad: a.linnaosad, asumid: a.asumid.concat(b.asumid) };
  }
  const tallinnas = (x, z) => tln.has(tk(Math.floor(x / 256), Math.floor(z / 256)));
  const stiilid = 'rehi palk saun laut silo alevi mois moisa_abi kultuurimaja suvila_vana aiamaja peipsi tuletorn tuulik veetorn maakirik vare'.split(' ');
  return { omble, set kuju(f) { kuju = f; }, set vett(f) { vett = f; }, get katki() { return katki; }, jaalle: () => json(KAUGEL + 'indeks.json', 0, 10000).then(() => true, () => false), get hadas() { return hadas; }, get koridor() { return AND == SIIN || !!meta?.koridor; }, lvl: 5, nimi: 'Eesti', stiilid, kaugeR: 14000, olemas, ootel, tallinnas, linn: tabelid, ruut, kauge, kaart, tanavad, nimekiri: 'l5/nimekiri.json', algus: [3660, 46798, 3.14], volvo: [3670, 46791.5, 1.57],    sonad: { tere: ['nonii, rapla', 'kirik on alles, hea küll'], teine: ['kus siin alko on', 'sõidame kuhugi', 'eesti on suur, bensiin ka'], suur: 'RAPLA', kinni: 'kiriku juures pole keegi kinni jäänud. hea küll, on', serv: 'maa saab siin otsa', laen: 'Eestit', mats: ['see post jäi ette', 'opel ei tundnud midagi. mina küll', 'mõlk juurde, tasuta', 'see märk seisis niisama', 'põõsas oli süütu', 'rooli keeratakse, mitte ei sööda', 'au, mu kael', 'sõida nagu inimene'], kraav: ['see ei ole tee', 'muru peal ei sõideta, jobu', 'kartulivagu kutsub', 'tee on seal, kõrval', 'kraav ütles tere'] } };
})();
