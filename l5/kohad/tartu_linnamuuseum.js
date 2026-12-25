// Tartu city museum on Narva maantee 23: an early classicist two-storey mansion of 1790, pale with white pilasters, pediment and a tall red tile roof; inside the story of the city with a model, and the stateroom with a round table. Frame: the middle of the front, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117584, Z = 113459.3, A = -2.356;
  const JOON = [[117606, 113474.5], [117617.5, 113466.8], [117622, 113473.5], [117597.8, 113490.3], [117578.5, 113464.8], [117589.5, 113453.8], [117598.8, 113467.5], [117600.5, 113466.3], [117602.8, 113469.5], [117601, 113470.8], [117606.5, 113478.5], [117608, 113477.3]];
  const SE = 0xecd79a, VA = 0xf6f2e8, KA = 0x9a4432;
  const maja = (K, lahe) => {
    const V = TartuVM, S = V.servad(V.kohal(X, Z, A, JOON)), kl = K.mat(0x3a5468, { emissive: 0x141e26 });
    V.seinad(K, S, 8.2, SE, !!lahe); V.katus(K, S, 8.2, 12.8, 3.4, KA, .45);
    if (!lahe) return;
    const e0 = S.find(e => Math.abs(e.nz - 1) < .1 && Math.abs((e.a[1] + e.b[1]) / 2) < 1), u0 = Math.abs(e0.a[0] * e0.dx + e0.a[1] * e0.dz);
    V.vöö(K, S, -1, 1.6, 0x8a857c); V.vöö(K, S, 4, .25, VA, .16); V.vöö(K, S, 7.8, .45, VA, .4);
    for (const e of S) { if (e.L < 3) continue; V.aknad(K, e, [1.1], 1.15, 2, 2.5, VA, kl, e == e0 ? [[u0 - 1.6, u0 + 1.6]] : []); V.aknad(K, e, [4.9], 1.15, 2.2, 2.5, VA, kl, [], 1); }
    for (const x of [-6.3, -2.2, 2.2, 6.3]) if (Math.abs(x) < e0.L / 2) K.box(x - .22, .6, 0, x + .22, 7.8, .2, K.mat(VA), false);
    V.nelik(K, VA, [-3, 8.2, .5], [3, 8.2, .5], [0, 10.4, .5], [0, 10.4, .5]); V.nelik(K, SE, [-2.3, 8.45, .52], [2.3, 8.45, .52], [0, 10.05, .52], [0, 10.05, .52]);
    for (const s of [-1, 1]) V.nelik(K, KA, ...(s < 0 ? [[-3.2, 8.2, .6], [0, 10.55, .6], [0, 10.55, -2.5], [-3.2, 8.2, -.4]] : [[0, 10.55, .6], [3.2, 8.2, .6], [3.2, 8.2, -.4], [0, 10.55, -2.5]]).reverse());
    K.mesh(new T.CylinderGeometry(.4, .4, .06, 14), kl, 0, 9.1, .54).rotation.x = H2;
    V.uks(K, 0, 0, 0, 1.6, 2.9, 0x4a5a3c);
    V.silt(K, 'TARTU LINNAMUUSEUM', 3.9, .5, 0, 3.55, .24, 0, { bg: '#f6f2e8', fg: '#3a3228', font: 'Georgia' });
    K.box(-1.4, -.4, 0, 1.4, .08, .6, K.mat(0x8a857c), false);
    for (const [x, z] of [[-5.5, 0], [5.5, 0]]) { K.mesh(new T.CylinderGeometry(.04, .06, 2.6, 6), K.mat(0x2a2a2c), x * .42, 1.3, z + .5); K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xfff0c0, { emissive: 0x807040 }), x * .42, 2.65, .5); }
  };
  const majake = (K, x, z, w, c, h) => { K.box(x - w / 2, .86, z - .09, x + w / 2, .86 + h, z + .09, K.mat(c), false); K.mesh(new T.ConeGeometry(w * .75, .09, 4), K.mat(0x9a4432), x, .9 + h, z).rotation.y = PI / 4; };
  Koht({
    id: 'tartu_linnamuuseum', nimi: 'Tartu linnamuuseum', x: X, z: Z, a: A, r: 45, kaugus: 350, etak: [717647], takso: [117579.4, 113454.6, 2.36],
    valis(K) { maja(K, 1); K.uks(0, .05, 0, { to: 'naitus', label: 'Astu muuseumi', w: 1.6 }); },
    kauge(K) { maja(K, 0); },
    sees: {
      naitus: { valgus: { taevas: 0xf4f0e4, maa: 0x6a5a48 }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5, -10, 5, 0, 3.8, 0xb8a884, 0x7a5a3c);
        V.uks(K, 0, 0, PI, 1.6, 2.9, 0x4a5a3c); K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.6 });
        V.uks(K, 0, -10, 0, 1.6, 2.8, 0xe8e2d0); K.uks(0, -9.95, 0, { to: 'saal', label: 'Mine peeglisaali' });
        K.box(-1.6, 0, -6.4, 1.6, .8, -4.2, K.mat(0x5a3a26)); K.box(-1.55, .8, -6.35, 1.55, .86, -4.25, K.mat(0x7a9a5a), false); K.box(-1.55, .86, -5.25, 1.55, .875, -4.85, K.mat(0x4a7aa8), false); K.box(-.15, .875, -5.35, .15, .93, -4.75, K.mat(0xb8b0a0), false);
        for (let i = 0; i < 9; i++) { majake(K, -1.3 + i * .32, -5.95 + (i % 3) * .14, .2, [0xe8d8a8, 0xd8b0a0, 0xf0ece0][i % 3], .12 + (i % 2) * .07); majake(K, -1.25 + i * .31, -4.6 + (i % 2) * .14, .18, [0xf0ece0, 0xc8d0b8][i % 2], .1); }
        K.asi('vitriin', -4.4, -3, H2, {}); K.asi('vitriin', -4.4, -6.2, H2, {}); K.asi('vitriin', 4.4, -6.2, -H2, {});
        K.asi('mannekeen', 4.3, -2.8, -H2, {}); K.asi('mannekeen', 4.3, -4, -H2, {});
        for (const [z, c] of [[-2, 0x6a7a8a], [-5, 0x8a6a4a], [-8, 0x5a6a4a]]) { V.pilt(K, -5, 1.8, z, H2, 1.3, .9, c); V.pilt(K, 5, 1.8, z - .2, -H2, 1.3, .9, c); }
        for (const [x, t] of [[-3, 'MUINASLINNUS'], [3, 'KÄSITÖÖLISED']]) V.silt(K, t, 2.2, .36, x, 2.9, -9.9, 0, { bg: '#4a3a28', fg: '#f4e8c0', font: 'Georgia' });
        for (const s of [-1, 1]) { K.box(s * 3 - .7, 0, -9.9, s * 3 + .7, .7, -9.2, K.mat(0x5a3a26)); for (let i = 0; i < 3; i++) K.mesh(new T.CylinderGeometry(.09, .13 - (s > 0) * .05, .2 + i * .08, 8), K.mat(s < 0 ? 0x8a8a84 : 0xa8603a), s * 3 - .4 + i * .4, .8 + i * .04, -9.55); }
        const giid = K.inimene({ x: -2.6, z: -5.3, a: H2, nimi: 'giid Kadri', pose: 'seisab', jutt: ['linn on mitu korda maha põlenud', 'enne oli ta Tarbatu', 'see maja on aastast 1790', 'peeglisaalis on suur ümmargune laud'], look: { age: 36, female: 1, top: 0x2c4a5c, hair: 0x5a3a22 } });
        K.tegu({ id: 'makett', x: 0, z: -3.3, r: 1.3, label: 'Otsi maketilt kodu', fn() { const g = G(); g.say(g.P, K.pick(['minu maja pole veel ehitatud', 'see punane katus on kindlasti baar', 'sild on, opelit pole']), 2.6); g.hiljem(2.2, () => g.say(giid, 'näpud eemale, palun', 2.2)); if (!o.makett) { o.makett = 1; g.add(40, 'uurisid linna maketti'); } } });
        K.tegu({ id: 'pott', x: 3, z: -8.4, r: 1.2, label: 'Vaata vana potti', fn() { const g = G(); g.say(g.P, K.pick(['kolmsada aastat, ikka mõraga', 'vanaemal on samasugune', 'huvitav, kas õlu mahub']), 2.6); } });
        K.valgus(0, 3.4, -5, 0xffeccc, 9, 13);
      } },
      saal: { valgus: { taevas: 0xfffaf0, maa: 0x9a8a70 }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5, -9, 5, 0, 4.4, 0xc8d8cc, 0xa87c4c, 0xf8f4ea);
        V.uks(K, 0, 0, PI, 1.6, 2.8, 0xe8e2d0); K.uks(0, -.05, PI, { to: 'naitus', label: 'Mine tagasi' });
        for (const x of [-4.2, -1.6, 1.6, 4.2]) { K.box(x - .25, 0, -9, x + .25, 3.9, -8.85, K.mat(0xd8a890), false); K.box(x - .35, 3.9, -9, x + .35, 4.1, -8.8, K.mat(0xf8f4ea), false); }
        for (const x of [-2.9, 2.9]) { K.box(x - .7, .9, -9, x + .7, 3.4, -8.96, K.mat(0xc9a24a), false); K.box(x - .6, 1, -8.96, x + .6, 3.3, -8.94, K.mat(0xb8ccd8, { emissive: 0x405058 }), false); }
        V.silt(K, 'TARTU RAHU 1920', 2.2, .4, 0, 2.7, -8.94, 0, { bg: '#f8f4ea', fg: '#3a3228', font: 'Georgia' });
        K.mesh(new T.CylinderGeometry(1.7, 1.7, .08, 24), K.mat(0x6a3a22), 0, .76, -4.6); K.mesh(new T.CylinderGeometry(.5, .8, .72, 12), K.mat(0x4a2a18), 0, .36, -4.6); K.ring(0, -4.6, 1.7, 0, 1);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, x = Math.sin(a) * 2.2, z = -4.6 + Math.cos(a) * 2.2; K.asi('tool', x, z, a + PI); K.iste(x, z, a + PI, { h: .46 }); K.box(Math.sin(a) * 1.3 - .14, .8, -4.6 + Math.cos(a) * 1.3 - .1, Math.sin(a) * 1.3 + .14, .815, -4.6 + Math.cos(a) * 1.3 + .1, K.mat(0xf8f4ea), false); }
        K.mesh(new T.CylinderGeometry(.02, .02, .9, 5), K.mat(0x8a6a2a), 0, 3.95, -4.6); K.mesh(new T.TorusGeometry(.6, .04, 6, 20), K.mat(0xc9a24a), 0, 3.45, -4.6).rotation.x = H2;
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(new T.SphereGeometry(.07, 6, 5), K.mat(0xfff0c0, { emissive: 0xc0a060 }), Math.sin(a) * .6, 3.55, -4.6 + Math.cos(a) * .6); }
        for (const z of [-2, -7]) { V.pilt(K, -5, 1.6, z, H2, 1.1, 1.5, 0x5a3a2a); V.pilt(K, 5, 1.6, z, -H2, 1.1, 1.5, 0x2a3a4a); }
        const vaht = K.inimene({ x: 3.9, z: -4.6, a: -H2, nimi: 'saalivaht Heino', pose: 'seisab', jutt: ['siin kirjutati rahule alla', 'istuda tohib, nikerdada mitte', 'laud on suur, et keegi ei kakleks', 'krooni ära näpi, ripub lõdvalt'], look: { age: 64, top: 0x2a2a34, hair: 0xb8b4ac } });
        K.tegu({ id: 'rahu', x: -2.9, z: -2.4, r: 1.3, label: 'Sõlmi rahu', fn() { const g = G(), n = o.rahu = (o.rahu || 0) + 1; g.say(g.P, ['mina ja Torja enam ei kakle', 'alla kirjutatud, õllega kinnitatud', 'rahu. kuni järgmise laenuni'][(n - 1) % 3], 2.8); g.hiljem(2.4, () => g.say(vaht, 'väga ajalooline', 2)); if (n == 1) g.add(60, 'sõlmisid rahu'); } });
        K.valgus(0, 3.3, -4.6, 0xfff0d4, 11, 14);
      } }
    }, tapp: []
  });
}
