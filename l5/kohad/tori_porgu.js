// Tori põrgu: the red sandstone outcrop on the bank of the Pärnu river with the cave where one shouts for the devil. Frame: the cave mouth, +z into the cliff (south), the river at -z.
{
  const T = THREE, PI = Math.PI, LIIV = [0xb0603a, 0xc0764a, 0x9c5030, 0xc48656, 0xd4a878, 0xa45834], X0 = -13, X1 = 9, SYG = 14, K1 = 5;
  const mira = (i, j) => { const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s) - .5; };
  const MAA = K => (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
  // a jagged wall from a to b, base on the ground, looking right of the way a -> b is walked from above
  const sein = (P, C, maa, ax, az, bx, bz, nx, nz, ylaf, jag, seeme) => {
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, bz - az) / 1.4)), M = 9, c = new T.Color();
    const v = (i, j) => { const u = i / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, y0 = maa(x, z) - 1.5, f = j / M, serv = i == 0 || i == n, lame = Math.abs(x) < 1.8 && !nx, out = serv || lame || !j || j == M ? 0 : (mira(i + seeme, j) + .5) * jag * (j % 3 == 1 ? 1 : .5); return [x + nx * out, y0 + (ylaf(x) - y0) * f + (serv || !j || j == M ? 0 : mira(j, i + seeme) * .3), z + nz * out]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < M; j++) { c.setHex(LIIV[(j * 5 + (mira((i + seeme) >> 1, j) > .15 ? 1 : 0)) % 6]).multiplyScalar(1 + mira(i + seeme, j + 40) * .2); const a = v(i, j), b = v(i + 1, j), d = v(i + 1, j + 1), e = v(i, j + 1); for (const p of [a, b, d, a, d, e]) { P.push(...p); C.push(c.r, c.g, c.b); } }
  };
  const vorm = (K, P, C) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, flatShading: true })); };
  const kalju = (K, maa) => {
    const P = [], C = [], yla = x => K1 + (Math.abs(x) < 2 ? 0 : Math.sin(x * .9) * .35);
    sein(P, C, maa, X0, 0, X1, 0, 0, -1, yla, .9, 1); sein(P, C, maa, X0, SYG, X0, 0, -1, 0, () => yla(X0), .7, 9); sein(P, C, maa, X1, 0, X1, SYG, 1, 0, () => yla(X1), .7, 17); sein(P, C, maa, X1, SYG, X0, SYG, 0, 1, yla, .2, 23);
    const roh = new T.Color(0x56703a);
    for (let x = X0; x < X1 - .01; x += 2) { const a = [x, yla(x), 0], b = [x + 2, yla(x + 2), 0], d = [x + 2, yla(x + 2), SYG], e = [x, yla(x), SYG]; for (const p of [a, b, d, a, d, e]) { P.push(...p); C.push(roh.r, roh.g, roh.b); } }
    vorm(K, P, C);
  };
  Koht({
    id: 'tori_porgu', nimi: 'Tori põrgu', x: 5639, z: 105120, a: 0, r: 30, kaugus: 350, takso: [5590, 105176, 1.57],
    valis(K) {
      const maa = MAA(K), o = K.o, G = () => K.G, M = c => K.mat(c), y = maa(0, -1);
      kalju(K, maa);
      K.takista(X0, -6, .02, X1, K1 + 3, SYG);
      // the mouth
      const must = M(0x120a06); { const m = K.mesh(new T.CircleGeometry(1.15, 14, 0, PI), must, 0, y + 1.35, -.08); m.rotation.y = PI; K.box(-1.15, y - .4, -.09, 1.15, y + 1.36, -.02, must, false); }
      for (let i = 0; i <= 8; i++) { const a = i / 8 * PI, m = K.mesh(new T.DodecahedronGeometry(.4 + mira(i, 2) * .2), M(LIIV[i % 6]), Math.cos(a) * 1.45, y + 1.35 + Math.sin(a) * 1.4, -.1); m.rotation.set(i, i * 2, 0); }
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) K.mesh(new T.DodecahedronGeometry(.5), M(LIIV[i + 1]), s * 1.55, y + .2 + i * .75, -.2);
      K.pind(-1.6, -2.6, 1.6, 0, (x, z) => Math.max(y, maa(x, z)));
      K.uks(0, -.35, PI, { to: 'koobas', label: 'Poe koopasse', w: 1.8, y });
      // junipers and pines on top, a fence along the edge
      for (let i = 0; i < 16; i++) { const x = X0 + 1 + (i * 7.3) % (X1 - X0 - 2), z = 2 + (i * 3.7) % (SYG - 3), h = 1 + (i % 4) * .5; K.mesh(new T.CylinderGeometry(.08, .12, .6, 5), M(0x5a4028), x, K1 + .3, z); K.mesh(new T.ConeGeometry(.5 + h * .2, h * 1.6, 6), M(i % 2 ? 0x2e4a2e : 0x3c5c34), x, K1 + .5 + h * .8, z); }
      for (let x = X0 + .5; x < X1; x += 2) K.box(x - .06, K1 - .4, .7, x + .06, K1 + 1.2, .82, M(0x5a4430), false); K.box(X0 + .5, K1 + .9, .73, X1 - .5, K1 + .99, .79, M(0x8a6a44), false);
      // the sign
      { const x = 4.2, z = -2.6, yy = maa(x, z); for (const u of [-.8, .8]) K.box(x + u - .06, yy - .3, z - .06, x + u + .06, yy + 1.9, z + .06, M(0x4a3420), false); const s = K.silt('TORI PÕRGU', 2, .65, { bg: '#e8dcc0', fg: '#8a1c10' }); s.position.set(x, yy + 1.45, z - .08); s.rotation.y = PI; K.g.add(s); const b = K.silt('TORI PÕRGU', 2, .65, { bg: '#e8dcc0', fg: '#8a1c10' }); b.position.set(x, yy + 1.45, z + .08); K.g.add(b); K.takista(x - .9, yy - .3, z - .1, x + .9, yy + 1.9, z + .1); }
      const memm = K.inimene({ x: -4.4, z: -2.4, y: maa(-4.4, -2.4), a: 2.7, nimi: 'memm Leena', pose: 'seisab', jutt: ['vanarahvas ütles, siin elab vanapagan', 'karju kõvasti, ta on kurt', 'mina ei lähe, mul on puhtad kingad', 'liivakivi, ära nimesid kraabi', 'jõgi on sügav, ära lolluse tee'], look: { top: 0x6a2a3a, skirt: 1, hair: 0xd8d8d8, age: 78, female: 1 } });
      K.tegu({ id: 'huik', x: -2, z: -3.4, y: maa(-2, -3.4), r: 2, label: 'Hüüa kuradit', fn: () => { const g = G(), n = o.huik = (o.huik || 0) + 1; g.say(g.P, ['KURAT, TULE VÄLJA', 'HEI, SARVILINE', 'ÕLU ON VÄLJAS'][(n - 1) % 3], 2); g.hiljem?.(2, () => g.toast(['välja... välja...', 'viline... viline...', 'kus õlu... kus õlu...'][(n - 1) % 3])); if (n == 1) g.add(60, 'hüüdsid põrgu ukse ees'); if (n == 3) g.hiljem?.(3.8, () => g.say(memm, 'nüüd ta kuulis', 2.4)); } });
      K.tegu({ id: 'jogi', x: 6, z: -5, y: maa(6, -5), r: 2, label: 'Vaata jõge', fn: () => { const g = G(); g.say(g.P, K.pick(['Pärnu jõgi. lai raisk', 'kala hüppas. või saabas', 'siit ei hüppa keegi']), 2.6); } });
    },
    kauge(K) { World.ground(5639, 105120); kalju(K, MAA(K)); },
    sees: {
      koobas: { h: 3.4, valgus: { taevas: 0x806050, maa: 0x40241a, jou: .7 }, tee(K) {
        const o = K.o, G = () => K.G, M = c => K.mat(c);
        K.pind(-3.6, -.2, 3.6, 12, 0);
        K.box(-3.8, -.3, -.4, 3.8, 0, 12.2, M(0x8a5a3a), false); K.box(-3.8, 3.3, -.4, 3.8, 3.6, 12.2, M(0x4a2a1a), false);
        K.box(-4, 0, -.6, 4, 3.4, -.3, M(0x6a3a24)); K.box(-4, 0, 12, 4, 3.4, 12.4, M(0x7a4028)); for (const s of [-1, 1]) K.box(s < 0 ? -4 : 3.6, 0, -.4, s < 0 ? -3.6 : 4, 3.4, 12.2, M(0x9c5232));
        for (let i = 0; i < 52; i++) { const s = i % 2 ? 1 : -1, z = mira(i, 1) * 11 + 6, h = (mira(i, 2) + .5) * 3.1, m = K.mesh(new T.DodecahedronGeometry(.45 + mira(i, 3) * .3).scale(.45, 1, 1.4), M([0x8a4a2a, 0x9c5a36, 0x7a3e24][i % 3]), s * 3.55, h, z); m.rotation.set(i * .7, 0, 0); }
        for (let i = 0; i < 18; i++) { const m = K.mesh(new T.ConeGeometry(.18, .5 + mira(i, 5) * .4, 6), M(0x9c5232), mira(i, 6) * 6, 3.1, mira(i, 7) * 10 + 6); m.rotation.x = PI; }
        K.box(-.75, 0, -.31, .75, 2.1, -.27, M(0xc8e0e8), false); K.uks(0, -.1, 0, { to: null, label: 'Poe välja', w: 1.5 });
        // the niche at the back
        const must = M(0x100806); K.mesh(new T.CircleGeometry(1.2, 9, 0, PI), must, 0, 1.3, 11.97).rotation.y = PI; K.box(-1.2, 0, 11.96, 1.2, 1.3, 11.99, must, false);
        K.box(-2.9, 0, 6.4, -1.9, .45, 8.4, M(0x7a4a30)); K.iste(-2.2, 7.4, PI / 2, { h: .45 });
        const leek = new T.MeshBasicMaterial({ color: 0xffb040 });
        for (const [x, z] of [[-2.9, 3], [2.9, 5], [-2.8, 10.4], [2.8, 10.4]]) { K.box(x - .25, 0, z - .25, x + .25, .6, z + .25, M(0x6a4a30)); K.mesh(new T.CylinderGeometry(.05, .05, .24, 8), M(0xf0e8d0), x, .72, z); K.mesh(new T.ConeGeometry(.045, .15, 6), leek, x, .92, z); }
        K.valgus(-2.4, 1.6, 3, 0xffb060, 5, 8); K.valgus(2.4, 1.6, 7, 0xffa050, 5, 8); const punane = K.valgus(0, 1.6, 10.4, 0xff3010, 2, 7);
        const kurat = new T.Group(), ob = (geo, m, x, y, z) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); kurat.add(q); return q; }, nahk = M(0x8a1c10), silm = new T.MeshBasicMaterial({ color: 0xffd020 });
        ob(new T.CylinderGeometry(.28, .55, 1.3, 9), nahk, 0, .65, 0); ob(new T.SphereGeometry(.34, 10, 8), nahk, 0, 1.55, 0);
        for (const s of [-1, 1]) { ob(new T.ConeGeometry(.09, .42, 6), M(0xe8dcc0), s * .22, 1.95, 0).rotation.z = -s * .45; ob(new T.SphereGeometry(.065, 8, 6), silm, s * .13, 1.62, -.3); ob(new T.ConeGeometry(.08, .28, 5), nahk, s * .36, 1.6, 0).rotation.z = -s * 1.4; ob(new T.BoxGeometry(.14, .7, .14), nahk, s * .48, .95, -.05).rotation.z = s * .35; }
        ob(new T.ConeGeometry(.07, .2, 5), M(0x140c08), 0, 1.3, -.24).rotation.x = PI; ob(new T.BoxGeometry(.05, .7, .05), M(0x3a3a40), .68, 1, -.15); ob(new T.BoxGeometry(.3, .05, .05), M(0x3a3a40), .68, 1.36, -.15); for (const u of [-.13, 0, .13]) ob(new T.BoxGeometry(.04, .25, .04), M(0x3a3a40), .68 + u, 1.5, -.15);
        kurat.position.set(0, -2.6, 11.4); kurat.visible = false; K.g.add(kurat); K.lahti(kurat);
        let valjas = 0; K.tick((dt, t) => { valjas = Math.max(0, valjas - dt); const siht = valjas ? 0 : -2.6; kurat.position.y += (siht - kurat.position.y) * Math.min(1, dt * 1.6); kurat.visible = kurat.position.y > -2.3; if (punane?.intensity !== undefined) punane.intensity = valjas ? 6 + Math.sin(t * 2.5) * 1.5 : 1.5; });
        const vanapagan = (tekst, sek = 2.8) => { const g = G(); g.toast('vanapagan: ' + tekst); };
        K.tegu({ id: 'karju', x: 0, z: 7.6, r: 2.2, label: 'Hüüa kuradit', fn: () => { const g = G(), n = o.karju = (o.karju || 0) + 1; if (n < 3) { g.say(g.P, n == 1 ? 'KURAAAT' : 'TULE VÄLJA, ARGPÜKS', 1.8); g.hiljem?.(1.8, () => g.toast(n == 1 ? 'aat... aat...' : 'püks... püks...')); } else { g.say(g.P, K.pick(['KURAT, KUS SA OLED', 'TULE, TEEME NAPSU', 'SARVED VÄLJA']), 1.8); valjas = 12; g.hiljem?.(1.8, () => vanapagan(['kes lõugab mu koopas', 'ma just magasin', 'jälle poissmehed', 'mul pole sularaha', 'võta habemik kaasa ja mine'][(n - 3) % 5])); if (n == 3) g.add(200, 'ajasid kuradi välja'); } if (n == 1) g.add(40, 'hüüdsid koopas kuradit'); } });
        K.tegu({ id: 'kaart', x: 1.8, z: 9, r: 1.4, label: 'Mängi kuradiga kaarte', on: () => valjas > 2, fn: () => { const g = G(), n = o.kaart = (o.kaart || 0) + 1; valjas = 10; vanapagan(n % 2 ? 'mina võitsin. nagu alati' : 'sul oli äss. ma sõin selle ära'); if (n == 1) g.add(100, 'kaotasid kuradile kaardimängus'); } });
        K.tegu({ id: 'napp', x: -1.8, z: 9, r: 1.4, label: 'Paku kuradile napsu', on: () => valjas > 2, fn: () => { const g = G(); valjas = 6; vanapagan('see on lahja. põrgus juuakse kangemat'); if (!o.napp) { o.napp = 1; g.add(80, 'jootsid kuradit'); } } });
        K.tegu({ id: 'soov', x: -2, z: 4.6, r: 1.4, label: 'Uuri seina', fn: () => { const g = G(); g.say(g.P, K.pick(['punane liiv pudeneb', 'küünejäljed. või kahvli', 'siin on külm ja lõhnab keldri järele']), 2.6); } });
      } }
    }, tapp: []
  });
}
