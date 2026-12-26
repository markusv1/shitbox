// Altja kaluriküla: the row of reed-thatched net sheds on the shore with nets, boats and a smoke oven, one shed to go into, and the big village swing by the road. Frame: the foot of the big swing, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, hypot } = Math;
  const PUIT = 0x6a4a2e, TUME = 0x3a2818, KIVI = 0x8d8a80, VORK = 0x56665a, KUUR = [[-92, -250, .06], [-78, -253, -.05], [-63, -249, .02], [-47, -252, -.08], [-32, -250, .05]], SEES = 2;
  const tyk = list => { const p = [], u = []; for (const q of list) { const w = q.map(v => [(v[0] + v[2]) / 3, v[1] / 2]); for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  function pildid(K) {
    let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const korda = m => { m.emissive?.setHex(0); m.emissiveMap = null; m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.needsUpdate = true; return m; };
    const olg = korda(K.tex(256, 256, g => { g.fillStyle = '#8c7a54'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 3200; i++) { const x = r() * 256, y = r() * 256, v = r() * 70 | 0; g.strokeStyle = `rgb(${90 + v},${78 + v},${46 + v * .7 | 0})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y + 8 + r() * 14); g.stroke(); } for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(40,30,16,.3)'; g.fillRect(0, j * 64 + 58, 256, 6); } }));
    const palk = korda(K.tex(256, 256, g => { for (let j = 0; j < 8; j++) { const y = j * 32, v = r() * 20 | 0, q = g.createLinearGradient(0, y, 0, y + 32); q.addColorStop(0, `rgb(${78 + v},${70 + v},${60 + v})`); q.addColorStop(.4, `rgb(${140 + v},${128 + v},${110 + v})`); q.addColorStop(1, `rgb(${56 + v},${48 + v},${40 + v})`); g.fillStyle = q; g.fillRect(0, y, 256, 32); g.strokeStyle = 'rgba(30,20,10,.45)'; for (let i = 0; i < 9; i++) { const x = r() * 256, yy = y + 6 + r() * 20; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 8 + r() * 30, yy + r() * 3 - 1.5); g.stroke(); } } }));
    return { olg, palk };
  }
  // a fishing net between two points: threads and cork floats
  const vork = (K, x0, z0, x1, z1, y0, y1, korgid = true) => { const c = K.mat, L = hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0) - H2, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2; for (let t = .1; t < L; t += .22) K.kastR(x0 + (x1 - x0) * t / L, z0 + (z1 - z0) * t / L, a, .008, .008, y0, y1, c(VORK), false); for (let y = y0; y <= y1; y += .2) K.kastR(mx, mz, a, L / 2, .008, y, y + .014, c(VORK), false); if (korgid) for (let t = .4; t < L; t += .8) K.mesh(new T.SphereGeometry(.09, 6, 4), c(0xd86a2a), x0 + (x1 - x0) * t / L, y1, z0 + (z1 - z0) * t / L); };

  Koht({
    id: 'altja_kalurikyla', nimi: 'Altja võrgukuurid ja kiik', x: 77319, z: -18941, a: 0, r: 40, kaugus: 420, takso: [77297, -18932, H2], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, f = K.raam, { olg, palk } = pildid(K);
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - f.y : 0;
      // ---- the village swing: two tall A-frames, a long beam, a board for a whole company
      { const h = maa(0, 0), YL = 6.2;
        for (const u of [-2.6, 2.6]) { for (const v of [-1.4, 1.4]) { const m = K.mesh(new T.BoxGeometry(.26, 6.8, .26), c(PUIT), u, h + 3, v * .55); m.rotation.x = -v * .17; } B(u - .1, h + 1.6, -1.1, u + .1, h + 1.8, 1.1, TUME); K.takista(u - .25, h - 1, -1.4, u + .25, h + 4, 1.4); }
        B(-3.1, h + YL, -.18, 3.1, h + YL + .3, .18, 0x54381f);
        const kiik = K.lahti(new T.Group()); kiik.position.set(0, h + YL, 0); K.g.add(kiik);
        const osa = (w, hh, d, x, y, z, col) => { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), c(col)); m.position.set(x, y, z); kiik.add(m); };
        for (const u of [-1.9, 1.9]) for (const v of [-.6, .6]) osa(.12, 5.6, .12, u, -2.8, v, 0x8a6a44);
        osa(4.1, .12, 1.4, 0, -5.6, 0, 0x8a6a44); for (const v of [-.65, .65]) { osa(3.8, .08, .08, 0, -4.6, v, 0x8a6a44); }
        for (const u of [-1.9, 0, 1.9]) osa(.14, .14, 1.4, u, -5.7, 0, TUME);
        let hoog = 0, siin = null, out = null;
        const koht = n => [-5.55 * sin(n) - .1 * cos(n), YL - 5.55 * cos(n) + .1 * sin(n)];
        K.tegu({ id: 'kiik', x: 0, z: -2.1, y: h, r: 1.8, label: 'Istu külakiigele', on: () => !G().P.sc, fn: () => { const g = G(), [z, y] = koht(0), q = g.koht(K, 0, z, 0, h + y + .0); hoog = .12; out = [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face]; siin = g.P.sc = { ...q, pose: g.sit, cam: [f.a + H2 + .5, .2, 8.5], out, kiik: 1 }; g.say(g.P, 'lükake keegi', 2); } });
        K.tegu({ id: 'hoog', sc: 1, x: 0, z: 0, y: h, r: 30, on: () => !!siin && G().P.sc === siin, label: 'Anna hoogu', fn: () => { const g = G(); hoog = min(.75, hoog + .14); g.say(g.P, K.pick(['KÕRGEMALE', 'süda jäi alla', 'ma näen merd', 'see õlu tuleb tagasi', 'ÜLE VÕLLI']), 2); if (hoog > .55 && !o.kiik) { o.kiik = 1; g.add(70, 'kiikusid Altja suurel külakiigel'); } } });
        K.tegu({ id: 'maha', sc: 1, x: 0, z: 0, y: h, r: 30, on: () => !!siin && G().P.sc === siin, label: 'Hüppa maha', fn: () => { const g = G(); siin = null; g.P.sc = null; g.P.p.set(out[0], out[1], out[2]); g.P.v.set(0, 0, 0); if (hoog > .5) g.say(g.P, 'maandumine oli halb', 2); } });
        K.tick((dt, t) => { hoog = max(.03, hoog - dt * .025); const n = sin(t * 1.55) * hoog; kiik.rotation.x = n; if (!siin || G()?.P.sc !== siin) { siin = null; return; } const [z, y] = koht(n), q = G().koht(K, 0, z, 0, h + y); siin.x = q.x; siin.y = q.y; siin.z = q.z; });
        // benches, a fire ring, a board and a woman who minds the swing
        for (const [x, z, a] of [[-6, 1, H2], [6, -1, -H2]]) { const y = maa(x, z); K.kastR(x, z, a, 1, .2, y + .4, y + .48, c(PUIT), false); for (const s of [-.8, .8]) K.kastR(x, z + s, a, .1, .16, y - .2, y + .4, c(TUME), false); K.kastR(x, z, a, 1, .2, y, y + .48, null, true); K.iste(x, z, a, { h: .48, y }); }
        { const x = -5, z = 6, y = maa(x, z); for (let i = 0; i < 9; i++) K.mesh(new T.IcosahedronGeometry(.18, 0), c(KIVI), x + sin(i * .7) * .6, y + .08, z + cos(i * .7) * .6); for (let i = 0; i < 4; i++) { const m = K.mesh(new T.CylinderGeometry(.07, .07, .8, 6), c(0x2a1c12), x, y + .2, z); m.rotation.set(H2 - .35, i * PI / 4, 0, 'YXZ'); } for (const [u, v, s] of [[0, 0, 1], [.15, .1, .6], [-.14, -.08, .7]]) K.mesh(new T.ConeGeometry(.17 * s, .6 * s, 6), c(0xff8a20, { emissive: 0xc05000 }), x + u, y + .25 + .25 * s, z + v); K.ring(x, z, .75, y - .5, y + .6);
          K.tegu({ id: 'loke', x: x + 1.4, z, y, r: 1.3, label: 'Küpseta vorsti', fn: () => { const g = G(); g.say(g.P, 'särab...', 1.6); g.hiljem(1.8, () => { g.fx?.('gulp'); g.say(g.P, K.pick(['must väljast, külm seest', 'ideaalne', 'kukkus tulle, sõin ikka']), 2.4); g.varu.elu?.soo?.(12); if (!o.vorst) { o.vorst = 1; g.add(30, 'küpsetasid lõkkel vorsti'); } }); } }); }
        { const x = -3.8, z = -3.4, y = maa(x, z); for (const s of [-.55, .55]) B(x + s - .05, y - .2, z - .05, x + s + .05, y + 1.2, z + .05, TUME); const s = K.silt('ALTJA KÜLAKIIK', 1.5, .42, { bg: '#4a2e1a', fg: '#f0e0b8' }); s.position.set(x, y + 1.25, z - .07); s.rotation.y = PI; K.takista(x - .6, y - .5, z - .1, x + .6, y + 1.5, z + .1); }
        K.inimene({ x: 4.4, z: 3.5, y: maa(4.4, 3.5), a: -2.3, pose: 'seisab', nimi: 'külaeit Liine', look: { age: 74, female: 1, hair: 0xd8d8d0, top: 0x8a3a3a }, jutt: ['minu ajal käidi üle võlli', 'kiik ei ole ühele inimesele', 'võrgukuurid on mere ääres, põhja pool', 'kes oksendab, see peseb'] });
      }
      // ---- the net sheds by the sea, doors to the water
      KUUR.forEach(([x, z, a], i) => {
        const h = maa(x, z), P = (u, y, v) => [x + u * cos(a) + v * sin(a), h + y, z - u * sin(a) + v * cos(a)], w = 3.1, d = 3.9, E = 2.1, R = 4.1;
        const sein = (u0, v0, u1, v1, y0, y1) => { K.mesh(tyk([[P(u0, y0, v0), P(u1, y0, v1), P(u1, y1, v1), P(u0, y1, v0)], [P(u1, y0, v1), P(u0, y0, v0), P(u0, y1, v0), P(u1, y1, v1)]]), palk); };
        sein(-w, -d, w, -d, -.5, E); sein(w, -d, w, d, -.5, E); sein(w, d, -w, d, -.5, E); sein(-w, d, -w, -d, -.5, E);
        for (const s of [-1, 1]) K.mesh(tyk([[P(-w, E, s * d), P(w, E, s * d), P(0, R - .15, s * d)], [P(w, E, s * d), P(-w, E, s * d), P(0, R - .15, s * d)]]), palk);
        for (const s of [-1, 1]) { const q = [P(s * (w + .7), E - .45, -d - .6), P(s * (w + .7), E - .45, d + .6), P(0, R, d + .6), P(0, R, -d - .6)]; K.mesh(tyk(s > 0 ? [[q[1], q[0], q[3], q[2]]] : [q]), olg); K.mesh(tyk(s > 0 ? [q] : [[q[1], q[0], q[3], q[2]]]), c(0x4a3c28)); }
        for (let v = -d - .2; v <= d + .2; v += 1.3) for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.1, 1, .1), c(PUIT), ...P(0, R, v)); m.rotation.set(0, a, s * .7, 'YXZ'); }
        K.kastR(x, z, a, w + .05, d + .05, h - 1, h + E, null, true);
        const k = (u, y0, y1, ww, col, v = -d - .04) => { const p = P(u, 0, v); K.kastR(p[0], p[2], a, ww / 2, .03, h + y0, h + y1, c(col), false); };
        k(0, 0, 1.85, 1.5, TUME); k(0, 0, 1.75, 1.25, i == SEES ? 0x5a4630 : 0x6e5a40, -d - .08); k(.4, .9, 1.05, .1, 0x1c1c1c, -d - .12); k(2, 1, 1.5, .55, 0x222a30);
        if (i == SEES) { const p = P(0, 0, -d - .12); K.uks(p[0], p[2], a + PI, { to: 'kuur', label: 'Astu võrgukuuri', w: 1.4, y: h }); const s = K.silt('VÕRGUKUUR', 1.4, .34, { bg: '#4a2e1a', fg: '#f0e0b8' }); const q = P(0, 2.1, -d - .12); s.position.set(...q); s.rotation.y = a + PI; }
      });
      // nets drying on poles between the sheds
      for (const [x, z] of [[-85, -251], [-55, -251], [-39, -252], [-100, -251]]) { const h = maa(x, z); for (const v of [-3, 3]) { B(x - .07, h - .3, z + v - .07, x + .07, h + 2.1, z + v + .07, PUIT); K.takista(x - .1, h - .5, z + v - .1, x + .1, h + 2, z + v + .1); } B(x - .04, h + 1.95, z - 3, x + .04, h + 2.03, z + 3, PUIT); vork(K, x, z - 3, x, z + 3, h + .5, h + 1.9); }
      // boats pulled ashore, one of them to sit in
      for (const [x, z, a, col] of [[-70, -260, .3, 0x3f5a46], [-42, -261, -.4, 0x8a3a2a]]) { const h = maa(x, z), P = (u, y, v) => [x + u * cos(a) + v * sin(a), h + y, z - u * sin(a) + v * cos(a)];
        const kere = [[-.75, -1.2], [-.5, 1.6], [0, 2.3], [.5, 1.6], [.75, -1.2], [.45, -2], [-.45, -2]];
        kere.forEach(([u, v], i) => { const [p, q] = kere[(i + 1) % kere.length], l = [[P(u * .7, .05, v * .9), P(p * .7, .05, q * .9), P(p, .62, q), P(u, .62, v)]]; K.mesh(tyk(l), c(col)); K.mesh(tyk([[l[0][1], l[0][0], l[0][3], l[0][2]]]), c(0x7a6448)); });
        for (const v of [-.8, .6]) K.kastR(...[P(0, 0, v)[0], P(0, 0, v)[2]], a, .66, .14, h + .4, h + .46, c(PUIT), false); K.kastR(x, z, a, .75, 2, h - .3, h + .6, null, true); }
      K.tegu({ id: 'paat', x: -71, z: -257, y: maa(-71, -257), r: 2.2, label: 'Lükka paati', fn: () => { const g = G(); g.say(g.P, K.pick(['ei liigu', 'selg ütles krõks', 'paat on siin abielus']), 2.4); if (!o.paat) { o.paat = 1; g.add(20, 'ei lükanud paati vette'); } } });
      // the smoke oven and the fisherman who smokes räim
      { const x = -55, z = -243, y = maa(x, z); B(x - .7, y - .3, z - .6, x + .7, y + .5, z + .6, KIVI, true); B(x - .55, y + .5, z - .5, x + .55, y + 1.6, z + .5, 0x2a2420, true); B(x - .7, y + 1.6, z - .65, x + .7, y + 1.72, z + .65, TUME); K.mesh(new T.CylinderGeometry(.12, .12, .5, 8), c(0x1c1c1c), x, y + 1.95, z);
        const suits = K.inimene({ x: x + 1.5, z: z + .2, y, a: -H2, pose: 'tootab', nimi: 'suitsutaja Ärni', look: { age: 57, hair: 0x6a5a4a, beard: true, top: 0x2a3a4a }, jutt: ['lepalaast, muud ei pane', 'räim on küps kui lõhnab', 'kajakas jälgib mind nädalaid'] });
        K.tegu({ id: 'raim', x, z: z + 1.5, y, r: 1.4, label: 'Osta suitsuräim (2 €)', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(suits, 'kaks eurot, saba kaasa', 2.4); g.fx?.('gulp'); g.puff?.(new T.Vector3(...(q => [q.x, q.y, q.z])(g.koht(K, x, z, 0, y + 2.2))), 10, 0xb8b8b0, { sp: .3, up: 1, s: .12, life: 1.8 }); g.say(g.P, K.pick(['SEE ON KUUM', 'pea ka v', 'nüüd lõhnan nädala']), 2.4); g.varu.elu?.soo?.(12); if (!o.raim) { o.raim = 1; g.add(40, 'sõid Altja suitsuräime'); } } }); }
      // stones along the shore, a big one to climb
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) { const x = -105 + r() * 90, z = -261 - r() * 14, q = .2 + r() * r() * 1.1; if (hypot(x + 70, z + 260) < 4 || hypot(x + 42, z + 261) < 4) continue; K.mesh(new T.IcosahedronGeometry(q, 0), c(i % 3 ? KIVI : 0x6e6a64), x, maa(x, z) + q * .2, z); if (q > .5) K.ring(x, z, q * .8, maa(x, z) - 1, maa(x, z) + q); }
      { const x = -24, z = -262, y = maa(x, z); K.mesh(new T.IcosahedronGeometry(1.8, 1), c(0x7a746c), x, y + .3, z).scale.y = .65; K.ring(x, z, 1.7, y - 1, y + 1.4);
        K.tegu({ id: 'kivi', x, z: z + 2.3, y, r: 1.3, label: 'Patsuta suurt kivi', fn: () => { const g = G(); g.say(g.P, K.pick(['jääaeg tõi, keegi ei viinud', 'kivi ei vasta. tark', 'soe külg on soe']), 2.4); } }); }
    },
    sees: {
      kuur: {
        h: 3, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, { palk } = pildid(K), [x, z, a] = KUUR[SEES], f = K.raam, W = K.G?.W, h = W?.ground ? W.ground(...K.linna(x, z)) - f.y : 0, w = 3, d = 3.8, H = 2.8;
          const at = (u, v) => [x + u * cos(a) + v * sin(a), z - u * sin(a) + v * cos(a)];
          const k = (u, v, hu, hv, y0, y1, col, s = false) => K.kastR(...at(u, v), a, hu, hv, h + y0, h + y1, typeof col == 'number' ? c(col) : col, s);
          const q = [at(-w, -d), at(w, -d), at(w, d), at(-w, d)], xs = q.map(p => p[0]), zs = q.map(p => p[1]);
          K.pind(min(...xs), min(...zs), max(...xs), max(...zs), h);
          k(0, 0, w, d, -.2, 0, 0x7a6448); k(0, 0, w, d, H, H + .15, 0x54402a); for (const v of [-2, 0, 2]) k(0, v, w, .09, H - .2, H, TUME);
          q.forEach((p, i) => { const n = q[(i + 1) % 4], g = new T.BufferGeometry(), y0 = h, y1 = h + H, P = [p[0], y0, p[1], n[0], y0, n[1], n[0], y1, n[1], p[0], y0, p[1], n[0], y1, n[1], p[0], y1, p[1]], L = hypot(n[0] - p[0], n[1] - p[1]) / 2; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, L, 0, L, 1.4, 0, 0, L, 1.4, 0, 1.4], 2)); g.computeVertexNormals(); K.mesh(g, palk); });
          for (const [u, v, hu, hv] of [[0, -d - .1, w, .1], [0, d + .1, w, .1], [-w - .1, 0, .1, d], [w + .1, 0, .1, d]]) k(u, v, hu, hv, 0, H, null, true);
          k(0, -d + .03, .65, .02, 0, 2, 0x5a4630); k(.4, -d + .07, .05, .03, .95, 1.1, 0x1c1c1c);
          K.uks(...at(0, -d + .08), a, { to: null, label: 'Mine õue', w: 1.4, y: h });
          k(w - .03, 0, .02, .5, 1.2, 1.9, c(0xcfe4f0, { emissive: 0x6a8a9a }));
          K.valgus(x, h + 2.3, z, 0xffc070, 8, 9); k(0, 0, .14, .14, 2.3, 2.55, c(0xffd890, { emissive: 0xd89030 }));
          // nets on the back and side walls
          vork(K, ...at(-2.8, d - .12), ...at(2.8, d - .12), h + .7, h + 2.4); vork(K, ...at(-w + .12, -1), ...at(-w + .12, 1.6), h + 1.1, h + 2.3, false);
          // räim drying under the ceiling
          k(1.4, .8, .02, 1.4, 2.28, 2.32, TUME); for (let i = 0; i < 9; i++) { const [px, pz] = at(1.4, -.4 + i * .28); K.mesh(new T.SphereGeometry(.06, 6, 4).scale(.5, 2.4, .7), c(0xb89048), px, h + 2.1, pz); }
          // barrels, a pile of nets to lie on, a bench and a table
          for (const [u, v] of [[2.5, 3.2], [2.5, 2.4], [1.7, 3.3]]) { const [px, pz] = at(u, v); K.mesh(new T.CylinderGeometry(.34, .3, .8, 10), c(0x7a5430), px, h + .4, pz); for (const y of [.15, .65]) K.mesh(new T.CylinderGeometry(.35, .35, .05, 10), c(0x333336), px, h + y, pz); K.ring(px, pz, .36, h, h + .8); }
          k(-1.9, 2.8, .9, .6, 0, .38, VORK); k(-1.9, 2.8, .7, .45, .38, .46, 0x6a7a62);
          k(-2.6, -.4, .24, 1, .4, .47, PUIT); for (const v of [-1.2, .4]) k(-2.6, v, .2, .06, 0, .4, TUME); k(-2.6, -.4, .24, 1, 0, .47, null, true);
          for (const v of [-.8, .1]) K.iste(...at(-2.55, v), a + H2, { h: .47, y: h });
          k(-1.5, -.4, .4, .55, .68, .75, 0x9a7448); for (const v of [-.8, 0]) k(-1.5, v, .3, .05, 0, .68, TUME); k(-1.5, -.4, .4, .55, 0, .75, null, true);
          for (const v of [-.65, -.15]) { const [px, pz] = at(-1.5, v); K.mesh(new T.CylinderGeometry(.06, .05, .14, 8), c(0x8a5a2e), px, h + .82, pz); }
          const vana = K.inimene({ x: at(.3, 2.6)[0], z: at(.3, 2.6)[1], y: h, a: a + PI, pose: 'tootab', nimi: 'võrgumeister Jüri', look: { age: 77, hair: 0xe0e0d8, beard: true, top: 0x3a4a3a }, jutt: ['üks silm korraga', 'mu isa püüdis siin, räim oli suurem', 'see auk on hüljese tehtud', 'istu, võta õlut'] });
          K.tegu({ id: 'paranda', x: at(0, 1.4)[0], z: at(0, 1.4)[1], y: h, r: 1.2, label: 'Paranda võrku', fn: () => { const g = G(), n = o.sole = (o.sole || 0) + 1; g.say(g.P, ['näpp sõlmes', 'auk läks suuremaks', 'üks silm valmis', 'kaks silma. olen meister', 'VÕRK ON TERVE'][min(n, 5) - 1], 2.2); if (n == 5) { g.add(80, 'parandasid Altja võrgu'); g.say(vana, 'nüüd oled küla oma', 2.6); } } });
          K.tegu({ id: 'olu', x: at(-.7, -.4)[0], z: at(-.7, -.4)[1], y: h, r: 1, label: 'Võta kodune õlu (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(vana, 'kolm eurot, pärm maksab', 2.4); g.take('beer'); g.say(vana, K.pick(['kaerast ja kadakast', 'ära küsi retsepti']), 2.4); } });
          let lamab = null;
          K.tegu({ id: 'maga', x: at(-.6, 2.8)[0], z: at(-.6, 2.8)[1], y: h, r: 1.1, label: 'Heida võrkudele', on: () => !G().P.sc, fn: () => { const g = G(), q = g.koht(K, ...at(-1.9, 2.8), a + H2, h + .46); lamab = g.P.sc = { ...q, pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, cam: [f.a + a, .9, 2.8], eye: .5, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face] }; g.say(g.P, K.pick(['lõhnab nagu räim', 'viis minutit. või talv', 'korgid torgivad']), 2.6); g.varu.elu?.lahe?.(20); if (!o.uni) { o.uni = 1; g.add(30, 'magasid kalavõrkudel'); } } });
          K.tegu({ id: 'ules', x: x, z: z, y: h, r: 30, sc: 1, on: () => !!lamab && G().P.sc === lamab, label: 'Tõuse püsti', fn: () => G().pysti() });
        }
      }
    }
  });
}
