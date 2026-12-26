// Tartu, the old cafe on Ülikooli 11: a pale three-storey house with a red roof, big ground floor windows and an awning; inside the cake counter and coffee, upstairs a quiet hall. Frame: the door on the street front, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117129.4, Z = 113660.5, A = -1.089;
  const JOON = [[117124.3, 113650.8], [117144.8, 113642.3], [117146.8, 113646.8], [117139.8, 113649.8], [117144.5, 113660.8], [117151, 113659.3], [117148.3, 113647], [117149.8, 113646.5], [117147.8, 113641], [117159.8, 113636.5], [117162.5, 113646.3], [117159, 113647.3], [117159.8, 113651], [117155.8, 113652], [117158.5, 113663], [117134.5, 113670.3]];
  const SE = 0xe6d8c0, VA = 0xf4f0e6, KA = 0x8a3a2c, RO = 0x2f4a3c;
  const maja = (K, lahe) => {
    const V = TartuVM, S = V.servad(V.kohal(X, Z, A, JOON)), kl = K.mat(0x3a5468, { emissive: 0x141e26 });
    V.seinad(K, S, 11.2, SE, !!lahe); V.katus(K, S, 11.2, 14.8, 3, KA);
    if (!lahe) return;
    V.vöö(K, S, -1, 1.6, 0x8a8078); V.vöö(K, S, 3.9, .3, VA, .2); V.vöö(K, S, 10.9, .35, VA, .3);
    const e0 = S.find(e => Math.abs(e.nz - 1) < .1 && Math.abs((e.a[1] + e.b[1]) / 2) < 1);
    const u0 = Math.abs((0 - e0.a[0]) * e0.dx + (0 - e0.a[1]) * e0.dz);
    for (const e of S) {
      if (e.L < 3) continue;
      V.aknad(K, e, [4.9, 8.1], 1.25, 2.1, 2.8, VA, kl, [], 1);
      if (e == e0) V.aknad(K, e, [.75], 2, 2.5, 3.1, RO, kl, [[u0 - 1.4, u0 + 1.4]]); else V.aknad(K, e, [1.1], 1.25, 2, 2.8, VA, kl);
    }
    V.plaat(K, e0, RO, e0.L / 2, 3.45, e0.L - 1, .32, .35, .7);
    V.uks(K, 0, 0, 0, 1.5, 2.8, 0x4a2c1c);
    V.silt(K, 'KOHVIK VÄRNER', 5.2, .65, 0, 4.45, .16, 0, { bg: '#2f4a3c', fg: '#f4e8c0', font: 'Georgia' });
    V.silt(K, 'koogid · kohv', 1.6, .34, 0, 3.2, .1, 0, { bg: '#f4f0e6', fg: '#4a2c1c', font: 'Georgia' });
    K.box(-.9, -.4, 0, .9, .08, .5, K.mat(0x8a8078), false);
  };
  const kook = (K, x, y, z, c, c2) => { K.mesh(new T.CylinderGeometry(.16, .16, .1, 12), K.mat(c), x, y + .05, z); K.mesh(new T.CylinderGeometry(.165, .165, .025, 12), K.mat(c2), x, y + .11, z); K.mesh(new T.SphereGeometry(.03, 6, 4), K.mat(0xc8243a), x, y + .14, z); };
  const laud = (K, x, z) => { K.asi('laud_ymar', x, z, 0, {}); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2); K.iste(x + s * .85, z, -s * H2, { h: .46 }); } };
  Koht({
    id: 'tartu_werner', nimi: 'Kohvik Värner', x: X, z: Z, a: A, r: 40, kaugus: 350, etak: [644781], takso: [117125.3, 113662.6, -2.67],
    valis(K) { maja(K, 1); K.uks(0, .05, 0, { to: 'saal', label: 'Astu kohvikusse', w: 1.6 }); },
    kauge(K) { maja(K, 0); },
    sees: {
      saal: { valgus: { taevas: 0xfff0d8, maa: 0x8a6a4a }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5, -10, 5, 0, 3.8, 0xe8d4b0, 0x7a5234);
        V.uks(K, 0, 0, PI, 1.5, 2.8, 0x4a2c1c); K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.5 });
        V.uks(K, 3.6, -10, 0, 1.2); K.uks(3.6, -9.95, 0, { to: 'ylemine', label: 'Mine üles saali' }); V.silt(K, 'ÜLEMINE SAAL  ↑', 1.6, .3, 3.6, 2.9, -9.9, 0, { bg: '#2f4a3c', fg: '#f4e8c0', font: 'Georgia' });
        K.box(-5, 0, -10, 5, 1.1, -9.96, K.mat(0x6a4426), false);
        K.box(-4.4, 0, -7.9, 1.4, .95, -7.1, K.mat(0x6a3a22)); K.box(-4.5, .95, -8, 1.5, 1.01, -7, K.mat(0xe8e2d4), false);
        for (let i = 0; i < 6; i++) kook(K, -3.9 + i * .7, 1.01, -7.3, [0x6a3a20, 0xf0d890, 0xf4b8c0, 0x4a2414, 0xe8a040, 0xd8e8c0][i], [0xf4ece0, 0xc8243a, 0xfff6f0, 0xe8c87a, 0xf4ece0, 0x8a4a2a][i]);
        for (const y of [1.15, 1.75]) { K.box(-4.6, y, -9.95, 1.4, y + .04, -9.55, K.mat(0x8a5a34), false); for (let i = 0; i < 8; i++) kook(K, -4.2 + i * .75, y + .04, -9.75, i % 2 ? 0x6a3a20 : 0xf0d890, i % 3 ? 0xf4ece0 : 0xf4b8c0); }
        K.asi('kohvimasin', .8, -7.5, PI, { y: 1.01 });
        const tydruk = K.inimene({ x: -1.4, z: -8.7, a: 0, nimi: 'müüja Liis', pose: 'tootab', jutt: ['kook on hommikune, ausalt', 'napoleon läheb enne lõunat', 'kohv tuleb kohe, masin mõtleb', 'professor istub aknal iga päev'], look: { age: 27, female: 1, top: 0xf0ece0, hair: 0x7a4a2a } });
        const ost = (id, x, label, hind, lause, vastus) => K.tegu({ id, x, z: -6.3, r: 1.2, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(tydruk, 'raha on otsas v', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(lause), 2.4); if (vastus) g.hiljem(2, () => g.say(tydruk, vastus, 2.2)); if (!o[id]) { o[id] = 1; g.add(30, id == 'kook' ? 'sõid kohvikus kooki' : 'jõid kohvikus kohvi'); } } });
        ost('kook', -2.8, 'Osta kook (3 €)', 3, ['kiht kihi peal, ilus', 'see oli liiga väike', 'kreem on kõrvas ka'], 'võta teine ka, soovitan');
        ost('kohv', .2, 'Osta kohv (2 €)', 2, ['nüüd ma näen värve', 'kange nagu opeli aku', 'pea hakkas tööle'], null);
        for (const [x, z] of [[-3, -2.2], [-3, -4.7], [3, -2.2], [3, -4.7]]) laud(K, x, z);
        K.inimene({ x: -3.85, z: -2.2, a: H2, nimi: 'härra lehega', pose: 'istub', jutt: ['ma istun siin teisipäevast', 'kohv jahtus, mõte mitte', 'ära räägi, ma loen'], look: { age: 68, top: 0x3a3a44, hair: 0xd8d8d0, glasses: 1 } });
        for (const [z, c] of [[-2, 0x3a5468], [-4.6, 0x8a6a4a], [-7, 0x5a6a3a]]) { V.pilt(K, -5, 1.5, z, H2, 1, .8, c); V.pilt(K, 5, 1.5, z, -H2, 1, .8, c); }
        for (const z of [-3, -7]) { K.mesh(new T.CylinderGeometry(.02, .02, .7, 5), K.mat(0x8a6a2a), 0, 3.45, z); K.mesh(new T.SphereGeometry(.22, 10, 8), K.mat(0xfff0c0, { emissive: 0xa88c50 }), 0, 3, z); }
        K.valgus(0, 3, -3.5, 0xffe2b0, 8, 12); K.valgus(0, 3, -8, 0xffe2b0, 6, 9);
      } },
      ylemine: { valgus: { taevas: 0xfff4e4, maa: 0x7a5a4a }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5, -9, 5, 0, 4.2, 0x9ab4a0, 0x8a6038);
        V.uks(K, 3.6, 0, PI, 1.2); K.uks(3.6, -.05, PI, { to: 'saal', label: 'Mine alla' });
        K.box(-5, 0, -9, 5, 1, -8.96, K.mat(0x5a3a22), false);
        for (const x of [-3, 0, 3]) { K.box(x - .7, 1.1, -9, x + .7, 3.5, -8.95, K.mat(0xf4f0e6), false); K.box(x - .6, 1.2, -8.95, x + .6, 3.4, -8.93, K.mat(0x8ab0d0, { emissive: 0x304458 }), false); K.box(x - .03, 1.2, -8.93, x + .03, 3.4, -8.91, K.mat(0xf4f0e6), false); K.box(x - 1, 1, -8.96, x - .72, 3.7, -8.8, K.mat(0x8a2a34), false); K.box(x + .72, 1, -8.96, x + 1, 3.7, -8.8, K.mat(0x8a2a34), false); }
        for (const [x, z] of [[-3, -6.8], [2.4, -6.8], [-3, -3]]) laud(K, x, z);
        K.box(3.5, 0, -4.4, 4.9, 1.1, -2.8, K.mat(0x1a1416)); K.box(3.3, .75, -4.3, 3.5, .82, -2.9, K.mat(0xf4f0e6), false);
        for (let i = 0; i < 9; i++) K.box(3.31, .82, -4.2 + i * .14, 3.42, .84, -4.14 + i * .14, K.mat(0x14100e), false);
        K.tegu({ id: 'klaver', x: 2.8, z: -3.6, r: 1.1, label: 'Mängi klaverit', fn() { const g = G(); g.fx?.('choir'); g.say(g.P, K.pick(['kirbuvalss, ainus mis oskan', 'vasak käsi puhkab', 'see klaver on häälest ära, mitte mina']), 2.6); if (!o.klaver) { o.klaver = 1; g.add(40, 'mängisid kohvikus klaverit'); } } });
        const d = K.inimene({ x: -3.85, z: -6.8, a: H2, nimi: 'proua Aino', pose: 'istub', jutt: ['siin kirjutati pool luulet', 'ma tulin noorena, jäin vanaks', 'all on koogid, siin on mõtted'], look: { age: 74, female: 1, top: 0x5a3a6a, hair: 0xd8d0c8 } });
        K.tegu({ id: 'luule', x: -2, z: -5.6, r: 1.2, label: 'Loe luuletus', fn() { const g = G(), n = o.luule = (o.luule || 0) + 1; g.say(g.P, ['oh kook, sa ümar kuu', 'mu opel seisab, süda ka', 'kohv on must ja mina ka'][(n - 1) % 3], 2.8); g.hiljem(2.4, () => g.say(d, ['riim puudub, aga julge', 'vaene auto', 'pese siis käsi'][(n - 1) % 3], 2.4)); if (n == 1) g.add(40, 'lugesid luuletuse'); } });
        for (const z of [-2, -6]) { V.pilt(K, -5, 1.7, z, H2, 1.2, 1, 0x6a5a40); V.pilt(K, 5, 1.7, z - 1.2, -H2, 1.2, 1, 0x40506a); }
        K.valgus(0, 3.4, -4.5, 0xffeccc, 9, 13);
      } }
    }, tapp: []
  });
}
