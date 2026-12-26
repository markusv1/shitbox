// Põlva kultuuri- ja huvikeskus: the pale house with brick bands and a tall stage tower, a foyer with a cloakroom and a gallery, a hall with a dance. Frame: the middle of the house, +z the entrance.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe9e8e2, TU = 0x2c3036, KL = 0x34505e, PU = 0x9a6a3c;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const jutud = (k, l, p, t, who) => () => { const g = G(), n = o[k] = (o[k] || 0) + 1; g.say(who || g.P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const seinad = (pts, y1, col, aknad, vahe = 3.6) => pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
      const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s);
      q(col, L / 2, -.18, L / 2, .18, -1.5, y1, true); q(0x6a675e, L / 2, .02, L / 2, .03, -1.5, .35);
      const n = Math.floor((L - 1) / vahe); for (let k = 0; k < n; k++) aknad(q, L / 2 + (k - (n - 1) / 2) * vahe, x0 + dx * (L / 2 + (k - (n - 1) / 2) * vahe) / L, z0 + dz * (L / 2 + (k - (n - 1) / 2) * vahe) / L, nz);
    });
    const lagi = (pts, y, col) => { const s = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(col), 0, y, 0); };
    const uks = (x, z, a, to, label, w = 1.4, y = 0, puit = PU) => { const s = Math.sin(a), c = Math.cos(a), r = a => [x - s * .02 + c * a, z - c * .02 - s * a];
      K.kastR(...r(0), a, w / 2 + .1, .03, y, y + 2.45, M(TU), false); for (const q of [-1, 1]) K.kastR(x + c * q * w / 4 + s * .03, z - s * q * w / 4 + c * .03, a, w / 4 - .03, .02, y + .05, y + 2.35, M(puit), false);
      K.uks(x, z, a, { to, label, w, y }); };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); kast(VA, cx, h, cz, w, .12, d);
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    const lamp = (x, y, z, w = 1.6, d = .4) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + .05, z + d / 2, K.mat(0xfff6d8, { emissive: 0xc8c4b0 }), false);
    return { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks, ruum, lamp };
  };
  const KUJU = [[-21.3, -29.7], [15.8, -29.5], [15.9, 3.7], [18, 3.7], [18, 34.1], [-9.9, 34], [-9.7, 16], [-21.3, 16]];
  Koht({
    id: 'polva_kultuurimaja', nimi: 'Põlva kultuurikeskus', x: 138279.4, z: 149296.4, a: .646, r: 45, kaugus: 500, etak: [679558], takso: [138316, 149317, -0.9],
    valis(K) {
      const { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks } = abi(K), y = maa(4, 35), TE = 0xa85a40, HE = 0xe4ded0;
      seinad(KUJU, 9.5, HE, (q, u, x, z, nz) => { if (nz > .9 && z > 30) return; q(TU, u, .02, .9, .02, 1, 8.2); q(KL, u, .04, .8, .02, 1.1, 8.1); q(HE, u, .06, .82, .02, 4.3, 4.7); }, 3.2);
      lagi(KUJU, 9.52, 0x55565a);
      kast(TE, -3, 9.5, -14, 24, 12, 26); kast(0x55565a, -3, 21.5, -14, 24.6, .5, 26.6); for (let i = -2; i <= 2; i++) kast(HE, -3 + i * 4, 11, -.98, .6, 9, .06);
      kast(TE, 4, 3.8, 34.2, 28.2, 5.9, .16); for (let x = -6; x <= 15; x += 3.5) kast(KL, x, 4.8, 34.3, 2.4, 3.4, .04);
      for (const x of [-7, -4, 10, 13, 16]) { kast(TU, x, .5, 34.14, 2.3, 2.7, .04); kast(KL, x, .6, 34.17, 2.1, 2.5, .03); }
      kast(HE, 4, y + 3.1, 36, 12, .5, 3.8); for (const x of [-1.6, 1.4, 6.6, 9.6]) { K.mesh(K.cyl(.2, .2, 3.5, 10), M(VA), x, y + 1.35, 37.6); K.ring(x, 37.6, .25, y - .5, y + 3); }
      uks(4, 34.26, 0, 'fuajee', 'Astu kultuurimajja', 2.6, y);
      silt('PÕLVA KULTUURI- JA HUVIKESKUS', 14, 1, 4, y + 3.35, 37.92, 0, '#e4ded0', '#5a2a1a');
      for (const [x, s] of [[-7.5, 'REEDEL\nSIMMAN\npilet 3 €'], [15.5, 'KINO\n"Opel ja mina"\nneljapäeval']]) { const z = 36.5, b = maa(x, z); kast(TU, x, b, z, .1, 1, .1); kast(TU, x, b + .9, z, 1.5, 1.9, .08); silt(s, 1.4, 1.8, x, b + 1.85, z + .05, 0, '#f0e0a0', '#3a1a10'); K.takista(x - .75, b, z - .1, x + .75, b + 2.8, z + .1); }
      tegu('kava', -7.5, 37.5, 'Loe afišši', jutud('kava', ['reedel simman. puusad valmis v', 'allkirjas: kaine pea soovitatav', 'keegi joonistas akordionile vuntsid'], 30, 'uurisid afišši'), maa(-7.5, 37.5));
      for (const x of [-3.5, 11.5]) { const z = 40, b = maa(x, z); kast(PU, x, b + .42, z, 2.4, .08, .5); kast(TU, x, b, z, 2.2, .42, .1); K.takista(x - 1.2, b, z - .25, x + 1.2, b + .45, z + .25); K.iste(x, z, 0, { h: .48, y: b }); }
      K.inimene({ x: 11.5, z: 38, y: maa(11.5, 38), a: -.2, nimi: 'direktor Anneli', pose: 'seisab', jutt: ['saal mahutab viissada', 'torni sees ripuvad dekoratsioonid. ja üks kass', 'huviringid on täis. õllering puudub', 'tule reedel. ära tule purjus'], look: { top: 0x2a5a5a, hair: 0x7a3a1a, age: 47, female: 1 } });
    },
    sees: {
      fuajee: { valgus: { taevas: 0xfff8ec, maa: 0x7a7064, jou: 1 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-4, 24, 12, 33.8, 3.8, 0xb8a890, 0xe4ded0);
        uks(4, 33.78, PI, null, 'Mine õue', 2.6); uks(4, 24.02, 0, 'saal', 'Mine saali', 2.4);
        K.asi('nagi', -3.5, 31, H2); K.asi('riidestange', -2.8, 27, H2); K.asi('kassa', 9.6, 31, PI, { y: .9 }); kast(PU, 9.6, 0, 31, 1.8, .9, .7, true);
        const hoidja = K.inimene({ x: -3.2, z: 29, a: H2, nimi: 'garderoobitädi Silvi', pose: 'seisab', jutt: ['jope siia, number sulle', 'numbrit ära söö', 'eile jäi siia üks king', 'müts ka. jah, ka müts'], look: { top: 0x3a3a5a, hair: 0xd0d0d0, age: 71, female: 1, glasses: 1 } });
        tegu('jope', -1.9, 29, 'Anna jope hoiule', jutud('jope', ['palun. taskus on võti', 'sain numbri 13', 'jope tagasi. number kadus', 'see pole minu jope. parem kui minu'], 40, 'käisid garderoobis'));
        const kass = K.inimene({ x: 9.6, z: 32.2, a: PI, nimi: 'piletimüüja Ats', pose: 'seisab', jutt: ['piletit saab sulas', 'esimene rida on kurtidele', 'kohvik on remondis. igavesti'], look: { top: 0x1c1c20, hair: 0xc8b060, age: 23 } });
        tegu('pilet', 9.6, 29.7, 'Osta pilet (3 €)', () => { const g = G(); if (!g.maksa?.(3)) return g.say(kass, 'kolm eurot. ei ole v', 2.2); g.say(kass, 'rida seitse. või kus mahub', 2.4); punkt('pilet', 30, 'ostsid simmani pileti'); });
        silt('GALERII', 2, .4, 11.97, 3, 27.5, -H2); for (const [i, c] of [0x2a6a9a, 0xc8862a, 0x4a8a4a].entries()) { const z = 25.2 + i * 2.3; kast(PU, 11.95, 1.2, z, .05, 1.3, 1.9); kast(c, 11.9, 1.3, z, .03, 1.1, 1.7); kast(0xf0e8d0, 11.86, 1.5 + i * .2, z + .3 - i * .3, .02, .35, .5); }
        tegu('maal', 10.7, 27.5, 'Vaata maale', jutud('maal', ['sinine. järv v', 'see on kas lehm või kapp', 'kunstnik oli näljane'], 40, 'käisid galeriis'));
        K.asi('lill', -3.3, 33, 0); K.asi('lill', 11.3, 33, 0); K.asi('vaip', 4, 30, 0, { w: 3, d: 4 });
        for (const x of [.5, 7.5]) { K.asi('rongipink', x, 25, 0, { w: 2 }); K.iste(x, 25, 0, { h: .45 }); }
        for (const x of [-1, 4, 9]) lamp(x, 3.74, 28.5, .8, .8);
        K.valgus(0, 3.3, 28.5, 0xfff0d0, 8, 13); K.valgus(8, 3.3, 28.5, 0xfff0d0, 8, 13);
      } },
      saal: { valgus: { taevas: 0x9a94b0, maa: 0x4a3a30, jou: 1.2 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-5.5, 4, 13.5, 20.6, 5, 0x6a4a30, 0x5a4a5a);
        uks(4, 20.58, PI, 'fuajee', 'Mine fuajeesse', 2.4);
        kast(0x8a6038, 4, 0, 5.8, 11, .45, 3.6, true); K.pind(-1.5, 4, 9.5, 7.6, .45);
        for (const s of [-1, 1]) { kast(0x8a2020, 4 + s * 6.4, 0, 5, 1.4, 4.6, 2, true); kast(TU, 4 + s * 4.8, .45, 7, .8, 1.3, .6, true); } kast(0x8a2020, 4, 4.2, 7, 14.2, .8, .3); kast(0xe8e8ec, 4, 1.4, 4.08, 8, 2.6, .05);
        silt('SIMMAN\nreede õhtul', 4, 1.1, 4, 3.2, 4.14, 0, '#f0e0a0', '#3a1a10');
        const mees = K.inimene({ x: 2.6, z: 5.8, y: .45, a: 0, nimi: 'ansambel Ivo', pose: 'seisab', jutt: ['üks-kaks, üks-kaks', 'trummar jäi bussist maha', 'oskame kolm lugu. täna neli', 'soovilugu maksab'], look: { top: 0xc8a02a, hair: 0x2a1a10, age: 40 } });
        K.inimene({ x: 5.4, z: 5.6, y: .45, a: 0, nimi: 'laulja Kadi', pose: 'seisab', jutt: ['mikrofon vilistab', 'eile oli pulm, täna teie', 'tantsige, ma vaatan'], look: { top: 0xc0306a, hair: 0xe0c060, age: 33, female: 1 } });
        tegu('soov', 3.4, 8.7, 'Telli soovilugu (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(mees, 'ilma rahata ainult proovime', 2.4); g.fx?.('choir'); g.say(mees, K.pick(['see lugu on Torjale', 'valss. hoidke seina ligi', 'sama mis enne, kiiremalt']), 2.6); punkt('soov', 40, 'tellisid sooviloo'); });
        const tantsud = [[0, 11.5, 0xd8485a, 1], [1.2, 11.5, 0x3a5a8a, 0], [7.5, 12.5, 0x5ab06a, 1]].map(([x, z, c, f], i) => K.inimene({ x, z, a: i == 1 ? -H2 : H2, nimi: ['Maie', 'Jaak', 'tädi Ruth'][i], pose: 'tantsib', jutt: [['ära astu varba peale', 'jälle valss'], ['ma ei tantsi, mind tantsitatakse', 'kuhu õlu pandi'], ['noormees, võta mind', 'mina tantsin ka üksi']][i], look: { top: c, hair: [0x5a3a1a, 0x8a8a80, 0xd8d8d8][i], age: [45, 50, 72][i], female: f } }));
        tegu('tants', 4, 12.5, 'Tantsi simmanil', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['KEERUTA', 'polka võtab hinge', 'põrand on minu']), 2.2); g.hiljem?.(2.4, () => g.say(tantsud[2], 'järgmine lugu oled minu', 2.4)); punkt('tants', 60, 'tantsisid kultuurimajas'); });
        for (const x of [-4.4, -2.8, 10.6, 12.2]) for (const z of [11, 13.5, 16]) { K.asi('tool', x, z, PI); K.iste(x, z, PI, { h: .48 }); }
        const kera = K.mesh(new T.IcosahedronGeometry(.45, 1), K.mat(0xd8e0f0, { emissive: 0x505868, flatShading: true }), 4, 4.3, 13); K.lahti(kera); K.tick((dt, t) => { kera.rotation.y = t * .4; });
        tegu('karju', -3.5, 9, 'Karju saali BRAVO', jutud('bravo', ['BRAVO', 'BRAAAVO. kaja on ka', 'keegi ei plaksuta'], 20, 'hüüdsid saalis bravo'));
        for (const x of [-2, 4, 10]) lamp(x, 4.94, 13, .6, .6);
        K.valgus(4, 3.8, 8, 0xffd0a0, 8, 12); K.valgus(-1, 4, 14.5, 0xc8b0ff, 7, 12); K.valgus(9, 4, 14.5, 0xffc0c0, 7, 12);
      } }
    }, tapp: []
  });
}
