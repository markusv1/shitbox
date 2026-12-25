// Narva-Jõesuu lighthouse (1957): a round concrete tower, white with red bands, a black gallery round the lantern and a metal dome; up on the gallery the sea, the river mouth and the keeper. Frame: the middle of the tower, +z the door, south.
{
  const PI = Math.PI, Y = 26.4, VA = 0xf4f3ee, PU = 0xb93a2e, MU = 0x24262a;
  const raadius = y => 2.9 - y / 26 * .7;
  const torn = (K, P) => {
    const IDA = window.IDA;
    P.toru(0x8d8a82, 0, -1, 0, 3.5, 3.4, 1.8, 16);
    [[.8, 4.5, VA], [4.5, 8, PU], [8, 12, VA], [12, 15.5, PU], [15.5, 19.5, VA], [19.5, 23, PU], [23, 26, VA]].forEach(([a, b, c]) => P.toru(c, 0, a, 0, raadius(a), raadius(b), b - a, 16));
    for (const [y, a] of [[6.3, 0], [10.2, 2.1], [17.4, -2.1], [21, 0], [13.8, 0]]) { const r = raadius(y) + .04, x = Math.sin(a) * r, z = Math.cos(a) * r; K.kastR(x, z, a, .32, .05, y - .55, y + .55, K.mat(MU), false); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2, q = (t, r) => [Math.sin(t) * r, 26, Math.cos(t) * r]; P.kolm(MU, q(a, 0), q(b, 4.2), q(a, 4.2)); }
    P.toru(MU, 0, 26, 0, 4.2, 4.2, Y - 26.02, 16);
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, b = (i + 1) / 24 * PI * 2; P.toru(MU, Math.sin(a) * 4.1, Y, Math.cos(a) * 4.1, .04, .04, 1.05, 4); for (const y of [Y + .55, Y + 1.03]) K.kastR(Math.sin((a + b) / 2) * 4.07, Math.cos((a + b) / 2) * 4.07, (a + b) / 2, .54, .025, y, y + .06, K.mat(MU), false); }
    P.toru(VA, 0, Y - .02, 0, 1.9, 1.9, 1, 12); P.toru(K.mat(0xbfe2ea, { emissive: 0x224450 }), 0, Y + .98, 0, 1.75, 1.75, 1.7, 12);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; P.toru(MU, Math.sin(a) * 1.77, Y + .98, Math.cos(a) * 1.77, .05, .05, 1.7, 4); }
    P.toru(0x8a9298, 0, Y + 2.68, 0, 2.1, 1.5, .55, 12); P.toru(0x8a9298, 0, Y + 3.23, 0, 1.5, .2, .9, 12); P.toru(MU, 0, Y + 4.1, 0, .12, .04, 1.2, 6); P.toru(PU, 0, Y + 5.25, 0, .18, .18, .25, 6);
    IDA.uks(K, P, 0, 3.06, 0, 0x5a3a2a, 1.1);
    for (const x of [-.85, .85]) P.kast(VA, x - .1, 0, 2.7, x + .1, 2.7, 3.12); P.kast(MU, -1.1, 2.7, 2.6, 1.1, 2.9, 3.5);
    IDA.silt(K, 'TULETORN 1957', 0, 3.3, 3.02, 0, 2.6, .5, { bg: '#f4f3ee', fg: '#24262a' });
    P.nel(0xb8ae9c, [-1.1, .04, 9], [1.1, .04, 9], [1.1, .04, 3], [-1.1, .04, 3]);
  };
  Koht({
    id: 'narvajoesuu_tuletorn', nimi: 'Narva-Jõesuu tuletorn', x: 186930.5, z: -11158, a: 0, r: 14, kaugus: 700, etak: [], takso: [186982, -11210, 0],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K), o = K.o;
      torn(K, P);
      K.ring(0, 0, 3.05, -2, 6);
      K.asi('pink', -5, 4.5, .7); K.iste(-5, 4.5, .7, { h: .45 });
      P.lopp();
      K.uks(0, 3.15, 0, { to: 'rodu', label: 'Roni torni', w: 1.1 });
      K.tegu({ id: 'vaata', x: 2.6, z: 6, r: 1.7, label: 'Vaata üles', fn: () => { const g = K.G; g.say(g.P, K.pick(['kael jäi kinni', 'kolmkümmend meetrit punast ja valget', 'sinna ronida, kaine peaga v']), 2.4); if (!o.ylal) { o.ylal = 1; g.add(20, 'nägid tuletorni ära'); } } });
      K.inimene({ x: 4.4, z: 3.2, a: -.5, nimi: 'kalamees Juri', pose: 'seisab', jutt: ['jõgi lõpeb siin, meri algab', 'üleval on tuul, hoia mütsi', 'koha ei võta, tuletorn ei aita', 'ma näen seda torni unes ka'], look: { top: 0x4a5a3a, hair: 0x8a8a84, age: 66 } });
    },
    kauge(K) { World.ground(186930.5, -11158); const q = (y0, y1, r, c) => K.mesh(new K.T.CylinderGeometry(r, r, y1 - y0, 8), K.mat(c), 0, (y0 + y1) / 2, 0); q(0, 9, 2.7, VA); q(9, 17, 2.5, PU); q(17, 26, 2.3, VA); q(26, 27, 4, MU); q(27, 30.5, 1.8, 0x8a9298); },
    sees: {
      rodu: { valis: true, auk: false, h: 4, valgus: { taevas: 0xf2f8ff, maa: 0x8a8a80 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        K.pind(-4.1, -4.1, 4.1, 4.1, (x, z) => { const r = Math.hypot(x, z); return r > 1.7 && r < 4.2 ? Y : -1e9; });
        K.ring(0, 0, 1.95, Y - 1, Y + 3);
        for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * PI * 2; K.kastR(Math.sin(a) * 4.2, Math.cos(a) * 4.2, a, .68, .12, Y - 1, Y + 1.2, null, true); }
        torn(K, P); IDA.uks(K, P, 0, 1.93, 0, 0x5a3a2a, 1); P.lopp();
        K.uks(0, 1.95, 0, { to: null, label: 'Roni alla', w: 1, y: Y });
        const toru = K.mesh(K.cyl(.09, .14, .8, 8), K.mat(0x8a6a2a), -3.2, Y + 1.35, -1.6); toru.rotation.set(PI / 2, 0, PI / 3); K.mesh(K.cyl(.05, .05, 1.2, 6), K.mat(MU), -3.2, Y + .65, -1.6); K.ring(-3.2, -1.6, .2, Y, Y + 1.5);
        const vaht = K.inimene({ x: 2.7, z: -1.6, y: Y, a: PI * .7, nimi: 'majakavaht Heino', pose: 'seisab', jutt: ['pirn on suurem kui sinu pea', 'tuli vilgub kaheteist sekundi takka', 'mina loen laevu, täna null', 'alla minnes on jalad teised'], look: { top: 0x1f3a5a, hair: 0xd8d4cc, age: 68 } });
        K.tegu({ id: 'pikksilm', x: -3, z: -.9, y: Y, r: 1.3, label: 'Vaata pikksilmaga', fn: () => { const g = G(); g.say(g.P, ['meri, meri, veel merd', 'rannas keegi ujub, detsembris', 'näen oma autot, keegi nuusutab seda', 'mustikamets, siit paistab külm'][(o.pikk = (o.pikk || 0) + 1) % 4], 2.6); if (o.pikk == 1) g.add(40, 'vaatasid kaugele'); } });
        K.tegu({ id: 'huik', x: 0, z: -3.1, y: Y, r: 1.4, label: 'Hõika rõdult', fn: () => { const g = G(); g.say(g.P, K.pick(['MA OLEN MAAILMA TIPUS', 'ÕLU', 'KÕIK ON NII VÄIKE']), 2.2); g.hiljem(2.3, () => g.say(vaht, 'kajakad solvusid', 2.2)); } });
        K.tegu({ id: 'tuli', x: 2, z: 2.3, y: Y, r: 1.3, label: 'Pane tuli põlema', fn: () => { o.tuli = 1; lamp.visible = true; kuni = 12; G().say(vaht, 'kaks vilgatust ja rahu', 2.4); if (!o.vilk) { o.vilk = 1; G().add(60, 'juhtisid laevu'); } } });
        let kuni = 0; const lamp = K.lahti(K.mesh(K.sph(.6, 10, 8), K.mat(0xfff2b0, { emissive: 0xffd860 }), 0, Y + 1.85, 0)); lamp.scale.set(2.9, 1.2, 2.9); lamp.visible = false;
        K.tick((dt, t) => { if (kuni > 0) { kuni -= dt; lamp.visible = kuni > 0 && (t % 3) < 1.6; } });
      } }
    }, tapp: []
  });
}
