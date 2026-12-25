// Altja kõrts: the long low log house of the fishing village under a thick thatched roof, with the kitchen wing at the back, tables, the well, nets; inside mulgikapsas and kali. Frame: the middle of the long house, +z the road, -z the green, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || q.map(v => [(Math.abs(v[0]) + Math.abs(v[2])) / 2, v[1] / 2]); for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  function pildid(K) {
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const korda = m => { m.emissive?.setHex(0); m.emissiveMap = null; m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.needsUpdate = true; return m; };
    const palk = korda(K.tex(256, 256, g => { for (let j = 0; j < 8; j++) { const y = j * 32, v = r() * 20 | 0, gr = g.createLinearGradient(0, y, 0, y + 32); gr.addColorStop(0, `rgb(${70 + v},${52 + v},${38 + v})`); gr.addColorStop(.4, `rgb(${136 + v},${108 + v},${80 + v})`); gr.addColorStop(1, `rgb(${60 + v},${44 + v},${32 + v})`); g.fillStyle = gr; g.fillRect(0, y, 256, 32); g.fillStyle = '#c2b496'; g.fillRect(0, y, 256, 2); g.strokeStyle = 'rgba(30,20,10,.5)'; for (let i = 0; i < 9; i++) { const x = r() * 256, yy = y + 6 + r() * 20; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 8 + r() * 30, yy + r() * 3 - 1.5); g.stroke(); } } }));
    const olg = korda(K.tex(256, 256, g => { g.fillStyle = '#8a7a58'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 3200; i++) { const x = r() * 256, y = r() * 256, v = r() * 70 | 0; g.strokeStyle = `rgb(${90 + v},${78 + v},${48 + v * .7 | 0})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y + 8 + r() * 14); g.stroke(); } for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(40,30,16,.3)'; g.fillRect(0, j * 64 + 58, 256, 6); } }));
    return { palk, olg };
  }
  const mur = (K, m, x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); K.mesh(tyk([[[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]], [[[0, y0 / 2], [l / 2, y0 / 2], [l / 2, y1 / 2], [0, y1 / 2]]]), m, 0, 0, 0); };
  // a jug-like kali mug in the hand
  const kali = (G, K) => G.item && (G.item.kali ||= { n: 'kali', joob: 0, make() { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.055, .05, .14, 9), K.mat(0x8a5a2e), 0, 0, 0, g); World.mesh(new T.CylinderGeometry(.052, .052, .02, 9), K.mat(0xe8d8b0), 0, .075, 0, g); World.mesh(new T.TorusGeometry(.04, .012, 5, 8), K.mat(0x6a4020), .065, 0, 0, g); return g; } });

  Koht({
    id: 'altja_korts', nimi: 'Altja kõrts', x: 77332, z: -18868, a: -1.457, r: 30, kaugus: 350, etak: [319820], takso: [77315, -18862, -1.457], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, { palk, olg } = pildid(K), W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
      const X0 = -14.5, X1 = 14.7, Z0 = -5.2, Z1 = 5.4, H = 2.6, KIVI = 0x8d8a80, PUIT = 0x6a4a2e, VALGE = 0xe8e2d0;
      // log walls on a stone footing
      for (const [a, b, d, e] of [[X0, Z1, X1, Z1], [X1, Z1, X1, Z0], [X1, Z0, 11.6, Z0], [11.6, Z0, 11.6, -15.8], [11.6, -15.8, 5.6, -15.8], [5.6, -15.8, 5.6, Z0], [5.6, Z0, X0, Z0], [X0, Z0, X0, Z1]]) { mur(K, palk, a, b, d, e, .35, H); mur(K, c(KIVI), a, b, d, e, -.7, .35); }
      K.takista(X0, -1, Z0, X1, H, Z1); K.takista(5.6, -1, -15.8, 11.6, H, Z0);
      // the thatch: the long roof with half-hipped ends, the wing with a gable
      const E = 2.45, R = 6.4, a = [X0 - .7, E, Z1 + .8], b = [X1 + .7, E, Z1 + .8], d = [X1 + .7, E, Z0 - .8], e = [X0 - .7, E, Z0 - .8], p = [X0 + 2.6, R, .1], q = [X1 - 2.6, R, .1];
      const katus = l => K.mesh(tyk(l, l.map(t => t.map(v => [(v[0] + v[2]) / 3, v[1] / 2]))), olg, 0, 0, 0);
      katus([[a, b, q, p], [d, e, p, q], [b, d, q], [e, a, p]]);
      for (const t of [[a, b], [b, d], [d, e], [e, a]]) { const [u, v] = t, l = [u[0], u[1] - .28, u[2]], m = [v[0], v[1] - .28, v[2]]; K.mesh(tyk([[l, m, v, u]]), c(0x6e5f40)); K.mesh(tyk([[u, v, m, l]]), c(0x54462e)); }
      K.mesh(tyk([[a, e, d, b]]), c(0x4a3a26)); // under side
      { const wa = 5, wb = 12.2, zk = -16.5, zs = -3.5, m = 8.6, f = 4.9, A = [wa, E - .15, zk], Bv = [wb, E - .15, zk], P = [m, f, zk], C = [wa, E - .15, zs], D = [wb, E - .15, zs], Q = [m, f, zs]; katus([[A, C, Q, P], [D, Bv, P, Q]]); mur(K, palk, 11.6, -15.8, 5.6, -15.8, H - .2, H); K.mesh(tyk([[Bv.map((v, i) => i == 0 ? 11.6 : i == 2 ? -15.8 : v), [5.6, E - .15, -15.8], [m, f - .2, -15.8]]]), palk); }
      for (let x = p[0] - .4; x <= q[0] + .4; x += .9) for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.1, .9, .1), c(PUIT), x, R - .05, .1).rotation.x = s * .7;
      for (const x of [-8.5, 3.5]) { B(x - .45, 4.5, -.6, x + .45, 7.3, .8, 0x9a5a44); B(x - .55, 7.3, -.7, x + .55, 7.45, .9, 0x3a3430); }
      // windows: small, white, six panes
      const aken = (x, z, n) => { const k = (u, y0, y1, w, t, col) => K.kastR(x + u * Math.cos(n) + t * Math.sin(n), z - u * Math.sin(n) + t * Math.cos(n), n, w / 2, .025, y0, y1, c(col), false); k(0, 1.05, 2.05, 1, .02, VALGE); k(0, 1.13, 1.97, .84, .04, 0x2e3a44); k(0, 1.13, 1.97, .05, .06, VALGE); k(0, 1.52, 1.58, .84, .065, VALGE); k(0, .97, 1.05, 1.16, .08, PUIT); };
      for (const x of [-12.4, -9, -5.6, -2.2, 4.4, 7.8, 11.4]) aken(x, Z1, 0); for (const x of [-12, -3.5, 0, 3, 13.4]) aken(x, Z0, PI); for (const z of [-2.4, 2.6]) { aken(X1, z, H2); aken(X0, z, -H2); } for (const z of [-13, -9]) { aken(11.6, z, H2); aken(5.6, z, -H2); }
      // the doors and their porches
      const uks = (x, z, s) => { const k = (x0, y0, x1, y1, d0, d1, col) => B(x0, y0, Math.min(z + s * d0, z + s * d1), x1, y1, Math.max(z + s * d0, z + s * d1), col); k(x - .8, 0, x + .8, 2.25, 0, .05, PUIT); k(x - .65, 0, x + .65, 2.1, .05, .08, 0x3f5a46); for (const y of [.35, 1.6]) k(x - .65, y, x + .65, y + .1, .08, .1, 0x2a2a28); k(x + .38, 1, x + .46, 1.12, .08, .14, 0x1c1c1c); k(x - 1.1, -.4, x + 1.1, .08, 0, 1, KIVI); };
      uks(1, Z1, 1); uks(-7, Z0, -1);
      for (const x of [-.4, 2.4]) { B(x - .08, maa(x, Z1 + 1.5) - .2, Z1 + 1.4, x + .08, 2.5, Z1 + 1.56, PUIT); K.ring(x, Z1 + 1.48, .14, 0, 2.4); }
      katus([[[-.9, 2.35, Z1 + 1.8], [2.9, 2.35, Z1 + 1.8], [1, 3.6, Z1 + .5]], [[2.9, 2.35, Z1 + 1.8], [2.9, 2.7, Z1], [1, 3.6, Z1 + .5]], [[-.9, 2.7, Z1], [-.9, 2.35, Z1 + 1.8], [1, 3.6, Z1 + .5]]]);
      const s = K.silt('KÕRTS', 1.5, .34, { bg: '#4a2e1a', fg: '#f0e0b8' }); s.position.set(1, 2.42, Z1 + 1.82);
      K.uks(1, Z1 + .05, 0, { to: 'saal', label: 'Astu kõrtsi', w: 1.3 }); K.uks(-7, Z0 - .05, PI, { to: 'saal', label: 'Mine tagauksest', w: 1.3 });
      // tables on the grass, the well, the woodpile, a fence of slanting poles by the road
      const laud = (x, z) => { const h = maa(x, z); B(x - 1.1, h + .72, z - .4, x + 1.1, h + .8, z + .4, 0x8a6a44); for (const u of [-.85, .85]) B(x + u - .08, h - .1, z - .25, x + u + .08, h + .72, z + .25, PUIT); K.takista(x - 1.1, h - .2, z - .4, x + 1.1, h + .8, z + .4); for (const v of [-.85, .85]) { B(x - 1.1, h + .4, z + v - .17, x + 1.1, h + .46, z + v + .17, 0x8a6a44); for (const u of [-.85, .85]) B(x + u - .06, h - .1, z + v - .1, x + u + .06, h + .4, z + v + .1, PUIT); K.iste(x, z + v, v < 0 ? 0 : PI, { h: .46, y: h }); } };
      laud(-8, 9.5); laud(-3.5, 9.5); laud(7.5, 9.5);
      { const x = 12.8, z = 10.5, h = maa(x, z); K.mesh(new T.CylinderGeometry(.75, .8, .9, 10), c(KIVI), x, h + .4, z); K.mesh(new T.CylinderGeometry(.6, .6, .02, 10), c(0x20303a), x, h + .86, z); for (const u of [-.7, .7]) B(x + u - .07, h, z - .07, x + u + .07, h + 2.2, z + .07, PUIT); B(x - .9, h + 2.1, z - .06, x + .9, h + 2.22, z + .06, PUIT); K.mesh(new T.CylinderGeometry(.14, .12, .25, 8), c(0x6a5236), x + .15, h + 1.3, z); B(x + .14, h + 1.4, z - .01, x + .16, h + 2.1, z + .01, 0x3a3a3a); K.ring(x, z, .85, h - .5, h + 1.5);
        K.tegu({ id: 'kaev', x: x - 1.4, z, y: h, r: 1.3, label: 'Hüüa kaevu', fn() { G().say(G().P, K.pick(['HALLOOO', 'kaev ütles: halloo ise', 'keegi all küsis õlut']), 2.4); if (!o.kaev) { o.kaev = 1; G().add(20, 'rääkisid Altja kaevuga'); } } }); }
      for (let i = 0; i < 40; i++) { const x = 15.6 + (i % 2) * .05, z = -3.6 + (i % 10) * .34, y = .15 + (i / 10 | 0) * .3; K.mesh(new T.CylinderGeometry(.15, .15, .7, 6), c(i % 3 ? 0xa8845a : 0x8a6a46), x, maa(x, z) + y, z).rotation.z = H2; } K.takista(15.2, -1, -3.8, 16, 1.4, -.2);
      for (let x = -15; x <= 15; x += 1.1) { if (x > -2 && x < 4) continue; const h = maa(x, 15); B(x - .05, h, 14.95, x + .05, h + 1, 15.05, PUIT); const k = K.mesh(new T.BoxGeometry(1.7, .07, .05), c(0x8a7458), x + .5, h + .6, 15); k.rotation.z = .5; } K.takista(-15, -1, 14.9, -2, 1, 15.1); K.takista(4.2, -1, 14.9, 15.4, 1, 15.1);
      // two boats' worth of nets drying, a man mending them
      for (const x of [11.5, 14.5]) { const z = -12, hh = maa(x, z); B(x - .06, hh, z - .06, x + .06, hh + 1.8, z + .06, PUIT, true); } { const hh = maa(13, -12); B(11.5, hh + 1.72, -12.04, 14.5, hh + 1.78, -11.96, PUIT); for (let x = 11.6; x < 14.5; x += .18) B(x, hh + .7, -12.01, x + .012, hh + 1.72, -11.99, 0x4a5a50); for (let y = .8; y < 1.7; y += .18) B(11.5, hh + y, -12.01, 14.5, hh + y + .012, -11.99, 0x4a5a50); for (const x of [11.9, 12.8, 13.9]) K.mesh(new T.SphereGeometry(.09, 6, 4), c(0xd86a2a), x, hh + 1.1, -12);
        const m = K.inimene({ x: 13, z: -13, y: maa(13, -13), a: 0, pose: 'tootab', nimi: 'Manivald', look: { age: 66, hair: 0xb8b8b0, top: 0x2a4a5a, beard: true }, jutt: ['võrk on katki, mina ka', 'räim tuleb siis kui tuleb', 'eile püüdsin kummiku', 'sees antakse süüa, mine'] });
        K.tegu({ id: 'vork', x: 13, z: -11, y: hh, r: 1.2, label: 'Uuri kalavõrku', fn() { G().say(G().P, K.pick(['näpp jäi kinni', 'siin on auk, kala teab', 'lõhnab nagu eelmine suvi']), 2.4); } }); }
    },
    sees: {
      saal: {
        h: 2.9, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, { palk } = pildid(K), H = 2.9, X0 = -14.2, X1 = 14.4, Z0 = -4.9, Z1 = 5.1, PUIT = 0x6a4a2e, TUME = 0x3a2818;
          const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
          K.pind(X0, Z0, X1, Z1, 0); K.pind(5.9, -15.5, 11.3, Z0 + .1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x7a5a3a); B(5.9, -.2, -15.5, 11.3, 0, Z0, 0x6a6460); for (let z = Z0 + .5; z < Z1; z += .5) B(X0, 0, z, X1, .004, z + .015, TUME);
          B(X0, H, Z0, X1, H + .15, Z1, 0x8a6a48); B(5.9, H, -15.5, 11.3, H + .15, Z0, 0x8a6a48); for (let x = X0 + 2; x < X1; x += 3.2) B(x - .12, H - .2, Z0, x + .12, H, Z1, TUME);
          // inner faces of the log walls (seen from inside)
          for (const [a, b, d, e] of [[X1, Z1, X0, Z1], [X0, Z1, X0, Z0], [X0, Z0, 5.9, Z0], [5.9, Z0, 5.9, -15.5], [5.9, -15.5, 11.3, -15.5], [11.3, -15.5, 11.3, Z0], [11.3, Z0, X1, Z0], [X1, Z0, X1, Z1]]) { mur(K, palk, a, b, d, e, 0, H); const l = Math.hypot(d - a, e - b), nx = (e - b) / l * .1, nz = -(d - a) / l * .1; K.takista(Math.min(a, d, a + nx, d + nx), 0, Math.min(b, e, b + nz, e + nz), Math.max(a, d, a + nx, d + nx), H, Math.max(b, e, b + nz, e + nz)); }
          for (const [x, z, s] of [[1, Z1, -1], [-7, Z0, 1]]) { B(x - .7, 0, z + s * .02, x + .7, 2.2, z + s * .06, 0x3f5a46); B(x + .4, 1, z + s * .06, x + .5, 1.12, z + s * .12, 0x1c1c1c); }
          K.uks(1, Z1 - .08, PI, { to: null, label: 'Mine õue', w: 1.3 }); K.uks(-7, Z0 + .08, 0, { to: null, label: 'Mine tagaõue', w: 1.3 });
          // windows with daylight
          const valge = c(0xcfe4f0, { emissive: 0x6a8a9a }), aken = (x, z, n) => { const k = (u, y0, y1, w, t, m) => K.kastR(x + u * Math.cos(n) + t * Math.sin(n), z - u * Math.sin(n) + t * Math.cos(n), n, w / 2, .02, y0, y1, m, false); k(0, 1, 2, 1, .03, c(0xe8e2d0)); k(0, 1.08, 1.92, .84, .05, valge); k(0, 1.08, 1.92, .05, .07, c(0xe8e2d0)); k(0, 1.47, 1.53, .84, .075, c(0xe8e2d0)); k(0, .92, 1, 1.2, .1, c(PUIT)); };
          for (const x of [-12.4, -9, -5.6, -2.2, 4.4, 7.8, 11.4]) aken(x, Z1, PI); for (const x of [-12, -3.5, 0, 3, 13.4]) aken(x, Z0, 0); for (const z of [-2.4, 2.6]) { aken(X1, z, -H2); aken(X0, z, H2); }
          for (const x of [-10, -2, 6, 11]) { B(x - .02, 2.35, -.02, x + .02, H, .02, TUME); B(x - .18, 2.2, -.18, x + .18, 2.36, .18, c(0xffd890, { emissive: 0xd89030 })); K.valgus(x, 2.1, 0, 0xffc880, 6, 9); }
          // long tables with benches
          const laud = (x, z, l) => { B(x - l / 2, .72, z - .45, x + l / 2, .8, z + .45, 0x9a7448); for (const u of [-l / 2 + .25, l / 2 - .25]) B(x + u - .08, 0, z - .3, x + u + .08, .72, z + .3, PUIT); K.takista(x - l / 2, 0, z - .45, x + l / 2, .8, z + .45); for (const v of [-.9, .9]) { B(x - l / 2, .4, z + v - .17, x + l / 2, .46, z + v + .17, 0x8a6438); for (const u of [-l / 2 + .25, l / 2 - .25]) B(x + u - .06, 0, z + v - .1, x + u + .06, .4, z + v + .1, PUIT); for (let u = -l / 2 + .6; u < l / 2 - .3; u += 1.1) K.iste(x + u, z + v, v < 0 ? 0 : PI, { h: .46 }); } for (let u = -l / 2 + .5; u < l / 2; u += 1.2) { K.mesh(new T.CylinderGeometry(.07, .06, .13, 8), c(0x8a5a2e), x + u, .86, z - .15); K.mesh(new T.CylinderGeometry(.13, .08, .06, 9), c(0xb8763a), x + u + .4, .83, z + .12); } };
          laud(-9.5, -2.4, 3.6); laud(-9.5, 2.4, 3.6); laud(-3.6, 2.6, 3); laud(8, 2.4, 3.6);
          const vaat = (x, z, pose, a, q) => K.inimene({ x, z, a, pose, ...q });
          const juku = vaat(-9.8, -3.3, 'istub', 0, { nimi: 'Juku', look: { age: 72, hair: 0xd8d8d0, beard: true, top: 0x4a3a2a }, jutt: ['ma nägin kord näkki', 'ta küsis raha', 'isa vedas piiritust, paadiga', 'paat läks põhja, piiritus mitte', 'kapsas on täna teine päev, parim'] });
          K.tegu({ id: 'lugu', x: -8.2, z: -3.4, r: 1.3, label: 'Kuula merejuttu', fn() { const g = G(), n = o.lugu = (o.lugu || 0) + 1; g.say(juku, ['üks mees läks merele ja tuli naisega', 'see naine oli hüljes', 'hüljes oli parem kokk', 'lõpp. osta mulle kali'][(n - 1) % 4], 3); if (n == 4) g.add(50, 'kuulasid Juku jutu lõpuni'); } });
          // the accordion
          vaat(-13.3, .2, 'seisab', H2, { nimi: 'Kusta', look: { age: 54, hair: 0x6a4a2a, top: 0x8a2a2a }, jutt: ['ma tean kolme lugu', 'neljas on esimene tagurpidi', 'jootraha mütsi'] });
          for (let i = 0; i < 5; i++) B(-13.05 + .001 * i, 1, .02 + i * .07, -12.9, 1.35, .065 + i * .07, i % 2 ? 0xa82a22 : 0x1c1c1c);
          let lugu = 0;
          K.tegu({ id: 'pill', x: -12.2, z: .2, r: 1.3, label: 'Telli lugu (1 €)', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi loo jaoks pole', 2); lugu++; g.varu?.helid?.mangi?.('klirin', g.P.p.x, g.P.p.z, .6); g.say(g.P, ['ooo, see on merelaul', 'sama lugu, kiiremini', 'kogu kõrts vaikib, hirmust'][(lugu - 1) % 3], 2.6); g.cheer(); if (!o.pill) { o.pill = 1; g.add(30, 'tellisid lõõtsalugu'); } } });
          // the bar with the kali barrel
          B(3, 0, -3.3, 5.7, 1.05, -2.7, PUIT, true); B(2.95, 1.05, -3.35, 5.75, 1.12, -2.65, TUME);
          for (const x of [3.6, 4.9]) { K.mesh(new T.CylinderGeometry(.4, .4, .9, 12), c(0x8a5a2e), x, 1.3, -4.4).rotation.x = H2; for (const z of [-4.75, -4.05]) K.mesh(new T.TorusGeometry(.4, .025, 4, 14), c(0x2a2a2a), x, 1.3, z); B(x - .35, 0, -4.7, x + .35, .9, -4.1, TUME); B(x - .04, 1.12, -3.95, x + .04, 1.2, -3.85, 0xc8a040); }
          { const s = K.silt('KALI 2 €\nÕLU 4 €', 1.3, .7, { bg: '#3a2414', fg: '#f0e0b8' }); s.position.set(1.9, 1.9, Z0 + .03); }
          K.ring(1.9, -4.4, .1, 0, 1);
          const liisu = vaat(4.3, -3.8, 'seisab', 0, { nimi: 'Marta', look: { age: 34, female: 1, hair: 0xc89048, top: 0x2f4a7a }, jutt: ['kali on kodune, õlu mitte', 'mulgikapsas on köögis', 'noaga lauda ei lõigata', 'kiik on küla teises otsas'] });
          K.tegu({ id: 'kali', x: 3.6, z: -1.9, r: 1, label: 'Võta kali (2 €)', fn() { const g = G(); if (!g.maksa(2)) return g.say(liisu, 'kaks eurot, kallis', 2.4); kali(g, K); g.take('kali'); g.say(liisu, K.pick(['terviseks', 'ettevaatust, käärib veel', 'leivast tehtud, ausalt']), 2.4); if (!o.kali) { o.kali = 1; g.add(30, 'said Altja kalja'); } } });
          K.tegu({ id: 'olu', x: 5.1, z: -1.9, r: 1, label: 'Võta õlu (4 €)', fn() { const g = G(); if (!g.maksa(4)) return g.say(liisu, 'võlgu ainult küla omadele', 2.4); g.take('beer'); g.say(liisu, 'vahu eest ei küsi', 2.4); } });
          // the warm stove one may sit on
          B(-.9, 0, 3.2, .0, 1.9, Z1 - .1, 0xe4ded0, true); B(-2.4, 0, 3.2, -.9, .46, Z1 - .1, 0xd8d0c0, true); B(-.95, 1.9, 3.15, .05, 2, Z1, TUME); B(-.6, .5, 3.17, -.2, .9, 3.2, 0x1c1c1c); B(-.52, .56, 3.15, -.28, .76, 3.17, c(0xff8a20, { emissive: 0xc05000 }));
          K.iste(-1.65, 3.7, PI, { h: .46 }); K.valgus(-.4, .8, 2.8, 0xff8a40, 4, 4);
          K.tegu({ id: 'ahi', x: -.45, z: 2.5, r: 1.1, label: 'Soojenda perset', fn() { const g = G(); g.say(g.P, K.pick(['ooo jaa', 'nüüd lõhnab kõrbenult', 'siia ma jään']), 2.4); g.varu.elu?.lahe?.(8); } });
          // the kitchen in the wing
          B(8.8, 0, -15.5, 11.3, .9, -14.2, 0xc8c0b0, true); B(9.3, .9, -15.3, 10.9, .95, -14.4, 0x2a2a2a); K.mesh(new T.CylinderGeometry(.45, .36, .5, 12), c(0x3a3a40), 10.1, 1.2, -14.85); K.mesh(new T.CylinderGeometry(.42, .42, .03, 12), c(0xb8a850), 10.1, 1.45, -14.85); for (let i = 0; i < 6; i++) K.mesh(new T.BoxGeometry(.12, .06, .1), c(0x9a5a3a), 9.9 + i % 3 * .2, 1.48, -15 + (i / 3 | 0) * .25);
          B(5.9, 0, -13, 6.5, .85, -9, PUIT, true); B(5.9, .85, -13.05, 6.55, .9, -8.95, 0x9a7448); for (let z = -12.5; z < -9; z += .9) K.mesh(new T.SphereGeometry(.2, 8, 6).scale(1, .8, 1), c(0xa8c070), 6.2, 1.05, z);
          for (const z of [-10, -8.6, -7.2]) { K.mesh(new T.CylinderGeometry(.3, .26, .75, 10), c(0x7a5430), 10.8, .38, z); K.ring(10.8, z, .32, 0, .8); }
          K.valgus(8.6, 2.4, -11, 0xffd8a0, 5, 8); K.valgus(8.6, 2.4, -6, 0xffd8a0, 3, 5);
          const kokk = vaat(8.4, -13.8, 'tootab', 0, { nimi: 'Vaike', look: { age: 61, female: 1, hair: 0x9a9a90, top: 0xd8d0c0 }, jutt: ['kapsas, kruup, siga. kõik', 'retsept on saladus: kauem', 'kes köögis segab, see koorib', 'eile keegi küsis salatit. läks ära'] });
          K.tegu({ id: 'kapsas', x: 10, z: -13.2, r: 1.2, label: 'Söö mulgikapsast (6 €)', fn() { const g = G(); if (!g.maksa(6)) return g.say(kokk, 'kuus eurot, nuusutada saab tasuta', 2.6); g.fx('gulp'); g.varu.elu?.soo?.(20); g.say(g.P, K.pick(['SEE ON HEA', 'kõht on nüüd kapsas', 'vanaema tegi sama, pahem', 'toss tuleb hiljem']), 2.4); if (!o.kapsas) { o.kapsas = 1; g.add(80, 'sõid Altjal mulgikapsast'); } } });
          K.tegu({ id: 'tynn', x: 10, z: -8.6, r: 1, label: 'Piilu tünni', fn() { G().say(G().P, K.pick(['hapukapsas. kogu maailm', 'keegi on siin näppudega käinud', 'see vaatas vastu']), 2.4); } });
          // nets, an anchor and dried fish on the walls
          for (let x = 9.6; x < 13; x += .22) B(x, 1.2, Z0 + .02, x + .012, 2.5, Z0 + .04, 0x8a9088); for (let y = 1.3; y < 2.5; y += .22) B(9.5, y, Z0 + .02, 13.1, y + .012, Z0 + .04, 0x8a9088);
          for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.07, 6, 4).scale(.6, 2.6, .5), c(0xb89048), -5 + i * .28, 2.15, Z0 + .14);
          B(-5.2, 2.35, Z0 + .08, -3.4, 2.39, Z0 + .12, TUME);
          K.tegu({ id: 'raim', x: -4.3, z: -3.9, r: 1, label: 'Näppa räim', fn() { const g = G(), n = o.raim = (o.raim || 0) + 1; if (n > 6) return g.say(g.P, 'otsas, ainult nöör', 2); g.fx('gulp'); g.say(g.P, K.pick(['soolane', 'Marta nägi', 'pea jätsin järele']), 2); } });
          K.asi('tynn', -13.4, -4.1, 0); K.asi('riiul', -2, Z0 + .25, 0);
        }
      }
    }
  });
}
