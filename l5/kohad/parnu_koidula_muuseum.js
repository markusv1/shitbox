// Koidula muuseum: the yellow wooden schoolhouse of Ülejõe, where the poet lived; a schoolroom and a quiet living room with poems. Frame: middle of the house, +z south to Jannseni street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, H = 3.9, KO = 0xe2bc5a, VA = 0xf2eee0, KA = 0x8a4634, RU = 0x3e5a3a, PU = 0x6a4428, KL = 0x2c3e4e;
  const silt = (K, s, w, h, x, y, z, a = 0, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  // gabled roof over a box, the ridge along x
  const katus = (K, x0, z0, x1, z1, y, h) => {
    const o = .4, m = (z0 + z1) / 2, p = [], tri = (a, b, c) => p.push(...a, ...b, ...c), nel = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
    const A = [x0 - o, y, z1 + o], B = [x1 + o, y, z1 + o], C = [x1 + o, y, z0 - o], D = [x0 - o, y, z0 - o], E = [x0 - o, y + h, m], F = [x1 + o, y + h, m];
    const geo = q => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.computeVertexNormals(); return g; };
    nel(A, B, F, E); nel(C, D, E, F); K.mesh(geo(p.splice(0)), K.mat(KA), 0, 0, 0);
    tri([x1, y, z1], [x1, y, z0], [x1, y + h - .2, m]); tri([x0, y, z0], [x0, y, z1], [x0, y + h - .2, m]); K.mesh(geo(p), K.mat(KO, { side: T.DoubleSide }), 0, 0, 0);
  };
  const aken = (K, x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), k = (u, d, w, h, y0, col) => K.kastR(x + u * c + d * s, z - u * s + d * c, a, w / 2, .03, y0, y0 + h, K.mat(col, col == KL ? { emissive: 0x18222c } : undefined), false); k(0, .02, 1.3, 1.75, y - .12, VA); k(0, .06, 1.04, 1.5, y, KL); k(0, .09, .07, 1.5, y, VA); k(0, .09, 1.04, .07, y + .95, VA); k(0, .1, 1.5, .14, y + 1.66, VA); };
  const kere = (K, lahe) => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    B(-3.5, -.4, -1.4, 13.1, H, 7.4, KO, lahe); B(-9.3, -.4, -4.9, -3.5, H, 7.4, KO, lahe);
    katus(K, -3.5, -1.4, 13.1, 7.4, H, 3.1); katus(K, -9.3, -4.9, -3.5, 7.4, H, 3.1);
    if (!lahe) return;
    B(-9.36, -.4, -1.45, 13.16, .45, 7.46, 0x6e6a62);
    for (const x of [-9.3, -3.5, 13.1]) B(x - .1, .45, 7.34, x + .1, H, 7.48, VA);
    for (const x of [-8, -5, -1.7, 1.1, 3.9, 10.4]) aken(K, x, 1.2, 7.4, 0);
    for (const x of [-1, 3, 7, 11]) aken(K, x, 1.2, -1.4, PI);
    for (const z of [.6, 4.6]) { aken(K, 13.1, 1.2, z, H2); aken(K, -9.3, 1.2, z, -H2); }
    for (const x of [-6, 3, 9]) { B(x - .28, H + 1.8, 2.7, x + .28, H + 4, 3.3, 0x9a5a44); }
  };

  Koht({
    id: 'parnu_koidula_muuseum', nimi: 'Koidula muuseum', x: -13638, z: 115631, a: .1745, r: 30, kaugus: 300, etak: [87255], takso: [-13632, 115647, -1.4],
    valis(K) {
      const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      kere(K, 1);
      B(6.75, 0, 7.4, 8.45, 2.6, 7.46, VA); B(6.9, 0, 7.42, 8.3, 2.45, 7.5, RU); B(7.57, 0, 7.5, 7.63, 2.45, 7.52, VA);
      B(6.3, 2.75, 7.4, 8.9, 2.87, 8.4, KA); B(6.6, 0, 7.45, 8.6, .12, 8.3, 0x8a8880);
      silt(K, 'KOIDULA MUUSEUM', 3.6, .5, 7.6, 3.3, 7.52, 0, { bg: '#f2eee0', fg: '#3a2a18' });
      K.uks(7.6, 7.65, 0, { to: 'klass', label: 'Mine muuseumi', w: 1.5 });
      for (const [x0, x1] of [[-9.2, 5.8], [9.4, 13]]) { B(x0, 0, 8, x1, .14, 8.8, 0x4a3524); for (let x = x0 + .25, i = 0; x < x1; x += .45, i++) B(x - .1, .14, 8.3 + (i % 2) * .2, x + .1, .34 + (i % 3) * .06, 8.5 + (i % 2) * .2, [0xd8c8e8, 0xf4f0f0, 0x8a6ab0, 0xf0d050][i % 4]); }
      for (const x of [-11, 15]) { K.mesh(new T.CylinderGeometry(.16, .22, 2.6, 6), K.mat(0x5a4632), x, 1.3, 6); K.mesh(new T.IcosahedronGeometry(1.8, 1), K.mat(0x4a7040), x, 3.7, 6); K.ring(x, 6, .3, 0, 3); }
      K.asi('pink', 11.2, 9.4, 0); K.iste(11.2, 9.43, 0, { h: .47 });
      K.inimene({ x: 4.6, z: 9.6, a: .2, nimi: 'giid Maret', pose: 'seisab', jutt: ['tere tulemast. tasa astuge', 'siin majas oli kool ja kodu', 'isa tegi ajalehte, tütar luulet', 'aias lõhnavad suvel sirelid'], look: { top: 0x5a4a6a, hair: 0x9a8a7a, age: 57, female: 1 } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      klass: { h: 3.3, valgus: { taevas: 0xfff2d8, maa: 0x6a5438 }, tee(K) {
        const G = () => K.G, o = K.o, B = tuba(K, -1, 12.8, 0xe4d8b8), ytle = (w, s, t = 3) => G().say(w, s, t);
        K.uks(7.6, 7.1, PI, { to: null, label: 'Mine õue', w: 1.5 }); B(6.9, 0, 7.1, 8.3, 2.45, 7.12, RU);
        K.uks(-1, 3, H2, { to: 'tuba', label: 'Mine elutuppa', w: 1.4 }); B(-.92, 0, 2.3, -.9, 2.3, 3.7, PU);
        for (const x of [3, 5.4]) for (const z of [1.1, 4.9]) K.asi('koolipink', x, z, H2);
        K.iste(2.45, 4.9, H2, { h: .46 });
        K.asi('tahvel', 12.6, 2.6, -H2); K.asi('ahi', .1, -.3, 0);
        silt(K, 'A B D E G H I J K L M', 3, .45, 12.66, 2.55, 2.6, -H2, { bg: '#1c3a2a', fg: '#f0f0e0' });
        B(2.4, 1.5, -.9, 5.6, 2.6, -.86, PU); silt(K, 'PERNO POSTIMEES\nigal nädalal uued uudised', 3, .9, 4, 2.05, -.84, 0, { bg: '#efe4c4', fg: '#2a1c0c' });
        const opetaja = K.inimene({ x: 11, z: 4.6, a: -H2, nimi: 'koolipreili Liine', pose: 'seisab', jutt: ['istu sirgelt', 'täht täheks, sõna sõnaks', 'tahvlile joonistamine on lubatud', 'siin majas õpiti lugema'], look: { top: 0x2a2430, hair: 0x5a3a22, age: 29, female: 1 } });
        K.tegu({ id: 'tahvel', x: 11.3, z: 2.6, r: 1.3, label: 'Kirjuta tahvlile', fn: () => { const n = o.kriit = (o.kriit || 0) + 1; G().fx?.('clank'); ytle(G().P, ['kirjutasin: ema', 'kirjutasin: isamaa', 'kirjutasin: Opel. kustutasin ära'][(n - 1) % 3]); G().hiljem?.(1.6, () => ytle(opetaja, 'ilus käekiri. peaaegu', 2.4)); if (n == 1) G().add(30, 'kirjutasid tahvlile'); } });
        K.tegu({ id: 'leht', x: 4, z: .2, r: 1.3, label: 'Loe ajalehte', fn: () => { const n = o.leht = (o.leht || 0) + 1; ytle(G().P, ['vilja hind tõusis', 'laulupidu tuleb, kõik tulge', 'keegi otsib kadunud lehma'][(n - 1) % 3]); } });
        K.valgus(3, 2.9, 3, 0xffe8c0, 8, 11); K.valgus(10, 2.9, 3, 0xffe8c0, 7, 10);
      } },
      tuba: { h: 3.3, valgus: { taevas: 0xffecd0, maa: 0x5a4030 }, tee(K) {
        const G = () => K.G, o = K.o, B = tuba(K, -9, -1, 0x9ab096), ytle = (w, s, t = 3.2) => G().say(w, s, t);
        K.uks(-1, 3, -H2, { to: 'klass', label: 'Mine klassituppa', w: 1.4 }); B(-1.1, 0, 2.3, -1.08, 2.3, 3.7, PU);
        B(-6.6, .01, 1.2, -3.4, .03, 4.8, 0x7a3a3a);
        K.asi('kirjutuslaud', -5, -.4, 0); K.asi('tool', -5, .5, PI); K.asi('raamaturiiul', -8.6, 1, H2); K.asi('kummut', -8.6, 5, H2); K.asi('ahi', -2, -.3, 0); K.asi('lill', -8.4, 6.4, 0); K.asi('lill', -1.6, 6.4, 0);
        K.asi('tugitool', -3, 5.6, PI, { col: 0x5a3a5a }); K.iste(-6.6, 5.9, PI, { h: .46 }); K.asi('tool', -6.6, 5.9, PI);
        B(-6.2, 1.25, -.92, -3.8, 2.65, -.86, 0xc8a040); silt(K, 'Mu isamaa on minu arm,\nkel südant annud ma', 2.2, 1.2, -5, 1.95, -.84, 0, { bg: '#f4ecd4', fg: '#3a2a18' });
        // quill and candle on the desk
        B(-4.55, .76, -.5, -4.45, .96, -.4, VA); B(-4.53, .96, -.48, -4.47, 1.04, -.42, K.mat(0xffc860, { emissive: 0xd89030 })); B(-5.5, .76, -.45, -5.15, .775, -.15, 0xfaf4e0);
        K.inimene({ x: -7.6, z: 3, a: H2, nimi: 'külastaja Endel', pose: 'seisab', jutt: ['ema luges neid mulle', 'koolis oli peas. nüüd ka pool', 'siin tahaks vaikselt olla'], look: { top: 0x55606a, hair: 0xd8d8d8, age: 74 } });
        const LUULE = [['mu isamaa on minu arm', 'kel südant annud ma'], ['meil aiaäärne tänavas', 'see armas külatee'], ['sind surmani küll tahan', 'ma kalliks pidada'], ['väike maja, kollane sein', 'aknas kodu valgus']];
        K.tegu({ id: 'luule', x: -3.6, z: 2, r: 1.5, label: 'Loe luuletust', fn: () => { const n = o.luule = (o.luule || 0) + 1, [a, b] = LUULE[(n - 1) % LUULE.length]; ytle(G().P, a, 2.6); G().hiljem?.(2.7, () => ytle(G().P, b)); if (n == 1) G().add(80, 'lugesid isamaaluulet'); } });
        K.tegu({ id: 'sulg', x: -5, z: 1.3, r: 1, label: 'Kirjuta rida', fn: () => { ytle(G().P, K.pick(['Eestimaa, sa oled ilus', 'koju on alati hea tulla', 'sõbrad, hoiame kokku'])); if (!o.rida) { o.rida = 1; G().add(50, 'kirjutasid sulega rea'); } } });
        K.valgus(-5, 2.9, 2, 0xffdca8, 8, 11); K.valgus(-3, 2.9, 5, 0xffe2b0, 5, 9);
      } }
    }, tapp: []
  });
  // a room from x0 to x1 behind the front wall: floor boards, walls, ceiling, windows to the street
  function tuba(K, x0, x1, c) {
    const B = (a, y0, b, d, y1, e, col, s = false) => K.box(a, y0, b, d, y1, e, typeof col == 'number' ? K.mat(col) : col, s);
    K.pind(x0, -1, x1, 7.2, 0);
    for (let z = -1; z < 7; z += .82) B(x0, -.1, z, x1, 0, Math.min(z + .82, 7.2), Math.round(z / .82) % 2 ? 0x8a6038 : 0x7d5632);
    const m = K.mat(c, { emissive: 0x14120c });
    for (const [a, b, d, e] of [[x0, -1, x1, -1], [x0, 7.2, x1, 7.2], [x0, -1, x0, 7.2], [x1, -1, x1, 7.2]]) K.sein(a, b, d, e, { m, h: 3.3 });
    B(x0, 3.3, -1, x1, 3.4, 7.2, 0xf1ead8);
    for (let x = x0 + 2; x < x1 - 1.4; x += 3) if (x < 5.6 || x > 9.6) { B(x - .6, 1, 7.07, x + .6, 2.5, 7.1, K.mat(0xbfe0ee, { emissive: 0x5a7684 })); B(x - .03, 1, 7.04, x + .03, 2.5, 7.07, VA); for (const q of [-.75, .75]) B(x + q - .18, .9, 6.98, x + q + .18, 2.65, 7.06, VA); }
    return B;
  }
}
