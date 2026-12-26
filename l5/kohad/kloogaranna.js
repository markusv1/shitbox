// Kloogaranna: the little halt in the pine forest (a low platform, a shelter, the name) and a few hundred metres on the sandy beach with towels, parasols, a cabin, a volleyball net and an ice cream stall. Frame: between the two, +z south.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'kloogaranna', nimi: 'Kloogaranna', x: -28035, z: 9415, a: 0, r: 180, kaugus: 420, takso: [-27927, 9427, -1.6],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c);
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      const kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const tahk = (c, ...p) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: 2 })); };
      // ---- the halt: everything in its own turned frame along the track, u along the rails (+ towards Paldiski side's far end), v from the track out
      const C = [38.7, 118.9], A = -.32, c = Math.cos(A), s = Math.sin(A), at = (v, u) => [C[0] + v * c + u * s, C[1] - v * s + u * c];
      const rk = (v, u, w, d, y0, y1, col, solid = false) => { const [x, z] = at(v, u); return K.kastR(x, z, A, w / 2, d / 2, y0, y1, M(col), solid); };
      const H = maa(...at(0, 0)), Y = H + .32;
      for (let u = -18; u <= 18; u += 6) { const y = maa(...at(0, u)) + .32; rk(0, u, 3, 6.05, y - .8, y, 0x9a9892); rk(1.35, u, .25, 6.05, y, y + .02, 0xe8c030); const [x, z] = at(0, u); K.pind(x - 2.2, z - 3.2, x + 2.2, z + 3.2, (px, pz) => { const dx = px - C[0], dz = pz - C[1], v = dx * c - dz * s; return Math.abs(v) <= 1.5 ? maa(px, pz) + .32 : maa(px, pz); }); }
      // the shelter, open to the track
      { rk(-1.3, 0, .12, 3.4, Y, Y + 2.3, 0x2f6a58, true); for (const u of [-1.65, 1.65]) rk(-.75, u, 1.2, .1, Y, Y + 2.3, 0x2f6a58, true); rk(-.6, 0, 1.9, 3.9, Y + 2.3, Y + 2.45, 0x3c3c40); rk(-.95, 0, .45, 2.6, Y + .4, Y + .48, 0x8a6038); const [x, z] = at(-.9, 0); K.iste(x, z, A + PI / 2, { h: .48, y: Y }); }
      { const [x, z] = at(-.35, 5); for (const u of [3.9, 6.1]) rk(-.35, u, .1, .1, Y, Y + 2.4, 0x60656c, true); const n = K.silt('KLOOGARANNA', 2.6, .55, { bg: '#f4f2ea', fg: '#17324a' }); n.position.set(x, Y + 2.2, z); n.rotation.y = A + PI / 2; }
      { rk(-.9, -5, .5, .6, Y, Y + 1.4, 0xd8a020, true); rk(-.63, -5, .05, .35, Y + .85, Y + 1.2, 0x20262c); const [x, z] = at(.1, -5);
        K.tegu({ id: 'pilet', x, z, y: Y, r: 1.2, label: 'Osta pilet', fn: () => { const g = G(); g.say(g.P, K.pick(['ekraan näitab ainult päikesepõletust', 'võtab ainult kroone', 'pilet: tagasi randa']), 2.4); } }); }
      const [ox, oz] = at(.4, -10); const OOTAJA = K.inimene({ x: ox, z: oz, y: Y, a: A + PI / 2, nimi: 'tädi Aime', pose: 'seisab', jutt: ['rand on sealpool, põhja poole', 'rong käib, liiv jääb', 'mul on kotis kolm kilo mustikaid', 'sääsed sõidavad piletita'], look: { top: 0x8a4a8a, hair: 0xd0d0d0, age: 71, female: 1 } });
      // ---- the beach
      const R = (x, z) => maa(x, z);
      // way there: little arrows
      for (const [x, z] of [[24, 78], [2, 36], [-28, -10], [-52, -62]]) { const h = R(x, z); kast(x - .06, h, z - .06, x + .06, h + 1.5, z + .06, 0x6a4a2a, true); tahk(0xf0d060, [x + .5, h + 1.1, z + .09], [x - .2, h + 1.1, z + .09], [x - .55, h + 1.32, z + .09], [x - .2, h + 1.55, z + .09], [x + .5, h + 1.55, z + .09]); }
      const vari = (x, z, col) => { const h = R(x, z); K.mesh(K.cyl(.04, .04, 2.2, 6), M(0xe8e8e8), x, h + 1.1, z); K.mesh(new T.ConeGeometry(1.4, .5, 8), M(col), x, h + 2.25, z); K.ring(x, z, .12, h, h + 2); };
      const ratik = (x, z, col, a) => { const h = R(x, z); K.kastR(x, z, a, .5, 1, h - .1, h + .06, M(col), false); K.kastR(x, z, a, .5, .14, h + .06, h + .07, M(0xffffff), false); };
      const PL = [[-86, -112, 0xd84a3a, 0xf0c020], [-78, -120, 0x2a6aa8, 0x3aa070], [-90, -126, 0xe0902a, 0xc04080]];
      for (const [x, z, a, b] of PL) { ratik(x, z, a, -1.4); vari(x + .8, z - 1.6, b); }
      const [mx, mz] = PL[0], mh = R(mx, mz);
      let pikali = 0;
      K.tegu({ id: 'paev', x: mx + .2, z: mz + 1.1, y: mh, r: 1.5, label: 'Päevita', on: () => !pikali, fn: () => { const g = G(); pikali = 1; const [X, Z] = K.linna(mx, mz), Yw = K.g.position.y + mh, f = K.g.rotation.y - 1.4;
        g.P.sc = { x: X, y: Yw + .25, z: Z, face: f, pose: m => { m.g.rotation.order = 'YXZ'; m.g.rotation.x = -PI / 2; }, cam: [f + 2.2, .5, 4.5], out: [X, Yw, Z + 1.2, f] }; g.say(g.P, K.pick(['nüüd ma elan', 'pruuniks või punaseks', 'keegi ärgu äratagu']), 2.4); if (!o.paev) { o.paev = 1; g.add(80, 'päevitasid Kloogarannas'); } g.varu?.elu?.lahe(20); } });
      K.tegu({ id: 'ules', sc: 1, x: mx, z: mz, y: mh, r: 3, label: 'Tõuse püsti', on: () => pikali, fn: () => { const g = G(), q = g.P.sc; pikali = 0; if (!q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(g.P, 'selg on grillitud', 2); } });
      K.tick(() => { if (!pikali || G().P.sc) return; pikali = 0; const m = G().ALL[G().who]?.m; if (m) m.g.rotation.x = 0; });
      // changing cabin, volleyball net, lifeguard chair, ice cream
      { const x = -68, z = -112, h = R(x, z); for (const [a, b, c2, d] of [[-.9, -.9, .9, -.8], [-.9, -.8, -.8, .9], [.8, -.8, .9, .9]]) kast(x + a, h + .35, z + b, x + c2, h + 2, z + d, 0x3a8ab0, true); for (const a of [-.9, .8]) for (const b of [-.9, .8]) kast(x + a, h - .3, z + b, x + a + .1, h + .35, z + b + .1, 0x54361f);
        K.tegu({ id: 'kabiin', x, z: z + 1.4, y: h, r: 1.2, label: 'Vaheta püksid', fn: () => { const g = G(); g.say(g.P, K.pick(['keegi ei näinud. vist', 'kabiin ulatub põlvini', 'liiv on juba igal pool']), 2.4); if (!o.kabiin) { o.kabiin = 1; g.add(40, 'vahetasid püksid rannas'); } } }); }
      { const x = -72, z = -134, h = R(x, z); for (const q of [-4, 4]) { kast(x + q - .06, h - .4, z - .06, x + q + .06, h + 2.4, z + .06, 0xe0e0e0); K.ring(x + q, z, .12, h - .5, h + 2); } for (const y of [1.55, 1.95, 2.35]) kast(x - 4, h + y - .02, z - .02, x + 4, h + y + .02, z + .02, 0xf4f4f4); for (let q = -3.5; q < 4; q += .7) kast(x + q, h + 1.55, z - .01, x + q + .03, h + 2.35, z + .01, 0xd0d0d0);
        const pall = K.mesh(new T.SphereGeometry(.18, 10, 8), M(0xf4e040), x + 1.5, h + .18, z + 2); K.lahti(pall); let t = -1; K.tick(dt => { if (t < 0) return; t += dt; if (t > 1.6) { t = -1; return pall.position.set(x + 1.5, h + .18, z + 2); } const k = t / 1.6; pall.position.set(x + 1.5 - 1.5 * k, h + .2 + Math.sin(k * PI) * 3.4, z + 2 - 4.5 * k); });
        K.tegu({ id: 'pall', x: x + 1.5, z: z + 2.8, y: h, r: 1.4, label: 'Löö palli', on: () => t < 0, fn: () => { const g = G(); t = 0; g.say(g.P, K.pick(['HOPP', 'MUL ON KÄSI', 'see oli aut']), 1.6); if (!o.pall) { o.pall = 1; g.add(40, 'mängisid rannavõrku üksi'); } } }); }
      { const x = -98, z = -108, h = R(x, z); for (const a of [-.6, .5]) for (const b of [-.6, .5]) kast(x + a, h - .4, z + b, x + a + .1, h + 1.9, z + b + .1, 0xd8d0c0); kast(x - .65, h + 1.9, z - .65, x + .65, h + 2, z + .65, 0xd83028); kast(x + .55, h + 2, z - .65, x + .65, h + 2.7, z + .65, 0xd83028); K.takista(x - .65, h - .3, z - .65, x + .65, h + 2, z + .65);
        K.inimene({ x: x - .1, z, y: h + 1.48, a: -PI / 2, nimi: 'rannavalve Rasmus', pose: 'istub', jutt: ['poid on seal, mina olen siin', 'vesi on kuusteist. sooja ei lubanud', 'joobnult ujuma ei lähe', 'ma vaatan merd ja telefoni'], look: { top: 0xd83028, hair: 0xd8b870, age: 23 } }); }
      { const x = -66, z = -124, h = R(x, z); kast(x - 1.2, h - .3, z - .9, x + 1.2, h + 1.05, z + .1, 0xf0e8d8, true); for (const a of [-1.2, 1.1]) for (const b of [-.9, -2]) kast(x + a, h, z + b, x + a + .1, h + 2.6, z + b + .1, 0x54361f); for (let k = 0; k < 6; k++) kast(x - 1.5 + k * .5, h + 2.55, z - 2.2, x - 1 + k * .5, h + 2.7, z + .5, k % 2 ? 0xf4f0e4 : 0xe06a8a);
        const n = K.silt('JÄÄTIS', 1.4, .45, { bg: '#e06a8a' }); n.position.set(x, h + .65, z + .12);
        const J = K.inimene({ x, z: z - 1.4, y: h + .02, a: 0, nimi: 'jäätisetädi Ruth', pose: 'seisab', jutt: ['vanilje on otsas. on ainult vanilje', 'sula ruttu, ma ei võta tagasi', 'kajakas maksab topelt'], look: { top: 0xf0f0f0, hair: 0x8a3a2a, age: 51, female: 1 } });
        K.tegu({ id: 'jaatis', x, z: z + 1, y: h, r: 1.3, label: 'Osta jäätis (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(J, 'raha jäi teise püksi v', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['AJU KÜLMUS', 'kajakas vahib', 'maasika moodi']), 2.2); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid rannajäätist'); } } }); }
      { const x = -104, z = -122, h = R(x, z); K.tegu({ id: 'varvas', x, z, y: h, r: 2.2, label: 'Torka varvas vette', fn: () => { const g = G(); g.say(g.P, K.pick(['KÜLM KÜLM KÜLM', 'varvas on läinud', 'meri on ilus kuivalt']), 2.4); } }); kast(x - 2.4, h - .3, z - .08, x - 2.25, h + 1.1, z + .08, 0x6a4a2a); K.ring(x - 2.32, z, .1, h - .3, h + 1.1); kast(x - 2.6, h + .7, z + .08, x - 2.05, h + 1.15, z + .12, 0xf0d060); }
    }, tapp: []
  });
}
