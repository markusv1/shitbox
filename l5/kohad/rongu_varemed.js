// Rõngu vasallilinnuse varemed: the one surviving wall of the little castle on its park hill, red brick and fieldstone, two stout ends with wooden caps, a long plank roof on top, the arched gate, stumps of the other walls. Frame: the wall along x, +z outward to the north-east.
{
  const PI = Math.PI, H2 = PI / 2, X = 89094, Z = 139921, A = 2.356;
  let MK;
  Koht({
    id: 'rongu_varemed', nimi: 'Rõngu linnuse varemed', x: X, z: Z, a: A, r: 30, kaugus: 350, etak: [], takso: [89079, 140008, 1.67],
    valis(K) {
      const TK = TartuKirik, T = THREE, P = TK.Pliiats(K), maa = TK.koht(X, Z, A);
      if (!MK) {
        let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
        MK = K.tex(512, 512, g => {
          g.fillStyle = '#b4a48c'; g.fillRect(0, 0, 512, 512);
          for (let j = 0; j < 32; j++) for (let x = -r() * 20; x < 512;) { const w = 20 + r() * 14; g.fillStyle = ['#a8543a', '#b8623f', '#94482f', '#c07a50', '#a05c44'][(r() * 5) | 0]; g.fillRect(x, j * 16 + 1, w - 2, 13); x += w; }
          for (let i = 0; i < 110; i++) { const x = r() * 470 + 20, y = r() * 470 + 20, q = 8 + r() * 20; g.fillStyle = ['#9a8e84', '#b09a8a', '#8a807a', '#a87868', '#c0b0a0'][(r() * 5) | 0]; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * PI * 2, d = q * (.7 + r() * .45); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * .8); } g.fill(); }
        });
        MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.color = new T.Color(0xc8c0bc);
      }
      const PUU = 0x6a4a32, KAT = 0x4a3426, MU = 0x1c1816;
      const muur = (pts, z0, z1, solid = true) => {
        for (let i = 0; i + 1 < pts.length; i++) {
          const [x0, h0] = pts[i], [x1, h1] = pts[i + 1], g0 = Math.min(maa(x0, z0), maa(x0, z1)) - .6, g1 = Math.min(maa(x1, z0), maa(x1, z1)) - .6, u = (x, y) => [x / 4, y / 4];
          P.nel(MK, [x0, g0, z1], [x1, g1, z1], [x1, h1, z1], [x0, h0, z1], [u(x0, g0), u(x1, g1), u(x1, h1), u(x0, h0)]);
          P.nel(MK, [x1, g1, z0], [x0, g0, z0], [x0, h0, z0], [x1, h1, z0], [u(x1, g1), u(x0, g0), u(x0, h0), u(x1, h1)]);
          P.nel(MK, [x0, h0, z1], [x1, h1, z1], [x1, h1, z0], [x0, h0, z0]);
          if (solid) K.takista(x0, g0 - 1, z0, x1, Math.max(h0, h1), z1);
        }
        for (const [[x, h], q] of [[pts[0], -1], [pts[pts.length - 1], 1]]) { const g = Math.min(maa(x, z0), maa(x, z1)) - .6; q < 0 ? P.nel(MK, [x, g, z0], [x, g, z1], [x, h, z1], [x, h, z0]) : P.nel(MK, [x, g, z1], [x, g, z0], [x, h, z0], [x, h, z1]); }
      };
      muur([[-12, 8.4], [-10.6, 9.6], [-8.4, 9.4], [-7.6, 7.4]], -1.6, 1.4);
      muur([[-7.6, 7.2], [-5, 7.4], [-2.2, 7], [-1.4, 7.2]], -.9, .9);
      muur([[2.2, 7.2], [3.4, 7.6], [5.6, 6.8], [7.4, 7.3]], -.9, .9);
      muur([[7.4, 7.6], [8.6, 9], [10.4, 8.8], [12, 6.2], [13, 3.4]], -1.5, 1.3);
      { const g = maa(.4, 0), R = 1.8, y = g + 2.7, c = .4; for (let i = 0; i < 8; i++) { const a = PI - i / 8 * PI, b = PI - (i + 1) / 8 * PI, x0 = c + Math.cos(a) * R, x1 = c + Math.cos(b) * R, y0 = y + Math.sin(a) * R, y1 = y + Math.sin(b) * R; for (const [z, s] of [[.9, 1], [-.9, -1]]) { const l = [[x0, y0, z], [x1, y1, z], [x1, 7.1, z], [x0, 7.1, z]]; s > 0 ? P.nel(MK, ...l) : P.nel(MK, l[1], l[0], l[3], l[2]); } P.nel(MK, [x0, y0, -.9], [x1, y1, -.9], [x1, y1, .9], [x0, y0, .9]); P.nel(0xc4704a, [x0, y0, .93], [x1, y1, .93], [c + Math.cos(b) * R * 1.18, y + Math.sin(b) * R * 1.18, .93], [c + Math.cos(a) * R * 1.18, y + Math.sin(a) * R * 1.18, .93]); } P.nel(MK, [c - R, 7.1, .9], [c + R, 7.1, .9], [c + R, 7.1, -.9], [c - R, 7.1, -.9]); K.takista(c - R, g + 4.4, -.9, c + R, 7.2, .9); }
      for (const z of [.9, -.9]) for (const [x, y, w, h] of [[-5.6, 4.6, .9, 1.3], [-3.4, 4.6, .9, 1.3], [4.6, 3.8, .7, 1.1], [-4.5, 1.7, .6, .8], [5.6, 5.2, .5, .7]]) { const g = maa(x, 0), zz = z * 1.02; TK.kuju(P, 0xb06a48, null, x, g + y - .12, zz, z > 0 ? 0 : PI, w + .3, h + .25, .01, 0); TK.kuju(P, MU, null, x, g + y, zz, z > 0 ? 0 : PI, w, h, .03, 0); }
      for (let x = -7.4; x < 7.6; x += 1.85) for (const z of [-.95, .95]) P.kast(PUU, x - .09, 6.6, z - .09, x + .09, 9.1, z + .09);
      for (const s of [-1, 1]) { const a = [-7.9, 8.85, s * 1.55], b = [7.9, 8.85, s * 1.55], c = [7.9, 9.55, 0], d = [-7.9, 9.55, 0]; s > 0 ? P.nel(KAT, a, b, c, d) : P.nel(KAT, b, a, d, c); s > 0 ? P.nel(PUU, b, a, d, c) : P.nel(PUU, a, b, c, d); }
      for (const [x, y] of [[-10, 9.55], [9.5, 8.95]]) { P.kast(PUU, x - 1.2, y - .1, -1.2, x + 1.2, y + .5, 1.2); P.toru(KAT, x, y + .5, 0, 2.3, 0, 1.5, 4, PI / 4); }
      muur([[-13.4, maa(-13, -7) + 2.6], [-12.4, maa(-13, -7) + 1.8]], -9, -5);
      muur([[10.6, maa(11, -10) + 1.3], [12, maa(11, -10) + 2.2]], -13, -8);
      muur([[3, maa(4, 5) + 1.5], [4.4, maa(4, 5) + .9]], 1.4, 4.2);
      for (let i = 0; i < 40; i++) { const k = i % 14, x = i < 14 ? -13 : i < 28 ? 13 : -13 + (i - 28) * 2.2, z = i < 28 ? -10 - k * 1.5 : -30, g = maa(x, z), s = .25 + K.rnd() * .35; P.toru([0x8a807a, 0x9a8e84, 0x946a5a][i % 3], x, g - .15, z, s * 1.3, s, s * .7 + .15, 7, i); if (s > .42) K.ring(x, z, s, g - 1, g + s); }
      P.lopp();
      K.asi('tartu_infotahvel', 6, 8, -.2, { y: maa(6, 8) });
      { const x = -6, z = 7, g = maa(x, z); K.box(x - 1, g - .3, z - .25, x + 1, g + .45, z + .25, K.mat(PUU)); K.iste(x, z + .02, 0, { h: .45, y: g }); }
      const taat = K.inimene({ x: 4, z: 9.5, a: -.3, y: maa(4, 9.5), nimi: 'koduloolane Arvi', jutt: ['ordumeistri vägi tuli siia', 'see müür on viimane püsti', 'väravatornis oli kunagi kabel', 'katus peal, et vihm ei sööks', 'mõisast on veel vähem järel', 'jõgi on all, ära veere'], look: { top: 0x5a5040, hair: 0xd0d0d0, glasses: 1, age: 69 } });
      const tg = (id, x, z, label, fn, r = 1.6) => TK.tegu(K, id, x, z, label, fn, r, maa(x, z));
      tg('tahvel', 6, 9, 'Loe tahvlit', () => { const n = K.o.tahvel = (K.o.tahvel || 0) + 1; K.G.say(K.G.P, ['linnus, umbes 1340', 'kirdesein jäi alles', 'jesuiidid lasid õhku', 'pikk tekst, piisab'][(n - 1) % 4], 2.6); TK.punkt(K, 'th', 40, 'lugesid linnuse tahvlit'); });
      tg('kaja', .4, 0, 'Hõika väravas', () => { const g = K.G; g.say(g.P, 'HEI RÜÜTLID', 1.6); TK.hiljem(K, 1.8, () => g.toast('...üütlid')); TK.hiljem(K, 3, () => g.say(taat, 'nad on lõunal', 2.4)); TK.punkt(K, 'hk', 50, 'hõikasid rüütleid'); });
      tg('koputa', -4, 1.8, 'Koputa müüri', () => { K.G.say(K.G.P, K.pick(['tellis ja kivi', 'seisab veel küll', 'ei kõigu ka Torja all']), 2.2); TK.punkt(K, 'kp', 30, 'proovisid müüri'); });
      tg('munt', -11, -13, 'Otsi vana münti', () => { const n = K.o.munt = (K.o.munt || 0) + 1; TK.heli(K, n == 3 ? 'klirin' : 'sammud'); K.G.say(K.G.P, ['ainult käbi', 'pudelikork', 'OI MÜNT'][Math.min(2, n - 1)], 2.2); if (n == 3) { TK.punkt(K, 'mn', 90, 'leidsid vana mündi'); TK.hiljem(K, 2.3, () => K.G.say(taat, 'pane tagasi, see on ajalugu', 2.6)); } });
    }, tapp: []
  });
}
