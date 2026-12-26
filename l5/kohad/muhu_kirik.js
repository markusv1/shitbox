// Muhu St Catherine's church: white, no tower, steep roofs and a narrower choir; inside pointed vaults and the old wall paintings in red ochre. Frame: +z to the west door.
{
  const T = THREE, PI = Math.PI, VA = 0xeeeade, KA = 0x6a3a30, KV = 0x9a9284, PU = 0x5a3a24;
  const kere = (K, S, lahe) => {
    const H = (x, z) => S.maa(x, z);
    const maja = (x0, x1, z0, z1, h, r) => {
      const m = (x0 + x1) / 2; S.kast(x0, -1.2, z0, x1, h, z1, VA); if (lahe) K.takista(x0, -1.5, z0, x1, h, z1);
      S.nelik(KA, [x0 - .25, h - .2, z0], [x0 - .25, h - .2, z1], [m, r, z1], [m, r, z0]); S.nelik(0x5e322a, [x1 + .25, h - .2, z1], [x1 + .25, h - .2, z0], [m, r, z0], [m, r, z1]);
      for (const z of [z0, z1]) { S.nelik(VA, [x0, h, z], [x1, h, z], [m, r, z]); S.kast(m - .06, r, z - .06, m + .06, r + 1, z + .06, KV); S.kast(m - .35, r + .55, z - .06, m + .35, r + .67, z + .06, KV); }
    };
    maja(-6.6, 6.6, -7.7, 16.5, 9.5, 19); maja(-4.2, 5.6, -16.2, -7.7, 7.5, 13.5); maja(6.6, 11.8, -3.5, 4.8, 3.6, 6.2);
    if (!lahe) return;
    // tall pointed windows in grey stone frames: [x, z, facing, foot, w, h]
    const aken = (x, z, a, y, w, h, c = 0x26303a) => { const s = Math.sin(a), co = Math.cos(a), p = (u, v, d) => [x + u * co + s * d, v, z - u * s + co * d]; for (const [g, col, d] of [[.18, KV, .04], [0, c, .07]]) { const W = w / 2 + g; S.nelik(col, p(-W, y - g, d), p(W, y - g, d), p(W, y + h * .72, d), p(0, y + h + g * 1.6, d), p(-W, y + h * .72, d)); } };
    for (const z of [-4.5, 4.5, 11.5]) aken(-6.6, z, -PI / 2, 3, 1.1, 4.6); for (const z of [-4.8, 8.5, 13]) aken(6.6, z, PI / 2, 3.4, 1.1, 4.2);
    aken(-4.2, -12, -PI / 2, 2.6, .9, 3.4); aken(5.6, -12, PI / 2, 2.6, .9, 3.4); aken(.7, -16.2, PI, 2.4, 1.4, 4); aken(0, 16.5, 0, 6.2, 1.6, 5); aken(0, 16.5, 0, 13, .7, 1.8);
    aken(-.5, 16.56, 0, 0, 2.2, 3.6, PU); S.kast(-.53, 0, 16.64, -.47, 2.6, 16.66, KV);
  };
  Koht({
    id: 'muhu_kirik', nimi: 'Muhu Katariina kirik', x: -86985.4, z: 91733.3, a: 271 * PI / 180, r: 30, kaugus: 700, etak: [432999], takso: [-86942.6, 91723.6, 0],
    valis(K) {
      const S = LaasSaare(K); kere(K, S, 1);
      K.uks(-.5, 16.7, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      S.silt('MUHU KATARIINA KIRIK\ntorni pole, ja ei olegi vaja', 2.6, .75, 3, 1.7, 16.56);
      K.inimene({ x: -4, z: 19, y: S.maa(-4, 19), a: .4, nimi: 'kirikuvaht Evi', pose: 'seisab', jutt: ['uks on lahti, astu vaikselt', 'torni otsid v. pole olnudki', 'maalid on vanemad kui sinu suguvõsa', 'kingad pühi enne'], look: { woman: true, top: 0x4a4a5a, hair: 0xd8d4cc, age: 66 } });
      S.lopp();
    },
    kauge(K) { const S = LaasSaare(K); kere(K, S, 0); S.lopp(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xf4f4ee, maa: 0x8a8070 }, tee(K) {
        const S = LaasSaare(K), G = () => K.G;
        K.pind(-5.6, -7.4, 5.6, 15.6, 0); K.pind(-3.2, -15.2, 4.6, -7.4, x => .15);
        S.kast(-5.6, -.2, -7.4, 5.6, 0, 15.6, 0x8a8478); S.kast(-3.2, -.2, -15.2, 4.6, .15, -7.4, 0x9a9080);
        // walls, the chancel arch and the pointed vaults
        for (const [a, b, c, d] of [[-6, -8, -5.6, 16], [5.6, -8, 6, 16], [-5.6, 15.6, 5.6, 16]]) S.kast(a, 0, b, c, 5, d, VA, true);
        for (const [a, b, c, d] of [[-3.6, -15.6, -3.2, -7.4], [4.6, -15.6, 5, -7.4], [-3.2, -15.6, 4.6, -15.2]]) S.kast(a, 0, b, c, 4.6, d, VA, true);
        for (const [a, c] of [[-5.6, -2.4], [3.8, 5.6]]) S.kast(a, 0, -8, c, 5, -7.4, VA, true); S.kast(-5.6, 5, -8, 5.6, 9, -7.4, VA);
        const volv = (x0, x1, z0, z1, y0, y1) => { const n = 10, y = t => y0 + (y1 - y0) * (1 - Math.pow(Math.abs(2 * t - 1), 1.8)), X = t => x0 + (x1 - x0) * t; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; S.nelik(i % 2 ? 0xe6e2d6 : 0xeae6da, [X(a), y(a), z0], [X(b), y(b), z0], [X(b), y(b), z1], [X(a), y(a), z1]); for (const z of [z0 + .02, z1 - .02]) S.nelik(VA, [X(a), y0, z], [X(b), y0, z], [X(b), y(b), z], [X(a), y(a), z]); } };
        volv(-5.6, 5.6, -7.4, 15.6, 5, 9); volv(-3.2, 4.6, -15.2, -7.95, 4.6, 7);
        for (const z of [.3, 7.9]) for (const x of [-5.45, 5.45]) { S.kast(x - .15, 0, z - .25, x + .15, 5, z + .25, KV, true); }
        // the paintings: my own red ochre figures on flaking plaster
        const maal = K.tex(512, 256, (g, W, H) => {
          g.fillStyle = '#e4dcc6'; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? '#d6ccb4' : '#eee8d8'; g.beginPath(); g.arc(K.rnd() * W, K.rnd() * H, 3 + K.rnd() * 16, 0, 7); g.fill(); }
          g.strokeStyle = g.fillStyle = '#9a4428'; g.lineWidth = 5; g.lineCap = 'round';
          const kuju = (x, y, s, tiib) => { g.beginPath(); g.arc(x, y, 12 * s, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 24 * s, y + 90 * s); g.lineTo(x - 8 * s, y + 16 * s); g.lineTo(x + 8 * s, y + 16 * s); g.lineTo(x + 24 * s, y + 90 * s); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(x - 8 * s, y + 28 * s); g.lineTo(x - 30 * s, y + 50 * s); g.moveTo(x + 8 * s, y + 28 * s); g.lineTo(x + 30 * s, y + 40 * s); if (tiib) for (const d of [-1, 1]) { g.moveTo(x + d * 12 * s, y + 20 * s); g.quadraticCurveTo(x + d * 56 * s, y - 14 * s, x + d * 44 * s, y + 58 * s); } g.stroke(); };
          kuju(256, 40, 1.5, 1); kuju(110, 90, 1, 0); kuju(400, 90, 1, 0); kuju(45, 120, .8, 0);
          g.beginPath(); g.moveTo(286, 120); g.lineTo(350, 110); g.moveTo(295, 140); g.arc(285, 140, 10, 0, PI); g.moveTo(361, 130); g.arc(351, 130, 10, 0, PI); g.stroke();
          for (const [x, y] of [[465, 185], [490, 140]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 12, y - 8); g.lineTo(x - 16, y - 28); g.lineTo(x - 2, y - 13); g.moveTo(x + 12, y - 8); g.lineTo(x + 16, y - 28); g.lineTo(x + 2, y - 13); g.moveTo(x, y + 14); g.lineTo(x - 10, y + 48); g.moveTo(x, y + 14); g.lineTo(x + 14, y + 45); g.stroke(); }
          g.lineWidth = 9; g.strokeRect(8, 8, W - 16, H - 16);
        });
        const pind = (w, h, x, y, z, a) => { const m = K.mesh(new T.PlaneGeometry(w, h), maal, x, y, z); m.rotation.y = a; };
        pind(5.6, 2.8, .2, 6.6, -7.36, 0); pind(5, 2.5, -5.57, 2.8, -3.6, PI / 2); pind(3.4, 1.7, 4.57, 2.6, -11.3, -PI / 2);
        // altar, pulpit, pews, candles
        S.kast(-.5, .15, -14.6, 1.9, 1.2, -13.7, KV, true); S.kast(-.6, 1.2, -14.7, 2, 1.3, -13.6, 0xf4f2ea); S.kast(0, 1.3, -14.65, 1.4, 3.4, -14.55, PU); S.kast(.62, 1.9, -14.53, .78, 3.1, -14.5, 0xd8b050); S.kast(.3, 2.6, -14.53, 1.1, 2.75, -14.5, 0xd8b050);
        S.toru(-4.6, 0, -6.2, .25, .25, 1.3, PU); S.toru(-4.6, 1.3, -6.2, .7, .75, 1, 0x7a4a2c, 8); K.ring(-4.6, -6.2, .8, 0, 2.5);
        for (let z = -2; z < 11; z += 1.7) for (const x of [-3.2, 3.2]) K.asi('kirikupink', x, z, PI, { w: 3 });
        K.iste(-2, -2, PI, { h: .46 });
        S.kast(3.9, 0, 12.9, 4.9, .9, 13.5, PU, true); const leegid = [];
        for (let i = 0; i < 6; i++) { S.toru(4 + i * .16, .9, 13.2, .03, .03, .22, 0xf4ecd0, 6); const m = K.mesh(new T.ConeGeometry(.028, .09, 6), new T.MeshBasicMaterial({ color: 0xffc040 }), 4 + i * .16, 1.17, 13.2); K.lahti(m); m.visible = i < 2; leegid.push(m); }
        const vaht = K.inimene({ x: 3.6, z: -5.6, a: -.6, nimi: 'giid Peeter', pose: 'seisab', jutt: ['vaata seina, seal on viimne kohus', 'lubja alt tulid välja', 'kes on kaalul, ei tea. mitte sina veel', 'siin räägime tasa'], look: { top: 0x3a3a44, hair: 0x8a8a8a, age: 58 } });
        K.tegu({ id: 'maal', x: -4.3, z: -3.6, r: 1.6, label: 'Vaata maalinguid', fn: () => { S.ytle('m', ['ingel kaalub hingi', 'sarvedega sell ootab kõrval', 'Kerb oleks kaalul raske', 'punane muld, seitsesada aastat']); S.korra('maal', 80, 'vaatasid Muhu seinamaale'); } });
        K.tegu({ id: 'kyynal', x: 4.4, z: 12.2, r: 1.4, label: 'Süüta küünal', on: () => leegid.some(m => !m.visible), fn: () => { leegid.find(m => !m.visible).visible = true; G().fx('pick'); S.ytle('k', ['oma kamba eest', 'et Opel käima läheks', 'Torja habeme terviseks'], G().P); S.korra('kyynal', 30, 'süütasid kirikus küünla'); } });
        K.tegu({ id: 'altar', x: .7, z: -12.6, r: 1.4, label: 'Vaata altarit', fn: () => G().say(vaht, 'vana kivi, uus linik', 2.4) });
        K.uks(-.5, 15.6, PI, { to: null, label: 'Mine välja' }); S.kast(-1.6, 0, 15.55, .6, 3, 15.6, PU); S.kast(-.54, 0, 15.53, -.46, 3, 15.55, KV);
        S.lopp();
      } }
    }, tapp: []
  });
}
