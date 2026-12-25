// Pakri majakas (1889): the tall red round tower on the edge of the cliff, black lantern and gallery, the stump of the old lighthouse of 1760 nearer the edge. Frame: the middle of the tower, +z south, door to the west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, R0 = 5.1, R1 = 3.5, H = 42, VA = 0xe8e2d4, MU = 0x23211f, PA = 0x9d998c, PU = 0x7a5432, TU = 0x4a2f1c;
  let MB;
  const tellis = K => MB ||= (() => {
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const m = K.tex(256, 256, g => { g.fillStyle = '#b9887a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { const q = r() * 28 - 14; g.fillStyle = `rgb(${158 + q | 0},${55 + q * .5 | 0},${42 + q * .4 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 8 + 1, 30, 6.5); } });
    m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(12, 24); return m;
  })();
  const rad = y => R0 + (R1 - R0) * y / H, koonus = (r0, r1, h, n = 20, lahti = false) => new T.CylinderGeometry(r1, r0, h, n, 1, lahti);
  // a narrow window on the round wall, a the way it looks
  const aken = (K, y, a) => { const r = rad(y) + .02, q = K.mesh(new T.BoxGeometry(1.05, 1.9, .16), K.mat(VA), Math.sin(a) * r, y, Math.cos(a) * r); q.rotation.y = a; const p = K.mesh(new T.BoxGeometry(.75, 1.55, .2), K.mat(MU), Math.sin(a) * (r + .01), y, Math.cos(a) * (r + .01)); p.rotation.y = a; };
  const torn = (K, lahe) => {
    const M = c => K.mat(c), seg = lahe ? 20 : 8;
    K.mesh(koonus(R0, R1, H, seg, true), lahe ? tellis(K) : M(0x9c3a2c), 0, H / 2, 0);
    if (lahe) { K.mesh(koonus(5.7, 5.5, 1.4), M(PA), 0, .5, 0); for (const y of [H - 1.4, 1.35]) K.mesh(koonus(rad(y) + .16, rad(y) + .16, .34, 20, true), M(VA), 0, y, 0); }
    K.mesh(koonus(R1, 4.9, .9, seg), M(lahe ? VA : 0xd8d0c0), 0, H - .55, 0); K.mesh(koonus(4.9, 4.9, .14, seg), M(MU), 0, H - .07, 0);
    K.mesh(koonus(2.5, 2.5, 1.2, seg), M(0x9c3a2c), 0, H + .6, 0); K.mesh(koonus(2.3, 2.3, 3, seg), K.mat(0xbfe0e8, { emissive: 0x33484a }), 0, H + 2.7, 0); K.mesh(koonus(2.75, 2.75, .3, seg), M(MU), 0, H + 4.3, 0);
    K.mesh(new T.SphereGeometry(2.55, seg, lahe ? 7 : 3, 0, PI * 2, 0, H2).scale(1, .85, 1), M(MU), 0, H + 4.4, 0); K.mesh(koonus(.09, .04, 3.2, 5), M(MU), 0, H + 8, 0);
    if (!lahe) return;
    K.mesh(new T.SphereGeometry(.34, 8, 6), M(MU), 0, H + 6.8, 0);
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; K.mesh(new T.BoxGeometry(.11, 3.1, .11), M(MU), Math.sin(a) * 2.32, H + 2.7, Math.cos(a) * 2.32); }
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; K.mesh(new T.BoxGeometry(.08, 1.15, .08), M(MU), Math.sin(a) * 4.82, H + .57, Math.cos(a) * 4.82); const q = K.mesh(new T.BoxGeometry(1.3, .08, .08), M(MU), Math.sin(a + PI / 24) * 4.8, H + 1.14, Math.cos(a + PI / 24) * 4.8); q.rotation.y = a + PI / 24; }
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, q = K.mesh(new T.BoxGeometry(.3, .9, 1.2), M(MU), Math.sin(a) * (R1 + .55), H - 1.5, Math.cos(a) * (R1 + .55)); q.rotation.y = a; }
    for (let i = 0; i < 6; i++) { aken(K, 7 + i * 5.8, -H2); aken(K, 10 + i * 5.8, H2); if (i % 2 == 0) { aken(K, 9 + i * 5.8, 0); aken(K, 9 + i * 5.8, PI); } }
  };
  // a book, a mug
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'paldiski_pakri_majakas', nimi: 'Pakri majakas', x: -39857, z: 4726, a: 0, r: 105, kaugus: 420, etak: [9310294], takso: [-39875, 4728, H2],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      torn(K, 1);
      K.ring(0, 0, 5.6, -3, 38);
      // the porch and the red door to the west
      K.box(-6.5, -.3, -1.7, -4.9, 3.4, -1.1, M(VA)); K.box(-6.5, -.3, 1.1, -4.9, 3.4, 1.7, M(VA)); K.box(-6.6, 3.4, -1.9, -4.8, 3.8, 1.9, M(PA), false); const kl = K.mesh(new T.CylinderGeometry(.01, 1.9, 1.1, 4).rotateY(PI / 4).scale(.6, 1, 1.05), M(MU), -5.7, 4.3, 0);
      K.box(-5.35, 0, -1.1, -5.2, 2.9, 1.1, M(0x8a2f28), false); K.box(-5.4, 1.2, .55, -5.34, 1.35, .7, M(0xd8b860), false);
      K.uks(-5.9, 0, -H2, { to: 'trepp', label: 'Astu majakasse', w: 2 });
      // the gallery: floor is a ring, rail all round
      K.pind(-4.9, -4.9, 4.9, 4.9, (x, z) => { const r = Math.hypot(x, z); return r > 2.55 && r < 4.9 ? H : -1e9; });
      K.ring(0, 0, 2.62, H - .4, H + 5);
      for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2; K.kastR(Math.sin(a) * 4.95, Math.cos(a) * 4.95, a, .58, .09, H - .2, H + 1.2, null); }
      const tase = [-4.2, 0], vaata = () => {
        const g = G(), p = g.P.p; const q = g.P.sc = { x: p.x, y: p.y, z: p.z, face: -H2, out: [p.x, p.y, p.z, g.P.face], pose: m => { m.armR?.rotation.set(-2.3, 0, -.35); }, k: 0, vaade: (cam, dt) => { q.k += dt; const [cx, cz] = K.linna(0, 0), a = -H2 + Math.sin(q.k * .16) * 1.3; cam.position.set(cx + Math.sin(a) * 5.6, K.g.position.y + H + 2.6, cz + Math.cos(a) * 5.6); cam.lookAt(cx + Math.sin(a) * 90, K.g.position.y + H - 22, cz + Math.cos(a) * 90); q.face = a; } };
        g.say(g.P, K.pick(['meri. kogu aeg meri', 'sealt paistab Soome. vist', 'pank on kõrge, ma veel kõrgem', 'laev v. ei, kajakas']), 3.5); if (!o.meri) { o.meri = 1; g.add(160, 'vaatasid Pakri otsast merd'); }
      };
      const alla = () => { const g = G(), [x, z] = K.linna(-7.6, 0); g.P.sc = null; g.P.p.set(x, K.g.position.y + maa(-7.6, 0) + .05, z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = -H2; heli(K, 'sammud'); g.say(g.P, 'põlved nutavad', 2.4); };
      K.tegu({ id: 'meri', x: -3.8, z: 0, y: H, r: 2, label: 'Vaata merd', fn: vaata });
      K.tegu({ id: 'huika', x: 0, z: 3.8, y: H, r: 2, label: 'Huika tuulde', fn: () => { const g = G(); g.say(g.P, 'HOIIII', 2); g.hiljem?.(1.8, () => g.say(g.P, 'tuul viis sõnad ära', 2.4)); if (!o.huik) { o.huik = 1; g.add(50, 'huikasid majakast'); } } });
      K.tegu({ id: 'alla', x: 3.8, z: 0, y: H, r: 2.4, label: 'Roni alla', fn: alla });
      K.tegu({ id: 'alla2', x: -.5, z: -3.8, y: H, r: 2.2, label: 'Roni alla', fn: alla });
      K.tegu({ id: 'vaadeara', x: 0, z: 0, y: H, sc: 1, label: 'Lõpeta vaatamine', on: () => !!G()?.P?.sc?.vaade && G().P.p.y > K.g.position.y + H - 2, fn: () => { G().P.sc = null; } });
      // the way from the road, the sign and a bench by the door
      for (let i = 0; i < 11; i++) { const x = -7 - i * 1.6, z = i * .15; K.kastR(x, z, 0, .8, .9, maa(x, z) - .4, maa(x, z) + .07, M(0xb4ac96), false); }
      const silt = (x, z, a, text) => { const y = maa(x, z); K.box(x - .06, y, z - .06, x + .06, y + 1.4, z + .06, M(TU), false); const s = K.silt(text, 2, .5, { bg: '#f0e6cc', fg: '#4a2a18' }); s.position.set(x, y + 1.55, z); s.rotation.y = a; K.g.add(s); K.lahti(s); K.ring(x, z, .15, y, y + 1.6); };
      silt(-10, -3, -H2, 'PAKRI MAJAKAS');
      const pink = (x, z) => { const y = maa(x, z); K.box(x - .3, y + .4, z - 1.1, x + .3, y + .48, z + 1.1, M(PU), false); K.box(x + .25, y + .55, z - 1.1, x + .33, y + .95, z + 1.1, M(PU), false); for (const d of [-1, .9]) K.box(x - .25, y, z + d, x + .25, y + .4, z + d + .1, M(TU), false); K.takista(x - .3, y, z - 1.1, x + .33, y + .45, z + 1.1); K.iste(x - .02, z, -H2, { h: .48, y }); };
      pink(-7.4, 5);
      // the edge of the cliff: the last high ground going west
      let ex = -55; while (ex > -120 && maa(ex - 3, -30) > maa(-55, -30) - 4) ex -= 2;
      pink(ex + 3, -30); silt(ex + 4, -26, H2, 'PANK! ÄRA KUKU');
      for (let z = -44; z <= -16; z += 3.5) { const y = maa(ex, z); K.box(ex - .08, y - .3, z - .08, ex + .08, y + .9, z + .08, M(TU), false); K.box(ex - .03, y + .75, z, ex + .03, y + .82, z + 3.5, M(TU), false); K.takista(ex - .12, y - 1, z, ex + .12, y + 1, z + 3.5); }
      K.tegu({ id: 'pank', x: ex + 1.6, z: -34, y: maa(ex + 1.6, -34), r: 2.2, label: 'Vaata pangalt alla', fn: () => { const g = G(), n = o.pank = (o.pank || 0) + 1; g.say(g.P, ['oi. kõrge', 'süda läks kurku', 'kivid ootavad. mina mitte'][(n - 1) % 3], 2.4); if (n == 1) g.add(70, 'piilusid pangalt alla'); } });
      K.tegu({ id: 'kivi', x: ex + 1.6, z: -20, y: maa(ex + 1.6, -20), r: 2, label: 'Viska kivi merre', fn: () => { const g = G(); heli(K, 'sammud'); g.say(g.P, 'lendaaab', 1.5); g.hiljem?.(2.2, () => { g.say(g.P, K.pick(['PLARTS', 'kajakas solvus', 'ei kuulnudki']), 2); }); if (!o.kivi) { o.kivi = 1; g.add(40, 'viskasid kivi pangalt'); } } });
      // the stump of the old lighthouse, broken on one side
      { const cx = -95, cz = 15, y = maa(cx, cz); for (let i = 0; i < 14; i++) { if (i == 3 || i == 4) continue; const a = i / 14 * PI * 2, h = [5.5, 6.8, 4.2, 0, 0, 2.2, 3.4, 5, 6.2, 7.4, 6.6, 5.2, 6, 4.4][i]; K.kastR(cx + Math.sin(a) * 3.7, cz + Math.cos(a) * 3.7, a, .86, .45, y - 2, y + h, M(i % 2 ? PA : 0x8f8b7e)); }
        for (const [dx, dz, s] of [[4.6, 2, .7], [5.2, -.3, .45], [1.5, .5, .5]]) K.kastR(cx + dx, cz + dz, dx, s, s * .7, y - .2, y + s, M(PA));
        silt(cx + 6.6, cz + 3.4, H2, 'VANA TULETORN 1760');
        K.tegu({ id: 'aare', x: cx - 1, z: cz - 1, y, r: 2, label: 'Otsi aaret', fn: () => { const g = G(), n = o.aare = (o.aare || 0) + 1; g.say(g.P, ['petrooleumipurk. tühi', 'kajaka sulg', 'vana kork, hea aastakäik', 'ainult kivid'][(n - 1) % 4], 2.4); if (n == 1) g.add(60, 'sorisid vana majaka varemes'); } }); }
      const vaht = K.inimene({ x: -8.6, z: 3, y: maa(-8.6, 3), a: -1.9, nimi: 'majakavaht Ilmar', pose: 'seisab', jutt: ['viiskümmend kaks meetrit. lugesin üle', 'tuul puhub siin ka siis, kui ei puhu', 'vana torn on seal, merele lähemal', 'pank sööb maad. torn ootab järjekorda', 'ära minu lambipirni näpi'], look: { top: 0x2a3a5a, hair: 0xd8d8d8, age: 64 } });
    },
    kauge(K) { World.ground(-39857, 4726); torn(K, 0); },
    sees: {
      trepp: { h: 7, valgus: { taevas: 0xfff0dc, maa: 0x7a6a56 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), R = 4.6, SE = K.mat(0xe4dccc, { emissive: 0x211f1a });
        K.pind(-R, -R, R, R, 0); K.mesh(new T.CircleGeometry(R + .3, 24).rotateX(-H2), M(0x8a857a), 0, 0, 0);
        for (let i = 0; i < 24; i++) { const a = (i + .5) / 24 * PI * 2; K.kastR(Math.sin(a) * (R + .2), Math.cos(a) * (R + .2), a, .67, .2, 0, 7, SE); }
        K.mesh(new T.RingGeometry(1.6, R + .3, 24).rotateX(H2), M(0xb8a888), 0, 7, 0);
        // the spiral stair: it starts opposite the door and winds up to the ceiling; the post in the middle
        const ast = i => { const a = .55 + i * .158; return [Math.sin(a) * 3.7, i * .19, Math.cos(a) * 3.7, a]; };
        for (let i = 0; i < 36; i++) { const [x, y, z, a] = ast(i); K.kastR(x, z, a, .33, .8, y + .1, y + .2, M(PU), y < 1.6); if (i % 3 == 0) { const xx = Math.sin(a) * 2.95, zz = Math.cos(a) * 2.95; K.box(xx - .04, y + .2, zz - .04, xx + .04, y + 1.2, zz + .04, M(MU), false); } if (i) { const [px, py, pz] = ast(i - 1), ax = Math.sin(a) * 2.95, az = Math.cos(a) * 2.95, bx = Math.sin(a - .158) * 2.95, bz = Math.cos(a - .158) * 2.95; const q = K.mesh(new T.BoxGeometry(Math.hypot(ax - bx, .19, az - bz), .07, .07), M(MU), (ax + bx) / 2, (y + py) / 2 + 1.2, (az + bz) / 2); q.rotation.set(0, Math.atan2(-(az - bz), ax - bx), Math.atan2(y - py, Math.hypot(ax - bx, az - bz)), 'YZX'); } }
        K.mesh(new T.CylinderGeometry(.25, .25, 7, 10), M(MU), 0, 3.5, 0); K.ring(0, 0, .35, 0, 7);
        // the door, two little windows
        K.kastR(-R + .02, 0, H2, 1, .08, 0, 2.6, M(0x8a2f28), false); K.uks(-R + .1, 0, H2, { to: null, label: 'Mine välja', w: 1.8 });
        for (const a of [PI - .5, .1]) { const x = Math.sin(a) * (R - .02), z = Math.cos(a) * (R - .02); K.kastR(x, z, a, .45, .06, 2.6, 4, M(VA), false); K.kastR(x * .995, z * .995, a, .33, .08, 2.7, 3.9, K.mat(0xbfe0e8, { emissive: 0x4a686c }), false); }
        // the keeper's table with the log book, the lamp on a shelf
        K.box(-1, .7, -3.9, .8, .78, -3, M(PU), false); for (const x of [-.9, .6]) K.box(x, 0, -3.8, x + .1, .7, -3.1, M(TU), false); K.takista(-1, 0, -3.9, .8, .8, -3);
        K.box(-.6, .78, -3.6, .1, .84, -3.2, M(0x6a2a24), false); K.box(-.55, .84, -3.57, .05, .86, -3.23, M(0xf4eede), false); K.mesh(new T.CylinderGeometry(.08, .07, .16, 8), M(0xe8e2d4), .5, .86, -3.4);
        K.box(1.4, 0, -4.1, 2.4, .9, -3.4, M(TU)); K.mesh(new T.CylinderGeometry(.35, .35, .5, 10), K.mat(0xbfe0e8, { emissive: 0x6a7a40 }), 1.9, 1.15, -3.75); K.mesh(new T.CylinderGeometry(.05, .4, .25, 10), M(MU), 1.9, 1.52, -3.75);
        const s = K.silt('204 ASTET. VIST', 2.2, .45, { bg: '#f0e6cc', fg: '#4a2a18' }); s.position.set(0, 1.9, -R + .12); K.g.add(s); K.lahti(s);
        const vaht = K.inimene({ x: 1.6, z: -2.2, a: -.6, nimi: 'majakavaht Ilmar', pose: 'seisab', jutt: ['trepp on keerd, pea ka varsti', 'all on soojem. üleval on vaade', 'külalisraamat on laual', 'pilet on jalgades', 'öösel põleb lamp, mina mitte'], look: { top: 0x2a3a5a, hair: 0xd8d8d8, age: 64 } });
        // climbing: he walks up the spiral and steps out on the gallery
        let tee = null;
        const ules = async q => { if (tee !== q) return; tee = null; const g = G(), [x, z] = K.linna(-3.8, 0), y = K.g.position.y + H; g.P.sc = null; await g.valja(); g.P.p.set(x, y + .05, z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = -H2; g.cv.pitch = .25; g.say(g.P, 'ÜLEVAL! jalad enam mitte', 3); if (!o.ules) { o.ules = 1; g.add(200, 'ronisid Pakri majakasse'); } };
        K.tegu({ id: 'ules', x: 1.9, z: 2.9, r: 2, label: 'Roni trepist üles', fn: () => { const g = G(), [x, y, z] = ast(0), c = K.linna(x, z); const q = tee = g.P.sc = { x: c[0], y: K.g.position.y, z: c[1], face: .55 + H2, k: 0, eye: 1.3, cam: [-2.2, .45, 4], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { m.legL?.rotation.set(Math.sin(t * 8) * .7, 0, 0); m.legR?.rotation.set(-Math.sin(t * 8) * .7, 0, 0); } }; heli(K, 'sammud'); g.say(g.P, 'üks. kaks. kolm', 2); } });
        K.tick(dt => { const q = tee; if (!q) return; const g = G(); if (g.P.sc !== q) { tee = null; return; } q.k += dt; const i = Math.min(30, q.k * 6), [x, y, z, a] = ast(i), c = K.linna(x, z); q.x = c[0]; q.z = c[1]; q.y = K.g.position.y + y + .2; q.face = a + H2; if (Math.floor(q.k * 3) != Math.floor((q.k - dt) * 3)) heli(K, 'sammud'); if (q.k > 5) ules(q); });
        K.tegu({ id: 'kiirelt', x: 0, z: 0, sc: 1, label: 'Jookse üles', on: () => !!tee && G()?.P?.sc === tee, fn: () => ules(tee) });
        K.tegu({ id: 'raamat', x: -.3, z: -2.3, r: 1.3, label: 'Kirjuta raamatusse', fn: () => { const g = G(); heli(K, 'sammud'); g.say(g.P, K.pick(['kirjutasin: olin siin', 'joonistasin opeli', 'kirjutasin: tuul']), 2.4); if (!o.raamat) { o.raamat = 1; g.add(50, 'kirjutasid külalisraamatusse'); } } });
        K.tegu({ id: 'kohv', x: 1.1, z: -2.6, r: 1.3, label: 'Joo vahi kohvi', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.say(vaht, K.pick(['see on eilne', 'must nagu öö merel', 'kruus on minu oma']), 2.4); } });
        K.tegu({ id: 'lamp', x: 2, z: -2.7, r: 1.2, label: 'Näpi majakapirni', fn: () => { const g = G(); g.say(vaht, 'ÄRA NÄPI', 2); g.hiljem?.(1.6, () => g.say(g.P, 'ainult vaatasin', 2)); } });
        K.valgus(0, 5.5, 0, 0xfff0d4, 9, 14); K.valgus(2, 2.4, -3, 0xffd890, 4, 7);
      } }
    }, tapp: []
  });
}
