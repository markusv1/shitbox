// Suurupi lower lighthouse: the old white wooden tower, a four-sided pyramid with boards, little windows, a lantern and a red roof; walk round it. Frame: the middle of the tower, +z south (the door).
{
  const T = THREE, PI = Math.PI, H = 13, B = 3.3, Y = 1.9, VA = 0xf1ede2, HA = 0xbfbab0, PU = 0x8a2f26, TU = 0x2c2a28;
  const lai = y => B + (Y - B) * y / H, nelinurk = (a, b, h) => new T.CylinderGeometry(b * 1.4142, a * 1.4142, h, 4).rotateY(PI / 4);
  const torn = (K, lahe) => {
    const M = c => K.mat(c);
    K.mesh(nelinurk(B, Y, H), M(VA), 0, H / 2, 0);
    if (lahe) K.mesh(nelinurk(B + .15, B + .12, .7), M(0x8d8a82), 0, .25, 0);
    K.mesh(nelinurk(2.15, 2.15, .25), M(HA), 0, H + .1, 0); K.mesh(nelinurk(1.45, 1.45, 1.9), K.mat(0xbfe0e8, { emissive: 0x304448 }), 0, H + 1.15, 0); K.mesh(nelinurk(1.9, .2, 1.5), M(PU), 0, H + 2.85, 0); K.mesh(new T.CylinderGeometry(.05, .05, 1.2, 5), M(TU), 0, H + 4, 0);
    if (!lahe) return;
    // the corner boards and the storeys, leaning with the walls
    const kalle = Math.atan2(B - Y, H);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const q = K.mesh(new T.BoxGeometry(.22, H + .1, .22), M(HA), sx * (B + Y) / 2, H / 2, sz * (B + Y) / 2); q.rotation.set(-sz * kalle, 0, sx * kalle); }
    for (const y of [3.4, 6.7, 9.9]) K.mesh(nelinurk(lai(y) + .08, lai(y + .16) + .08, .16), M(HA), 0, y, 0);
    for (let k = 0; k < 4; k++) { const a = k * PI / 2, s = Math.sin(a), c = Math.cos(a);
      const paneel = (u, y, w, h, m, d) => { const r = lai(y) + d, q = K.mesh(new T.BoxGeometry(w, h, .09), M(m), s * r + c * u, y, c * r - s * u); q.rotation.set(-kalle, a, 0, 'YXZ'); };
      for (let u = -2; u <= 2; u++) paneel(u * .55, H / 2, .035, H - .4, HA, -.02);
      for (const y of k ? [2, 5, 8.3, 11.4] : [5, 8.3, 11.4]) { paneel(0, y, .85, 1, HA, .03); paneel(0, y, .62, .78, TU, .06); paneel(0, y, .06, .78, VA, .09); }
      for (let i = -4; i <= 4; i++) K.box(s * 2.1 + c * i * .45 - .03, H + .2, c * 2.1 - s * i * .45 - .03, s * 2.1 + c * i * .45 + .03, H + 1.05, c * 2.1 - s * i * .45 + .03, M(TU), false);
      K.box(s * 2.1 - (c ? 2.15 : .04), H + 1.02, c * 2.1 - (s ? 2.15 : .04), s * 2.1 + (c ? 2.15 : .04), H + 1.1, c * 2.1 + (s ? 2.15 : .04), M(TU), false);
    }
  };
  Koht({
    id: 'suurupi_tuletorn', nimi: 'Suurupi alumine tuletorn', x: -20438, z: -3818, a: 0, r: 25, kaugus: 420, etak: [5341235], takso: [-20425, -3759, 0.40],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const heli = n => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
      torn(K, 1); K.takista(-B, -2, -B, B, H, B);
      K.box(-.75, 0, B - .25, .75, 2.5, B + .06, M(HA), false); K.box(-.55, 0, B - .1, .55, 2.25, B + .1, M(PU), false); K.box(.3, 1.05, B + .08, .4, 1.2, B + .14, M(0xd8b860), false); K.box(-1, -.3, B, 1, .12, B + .9, M(0x8d8a82));
      // the light: slowly on and off, towards the sea
      const lamp = K.mesh(new T.SphereGeometry(.32, 8, 6), K.mat(0xffe890, { emissive: 0xffd040 }), 0, H + 1.2, -1.5); K.lahti(lamp); K.tick((dt, t) => lamp.visible = t % 3 < 1.8);
      // the trodden ring round the tower, a sign, a bench, the things that are there
      for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, x = Math.sin(a) * 5.6, z = Math.cos(a) * 5.6; K.kastR(x, z, a, .9, .65, maa(x, z) - .4, maa(x, z) + .05, M(0xb4a882), false); }
      const jalg = (x, z) => [x, z, maa(x, z)];
      { const [x, z, y] = jalg(-4.6, 7); for (const d of [-.8, .8]) K.box(x + d - .05, y - .2, z - .05, x + d + .05, y + 1.2, z + .05, M(TU)); const q = K.silt('SUURUPI TULETORN 1859', 2, .5, { bg: '#f0e6cc', fg: '#4a2a18' }); q.position.set(x, y + 1.3, z + .06); K.g.add(q); K.lahti(q);
        K.tegu({ id: 'silt', x, z: z + 1, y, r: 1.2, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['puust ja ikka püsti', 'üks korrus pandi hiljem peale', 'meremees vaatab, maamees ka']), 3); } }); }
      const KYLG = [['lõuna', 'uks on siin. kinni', 0, 1], ['ida', 'siin on lauad valged', 1, 0], ['põhja', 'tuul tuleb merelt', 0, -1], ['lääne', 'sammal ja üks sipelgas', -1, 0]];
      KYLG.forEach(([nimi, utle, sx, sz], k) => K.tegu({ id: 'kylg' + k, x: sx * 4.4, z: sz * 4.4, y: maa(sx * 4.4, sz * 4.4), r: 1.5, label: 'Uuri ' + nimi + ' külge', fn: () => { const g = G(); o.kylg = (o.kylg || 0) | 1 << k; g.say(g.P, utle, 2.4); if (o.kylg == 15 && !o.ring) { o.ring = 1; g.add(120, 'käisid puumajakale ringi peale'); } } }));
      K.tegu({ id: 'koputa', x: 0, z: B + 1.1, y: maa(0, B + 1), r: 1.2, label: 'Koputa uksele', fn: () => { const g = G(), n = o.kop = (o.kop || 0) + 1; heli('sammud'); g.say(g.P, ['kop kop', 'kedagi pole', 'keegi köhatas v', 'puit. ehtne'][(n - 1) % 4], 2.2); if (n == 3) g.add(30, 'koputasid majakale'); } });
      { const [x, z, y] = jalg(6.5, 5); K.box(x - .3, y + .4, z - 1.1, x + .3, y + .48, z + 1.1, M(0x7a5432)); K.box(x + .25, y + .55, z - 1.1, x + .33, y + .95, z + 1.1, M(0x7a5432), false); for (const d of [-1, .9]) K.box(x - .25, y - .2, z + d, x + .25, y + .4, z + d + .1, M(TU), false); K.iste(x - .02, z, -PI / 2, { h: .48, y }); }
      { const [x, z, y] = jalg(4, 7.5); K.inimene({ x, z, y, a: -2.6, nimi: 'naaber Aino', pose: 'seisab', jutt: ['puust majakas. teist sellist otsi', 'öösel plingib, ma harjusin', 'käi ümber, sisse ei saa', 'vihmaga lõhnab nagu saun', 'ülemine torn on mäe peal, kivist'], look: { top: 0x5a7a5a, hair: 0xd8d8d8, age: 72, female: 1 } }); }
    },
    kauge(K) { torn(K, 0); }, tapp: []
  });
}
