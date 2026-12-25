// Häädemeeste: the Orthodox church of the Transfiguration (1872, the house of the map stays), candles and an iconostasis inside; a sign points to the Lutheran church a kilometre off. Frame: the middle of the hall, +x east, the door at -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, L = 12, W = 5.2, H = 6, KU = 0xd0a83c, TU = 0x4a2c18;
  Koht({
    id: 'haademeeste_kirik', nimi: 'Häädemeeste kirik', x: -13160, z: 151040.2, a: -.227, r: 30, kaugus: 300, etak: [112443], jata: true, takso: [-13200, 151030, 1.57],
    valis(K) {
      const y = LAAS_E.maa(K);
      K.uks(-L - .3, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      LAAS_E.silt(K, '← MIHKLI KIRIK 1 km', -L - 4, y(-L - 4, -4), -4, -H2, 2.6);
      K.asi('laas_kivirist', -L - 2, 6.5, H2, { y: y(-L - 2, 6.5) - .15 });
      K.inimene({ x: -L - 3, z: 3.2, a: -H2 - .5, y: y(-L - 3, 3.2), nimi: 'kirikuvaht Nikolai', pose: 'seisab', jutt: ['teine kirik on luteri oma. käime üksteisel külas', 'sibul on katusel, mitte supis', 'kaks kirikut ja üks pood. paras', 'müts võta ukse peal peast'], look: { top: 0x2e3038, hair: 0xbbbbbb, age: 70 } });
    },
    sees: { kirik: { h: H + 2, valgus: { taevas: 0xfff2dc, maa: 0x8a7458 }, tee(K) {
      const G = () => K.G, sein = K.mat(0xf0e8d4, { emissive: 0x2a2720 }), tk = (x0, z0, x1, z1, h = H) => K.takista(x0, 0, z0, x1, h, z1);
      K.pind(-L, -W, L, W, 0);
      for (let i = 0; i < 12; i++) K.box(-L + i * 2, -.1, -W, -L + 2 + i * 2, 0, W, K.mat(i % 2 ? 0x8d6b48 : 0x84643f), false);
      K.box(-L - .2, 0, -W - .2, L + .2, H, -W, sein); K.box(-L - .2, 0, W, L + .2, H, W + .2, sein); K.box(-L - .2, 0, -W, -L, H, W, sein); K.box(L, 0, -W, L + .2, H, W, sein); K.box(-L, H, -W, L, H + .15, W, K.mat(0x9ab4d0, { emissive: 0x243040 }), false);
      for (const s of [-1, 1]) for (const x of [-7, -2, 3]) { K.box(x - .7, 1.7, s * W - s * .04 - .03, x + .7, 4.2, s * W - s * .04 + .03, K.mat(0x8ab0cc, { emissive: 0x3a5064 }), false); K.box(x - .04, 1.7, s * W - s * .1 - .02, x + .04, 4.2, s * W - s * .1 + .02, K.mat(0xf4f0e4), false); K.box(x - .7, 3, s * W - s * .1 - .02, x + .7, 3.08, s * W - s * .1 + .02, K.mat(0xf4f0e4), false); }
      const ikoon = K.tex(512, 512, g => {
        g.fillStyle = '#6a3a1c'; g.fillRect(0, 0, 512, 512); let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
        const pilt = (x, y, w, h) => { g.fillStyle = '#d8b04a'; g.fillRect(x, y, w, h); g.fillStyle = '#e8c66a'; g.fillRect(x + 4, y + 4, w - 8, h - 8); const cx = x + w / 2; g.fillStyle = '#b88a28'; g.beginPath(); g.arc(cx, y + h * .3, w * .25, 0, 7); g.fill(); g.fillStyle = ['#8a2430', '#243c6e', '#2e5a40', '#5a2a58'][(r() * 4) | 0]; g.beginPath(); g.moveTo(cx - w * .34, y + h - 6); g.lineTo(cx - w * .18, y + h * .4); g.lineTo(cx + w * .18, y + h * .4); g.lineTo(cx + w * .34, y + h - 6); g.fill(); g.fillStyle = '#d8a882'; g.beginPath(); g.arc(cx, y + h * .3, w * .14, 0, 7); g.fill(); };
        for (let i = 0; i < 9; i++) pilt(8 + i * 56, 12, 48, 100); for (let i = 0; i < 7; i++) pilt(10 + i * 72, 132, 60, 130); for (let i = 0; i < 6; i++) if (i != 2 && i != 3) pilt(8 + i * 84, 290, 76, 212); pilt(180, 290, 72, 212); pilt(260, 290, 72, 212);
      });
      ikoon.emissive = new T.Color(0xffffff); ikoon.emissiveMap = ikoon.map; ikoon.emissiveIntensity = .15;
      const X = L - 4, p = new T.PlaneGeometry(W * 2, 5); K.mesh(p, ikoon, X - .02, 2.5, 0).rotation.y = -H2; K.box(X, 0, -W, X + .2, 5, W, K.mat(TU)); K.box(X - .1, 5, -W, X + .2, 5.25, W, K.mat(KU), false);
      K.box(X - .08, 5.25, -.06, X + .04, 6, .06, K.mat(KU), false); K.box(X - .08, 5.65, -.3, X + .04, 5.77, .3, K.mat(KU), false);
      K.box(X - 1, 0, -W, X, .18, W, K.mat(0x8f2e2c), false); K.box(-L + .4, .001, -.8, X - 1, .015, .8, K.mat(0x8f2e2c), false);
      // chandelier and candle stands
      K.box(-1.03, 4, -.03, -.97, H, .03, K.mat(0x8a6a2a), false); const ring = K.mesh(new T.TorusGeometry(.8, .05, 6, 20), K.mat(KU), -1, 4, 0); ring.rotation.x = H2;
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(K.cyl(.03, .03, .25, 5), K.mat(0xfff2c8, { emissive: 0x776030 }), -1 + Math.cos(a) * .8, 4.15, Math.sin(a) * .8); }
      const leegid = [];
      for (const s of [-1, 1]) { const z = s * 2.6, x = X - 1.8; K.mesh(K.cyl(.06, .18, 1, 8), K.mat(KU), x, .5, z); K.mesh(K.cyl(.45, .4, .1, 12), K.mat(KU), x, 1.04, z); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .08 + (i % 3) * .12, cx = x + Math.cos(a) * q, cz = z + Math.sin(a) * q; K.mesh(K.cyl(.012, .012, .25, 4), K.mat(0xe8c86a), cx, 1.2, cz); if (i % 3 != 1 || (s > 0 && K.o.kuunal)) { const l = K.mesh(new T.ConeGeometry(.025, .08, 5), K.mat(0xffd060, { emissive: 0xffa020 }), cx, 1.37, cz); K.lahti(l); leegid.push(l); } } K.ring(x, z, .45, 0, 1.3); }
      K.tick((dt, t) => leegid.forEach((l, i) => l.scale.y = 1 + Math.sin(t * 4 + i) * .15));
      K.tegu({ id: 'kuunal', x: X - 2.6, z: 2.4, r: 1.4, label: 'Süüta küünal (1 €)', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'tasku on tühi', 2); g.say(g.P, K.pick(['poiste eest', 'et opel käima läheks', 'et vanaema ei pahandaks', 'kõigi eest. ka Torja']), 2.4); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid küünla'); } } });
      K.tegu({ id: 'ikoonid', x: X - 1.6, z: 0, r: 1.3, label: 'Vaata ikonostaasi', fn: () => { const g = G(), n = K.o.n = (K.o.n || 0) + 1; g.say(g.P, ['kolm korrust pilte. nagu album', 'kõik vaatavad otsa. istun sirgelt', 'kuld läigib. käed taskusse'][(n - 1) % 3], 2.6); } });
      for (const s of [-1, 1]) { for (const x of [-6, -3]) { K.box(x - 1, .4, s * (W - .55) - .22, x + 1, .5, s * (W - .55) + .22, K.mat(0x7a5432), false); for (const q of [-.85, .85]) K.box(x + q - .05, 0, s * (W - .55) - .18, x + q + .05, .4, s * (W - .55) + .18, K.mat(TU), false); tk(x - 1, s * (W - .55) - .22, x + 1, s * (W - .55) + .22, .5); } }
      K.iste(-4.5, W - 1, PI, { h: .5 });
      K.inimene({ x: 1.5, z: -3.6, a: H2, nimi: 'tädi Anna', pose: 'seisab', jutt: ['siin seistakse. pinki on ainult väsinutele', 'küünal enne, jutt pärast', 'su sõbrad on vaiksed v', 'kuppel on väljas, sees on lagi. ära otsi'], look: { top: 0x5a3a48, hair: 0xd0d0d0, age: 72 } });
      K.box(-L, 0, -.95, -L + .08, 2.8, .95, K.mat(TU), false); K.box(-L + .08, 0, -.02, -L + .1, 2.8, .02, K.mat(0x2a180c), false);
      K.uks(-L + .15, 0, H2, { to: null, label: 'Mine välja', w: 1.8 });
      K.valgus(-4, 4.5, 0, 0xfff0d4, 10, 22); K.valgus(X - 2, 3.5, 0, 0xffd890, 8, 12);
    } } }
  });
}
