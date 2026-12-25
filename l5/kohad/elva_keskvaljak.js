// Elva central square and Kesk street: the renewed square with its tall red lamps, currant bushes, benches and the little pavilion shops along the street. Frame: the square north of the street, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 99940, Z0 = 131822;
  const PUNA = 0xd0342c, PUIT = 0xb08a5c, TUME = 0x34383c, KLAAS = 0x9fc0d0, VALGE = 0xf4f1e8, ROHE = 0x4e7a34;
  const POED = [[-17, 'NURGAPOOD', '#2c5a3a'], [-10, 'KOHVIK SÕSTAR', '#8a2a30'], [-3, 'LILLED', '#6a3a7a'], [4, 'JÄÄTIS', '#1f5f9a']];
  Koht({
    id: 'elva_keskvaljak', nimi: 'Elva keskväljak', x: X0, z: Z0, a: 0, r: 110, kaugus: 350, etak: [], jata: true, takso: [99955, 131846.7, 1.92], tapp: [],
    valis(K) {
      const W = K.G.W, h0 = W.ground(X0, Z0), maa = (x, z) => W.ground(X0 + x, Z0 + z) - h0, G = () => K.G, o = K.o, c = K.mat;
      const B = (col, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), C = (col, x, y, z, r0, r1, h, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y + h / 2, z);
      const silt = (t, x, y, z, w, h, a = 0, op) => { const m = K.silt(t, w, h, op); m.position.set(x, y, z); m.rotation.y = a; return m; };
      const ese = (id, n, joob, col, w, h, sook) => { if (!K.G.item) return; K.G.item[id] ||= { n, joob, sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.BoxGeometry(w, h, w * .8), c(col))); return g; } }; sook ? K.G.drink(id) : K.G.take(id); };
      const osta = (e, kes, fn) => { if (!G().maksa?.(e)) return G().say(kes, 'ilma rahata ei saa', 2.2); G().fx?.('cash'); fn(); };
      for (const [x, z] of [[-18, -5], [-7, -16], [6, -5], [10, -22], [1, -40], [14, -46], [6, -68], [18, -74], [12, -96]]) { const y = maa(x, z); C(TUME, x, y, z, .28, .22, .1); C(PUNA, x, y, z, .09, .07, 5); K.mesh(new T.CylinderGeometry(.34, .2, .55, 10), c(0xff5a40, { emissive: 0xa02010 }), x, y + 5.2, z); C(PUNA, x, y + 5.47, z, .4, .05, .16, 10); K.ring(x, z, .14, y, y + 4); }
      for (const [i, [x, z]] of [[-13, -9], [-3, -13], [4, -26], [6, -52], [12, -62], [13, -84]].entries()) {
        const y = maa(x, z); B(0x8a6a48, x - 1.6, y, z - .7, x + 1.6, y + .5, z + .7, true); B(0x4a3626, x - 1.5, y + .5, z - .6, x + 1.5, y + .52, z + .6);
        for (let k = -1; k <= 1; k++) { K.mesh(new T.IcosahedronGeometry(.48, 0), c(k ? ROHE : 0x5c8c3c), x + k * .95, y + .9, z); for (let j = 0; j < 5; j++) B([PUNA, 0x241c34, 0xf0e8c8][i % 3], x + k * .95 - .36 + j * .17, y + .8 + (j % 3) * .13, z + .38 + (j % 2) * .06, x + k * .95 - .28 + j * .17, y + .88 + (j % 3) * .13, z + .46 + (j % 2) * .06); }
        B(PUIT, x - 1.3, y + .4, z + .95, x + 1.3, y + .47, z + 1.45); for (const s of [-1.1, 1.1]) B(TUME, x + s - .06, y, z + 1, x + s + .06, y + .4, z + 1.4); K.takista(x - 1.3, y, z + .95, x + 1.3, y + .45, z + 1.45);
        K.iste(x - .5, z + 1.2, 0, { h: .47, y });
        if (i < 3) K.tegu({ id: 'sostar' + i, x: x + .9, z: z - 1.2, y, r: 1.3, label: 'Korja sõstraid', fn: () => { ese('sostar', 'peotäis sõstraid', 0, PUNA, .1, .06, 1); G().say(G().P, ['hapu, kurat', 'must, hea küll', 'valge, see on petukaup'][i], 2.4); if (!o.sostar) { o.sostar = 1; G().add(30, 'korjasid linna põõsast'); } } });
      }
      for (const [x, nimi, bg] of POED) {
        const z = 8, y = Math.max(maa(x, z), maa(x - 2.5, z + 1.8), maa(x + 2.5, z + 1.8));
        B(PUIT, x - 2.5, y - .4, z - 1.8, x + 2.5, y + 2.9, z - 1.55, true); for (const s of [-1, 1]) { B(PUIT, x + s * 2.4 - .1, y - .4, z - 1.55, x + s * 2.4 + .1, y + 2.9, z + .6, true); B(KLAAS, x + s * 2.4 - .11, y + 1, z - 1.1, x + s * 2.4 + .11, y + 2.3, z + .2); B(TUME, x + s * 2.4 - .08, y - .4, z + 1.7, x + s * 2.4 + .08, y + 2.9, z + 1.85, true); }
        B(TUME, x - 2.8, y + 2.9, z - 2.05, x + 2.8, y + 3.15, z + 2.1); B(0x7a5c3c, x - 2.4, y - .4, z - 1.6, x + 2.4, y + .02, z + .6);
        B(VALGE, x - 1.5, y, z - .6, x + 1.5, y + 1, z - .1, true); B(TUME, x - 1.6, y + 1, z - .65, x + 1.6, y + 1.06, z - .05);
        for (const h of [1.5, 2.05]) { B(PUIT, x - 2.2, y + h, z - 1.55, x + 2.2, y + h + .05, z - 1.3); for (let i = 0; i < 9; i++) B([PUNA, 0xf0c040, 0x3f8f45, 0x2a6fc4, VALGE][(i + (h > 2 ? 2 : 0) + (x + 20)) % 5], x - 2 + i * .48, y + h + .05, z - 1.5, x - 1.76 + i * .48, y + h + .3 + (i % 3) * .06, z - 1.33); }
        silt(nimi, x, y + 3.45, z + 2.05, 4.2, .6, 0, { bg, fg: '#fff' }); silt(nimi, x, y + 3.45, z - 2, 4.2, .6, PI, { bg, fg: '#fff' }); B(TUME, x - 2.15, y + 3.15, z - 1.98, x + 2.15, y + 3.17, z + 2.02);
        for (const s of [-1.2, 1.2]) { B(VALGE, x + s - .68, y + .92, z - 1.82, x + s + .68, y + 2.38, z - 1.8); B(KLAAS, x + s - .6, y + 1, z - 1.84, x + s + .6, y + 2.3, z - 1.82); }
      }
      const muuja = (x, nimi, top, jutt) => K.inimene({ x, z: 7, y: maa(x, 8), a: 0, nimi, pose: 'seisab', look: { top, hair: 0x6a4a2a, age: 40, female: 1 }, jutt });
      const M = muuja(-17, 'poemüüja', 0x2c5a3a, ['täna on värske sai', 'Elva on väike, kõik teavad', 'kas järve äärde juba käisid', 'peenraha on alati puudu']), Kv = muuja(-10, 'kohviku tädi', 0x8a2a30, ['sõstrakook tuli ahjust', 'istu pingile, ma ei aja ära', 'kohv on kange']), L = muuja(-3, 'lillemüüja', 0x6a3a7a, ['kellele lilled, ah', 'roosid on kallid, karikakar mitte', 'mehed ostavad alati hilja']), J = muuja(4, 'jäätisemüüja', 0x1f5f9a, ['talvel ka, miks mitte', 'sõstra oma on parim', 'ära lase maha kukkuda']);
      const tegu = (id, x, label, fn) => K.tegu({ id, x, z: 9.4, y: maa(x, 8), r: 1.6, label, fn });
      tegu('olu', -17.9, 'Võta õlu, 3 €', () => osta(3, M, () => { G().take?.('beer'); G().say(M, 'ainult mitte väljaku peal', 2.4); }));
      tegu('sai', -16, 'Osta saiake, 1 €', () => osta(1, M, () => ese('elva_sai', 'saiake', 0, 0xd8a860, .14, .08, 1)));
      tegu('kohv', -10.8, 'Võta kohv, 2 €', () => osta(2, Kv, () => { ese('elva_kohv', 'kohv', 0, 0x5a3418, .08, .12); G().say(Kv, 'ettevaatust, tuline', 2.2); }));
      tegu('kook', -9, 'Osta sõstrakook, 3 €', () => osta(3, Kv, () => { ese('elva_kook', 'sõstrakook', 0, 0xb0303c, .16, .07, 1); if (!o.kook) { o.kook = 1; G().add(40, 'sõid Elva kooki'); } }));
      tegu('lill', -3, 'Osta lill, 2 €', () => osta(2, L, () => { ese('elva_lill', 'lill', 0, 0xf06090, .08, .34); G().say(L, K.pick(['kelle jaoks see on', 'vii emale', 'Torja saab rõõmsaks']), 2.4); if (!o.lill) { o.lill = 1; G().add(40, 'ostsid lille'); } }));
      tegu('jaatis', 4, 'Osta jäätis, 2 €', () => osta(2, J, () => { ese('elva_jaatis', 'jäätis', 0, 0xf6e0b0, .09, .2, 1); G().say(G().P, 'aju külmus ära', 2.2); if (!o.jaatis) { o.jaatis = 1; G().add(30, 'limpsisid jäätist'); } }));
      { const x = -23.5, z = 13, y = maa(x, z); for (const s of [-2.2, 2.2]) C(PUNA, x + s, y, z, .07, .07, 2.6); silt('ELVA KESKVÄLJAK', x, y + 2.4, z + .03, 4.6, .7, 0, { bg: '#d0342c', fg: '#fff' }); silt('KESK TÄNAV', x, y + 2.4, z - .03, 4.6, .7, PI, { bg: '#d0342c', fg: '#fff' }); for (const s of [-2.2, 2.2]) K.ring(x + s, z, .1, y, y + 2); }
      K.inimene({ x: -3.6, z: -11.8, y: maa(-3.6, -11.8), a: 0, nimi: 'pingil mees', pose: 'istub', look: { top: 0x55606c, hair: 0xb8b8b8, age: 63 }, jutt: ['enne oli siin asfalt ja muru', 'sõstrad söön mina ära', 'punased postid, öösel ei eksi', 'rong toob, järv hoiab'] });
      K.tegu({ id: 'post', x: 6, z: -3.6, y: maa(6, -5), r: 1.5, label: 'Koputa punast posti', fn: () => { G().say(G().P, K.pick(['kõmm, õõnes', 'nagu hiiglase tikk', 'punane nagu Kaku nina']), 2.4); } });
    }
  });
}
