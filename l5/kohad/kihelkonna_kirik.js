// Kihelkonna kirik: the generated white church and its separate old bell tower; inside a white hall with the old organ. Frame: the church door, +z out of it.
{
  const PI = Math.PI, H2 = PI / 2, X = -156934.3, Z = 117457.3, A = 1.518;
  const koht = (x, z) => { const c = Math.cos(A), s = Math.sin(A); return [c * (x - X) - s * (z - Z), s * (x - X) + c * (z - Z)]; };
  const [TX, TZ] = koht(-156866.9, 117480.7), TA = 352 * PI / 180 - A, us = Math.sin(TA), uc = Math.cos(TA);
  Koht({
    id: 'kihelkonna_kirik', nimi: 'Kihelkonna kirik', x: X, z: Z, a: A, r: 110, kaugus: 700, etak: [166688, 159207], jata: true, takso: [-156928, 117476, .4], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      K.uks(0, .1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      // the sign and the bell rope at the door of the tower
      const sx = TX + us * 1.2 + uc * 1.8, sz = TZ + uc * 1.2 - us * 1.8, y = maa(sx, sz);
      K.box(sx - .07, y - .5, sz - .07, sx + .07, y + 1.2, sz + .07, K.mat(0x5a3c26)); const s = K.silt('KELLATORN\nkell on omaette majas', 1.5, .55, { bg: '#f1ebda', fg: '#2a2418' }); s.position.set(sx + us * .09, y + 1.4, sz + uc * .09); s.rotation.y = TA; K.g.add(s);
      K.tegu({ id: 'kell', x: TX + us * 1.3, z: TZ + uc * 1.3, y: maa(TX + us * 1.3, TZ + uc * 1.3), r: 1.6, label: 'Tõmba kellanööri', fn: () => { const g = G(); for (let i = 0; i < 3; i++) g.hiljem(i * 1.3, () => g.fx('clank')); g.say(g.P, K.pick(['PÕMM. terve küla kuulis', 'see kostab Vilsandile', 'ainult kolm lööki, rohkem ei tohi']), 2.6); if (!o.kell) { o.kell = 1; g.add(60, 'helistasid Kihelkonna kella'); } } });
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfffaf0, maa: 0x8a8070 }, tee(K) {
        const L = 14, W = 6.5, G = () => K.G, o = K.o, say = (w, s = 2.6) => G().say(G().P, w, s);
        LAAS_M.saal(K, { L, W, h: 6.2, v: 2.8, uks: 'lann', lagi: 0xe6e0d0 });
        const P = LAAS_K.pliiats(K);
        // the organ's case: two white towers with gilt tops, and the bellows pedal below
        for (const s of [-1, 1]) { P.kast(0xf4f1e8, -L + .08, 3.5, s * 2.5 - .45, -L + 1, 6.1, s * 2.5 + .45); P.kast(0xc9a03a, -L + .04, 6.1, s * 2.5 - .55, -L + 1.05, 6.3, s * 2.5 + .55); for (let i = -2; i <= 2; i++) P.toru(0xc4ccd2, -L + 1.05, 4, s * 2.5 + i * .15, .05, .05, 1.8 - Math.abs(i) * .2, 6); P.toru(0xc9a03a, -L + .55, 6.3, s * 2.5, .2, .02, .5, 8); }
        { const x = -L + 1.3, z = -3.6; P.kast(0x5a3c26, x - .4, 0, z - .5, x + .4, 1, z + .5); P.kast(0xe8e2d0, x + .4, .82, z - .4, x + .55, .88, z + .4); for (let i = 0; i < 7; i++) P.kast(0x1c1a18, x + .46, .885, z - .34 + i * .11, x + .55, .9, z - .29 + i * .11); P.kast(0x8a6a48, x - .2, 0, z + .55, x + .3, .14, z + .9); K.takista(x - .4, 0, z - .5, x + .55, 1.2, z + .5); }
        P.lopp();
        const mees = K.inimene({ x: -L + 3, z: -3.4, a: -1.57, pose: 'seisab', nimi: 'organist Endel', look: { age: 72, hair: 0xd0ccc4, glasses: 1, top: 0x2c2c34 }, jutt: ['see orel on Eesti vanimate seast', 'lõõtsad ohkavad nagu mina', 'torn on eraldi, et kell mind ei segaks', 'klahve katsu puhaste kätega'] });
        K.tegu({ id: 'orel', x: -L + 2.3, z: -2.3, r: 1.2, label: 'Mängi orelit', fn: () => { const g = G(), n = o.orel = (o.orel || 0) + 1; g.fx('choir'); say(['üks sõrm, aga hingega', 'kass klaveril, aga püha', 'peaaegu viis'][(n - 1) % 3]); g.hiljem(3, () => g.say(mees, ['mitte paha', 'vana orel kannatab', 'jäta midagi homseks ka'][(n - 1) % 3], 2.4)); if (n == 1) g.add(80, 'mängisid vana orelit'); } });
        K.tegu({ id: 'kuula', x: -L + 4, z: 0, r: 1.3, label: 'Palu mängida', fn: () => { const g = G(); g.say(mees, 'istu ja ole vait', 2); g.hiljem(1.6, () => g.fx('choir')); g.hiljem(6, () => say(K.pick(['kananahk', 'isegi Kerb oleks vait', 'seda kuulaks veel']))); if (!o.kuula) { o.kuula = 1; g.add(40, 'kuulasid orelit'); g.varu.elu?.lahe(15); } } });
      } }
    }
  });
}
