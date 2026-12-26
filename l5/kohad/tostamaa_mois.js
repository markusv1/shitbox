// Tõstamaa mõis: a long two-storey manor with six Ionic columns and arched niches, a school since 1921; one hall with a painted ceiling. Frame: the front, +z towards the yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe6cf94, VA = 0xf4f0e2, KL = 0x34465a, KAT = 0x6a5a52;
  let LAGI;
  const lagi = K => LAGI ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    F('#cfe0e4', 0, 0, 512, 512); g.lineWidth = 10; g.strokeStyle = '#b8894a'; g.strokeRect(14, 14, 484, 484); g.strokeRect(62, 62, 388, 388);
    for (let i = 0; i < 24; i++) for (const [x, y] of [[38 + i * 19, 38], [38 + i * 19, 474], [38, 38 + i * 19], [474, 38 + i * 19]]) { O('#5a7a44', x, y, 10); O(i % 3 ? '#c8605a' : '#e0b84a', x + 3, y - 2, 4); }
    for (const [x, y] of [[180, 160], [330, 190], [200, 340], [340, 330]]) for (let i = 0; i < 6; i++) O('rgba(255,255,255,.7)', x + i * 14, y + Math.sin(i * 2) * 9, 24 - Math.abs(i - 2.5) * 3);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 7; O(i % 2 ? '#d8a848' : '#a05048', 256 + Math.cos(i * PI / 8) * 52, 256 + Math.sin(i * PI / 8) * 52, 13); } O('#e8cf8a', 256, 256, 34);
    for (const [x, y] of [[92, 92], [420, 92], [92, 420], [420, 420]]) { O('#a05048', x, y, 26); O('#e8cf8a', x, y, 14); }
  });
  Koht({
    id: 'tostamaa_mois', nimi: 'Tõstamaa mõisakool', x: -42221.5, z: 121048.8, a: 2.827, r: 45, kaugus: 500, etak: [414461], takso: [-42255, 121017, 2.66],
    valis(K) {
      const P = LAAS_K.pliiats(K);
      P.kast(0x9a948a, -22.6, -.8, -11.6, 22.8, .9, 10.8); P.kast(SEIN, -22.5, .9, -11.5, 22.7, 10, 10.7); K.takista(-22.6, -2, -11.6, 22.8, 10, 10.8);
      P.kast(SEIN, -25, -.8, -3.9, -22.5, 9, 4); K.takista(-25, -2, -3.9, -22.5, 9, 4);
      for (const y of [5.1, 10]) P.kast(VA, -22.9, y, -11.9, 23.1, y + .35, 11.1); P.kast(KAT, -22.4, 10.35, -11.4, 22.6, 11, 10.6);
      const aken = (x, y, z, a, h) => { LAAS_K.kaar(P, VA, x, y - .15, z, a, 1.55, h + .35, .03, .01); LAAS_K.kaar(P, KL, x, y, z, a, 1.2, h, .06, .01); const c = Math.cos(a), s = Math.sin(a); P.kast(VA, x - .04 * Math.abs(c) + .08 * s, y, z - .04 * Math.abs(s) + .08 * c, x + .04 * Math.abs(c) + .08 * s, y + h, z + .04 * Math.abs(s) + .08 * c); };
      for (const x of [-19.5, -15.9, -12.3, -8.7, 9.9, 13.5, 17.1, 20.4]) { aken(x, 1.9, 10.7, 0, 2.4); aken(x, 6.2, 10.7, 0, 2.7); }
      for (let i = 0; i < 12; i++) for (const y of [1.9, 6.2]) aken(-19.5 + i * 3.6, y, -11.5, PI, 2.4);
      for (const z of [-7.5, -2.5, 3, 7.5]) for (const y of [1.9, 6.2]) aken(22.7, y, z, H2, 2.4);
      // the middle part: six columns and the arched niches
      P.kast(SEIN, -5, .9, 10.7, 6.2, 10, 12); K.takista(-5, -2, 10.7, 6.2, 10, 12); P.kast(VA, -5.3, 10, 10.7, 6.5, 10.7, 13.9); P.kast(SEIN, -4.6, 10.7, 10.7, 5.8, 12, 12.6); P.kast(VA, -4.9, 12, 10.7, 6.1, 12.3, 12.9);
      for (let i = 0; i < 5; i++) { const x = -3.6 + i * 2.1; LAAS_K.kaar(P, VA, x, 5.7, 12, 0, 1.5, 3.7, .03); LAAS_K.kaar(P, KL, x, 5.9, 12, 0, 1.1, 3.2, .06); if (i != 2) aken(x, 1.7, 12, 0, 2.6); }
      for (let i = 0; i < 6; i++) { const x = -4.65 + i * 2.1; P.toru(VA, x, 5.45, 13.25, .32, .27, 4.2, 10); P.kast(VA, x - .42, 9.65, 12.85, x + .42, 10, 13.65); for (const d of [-.34, .34]) P.toru(VA, x + d, 9.45, 13.25, .17, .17, .25, 8); P.kast(SEIN, x - .42, .9, 12.85, x + .42, 5.45, 13.65); K.takista(x - .42, -2, 12.85, x + .42, 6, 13.65); }
      P.kast(VA, -5.2, 5.1, 12, 6.4, 5.45, 13.8);
      LAAS_K.kaar(P, VA, .6, 0, 12, 0, 2.4, 4.2, .05); LAAS_K.kaar(P, 0x5a3a24, .6, 0, 12, 0, 1.9, 3.8, .09); P.kast(0x3a2416, .56, 0, 12.09, .64, 2.8, 12.12);
      P.nel(0xa89c88, [-.8, .06, 22], [2, .06, 22], [2, .06, 12], [-.8, .06, 12], [0, 1, 0]); P.lopp();
      K.uks(.6, 12.15, 0, { to: 'saal', label: 'Astu mõisa', w: 2 });
      const G = () => K.G, o = K.o;
      K.inimene({ x: 5, z: 17, a: .4, nimi: 'majahoidja Vello', pose: 'seisab', jutt: ['see on kool. käitu', 'mõis jah, aga kellasid lööb koolikell', 'lagesid tullakse vaatama kaugelt', 'jalad puhtaks, parkett on vanem kui sina', 'tunnid on läbi, vaata julgelt'], look: { top: 0x3f4a3c, hair: 0x8a8478, age: 57 } });
      K.asi('pink', -9, 13.5, 0, {}); K.iste(-9, 13.5, 0, { h: .45 });
      K.tegu({ id: 'sambad', x: 3, z: 17.5, r: 2, label: 'Loe sambaid', fn: () => { const g = G(); g.say(g.P, K.pick(['kuus. täpselt', 'kuus. kaine peaga', 'kuus. eile oleks olnud kaksteist']), 2.6); if (!o.sambad) { o.sambad = 1; g.add(30, 'lugesid sambad üle'); } } });
    },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = LAAS_K.pliiats(K), A = lagi(K), G = () => K.G, o = K.o, W = 6, D = 12, H = 4.6, sein = K.mat(0xd9c9a0, { emissive: 0x25221a });
        A.emissive = new T.Color(0xffffff); A.emissiveMap = A.map; A.emissiveIntensity = .18;
        // parquet, walls with a painted frieze, the painted ceiling
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = -W + i * 1.5, z = j * 1.5; P.nel((i + j) % 2 ? 0x9a7448 : 0x8a663c, [x, 0, z], [x + 1.5, 0, z], [x + 1.5, 0, z + 1.5], [x, 0, z + 1.5], [0, 1, 0]); }
        K.pind(-W, 0, W, D, 0);
        for (const [a, b, n] of [[[-W, 0], [W, 0], [0, 0, 1]], [[-W, D], [W, D], [0, 0, -1]], [[-W, 0], [-W, D], [1, 0, 0]], [[W, 0], [W, D], [-1, 0, 0]]]) { const q = (p, y, d = 0) => [p[0] + n[0] * d, y, p[1] + n[2] * d]; P.nel(sein, q(a, 0), q(b, 0), q(b, H), q(a, H), n); P.nel(0x8a4a3a, q(a, H - .5, .02), q(b, H - .5, .02), q(b, H - .2, .02), q(a, H - .2, .02), n); P.nel(0x7a5a3a, q(a, 0, .02), q(b, 0, .02), q(b, 1, .02), q(a, 1, .02), n); }
        K.takista(-W - .5, 0, -.5, W + .5, 5, 0); K.takista(-W - .5, 0, D, W + .5, 5, D + .5); K.takista(-W - .5, 0, 0, -W, 5, D); K.takista(W, 0, 0, W + .5, 5, D);
        P.nel(A, [-W, H, 0], [W, H, 0], [W, H, D], [-W, H, D], [0, -1, 0]);
        for (const s of [-1, 1]) for (const z of [3, 6.5, 10]) { const a = -s * H2; LAAS_K.kaar(P, VA, s * W, .9, z, a, 1.5, 3, .03, .5); LAAS_K.kaar(P, K.mat(0x9ac0d8, { emissive: 0x3a5468 }), s * W, 1.05, z, a, 1.2, 2.7, .05, .4); P.kast(VA, s * (W - .09) - .01, 1.05, z - .03, s * (W - .09) + .01, 3.7, z + .03); }
        LAAS_K.kaar(P, 0x5a3a24, 0, 0, 0, 0, 1.8, 3.2, .05); K.uks(0, .15, 0, { to: null, label: 'Mine välja', w: 1.8 });
        K.kobar('koolipink', [0, 1, 2].flatMap(i => [-3, 0, 3].map(x => [x, 4 + i * 1.8])), { vana: true });
        K.asi('tahvel', 0, D - .12, PI, {}); K.kobar('kirjutuslaud', [[3.4, D - 1.6, PI]]); K.asi('raamaturiiul', -4.6, D - .3, PI, {}); K.asi('raamaturiiul', -W + .25, 8.2, H2, {});
        P.toru(0xc9a03a, 0, H - 1.1, 6, .02, .02, 1.1, 4); P.toru(0xc9a03a, 0, H - 1.3, 6, .1, .5, .3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * .5, H - 1, 6 + Math.cos(a) * .5, .04, .02, .28, 5); }
        const bx = 2, bz = .6; P.toru(0x3c2a1c, bx, 0, bz, .05, .05, 1.4, 5); P.toru(0xc9a03a, bx, 1.4, bz, .2, .05, .3, 8); K.ring(bx, bz, .15, 0, 2);
        P.lopp(); K.valgus(0, 3.4, 4, 0xfff0d4, 8, 16); K.valgus(0, 3.4, 9.5, 0xfff0d4, 7, 14);
        const op = K.inimene({ x: -2.2, z: D - 1.2, a: PI, nimi: 'õpetaja Kadri', pose: 'seisab', jutt: ['lagi on käsitsi maalitud', 'lapsed on juba kodus, saad rahus vaadata', 'kool on siin majas 1921. aastast', 'kes hilineb, vastab tahvli ees', 'pingi alla nätsu ei pane'], look: { top: 0x6a3a44, hair: 0x6a4a2a, glasses: 1, age: 39, female: 1 } });
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        let q = null; tegu('lagi', 1.5, 6, 'Vaata lage', () => { q = LAAS_K.vaata(K, 1.5, 6, 0, { h: .45, yles: 1.1, kaua: 12 }); if (!q) return; G().say(G().P, 'keegi maalis seda pea kuklas', 2.8); if (!o.lagi) { o.lagi = 1; G().add(60, 'vaatasid maalitud lage'); } });
        K.tegu({ id: 'lagi_pysti', x: 1.5, z: 6, sc: 1, label: 'Tõuse püsti', on: () => !!q && K.G.P.sc === q, fn: () => q.lopp() });
        tegu('tahvel', 0, D - 1.1, 'Kirjuta tahvlile', () => { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, ['kirjutasin: «Kerb käis siin»', '2 + 2 = 5. peaaegu', 'joonistasin opeli'][(n - 1) % 3], 2.4); g.hiljem(1.8, () => g.say(op, K.pick(['kustuta ära', 'kolm miinusega', 'käekiri nagu kanal']), 2.4)); });
        tegu('kell', bx, bz + 1, 'Löö koolikella', () => { const g = G(); g.varu.helid?.mangi('kell', g.P.p.x, g.P.p.z, .8); g.toast('TILL-TILL!'); g.hiljem(1, () => g.say(op, 'vahetund ei alga sinu peale', 2.6)); if (!o.kell) { o.kell = 1; g.add(40, 'lõid koolikella'); } });
      } }
    }, tapp: []
  });
}
