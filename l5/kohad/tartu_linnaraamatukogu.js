// Tartu city library on Kompanii street: a long pale three-storey house with tall windows and a sign over the glass door; inside the lending desk with shelves and a quiet reading room. Frame: the door on the north end, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117269.3, Z = 113508.1, A = -2.886;
  const JOON = [[117278.3, 113505.8], [117293, 113536.3], [117313, 113583.5], [117298, 113590], [117293.5, 113583.3], [117284, 113562.3], [117280.5, 113563.8], [117273.3, 113553], [117280, 113550], [117281.8, 113553.8], [117287.5, 113551], [117282, 113541.3], [117274, 113524.3], [117264.3, 113526.8], [117260.3, 113510.5]];
  const SE = 0xe2cf9e, VA = 0xf2eee2;
  const maja = (K, lahe) => {
    const V = TartuVM, S = V.servad(V.kohal(X, Z, A, JOON)), kl = K.mat(0x3a5468, { emissive: 0x141e26 });
    V.seinad(K, S, 12.4, SE, !!lahe); V.katus(K, S, 12.4, 15.6, 3, 0x6a6e72);
    if (!lahe) return;
    const e0 = S.find(e => Math.abs(e.nz - 1) < .1 && Math.abs((e.a[1] + e.b[1]) / 2) < 1), u0 = Math.abs(e0.a[0] * e0.dx + e0.a[1] * e0.dz);
    V.vöö(K, S, -1, 1.7, 0x8a857c); V.vöö(K, S, 4, .25, VA, .16); V.vöö(K, S, 12.1, .35, VA, .3);
    for (const e of S) { if (e.L < 3) continue; V.aknad(K, e, [5, 8.6], 1.3, 2.4, 2.7, VA, kl); V.aknad(K, e, [1.1], 1.3, 2.2, 2.7, VA, kl, e == e0 ? [[u0 - 2.2, u0 + 2.2]] : []); }
    for (const s of [-1, 1]) { K.box(s * 1.5 - .25, 0, 0, s * 1.5 + .25, 3.5, .2, K.mat(VA), false); K.box(s * 1.05 - .22, .2, .02, s * 1.05 + .22, 2.7, .08, kl, false); }
    V.uks(K, 0, 0, 0, 1.6, 2.8, 0x2c4450);
    K.box(-2, 3.4, 0, 2, 3.65, .9, K.mat(VA), false);
    V.silt(K, 'LINNARAAMATUKOGU', 6.4, .65, 0, 4.55, .18, 0, { bg: '#3a3228', fg: '#f4e8c0', font: 'Georgia' });
    K.box(-1.6, -.4, 0, 1.6, .08, .7, K.mat(0x8a857c), false);
  };
  const riiulid = (K, l) => K.kobar('raamaturiiul', l);
  Koht({
    id: 'tartu_linnaraamatukogu', nimi: 'Linnaraamatukogu', x: X, z: Z, a: A, r: 90, kaugus: 400, etak: [719197], takso: [117268.3, 113502.8, -1.39],
    valis(K) { maja(K, 1); K.uks(0, .05, 0, { to: 'laenutus', label: 'Astu raamatukokku', w: 1.6 }); },
    kauge(K) { maja(K, 0); },
    sees: {
      laenutus: { valgus: { taevas: 0xf6f4ea, maa: 0x7a6a58 }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5.5, -11, 5.5, 0, 3.8, 0xe4dcc4, 0x8a6a48);
        V.uks(K, 0, 0, PI, 1.6, 2.8, 0x2c4450); K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.6 });
        V.uks(K, 0, -11, 0, 1.4); K.uks(0, -10.95, 0, { to: 'lugemissaal', label: 'Mine lugemissaali' }); V.silt(K, 'LUGEMISSAAL · TASA', 2, .34, 0, 2.95, -10.9, 0, { bg: '#2c4450', fg: '#f4f0e0' });
        K.asi('vastuvott', -3.2, -3, H2, { w: 2.4 });
        riiulid(K, [[-4.2, -10.75, 0], [-2.6, -10.75, 0], [2.6, -10.75, 0], [4.2, -10.75, 0], [5.25, -8, -H2], [5.25, -6.4, -H2], [5.25, -4.8, -H2], [5.25, -3.2, -H2], [-5.25, -8, H2], [-5.25, -6.4, H2], [1.4, -6, H2], [1.4, -4.4, H2], [2, -6, -H2], [2, -4.4, -H2]]);
        const tadi = K.inimene({ x: -4.3, z: -3, a: H2, nimi: 'raamatukoguhoidja', pose: 'seisab', jutt: ['tähtaeg on kolm nädalat', 'kaart on tasuta, võlg mitte', 'krimkad on paremal', 'telefon hääletuks, palun'], look: { age: 55, female: 1, top: 0x5a6a4a, hair: 0x9a8a7a, glasses: 1 } });
        K.tegu({ id: 'laena', x: 3.9, z: -5.6, r: 1.3, label: 'Võta raamat', fn() { const g = G(); o.raamat = 1; g.fx?.('pick'); o.nr = (o.nr || 0) + 1; g.say(g.P, ['"opeli remont algajale". paks', '"kuidas jääda kaineks". õhuke', '"sada kooki". piltidega', '"kalapüük ilma kalata"'][(o.nr - 1) % 4], 2.8); if (o.nr == 1) g.add(30, 'laenutasid raamatu'); } });
        K.tegu({ id: 'vii', x: -2.2, z: -3, r: 1.2, on: () => o.raamat, label: 'Vii raamat tagasi', fn() { const g = G(); o.raamat = 0; const v = g.maksa(1); g.say(tadi, v ? 'hiljaks jäid. üks euro' : 'viivis jääb võlgu, ma mäletan', 2.6); if (!o.tagasi) { o.tagasi = 1; g.add(30, 'viisid raamatu tagasi'); } } });
        K.asi('arvuti', -4.6, -9.3, H2, {});
        V.pilt(K, -5.5, 1.6, -1.5, H2, 1.4, 1, 0x4a6a8a); V.pilt(K, 5.5, 1.6, -1.2, -H2, 1.2, 1, 0x8a5a3a);
        for (const z of [-3, -8]) K.box(-.9, 3.72, z - .2, .9, 3.8, z + .2, K.mat(0xfffbe8, { emissive: 0xb0a880 }), false);
        K.valgus(0, 3.4, -4, 0xfff4da, 8, 12); K.valgus(0, 3.4, -8.5, 0xfff4da, 7, 10);
      } },
      lugemissaal: { valgus: { taevas: 0xeef4ee, maa: 0x6a5a4a }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5.5, -10, 5.5, 0, 4, 0xc8d4c0, 0x6a4a34);
        V.uks(K, 0, 0, PI, 1.4); K.uks(0, -.05, PI, { to: 'laenutus', label: 'Mine tagasi' });
        for (const x of [-3, 0, 3]) { K.box(x - .7, 1, -10, x + .7, 3.4, -9.95, K.mat(0xf4f0e6), false); K.box(x - .6, 1.1, -9.95, x + .6, 3.3, -9.93, K.mat(0x8ab0d0, { emissive: 0x304458 }), false); K.box(x - .03, 1.1, -9.93, x + .03, 3.3, -9.91, K.mat(0xf4f0e6), false); }
        for (const x of [-2.6, 2.6]) for (const z of [-3.2, -6.8]) { K.box(x - 1.1, .72, z - .5, x + 1.1, .78, z + .5, K.mat(0x7a5030)); for (const s of [-1, 1]) K.box(x + s * 1 - .05, 0, z - .4, x + s * 1 + .05, .72, z + .4, K.mat(0x4a2c1a), false); K.mesh(new T.CylinderGeometry(.02, .02, .35, 5), K.mat(0x8a6a2a), x, .95, z); K.mesh(new T.CylinderGeometry(.08, .18, .14, 8), K.mat(0x2f6a4a, { emissive: 0x14301f }), x, 1.16, z); K.box(x - .8, .78, z + .05, x - .45, .8, z + .35, K.mat(0xf4f0e6), false); K.asi('tool', x, z + .85, PI); K.iste(x, z + .85, PI, { h: .46 }); }
        riiulid(K, [[-5.25, -2.5, H2], [-5.25, -4.1, H2], [-5.25, -5.7, H2], [5.25, -2.5, -H2], [5.25, -4.1, -H2], [5.25, -5.7, -H2]]);
        const vanamees = K.inimene({ x: 2.6, z: -7.65, y: 0, a: 0, nimi: 'vana lugeja', pose: 'istub', jutt: ['ššš', 'ma ütlesin ššš', 'olgu, kolmas leht on hea'], look: { age: 72, top: 0x6a5a4a, hair: 0xd0ccc4, glasses: 1 } });
        K.tegu({ id: 'leht', x: -2.6, z: -5.4, r: 1.2, label: 'Loe ajalehte', fn() { const g = G(); g.say(g.P, K.pick(['ilm: vihm, homme vihm', 'kuulutus: müüa opel, sõidab vahel', 'horoskoop ütleb: ära joo', 'ristsõna on juba ära lahendatud']), 2.8); if (!o.leht) { o.leht = 1; g.add(30, 'lugesid lehte'); } } });
        K.tegu({ id: 'karju', x: 0, z: -5, r: 1.3, label: 'Karju kõvasti', fn() { const g = G(); g.say(g.P, 'TEREEEE', 1.6); g.hiljem(1.2, () => g.say(vanamees, 'ŠŠŠŠŠ', 2.2)); if (!o.karju) { o.karju = 1; g.add(20, 'said raamatukogus tõreleda'); } } });
        K.valgus(0, 3.6, -5, 0xfff0d4, 9, 14);
      } }
    }, tapp: []
  });
}
