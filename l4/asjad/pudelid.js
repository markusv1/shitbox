// The drinks of level 1 (drinks.js, Viru Vägev and Znero of people.js) in few triangles, for places with many of them: the same shapes, colours and labels, one atlas, two materials (solid and glass).
// Kinds: laua viru beer longero monster znero, and own brands made with Pudelid.margi(key, { kuju: one of those shapes, silt: draw(g, w, h), keha: colour, klaas: tint, aar: rim colour }).
//   const P = Pudelid.kogu(); P.pane('laua', x, y, z, ry, scale); P.rida(['beer', 'longero'], x0, x1, y, z); P.valmis(K.g);   y is what it stands on, +z is the front
//   K.asi('joogirida', x, z, a, { y, w: 1, mis: ['laua', 'beer'] }): a row of them, as a prop
//   Pudelid.ruumi(K).pane(...): inside a Koht or a Sisu, nothing else to call
//   Pudelid.uks(kind, scale): one thing for the hand or a table (Drinks.make itself)      Pudelid.pilt(g, kind, x, y, w, h): its front view painted on a canvas, standing at the bottom of the box
window.Pudelid = (() => {
  const N = 1024, PI = Math.PI, VALGE = [1012, 1012, 8, 8];
  const R = { longero: [0, 0, 256, 144], beer: [256, 0, 256, 144], monster: [512, 0, 256, 208], laua: [768, 0, 256, 240], lauaneck: [0, 148, 256, 96], viru: [256, 212, 144, 169], znero: [0, 260, 256, 64] };
  const KUJU = { longero: 'longero', beer: 'beer', monster: 'monster', laua: 'laua', viru: 'viru', znero: 'znero' }, ALUS = { viru: .55, znero: .55 }; // the two flasks of people.js are half a metre tall, on a shelf they are a bottle
  const margid = new Map(), ootajad = [], pildid = {}, vorm = new Map(); let c, g, tex, MS, MG, lahter = 0;
  const teata = () => { if (!tex) return; tex.needsUpdate = true; for (let i = ootajad.length - 1; i >= 0; i--) if (ootajad[i]() === false) ootajad.splice(i, 1); }; // false: whom it painted for is gone
  const siltMudelilt = m => { let q = null; m.traverse(o => { if (o.material?.map?.image) q = o.material.map.image; }); return q; };
  function lehed() {
    for (const k of ['viru', 'znero']) { const im = typeof Models != 'undefined' && Models[k] && siltMudelilt(Models[k]()); if (im) { pildid[k] = im; g.drawImage(im, ...R[k]); } }
  }
  function init() {
    if (c) return; c = document.createElement('canvas'); c.width = c.height = N; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, N, N);
    for (const k of typeof Image == 'undefined' ? [] : ['longero', 'beer', 'monster', 'laua', 'lauaneck']) { const i = new Image(); i.onload = () => { pildid[k] = i; g.drawImage(i, ...R[k]); teata(); }; i.src = 'labels/' + k + '.jpg'; }
    lehed(); document.fonts?.load('58px "Lilita One"', 'ÄÜ').then(() => setTimeout(() => { lehed(); for (const q of margid.values()) joonista(q); teata(); }, 50), () => {});
  }
  function materjalid() {
    if (MS) return; init(); const T = THREE, env = Drinks.P.beer.children[0].material.envMap; tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    MS = new T.MeshStandardMaterial({ map: tex, vertexColors: true, metalness: .12, roughness: .4, envMap: env, envMapIntensity: .6 }); MG = Drinks.P.laua.children[0].material.clone(); MG.vertexColors = true; MG.opacity = .5; MS.userData.yhine = MG.userData.yhine = 1; // glass and what is in it, in one skin
  }
  // ---------- own brands: a label each in the lower part of the atlas
  const joonista = q => { if (!q.cell || !q.silt) return; const [x, y, w, h] = q.cell; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); q.silt(g, w, h); g.restore(); };
  function margi(key, o) { let q = margid.get(key); if (q) return key; init(); q = { kuju: 'laua', ...o }; if (lahter < 96) { const i = lahter++; q.cell = [(i % 12) * 80 + 32, 384 + (i / 12 | 0) * 80, 80, 80]; } margid.set(key, q); joonista(q); teata(); return key; }
  // an own brand whose label is just its name: bg, a band over it, the colour of the letters
  function sona(key, nimi, { kuju = 'laua', bg = '#f4ecd2', riba = '#c8102e', fg = '#1c1c1c', ...o } = {}) {
    return margi(key, { kuju, ...o, silt: (q, w, h) => { q.fillStyle = bg; q.fillRect(0, 0, w, h); q.fillStyle = riba; q.fillRect(0, h * .07, w, h * .13); q.fillRect(0, h * .82, w, h * .07); q.fillStyle = fg; q.textAlign = 'center'; q.textBaseline = 'middle'; const l = String(nimi).split(' '); l.forEach((t, i) => { q.font = 'bold ' + h * (l.length > 2 ? .17 : .22) + 'px "Lilita One","Arial Black",sans-serif'; q.fillText(t, w / 2, h * (.52 + (i - (l.length - 1) / 2) * (l.length > 2 ? .19 : .24)), w * .92); }); } });
  }
  const alus = k => KUJU[k] || margid.get(k)?.kuju || 'laua';
  // ---------- shapes: points without an index, [solid, glass]
  function ehita(key, seg) {
    const id = key + ':' + seg; let v = vorm.get(id); if (v) return v; const T = THREE, m = margid.get(key), kuju = alus(key), S = { p: [], n: [], u: [], c: [] }, G = { p: [], n: [], u: [], c: [] }, C = new T.Color();
    // lathe of [r, y] points; uv(f, y) with f the part of the way round, 0 at the back and .5 in front; arc: only so much of the front
    const toru = (B, pts, col, cell = VALGE, uv = null, arc = PI * 2, n = seg, sz = 1) => {
      C.set(col); const q = [], [X, Y, W, H] = cell, at = (i, k, U, V) => { const a = -arc / 2 + arc * i / n, [r, y] = pts[k], [r0, y0] = pts[Math.max(0, k - 1)], [r1, y1] = pts[Math.min(pts.length - 1, k + 1)], nr = y1 - y0, ny = r0 - r1, l = Math.hypot(nr, ny) || 1; B.p.push(Math.sin(a) * r, y, Math.cos(a) * r * sz); B.n.push(Math.sin(a) * nr / l, ny / l, Math.cos(a) * nr / l); B.u.push((X + .5 + U * (W - 1)) / N, 1 - (Y + .5 + (1 - V) * (H - 1)) / N); B.c.push(C.r, C.g, C.b); };
      for (let i = 0; i < n; i++) for (let k = 0; k < pts.length - 1; k++) { const [u0, v0] = uv ? uv(i, k) : [.5, .5], [u1] = uv ? uv(i, k, 1) : [.5], v1 = uv ? uv(i, k + 1)[1] : .5; q.length = 0; if (pts[k][0] > 1e-4) q.push([i, k, u0, v0], [i + 1, k, u1, v0], [i + 1, k + 1, u1, v1]); if (pts[k + 1][0] > 1e-4) q.push([i, k, u0, v0], [i + 1, k + 1, u1, v1], [i, k + 1, u0, v1]); for (const t of q) at(...t); }
    };
    const lapik = (B, r, y, col, sz = 1, n = seg) => toru(B, [[r, y], [1e-5, y + 1e-5]], col, VALGE, null, PI * 2, n, sz);
    const by = pts => (i, k, d = 0) => [(i + d) / seg, (pts[k][1] - pts[0][1]) / (pts[pts.length - 1][1] - pts[0][1])];
    if (kuju == 'beer' || kuju == 'longero' || kuju == 'monster') {
      const h = kuju == 'monster' ? .168 : .115, rim = m?.aar ?? (kuju == 'beer' ? 0xd9b45c : 0xd5d9dc), keha = [[.0255, .003], [.033, .018], [.033, h - .017], [.0268, h - .004]];
      if (m) { toru(S, keha, m.keha ?? 0xd5d9dc); const arc = PI * 1.1, na = seg > 8 ? 10 : 4; if (m.cell) toru(S, [[.0345, .02], [.0345, h - .02]], 0xffffff, m.cell, (i, k, d = 0) => [(i + d) / na, k], arc, na); }
      else toru(S, keha, 0xffffff, R[kuju], by(keha));
      toru(S, seg > 8 ? [[.0268, h - .004], [.0265, h], [.0245, h - .005]] : [[.0268, h - .004], [.0245, h]], rim); lapik(S, .0245, seg > 8 ? h - .005 : h, rim); if (seg > 8) toru(S, [[.0235, 0], [.0255, .003]], rim);
    } else if (kuju == 'laua') {
      const tint = m?.klaas ?? 0xdff2f5; toru(G, seg > 8 ? [[.001, .002], [.034, .003], [.036, .01], [.036, .182], [.034, .189], [.0245, .2], [.0195, .208], [.0172, .22], [.0131, .278]] : [[.033, .002], [.036, .012], [.036, .182], [.0185, .212], [.0131, .278]], tint);
      const arc = 125 * PI / 180, na = seg > 8 ? 12 : 3, silt = m?.cell || R.laua; toru(S, [[.0366, m ? .05 : .025], [.0366, m ? .15 : .17]], 0xffffff, m && !m.cell ? VALGE : silt, (i, k, d = 0) => [(i + d) / na, k], arc, na);
      if (!m) toru(S, [[.0178, .218], [.0137, .272]], 0xffffff, R.lauaneck, (i, k, d = 0) => [((i / seg + .5) % 1) + d / seg, k]);
      const kork = m?.aar ?? 0xd8262b; toru(S, [[.0143, .277], [.0143, .295]], kork); lapik(S, .0143, .295, kork);
    } else if (kuju == 'viru') {
      const s = seg > 8 ? 14 : 6, kl = [[.001, .002], [.125, .003], [.13, .34], [.045, .42]]; toru(G, kl, m?.klaas ?? 0xd6e6e2, VALGE, null, PI * 2, s, .52);
      const silt = m?.cell || R.viru; for (const e of [1, -1]) { C.set(0xffffff); const [X, Y, W, H] = silt, z = e * .072; for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { S.p.push(a * e * .09, .045 + b * .25, z); S.n.push(0, 0, e); S.u.push((X + .5 + (a + 1) / 2 * (W - 1)) / N, 1 - (Y + .5 + (1 - b) * (H - 1)) / N); S.c.push(1, 1, 1); } }
      const kork = m?.aar ?? 0x3f8f45; toru(S, [[.042, .41], [.042, .5]], kork, VALGE, null, PI * 2, seg); lapik(S, .042, .5, kork);
    } else { // znero
      const j = 0xf2951f; toru(S, [[.1, 0], [.1, .34], [.035, .47]], j); lapik(S, .1, .002, j);
      toru(S, [[.104, .13], [.104, .27]], 0xffffff, R.znero, (i, k, d = 0) => [(i + d) / seg, k]); toru(S, [[.04, .47], [.04, .53]], 0x2f7f6f); lapik(S, .04, .53, 0x2f7f6f);
    }
    v = [S, G]; vorm.set(id, v); return v;
  }
  const geo = B => { const T = THREE, q = new T.BufferGeometry(); for (const [n, k, s] of [['position', 'p', 3], ['normal', 'n', 3], ['uv', 'u', 2], ['color', 'c', 3]]) q.setAttribute(n, new T.Float32BufferAttribute(B[k], s)); q.computeBoundingSphere(); return q; };
  // many into two meshes
  function kogu(seg = 5) {
    materjalid(); const T = THREE, A = [0, 1].map(() => ({ p: [], n: [], u: [], c: [] })), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), v = new T.Vector3(), o = new T.Vector3(), s3 = new T.Vector3(); let count = 0;
    const api = {
      get n() { return count; },
      maatriks(key, m4) { const kuju = alus(key), f = ehita(key, seg), s = ALUS[kuju] || 1; M.copy(m4); if (s != 1) M.scale(s3.set(s, s, s)); const nm = new T.Matrix3().getNormalMatrix(M); count++;
        f.forEach((src, j) => { const d = A[j]; for (let i = 0; i < src.p.length; i += 3) { v.fromArray(src.p, i).applyMatrix4(M); d.p.push(v.x, v.y, v.z); v.fromArray(src.n, i).applyMatrix3(nm).normalize(); d.n.push(v.x, v.y, v.z); } for (const q of src.u) d.u.push(q); for (const q of src.c) d.c.push(q); }); return api; },
      pane(key, x, y, z, ry = 0, s = 1, rx = 0) { const m4 = new T.Matrix4().compose(o.set(x, y, z), Q.setFromEuler(E.set(rx, ry, 0, 'YXZ')), s3.set(s, s, s)); return api.maatriks(key, m4); },
      rida(keys, x0, x1, y, z, { samm = .09, s = 1, ry = 0 } = {}) { const l = [].concat(keys), n = Math.max(1, Math.floor((x1 - x0) / samm)), d = (x1 - x0) / n; for (let i = 0; i < n; i++) api.pane(l[i * l.length / n | 0], x0 + (i + .5) * d, y, z, ry + (i * 53 % 7 - 3) * .06, s); return api; },
      valmis(to) { const out = []; A.forEach((d, j) => { if (!d.p.length) return; const m = new T.Mesh(geo(d), j ? MG : MS); m.castShadow = false; m.receiveShadow = true; to?.add(m); out.push(m); }); return out; }
    };
    return api;
  }
  // the one collector of a place or a room: its two meshes go into K.g just before K.valmis melts everything
  function ruumi(K) { let P = K.raam.pudelid; if (!P) { P = K.raam.pudelid = kogu(); const v = K.valmis; K.valmis = function () { P.valmis(K.g); K.raam.pudelid = null; return v.apply(this, arguments); }; } return P; }
  function uks(key, scale = 1.5) {
    const T = THREE; if (key == 'laua' || key == 'beer' || key == 'longero' || key == 'monster') return Drinks.make(key, scale);
    const o = new T.Group(); if ((key == 'viru' || key == 'znero') && typeof Models != 'undefined' && Models[key]) { const q = Models[key](); q.scale.setScalar((ALUS[key] || 1) * scale); o.add(q); return o; }
    kogu(14).pane(key, 0, 0, 0, 0, scale).valmis(o); return o;
  }
  // one of them as two meshes at most, for where several are about (Drinks.make is six or seven)
  const yks = (key, s = 1.5) => { const o = new THREE.Group(); kogu(10).pane(key, 0, 0, 0, 0, s).valmis(o); return o; };
  // ---------- the front view on a canvas
  const RIM = { beer: '#d9b45c', longero: '#d5d9dc', monster: '#c4c8ca' }, css = v => typeof v == 'number' ? '#' + v.toString(16).padStart(6, '0') : v;
  const MOOT = { beer: [.066, .115], longero: [.066, .115], monster: [.066, .168], laua: [.073, .296], viru: [.143, .275], znero: [.114, .295] };
  function pilt(q, key, x, y, w, h) {
    init(); const kuju = alus(key), m = margid.get(key), [mw, mh] = MOOT[kuju], s = Math.min(w / mw, h / mh), W = mw * s, H = mh * s, x0 = x + (w - W) / 2, y0 = y + h - H, X = (dx) => x0 + W / 2 + dx * s, Y = v => y + h - v * s;
    const kuju2 = (pts, fill) => { q.beginPath(); pts.forEach(([r, v], i) => i ? q.lineTo(X(r), Y(v)) : q.moveTo(X(r), Y(v))); for (let i = pts.length - 1; i >= 0; i--) q.lineTo(X(-pts[i][0]), Y(pts[i][1])); q.closePath(); q.fillStyle = fill; q.fill(); };
    const kast = (r, v0, v1, fill) => { q.fillStyle = fill; q.fillRect(X(-r), Y(v1), 2 * r * s, (v1 - v0) * s); };
    // a photo wrapped round: column by column, part = how much of the way round the picture goes
    const umber = (im, r, v0, v1, part = 1, nihe = 0, arc = PI) => { if (!im) return false; const n = Math.max(2, Math.round(2 * r * s * Math.min(1, Math.sin(arc / 2)))), rr = r * Math.sin(Math.min(arc, PI) / 2), iw = im.width, ih = im.height; for (let i = 0; i < n; i++) { const dx = (i + .5) / n * 2 - 1, a = Math.asin(dx * rr / r), u = ((.5 + a / (part * PI * 2) + nihe) % 1 + 1) % 1; q.drawImage(im, Math.min(iw - 1, u * iw), 0, 1, ih, X(-rr) + i * 2 * rr * s / n, Y(v1), 2 * rr * s / n + .6, (v1 - v0) * s); } return true; };
    const oma = (r, v0, v1) => { if (!m?.silt) return; q.save(); q.beginPath(); q.rect(X(-r), Y(v1), 2 * r * s, (v1 - v0) * s); q.clip(); q.translate(X(-r), Y(v1)); m.silt(q, 2 * r * s, (v1 - v0) * s); q.restore(); };
    q.save();
    if (kuju == 'beer' || kuju == 'longero' || kuju == 'monster') {
      const rim = m?.aar != null ? css(m.aar) : RIM[kuju]; kuju2([[.0255, .003], [.033, .018], [.033, mh - .017], [.0268, mh - .004]], m ? css(m.keha ?? 0xd5d9dc) : '#8a9aa0'); if (m) oma(.033, .02, mh - .02); else umber(pildid[kuju], .033, .012, mh - .012);
      kast(.0268, mh - .005, mh, rim); kast(.0255, 0, .005, rim);
    } else if (kuju == 'laua') {
      const tint = css(m?.klaas ?? 0xdff2f5); q.globalAlpha = .62; kuju2([[.034, .001], [.036, .01], [.036, .182], [.0245, .2], [.0172, .22], [.0131, .278]], tint); q.globalAlpha = 1;
      if (m) oma(.033, .05, .15); else { umber(pildid.laua, .0366, .025, .17, 125 / 360, 0, 125 * PI / 180); umber(pildid.lauaneck, .016, .218, .272, 1, .5); }
      kast(.0145, .277, .296, css(m?.aar ?? 0xd8262b)); q.fillStyle = 'rgba(255,255,255,.45)'; q.fillRect(X(-.028), Y(.18), Math.max(1, .006 * s), .16 * s);
    } else if (kuju == 'viru') {
      const k = .55; q.globalAlpha = .75; kuju2([[.125 * k, .002], [.13 * k, .34 * k], [.045 * k, .42 * k]], css(m?.klaas ?? 0xd6e6e2)); q.globalAlpha = 1; kast(.042 * k, .41 * k, .5 * k, css(m?.aar ?? 0x3f8f45));
      if (m) oma(.09 * k, .045 * k, .295 * k); else if (pildid.viru) q.drawImage(pildid.viru, X(-.09 * k), Y(.295 * k), .18 * k * s, .25 * k * s);
    } else {
      const k = .55; kuju2([[.1 * k, 0], [.1 * k, .34 * k], [.035 * k, .47 * k]], '#f2951f'); kast(.04 * k, .47 * k, .53 * k, '#2f7f6f'); umber(pildid.znero, .104 * k, .13 * k, .27 * k);
    }
    q.restore();
  }
  Asi({ joogirida: { w: 1, d: .15, h: .3, kova: false, teeb(o, A) { const q = A?.o || {}, w = q.w || 1; kogu().rida(q.mis || ['laua', 'beer', 'viru', 'longero', 'monster'], -w / 2, w / 2, 0, 0, { samm: q.samm || .14 }).valmis(o); return { w, d: .15, h: .3 }; } } });
  // a painted cell of a place's own picture (m: its material, made by K.tex) turned into shelves of the same bottles
  function riiulisse(m, x, y, w, h, rows = 2) {
    if (m.userData.pudelid) return m; m.userData.pudelid = 1; const L = ['laua', 'viru', 'laua', 'beer', 'longero', 'beer', 'monster', 'longero'], rh = h / rows, s = (rh - 5) / .3;
    const maali = m => { const c = m.map?.image, g = c?.getContext('2d'); if (!g) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#3a2618'; g.fillRect(x, y, w, h); for (let k = 0; k < rows; k++) { for (let i = 0, X = 2; ; i++) { const q = L[(i / 2 + k * 3 | 0) % 8], W = MOOT[q][0] * s; if (X + W > w - 1) break; pilt(g, q, x + X, y + k * rh + 2, W, rh - 5); X += W + 2; } g.fillStyle = '#7a5a38'; g.fillRect(x, y + (k + 1) * rh - 3, w, 3); } g.restore(); m.map.needsUpdate = true; };
    maali(m); const nork = new WeakRef(m), jalle = () => { const q = nork.deref(); if (!q) return false; maali(q); }; ootajad.push(jalle); document.fonts?.load('40px "Lilita One"', 'ÄÜ').then(() => setTimeout(jalle, 80), () => {}); return m;
  }
  return { margi, sona, riiulisse, kogu, ruumi, uks, yks, pilt, moot: k => MOOT[alus(k)], kuiValmis: f => { init(); ootajad.push(f); }, alus };
})();
