// What drives on the country roads besides the city's cars (l4/osad/liiklus.js, which brings the old cars, vans and buses): a slow tractor and a lorry with logs, a bump and a word when hit.
Osa(G => {
  const { T, W, P, pick, wrap, clamp } = G, PI = Math.PI, C = new T.Color();
  // merged boxes and wheels: ['k', x, y, z, w, h, d, colour] or ['r', x, y, z, radius, width, colour] (lies along x) or ['p', x, y, z, radius, length, colour] (along z)
  function lame(l) {
    const p = [], n = [], c = [];
    for (const [t, x, y, z, a, b, d, col] of l) {
      const g = (t == 'k' ? new T.BoxGeometry(a, b, d) : new T.CylinderGeometry(a, a, b, 10)).toNonIndexed(); if (t == 'r') g.rotateZ(PI / 2); if (t == 'p') g.rotateX(PI / 2); g.translate(x, y, z); C.set(t == 'k' ? col : d);
      p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(C.r, C.g, C.b); g.dispose();
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.userData.yhine = 1; return g;
  }
  const rattad = (x, y, z, r, w) => [1, -1].flatMap(s => [['r', s * x, y, z, r, w, 0x161616], ['r', s * (x + w / 2), y, z, r * .45, .04, 0x9a9da2]]);
  const traktoriL = v => [['k', 0, .95, .15, .8, .45, 2.6, 0x3a3a3c], ['k', 0, 1.4, .95, .85, .55, 1.3, v], ['k', 0, 1.4, 1.62, .7, .4, .06, 0x1c1c1e], ['k', .3, 2.0, 1.2, .09, .7, .09, 0x222222], ['k', 0, 1.3, -.75, 1.4, .12, 1.3, v], ...[1, -1].flatMap(s => [['k', s * .65, 2.0, -.15, .08, 1.3, .08, v], ['k', s * .65, 2.0, -1.3, .08, 1.3, .08, v], ['k', s * .92, 1.68, -.8, .45, .1, 1.25, v]]), ['k', 0, 2.7, -.72, 1.5, .12, 1.4, v], ['k', 0, 1.62, -1.0, .5, .5, .12, 0x2a2a2a], ['k', 0, 1.82, -.8, .48, .62, .3, 0x3a5a8a], ['k', 0, 2.3, -.8, .28, .3, .28, 0xd9a078], ['k', 0, 2.48, -.8, .34, .12, .34, 0x6a2a1a], ['k', 0, 1.9, -.25, .45, .05, .05, 0x111111], ...rattad(.86, .85, -.8, .85, .4), ...rattad(.72, .45, 1.2, .45, .25)];
  const vedu = [['k', 0, 1.0, -.2, 1.0, .4, 5.6, 0x222224], ['k', 0, 2.2, 1.5, 2.4, 2.0, 2.0, 0], ['k', 0, 2.6, 2.52, 2.2, .8, .06, 0x26303a], ...[1, -1].map(s => ['k', s * 1.21, 2.6, 1.7, .05, .75, 1.1, 0x26303a]), ['k', 0, 1.35, 2.55, 2.4, .5, .12, 0x2a2a2c], ...[1, -1].map(s => ['k', s * .8, 1.45, 2.63, .35, .2, .04, 0xfff6d8]), ['k', .28, 2.55, 2.56, .3, .34, .03, 0xd9a078], ...rattad(1.0, .55, 1.6, .55, .4), ...rattad(.95, .55, -1.4, .55, .5), ...rattad(.95, .55, -2.65, .55, .5)];
  const haagis = [['k', 0, 1.1, .2, 1.1, .3, 7.4, 0x222224], ['k', 0, 1.1, 4.4, .16, .16, 1.6, 0x222224], ...[-2.9, -.2, 2.7].flatMap(z => [['k', 0, 1.35, z, 2.45, .18, .24, 0x8a2a1a], ['k', 1.2, 2.2, z, .14, 1.7, .14, 0x8a2a1a], ['k', -1.2, 2.2, z, .14, 1.7, .14, 0x8a2a1a]]), ...[[-.86, 1.7], [-.29, 1.73], [.3, 1.7], [.86, 1.72], [-.58, 2.2], [.02, 2.24], [.6, 2.21], [-.28, 2.7], [.32, 2.68]].flatMap(([x, y], i) => [['p', x, y, (i % 3) * .12 - .1, .29, 6.6 - (i % 2) * .3, i % 3 ? 0x7a5436 : 0xc8bca8], ['p', x, y, (i % 3) * .12 - .1, .24, 6.62 - (i % 2) * .3, 0xd8b070]]), ...rattad(.95, .55, -1.7, .55, .5), ...rattad(.95, .55, -3.0, .55, .5), ...rattad(.95, .55, 3.2, .55, .5)];
  const mat = W.vmat({ vertexColors: true }), G1 = {}, geo = (k, f) => G1[k] ||= lame(f());
  const traktor = v => new T.Mesh(geo('t' + v, () => traktoriL(v)), mat);
  const LIIK = {
    traktor: { v: 5.5, w: 1.15, l: 1.8, osad: () => [traktor(pick([0x2f6fae, 0xb8321c, 0x3f8a4a]))], heli: 'romu' },
    veok: { v: 11.5, w: 1.3, l: 2.9, osad: () => { const v = pick([0xd8a020, 0x2a4a8a, 0xb8321c]); return [new T.Mesh(geo('v' + v, () => vedu.map((q, i) => i == 1 ? [...q.slice(0, 7), v] : q)), mat), new T.Mesh(geo('h', () => haagis), mat)]; }, heli: 'buss' }
  };
  const UTLE = {
    traktor: { tuut: ['ma künnan ka teed', 'kuuled v, ei kuule', 'mine mööda kui julged', 'see on kiirus, poiss'], pauk: ['MU PORITIIB', 'traktor ei tundnud midagi', 'su plekk jäi mu rehvi'], mees: ['jälle traktor', 'mööda, mööda', 'ta sõidab juba nädal aega', 'haiseb nagu maaelu'] },
    veok: { tuut: ['mul on mets taga', 'palgid ei kuule', 'oota oma järge', 'ma ei mahu kuhugi'], pauk: ['palk lubas maha tulla', 'sa sõitsid metsale otsa', 'MU PÕRKERAUD, ei, sinu oma'], mees: ['terve mets sõidab minema', 'üks palk on minu oma', 'ära nii ligidale roni', 'see oli kunagi põdra kodu'] }
  };
  const autod = []; let T1 = 0, kudeT = 2, juttT = 8;
  const vaikne = () => !!(G.varu.rahu || G.varu.vait || G.varu.seltskond?.vaikne || G.lugu1);
  // roads: a piece is one segment of a polyline in city metres
  const teed = function* () { for (const t of W.tiles.values()) if (t.r) for (const r of t.r) if (r.c <= 1 && !r.lvl && r.w >= 4.5 && r.pts.length > 1) yield [t, r]; };
  const jada = (t, r, i, d) => { const l = []; for (let k = i; k >= 0 && k < r.pts.length; k += d) l.push([t.x + r.pts[k][0], t.z + r.pts[k][1], r.w]); return l; };
  function edasi(c) { // the road that goes on straightest from the end of the way
    const n = c.tee.length, [x, z] = c.tee[n - 1], [px, pz] = c.tee[n - 2], h = Math.atan2(x - px, z - pz); let best = null, bd = 1.7;
    for (const [t, r] of teed()) { const ax = x - t.x, az = z - t.z; if (ax < -300 || ax > 560 || az < -300 || az > 560) continue; for (let i = 0; i < r.pts.length; i++) { if (Math.abs(r.pts[i][0] - ax) > 1.6 || Math.abs(r.pts[i][1] - az) > 1.6) continue; for (const d of [1, -1]) { const q = r.pts[i + d]; if (!q) continue; const e = Math.abs(wrap(Math.atan2(q[0] - ax, q[1] - az) - h)) + Math.random() * .25; if (e < bd) { bd = e; best = jada(t, r, i, d); } } } }
    if (!best) return false; c.tee.push(...best.slice(1)); return true;
  }
  // the point s metres along the way, moved to the right half of the road
  function koht(c, s) { let i = 1; while (i < c.tee.length - 1 && s > c.pikk[i]) i++; const [ax, az, w] = c.tee[i - 1], [bx, bz] = c.tee[i], L = c.pikk[i] - c.pikk[i - 1] || 1, u = clamp((s - c.pikk[i - 1]) / L, 0, 1), h = Math.atan2(bx - ax, bz - az), o = Math.max(0, w / 4); return [ax + (bx - ax) * u - Math.cos(h) * o, az + (bz - az) * u + Math.sin(h) * o, h]; }
  const moodud = c => { for (let i = c.pikk.length; i < c.tee.length; i++) c.pikk[i] = i ? c.pikk[i - 1] + Math.hypot(c.tee[i][0] - c.tee[i - 1][0], c.tee[i][1] - c.tee[i - 1][1]) : 0; };
  function loo(liik, tee, s = 0) {
    const L = LIIK[liik], c = { liik, L, tee, pikk: [], s: s + 12, v: L.v, ootab: 0, cd: 0, m: L.osad(), p: new T.Vector3(), face: 0, k: [] }; moodud(c); c.m.forEach(m => { m.castShadow = false; G.scene.add(m); });
    for (let i = 0; i < c.m.length; i++) { const q = { p: new T.Vector3(), face: 0, w: L.w, l: i ? 4 : L.l, v: 0, liik: 'traktor', pauk: sp => pauk(c, sp) }; c.k.push(q); W.liikuv.add(q); }
    autod.push(c); paika(c, 1); return c;
  }
  const ara = c => { autod.splice(autod.indexOf(c), 1); c.m.forEach(m => m.removeFromParent()); c.k.forEach(q => W.liikuv.delete(q)); };
  const tyhjaks = () => { while (autod.length) ara(autod[0]); };
  function pauk(c, sp) { if (c.cd > T1 || sp < 1) return; c.cd = T1 + 5; c.v = 0; G.varu.helid?.mangi('tuut', c.p.x, c.p.z, .7); G.say({ p: c.p }, pick(UTLE[c.liik].pauk), 2.6, 3.4); }
  function paika(c, dt) {
    c.m.forEach((m, i) => { const s = c.s - (i ? 6.2 : 0), [x, z] = koht(c, s), [ex, ez] = koht(c, s + 2), [tx, tz] = koht(c, s - 2), f = Math.atan2(ex - tx, ez - tz), y = W.ground(x, z) + .03, k = c.k[i], e = i && s < 0 ? 1 : 0, a = c.k[0];
      m.position.set(x, y, z); m.rotation.set(-Math.atan2(W.ground(x + Math.sin(f) * 2, z + Math.cos(f) * 2) - W.ground(x - Math.sin(f) * 2, z - Math.cos(f) * 2), 4), e ? a.face : f, 0, 'YXZ'); m.visible = !e; k.p.set(x, y, z); k.face = m.rotation.y; k.v = c.v; if (!i) { c.p.set(x, y, z); c.face = f; } });
  }
  function ees(c) { // metres of free road before the front
    const s = Math.sin(c.face), k = Math.cos(c.face); let d = 1e9;
    const vaata = (x, z, r, oma) => { const dx = x - c.p.x, dz = z - c.p.z, u = dx * s + dz * k, q = Math.abs(dx * k - dz * s); if (u > 0 && u < 40 && q < c.L.w + r && (oma || c.ootab < 7)) d = Math.min(d, u - c.L.l - r); };
    if (G.car.g.visible) vaata(G.car.p.x, G.car.p.z, 1.4, 1); if (!P.car) vaata(P.p.x, P.p.z, .5, 1); for (const m of W.liikuv) if (!c.k.includes(m) && m.w > 0 && m !== G.car.lk) vaata(m.p.x, m.p.z, Math.max(m.w, .5)); return d;
  }
  function kude(alg) {
    let liik = !autod.some(c => c.liik == 'traktor') ? 'traktor' : !autod.some(c => c.liik == 'veok') ? 'veok' : null; if (!liik) return;
    const kand = []; for (const [t, r] of teed()) { if ((t.b?.length || 0) > 40 || window.TASE?.tallinnas(t.x + 128, t.z + 128)) continue; for (let i = 1; i < r.pts.length; i++) { const x = t.x + r.pts[i][0], z = t.z + r.pts[i][1], D = Math.hypot(x - P.p.x, z - P.p.z); if (D > (alg ? 35 : 120) && D < (alg ? 160 : 230)) kand.push([t, r, i, x, z]); } }
    if (!kand.length) return; const [t, r, i, x, z] = pick(kand), a = jada(t, r, i, 1), b = jada(t, r, i, -1), kuhu = l => l.length > 1 ? Math.hypot(l[l.length - 1][0] - P.p.x, l[l.length - 1][1] - P.p.z) : 1e9;
    let tee = kuhu(a) < kuhu(b) ? a : b; if (tee.length < 2) tee = a.length > 1 ? a : b; if (tee.length < 2) return; if (liik == 'traktor' && r.c == 0) { if (autod.some(c => c.liik == 'veok')) return; liik = 'veok'; } /* the tractor keeps to the side roads, on the main one a lorry goes at road speed */ const c = loo(liik, tee); if (r.c == 0) { c.L = { ...c.L, v: 21 }; c.v = 21; }
  }
  G.varu.maanteel = { traktor, lame, loo }; // the models and a test hook
  return {
    id: 'maanteel', fresh: () => ({}), start: tyhjaks, cont: tyhjaks, sisse: tyhjaks,
    tuut() { for (const c of autod) if (Math.hypot(c.p.x - P.p.x, c.p.z - P.p.z) < 35 && c.cd < T1) { c.cd = T1 + 4; G.say({ p: c.p }, pick(UTLE[c.liik].tuut), 2.4, 3.4); } },
    tick(dt) {
      T1 += dt; if (W.tuba || W.ilm) return tyhjaks(); G.varu.maanteel.moot = autod;
      if ((kudeT -= dt) < 0) { kudeT = autod.length ? 12 : 2; kude(!autod.length && !this.olnud); if (autod.length) this.olnud = 1; }
      for (const c of autod.slice()) {
        const d = ees(c), v0 = d < 3 ? 0 : Math.min(c.L.v, d * .6); c.v += clamp(v0 - c.v, -7 * dt, 1.4 * dt); c.s += c.v * dt; c.ootab = c.v < .5 ? c.ootab + dt : 0; if (c.ootab > 12) c.ootab = 0;
        const n = c.pikk.length - 1; if (c.s > c.pikk[n] - 25) { if (edasi(c)) moodud(c); else if (c.s >= c.pikk[n]) c.ots = 1; }
        const D = Math.hypot(c.p.x - P.p.x, c.p.z - P.p.z); if (D > 260 || c.ots && D > 60 || !W.on(c.p.x, c.p.z)) { ara(c); continue; } paika(c, dt);
        if (D < 18 && (juttT -= dt) < 0 && !vaikne()) { juttT = 30; const l = G.crew.filter(g => !g.own && !g.job && (P.car ? g.st == 'sees' : g.m.g.visible)); G.say(l.length ? pick(l) : P, pick(UTLE[c.liik].mees), 2.6); }
        if (D < 60 && (c.heliT || 0) < T1) { c.heliT = T1 + 6; G.varu.helid?.mangi(c.L.heli, c.p.x, c.p.z, .4); }
      }
    }
  };
});
