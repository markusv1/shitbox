// Taagepera loss: the Art Nouveau manor of 1912 with the tall round tower, fieldstone plinth, red roofs and the balcony over the door; the fireplace hall, a haunted guest room and the tower top. Frame: the middle of the house, +z the north front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe4d9bc, VALGE = 0xf4f0e4, KIVI = 0x8b857a, KATUS = 0x964234, TUME = 0x2a241e, PUIT = 0x5a3a24, KLAAS = 0x2e3c48, PUNA = 0x7a1f2a, H = 10;
  const P = [[29, 11.2], [30.7, 12.7], [30.8, 14], [30, 15.7], [28.7, 16.2], [27, 15.5], [22.2, 15.7], [22.2, 14.2], [8.5, 14], [7.7, 16.7], [6, 18], [3.7, 18.2], [2.7, 17.2], [1.5, 16.2], [-1.8, 20], [-8, 13], [-9, 14], [-10, 14], [-11.5, 13], [-12, 11.2], [-12, 10.7], [-9.8, 8.7], [-12, 5.7], [-14, 6], [-15.3, 5.2], [-16, 4.5], [-16.3, .5], [-18.3, -1.5], [-21.5, 1.2], [-24.8, -2.3], [-27.3, 0], [-33, -6.5], [-31.5, -7.8], [-32.5, -10.3], [-32.3, -11.5], [-12.8, -28.3], [-4.3, -18.5], [-7.5, -15.5], [-3.8, -11.3], [-2.8, -12], [-.5, -9], [1.2, -8.3], [2.5, -7.3], [4, -4.3], [28.7, -4.5]];
  const tyk = list => { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  const sees = (x, z) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return (p[1] > z) != (q[1] > z) && x < p[0] + (z - p[1]) / (q[1] - p[1]) * (q[0] - p[0]) ? !s : s; }, false);
  const tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi = VALGE) => { const X = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, K.mat(col), !!s); K.pind(x0, z0, x1, z1, 0); X(x0, -.2, z0, x1, 0, z1, porand); X(x0, h, z0, x1, h + .15, z1, lagi); X(x0 - .2, 0, z0, x0, h, z1, sein, 1); X(x1, 0, z0, x1 + .2, h, z1, sein, 1); X(x0, 0, z0 - .2, x1, h, z0, sein, 1); X(x0, 0, z1, x1, h, z1 + .2, sein, 1); };
  Koht({
    id: 'taagepera_loss', nimi: 'Taagepera loss', x: 56475, z: 158815, a: PI, r: 46, kaugus: 900, etak: [230323], takso: [56474.7, 158779.8, -1.57], tapp: [],
    kauge(K) { K.mesh(new T.CylinderGeometry(4.3, 4.3, 32, 10), K.mat(SEIN), 25, 16, 7); K.mesh(new T.ConeGeometry(5.2, 8, 10), K.mat(KATUS), 25, 36, 7); K.mesh(new T.BoxGeometry(40, H, 16), K.mat(SEIN), 0, H / 2, 2); K.mesh(new T.ConeGeometry(20, 6, 4).rotateY(PI / 4).scale(1.4, 1, .55), K.mat(KATUS), 0, H + 3, 2); },
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      P.forEach((p, i) => {
        const q = P[(i + 1) % P.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2, r = Math.atan2(-dz, dx);
        K.kastR(mx, mz, r, L / 2 + .05, .15, -4, H, c(SEIN), true); K.kastR(mx, mz, r, L / 2 + .12, .26, -4, 1.9, c(KIVI), false); K.kastR(mx, mz, r, L / 2 + .2, .3, H - .25, H + .15, c(VALGE), false);
        if (L < 2.6) return;
        let nx = -dz / L, nz = dx / L; if (sees(mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; }
        const a = Math.atan2(nx, nz), n = Math.max(1, Math.floor(L / 3.2));
        for (let k = 0; k < n; k++) for (const [y, h, w] of [[2.5, 1.9, 1.3], [5.4, 2, 1.2], [8.2, 1.1, .9]]) {
          const t = (k + .5) / n, x = p[0] + dx * t, z = p[1] + dz * t, osa = (off, hw, y0, y1, col) => K.kastR(x + nx * off, z + nz * off, a, hw, .02, y0, y1, c(col), false);
          if (y < 4 && Math.abs(x - 13) < 3.4 && z > 13) continue;
          osa(.17, w / 2 + .12, y - .12, y + h + .12, VALGE); osa(.2, w / 2, y, y + h, KLAAS); osa(.23, .035, y, y + h, VALGE); if (h > 1.5) osa(.23, w / 2, y + h * .66, y + h * .66 + .07, VALGE);
        }
      });
      K.mesh(new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(p[0], -p[1])))).rotateX(-H2), c(0x6a6660), 0, H, 0);
      const katus = (cx, cz, a, hw, hd, h, i) => { const C = Math.cos(a), S = Math.sin(a), Q = (u, y, v) => [cx + u * C + v * S, y, cz - u * S + v * C], r = hw - i, Y = H + .1; K.mesh(tyk([[Q(-hw, Y, hd), Q(hw, Y, hd), Q(r, Y + h, 0), Q(-r, Y + h, 0)], [Q(hw, Y, -hd), Q(-hw, Y, -hd), Q(-r, Y + h, 0), Q(r, Y + h, 0)], [Q(hw, Y, hd), Q(hw, Y, -hd), Q(r, Y + h, 0)], [Q(-hw, Y, -hd), Q(-hw, Y, hd), Q(-r, Y + h, 0)]]), c(KATUS)); };
      katus(16, 4.8, 0, 12.8, 9.2, 6.4, 7); katus(-9.5, -.3, 2.44, 20, 9, 5.8, 6); katus(-18.3, -15, .708, 13, 6.4, 6.8, 4);
      const viil = (x, z, a, hw, h) => { const C = Math.cos(a), S = Math.sin(a), Q = (u, y, v) => [x + u * C + v * S, y, z - u * S + v * C]; K.mesh(tyk([[Q(-hw, H, .2), Q(hw, H, .2), Q(0, H + h, .2)]]), c(SEIN)); K.mesh(tyk([[Q(-hw - .5, H - .1, .6), Q(0, H + h + .4, .6), Q(0, H + h + .4, -5), Q(-hw - .5, H - .1, -5)], [Q(0, H + h + .4, .6), Q(hw + .5, H - .1, .6), Q(hw + .5, H - .1, -5), Q(0, H + h + .4, -5)]]), c(KATUS)); for (const u of [-.8, 0, .8]) K.kastR(...[Q(u, 0, .24)[0], Q(u, 0, .24)[2]], a, .22, .03, H + .6, H + 2.3 - Math.abs(u), c(KLAAS), false); };
      viil(13, 14.1, 0, 5, 5.6); viil(-22, -1, .708, 3.6, 4.4); viil(-21, -21, -2.43, 4.4, 5); viil(17, -4.6, PI, 4.2, 4.6);
      for (const [x, z] of [[9, 4], [20, 2], [-6, 2], [-14, -8], [-22, -16]]) { X(x - .5, H + 2, z - .5, x + .5, H + 8.2, z + .5, 0x9a6a54); X(x - .65, H + 8.2, z - .65, x + .65, H + 8.5, z + .65, TUME); }
      const tx = 25, tz = 7, sil = (r0, r1, y0, y1, col, n = 14) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, n), c(col), tx, (y0 + y1) / 2, tz);
      sil(4.5, 4.5, -4, 2.4, KIVI); sil(4.3, 4.2, 2.4, 28, SEIN); sil(5, 5, 28, 28.6, VALGE); sil(3.7, 3.7, 28.6, 31.6, SEIN); sil(4.4, 4.4, 31.6, 32, VALGE); sil(4.6, 2, 32, 35.2, KATUS); sil(2, .3, 35.2, 39, KATUS); K.ring(tx, tz, 4.5, -4, 28);
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; K.kastR(tx + Math.sin(a) * 4.85, tz + Math.cos(a) * 4.85, a, .5, .12, 28.6, 29.5, c(SEIN), false); if (i % 2) { K.kastR(tx + Math.sin(a) * 3.66, tz + Math.cos(a) * 3.66, a, .3, .04, 29.4, 31, c(KLAAS), false); for (const y of [13, 17.5, 21.5]) K.kastR(tx + Math.sin(a) * 4.24, tz + Math.cos(a) * 4.24, a, .25, .06, y + (i % 4) * .4, y + 1.7 + (i % 4) * .4, c(KLAAS), false); } }
      X(tx - .04, 39, tz - .04, tx + .04, 41, tz + .04, TUME); X(tx + .04, 40.2, tz - .02, tx + 1.2, 40.9, tz + .02, PUNA);
      for (const [x, z, y0, y1] of [[29.4, 14.4, -4, 13], [-12, 12, 5, 12.5], [-31, -7, 6, 12.5]]) { K.mesh(new T.CylinderGeometry(1.5, 1.5, y1 - y0, 10), c(SEIN), x, (y0 + y1) / 2, z); K.mesh(new T.ConeGeometry(1.9, 3.4, 10), c(KATUS), x, y1 + 1.7, z); if (y0 > 0) K.mesh(new T.ConeGeometry(1.5, 1.6, 10).rotateX(PI), c(KIVI), x, y0 - .8, z); K.mesh(new T.CylinderGeometry(1.53, 1.53, 1.2, 10, 1, true), c(KLAAS), x, y1 - 1.7, z); }
      { const y = maa(13, 16.5); X(10.6, y - .3, 14.2, 15.4, 3.3, 14.35, KIVI); X(11.7, y, 14.35, 14.3, y + 2.6, 14.45, VALGE); for (const s of [-1, 1]) { X(13 + s * .08, y, 14.45, 13 + s * 1.15, y + 2.45, 14.5, PUIT); X(13 + s * .35, y + 1.3, 14.5, 13 + s * .9, y + 2.1, 14.52, KLAAS); }
        for (const x of [10.4, 15.6]) { K.mesh(new T.CylinderGeometry(.5, .62, 3.4 - y, 10), c(0x9a8a86), x, (3.4 + y) / 2, 16.4); K.ring(x, 16.4, .62, y, 3.4); }
        const d = (r, y0, y1, col) => { const m = K.mesh(new T.CylinderGeometry(r, r, y1 - y0, 14, 1, false, -H2, PI), c(col), 13, (y0 + y1) / 2, 14.2); m.scale.z = .75; }; d(3.5, 3.4, 3.9, VALGE); d(3.4, 4.6, 5, SEIN);
        for (let i = 0; i <= 8; i++) { const a = -H2 + i * PI / 8; X(13 + Math.sin(a) * 3.3 - .06, 3.9, 14.2 + Math.cos(a) * 2.45 - .06, 13 + Math.sin(a) * 3.3 + .06, 4.6, 14.2 + Math.cos(a) * 2.45 + .06, TUME); }
        for (let i = 0; i < 3; i++) X(11.2 + i * .15, y - .3, 14.4, 14.8 - i * .15, y + .1 - i * .03, 15.3 + i * .4, KIVI);
        const s = K.silt('TAAGEPERA LOSS', 3.4, .45, { bg: '#2a241e', fg: '#e8d8a8' }); s.position.set(13, 3.2, 14.55);
        K.uks(13, 15, 0, { to: 'saal', label: 'Astu lossi', w: 2, y });
        K.tegu({ id: 'torn', x: 22, z: 22, y: maa(22, 22), r: 2.4, label: 'Vaata torni', fn: () => { const g = G(); g.say(g.P, K.pick(['nelikümmend meetrit uhkust', 'keegi lehvitas aknast. keegi pole seal', 'kael jäi kangeks']), 2.8); if (!o.torn) { o.torn = 1; g.add(30, 'vahtisid Taagepera torni'); } } });
        K.inimene({ x: 8.6, z: 18.6, y: maa(8.6, 18.6), a: .3, pose: 'seisab', nimi: 'aednik Elmar', look: { age: 62, hair: 0x9a9a90, beard: true, top: 0x3a5a34 }, jutt: ['loss on suurem kui mu pension', 'öösel on tornis tuli. pirn ammu läbi', 'muru ära tallu', 'proua käib kell kaksteist, ära küsi'] });
        const by = maa(19, 19); X(17.9, by + .42, 18.75, 20.1, by + .5, 19.25, PUIT); X(17.9, by + .55, 18.68, 20.1, by + .95, 18.76, PUIT); for (const x of [18, 19.9]) X(x, by - .2, 18.8, x + .1, by + .42, 19.2, TUME); K.takista(17.9, by, 18.68, 20.1, by + .45, 19.25); K.iste(19, 19, 0, { h: .5, y: by }); }
    },
    sees: {
      saal: {
        h: 4.6, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, 5, -2, 21, 14, 4.6, 0xd9ccaa, 0x6a4228);
          for (const x of [9, 13, 17]) for (const z of [2, 6, 10]) { const m = K.mesh(new T.CylinderGeometry(2, 2, 4, 10, 1, true, H2, PI), c(0xefe8d4, { side: T.BackSide }), x, 3.6, z); m.rotation.x = H2; m.scale.z = .45; }
          for (const x of [7, 11, 15, 19]) X(x - .14, 4, -2, x + .14, 4.6, 14, 0x8a7458);
          K.uks(13, 13.9, PI, { to: null, label: 'Mine õue', w: 2 });
          K.uks(5.1, 6, H2, { to: 'tuba', label: 'Mine külalistetuppa', w: 1.4 });
          K.uks(20.9, 10, -H2, { to: 'torn', label: 'Roni torni', w: 1.2 });
          for (const z of [1.5, 9]) K.valgus(13, 3.4, z, 0xffd8a0, 8, 13);
          X(10, 0, -2, 16, 2.4, -.9, KIVI, true); X(11, 2.4, -2, 15, 4.6, -1.3, KIVI); X(9.8, 2.4, -2, 16.2, 2.7, -.7, 0x6a645a); X(11.4, .25, -.92, 14.6, 1.7, -.88, 0x14100c); X(10.6, 0, -.9, 15.4, .25, -.2, 0x6a645a);
          const leegid = [0, 1, 2].map(i => K.lahti(K.mesh(new T.ConeGeometry(.22, .8, 6), c([0xff7a10, 0xffb020, 0xff5a08][i], { emissive: [0xd05000, 0xc88000, 0xb03000][i] }), 12.4 + i * .6, .65, -.75)));
          K.tick((dt, t) => leegid.forEach((m, i) => m.scale.y = 1 + .25 * Math.sin(t * 5 + i * 2)));
          K.valgus(13, 1.2, .3, 0xff8a30, 6, 6);
          K.tegu({ id: 'kamin', x: 13, z: .6, r: 1.6, label: 'Soojenda end kamina ees', fn: () => { const g = G(); g.varu?.elu?.lahe?.(12); g.say(g.P, K.pick(['soe mõis, soe mees', 'sokid hakkasid suitsema', 'siin võiks talvituda']), 2.6); } });
          for (const [x, a] of [[10.2, .5], [15.8, -.5]]) K.asi('tugitool', x, 1.9, PI + a, { col: PUNA });
          X(12, .02, .2, 14, .03, 3.4, PUNA); K.asi('laud_ymar', 13, 2.8, 0);
          X(17.6, 0, 1, 18.4, 1.1, 4.4, PUIT, true); X(17.5, 1.1, .9, 18.5, 1.18, 4.5, 0xc8b890); K.mesh(new T.CylinderGeometry(.05, .14, .12, 8), c(0xd8b040), 17.9, 1.24, 2);
          const rag = K.inimene({ x: 19.3, z: 2.7, a: -H2, pose: 'seisab', nimi: 'portjee Ragnar', look: { age: 49, hair: 0x1a1614, top: 0x2a1c3a, glasses: 1 }, jutt: ['tere tulemast lossi', 'tuba kolm on kummitusega, lisatasuta', 'torni trepp on keerdus, pea ka', 'võlvid on vanad, ära karju'] });
          K.tegu({ id: 'vein', x: 16.8, z: 2.7, r: 1.2, label: 'Telli veini (6 €)', fn: () => { const g = G(); if (!g.maksa(6)) return g.say(rag, 'lossis võlgu ei jooda', 2.6); g.fx('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, K.pick(['aadlik tunne', 'maitseb nagu vana raha', 'väike sõrm läks ise püsti']), 2.6); if (!o.vein) { o.vein = 1; g.add(30, 'jõid lossis veini'); } } });
          K.tegu({ id: 'kell', x: 16.8, z: 1, r: 1.1, label: 'Löö portjee kella', fn: () => { const g = G(); g.fx('clank'); g.say(rag, K.pick(['ma olen SIINSAMAS', 'veel kord ja kell läheb torni', 'kuulsin juba']), 2.4); } });
          X(6, 0, 11.6, 7.2, .2, 12.8, TUME, true); for (const x of [6.35, 6.7]) X(x, .2, 12.1, x + .22, 1, 12.35, 0x8a9098); X(6.3, 1, 11.95, 6.95, 1.7, 12.45, 0x9aa0a8); K.mesh(K.sph(.24, 8, 6), c(0xa8aeb6), 6.62, 1.95, 12.2); X(7.02, .2, 12.15, 7.08, 2.5, 12.21, PUIT); X(6.95, 2.2, 12.1, 7.15, 2.6, 12.26, 0xb8bec6);
          K.tegu({ id: 'ryytel', x: 7.6, z: 10.8, r: 1.4, label: 'Tervita rüütlit', fn: () => { const g = G(), n = o.ryytel = (o.ryytel || 0) + 1; g.say(g.P, ['tere, onu', 'ta noogutas. VIST', 'tühi seest nagu mu rahakott'][(n - 1) % 3], 2.4); if (n == 2) g.add(30, 'sõbrunesid rüütliga'); } });
        }
      },
      tuba: {
        h: 3.4, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, 5, -3, 14, 6, 3.4, 0x4a5a58, 0x5a3a24, 0xc8c0ac);
          K.uks(13.9, 3, -H2, { to: 'saal', label: 'Mine saali', w: 1.4 });
          K.valgus(9.5, 2.8, 2, 0xffc890, 4, 8); K.valgus(7, 2, -1.5, 0x90a8e0, 4, 6);
          X(7.6, 1, -3, 9.4, 2.7, -2.96, VALGE); X(7.7, 1.1, -2.96, 9.3, 2.6, -2.94, 0x1c2440); K.mesh(new T.CircleGeometry(.18, 10), c(0xf0ecc0, { emissive: 0xb0a860 }), 8.9, 2.25, -2.93); for (const x of [7.3, 9.3]) X(x, .9, -2.94, x + .4, 2.9, -2.85, PUNA);
          K.asi('voodi', 6.1, -1.6, 0); K.asi('kapp', 12, -2.6, 0); K.asi('kummut', 5.4, 3.6, H2);
          X(10.6, .8, 5.95, 11.6, 2.5, 6, 0xb8963a); X(10.7, .9, 5.92, 11.5, 2.4, 5.95, 0x9ab0c0);
          const mat = new T.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0, depthWrite: false }), vaim = new T.Group(); vaim.position.set(10.5, 0, -.6); K.g.add(vaim); K.lahti(vaim);
          for (const [g, y] of [[new T.ConeGeometry(.42, 1.45, 10), .95], [new T.SphereGeometry(.19, 10, 8), 1.82]]) { const m = new T.Mesh(g, mat); m.position.y = y; vaim.add(m); }
          let aeg = 0; vaim.visible = false;
          K.tick((dt, t) => { if (aeg > 0) aeg -= dt; mat.opacity = Math.max(0, Math.min(.55, Math.min(aeg, 9 - aeg) * .4)); vaim.visible = mat.opacity > 0; vaim.position.y = .15 + .08 * Math.sin(t * 1.3); });
          K.tegu({ id: 'vaim', x: 9, z: 2.6, r: 1.8, label: 'Kutsu kummitust', fn: () => { const g = G(); aeg = 9; g.say(g.P, 'proua... olete siin v', 2.4); g.hiljem?.(2.6, () => g.say(g.P, K.pick(['AI EMAKE', 'ma ainult küsisin', 'ta viipas ukse poole. saan aru']), 2.6)); if (!o.vaim) { o.vaim = 1; g.add(90, 'nägid Taagepera valget daami'); } } });
          K.tegu({ id: 'peegel', x: 11, z: 4.8, r: 1.1, label: 'Vaata peeglisse', fn: () => { const g = G(); g.say(g.P, K.pick(['olen see mina v', 'keegi seisis mu taga. toatuhvlites', 'habe võiks korras olla']), 2.6); } });
          K.tegu({ id: 'voodi', x: 7.6, z: -1.2, r: 1.2, label: 'Katsu patja', fn: () => { const g = G(); g.say(g.P, K.pick(['soe. keegi just tõusis', 'sulepadi, mitte nagu kodus', 'all on vana võti. jätan']), 2.6); } });
        }
      },
      torn: {
        valis: true, auk: false, h: 2.8, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, Y = 24, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          K.pind(22.4, 4.4, 27.6, 9.6, Y); X(22.4, Y - .2, 4.4, 27.6, Y, 9.6, PUIT); X(22.4, Y + 2.8, 4.4, 27.6, Y + 2.95, 9.6, 0x3a2a1c);
          for (const [x0, z0, x1, z1] of [[22.4, 4.4, 27.6, 4.4], [22.4, 9.6, 27.6, 9.6], [22.4, 4.4, 22.4, 9.6], [27.6, 4.4, 27.6, 9.6]]) K.sein(x0, z0, x1, z1, { h: 2.8, t: .16, y: Y, m: c(SEIN), aken: [[2.6, 3.4, .9, 2.3]] });
          K.uks(22.6, 7, H2, { to: 'saal', label: 'Roni alla', w: 1.1, y: Y });
          K.valgus(25, Y + 2.4, 7, 0xffe8c8, 4, 7);
          K.tegu({ id: 'vaade', x: 25, z: 8.6, y: Y, r: 1.4, label: 'Vaata tornist välja', fn: () => { const g = G(); g.say(g.P, K.pick(['terve Mulgimaa peopesal', 'all on aednik. täpi suurune', 'tuul tahab mu mütsi']), 2.8); if (!o.vaade) { o.vaade = 1; g.add(60, 'ronisid lossi torni tippu'); } } });
          X(26.6, Y, 4.6, 27.4, Y + .5, 5.6, PUIT, true); K.tegu({ id: 'kirst', x: 26.4, z: 6.2, y: Y, r: 1.1, label: 'Ava kirst', fn: () => { const g = G(); g.fx('click'); g.say(g.P, K.pick(['tühi. ainult tolm', 'kiri: ära tule öösel', 'üks vana kinnas']), 2.6); } });
        }
      }
    }
  });
}
