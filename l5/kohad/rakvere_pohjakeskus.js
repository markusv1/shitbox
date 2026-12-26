// Põhjatu keskus, the big shopping centre at the edge of Rakvere on its real outline, with a car park front; inside one hall with shelf rows, little shops and a trolley rally against an old lady. Frame: the middle of the entrance wall, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf1f3f2, TU = 0x2c3238, HA = 0x9aa4aa, PU = 0xa9784c, KL = 0x5f93ab;
  let PILT;
  const silt = (K, i, w, h, x, y, z, a = 0) => { PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], j) => { g.fillStyle = bg; g.fillRect(0, j * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 44px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 494); })); const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m; };
  const kast = (K, x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s);
  // the walls of the real outline with window bands on them, and the flat roof
  const kest = (K, P, h, col, akn, katus = 0x4a5056) => {
    let ala = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; ala += x * v - u * z; }); const s = ala > 0 ? 1 : -1;
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length], dx = u - x, dz = v - z, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = s * dz / L, nz = -s * dx / L, mx = (x + u) / 2, mz = (z + v) / 2;
      K.kastR(mx, mz, a, L / 2, .18, -2.5, h, K.mat(col), true); K.kastR(mx, mz, a, L / 2 + .2, .24, h, h + .35, K.mat(TU), false);
      if (L > 3.5) for (const [y0, y1, c] of akn) { K.kastR(mx + nx * .2, mz + nz * .2, a, L / 2 - .6, .03, y0, y1, K.mat(c ?? KL, { emissive: 0x14242c }), false); const n = Math.floor((L - 1.2) / 2.8); for (let k = 1; k < n; k++) { const q = .6 + k * (L - 1.2) / n; K.kastR(x + dx * q / L + nx * .24, z + dz * q / L + nz * .24, a, .05, .03, y0, y1, K.mat(VA), false); } } });
    const p = []; for (const t of T.ShapeUtils.triangulateShape(P.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, c] = t.map(i => P[i]), yles = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const [x, z] of yles ? [a, b, c] : [a, c, b]) p.push(x, h, z); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(katus));
  };
  // a closed room: floor, four walls, ceiling
  const tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi = VA) => { K.pind(x0, z0, x1, z1, 0); kast(K, x0 - .2, -.2, z0 - .2, x1 + .2, 0, z1 + .2, porand); kast(K, x0 - .2, h, z0 - .2, x1 + .2, h + .1, z1 + .2, lagi); kast(K, x0 - .2, 0, z0 - .2, x0, h, z1 + .2, sein, true); kast(K, x1, 0, z0 - .2, x1 + .2, h, z1 + .2, sein, true); kast(K, x0, 0, z0 - .2, x1, h, z0, sein, true); kast(K, x0, 0, z1, x1, h, z1 + .2, sein, true); };
  // a door drawn on a wall, a = looking into the room
  const uksel = (K, x, z, a, to, label, w = 1.6, i) => { const s = Math.sin(a), c = Math.cos(a); K.kastR(x + s * .04, z + c * .04, a, w / 2 + .12, .03, 0, 2.42, K.mat(TU), false); K.kastR(x + s * .08, z + c * .08, a, w / 2, .03, 0, 2.3, K.mat(0x9fd0e0, { emissive: 0x304c58 }), false); if (i != null) silt(K, i, w + .7, .4, x + s * .14, 2.66, z + c * .14, a); K.uks(x + s * .1, z + c * .1, a, { to, label, w }); };
  // once per visit of the list: points and the like
  const kord = (K, k) => (K.o[k] = (K.o[k] || 0) + 1) == 1;
  // buying something to eat or drink, and saying something
  const osta = (K, id, x, z, label, hind, utle, p, tegi, soo = 1, y) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const g = K.G; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha jäi riietusruumi', 2.4); if (soo) g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); if (kord(K, id) && p) g.add(p, tegi); } });
  const laud = (K, x, z, c = 0xc8a070) => { kast(K, x - .55, .7, z - .55, x + .55, .77, z + .55, c); kast(K, x - .07, 0, z - .07, x + .07, .7, z + .07, TU); K.takista(x - .55, 0, z - .55, x + .55, .77, z + .55); for (const [d, a] of [[-1.05, 0], [1.05, PI]]) { kast(K, x - .25, .4, z + d - .25, x + .25, .46, z + d + .25, VA); kast(K, x - .04, 0, z + d - .04, x + .04, .4, z + d + .04, TU); kast(K, x - .25, .46, z + d * 1.23 - .03, x + .25, .95, z + d * 1.23 + .03, VA); K.iste(x, z + d, a, { h: .46 }); } };
  const taim = (K, x, z) => { kast(K, x - .25, 0, z - .25, x + .25, .55, z + .25, 0x8a5a3a, true); K.mesh(new T.ConeGeometry(.5, 1.5, 7), K.mat(0x3f7a44), x, 1.3, z); };
  const SILT = [['PÕHJATU KESKUS', '#c22a30', '#fff'], ['TOIT  APTEEK  LILLED  KÕIK', '#f2f0ea', '#22262c'], ['KÄRURALLI START', '#ffd23a', '#16181c'], ['APTEEK', '#1d7a4a', '#fff'], ['LILLEPOOD', '#d86a9a', '#fff'], ['KOHVIK PAUS', '#5a3a2a', '#ffe8c0'], ['PÕHJATU TOIDUPOOD', '#c22a30', '#fff'], ['RIIDED. -70%', '#16181c', '#fff']];
  const MAJA = [[212.1, -77.7], [167.4, -77.9], [92.7, -103.9], [46.3, -79.2], [35.8, -40.8], [36.1, -.1], [-35.9, .1], [-44.3, -50.9], [4, -51.4], [3.8, -76.8], [-15.1, -112.6], [-7, -117.2], [-2.5, -109.7], [19.2, -121.7], [17, -125.2], [32.9, -133.8], [37.5, -125.7], [42.7, -128.8], [37.4, -138.6], [42.2, -141.3], [32.8, -158], [27, -154.7], [24.7, -158.6], [53.2, -183.9], [64.4, -188.6], [62.9, -192.5], [73.7, -196.8], [72.2, -200.8], [82.7, -205], [81.7, -208], [84, -208.9], [83.5, -211.1], [85.6, -212.9], [117, -155.5], [135.5, -165.8]];
  // the race round the three shelf rows, and the way of the other one
  const RADA = [[-21, -10], [-21, -41], [-7, -41], [-7, -9], [7, -9], [7, -41], [21, -41], [21, -10]];
  Koht({
    id: 'rakvere_pohjakeskus', nimi: 'Põhjatu keskus', x: 90928.4, z: 4898.7, a: -1.815, r: 225, kaugus: 700, etak: [6113346], takso: [90915, 4904, -.3],
    valis(K) {
      const W = K.G?.W || World, maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      kest(K, MAJA, 10.5, 0xd8d8d2, [[.5, 3.6], [8.2, 9.8, 0xc22a30]], 0x5a5e62);
      // the tall red entrance, the canopy, the trolley shed, the price of fame on a pole
      kast(K, -9, 0, .2, 9, 12.6, .5, 0xc22a30); kast(K, -5, 0, .5, 5, 4, .6, K.mat(KL, { emissive: 0x14242c })); for (let x = -5; x <= 5; x += 2) kast(K, x - .06, 0, .6, x + .06, 4, .66, VA);
      kast(K, -7, 4.2, .2, 7, 4.6, 4, VA); for (const x of [-6.6, 6.6]) kast(K, x - .14, maa(x, 3.7) - .3, 3.6, x + .14, 4.2, 3.9, HA, true);
      uksel(K, 0, .8, 0, 'saal', 'Astu keskusesse', 3.4);
      silt(K, 0, 16, 2, 0, 10.6, .56); silt(K, 1, 11, 1.3, 0, 7, .56);
      { const x = 12, y = maa(x, 4); for (const z of [2.6, 6.4]) kast(K, x - 1.2, y, z - .05, x + 1.2, y + 1, z + .05, HA, true); kast(K, x - 1.3, y + 2, 2.4, x + 1.3, y + 2.1, 6.6, 0xc22a30); for (const z of [2.6, 6.4]) kast(K, x - 1.2, y, z - .04, x - 1.12, y + 2, z + .04, TU); for (let i = 0; i < 5; i++) { const z = 3.2 + i * .65; kast(K, x - .35, y + .45, z, x + .35, y + 1, z + .5, HA); kast(K, x - .3, y + .1, z + .1, x + .3, y + .18, z + .4, TU); } }
      { const x = -16, z = 14, y = maa(x, z); kast(K, x - .35, y - .5, z - .25, x + .35, y + 9, z + .25, HA, true); kast(K, x - 3, y + 9, z - .3, x + 3, y + 11.4, z + .3, 0xc22a30); silt(K, 0, 5.8, .9, x, y + 10.2, z + .31); silt(K, 0, 5.8, .9, x, y + 10.2, z - .31, PI); }
      for (let i = -5; i <= 5; i++) { const x = i * 2.8 - 1.4; for (const z of [10, 12.5]) kast(K, x - .06, maa(x, z) - .1, z - 1.2, x + .06, maa(x, z) + .06, z + 1.2, VA); }
    },
    kauge(K) { K.kastR(0, -26, 0, 36, 26, -2, 10.5, K.mat(0xd8d8d2), false); K.kastR(0, .2, 0, 9, .3, 0, 12.6, K.mat(0xc22a30), false); },
    sees: {
      saal: { h: 5.5, valgus: { taevas: 0xffffff, maa: 0x9a9690 }, tee(K) {
        const G = () => K.G, o = K.o;
        tuba(K, -33, -48, 33, -.3, 5.5, 0xe4e2dc, 0xcac6bc, 0xdadcdc);
        for (let x = -28; x <= 28; x += 8) kast(K, x - .15, 5.4, -46, x + .15, 5.5, -3, 0xfffbe8);
        uksel(K, 0, -.3, PI, null, 'Mine õue', 3.4);
        // the three shelf rows of the food shop
        const VARV = [0xc83a2a, 0xe0b020, 0x2a7a4a, 0x2a5aa0, 0x8a3a7a, 0xf0e8d0];
        for (const x of [-14, 0, 14]) { kast(K, x - .1, 0, -35, x + .1, 1.9, -15, HA); K.takista(x - .8, 0, -35, x + .8, 1.9, -15); for (let k = 0; k < 3; k++) { kast(K, x - .75, .2 + k * .55, -35, x + .75, .26 + k * .55, -15, VA); for (let i = 0; i < 16; i++) for (const s of [-1, 1]) kast(K, x + s * .15, .26 + k * .55, -34.8 + i * 1.23, x + s * .68, .56 + k * .55 + (i % 3) * .07, -33.9 + i * 1.23, VARV[(i + k * 2 + (x + 14) / 14 + (s > 0 ? 1 : 0)) % 6]); } }
        silt(K, 6, 7, .9, 0, 3.6, -47.9); silt(K, 2, 4, .6, -21, 3.2, -13.4); for (const x of [-23.2, -18.8]) kast(K, x - .08, 0, -13.5, x + .08, 2.9, -13.3, 0xc22a30, true); kast(K, -23.2, 0, -10.5, -18.8, .012, -10.2, VA);
        // arrows of the rally on the floor
        RADA.forEach(([x, z], i) => { const n = RADA[(i + 1) % RADA.length]; if (i == RADA.length - 1) return; const d = Math.atan2(n[0] - x, n[1] - z); for (let k = .25; k < .9; k += .25) { const m = K.mesh(new T.ConeGeometry(.5, .9, 3), K.mat(0xe8a020), x + (n[0] - x) * k, .02, z + (n[1] - z) * k); m.rotation.set(H2, d, 0, 'YXZ'); m.scale.z = .02; } });
        // the trolleys: his and the other one's
        const karu = (c) => { const q = new T.Group(), lisa = (g, mt, x, y, z) => { const m = new T.Mesh(g, K.mat(mt)); m.position.set(x, y, z); q.add(m); return m; }; lisa(new T.BoxGeometry(.7, .06, 1), HA, 0, .5, 0); for (const s of [-1, 1]) { lisa(new T.BoxGeometry(.04, .42, 1), HA, s * .35, .74, 0); lisa(new T.BoxGeometry(.05, .5, .05), TU, s * .3, .28, -.4); lisa(new T.BoxGeometry(.05, .4, .05), TU, s * .3, .25, .4); for (const z of [-.4, .4]) lisa(new T.BoxGeometry(.06, .14, .14), TU, s * .3, .07, z); } lisa(new T.BoxGeometry(.7, .42, .04), HA, 0, .74, .5); lisa(new T.BoxGeometry(.8, .06, .06), c, 0, 1.02, -.56); lisa(new T.BoxGeometry(.3, .25, .3), c, .1, .66, .1); K.g.add(q); K.lahti(q); return q; };
        const minu = karu(0xc22a30), tema = karu(0x2a5aa0); minu.position.set(-23.5, 0, -12); minu.rotation.y = PI; tema.position.set(-19, 0, -12); tema.rotation.y = PI;
        const memm = K.inimene({ x: -18.2, z: -12.8, a: -H2, nimi: 'käruproua Luule', pose: 'seisab', jutt: ['mina sõidan seda rada iga päev', 'piim on enne lõppu, ära peatu', 'kurvis kilud pudenevad'], look: { top: 0x2a5aa0, hair: 0xd8d4cc, age: 72, woman: 1 } });
        let q = null, v = null; const pikk = RADA.slice(1).map(([x, z], i) => Math.hypot(x - RADA[i][0], z - RADA[i][1])), kogu = pikk.reduce((a, b) => a + b, 0);
        const lopp = () => { const g = G(), s = q; q = null; v = null; minu.position.set(-23.5, 0, -12); minu.rotation.y = PI; tema.position.set(-19, 0, -12); tema.rotation.y = PI; memm.g.visible = true; if (s && g.P.sc === s.sc) { g.P.sc = null; const c = g.koht(K, -21, -8, PI); g.P.p.set(c.x, c.y + .05, c.z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = c.face; } };
        K.tick(dt => {
          const s = q, g = G(); if (!s) return; if (g.P.sc !== s.sc) { lopp(); return; } s.ok = Math.max(0, s.ok - dt); if (s.ok > 0) return; s.t += dt;
          const i = g.inp || { x: 0, y: 0 }; s.v += (i.y * 7 - s.v) * Math.min(1, dt * 1.8); s.a -= i.x * dt * 2.1;
          const nx = s.x + Math.sin(s.a) * s.v * dt, nz = s.z + Math.cos(s.a) * s.v * dt, vaba = (x, z) => { const [X, Z] = K.linna(x, z); return !g.hits(X, s.y0 + .1, Z, .42, 1.1) && x > -32.4 && x < 32.4 && z > -47.4 && z < -.9; }, nina = (x, z) => vaba(x, z) && vaba(x + Math.sin(s.a) * .9 * Math.sign(s.v || 1), z + Math.cos(s.a) * .9 * Math.sign(s.v || 1));
          if (nina(nx, nz)) { s.x = nx; s.z = nz; } else if (nina(nx, s.z)) { s.x = nx; s.v *= .97; } else if (nina(s.x, nz)) { s.z = nz; s.v *= .97; } else { if (Math.abs(s.v) > 3) { g.fx?.('klirin'); g.say(g.P, K.pick(['KOLAKS', 'vabandust, konservid', 'riiul hüppas ette']), 1.6); } s.v *= -.35; }
          const sc = s.sc, [X, Z] = K.linna(s.x, s.z); sc.x = X; sc.z = Z; sc.face = s.f0 + s.a; sc.cam[0] = sc.face;
          minu.position.set(s.x + Math.sin(s.a) * .85, 0, s.z + Math.cos(s.a) * .85); minu.rotation.y = s.a;
          const k = RADA[s.n]; if (Math.hypot(s.x - k[0], s.z - k[1]) < 5.5) { s.n++; g.fx?.('klirin'); if (s.n < RADA.length) g.say(g.P, `${s.n}/${RADA.length}`, 1); }
          if (v) { v.d = Math.min(kogu, v.d + dt * (4.3 + Math.sin(v.d * .2))); let d = v.d, j = 0; while (j < pikk.length - 1 && d > pikk[j]) d -= pikk[j++]; const a = RADA[j], b = RADA[j + 1]; tema.position.set(a[0] + (b[0] - a[0]) * d / pikk[j] + 1.2, 0, a[1] + (b[1] - a[1]) * d / pikk[j]); tema.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); if (v.d >= kogu && !v.ees) { v.ees = 1; g.say(g.P, 'Luule on juba kassas', 2.4); } }
          if (s.n >= RADA.length) { const aeg = +s.t.toFixed(1), voit = !v?.ees, rek = !o.aeg || aeg < o.aeg; if (rek) o.aeg = aeg; lopp(); g.fx?.('big'); g.say(g.P, `${aeg} s. ${voit ? 'VÕITSIN' : 'mutt oli kiirem'}`, 3.5); if (kord(K, 'ralli')) g.add(80, 'sõitsid käruralli läbi'); if (voit && kord(K, 'voit')) g.add(150, 'võitsid Luulet kärurallis'); }
        });
        K.tegu({ id: 'ralli', x: -21, z: -8, r: 2.6, label: 'Haara käru ja kihuta', fn: () => { const g = G(); if (g.P.sc) return; const c = g.koht(K, -21, -10, PI), f0 = g.koht(K, -21, -10, 0).face, out = g.koht(K, -21, -8, PI); q = { x: -21, z: -10, a: PI, v: 0, t: 0, n: 1, ok: 2, y0: c.y, f0 }; v = { d: 0 }; q.sc = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face, .5, 4.4], out: [out.x, out.y, out.z, out.face], pose: (m, t) => { const s = q?.v || 0, k = Math.sin(t * 9) * Math.min(1, Math.abs(s) / 3); m.body.rotation.x = .16; m.armL?.rotation.set(-1.25, 0, -.05); m.armR?.rotation.set(-1.25, 0, .05); m.legL?.rotation.set(k * .8, 0, 0); m.legR?.rotation.set(-k * .8, 0, 0); } }; memm.g.visible = true; g.say(g.P, 'valmis olla... LÄKS', 2); } });
        K.tegu({ id: 'jata', x: 0, z: 0, sc: 1, label: 'Jäta käru', on: () => !!q && G()?.P?.sc === q.sc, fn: () => { lopp(); G().say(G().P, 'käru jäi vahekäiku', 2); } });
        K.tegu({ id: 'tabel', x: -23, z: -4.5, label: 'Vaata ralli rekordit', fn: () => G().say(G().P, o.aeg ? `parim aeg ${o.aeg} sekundit` : 'tabel ootab esimest hullu', 3) });
        // things from the shelves
        osta(K, 'leib', -12.4, -25, 'Haara pätsike leiba', 2, ['soe veel. vist', 'sõin kassani ära'], 20, 'sõid poeleiba');
        osta(K, 'vorst', 1.7, -20, 'Maitse vorsti', 0, ['tasuta proov, viies ring', 'see on küll ainult vorst'], 20, 'maitsesid kõik vorstid ära');
        osta(K, 'limpsi', 15.7, -28, 'Osta limonaad (2 €)', 2, ['mullid ninas', 'kollane maitse'], 20, 'jõid keskuse limonaadi');
        // the little shops along the walls
        const pood = (x, z, s, i) => { silt(K, i, 4.6, .65, x + s * 4.92, 3.3, z, -s * H2); kast(K, x - .35, 0, z - 2.2, x + .35, 1.05, z + 2.2, 0xd8d0c0, true); kast(K, x - .4, 1.05, z - 2.25, x + .4, 1.12, z + 2.25, TU); for (const d of [-4, 4]) kast(K, x - .5, 0, z + d - .1, x + s * 5, 3, z + d + .1, VA, true); for (let k = 0; k < 3; k++) kast(K, x + s * 4.4, .7 + k * .7, z - 3, x + s * 5, .76 + k * .7, z + 3, PU); };
        pood(-28, -22, -1, 3); pood(-28, -38, -1, 4); pood(28, -12, 1, 5); pood(28, -34, 1, 7);
        for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) kast(K, -32.9, .76 + k * .7, -24.7 + i * .65, -32.5, 1.1 + k * .7, -24.3 + i * .65, (i + k) % 3 ? VA : 0x1d7a4a);
        for (let i = 0; i < 14; i++) { const x = -32 + (i % 2) * .8, z = -41 + i * .45; K.mesh(new T.CylinderGeometry(.16, .12, .35, 8), K.mat(HA), x, .18, z); K.mesh(new T.IcosahedronGeometry(.24, 0), K.mat(VARV[i % 5]), x, .55, z); }
        for (let i = 0; i < 9; i++) kast(K, 32.2, .9, -37 + i * .7, 32.8, 1.9, -36.55 + i * .7, VARV[i % 6]);
        const rohi = K.inimene({ x: -28.85, z: -22, a: H2, nimi: 'apteeker Tiina', pose: 'tootab', jutt: ['retsept on v', 'pohmelli vastu müün vett', 'plaastrid on allahindluses'], look: { top: 0xf0f4f0, hair: 0x5b3a22, age: 48, woman: 1 } });
        osta(K, 'valu', -26.6, -22, 'Osta peavalurohi (3 €)', 3, ['pea lubab paremaks minna', 'mõjub eile'], 30, 'ostsid apteegist rohu');
        K.inimene({ x: -28.85, z: -38, a: H2, nimi: 'lillemüüja Ene', pose: 'tootab', jutt: ['kellele lilled, naisele v', 'paaritu arv, ikka paaritu', 'kaktus ei solvu'], look: { top: 0x3f7a44, hair: 0xb8642a, age: 55, woman: 1 } });
        K.tegu({ id: 'lill', x: -26.6, z: -38, label: 'Osta üks nelk (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(g.P, 'korjan murult', 2.2); g.say(g.P, K.pick(['nelk rinnas, härra mis härra', 'see on emale. ausalt']), 2.4); if (kord(K, 'nelk')) g.add(30, 'ostsid lille'); } });
        laud(K, 24, -8); laud(K, 24, -15.5);
        K.inimene({ x: 28.85, z: -12, a: -H2, nimi: 'kohvikuneiu Kati', pose: 'tootab', jutt: ['kohuke on värske', 'pirukas on eilne, odavam', 'mehed ootavad siin, naised poodlevad'], look: { top: 0x5a3a2a, hair: 0xd8b050, age: 22, woman: 1 } });
        osta(K, 'pirukas', 26.6, -12, 'Söö pirukas (2 €)', 2, ['täidis on kuskil teises otsas', 'rasv jooksis lõuale'], 30, 'sõid kohvikus piruka');
        K.inimene({ x: 24, z: -6.95, y: .42, a: PI, nimi: 'ootav mees Peeter', pose: 'istub', jutt: ['naine läks korraks', 'see oli neljapäeval', 'ära küsi, mis seal poes on'], look: { top: 0x4a5a3a, hair: 0x888888, age: 56 } });
        K.tegu({ id: 'proov', x: 26.6, z: -34, label: 'Proovi kaabut', fn: () => { const g = G(); g.say(g.P, K.pick(['peegel naeris', 'näen välja nagu vallavanem', 'liiga väike. pea on suur']), 2.4); if (kord(K, 'kaabu')) g.add(20, 'proovisid allahindluse kaabut'); } });
        for (const [x, z] of [[-6, -3], [6, -3], [-31, -2], [31, -2], [-31, -46], [31, -46]]) taim(K, x, z);
        K.valgus(-18, 5, -24, 0xfff4e0, 10, 36); K.valgus(18, 5, -24, 0xfff4e0, 10, 36); K.valgus(0, 5, -8, 0xffffff, 8, 24);
      } }
    }, tapp: []
  });
}
