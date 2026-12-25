// Kuutsemäe suusakeskus (Otepää): palkmajast kõrts, lumega nõlvad, toolilift mäkke ja suusalaskumine alla. Raam: kõrtsi keskpunkt, +x piki maja, +z ees ida poole.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 95152.6, Z0 = 153991, A = 1.158, C = Math.cos(A), S = Math.sin(A);
  const maa = (x, z) => World.ground(X0 + x * C + z * S, Z0 - x * S + z * C) - World.ground(X0, Z0);
  const loc = (X, Z) => [(X - X0) * C - (Z - Z0) * S, (X - X0) * S + (Z - Z0) * C];
  const PA = 0x8a5a30, PB = 0x6e4522, KA = 0x5a3a2a, VA = 0xeef2f6, HA = 0x9aa0a6, MU = 0x26282c, PN = 0xc0392b, SI = 0x2a6fb0, KO = 0xe8c030;
  const B = loc(95214, 153916), U = loc(95318, 153694), L = Math.hypot(U[0] - B[0], U[1] - B[1]), N = [(U[1] - B[1]) / L, -(U[0] - B[0]) / L];
  const tee = (u, o) => [B[0] + (U[0] - B[0]) * u + N[0] * o, B[1] + (U[1] - B[1]) * u + N[1] * o];
  const kaabel = u => { const i = Math.min(5, Math.floor(u * 6)), v = u * 6 - i, [a, b] = tee(i / 6, 0), [c, d] = tee((i + 1) / 6, 0); return maa(a, b) + (maa(c, d) - maa(a, b)) * v + 6.5; };
  const lift = (K, taie) => {
    const M = c => K.mat(c), tala = (a, b, r, c) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), m = K.mesh(new T.BoxGeometry(r, l, r), M(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
    for (let i = 0; i <= 6; i++) { const [x, z] = tee(i / 6, 0), y = kaabel(i / 6), g = maa(x, z) - .5; tala([x, g, z], [x, y + .3, z], .45, HA); tala([x + N[0] * 2.2, y + .2, z + N[1] * 2.2], [x - N[0] * 2.2, y + .2, z - N[1] * 2.2], .25, HA); if (taie) K.ring(x, z, .4, g, y); }
    for (const s of [-1.9, 1.9]) for (let i = 0; i < 6; i++) { const a = tee(i / 6, s), b = tee((i + 1) / 6, s); tala([a[0], kaabel(i / 6) + .1, a[1]], [b[0], kaabel((i + 1) / 6) + .1, b[1]], .07, MU); }
    for (const [o, w, c] of [[-20, 16, VA], [24, 13, 0xe4ecf4]]) {
      const q = [], n = taie ? 36 : 4;
      const m = taie ? 4 : 1;
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const p = (u, v) => { const [x, z] = tee(u, o + (v / m - .5) * w * (1 + .25 * Math.sin(u * 7 + o))); return [x, maa(x, z) + (taie ? .28 : .6), z]; };
        const a = p(i / n, j), b = p(i / n, j + 1), c2 = p((i + 1) / n, j + 1), d = p((i + 1) / n, j); q.push(...a, ...b, ...c2, ...a, ...c2, ...d, ...a, ...c2, ...b, ...a, ...d, ...c2);
      }
      const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q, 3)); G.computeVertexNormals(); K.mesh(G, M(c));
    }
  };
  Koht({
    id: 'kuutsemae', nimi: 'Kuutsemäe suusakeskus', x: X0, z: Z0, a: A, r: 80, kaugus: 600, etak: [376207], takso: [95150, 154024, 0.9],
    valis(K) {
      const g = () => K.G, o = K.o, M = c => K.mat(c);
      const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const g0 = Math.min(maa(-19, -5), maa(19, -5), maa(-19, 5), maa(19, 5)) - .5, y0 = maa(0, 5.5);
      b(-19, g0, -5, 19, .3, 5, 0x77746c, true);
      for (let y = .3, i = 0; y < 3.6; y += .33, i++) b(-19 - (i % 2) * .15, y, -5 - (i % 2 ? 0 : .08), 19 + (i % 2) * .15, y + .33, 5 + (i % 2 ? 0 : .08), i % 2 ? PA : PB);
      K.takista(-19, 0, -5, 19, 6, 5);
      for (const x of [-15, -10, -5, 5, 10, 15]) { b(x - 1, 1.2, 5.05, x + 1, 2.6, 5.12, 0xe8e0cc); b(x - .85, 1.35, 5.1, x + .85, 2.45, 5.15, 0x7ab0d0); b(x - .04, 1.35, 5.14, x + .04, 2.45, 5.17, 0xe8e0cc); b(x - 1, 1.2, -5.12, x + 1, 2.6, -5.05, 0x3f5d74); }
      for (const [z, rx] of [[2.9, .52], [-2.9, -.52]]) K.mesh(new T.BoxGeometry(39.6, .22, 6.8), M(KA), 0, 5.15, z).rotation.x = rx;
      for (const x of [-19, 19]) { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute([x, 3.6, -5, x, 3.6, 5, x, 6.8, 0, x, 3.6, 5, x, 3.6, -5, x, 6.8, 0], 3)); G.computeVertexNormals(); K.mesh(G, M(PB)); }
      b(11, 4.5, -2, 12.2, 7.8, -.8, 0x8d5a4a); b(-1, y0 - .5, 4.9, 1, y0 + 2.5, 5.14, 0x3a2414); b(-2.4, 2.9, 5, 2.4, 3.05, 6.6, KA);
      { const s = K.silt('KUUTSEMÄE KÕRTS', 8, 1, { bg: '#5a3a1a', fg: '#ffe8b0' }); s.position.set(0, 3.75, 6.3); }
      K.uks(0, 5.8, 0, { to: 'korts', label: 'Astu kõrtsi', w: 1.8, y: y0 });
      for (let i = 0; i < 8; i++) { const x = 4 + i * .35, y = maa(x, 5.6); b(x, y, 5.5, x + .09, y + 1.9 - (i % 3) * .2, 5.6, [PN, SI, KO, MU][i % 4]); }
      for (const x of [-12, -7]) { const y = maa(x, 8.5); K.asi('laud_baar', x, 8.5, 0, { y }); K.asi('pink', x, 7.4, 0, { y }); K.iste(x, 7.4, 0, { h: .45, y }); }
      lift(K, 1);
      const bx = B[0], bz = B[1], by = maa(bx, bz), [tx, tz] = U, ty = maa(tx, tz), suund = Math.atan2(U[0] - B[0], U[1] - B[1]);
      for (const [x, z, y] of [[bx, bz, by], [tx, tz, ty]]) { b(x - 2.6, y + 6.3, z - 2.6, x + 2.6, y + 7.6, z + 2.6, PN); K.mesh(K.cyl(1.9, 1.9, .2, 12), M(MU), x, y + 6.2, z); }
      { const s = K.silt('TOOLILIFT\nmäe otsa 2 €', 3, 1.2, { bg: '#1d3557' }), [x, z] = tee(-.02, 5); s.position.set(x, maa(x, z) + 2.4, z); s.rotation.y = suund + PI; b(x - .08, maa(x, z) - .3, z - .08, x + .08, maa(x, z) + 1.8, z + .08, MU); }
      const toolid = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = new T.Group(); K.mesh(new T.BoxGeometry(.07, 3.2, .07), M(MU), 0, -1.6, 0, t); K.mesh(new T.BoxGeometry(1.8, .08, .55), M(SI), 0, -3.2, .05, t); K.mesh(new T.BoxGeometry(1.8, .55, .06), M(SI), 0, -2.9, -.22, t); t.userData.kaugelt = 1; K.g.add(t); K.lahti(t); return t; });
      let soit = null;
      K.tick((dt, t) => toolid.forEach((c, i) => { const q = (t * .012 + i / 8) % 1, up = q < .5, u = up ? q * 2 : 2 - q * 2, [x, z] = tee(u, up ? 1.9 : -1.9); c.position.set(x, kaabel(u), z); c.rotation.y = up ? suund : suund + PI; }));
      const tool = new T.Group(); K.mesh(new T.BoxGeometry(.07, 3.2, .07), M(MU), -.9, -1.6, 0, tool); K.mesh(new T.BoxGeometry(1.8, .08, .55), M(KO), 0, -3.2, .05, tool); K.mesh(new T.BoxGeometry(1.8, .55, .06), M(KO), 0, -2.9, -.22, tool); tool.userData.kaugelt = 1; K.g.add(tool); K.lahti(tool); tool.visible = false;
      const suusad = new T.Group(); for (const x of [-.18, .18]) K.mesh(new T.BoxGeometry(.11, .05, 1.9), M(PN), x, 0, 0, suusad); suusad.userData.kaugelt = 1; K.g.add(suusad); K.lahti(suusad); suusad.visible = false;
      const lopp = (x, z, a) => { const G = g(), s = soit?.sc; soit = null; tool.visible = suusad.visible = false; if (G.P.sc !== s) return; G.P.sc = null; const [X, Z] = K.linna(x, z); G.P.p.set(X, K.raam.y + maa(x, z), Z); G.P.v.set(0, 0, 0); G.P.face = G.cv.yaw = K.raam.a + a; };
      const alga = (liik, pose) => { const G = g(), [x, z] = liik ? [bx, bz] : [tx, tz], [X, Z] = K.linna(x, z); const sc = { x: X, y: K.raam.y + maa(x, z), z: Z, face: 0, cam: [0, .25, 6], out: [X, K.raam.y + maa(x, z), Z, 0], pose }; soit = { sc, liik, t: 0 }; G.P.sc = sc; tool.visible = !!liik; suusad.visible = !liik; };
      K.tick(dt => {
        if (!soit) return; const G = g(); if (G.P.sc !== soit.sc) { soit = null; tool.visible = suusad.visible = false; return; }
        soit.t += dt; const s = soit.sc; let x, y, z, a;
        if (soit.liik) { const u = Math.min(1, soit.t / 30); [x, z] = tee(u, 1.9); y = kaabel(u) - 3.2; a = suund; tool.position.set(x, y + 3.2, z); y -= .45; }
        else { const u = Math.min(1, soit.t / 18), off = -20 + Math.sin(u * PI * 9) * 5 * Math.min(1, (1 - u) * 4) + Math.max(0, u - .8) * 80, v = 1 - u; [x, z] = tee(v, off); const [x2, z2] = tee(v - .01, -20 + Math.sin((u + .01) * PI * 9) * 5 * Math.min(1, (1 - u) * 4) + Math.max(0, u - .79) * 80); a = Math.atan2(x2 - x, z2 - z); y = maa(x, z) + .34; suusad.position.set(x, y + .06, z); suusad.rotation.y = a; }
        const [X, Z] = K.linna(x, z), w = K.raam.a + a; s.x = X; s.y = K.raam.y + y; s.z = Z; s.face = w; s.cam = [w + (soit.liik ? .5 : 0), .28, soit.liik ? 7 : 6]; G.cv.yaw = s.cam[0];
        if (soit.liik && soit.t >= 30) { G.say(G.P, K.pick(['jalad said maha. elus', 'ülevalt on ilus', 'tool ei peatunud, ma hüppasin']), 2.4); if (!o.lift) { o.lift = 1; G.add(50, 'sõitsid tooliliftiga'); } lopp(tx + N[0] * 5, tz + N[1] * 5, suund + PI); }
        else if (!soit.liik && soit.t >= 18) { G.say(G.P, K.pick(['PIDURDA... valmis', 'ma ei kukkunud. peaaegu', 'uuesti!']), 2.4); if (!o.lask) { o.lask = 1; G.add(120, 'lasid Kuutsemäelt alla'); } const [ex, ez] = tee(0, -4); lopp(ex, ez, suund); }
      });
      K.tegu({ id: 'lift', x: tee(.02, 4)[0], z: tee(.02, 4)[1], y: maa(...tee(.02, 4)), r: 2.6, label: 'Sõida toolliftiga (2 €)', on: () => !g().P.sc, fn: () => { if (!g().maksa?.(2)) return g().say(g().P, 'pilet jääb ostmata', 2.2); alga(1, (m, t) => g().sit(m, t)); g().say(g().P, 'ära vaata alla', 2); } });
      K.tegu({ id: 'alla', x: tx + N[0] * 5, z: tz + N[1] * 5, y: maa(tx + N[0] * 5, tz + N[1] * 5), r: 4, label: 'Lase suuskadel alla', on: () => !g().P.sc, fn: () => { alga(0, (m, t) => { m.body.rotation.x = .4; m.body.position.y = 0; for (const [l, a, k] of [[m.legL, m.armL, 1], [m.legR, m.armR, -1]]) { l.rotation.set(-.5, 0, .08 * k); l.userData.k.rotation.x = .7; a.rotation.set(-.7, 0, k * .4); } }); g().say(g().P, 'no läks', 1.6); } });
      K.tegu({ id: 'maha', sc: 1, x: 0, z: 0, r: 500, label: 'Hüppa maha', on: () => !!soit, fn: () => { const liik = soit.liik; const [x, z] = liik ? tee(.02, 4) : tee(.02, -4); lopp(x, z, suund); g().say(g().P, 'mul sai küll', 2); } });
      { const [x, z] = tee(.99, 9), y = maa(x, z); b(x - .06, y - .3, z - .06, x + .06, y + 1.6, z + .06, PA, true); const s = K.silt('KUUTSEMÄGI\nülemine jaam', 1.8, .8, { bg: '#f1ead8', fg: '#1d3557' }); s.position.set(x, y + 1.8, z); s.rotation.y = suund;
        K.tegu({ id: 'vaade', x: x + 1.2, z: z + 1.2, y, r: 3, label: 'Vaata alla', on: () => !g().P.sc, fn: () => g().say(g().P, K.pick(['kõrts on siit nagu tikutoos', 'järv paistab ka', 'kes selle mäe nii järsuks tegi']), 2.4) }); }
      { const [x, z] = tee(.01, -8), y = maa(x, z); K.inimene({ x, z, y, a: suund + PI, nimi: 'liftimees Aivar', jutt: ['istu siis, kui tool tuleb', 'suuski ei anta purjus peaga', 'kunstlumi on päris lumi, ainult kallim', 'ma olen siin novembrist saadik'], look: { top: PN, hair: 0x6a4a2a, age: 50 } }); }
    },
    kauge(K) { World.ground(X0, Z0); lift(K); },
    sees: {
      korts: { h: 3.2, valgus: { taevas: 0xffe8c0, maa: 0x6a5040 }, tee(K) {
        const g = () => K.G, o = K.o, M = c => K.mat(c), b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        b(-10, -.2, -4.6, 10, 0, 4.6, 0x6a4a30); b(-10, 3.2, -4.6, 10, 3.3, 4.6, PB); K.pind(-10, -4.6, 10, 4.6, 0);
        for (const [x0, z0, x1, z1] of [[-10.2, -4.8, 10.2, -4.6], [-10.2, 4.6, 10.2, 4.8], [-10.2, -4.6, -10, 4.6], [10, -4.6, 10.2, 4.6]]) b(x0, 0, z0, x1, 3.2, z1, PA, true);
        for (let y = .5; y < 3.1; y += .5) { b(-10, y, -4.6, 10, y + .04, -4.57, PB); b(-10, y, 4.57, 10, y + .04, 4.6, PB); }
        for (let x = -8; x <= 8; x += 4) b(x - .12, 2.95, -4.6, x + .12, 3.2, 4.6, KA);
        K.uks(0, 4.6, PI, { to: null, label: 'Mine õue', w: 1.6 }); b(-.8, 0, 4.55, .8, 2.3, 4.6, 0x3a2414);
        b(4, 0, -3, 9, 1.05, -2.2, PB, true); b(3.9, 1.05, -3.1, 9.1, 1.12, -2.1, KA); for (let i = 0; i < 12; i++) K.mesh(K.cyl(.07, .07, .34, 7), M([0x3f7a4a, KO, PN, SI][i % 4]), 4.4 + i * .38, 1.95, -4.4); b(4, 1.7, -4.6, 9, 1.76, -4.25, KA);
        const kk = K.inimene({ x: 6.5, z: -3.8, a: 0, nimi: 'kõrtsmik Toomas', jutt: ['seljanka või seljanka', 'suusad jäävad ukse taha', 'glögi soojendab jalgu', 'mäelt tulnule esimene supp on kuum', 'ära küsi, miks Opel parklas higistab'], look: { top: 0x3a3a3a, hair: 0x8a5a30, age: 46 } });
        const osta = (id, x, label, hind, fn) => K.tegu({ id, x, z: -1.4, r: 1, label, fn: () => { if (!g().maksa?.(hind)) return g().say(kk, 'raha enne, sõber', 2.2); fn(); } });
        osta('olu', 4.6, 'Osta õlu (4 €)', 4, () => g().take('beer'));
        osta('pits', 6.5, 'Võta pits (3 €)', 3, () => g().take('vodka'));
        osta('supp', 8.4, 'Söö seljankat (5 €)', 5, () => { g().fx?.('gulp'); g().say(g().P, K.pick(['kõht on soe', 'leib ka veel peale']), 2.4); if (!o.supp) { o.supp = 1; g().add(40, 'sõid suusakõrtsi seljankat'); } });
        b(-10, 0, -1.2, -9.2, 1.6, 1.2, 0x8d5a4a, true); b(-9.25, .25, -.6, -9.18, .95, .6, MU);
        const leek = [-.3, 0, .3].map(z => { const m = K.mesh(new T.ConeGeometry(.14, .45, 5), new T.MeshBasicMaterial({ color: 0xff9020 }), -9.15, .5, z); K.lahti(m); return m; }); K.tick((dt, t) => leek.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 6 + i * 2) * .2)); K.valgus(-8.5, 1, 0, 0xffa040, 8, 8);
        K.tegu({ id: 'soojenda', x: -8.2, z: 0, r: 1.3, label: 'Soojenda käsi', fn: () => { g().say(g().P, K.pick(['näpud tulid tagasi', 'sokid aurasid', 'ahh, soe']), 2.4); if (!o.soe) { o.soe = 1; g().add(30, 'soojendasid kaminas'); } } });
        for (const x of [-6, -2.5]) for (const z of [-2.4, 1.8]) { K.asi('laud_baar', x, z, 0); K.asi('pink', x, z - .9, 0); K.iste(x, z - .9, 0, { h: .45 }); K.asi('pink', x, z + .9, PI); K.iste(x, z + .9, PI, { h: .45 }); }
        K.inimene({ x: -6.3, z: 2.75, a: PI, pose: 'istub', nimi: 'suusataja Ruth', jutt: ['kukkusin seitse korda', 'see oli õpetlik, ainult saba valutab', 'glögi on ravim', 'vaata, lumi on veel juustes'], look: { top: 0x2a9ad0, hair: 0xd8b060, age: 26, female: 1 } });
        for (let i = 0; i < 6; i++) b(9.75, .1, -.6 + i * .5, 9.95, 2, -.48 + i * .5, [PN, SI, KO, MU][i % 4]);
        K.tegu({ id: 'suusk', x: 8.9, z: .6, r: 1.4, label: 'Proovi suusasaapaid', fn: () => { g().say(g().P, K.pick(['kõnnin nagu robot', 'number on vale, mõlemad vasakud', 'jalad vangis']), 2.4); if (!o.saabas) { o.saabas = 1; g().add(30, 'proovisid suusasaapaid'); } } });
        K.asi('jukebox', 9.2, 3.6, -H2);
        K.valgus(-4, 2.8, 0, 0xffe0b0, 7, 9); K.valgus(5, 2.8, 0, 0xffe0b0, 7, 9);
      } }
    }
  });
}
