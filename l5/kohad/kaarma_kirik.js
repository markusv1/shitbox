// Kaarma kirik: the generated big church keeps its walls; its door leads into a hall with pillars, the old stone font and carved figures. Frame: the west door, +z out of it.
{
  const PI = Math.PI, H2 = PI / 2, KIVI = 0xcfc8b6, PUU = 0x8a5a34, KU = 0xc9a03a;
  // a carved figure on its bracket; a: where it looks
  const kuju = (P, x, y, z, a, m, rüü) => { const s = Math.sin(a), c = Math.cos(a); P.toru(KIVI, x, y - .35, z, .1, .34, .35, 6); P.toru(m, x, y, z, .28, .15, 1.05, 8); P.toru(rüü, x, y + .7, z, .23, .17, .25, 8); P.toru(0xd8b890, x, y + 1.05, z, .09, .14, .14, 8); P.toru(0xd8b890, x, y + 1.19, z, .14, .08, .14, 8); P.toru(KU, x + s * .0, y + 1.34, z, .17, .17, .03, 10); P.kast(m, x + s * .18 - c * .2, y + .62, z + c * .18 + s * .2, x + s * .18 - c * .2 + .08, y + 1.45, z + c * .18 + s * .2 + .08); };
  Koht({
    id: 'kaarma_kirik', nimi: 'Kaarma kirik', x: -129297.1, z: 119421.6, a: 5.009, r: 45, kaugus: 600, etak: [181303], jata: true, takso: [-129318, 119416, 1.9], tapp: [],
    valis(K) {
      K.uks(0, .1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      K.box(2.6, -.5, 1.9, 2.7, 1.2, 2, K.mat(0x5a3c26)); const s = K.silt('KAARMA KIRIK\nvanad kujud sees', 1.5, .55, { bg: '#f1ebda', fg: '#2a2418' }); s.position.set(2.65, 1.35, 2.03); K.g.add(s);
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff4e4, maa: 0x80725e }, tee(K) {
        const L = 14, W = 7, G = () => K.G, o = K.o, say = (w, s = 2.6) => G().say(G().P, w, s);
        LAAS_M.saal(K, { L, W, h: 6.4, v: 3, uks: 'lann', lagi: 0xddd6c6 });
        const P = LAAS_K.pliiats(K);
        // the pillars between nave and aisles
        for (const x of [-5.4, -.4, 4.6]) for (const s of [-1, 1]) { const z = s * 4.95; P.kast(KIVI, x - .42, 0, z - .42, x + .42, .35, z + .42); P.toru(0xf0ece0, x, .35, z, .3, .3, 5.6, 8); P.toru(KIVI, x, 5.9, z, .32, .55, .45, 8); K.ring(x, z, .45, 0, 6); }
        // the figures between the windows
        for (const [x, s, m, r] of [[-6, -1, PUU, 0x8a3a30], [-2, -1, KIVI, 0x3a5a6a], [2, -1, PUU, 0x4a6a48], [-6, 1, KIVI, 0x6a4a7a], [-2, 1, PUU, 0x2f4a7a], [2, 1, KIVI, 0x8a6a30]]) kuju(P, x, 1.7, s * (W - .25), s > 0 ? PI : 0, m, r);
        // the old stone font by the door and a carved slab leaning on the wall
        { const x = -L + 1.8, z = -3.4; P.toru(0xb6ac94, x, 0, z, .55, .42, .22, 10); P.toru(0xc4baa2, x, .22, z, .22, .22, .5, 8); P.toru(0xc4baa2, x, .72, z, .28, .66, .5, 12); P.toru(0x6a8a9a, x, 1.23, z, .56, .56, .01, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0x9a9078, x + Math.sin(a) * .52, .9, z + Math.cos(a) * .52, .08, .08, .2, 6); } K.ring(x, z, .7, 0, 1.4); }
        { const x = 6.2, z = W - .2; P.kast(0xa8a290, x - .6, 0, z - .1, x + .6, 2.1, z + .1); P.kast(0x8a8474, x - .42, .25, z - .14, x + .42, 1.85, z - .1); P.kast(0xb8b2a0, x - .06, .5, z - .17, x + .06, 1.65, z - .14); P.kast(0xb8b2a0, x - .28, 1.25, z - .17, x + .28, 1.37, z - .14); K.takista(x - .6, 0, z - .15, x + .6, 2.1, z + .2); }
        P.lopp();
        const vaata = (id, x, z, label, l, p, t) => K.tegu({ id, x, z, r: 1.3, label, fn: () => { const n = o['n_' + id] = (o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); if (n == 1) G().add(p, t); } });
        vaata('puukuju', -6, -5.8, 'Uuri puukuju', ['mitusada aastat püsti', 'tal on rahulikum nägu kui meil', 'ma ei julge puutuda'], 50, 'vaatasid vana puukuju');
        vaata('kivikuju', -6, 5.8, 'Uuri kivikuju', ['nina on ajaga kulunud', 'Torja seisaks sama kaua, kui viin oleks', 'keegi raius selle käsitsi'], 40, 'vaatasid kivikuju');
        vaata('vesi', -L + 1.8, -4.6, 'Vaata ristimiskivi', ['üks Saare vanemaid kive', 'ei, sellest ei jooda', 'siin on vist pool valda ristitud'], 40, 'leidsid vana ristimiskivi');
        vaata('plaat', 6.2, 5.8, 'Loe hauaplaati', ['kiri on peaaegu kadunud', 'kedagi on kaua mäletatud'], 30, 'lugesid vana kivi');
        const vaht = K.inimene({ x: -L + 3.4, z: 2.4, a: -2.2, pose: 'seisab', nimi: 'kirikuema Leida', look: { age: 68, female: 1, hair: 0xbab4aa, top: 0x4a3a52, glasses: 1 }, jutt: ['kujud on vanemad kui teie mured', 'paekivi siitsamast, meie oma murrust', 'hääl kostab kaugele, sosista', 'võtmeid on kolm, üks alati kadunud'] });
        K.tegu({ id: 'kaja', x: 7, z: 0, r: 1.5, label: 'Proovi kaja', fn: () => { say('hmm', 1.4); G().fx('choir'); G().hiljem(2.4, () => G().say(vaht, K.pick(['ilus. aitab küll', 'madalamalt, poja', 'koor see veel pole']), 2.4)); if (!o.kaja) { o.kaja = 1; G().add(40, 'proovisid kiriku kaja'); } } });
      } }
    }
  });
}
