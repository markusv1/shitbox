// The Viti wooden lookout tower (20 m) on the esker hills of the Vellavere and Vitipalu trails: log posts, flights of stairs, a roofed top platform, a hut and a fire place below. Frame: the middle of the foot, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 100495, Z0 = 138845, KORDI = 8, D = 2.5, H = KORDI * D;
  const POST = 0x6a5038, LAUD = 0x9c7e56, LAUD2 = 0x8a6e4a, TUME = 0x4a3a2a;
  const tala = (K, a, b, r, col) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), m = K.mesh(new T.BoxGeometry(r, L, r), K.mat(col), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
  const karkass = (K, taie) => {
    const N = [[-1, -1], [1, -1], [1, 1], [-1, 1]], x = y => 3.6 - y * .065, z = y => 4.9 - y * .065;
    for (const [a, b] of N) tala(K, [a * x(-1), -1, b * z(-1)], [a * x(H + 2.6), H + 2.6, b * z(H + 2.6)], .3, POST);
    for (let i = 0; i < (taie ? 4 : 2); i++) { const h = H / (taie ? 4 : 2), y0 = i * h + 2.3, y1 = Math.min(H, y0 + h); for (let k = 0; k < 4; k++) { const [a, b] = N[k], [c, d] = N[(k + 1) % 4]; tala(K, [a * x(y0), y0, b * z(y0)], [c * x(y1), y1, d * z(y1)], .13, TUME); tala(K, [c * x(y0), y0, d * z(y0)], [a * x(y1), y1, b * z(y1)], .13, TUME); tala(K, [a * x(y1), y1, b * z(y1)], [c * x(y1), y1, d * z(y1)], .16, POST); } }
    K.mesh(new T.ConeGeometry(4.6, 1.8, 4).rotateY(PI / 4).scale(1, 1, 1.22), K.mat(0x54443a), 0, H + 3.5, 0);
  };
  Koht({
    id: 'viti_torn', nimi: 'Viti vaatetorn', x: X0, z: Z0, a: 0, r: 40, kaugus: 250, jata: true, takso: [100522.6, 138833.3, .4], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G.W, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      karkass(K, 1);
      for (const x of [-3.5, 3.5]) for (const z of [-4.8, 4.8]) K.ring(x, z, .3, -2, H);
      let pohi = 0; for (const x of [-2.1, 0, 2.1]) for (const z of [-3.6, 3.6]) pohi = Math.max(pohi, maa(x, z));
      const y0 = pohi + .04, koos = i => y0 + (H + .04 - y0) * i / KORDI;
      B(-2.1, y0 - 1.8, -3.5, 2.1, y0, -2, LAUD2); K.pind(-2.1, -3.5, 2.1, -2, y0);
      for (let i = 0; i < KORDI; i++) {
        const l = i % 2 ? 1 : -1, s = i % 2 ? -1 : 1, a = koos(i), b = koos(i + 1), h = z => a + (b - a) * (z * s + 2) / 4;
        K.pind(l - .9, -2, l + .9, 2, (x, z) => h(z));
        for (let k = 0; k < 13; k++) { const z = s * (-2 + (k + .5) * 4 / 13); B(l - .9, h(z) - .09, z - .17, l + .9, h(z) + .01, z + .17, LAUD); }
        for (const q of [-.93, .93]) { tala(K, [l + q, a - .15, -2 * s], [l + q, b - .15, 2 * s], .14, POST); tala(K, [l + q, a + .98, -2 * s], [l + q, b + .98, 2 * s], .08, POST); for (const z of [-1, 1]) B(l + q - .04, h(z), z - .04, l + q + .04, h(z) + .98, z + .04, POST); }
        const za = 2 * s, zb = 3.5 * s;
        if (i < KORDI - 1) { B(-2.1, b - .14, Math.min(za, zb), 2.1, b, Math.max(za, zb), LAUD2); K.pind(-2.1, Math.min(za, zb), 2.1, Math.max(za, zb), b); }
        for (const x of [-2.1, 2.08]) if (i < KORDI - 1) { B(x, b + .92, Math.min(za, zb), x + .04, b + 1, Math.max(za, zb), POST); B(x, b + .45, Math.min(za, zb), x + .04, b + .52, Math.max(za, zb), POST); B(x, b, zb - .05, x + .04, b + 1, zb + .01, POST); B(x, b, za, x + .04, b + 1, za + .06 * s, POST); }
        if (i < KORDI - 1) { B(-2.1, b + .92, zb - .04, 2.1, b + 1, zb + .04, POST); B(-2.1, b + .45, zb - .04, 2.1, b + .52, zb + .04, POST); for (let x = -2.1; x <= 2.1; x += 1.05) B(x - .03, b, zb - .04, x + .03, b + 1, zb + .02, POST); }
      }
      const top = koos(KORDI);
      for (const [x0, z0, x1, z1] of [[-3, -4.2, 3, -2], [-3, 2, 3, 4.2], [-3, -2, .1, 2], [1.9, -2, 3, 2]]) { B(x0, top - .15, z0, x1, top, z1, LAUD2); K.pind(x0, z0, x1, z1, top); }
      for (const [x0, z0, x1, z1] of [[-3, -4.2, 3, -4.1], [-3, 4.1, 3, 4.2], [-3, -4.2, -2.9, 4.2], [2.9, -4.2, 3, 4.2]]) { B(x0, top + .95, z0, x1, top + 1.05, z1, POST); B(x0, top + .5, z0, x1, top + .56, z1, POST); K.takista(x0, top - .2, z0, x1, top + 1.3, z1); }
      for (let x = -3; x <= 3; x += 1) for (const z of [-4.2, 4.12]) B(x - .04, top, z, x + .04, top + 1, z + .08, POST);
      for (let z = -3.2; z < 4; z += 1) for (const x of [-3, 2.92]) B(x, top, z, x + .08, top + 1, z + .08, POST);
      for (const x of [.08, 1.9]) { B(x, top + .95, -1.2, x + .02, top + 1.02, 2, POST); K.takista(x - .04, top - .1, -1.2, x + .04, top + 1.2, 2); }
      K.takista(.1, top - .1, 1.96, 1.9, top + 1.2, 2.04);
      K.takista(-.09, -1, -1.98, .09, top - .9, 1.98);
      for (const x of [-2.16, 2.1]) K.takista(x, y0 + 1, -3.5, x + .06, top - .5, 3.5);
      K.takista(-2.1, y0 + 2.3, -3.6, 2.1, top - .5, -3.5); K.takista(-2.1, y0 + 2.3, 3.5, 2.1, top - .5, 3.6);
      for (let k = 0; k < 12; k++) { const z = -2 + k / 3, lo = y0 + (koos(1) - y0) * (z + 2) / 4; if (lo - .5 > y0 + .2) K.takista(-1.9, y0 - 1, z, -.1, lo - .55, z + 1 / 3); }
      for (let i = 1; i < KORDI - 1; i++) { const l = i % 2 ? 1 : -1; for (const q of [-.93, .93]) if (q * l > 0) for (let k = 0; k < 4; k++) { const z = -2 + k, s = i % 2 ? -1 : 1, h = koos(i) + (koos(i + 1) - koos(i)) * (z * s + 2) / 4; K.takista(l + q - .03, h + .2, z, l + q + .03, h + 1, z + 1); } }
      { const s = K.silt('VITI TORN\n20 m, hoia käsipuust', 1.9, .7, { bg: '#2f5a3a', fg: '#f2ecd8' }); s.position.set(.2, y0 + 2.2, -3.66); s.rotation.y = PI; K.g.add(s); }
      const tipp = (id, x, z, label, fn) => K.tegu({ id, x, z, y: top, r: 1.3, label, fn });
      tipp('kauge', -1.6, -3.3, 'Vaata kaugele', () => { const g = G(), n = o.vaade = (o.vaade || 0) + 1; g.say(g.P, ['mets, mets ja veel mets', 'seal all on järv', 'künkad nagu lainetus', 'Tartu korsten paistab vist'][(n - 1) % 4], 2.8); if (n == 1) g.add(70, 'ronisid Viti torni otsa'); });
      tipp('huika', 1.2, 3.3, 'Huika üle metsa', () => { const g = G(); g.say(g.P, K.pick(['HÕISSA', 'KUS MU ÕLU ON', 'MINA OLEN KOTKAS', 'EEEI']), 2.2); });
      tipp('sylita', -2.2, 1, 'Sülita alla', () => { const g = G(); g.say(g.P, K.pick(['lendas kaua', 'tuul tõi tagasi', 'keegi all vist ei olnud']), 2.6); });
      B(-2.85, top + .4, -.9, -2.45, top + .47, .1, LAUD); for (const z of [-.85, -.05]) B(-2.8, top, z, -2.5, top + .4, z + .1, POST);
      K.inimene({ x: 2.3, z: -3.2, y: top, a: PI * .8, nimi: 'matkaja Liis', pose: 'seisab', look: { age: 31, woman: true, hair: 0x8a4a22, top: 0xd86a2a, skin: 0xecc4a4 }, jutt: ['jalad värisevad veel', 'üleval on tuul oma', 'kopsud jäid kolmandale korrusele', 'all on lõkkeplats'] });
      const mand = (x, z, h) => { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.12, .25, h * .8, 6), c(0x6a4632), x, y + h * .4 - .3, z); for (const [q, r] of [[.72, 1.7], [.85, 1.3], [.97, .8]]) K.mesh(new T.CylinderGeometry(r * .2, r, h * .11, 7), c(q > .8 ? 0x3a5a36 : 0x2f4c30), x, y + h * q, z); K.ring(x, z, .27, y - .5, y + 4); };
      let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 46; i++) { const w = r() * PI * 2, d = 12 + r() * 26, x = Math.sin(w) * d, z = Math.cos(w) * d; if (Math.abs(x) < 3 && z < 0) continue; mand(x, z, 9 + r() * 8); }
      { const x = -9, z = -6, y = maa(x, z); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.15, 6, 4), c(0x8a8884), x + Math.cos(i * .7) * .6, y + .06, z + Math.sin(i * .7) * .6); for (const h of [0, 2.1, 4.2]) { const q = K.mesh(new T.CylinderGeometry(.07, .07, .9, 5).rotateZ(H2), c(TUME), x, y + .12, z); q.rotation.y = h; } K.ring(x, z, .65, y - .5, y + .6);
        const leek = K.lahti(K.mesh(new T.ConeGeometry(.24, .65, 6), K.mat(0xff8a20, { emissive: 0xd85810 }), x, y + .5, z)); leek.visible = !!o.loke; K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .12; });
        K.tegu({ id: 'loke', x: x + 1.3, z, y: maa(x + 1.3, z), r: 1.2, label: () => leek.visible ? 'Soojenda käsi' : 'Tee lõke', fn() { const g = G(); if (!leek.visible) { leek.visible = true; o.loke = 1; return g.say(g.P, 'põleb küll', 2.2); } g.say(g.P, K.pick(['ahh, mõnus', 'kulm läks kõrbema', 'suits tuleb ikka minu poole']), 2.4); } }); }
      { const x = -9, z = -11, y = maa(x, z); B(x - 2, y - .6, z - .9, x + 2, y + 2, z - .75, LAUD, true); for (const u of [-2, 1.85]) B(x + u, y - .6, z - .85, x + u + .15, y + 2.1, z + .9, LAUD, true); const k = K.mesh(new T.BoxGeometry(4.6, .12, 2.6), c(TUME), x, y + 2.25, z); k.rotation.x = .14; B(x - 1.8, y + .4, z - .75, x + 1.8, y + .48, z - .2, TUME); K.takista(x - 1.8, y, z - .75, x + 1.8, y + .46, z - .25); for (const u of [-.9, .9]) K.iste(x + u, z - .45, 0, { h: .48, y }); }
    },
    kauge(K) { World.ground(X0, Z0); karkass(K, 0); }
  });
}
