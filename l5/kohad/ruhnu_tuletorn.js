// Ruhnu tuletorn (1877): the rust red iron tower from France on the forest hill, a round shaft propped by four slanting iron legs, watch room, gallery and lantern with a red cap; a stair inside the shaft. Frame: the door looks +z (south).
{
  const PI = Math.PI, RO = 0x963c28, R2 = 0x7c3020, R3 = 0xa84a30, MU = 0x26282c, PU = 0xb8322a, X = -85994, Z = 181149, H = 34.5;
  const NURK = [PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4];
  // a round bar between two points
  const toru = (P, m, a, b, r, n = 8) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), w = d.map(v => v / L); let u = Math.abs(w[1]) > .99 ? [1, 0, 0] : [w[2], 0, -w[0]]; const l = Math.hypot(...u); u = u.map(v => v / l); const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const q = (p, i) => { const t = i / n * PI * 2; return p.map((c, k) => c + (u[k] * Math.cos(t) + v[k] * Math.sin(t)) * r); }; for (let i = 0; i < n; i++) P.nel(m, q(a, i), q(a, i + 1), q(b, i + 1), q(b, i)); };
  const keha = (K, P, lahe, maa) => {
    P.toru(RO, 0, -2, 0, 1.9, 1.75, H - 1, lahe ? 14 : 6);
    for (const a of NURK) { const s = Math.sin(a), c = Math.cos(a), y0 = maa ? maa(s * 9.5, c * 9.5) : 0; toru(P, R2, [s * 9.5, y0 - .5, c * 9.5], [s * 1.7, 27, c * 1.7], lahe ? .42 : .5, lahe ? 8 : 4);
      if (!lahe) continue; P.toru(0x8d8a80, s * 9.5, y0 - 1.5, c * 9.5, .9, .8, 1.9, 8);
      for (const y of [7, 14, 21]) { const q = 9.5 - 7.8 * (y + .5) / 27.5; toru(P, R3, [s * q, y, c * q], [s * 1.7, y, c * 1.7], .12, 5); toru(P, R3, [s * q, y, c * q], [s * 1.7, y + 6, c * 1.7], .07, 4); } }
    P.toru(R2, 0, H - 3, 0, 1.75, 2.7, .5, 14); P.toru(RO, 0, H - 2.5, 0, 2.7, 2.7, 1.8, 14);
    if (!lahe) { P.toru(MU, 0, H - .7, 0, 3.6, 3.6, .7, 8); P.toru(0x9fd0e0, 0, H, 0, 1.9, 1.9, 3, 8); P.toru(PU, 0, H + 3, 0, 2.3, .1, 2, 8); return; }
    for (let y = 5; y < H - 4; y += 5) P.toru(R2, 0, y, 0, 1.92 - .15 * y / H, 1.92 - .15 * y / H, .18, 14);
    for (const [y, a] of [[6, 0], [11, PI / 2], [16, PI], [21, -PI / 2], [26, 0]]) { const R = 1.9, c = Math.cos(a), s = Math.sin(a), q = (u, v) => [s * R + c * u, y + v, c * R - s * u]; P.nel(MU, q(-.25, 0), q(.25, 0), q(.25, .8), q(-.25, .8)); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + .39, c = Math.cos(a), s = Math.sin(a), q = (u, v) => [s * 2.72 + c * u, H - 2.1 + v, c * 2.72 - s * u]; P.nel(MU, q(-.28, 0), q(.28, 0), q(.28, .9), q(-.28, .9)); }
    LAAS.latern(K, P, { y: H, g: 3.6, r: 1.9, h: 3, kate: PU, sein: R2 });
  };
  const uks = P => { P.kast(R2, -.85, 0, 1.6, .85, 2.7, 2.15); P.kast(0x3a2418, -.6, 0, 2.15, .6, 2.3, 2.2); P.kast(0x8d8a80, -1, -1.5, 1.8, 1, .08, 3); P.kast(0xc8a040, .3, 1.1, 2.2, .4, 1.2, 2.24); };
  Koht({
    id: 'ruhnu_tuletorn', nimi: 'Ruhnu tuletorn', x: X, z: Z, a: 0, r: 30, kaugus: 900, takso: [-85953, 181190, -2.36],
    valis(K) {
      const g0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - g0;
      const P = LAAS.pliiats(K); keha(K, P, 1, maa); uks(P);
      P.kast(0x4a3420, 2.4, -1.5, 5, 2.52, 1.3, 5.12); const s = K.silt('RUHNU TULETORN\ntehtud Prantsusmaal 1877', 2.2, .7, { bg: '#f0ead8', fg: '#7a2a18' }); s.position.set(2.46, 1.6, 5.14);
      P.lopp(); LAAS.kiir(K, H + 2);
      K.ring(0, 0, 1.95, -3, 45); K.takista(-.85, -2, 1.5, .85, 4, 2.15); K.takista(2.4, -2, 5, 2.52, 1.3, 5.12);
      for (const a of NURK) { const s = Math.sin(a), c = Math.cos(a), y0 = maa(s * 9.5, c * 9.5); for (let i = 0; i < 4; i++) { const q = 9.4 - i * .28; K.ring(s * q, c * q, .5, y0 - 2 + i, y0 + i + 1); } }
      K.uks(0, 2.25, 0, { to: 'trepp', label: 'Mine torni', w: 1.3 });
      K.inimene({ x: -2.4, z: 4.4, y: maa(-2.4, 4.4), a: .3, nimi: 'majakavaht Elmar', pose: 'seisab', jutt: ['öeldakse et Eiffel joonistas. ma ei vaidle', 'toodi laevaga tükkidena, pandi kokku nagu riiul', 'neli jalga, ühtegi ei logise', 'siin on saare kõrgeim küngas, ära väsi', 'mobiil levib ainult torni otsas'], look: { top: 0x28364e, hair: 0xd0ccc4, age: 64 } });
      LAAS.tegu(K, 'koputa', -4.6, 3, 'Koputa raudjalga', () => { K.G.fx('clank'); LAAS.ytle(K, 'jalg', ['KÕMM. ehtne prantsuse raud', 'torn ei vastanud', 'rooste jäi näppu. see on suveniir']); }, { y: maa(-4.6, 3), r: 2.2 });
      LAAS.tegu(K, 'mustikas', -10, 0, 'Korja mustikaid', () => { K.G.fx('gulp'); LAAS.ytle(K, 'must', ['suu on sinine', 'üks oli mitte mustikas', 'mets annab, mets ei küsi raha']); if (!K.o.must) { K.o.must = 1; K.G.add(30, 'sõid Ruhnu mustikaid'); } }, { y: maa(-10, 0), r: 2 });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      trepp: { h: 9, valgus: { taevas: 0xffe8d0, maa: 0x8a6a5a }, tee(K) {
        const t = LAAS_T.keerd(K, { H: 5, sein: 0x9a4632, aste: 0x4a4a50, post: 0x6a2a1c, ules: 'Roni üles rõdule' });
        const [ax, ay, az] = t.kus(3.1, 1.9); LAAS.tegu(K, 'aste', ax, az, 'Kuula torni', () => LAAS.ytle(K, 'kuula', ['tuul mängib toru nagu pasunat', 'kriuks. see oli torn, mitte mina', 'raud on külm nagu Kerbi süda']), { y: ay, r: 1 });
        const [bx, , bz] = t.kus(.3, 2); LAAS.tegu(K, 'kaja', bx, bz, 'Hõika torni', () => { K.G.fx('swear'); LAAS.ytle(K, 'kaja', ['ÕLU... õlu... lu', 'raud kordas kõik ära, ka ropud', 'kõrvad jäid lukku']); }, { r: 1.1 });
        K.tick(() => { const G = K.G; if (G?.P?.f && !K.o.ules && G.P.p.y - G.P.f.y > 4.8) { K.o.ules = 1; G.add(80, 'ronisid rauast trepist üles'); } });
      } },
      rodu: { h: 9, valis: true, auk: false, tee(K) {
        const g0 = K.G.W.ground(X, Z), P = LAAS.pliiats(K); keha(K, P, 1, (x, z) => K.G.W.ground(X + x, Z + z) - g0); uks(P); P.kast(0x3a2418, -.5, H, 1.82, .5, H + 2.1, 1.98); P.lopp(); LAAS.kiir(K, H + 2); LAAS.rodu(K, H, 3.6, 1.9);
        K.uks(0, 2.05, 0, { to: 'trepp', label: 'Roni alla', w: 1.1, y: H });
        if (!K.o.kaidud) { K.o.kaidud = 1; K.G.hiljem(.8, () => { K.G.toast('RUHNU TIPUS', 'huge'); K.G.add(150, 'ronisid Ruhnu tuletorni'); }); }
        [[0, 'Vaata lõunasse', ['all on liivarand, laulab kui kõnnid', 'seal kaugel on Läti, nemad ei lehvita']], [PI / 2, 'Vaata itta', ['meri ja meri. Pärnu on kuskil seal', 'laev v. ei, pudel']], [PI, 'Vaata põhja', ['mändide meri, keegi ei leia meid üles', 'kirik paistab, kaks tükki kõrvuti']], [-PI / 2, 'Vaata läände', ['päike kukub vette, ujuda ei oska', 'Saaremaa on seal. usu mind']]].forEach(([a, l, t], i) => { const x = Math.sin(a) * 2.9, z = Math.cos(a) * 2.9; LAAS.tegu(K, 'v' + i, x, z, l, () => { LAAS.hoia(K, x, z, a, { y: H, kaua: 3, cam: [PI, .2, 3] }); LAAS.ytle(K, 'v' + i, t); }, { y: H, r: 1.1 }); });
      } }
    }, tapp: []
  });
}
