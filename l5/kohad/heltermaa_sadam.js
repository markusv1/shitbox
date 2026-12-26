// Heltermaa sadam: the queue on the quay, the sausage kiosk and the island ferry lying at the end of the pier, with its car deck to walk on and a saloon upstairs. Frame: +z north along the pier road to the ferry, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SIIN = [-96975, 62340, PI], DY = .55;
  const SININE = 0x1f3f7a, VALGE = 0xeef0f2, PUNANE = 0xc23a30, HALL = 0x6a7076, TUME = 0x22343f, KOLL = 0xd9a62c;
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false);
    const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const silt = (t, w, h, x, y, z, a, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = a; return s; };
    const ytle = (id, l, kes, s = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], s); return n; };
    const korra = (id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
    return { B, toru, silt, ytle, korra };
  };
  // the hull from the water up; v is sea level in the frame. The car deck runs through: x 0..8
  function praam(A, v, kauge) {
    const { B, silt } = A, d = v + DY;
    B(-2.6, v - 1.2, 47, 10.6, d - .06, 98, SININE); B(-2.7, d - .5, 46.9, 10.7, d - .2, 98.1, PUNANE); B(-1.6, v - 1.2, 98, 9.6, d - .06, 101, SININE);
    B(0, d - .08, 46, 8, d, 98, HALL);
    for (const [a, b] of [[-2.5, -.1], [8.1, 10.5]]) { B(a, d, 51, b, d + 3.4, 94, VALGE); B(a, d, 47, b, d + 1.1, 51, SININE); B(a, d, 94, b, d + 1.1, 98, SININE); }
    B(-2.6, d + 3.4, 57, 10.6, d + 3.6, 86, VALGE); B(-2, d + 3.6, 58, 10, d + 6.2, 85, VALGE); B(-2.05, d + 4.5, 57.95, 10.05, d + 5.6, 85.05, TUME); B(-1, d + 6.2, 61, 9, d + 8.4, 70, VALGE); B(-1.05, d + 7, 60.95, 9.05, d + 8, 70.05, TUME);
    for (const x of [.3, 6.5]) { B(x, d + 6.2, 77, x + 1.2, d + 9.6, 80, KOLL); B(x - .05, d + 8.9, 76.95, x + 1.25, d + 9.4, 80.05, 0x1b1c1e); }
    for (const [a, o] of [[-H2, -2.53], [H2, 10.53]]) silt('TUULE LIINID', 14, 1.5, o, d + 2.2, 72, a, { bg: '#eef0f2', fg: '#c23a30' }).userData.kaugelt = 1;
    silt('VARULAEV', 6, .8, 4, d + 5.9, 57.9, PI, { bg: '#1f3f7a' });
    if (kauge) return;
    for (let z = 53; z < 92; z += 3) for (const x of [-2.53, 10.5]) B(x, d + 1.1, z, x + .03, d + 2, z + 1.6, z % 2 ? TUME : TUME);
    for (let z = 47; z < 98; z += 2) for (const x of [-2.55, 10.47]) if (z < 51 || z > 93) B(x, d + 1.1, z, x + .08, d + 2, z + .08, VALGE);
    B(0, d, 97.8, 8, d + 1.1, 98, VALGE); for (let z = 50; z < 96; z += 4) for (const x of [2.7, 5.3]) B(x - .06, d, z, x + .06, d + .012, z + 2, KOLL);
  }
  const VARV = [0xb8322c, 0x2c5aa8, 0xe8e6e0, 0x2f3236, 0x3f7a4a, 0xd9a62c, 0x8a8f96, 0x7a2f5a];
  function auto(K, A, x, y, z, c) {
    const { B } = A;
    for (const s of [-.82, .82]) for (const q of [-1.3, 1.3]) K.mesh(new T.CylinderGeometry(.34, .34, .24, 8), K.mat(0x17181a), x + s, y + .34, z + q).rotation.z = H2;
    B(x - .9, y + .34, z - 2.05, x + .9, y + .95, z + 2.05, c); B(x - .82, y + .95, z - 1.1, x + .82, y + 1.4, z + .8, TUME); B(x - .8, y + 1.4, z - 1, x + .8, y + 1.5, z + .7, c);
    for (const s of [-.55, .55]) { B(x + s - .14, y + .6, z + 2.05, x + s + .14, y + .76, z + 2.07, 0xfff0c0); B(x + s - .14, y + .62, z - 2.07, x + s + .14, y + .76, z - 2.05, 0xc02a22); }
    K.takista(x - .9, y - .5, z - 2.05, x + .9, y + 1.5, z + 2.05);
  }
  function valis(K) {
    const A = abi(K), { B, toru, silt, ytle, korra } = A, G = () => K.G, v = -K.raam.y, d = v + DY;
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const tegu = (id, x, z, label, fn, o = {}) => K.tegu({ id, x, z, y: maa(x, z), r: 1.6, label, fn, ...o });
    praam(A, v);
    // the ramp and the deck to walk and drive on, walls so that nobody ends up in the sea
    const y38 = maa(4, 38), y46 = d, ramp = z => y38 + (y46 - y38) * Math.max(0, Math.min(1, (z - 38) / 8));
    K.pind(0, 38, 8, 46, (x, z) => ramp(z)); K.pind(0, 46, 8, 98, d);
    for (let i = 0; i < 8; i++) { const z = 38 + i, y = ramp(z + .5); B(0, y - .2, z, 8, y + .02, z + 1, i % 2 ? 0x8a9096 : 0x7c8288); for (const x of [-.14, 8.02]) { B(x, y, z, x + .12, y + 1, z + 1, KOLL); K.takista(x, v - 2, z, x + .12, y + 1.2, z + 1); } }
    K.takista(-2.6, v - 2, 46, 0, d + 4, 98); K.takista(8, v - 2, 46, 10.6, d + 4, 98); K.takista(-.1, v - 2, 98, 8.1, d + 2, 99);
    for (const [x, z, c] of [[1.3, 82, 0], [1.3, 87.5, 2], [6.7, 76, 1], [6.7, 82, 4], [6.7, 88, 6]]) auto(K, A, x, d, z, VARV[c]);
    // the queue on the quay, east of the road
    for (let i = 0; i < 5; i++) auto(K, A, -3, maa(-3, i * 5.4), i * 5.4, VARV[(i * 3 + 1) % 8]);
    // the sausage kiosk, east of the road
    { const x = -9, z = 8, y = maa(x, z); B(x - 1.3, y - .5, z - 1.5, x + 1.3, y + 2.6, z + 1.5, PUNANE); B(x - 1.55, y + 2.6, z - 1.75, x + 1.55, y + 2.8, z + 1.75, VALGE); B(x + 1.3, y + 1.1, z - .9, x + 1.34, y + 2.1, z + .9, TUME); B(x + 1.3, y + 1, z - 1.05, x + 1.7, y + 1.1, z + 1.05, 0x9a6a3a); silt('VORST', 2.6, .8, x + 1.36, y + 3.2, z, H2, { bg: '#d9a62c', fg: '#7a1a14' }); silt('VORST 3 €\nSINEP TASUTA', 1.3, .9, x, y + 1.5, z - 1.52, PI, { bg: '#eef0f2', fg: '#c23a30' });
      for (let i = 0; i < 4; i++) { const m = toru(x + 1.52, y + 1.1, z - .7 + i * .22, .05, .05, .3, 0xa8482c, 6); m.rotation.z = H2; m.position.y = y + 1.16; } toru(x + 1.5, y + 1.1, z + .6, .07, .06, .2, KOLL); K.takista(x - 1.3, y - 1, z - 1.5, x + 1.7, y + 2.6, z + 1.5);
      const vm = K.inimene({ x: x + .9, z: z + 2.3, y: maa(x + .9, z + 2.3), a: H2, nimi: 'vorstimüüja Maie', jutt: ['sinep on tasuta, salvrätt ka', 'vorst on mandrilt, mina siit', 'see on varupraam. päris on ida pool', 'kes enne praami sööb, see merel kahetseb'], look: { top: 0xeef0f2, woman: true, hair: 0x8a5a30, age: 52 } });
      tegu('vorst', x + 2.4, z, 'Osta vorst, 3 €', () => { if (!G().maksa(3)) return G().say(vm, 'raha pole, nuusuta', 2.4); G().fx('gulp'); const n = ytle('vorst', ['krõbe ja rasvane', 'sinep läks ninna', 'kolmas vorst, praami ikka pole']); korra('vorst', 25, 'sõid sadamavorsti'); if (n == 3) G().hiljem(2.6, () => G().say(vm, 'sul on kojusõit pikk', 2.4)); });
      tegu('limps', x + 2.4, z + 1.3, 'Osta kali, 2 €', () => { if (!G().maksa(2)) return G().say(vm, 'vesi on meres', 2.4); G().fx('gulp'); ytle('kali', ['hapu ja külm', 'krooks', 'peaaegu õlu, ainult peaaegu']); }); }
    { for (const x of [-1.6, 9.4]) { const y = maa(x, 34); B(x - .1, y - .5, 33.9, x + .1, y + 4.6, 34.1, HALL); K.takista(x - .12, y - 1, 33.88, x + .12, y + 4.6, 34.12); } const y = maa(4, 34); B(-1.6, y + 4.5, 33.95, 9.4, y + 5.5, 34.05, SININE); silt('HELTERMAA SADAM', 9, .85, 3.9, y + 5, 33.9, PI, { bg: '#1f3f7a' }); silt('MANDRILE\nJÄRJEKORD SIIA', 3, 1.1, -6, maa(-6, -6) + 2, -6, PI, { bg: '#eef0f2', fg: '#1f3f7a' }); B(-6.06, maa(-6, -6) - .3, -5.98, -5.94, maa(-6, -6) + 1.5, -5.86, HALL); }
    for (const [x, z] of [[-1.5, 36], [9.2, 36], [-10, 24], [-10, 34]]) { const y = maa(x, z); toru(x, y - .2, z, .3, .24, .7, 0x1b1c1e, 8); toru(x, y + .5, z, .34, .34, .14, 0x1b1c1e, 8); K.ring(x, z, .35, y - 1, y + .8); }
    const tiit = K.inimene({ x: -2.6, z: 30, y: maa(-2.6, 30), a: H2, nimi: 'sadamamees Raivo', jutt: ['rida üks, ära trügi', 'peale v maha, mitte pooleks', 'Rohuküla pool on juba õlu soe', 'mina pole praam, ära minust mööda sõida'], look: { top: 0xf2a21a, pants: 0x26282f, age: 47, stache: 1 } });
    K.inimene({ x: -6.2, z: 19, y: maa(-6.2, 19), a: H2, pose: 'joob', nimi: 'ootaja Vello', jutt: ['ootan teisipäevast', 'hiidlane ei kiirusta, praam ka mitte', 'mandrile v. ainult apteeki', 'auto aku sai tühjaks, mina veel mitte'], look: { top: 0x3f5a46, hat: 1, beard: 1, age: 64 } });
    tegu('aken', -1.3, 5.4, 'Koputa autoaknale', () => { G().fx('clank'); ytle('aken', ['mees magab, müts silmil', 'naine lahendab ristsõna: hüljes, kuus tähte', 'koer haugub tagaistmel', '"kas praam juba läks?"']); }, { r: 2 });
    tegu('loe', -1, -4, 'Loe järjekord üle', () => { ytle('loe', ['viis autot ja üks kajakas', 'meie opelit pole, meie oleme siin', 'kõik ees, keegi ei liigu']); korra('loe', 20, 'lugesid järjekorra üle'); }, { r: 2 });
    tegu('praam', -1.6, 37, 'Küsi, millal praam läheb', () => ytle('millal', ['see siin on varus. päris sõidab ida poolt', 'kapten sööb suppi', 'kell üksteist. mis päeval, ei öelnud'], tiit), { r: 2.2 });
    K.tegu({ id: 'tuut', x: 4, z: 52, y: d, r: 2.4, label: 'Hüüa AHOI', fn: () => { G().fx('horn'); ytle('ahoi', ['AHOI', 'praam tuututas vastu', 'kajakas vastas ebaviisakalt']); korra('ahoi', 40, 'astusid praamile'); } });
    K.tegu({ id: 'vesi', x: 1, z: 96.5, y: d, r: 1.6, label: 'Vaata merd', fn: () => ytle('meri', ['mandrit paistab, kahjuks', 'hüljes vaatas vastu', 'külm, märg, sinine']) });
    B(-.1, d, 62.4, -.04, d + 2.3, 63.8, TUME); silt('SALONG', 1.4, .4, .03, d + 2.6, 63.1, H2, { bg: '#1f3f7a' }); K.uks(.06, 63.1, H2, { to: 'salong', label: 'Mine salongi', y: d, w: 1.3 });
  }
  function salong(K) {
    const A = abi(K), { B, toru, silt, ytle, korra } = A, G = () => K.G, v = -K.raam.y, y = v + DY + 3.6, x0 = -1.8, x1 = 9.8, z0 = 58.2, z1 = 72;
    B(x0, y - .15, z0, x1, y, z1, 0x2f5a7a); K.pind(x0, z0, x1, z1, y); B(x0, y + 2.9, z0, x1, y + 3, z1, 0xe8e6de);
    const S = K.mat(0xdfe6e4); for (const [a, b, c, e] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, e, { h: 2.9, y, m: S, aken: [2.2, 5.6, 9].map(at => [at, 2, .9, 2]) });
    B(x0 + .07, y, 62.4, x0 + .11, y + 2.2, 63.8, TUME); K.uks(x0 + .12, 63.1, H2, { to: null, label: 'Mine autotekile', y, w: 1.3 });
    // seats in rows, the buffet at the far end
    for (const z of [61, 66, 68.4]) for (const x of [3, 6.8]) { B(x - 1.3, y + .4, z - .28, x + 1.3, y + .48, z + .28, 0x2c5aa8); B(x - 1.3, y + .48, z - .32, x + 1.3, y + 1.15, z - .24, 0x2c5aa8); for (const s of [-1.1, 1.1]) B(x + s - .05, y, z - .2, x + s + .05, y + .4, z + .2, HALL); K.takista(x - 1.3, y, z - .32, x + 1.3, y + .9, z + .28); for (const s of [-.65, .65]) K.iste(x + s, z, 0, { h: .48, y }); }
    B(3, y, 70.4, 8.6, y + 1, 71, 0x9a6a3a); B(2.9, y + 1, 70.3, 8.7, y + 1.08, 71.05, VALGE); K.takista(3, y, 70.4, 8.6, y + 1.1, 72);
    for (let i = 0; i < 5; i++) toru(3.6 + i * .35, y + 1.08, 70.6, .05, .07, .12, 0xf8f6f0, 7); toru(7.8, y + 1.08, 70.7, .2, .2, .35, 0xb0b4b8, 10);
    silt('PUHVET\nSUPP SAI OTSA', 2.6, 1, 5.8, y + 2.2, z1 - .1, PI, { bg: '#c23a30' }); silt('PÄÄSTEVESTID\nISTME ALL', 2, .7, x1 - .1, y + 2.3, 65, -H2, { bg: '#eef0f2', fg: '#c23a30' });
    const pv = K.inimene({ x: 5.8, z: 71.5, y, a: PI, nimi: 'puhvetipidaja Ene', jutt: ['kohv on, supp oli', 'merehaigetele kott tasuta', 'kõiguta ise, me veel seisame'], look: { top: 0x1f3f7a, woman: true, age: 44 } });
    K.inimene({ x: 7.45, z: 66, y, a: 0, pose: 'istub', nimi: 'taat Endel', jutt: ['istun ette ära, et mitte hiljaks jääda', 'eile istusin ka', 'mandril on liiga palju puid'], look: { top: 0x6a5a4a, hat: 1, hair: 0xd0d0d0, age: 76 } });
    K.tegu({ id: 'kohv', x: 4.6, z: 69.6, y, r: 1.4, label: 'Osta kohv, 2 €', fn: () => { if (!G().maksa(2)) return G().say(pv, 'aurust saad ka sooja', 2.4); G().fx('gulp'); ytle('kohv', ['kange nagu meretuul', 'maitseb nagu autotekk', 'silmad lahti, meri ikka sama']); korra('kohv', 20, 'jõid praamikohvi'); } });
    K.tegu({ id: 'vest', x: 8.8, z: 64, y, r: 1.4, label: 'Proovi päästevesti', fn: () => { G().cheer(G().P); ytle('vest', ['näen välja nagu porgand', 'Torjale läheks kaks', 'vile on küljes, VIIIU']); korra('vest', 30, 'proovisid päästevesti'); } });
    K.valgus(4, y + 2.6, 65, 0xfff0d0, 9, 14);
  }
  Koht({
    id: 'heltermaa_sadam', nimi: 'Heltermaa sadam', x: SIIN[0], z: SIIN[1], a: SIIN[2], r: 110, kaugus: 450, etak: [], jata: true, takso: [-96979, 62368, PI], tapp: [],
    valis, kauge(K) { World.ground(SIIN[0], SIIN[1]); praam(abi(K), -K.raam.y, true); }, sees: { salong: { h: 3, valis: true, auk: false, tee: salong } }
  });
}
