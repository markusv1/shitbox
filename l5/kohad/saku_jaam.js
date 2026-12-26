// Saku halt: a small wooden station house with a porch to wait under, a platform by the rails, the timetable, and now and then a train. Frame: the middle of the house, +z the street, -z the tracks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xb8743c, VA = 0xf4f0e2, PRUUN = 0x5c3a28, KATUS = 0x4a4c52;
  const tyk = pts => { const p = []; for (const q of pts) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); return g; };
  Koht({
    id: 'saku_jaam', nimi: 'Saku raudteejaam', x: -3471.6, z: 14145.5, a: -1.868, r: 30, kaugus: 250, etak: [560619], takso: [-3482, 14147, -.3],
    valis(K) {
      const W = K.G?.W, c = K.mat, G = () => K.G, o = K.o, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), q = (col, ...p) => K.mesh(tyk(p), c(col));
      // the house, its open side to the rails under a long roof
      B(-4.2, -1.2, -1.2, 4.2, 3, 3.4, SEIN); K.takista(-4.2, -2, -1.2, 4.2, 4, 3.4);
      for (let x = -4.2; x <= 4.25; x += .6) for (const [z, s] of [[-1.2, -1], [3.4, 1]]) B(x - .03, 0, z + s * .02 - .02, x + .03, 3, z + s * .02 + .02, PRUUN);
      q(KATUS, [[-5, 2.8, 4], [5, 2.8, 4], [5, 4.8, .9], [-5, 4.8, .9]], [[5, 2.7, -3.9], [-5, 2.7, -3.9], [-5, 4.8, .9], [5, 4.8, .9]]); q(PRUUN, [[-5, 2.68, -3.9], [5, 2.68, -3.9], [5, 3.1, -1.2], [-5, 3.1, -1.2]]);
      q(SEIN, [[4.2, 3, 3.4], [4.2, 3, -1.2], [4.2, 4.6, .9]], [[-4.2, 3, -1.2], [-4.2, 3, 3.4], [-4.2, 4.6, .9]]);
      for (const x of [-4.1, -1.4, 1.4, 4.1]) B(x - .08, -.3, -3.6, x + .08, 2.75, -3.44, VA, true);
      for (let x = -5; x < 4.8; x += .45) B(x, 2.45 + (Math.round(x * 2.2) & 1) * .1, -3.92, x + .38, 2.72, -3.86, VA);
      const aken = (x, z, s) => { B(x - .65, 1, z - .02, x + .65, 2.35, z + .04 * s, VA); B(x - .52, 1.1, z, x + .52, 2.25, z + .06 * s, 0x34495a); B(x - .03, 1.1, z, x + .03, 2.25, z + .08 * s, VA); };
      for (const x of [-2.7, 2.7]) { aken(x, -1.2, -1); aken(x, 3.4, 1); }
      B(-.75, 0, -1.26, .75, 2.45, -1.2, PRUUN); B(-.6, 0, -1.29, .6, 2.3, -1.26, 0x2f4a30); B(-.75, 0, 3.4, .75, 2.45, 3.46, PRUUN); B(-.6, 0, 3.46, .6, 2.3, 3.49, 0x2f4a30);
      const py = maa(0, -2.4) + .08; B(-4.4, py - .9, -3.7, 4.4, py, -1.2, 0x7a5a3a); K.pind(-4.4, -3.7, 4.4, -1.2, py);
      for (const x of [-2.7, 2.7]) { B(x - .9, py + .4, -1.75, x + .9, py + .47, -1.3, 0x2f4a30); B(x - .9, py + .55, -1.3, x + .9, py + .95, -1.24, 0x2f4a30); for (const d of [-.75, .7]) B(x + d, py, -1.7, x + d + .06, py + .4, -1.35, 0x33363b); K.takista(x - .9, py, -1.75, x + .9, py + .45, -1.24); K.iste(x, -1.55, PI, { h: .47, y: py }); }
      const M = K.tex(512, 256, g => { g.fillStyle = '#f2efe4'; g.fillRect(0, 0, 512, 64); g.font = 'bold 46px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#20262c'; g.fillText('SAKU', 256, 34); g.fillStyle = '#20366a'; g.fillRect(0, 64, 512, 192); g.fillStyle = '#fff'; g.font = '30px Georgia,serif'; ['SÕIDUPLAAN', 'Tallinnasse   kohe', 'Raplasse   varsti', 'Kuhugi mujale   eile'].forEach((t, i) => g.fillText(t, 256, 90 + i * 46, 490)); });
      const silt = (y0, h, x, y, z, w, hh, a = 0) => { const g = new T.PlaneGeometry(w, hh), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, 1 - (y0 + h - uv.getY(k) * h) / 256); K.mesh(g, M, x, y, z).rotation.y = a; };
      silt(0, 64, 0, 3.35, 3.55, 2.4, .3); silt(0, 64, 0, 2.62, -1.3, 2, .25, PI); silt(64, 192, 1.35, 1.6, -1.27, 1, .7, PI);
      K.tegu({ id: 'plaan', x: 1.35, z: -2.6, y: py, r: 1.1, label: 'Loe sõiduplaani', fn() { const g = G(); g.say(g.P, K.pick(['kohe on suhteline', 'eilse rongiga on raske', 'keegi on plaani näts kleepinud']), 2.6); } });
      // platform by the rails, lamp posts
      const rz = -22.4, pz = -19.6; let p0 = 99; for (let x = -18; x < 18; x += 4) p0 = Math.min(p0, maa(x + 2, pz));
      for (let x = -20; x < 20; x += 5) { const y = maa(x + 2.5, pz) + .3; B(x, y - 1, pz - 1.3, x + 5, y, pz + 1.3, 0x97948d); K.pind(x, pz - 1.3, x + 5, pz + 1.3, y); B(x, y, pz - 1.3, x + 5, y + .012, pz - 1.1, 0xe6c22e); }
      for (const x of [-14, 0, 14]) { const y = maa(x, pz); B(x - .05, y, pz + 1.1, x + .05, y + 3.4, pz + 1.2, 0x50565c, true); B(x - .2, y + 3.35, pz + .95, x + .2, y + 3.55, pz + 1.3, 0xfff0c8); }
      // the train: now and then it comes, stops and goes on
      const rong = new T.Group(), osa = (w, h, d, col, x, y) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), c(col)); m.position.set(x, y, 0); rong.add(m); };
      for (const x of [-9.5, 9.5]) { osa(18, .5, 2.6, 0x2a2c30, x, .65); osa(18.4, .9, 2.8, 0xee6b16, x, 1.35); osa(18.2, 1, 2.76, 0x1c252e, x, 2.3); osa(18.4, .6, 2.8, 0xf2f1ec, x, 3.1); osa(17.4, .25, 2.2, 0x8b9096, x, 3.52); for (let k = -8; k <= 8; k += 2.6) osa(.25, 1, 2.82, 0xf2f1ec, x + k, 2.3); }
      rong.visible = false; K.g.add(rong); K.lahti(rong);
      let t = -1; const algus = () => { t = 0; rong.visible = true; G().varu?.helid?.mangi('kell', ...K.linna(0, rz), .8); };
      K.tick(dt => { if (t < 0) return; t += dt; const x = t < 8 ? -90 * Math.pow(1 - t / 8, 2) : t < 14 ? 0 : 1.6 * Math.pow(t - 14, 2); rong.position.set(x, maa(Math.max(-40, Math.min(40, x)), rz) + .1, rz); if (t > 22) { t = -1; rong.visible = false; } });
      K.tegu({ id: 'oota', x: -1.3, z: -2.6, y: py, r: 1.1, label: 'Oota rongi', fn() { const g = G(); if (t >= 0) return g.say(g.P, 'juba tuleb', 1.8); algus(); g.say(g.P, K.pick(['TUUT kostab kaugelt', 'ma olen õigel ajal, esimest korda', 'rööpad laulavad']), 2.6); o.oota = (o.oota || 0) + 1; if (o.oota == 1) g.add(40, 'ootasid Sakus rongi ära'); } });
      K.inimene({ x: 2.7, z: -1.55, y: py, a: PI, pose: 'istub', nimi: 'Ene', look: { age: 70, female: 1, hair: 0xe0e0e0, glasses: 1, top: 0x4a6a3a }, jutt: ['istu, rong ei jookse ära', 'tegelikult jookseb', 'ma ootan neljapäevast saati', 'linnas on kallim'] });
    }
  });
}
