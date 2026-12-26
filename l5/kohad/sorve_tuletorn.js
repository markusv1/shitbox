// Sõrve: the tall white lighthouse at the tip of Sõrve (climb it to the gallery) and the old house beside it as the visitor centre with a café. Frame: the tower at 0, 0, the house towards -z, its long walls along x.
{
  const T = THREE, PI = Math.PI, H = 44, VA = 0xf1f0ea, MU = 0x222428, KL = 0x6d8894, KI = 0x8d8a82, PU = 0xa8432f, KR = 0xe6dcc4, TU = 0x5a3c28;
  const Y = K => (x, z) => World.ground(-157267 + x * Math.cos(-.69) + z * Math.sin(-.69), 167638 - x * Math.sin(-.69) + z * Math.cos(-.69)) - World.ground(-157267, 167638);
  const tor = (K, rb, rt, y0, y1, c, n = 14) => K.mesh(new T.CylinderGeometry(rt, rb, y1 - y0, n), K.mat(c), 0, (y0 + y1) / 2, 0);
  const rao = (y) => 4.2 - 1.4 * y / H;
  const torn = (K, lahe) => {
    tor(K, 5, 4.9, -1, .5, KI); tor(K, 4.2, 2.8, .5, H - .6, VA, lahe ? 20 : 8); tor(K, 2.8, 4.6, H - .6, H, VA, lahe ? 20 : 8); tor(K, 1.9, 1.9, H, H + 1.6, VA, 10); tor(K, 1.8, 1.8, H + 1.6, H + 4.4, KL, 10); tor(K, 2.2, 2.2, H + 4.4, H + 4.8, MU, 10); tor(K, 2.1, .25, H + 4.8, H + 7, MU, 10); tor(K, .08, .08, H + 7, H + 9, MU, 4);
    if (!lahe) return;
    for (let i = 0; i < 6; i++) { const y = 6 + i * 6.3, r = rao(y) - .06; K.box(-.3, y, -r - .06, .3, y + 1.1, -r + .1, K.mat(MU), false); K.box(-.3, y + 3, r - .1, .3, y + 4.1, r + .06, K.mat(MU), false); }
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; K.box(Math.sin(a) * 4.5 - .05, H, Math.cos(a) * 4.5 - .05, Math.sin(a) * 4.5 + .05, H + 1.1, Math.cos(a) * 4.5 + .05, K.mat(MU), false); const b = (i + .5) / 20 * PI * 2; K.kastR(Math.sin(b) * 4.45, Math.cos(b) * 4.45, b, .72, .05, H + 1.05, H + 1.15, K.mat(MU), false); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; K.box(Math.sin(a) * 1.82 - .05, H + 1.6, Math.cos(a) * 1.82 - .05, Math.sin(a) * 1.82 + .05, H + 4.4, Math.cos(a) * 1.82 + .05, K.mat(MU), false); }
  };
  const osta = (K, id, n, hind, joob, sook, col) => { const g = K.G; if (!g.maksa(hind)) return g.say(g.P, 'raha sai otsa', 2); g.item[id] ||= { n, ...(sook ? { sook: 1 } : { joob }), make() { const q = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(sook ? .09 : .045, sook ? .06 : .035, sook ? .07 : .15, 8), new T.MeshLambertMaterial({ color: col })); m.position.y = .06; q.add(m); return q; } }; g.setHand(id); g.drink(id); };
  Koht({
    id: 'sorve_tuletorn', nimi: 'Sõrve tuletorn', x: -157267, z: 167638, a: -.69, r: 62, kaugus: 700, etak: [151890], takso: [-157258, 167596, 0],
    valis(K) {
      const gy = Y(K); torn(K, 1); K.ring(0, 0, 4.25, -2, H); K.ring(0, 0, 4.9, -2, .45);
      K.box(-.8, 0, -4.35, .8, 2.5, -4, K.mat(TU), false); K.box(-1.1, 2.5, -4.55, 1.1, 2.75, -3.9, K.mat(KI), false); K.pind(-1.5, -6.2, 1.5, -4, (x, z) => z > -5 ? .15 : -1e9);
      K.uks(0, -4.4, PI, { to: 'trepp', label: 'Mine torni', w: 1.6 });
      const s = K.silt('SÕRVE TULETORN', 2.4, .4, { bg: '#1d3a5a' }); s.position.set(0, 3.2, -4.35); s.rotation.y = PI;
      const g0 = gy(-22, -36), x0 = -36.7, x1 = -8.4, z0 = -50.2, z1 = -36.5, zk = (z0 + z1) / 2;
      K.box(x0, g0 - 1.5, z0, x1, g0 + 5.6, z1, K.mat(KR)); K.box(x0 - .05, g0 - 1.5, z0 - .05, x1 + .05, g0 + .6, z1 + .05, K.mat(KI), false);
      const katus = new T.Shape([new T.Vector2(-7.4, 0), new T.Vector2(7.4, 0), new T.Vector2(0, 4.6)]), k = K.mesh(new T.ExtrudeGeometry(katus, { depth: x1 - x0 + .6, bevelEnabled: false }), K.mat(PU), x0 - .3, g0 + 5.6, zk); k.rotation.y = PI / 2;
      for (const x of [-33.5, -29.5, -25.5, -18.5, -14.5, -11]) for (const [y, z] of [[1.2, z1 + .03], [3.7, z1 + .03], [1.2, z0 - .03], [3.7, z0 - .03]]) { K.box(x - .7, g0 + y - .08, z - .04, x + .7, g0 + y + 1.38, z + .02, K.mat(VA), false); K.box(x - .6, g0 + y, z - .05, x + .6, g0 + y + 1.3, z + .05, K.mat(KL), false); }
      K.box(-22.8, g0, z1, -21.2, g0 + 2.4, z1 + .08, K.mat(TU), false); const s2 = K.silt('KOHVIK', 2.2, .55, { bg: '#7a2a20' }); s2.position.set(-22, g0 + 2.9, z1 + .1);
      K.pind(-24, z1, -20, z1 + 2, g0 + .05); K.uks(-22, z1 + .05, 0, { to: 'kohvik', label: 'Astu kohvikusse', w: 1.6, y: g0 });
      for (const x of [-30, -16]) { const y = gy(x, -32); K.asi('laud', x, -32, 0, { y }); for (const d of [-.85, .85]) { K.asi('pink', x, -32 + d, d < 0 ? 0 : PI, { y }); K.iste(x, -32 + d, d < 0 ? 0 : PI, { h: .45, y }); } }
      const vaht = K.inimene({ x: 2.6, z: -7, a: PI, nimi: 'majakavaht Ants', pose: 'seisab', jutt: ['52 meetrit, lifti pole', 'kahe mere vahel, tuul kahelt poolt', 'üleval ära sülita, tuul toob tagasi', 'paremal Läänemeri, vasakul Riia laht', 'Lätit näeb selge ilmaga'], look: { top: 0x26304a, hair: 0xb8b4ac, age: 63 } });
      K.tegu({ id: 'ots', x: -2.5, z: 7, r: 2.5, label: 'Vaata kaht merd', fn: () => { const g = K.G; g.say(g.P, K.pick(['kaks merd, üks Kerb', 'lained löövad kahelt poolt', 'siit edasi ainult märg']), 2.4); if (!K.o.meri) { K.o.meri = 1; g.add(60, 'seisid Sõrve säärel'); } } });
    },
    kauge(K) { World.ground(-157267, 167638); torn(K, 0); },
    sees: {
      trepp: { h: 9, tee(K) {
        const kivi = K.mat(0xd9d5c8, { side: T.BackSide }); K.mesh(new T.CylinderGeometry(3.8, 3.9, 9, 20, 1, true), kivi, 0, 4.5, 0); tor(K, 3.9, 3.9, -.2, 0, KI, 20); K.mesh(new T.CircleGeometry(3.85, 20), K.mat(0x45474c, { side: T.DoubleSide }), 0, 9, 0).rotation.x = PI / 2;
        K.pind(-3.6, -3.6, 3.6, 3.6, 0); for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * PI * 2; K.kastR(Math.sin(a) * 3.75, Math.cos(a) * 3.75, a, 1.02, .2, 0, 4, null); }
        tor(K, .25, .25, 0, 9, MU, 8); for (let i = 0; i < 26; i++) { const a = .7 + i * .37; K.kastR(Math.sin(a) * 2.9, Math.cos(a) * 2.9, a, .45, .85, .1 + i * .33, .2 + i * .33, K.mat(0x8a8d92), false); }
        K.box(-.7, 0, -3.8, .7, 2.3, -3.6, K.mat(TU), false); K.uks(0, -3.5, 0, { to: null, label: 'Mine välja', w: 1.2 }); K.uks(2.9, 0, -PI / 2, { to: 'rodu', label: 'Roni üles', w: 1.4 });
        K.tegu({ id: 'loe', x: -1.8, z: 1, r: 1.5, label: 'Loe astmeid', fn: () => { const g = K.G, n = K.o.loe = (K.o.loe || 0) + 1; g.say(g.P, ['üks, kaks, kolm...', 'sada kakskümmend... ei, uuesti', 'neid on PALJU'][Math.min(2, n - 1)], 2.2); if (n == 3) g.add(30, 'andsid lugemisel alla'); } });
        K.valgus(0, 5, -1, 0xfff0d8, 9, 12);
      } },
      rodu: { h: 8, valis: true, auk: false, tee(K) {
        torn(K, 1); K.pind(-4.4, -4.4, 4.4, 4.4, H); K.ring(0, 0, 2.15, H - 1, H + 5);
        for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * PI * 2; K.kastR(Math.sin(a) * 4.65, Math.cos(a) * 4.65, a, .95, .2, H - 1, H + 2.4, null); }
        K.box(-.45, H, -1.95, .45, H + 1.5, -1.7, K.mat(TU), false); K.uks(0, -2.2, PI, { to: 'trepp', label: 'Roni alla', w: 1.2, y: H });
        const ronis = () => { if (K.o.tipp) return; K.o.tipp = 1; K.G.toast('52 MEETRIT, PÕLVED VÄRISEVAD', 'huge'); K.G.add(150, 'ronisid Sõrve tuletorni'); }; let t0 = 0; K.tick(dt => { if (t0 >= 0 && (t0 += dt) > .5) { t0 = -1; ronis(); } });
        K.tegu({ id: 'vaade', x: 0, z: 3.3, y: H, r: 1.4, label: 'Vaata kaugele', fn: () => { const g = K.G, c = g.koht(K, 0, 3.3, 0, H); if (g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.pose(m, t, 0); m.armR.rotation.set(-2.5, 0, .5); m.armR.userData.k.rotation.x = -1.3; }, vaade: (cam, dt, t) => { const a = c.face + Math.sin(t * .25) * 1.2; cam.position.set(c.x, c.y + 3, c.z); cam.lookAt(c.x + Math.sin(a) * 80, c.y - 14, c.z + Math.cos(a) * 80); } };
          g.say(g.P, K.pick(['Läti paistab, lehvita', 'kaks merd ja mitte ühtegi poodi', 'siit näeb mu võlgu ka v']), 3); g.hiljem(5, () => { if (g.P.sc === q) g.P.sc = null; }); } });
        K.valgus(0, H + 3, 0, 0xfff0d8, 4, 9);
      } },
      kohvik: { h: 3.4, tee(K) {
        const x0 = -33, x1 = -12, z0 = -48, z1 = -37, y = Y(K)(-22, -36), S = K.mat(0xd8e0dc), P = K.mat(0x9a744c);
        K.box(x0, y - .2, z0, x1, y, z1, P, false); K.box(x0, y + 3.4, z0, x1, y + 3.6, z1, K.M.lagi, false); K.pind(x0, z0, x1, z1, y);
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h: 3.4, y, m: S });
        for (const x of [-30, -26, -18, -14.5]) { K.box(x - .7, y + 1, z1 - .1, x + .7, y + 2.3, z1 - .07, K.mat(0x9fc4d8, { emissive: 0x4a6a78 }), false); }
        K.box(-22.7, y, z1 - .12, -21.3, y + 2.3, z1 - .07, K.mat(TU), false); K.uks(-22, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.4, y });
        K.box(-27, y, -46, -19, y + 1.05, -45.3, K.mat(TU)); K.box(-27.1, y + 1.05, -46.1, -18.9, y + 1.12, -45.2, K.mat(KR), false); K.box(-26, y + 1.6, z0 + .1, -20, y + 2.8, z0 + .14, K.mat(MU), false);
        const m = K.silt('lestasupp 6\nräimeleib 4\nkook 3\nõlu 4', 2.6, 1.2, { bg: '#1c2a24', fg: '#f2efe0' }); m.position.set(-23, y + 2.2, z0 + .16);
        const tiiu = K.inimene({ x: -23, z: -47, y, a: 0, nimi: 'kokk Tiiu', pose: 'tootab', jutt: ['supp on tänasest kalast, vist', 'trepp enne, supp pärast. või vastupidi', 'räim vaatab sind, ära solva', 'tuul viis menüü ära, loe seinalt'], look: { top: 0xffffff, hair: 0x7a4a2a, female: 1, age: 47 } });
        for (const [id, label, x, nimi, hind, joob, sook, col, lause] of [['sorve_supp', 'Söö lestasupp 6 €', -25.5, 'lestasupp', 6, 0, 1, 0xe8d8a0, 'kuum nagu saun'], ['sorve_leib', 'Söö räimeleib 4 €', -23, 'räimeleib', 4, 0, 1, 0x8a6a40, 'räim jäi hamba vahele'], ['sorve_olu', 'Osta õlu 4 €', -20.5, 'majakaõlu', 4, 9, 0, 0xd89a20, 'vaht nagu torm']]) K.tegu({ id, x, z: -44.5, y, r: 1.2, label, fn: () => { const had = K.G.eur; osta(K, id, nimi, hind, joob, sook, col); if (K.G.eur < had) K.G.say(tiiu, lause, 2.2); } });
        for (const [x, z] of [[-30, -41], [-16, -41], [-30, -45], [-15, -45]]) { K.asi('laud', x, z, 0, { y }); for (const d of [-.9, .9]) { K.asi('tool', x, z + d, d < 0 ? 0 : PI, { y }); K.iste(x, z + d, d < 0 ? 0 : PI, { h: .45, y }); } }
        K.inimene({ x: -16, z: -41.9, y, a: 0, nimi: 'turist Mati', pose: 'istub', jutt: ['ma ronisin kolm korda', 'tegelikult ühe korra, kaks korda puhkasin', 'supp päästis mu elu'], look: { top: 0xc8a030, age: 51 } });
        K.valgus(-23, y + 3, -43, 0xffe6bc, 10, 16); K.valgus(-16, y + 3, -41, 0xffe6bc, 5, 10);
      } }
    }
  });
}
