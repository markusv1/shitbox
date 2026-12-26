// Vao tornlinnus: the square limestone tower of the 14th century with a steep red roof, slit windows, the dansker on the north wall; inside the hall with its hearth and medieval loo, and the open top floor. Frame: the middle of the tower, +z south-east (the door).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PAAS = 0xc8bfa8, NURK = 0xded6c2, KAT = 0x9a4432, TUME = 0x2a2420, PUU = 0x6a4a2c, A = 5.6, H = 13, Y = 9.4;
  const torn = (K, lahe) => { const M = c => K.mat(c);
    K.box(-A, -5, -A, A, H, A, M(PAAS), false); const kat = K.mesh(new T.ConeGeometry(Math.SQRT1_2, 6.4, 4, 1, true).rotateY(PI / 4).scale(2 * A + 1, 1, 2 * A + 1), M(KAT), 0, H + 3.2, 0); K.box(-A - .15, H - .3, -A - .15, A + .15, H + .02, A + .15, M(NURK), false);
    if (!lahe) return kat;
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let q = 0; q < 4; q++) { const a = q * H2, c = Math.cos(a), n = Math.sin(a), pl = (u, y, w, h, col, d = .03) => { const m = K.mesh(new T.BoxGeometry(w, h, d * 2), M(col), u * c + A * n, y, -u * n + A * c); m.rotation.y = a; };
      for (let i = 0; i < 26; i++) pl(-A + .7 + r() * (2 * A - 1.4), .4 + r() * 11.8, .5 + r() * .7, .25 + r() * .2, r() < .5 ? 0xb4aa92 : 0xd6ceb8, .012);
      for (let y = .2; y < H - .4; y += .9) for (const u of [-1, 1]) pl(u * (A - (y % 1.8 < .9 ? .35 : .55)), y, y % 1.8 < .9 ? .7 : 1.1, .42, NURK);
      for (const [u, y, w, h] of [[-2.2, 6.6, .45, 1.1], [2.2, 6.6, .45, 1.1], [-1.8, 3.2, .3, .7], [-2.4, 10.4, .9, 1.2], [0, 10.4, .9, 1.2], [2.4, 10.4, .9, 1.2]]) { pl(u, y, w + .25, h + .25, NURK); pl(u, y, w, h, TUME, .05); } }
  };
  const uks = (K, x, z, a, w = 1.4) => { const m = K.mesh(new T.BoxGeometry(w + .4, 2.5, .08), K.mat(NURK), x, 1.25, z); m.rotation.y = a; const d = K.mesh(new T.BoxGeometry(w, 2.25, .14), K.mat(PUU), x, 1.12, z); d.rotation.y = a; };
  Koht({
    id: 'vao_tornlinnus', nimi: 'Vao tornlinnus', x: 83665.3, z: 34606.3, a: .70, r: 25, kaugus: 500, etak: [492815], takso: [83672, 34618, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0, o = K.o, G = () => K.G;
      torn(K, 1); K.takista(-A, -5, -A, A, H, A); uks(K, 0, A, 0);
      // the dansker on two stone brackets
      K.box(-1.1, 6.2, -A - 1.3, 1.1, 8.6, -A, M(PAAS), false); for (const x of [-1, .7]) { K.box(x, 5.5, -A - .7, x + .3, 6.2, -A, M(NURK), false); K.box(x, 5, -A - .3, x + .3, 5.5, -A, M(NURK), false); } K.mesh(new T.BoxGeometry(2.5, .12, 1.7), M(KAT), 0, 8.8, -A - .65).rotation.x = -.35; K.box(-.12, 7.3, -A - 1.33, .12, 7.8, -A - 1.3, M(TUME), false);
      { const y = maa(0, A + 1) ; K.pind(-1.6, A, 1.6, A + 1.6, Math.max(0, y) + .04); K.box(-1.6, -2, A, 1.6, .03, A + 1.6, M(0xa8a08c), false); }
      K.uks(0, A + .1, 0, { to: 'tuba', label: 'Astu torni', w: 1.6 });
      { const x = 4.6, z = A + 2.6, y = maa(x, z); for (const q of [-.7, .7]) K.box(x + q - .05, y - .3, z - .05, x + q + .05, y + 1.5, z + .05, M(PUU)); const s = K.silt('VAO TORNLINNUS', 1.9, .5, { bg: '#3a2a1c', fg: '#f0dca0' }); s.position.set(x, y + 1.3, z + .07);
        K.tegu({ id: 'silt', x, z: z + .9, y, label: 'Loe silti', fn: () => G().say(G().P, K.pick(['14. sajand. ikka püsti', 'seinad paksemad kui Torja', 'peremees elas üleval. targu']), 2.6) }); }
    },
    kauge(K) { K.G?.W?.ground(83665.3, 34606.3); torn(K, 0); },
    sees: {
      tuba: { h: 3.6, valgus: { taevas: 0xf0d8b0, maa: 0x6a5a48 }, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G;
        K.pind(-4, -4, 4, A - .4, 0); K.box(-4.2, -.2, -4.2, 4.2, 0, A - .2, M(0x8a8272), false); K.box(-4.2, 3.6, -4.2, 4.2, 3.7, A - .2, M(PUU), false); for (let z = -3; z < 5; z += 1.6) K.box(-4.1, 3.42, z, 4.1, 3.6, z + .22, M(0x4a3420), false);
        for (const [a, b, c, d] of [[-4.2, -4, -4.2, A - .4], [4.2, -4, 4.2, A - .4], [-4.4, -4.2, 4.4, -4.2], [-4.4, A - .2, 4.4, A - .2]]) K.sein(a, b, c, d, { h: 3.6, t: .4, m: M(0xbdb39c) });
        uks(K, 0, A - .4, 0, 1.3); K.uks(0, A - .5, PI, { to: null, label: 'Mine välja' });
        // the stair in the wall and its arch
        for (let i = 0; i < 7; i++) K.box(-4, 0, -3.9 + i * .34, -3, .2 + i * .24, -3.56 + i * .34, M(0x9a917e), false); K.takista(-4, 0, -3.9, -3, 2.4, -1.5); K.uks(-2.9, -2.7, H2, { to: 'tipp', label: 'Roni üles' });
        // hearth with a fire
        K.box(.4, 0, -4, 2.8, .3, -3.2, M(0x6a6258)); for (const x of [.4, 2.45]) K.box(x, .3, -4, x + .35, 1.6, -3.4, M(NURK)); K.box(.3, 1.6, -4, 2.9, 2, -3.3, M(NURK), false); K.box(.8, .3, -4, 2.4, 1.6, -3.94, M(TUME), false);
        const leegid = [1.2, 1.55, 1.95].map((x, i) => { const m = new T.Mesh(new T.ConeGeometry(.17, .6 + (i % 2) * .2, 6), new T.MeshBasicMaterial({ color: i % 2 ? 0xffd060 : 0xff8a30 })); m.position.set(x, .65, -3.7); K.g.add(m); K.lahti(m); return m; });
        K.tick((dt, t) => leegid.forEach((l, i) => l.scale.y = 1 + Math.sin(t * 6 + i * 2) * .14));
        K.tegu({ id: 'kamin', x: 1.6, z: -2.4, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['mmm. keskaegne keskküte', 'ees soe, selg 14. sajandis', 'vorsti pole v']), 2.4); g.varu?.elu?.lahe?.(5); } });
        K.asi('laud', 1.2, .4, H2, { w: 2.4, d: 1 }); for (const x of [.3, 2.1]) K.asi('pink', x, .4, x < 1 ? H2 : -H2);
        K.tegu({ id: 'modu', x: 1.2, z: 2.2, label: 'Joo mõdu', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['magus. rüütli kulul', 'see käärib veel', 'isand ei näinud']), 2.4); if (!o.modu) { o.modu = 1; g.add(50, 'jõid tornis mõdu'); } } });
        // armour in the corner and the loo
        { const x = -3.4, z = 3.6, F = M(0xaab4bc); K.box(x - .22, 0, z - .1, x - .04, .8, z + .1, F, false); K.box(x + .04, 0, z - .1, x + .22, .8, z + .1, F, false); K.box(x - .3, .8, z - .18, x + .3, 1.5, z + .18, F, false); K.mesh(K.sph(.19), F, x, 1.72, z); K.box(x - .12, 1.7, z - .21, x + .12, 1.75, z - .17, M(TUME), false); K.box(x + .38, 0, z, x + .44, 2.2, z + .06, M(PUU), false); K.ring(x, z, .45, 0, 2);
          K.tegu({ id: 'ryytel', x: x + 1, z: z - .7, label: 'Koputa rüütlile', fn: () => { const g = G(); g.say(g.P, 'kõmm kõmm. keegi kodus v', 2); g.hiljem(2.2, () => g.say(g.P, K.pick(['tühi. nagu Kaku pea', 'kaja vastas "ei"']), 2.4)); } }); }
        K.box(3.1, 0, 2.6, 4, .55, 3.7, M(NURK)); K.mesh(K.cyl(.22, .22, .03, 12), M(TUME), 3.55, .56, 3.15);
        K.tegu({ id: 'dansker', x: 2.5, z: 3.15, label: 'Proovi keskaegset kempsu', fn: () => { const g = G(); g.say(g.P, K.pick(['tuul altpoolt. ehe', 'all karjus keegi', 'paberit pole leiutatud']), 2.6); if (!o.kemps) { o.kemps = 1; g.add(40, 'istusid ajaloolisel kohal'); } } });
        K.valgus(1.6, 1.4, -2.8, 0xffa858, 9, 10); K.valgus(-1, 3, 2, 0xffe0b0, 5, 9);
      } },
      tipp: { h: 3, valis: true, auk: false, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G, B = A - .5;
        K.pind(-B, -B, B, B, Y); K.box(-A, Y - .2, -A, A, Y, A, M(PUU), false); K.box(-A, Y + 3, -A, A, Y + 3.1, A, M(0x54361f), false);
        const aken = [-2.4, 0, 2.4].map(u => [B + u, 1.3, .7, 2.2]);
        for (const [a, b, c, d] of [[-B - .2, -B, -B - .2, B], [B + .2, -B, B + .2, B], [-B, -B - .2, B, -B - .2], [-B, B + .2, B, B + .2]]) K.sein(a, b, c, d, { h: 3, y: Y, t: .4, m: M(0xbdb39c), aken, piit: M(NURK) });
        K.box(-4.6, Y, -4.6, -3.3, Y + .05, -2.6, M(TUME), false); K.box(-4.65, Y + .9, -2.6, -3.3, Y + .98, -2.54, M(PUU), false); K.uks(-3.3, -3.6, H2, { to: 'tuba', label: 'Roni alla', y: Y });
        const vaht = K.inimene({ x: 2.6, z: -2.6, y: Y, a: -PI * .25, nimi: 'valvur Ants', pose: 'seisab', jutt: ['vaenlast pole ammu näinud', 'rentnik ei maksnud ka täna', 'neli korrust, neli tuba', 'aknal pole klaasi. 1300-ndad'], look: { top: 0x6a2a2a, hair: 0x7a5a3a, age: 45 } });
        let v = null;
        K.tegu({ id: 'vaata', x: 0, z: 3.9, y: Y, label: 'Vaata kaugele', on: () => !G().P.sc, fn: () => { const g = G(), P = g.P; let t = 0; const [cx, cz] = K.linna(0, 0), yy = K.raam.y + Y + 2;
          v = P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, pose: () => {}, out: [P.p.x, P.p.y, P.p.z, P.face], vaade: (cam, dt) => { t += dt || 0; const a = t * .2; cam.position.set(cx + Math.sin(a) * 7.5, yy + 1.5, cz + Math.cos(a) * 7.5); cam.lookAt(cx + Math.sin(a) * 50, yy - 9, cz + Math.cos(a) * 50); } };
          g.say(P, K.pick(['kõik maad on minu. vist', 'seal on keegi minu kapsas', 'Vao. ja siis veel Vao']), 3); if (!o.vaade) { o.vaade = 1; g.add(90, 'vaatasid tornist üle valla'); } } });
        K.tegu({ id: 'aitab', x: 0, z: 0, r: 99, sc: 1, on: () => !!v && G().P.sc === v, label: 'Aitab vaatamisest', fn: () => { v = null; G().P.sc = null; } });
        K.tegu({ id: 'huika', x: -1, z: -3.9, y: Y, label: 'Karju aknast', fn: () => { const g = G(); g.say(g.P, K.pick(['SEE ON MINU TORN', 'TOOGE SÜÜA', 'MA OLEN PARUN']), 2.4); g.hiljem(2, () => g.say(vaht, K.pick(['jaa jaa, härra', 'all ei kuulnud keegi']), 2.2)); } });
        K.asi('tynn', 3.8, 3.8, 0); K.valgus(0, Y + 2.6, 0, 0xfff0d0, 5, 10);
      } }
    }
  });
}
