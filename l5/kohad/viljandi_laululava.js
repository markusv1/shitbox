// Viljandi laululava in the park valley: the wide timber-lined stage shell of 2013 under a dark metal roof, benches up the slope, a mead stall. Frame: the middle of the stage, +z out to the audience (south-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0xc08a52, HELE = 0xd8a868, TUME = 0x34363a, BET = 0x9a968c, P = 1.2;
  const kest = (K, V) => {
    const { tahud, c } = V;
    for (const s of [-1, 1]) {
      tahud([[[s * 10, P, -5], [s * 13, P, 4.5], [s * 13, 9.4, 4.5], [s * 10, 7, -5]]], HELE, [s * 30, 5, 0]);
      tahud([[[s * 10.4, -3, -5.4], [s * 13.5, -3, 4.5], [s * 13.5, 10, 4.5], [s * 10.4, 7.6, -5.4]]], TUME, [0, 4, 0]);
      tahud([[[s * 13, -3, 4.5], [s * 13.5, -3, 4.5], [s * 13.5, 10, 4.5], [s * 13, 9.4, 4.5]]], TUME, [0, 0, 0]);
    }
    tahud([[[-10, P, -5], [10, P, -5], [10, 7, -5], [-10, 7, -5]]], PUIT, [0, 3, -30]);
    tahud([[[-10.4, -3, -5.4], [10.4, -3, -5.4], [10.4, 7.6, -5.4], [-10.4, 7.6, -5.4]]], TUME, [0, 3, 0]);
    tahud([[[-10, 7, -5], [10, 7, -5], [13, 9.4, 4.5], [-13, 9.4, 4.5]]], HELE, [0, 40, 0]);
    tahud([[[-10.4, 7.6, -5.4], [10.4, 7.6, -5.4], [13.5, 10, 4.5], [-13.5, 10, 4.5]]], TUME, [0, -40, 0]);
    tahud([[[-13.5, 9.4, 4.5], [13.5, 9.4, 4.5], [13.5, 10, 4.5], [-13.5, 10, 4.5]]], TUME, [0, 0, 0]);
  };
  Koht({
    id: 'viljandi_laululava', nimi: 'Viljandi laululava', x: 51260.3, z: 117870.5, a: .76, r: 62, kaugus: 450, etak: [6744253], takso: [51303, 117920, 2.39],
    kauge(K) { const V = Vil2(K); kest(K, V); },
    valis(K) {
      const V = Vil2(K), { B, G, maa } = V, o = K.o;
      kest(K, V);
      for (let i = -9; i <= 9; i += 3) B(i - .06, P, -4.98, i + .06, 6.9, -4.9, 0x8a5a30);
      for (const z of [-2, 1.5, 4.4]) { const w = 10 + (z + 5) * 3 / 9.5, y = 7 + (z + 5) * 2.4 / 9.5; B(-w, y - .55, z - .12, w, y - .15, z + .12, PUIT); }
      B(-10, -3, -5, 10, P - .02, 5, BET, true); B(-10, P - .02, -5, 10, P, 5, 0xa8763e); K.pind(-10, -5, 10, 5, P);
      for (const s of [-1, 1]) B(s * 10 - .15, P, -5, s * 10 + .15, P + 4, 4.5, HELE, false), K.takista(s * 10.1 - .2, P, -5, s * 10.1 + .2, P + 4, 1), K.takista(s * 11 - .3, P, 1, s * 11 + .3, P + 4, 4.6);
      const y0 = maa(0, 8), N = 7;
      K.pind(-4, 5, 4, 8, (x, z) => z === undefined ? P : P + (y0 - P) * Math.min(1, Math.max(0, (z - 5) / 3)));
      for (let i = 0; i < N; i++) B(-4, -2.5, 5 + i * 3 / N, 4, P - (i + .6) * (P - y0) / N, 5 + (i + 1) * 3 / N, i % 2 ? BET : 0xaaa69c);
      V.silt('VILJANDI LAULULAVA', 7, .8, 0, 8.55, 4.75, 0, { bg: '#34363a', fg: '#f2eadc' });
      for (let r = 0; r < 5; r++) for (const x of [-7.6, -3.4, 3.4, 7.6]) { const z = 15 + r * 4.6 + Math.abs(x) * -.15; V.pink(x, z, PI, 0xb08050, maa(x, z)); }
      const laul = (n) => { for (let i = 0; i < n; i++) G().hiljem(i * .7, () => G().fx('clank')); };
      K.asi('lava', -6.5, -1, 0, { y: P, w: 4, d: 2 });
      B(-.35, P, 3.2, .35, P + .25, 3.9, 0x6a4426);
      V.tegu('laula', 0, 1.5, 'Laula lavalt', () => { const n = o.laul = (o.laul || 0) + 1; laul(4); G().cheer?.(); V.ytle(null, 'KODUMAINE ÕLU, MU ARMAS', 'mu isamaa on minu arm. ja Opel', 'ja siis ununesid sõnad', 'kaja laulis paremini'); if (n == 1) G().add(80, 'laulsid laululava ees soolot'); }, { y: P, r: 2 });
      V.tegu('juhata', 0, 4.2, 'Juhata koori', () => { laul(6); V.ytle(null, 'PIANO. PIANO ütlesin', 'aldid magavad', 'koori pole, aga käed käivad', 'bassid läksid sööma'); if (!o.juhata) { o.juhata = 1; G().add(50, 'juhatasid olematut koori'); } }, { y: P });
      V.tegu('kaja', 6, -3, 'Hüüa puitseina', () => { laul(2); G().toast(K.pick(['ÕLUT ... õlut ... lut', 'KUS AUTO ON ... on ... on', 'TERE ... ise tere'])); }, { y: P });
      const dir = K.inimene({ x: 4.5, y: P, z: 2, a: 0, nimi: 'dirigent Maie', pose: 'seisab', look: { age: 63, woman: true, hair: 0xd8d4cc, top: 0x2a2a34, skirt: 1, glasses: 1 }, jutt: ['kakskümmend tuhat häält ja sina kähised', 'hinga kõhuga, seda sul on', 'folgi ajal on siin jalgagi panna kuskile pole', 'proov algab, kui tenor kaineks saab'] });
      const sx = -15, sz = 16, sy = maa(sx, sz);
      B(sx - 1.4, sy - .8, sz - .5, sx + 1.4, sy + 1.05, sz + .2, 0x8a5a30, true); for (const x of [-1.35, 1.35]) B(sx + x - .05, sy, sz - 1.4, sx + x + .05, sy + 2.5, sz - 1.3, 0x6a4426);
      B(sx - 1.6, sy + 2.5, sz - 1.6, sx + 1.6, sy + 2.65, sz + .4, 0xc8442c); V.silt('MÕDU 3 €', 1.8, .45, sx, sy + 2.25, sz + .42, 0, { bg: '#f2eadc', fg: '#6a2a1c' });
      const myyja = K.inimene({ x: sx, y: sy, z: sz - 1.1, a: 0, nimi: 'mõdumees Ants', pose: 'tootab', look: { age: 47, hair: 0x8a5a2a, top: 0xe8e0cc }, jutt: ['mesi on oma, pea valutab ka oma', 'folk on alles juulis, janu on täna', 'kruus tagasi, mitte kotti'] });
      V.tegu('modu', sx, sz + 1, 'Võta mõdu 3 €', () => { const g = G(); if (!g.maksa(3)) return g.say(myyja, 'mõdu maksab raha'); g.fx('gulp'); if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.S.joodud = (g.S.joodud || 0) + 1; } V.ytle(null, 'magus ja salakaval', 'mesilased teadsid, mida teevad', 'jalad lähevad folki'); }, { y: sy, r: 1.5 });
    }
  });
}
