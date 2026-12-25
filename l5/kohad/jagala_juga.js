// Jägala juga: the widest natural waterfall, a U-shaped limestone step with brown water falling over it; one can wade along the lip, walk behind the curtain and in winter lick icicles. Frame: the middle of the lip, +z downstream (west), +x south.
{
  const T = THREE, PI = Math.PI;
  const X0 = -27, X1 = 19, TOP = 27, LAVA = 1.9, zl = x => -3 + 5 * ((x + 4) / 23) ** 2;
  let MP, MJ, MV;
  const pildid = K => {
    if (MP) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const kord = m => (m.map.wrapS = m.map.wrapT = T.RepeatWrapping, m.side = T.DoubleSide, m);
    MP = kord(K.tex(256, 256, g => { g.fillStyle = '#6a6254'; g.fillRect(0, 0, 256, 256); let y = 0; while (y < 256) { const h = 7 + r() * 14; let x = -r() * 40; while (x < 256) { const w = 50 + r() * 150, v = r() * 34; g.fillStyle = `rgb(${138 + v | 0},${126 + v | 0},${104 + v * .8 | 0})`; for (const X of [x, x - 256]) { g.beginPath(); g.moveTo(X, y + 1 + r() * 3); for (let k = 1; k <= 4; k++) g.lineTo(X + (w - 2) * k / 4, y + 1 + r() * 3); for (let k = 4; k >= 0; k--) g.lineTo(X + (w - 2) * k / 4, y + h - r() * 3); g.fill(); } x += w; } if (r() < .3) { g.fillStyle = 'rgba(70,96,44,.45)'; g.fillRect(r() * 200, y, 40 + r() * 80, 4); } y += h; } }));
    // falling water: brown river water gone white
    const juga = (bg, n, a) => g => { g.clearRect(0, 0, 256, 256); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); } for (let i = 0; i < n; i++) { const x = r() * 256, y = r() * 256, l = 30 + r() * 120, v = r(); g.fillStyle = v < .2 ? `rgba(214,170,110,${a})` : `rgba(${238 + v * 17 | 0},${240 + v * 15 | 0},255,${a * (.5 + r() * .5)})`; for (const yy of [y, y - 256]) g.fillRect(x, yy, 1.5 + r() * 5, l); } };
    MJ = kord(K.tex(256, 256, juga('#c9b99a', 420, .9)));
    // the river above: the same streaks, stained brown
    MV = MJ.clone(); MV.color.set(0x8a6e48); MV.transparent = true; MV.opacity = .92;
  };
  // a band along the lip: profile points [dz from the lip, y]
  const vooder = (K, prof, m, n = 24, x0 = X0, x1 = X1) => {
    const p = [], u = [], l = [0]; for (let j = 1; j < prof.length; j++) l.push(l[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < prof.length; j++) {
      const q = (a, b) => { const x = x0 + (x1 - x0) * a / n; p.push(x, prof[b][1] + Math.sin(a * 2.7 + b) * .06, zl(x) + prof[b][0] + Math.sin(a * 1.9 + b * 2.3) * .12); u.push(x / 4, -l[b] / 4); };
      q(i, j); q(i + 1, j + 1); q(i + 1, j); q(i, j); q(i, j + 1); q(i + 1, j + 1);
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return K.mesh(g, m);
  };
  const plokk = (K, x0, y0, z0, x1, y1, z1, solid = true) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), u = g.attributes.uv, s = [[z1 - z0, y1 - y0], [z1 - z0, y1 - y0], [x1 - x0, z1 - z0], [x1 - x0, z1 - z0], [x1 - x0, y1 - y0], [x1 - x0, y1 - y0]]; for (let i = 0; i < 24; i++) { const [a, b] = s[i / 4 | 0]; u.setXY(i, u.getX(i) * a / 4, u.getY(i) * b / 4); } K.mesh(g, MP, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); if (solid) K.takista(x0, y0, z0, x1, y1, z1); };
  const joaProf = Y => [[-1.6, Y + .02], [-.6, Y - .08], [0, Y - .7], [.35, Y - 2.4], [.55, Y - 4.4], [.75, -1.2]];
  Koht({
    id: 'jagala_juga', nimi: 'Jägala juga', x: 24832, z: -2829, a: -PI / 2, r: 60, kaugus: 450, takso: [24815, -2945, PI / 2],
    valis(K) {
      pildid(K); const G = () => K.G, o = K.o, W = K.G?.W, M = c => K.mat(c);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, Y = TOP - K.g.position.y;
      // ---- the water: the lip, the curtain, the river above
      K.lahti(vooder(K, joaProf(Y), MJ));
      K.lahti(vooder(K, [[-72, Y - .02], [-40, Y], [-20, Y], [-8, Y], [-1.6, Y + .02]], MV, 16));
      // ---- the rock: the face behind, the step under the river, the banks
      vooder(K, [[-3.3, -2], [-3.1, Y * .3], [-3.4, Y * .55], [-2.9, Y - 1.2], [-1.7, Y - .55], [-1.55, Y - .08]], MP);
      vooder(K, [[-8.2, Y - .9], [-8, Y - .12], [-1.6, Y - .1]], MP);
      // the shelf behind the curtain: it climbs where the river bed does, or one would be in deep water
      const yl = x => Math.max(LAVA, ...[x - 1, x, x + 1].flatMap(u => [-.4, -1.8, -3.2].map(d => maa(u, zl(u) + d) + 1.0)));
      for (let x = -20; x < 18; x += 2) {
        const e = x + 2, ya = yl(x), yb = yl(e), g = new T.BufferGeometry(), a = [x, ya - .03, zl(x) - 3.2], b = [e, yb - .03, zl(e) - 3.2], c = [e, yb - .03, zl(e) - .5], d = [x, ya - .03, zl(x) - .5], f = [e, -2, zl(e) - .6], h = [x, -2, zl(x) - .6];
        g.setAttribute('position', new T.Float32BufferAttribute([a, c, b, a, d, c, d, f, c, d, h, f].flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([x, 0, e, .7, e, 0, x, 0, x, .7, e, .7, x, 0, e, -1, e, 0, x, 0, x, -1, e, -1].map(v => v / 4), 2)); g.computeVertexNormals(); K.mesh(g, MP);
        K.takista(x, -1, zl(x + 1) - 3.6, e, Math.max(ya, yb) + 2.4, zl(x + 1) - 3.05); if (x < 16) K.takista(x, Math.min(ya, yb) - .2, zl(x + 1) - .35, e, Math.max(ya, yb) + .4, zl(x + 1) - .1);
      }
      K.pind(-20, -5, 18, 5, (x, z) => { const d = z - zl(x); return d > -3.3 && d < -.4 ? yl(x) : -1e9; });
      K.takista(-20.5, LAVA - .5, -4, -20, yl(-20) + 2, 4);
      // the plank way from the south bank down to the shelf, over the water at the edge
      const tee = [[28, 9.5], [23, 7], [19.5, 3.4], [17, zl(17) - 1.5]].map(([x, z], i) => [x, z, i == 0 ? maa(x, z) + .02 : i == 3 ? yl(17) : maa(x, z) + .95]);
      const laual = (x, z) => { let y = -1e9, best = 1.05; for (let i = 0; i + 1 < tee.length; i++) { const [ax, az, ay] = tee[i], [bx, bz, by] = tee[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < best) { best = d; y = ay + (by - ay) * t; } } return y; };
      for (let i = 0; i + 1 < tee.length; i++) {
        const [ax, az, ay] = tee[i], [bx, bz, by] = tee[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.round(L / .5), a = Math.atan2(bx - ax, bz - az);
        for (let k = 0; k < n; k++) { const t = (k + .5) / n, q = K.mesh(new T.BoxGeometry(1.7, .08, L / n - .05), M(k % 3 ? 0x8a6a48 : 0x7a5c3e), ax + (bx - ax) * t, ay + (by - ay) * t - .04, az + (bz - az) * t); q.rotation.y = a; if (k % 4 == 0) K.box(q.position.x - .07, q.position.y - 2.4, q.position.z - .07, q.position.x + .07, q.position.y - .04, q.position.z + .07, M(0x54402a), false); }
        K.pind(Math.min(ax, bx) - 1.1, Math.min(az, bz) - 1.1, Math.max(ax, bx) + 1.1, Math.max(az, bz) + 1.1, laual);
      }
      // wading along the lip
      K.pind(X0, -12, X1, 4, (x, z) => { const d = z - zl(x); return d > -8 && d < -1.4 ? Y - .06 : -1e9; });
      for (let x = X0; x < X1; x += 2) { const e = Math.min(X1, x + 2), c = zl((x + e) / 2); K.takista(x, Y - .2, c - 1.5, e, Y + .5, c - 1.25); K.takista(x, Y - .2, c - 8.3, e, Y + .5, c - 8); }
      K.takista(X0 - .3, Y - .2, -12, X0, Y + .8, 4);
      // south bank: a limestone block that the hill runs into; north bank: a wall of rock
      plokk(K, X1, -3, -45, 40, Y - .06, .2); K.pind(X1, -45, 40, .2, Y - .06);
      for (const [x0, z0, x1, z1, dy] of [[-33, -20, X0, 2.2, 0], [-31, -45, X0, -20, .5], [-38, -16, -33, -1, -1.6], [-34, 2.2, X0 - .5, 5, -3.4]]) { plokk(K, x0, -3, z0, x1, Y + dy, z1); K.mesh(new T.BoxGeometry(x1 - x0 + .2, .2, z1 - z0 + .2), M(0x5e7a3a), (x0 + x1) / 2, Y + dy + .1, (z0 + z1) / 2); }
      K.mesh(new T.BoxGeometry(21, .14, 45), M(0x5e7a3a), 29.5, Y - .12, -22.4);
      for (let i = 0; i < 14; i++) { const m = K.mesh(new T.DodecahedronGeometry(.45 + i % 3 * .15, 0).scale(1.2, .7, 1), M(i % 2 ? 0x968c74 : 0xa89e84), X1 + .1, Y - .5 - (i * 7 % 6) * 1.1, -.2 - (i * 5 % 4) * .5); m.rotation.y = i * 1.7; }
      // fallen limestone and foam at the foot
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 26; i++) { const x = X0 + r() * 40, z = zl(x) + .9 + r() * 4, k = .3 + r() * .7, m = K.mesh(new T.DodecahedronGeometry(k, 0).scale(1.3, .6, 1), M(i % 2 ? 0x8a806a : 0x9c927a), x, .9 + r() * .4, z); m.rotation.y = r() * 6; }
      // many of one shape as one instanced mesh
      const palju = (geo, m, l) => { const q = new T.InstancedMesh(geo, m, l.length), d = new T.Object3D(); l.forEach(([x, y, z, sx, sy, rx], i) => { d.position.set(x, y, z); d.scale.set(sx, sy, sx); d.rotation.x = rx || 0; d.updateMatrix(); q.setMatrixAt(i, d.matrix); }); q.frustumCulled = false; K.lahti(q); K.g.add(q); return q; };
      const vl = Array.from({ length: 30 }, (_, i) => { const x = X0 + .8 + i * 1.5; return [x, 1.3, zl(x) + 1.1 + r() * .5]; }), vaht = palju(new T.SphereGeometry(.8, 7, 5).scale(1.1, .6, .8), K.mat(0xf2f0ea, { transparent: true, opacity: .75 }), vl.map(q => [...q, 1, 1])), d = new T.Object3D();
      // ---- icicles, only when it is winter
      const JM = K.mat(0xd8eefa, { emissive: 0x2a3a48, transparent: true, opacity: .88 }), purikas = new T.ConeGeometry(.16, 1, 5);
      const jaa = [palju(purikas, JM, Array.from({ length: 90 }, () => { const x = X0 + r() * 46, h = .5 + r() * r() * 3.2; return [x, Y - .3 - h / 2 - r() * .3, zl(x) + .35 + r() * .45, .7 + h * .4, h, PI]; })), palju(purikas, JM, Array.from({ length: 12 }, (_, i) => { const x = -18 + i * 3.1; return [x, yl(x) + .35, zl(x) - .55, 1.4, .7 + r() * .9]; }))];
      const talv = () => (G()?.varu?.taevas?.lumi || 0) > .2;
      K.tick((dt, t) => {
        const w = talv(); for (const q of jaa) q.visible = w; vaht.visible = !w; MJ.map.offset.y += dt * (w ? .03 : .9); MJ.color.set(w ? 0xc4dcf0 : 0xffffff);
        if (!w) { vl.forEach(([x, y, z], i) => { d.position.set(x, y, z); d.scale.setScalar(.85 + Math.sin(t * 5 + i * 1.7) * .2); d.updateMatrix(); vaht.setMatrixAt(i, d.matrix); }); vaht.instanceMatrix.needsUpdate = true; }
      });
      // ---- things to do
      K.tegu({ id: 'joad', x: -6, z: zl(-6) - 2.4, y: yl(-6), r: 2, label: 'Torka pea joa alla', fn: () => { const g = G(); g.fx?.('splash'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 25); g.say(g.P, talv() ? 'PEA KÜLMUS KINNI' : K.pick(['PEA ON KAINE', 'kõrvad täis jõge', 'tasuta dušš, seep puudu']), 2.4); if (!o.pea) { o.pea = 1; g.add(70, 'pesid pea joa all'); } } });
      K.tegu({ id: 'taga', x: 4, z: zl(4) - 2.2, y: yl(4), r: 2, label: 'Vaata läbi joa', fn: () => { const g = G(); g.say(g.P, K.pick(['maailm on märg', 'siin keegi ei leia', 'nagu akna taga sajaks', 'kala vaatas vastu']), 2.6); if (!o.taga) { o.taga = 1; g.add(60, 'käisid joa taga'); } } });
      K.tegu({ id: 'serv', x: -4, z: zl(-4) - 2.2, y: Y, r: 2.4, label: 'Vaata üle serva', fn: () => { const g = G(); g.say(g.P, K.pick(['kõrgem kui paistis', 'jalad värisevad ise', 'kui kukun, pane õlu hauda', 'seitse meetrit, mitte midagi']), 2.4); if (!o.serv) { o.serv = 1; g.add(50, 'kõndisid joa serval'); } } });
      K.tegu({ id: 'joo', x: 12, z: zl(12) - 4, y: Y, r: 2.4, label: 'Joo jõest', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu muld', 'turba kange', 'kõht vaidleb vastu']), 2.2); } });
      K.tegu({ id: 'purikas', x: -12, z: zl(-12) - 1.6, y: yl(-12), r: 2, label: 'Limpsi jääpurikat', on: talv, fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['keel jäi kinni', 'parim jäätis tasuta', 'maitseb nagu jõgi']), 2.4); if (!o.jaa) { o.jaa = 1; g.add(40, 'limpsisid jääpurikat'); } } });
      // on the south bank: a bench, a sign and the man who waits for winter
      const bx = 25, bz = 9, by = maa(bx, bz), taat = K.inimene({ x: 27.5, z: 7.5, y: maa(27.5, 7.5), a: -2.2, nimi: 'joavaht Arvo', pose: 'seisab', jutt: ['Eesti laiem juga. naabri pissist laiem', 'talvel on jääpurikad nagu orel', 'serval käid omal vastutusel', 'kes tahab talve, see kutsub', 'joa taga on kuiv. peaaegu'], look: { top: 0x2a5a6a, hair: 0x9a9a9a, age: 59 } });
      K.box(bx - .3, by + .38, bz - 1, bx + .15, by + .46, bz + 1, M(0x7a5a3a), false); K.box(bx + .15, by + .5, bz - 1, bx + .23, by + .95, bz + 1, M(0x7a5a3a), false); for (const q of [-.9, .8]) K.box(bx - .25, by - .5, bz + q, bx + .1, by + .38, bz + q + .1, M(0x54402a), false); K.takista(bx - .3, by - .5, bz - 1, bx + .23, by + .46, bz + 1); K.iste(bx - .05, bz, -PI / 2, { h: .46, y: by });
      K.tegu({ id: 'talv', x: 27.5, z: 6.4, y: maa(27.5, 6.4), r: 1.8, label: () => talv() ? 'Aja talv minema' : 'Kutsu talv', on: () => !!G().varu?.taevas, fn: () => { const g = G(), w = talv(); g.varu.taevas.sea(w ? 'selge' : 'lumi', 3, true); g.say(taat, w ? 'no hea küll. suvi tagasi' : 'palun. ainult sulle', 2.4); } });
      { const x = 31, z = 12, y = maa(x, z); for (const q of [-.55, .55]) K.box(x + q - .05, y - .5, z - .05, x + q + .05, y + 1.3, z + .05, M(0x54402a)); const t = K.silt('JÄGALA JUGA', 1.5, .5, { bg: '#2e5a3a', fg: '#f4ecd6' }); t.position.set(x, y + 1.2, z + .08); K.g.add(t);
        K.tegu({ id: 'silt', x, z: z + .9, y, r: 1.4, label: 'Loe silti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['kõrgus kaheksa meetrit', 'laius viiskümmend. peaaegu', 'jääle ronimine keelatud'][(n - 1) % 3], 2.4); } }); }
    },
    kauge(K) { World.ground(24832, -2829); pildid(K); const Y = TOP - K.g.position.y; vooder(K, [[-1.6, Y], [0, Y - .7], [.8, -1]], MJ, 8); vooder(K, [[-30, Y - .02], [-1.6, Y]], MV, 8); plokk(K, -33, -3, -20, X0, Y, 2, false); plokk(K, X1, -3, -20, 30, Y - .1, .2, false); },
    sees: {}, tapp: []
  });
}
