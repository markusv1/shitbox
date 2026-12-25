// Ruhnu puukirik (1644): the dark log church with its steep board roof and the low west tower with a baroque cap, joined to the stone church beside it; inside plain wood, pews with family marks, a painted pulpit. Quiet. Frame: +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KAT = 0x4a3a2c, TUME = 0x3a281a, PUU = 0x8a6440, VA = 0xd8d0bc;
  const palk = K => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => { for (let j = 0; j < 12; j++) { const q = r() * 16 - 8, y = j * 256 / 12; g.fillStyle = `rgb(${110 + q | 0},${78 + q | 0},${52 + q | 0})`; g.fillRect(0, y, 256, 22); g.fillStyle = '#2a1c12'; g.fillRect(0, y + 19, 256, 3); g.fillStyle = 'rgba(255,225,180,.16)'; g.fillRect(0, y + 2, 256, 4); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(30,16,8,.3)'; g.fillRect(r() * 240, y + 6 + r() * 10, 8 + r() * 30, 1.5); } } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  const uv = (w, h) => [[0, 0], [w / 4, 0], [w / 4, h / 4], [0, h / 4]];
  // a log wall face from (ax, az) to (bx, bz), seen from the side n
  const tahk = (P, m, ax, az, bx, bz, y0, y1, n) => P.nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], n, uv(Math.hypot(bx - ax, bz - az), y1 - y0));
  const uks = (P, x, z, a) => { LAAS_K.kaar(P, TUME, x, 0, z, a, 1.5, 2.3, .03, .12); LAAS_K.kaar(P, PUU, x, 0, z, a, 1.2, 2.15, .07, .1); };
  const aken = (P, x, y, z, a, w = .8, h = 1.3) => LAAS_K.aken(P, x, y, z, a, w, h, VA, 0x3a5468);
  Koht({
    id: 'ruhnu_puukirik', nimi: 'Ruhnu puukirik', x: -86919.4, z: 180599.2, a: 0, r: 28, kaugus: 600, etak: [489127], takso: [-86954, 180593, 0],
    valis(K) {
      const P = LAAS_K.pliiats(K), m = palk(K), rist = LAAS_M.rist;
      for (const [ax, az, bx, bz, n] of [[-6.8, 3.8, 6.8, 3.8, [0, 0, 1]], [6.8, -4, -6.8, -4, [0, 0, -1]], [-6.8, -4, -6.8, 3.8, [-1, 0, 0]], [6.8, 3.8, 9, 1.8, [1, 0, 1]], [9, 1.8, 9, -2, [1, 0, 0]], [9, -2, 6.8, -4, [1, 0, -1]]]) tahk(P, m, ax, az, bx, bz, -.8, 4, n);
      LAAS_K.katus(P, -6.8, -4, 6.8, 3.8, 4, 10, KAT, m, .45);
      for (const [a, b] of [[[6.8, 3.8], [9, 1.8]], [[9, 1.8], [9, -2]], [[9, -2], [6.8, -4]]]) P.kolm(KAT, [a[0] + .2, 3.9, a[1]], [b[0] + .2, 3.9, b[1]], [6.8, 8, -.1], [1, 1, 0]);
      P.kolm(KAT, [6.8, 3.9, 3.8], [7.1, 3.9, 3.8], [6.8, 8, -.1], [0, 1, 1]); P.kolm(KAT, [6.8, 3.9, -4], [7.1, 3.9, -4], [6.8, 8, -.1], [0, 1, -1]);
      K.takista(-6.8, -2, -4, 6.8, 5, 3.8); K.takista(6.8, -2, -3.2, 8, 5, 3); K.takista(8, -2, -2.2, 9, 5, 2);
      // the west tower: log foot, boarded belfry, an onion-like cap and a thin spire
      for (const [ax, az, bx, bz, n] of [[-9.3, 1.2, -6.8, 1.2, [0, 0, 1]], [-6.8, -2.6, -9.3, -2.6, [0, 0, -1]], [-9.3, -2.6, -9.3, 1.2, [-1, 0, 0]]]) tahk(P, m, ax, az, bx, bz, -.8, 5, n);
      K.takista(-9.3, -2, -2.6, -6.8, 8, 1.2);
      P.kast(KAT, -9.55, 5, -2.85, -6.55, 5.3, 1.45); P.kast(0x6a4a30, -9, 5.3, -2.3, -7.1, 7.4, .9);
      for (const [x, z, a] of [[-9.02, -.7, -H2], [-8.05, .92, 0], [-8.05, -2.32, PI]]) LAAS_K.kaar(P, TUME, x, 5.6, z, a, .7, 1.4, .03);
      P.toru(KAT, -8.05, 7.4, -.7, 1.7, 1.1, .5, 8, PI / 8); P.toru(KAT, -8.05, 7.9, -.7, 1.1, 1.35, .6, 8, PI / 8); P.toru(KAT, -8.05, 8.5, -.7, 1.35, .45, .9, 8, PI / 8); P.toru(0x6a4a30, -8.05, 9.4, -.7, .45, .45, .9, 8, PI / 8); P.toru(KAT, -8.05, 10.3, -.7, .62, 0, 1.9, 8, PI / 8); rist(P, -8.05, 12.1, -.7, .8);
      uks(P, -9.3, -.7, -H2);
      for (const x of [-4, 0, 4]) { aken(P, x, 1.5, 3.8, 0); } aken(P, 9, 1.6, -.1, H2, .9, 1.5);
      P.lopp();
      K.uks(-9.45, -.7, -H2, { to: 'kirik', label: 'Astu vaikselt sisse', w: 1.5 });
      K.tegu({ id: 'palgid', x: 0, z: 5, r: 2.2, label: 'Katsu vana seina', fn: () => { const g = K.G, n = K.o.sein = (K.o.sein || 0) + 1; g.say(g.P, ['soe puu', 'peaaegu neli sajandit', 'siin räägime vaikselt'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'katsusid Eesti vanimat puumaja'); } });
      K.asi('pink', 3, 7.5, PI); K.iste(3, 7.5, PI, { h: .45 });
    },
    sees: {
      kirik: { h: 5, valgus: { taevas: 0xfff0d8, maa: 0x7a6248 }, tee(K) {
        const P = LAAS_K.pliiats(K), m = palk(K), o = K.o, G = () => K.G, X0 = -6.4, X1 = 8, Z0 = -3.6, Z1 = 3.4, H = 4.2, tk = (a, b, c, d, h = 4) => K.takista(a, 0, b, c, h, d);
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 20; i++) { const a = X0 + i * .72, b = a + .72; P.nel(i % 2 ? 0x8d6b48 : 0x7e5e3e, [a, 0, Z0], [b, 0, Z0], [b, 0, Z1], [a, 0, Z1], [0, 1, 0]); P.nel(i % 2 ? 0x9a7650 : 0x8c6a46, [a, H, Z0], [b, H, Z0], [b, H, Z1], [a, H, Z1], [0, -1, 0]); }
        tahk(P, m, X0, Z0, X1, Z0, 0, H, [0, 0, 1]); tahk(P, m, X0, Z1, X1, Z1, 0, H, [0, 0, -1]); tahk(P, m, X0, Z0, X0, Z1, 0, H, [1, 0, 0]); tahk(P, m, X1, Z0, X1, Z1, 0, H, [-1, 0, 0]);
        tk(X0 - .4, Z0 - .4, X1 + .4, Z0); tk(X0 - .4, Z1, X1 + .4, Z1 + .4); tk(X0 - .4, Z0, X0, Z1); tk(X1, Z0, X1 + .4, Z1);
        for (let x = -4; x < 7; x += 3.2) P.kast(TUME, x - .12, H - .25, Z0, x + .12, H, Z1);
        for (const x of [-4, 0, 4]) { aken(P, x, 1.5, Z1, PI); aken(P, x, 1.5, Z0, 0); }
        // altar, its carved board and two candles
        P.kast(VA, 6.7, 0, -1.1, 7.4, 1, .9); P.kast(TUME, 7.75, 1, -1.2, 7.95, 3.2, 1); P.kast(PUU, 7.68, 1.4, -.8, 7.76, 2.8, .6); LAAS_M.rist(P, 7.62, 1.5, -.1, 1.1, 0xc9a03a); tk(6.6, -1.3, X1, 1.1, 1.8);
        for (const z of [-.8, .6]) { P.toru(0xf4eede, 6.9, 1, z, .04, .04, .3, 6); P.toru(0xffe9a0, 6.9, 1.3, z, .035, 0, .14, 5); }
        // the painted pulpit by the north wall
        { const x = 4.8, z = -2.8; P.toru(TUME, x, 0, z, .25, .2, 1.2, 7); P.toru(0x35605a, x, 1.2, z, .7, .7, 1, 8, PI / 8); P.toru(0xc9a03a, x, 2.2, z, .76, .76, .1, 8, PI / 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(i % 2 ? 0x8a2a24 : VA, x + Math.sin(a) * .66, 1.45, z + Math.cos(a) * .66, .12, .12, .5, 6); } K.ring(x, z, .75, 0, 3); }
        // the gallery on two posts at the west end
        P.kast(PUU, X0, 2.7, Z0, X0 + 1.6, 2.85, Z1); P.kast(TUME, X0 + 1.5, 2.85, Z0, X0 + 1.6, 3.6, Z1); for (const z of [-1.7, 1.5]) { P.kast(TUME, X0 + 1.45, 0, z - .08, X0 + 1.62, 2.7, z + .08); tk(X0 + 1.4, z - .12, X0 + 1.68, z + .12); }
        // closed pews, a family mark burnt on every end board
        const pk = []; for (const x of [-2.4, -1, .4, 1.8, 3.2]) for (const z of [-2.35, 2.15]) { pk.push([x, z, H2]); P.kast(TUME, x - .3, 0, z < 0 ? z + 1.22 : z - 1.3, x + .3, 1.15, z < 0 ? z + 1.3 : z - 1.22); const e = z < 0 ? z + 1.31 : z - 1.31, s = z < 0 ? 1 : -1, l = (a, b, c, d) => P.nel(VA, [x + a - .015, b, e], [x + a + .015, b, e], [x + c + .015, d, e], [x + c - .015, d, e], [0, 0, s]); l(0, .65, 0, 1); l(0, 1, x % 1 ? -.12 : .12, .86); l(x % 1 ? .1 : -.1, .72, 0, .82); }
        K.kobar('kirikupink', pk, { w: 2.4, col: 0x7a5434 });
        K.iste(3.2, 1.5, H2, { h: .45 }); K.iste(.4, -1.7, H2, { h: .45 });
        K.uks(X0 + .15, -.1, H2, { to: null, label: 'Mine välja', w: 1.4 });
        // a candle stand by the door
        const sx = -3.8, sz = 2.9; P.kast(0x2c2c30, sx - .05, 0, sz - .05, sx + .05, 1, sz + .05); P.kast(0x2c2c30, sx - .35, 1, sz - .2, sx + .35, 1.05, sz + .2); tk(sx - .4, sz - .25, sx + .4, sz + .25, 1.2);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(sx, 1.25, sz); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        P.lopp(); K.valgus(-1, 3.4, 0, 0xfff0d4, 8, 18); K.valgus(6, 3, 0, 0xffe2b0, 6, 9);
        const naine = K.inimene({ x: 5.4, z: 1.9, a: -H2 - .3, nimi: 'giid Linda', pose: 'seisab', jutt: ['see on Eesti vanim puuehitis', 'palgid raiuti siinsamas saarel', 'märk pingi otsas näitas pere kohta', 'kõrval on uuem, kivist kirik', 'räägime tasa'], look: { top: 0x2a3a5a, hair: 0x7a5a3a, age: 49, female: 1 } });
        K.tegu({ id: 'kuunal', x: sx, z: sz - 1, r: 1.3, label: 'Süüta küünal', fn: () => { const g = G(); leek.visible = true; g.say(g.P, K.pick(['merel olijatele', 'kodustele', 'poiste eest']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünla'); } } });
        K.tegu({ id: 'margid', x: -3.4, z: -.1, r: 1.3, label: 'Vaata peremärke', fn: () => { const g = G(), n = o.mark = (o.mark || 0) + 1; g.say(naine, ['igal perel oma märk', 'sama märk oli ka paadil ja kirvel', 'kirjutada polnud vaja, märk ütles'][(n - 1) % 3], 2.8); if (n == 1) g.add(40, 'uurisid peremärke'); } });
      } }
    }
  });
}
