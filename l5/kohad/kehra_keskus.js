// Kehra station (1893, now the museum): long wooden house with two end wings, green boards and white trim, a platform along the tracks with a handcar to ride, the paper mill chimneys behind. Frame: the middle of the house, +z the square, -z the tracks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xc8b078, VA = 0xf4f0e2, PRUUN = 0x6a4228, KATUS = 0x55585e, TELL = 0xa85a42;
  const tyk = pts => { const p = []; for (const q of pts) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); return g; };
  const korstnad = K => { for (const [x, z, h] of [[-22, -96, 46], [-8, -104, 36]]) { K.mesh(new T.CylinderGeometry(1.1, 1.8, h, 10), K.mat(TELL), x, h / 2 - 2, z); for (const y of [h - 4, h - 7]) K.mesh(new T.CylinderGeometry(1.35, 1.4, 1.2, 10), K.mat(VA), x, y, z); K.takista(x - 1.8, -5, z - 1.8, x + 1.8, h, z + 1.8); } };
  Koht({
    id: 'kehra_keskus', nimi: 'Kehra raudteejaam', x: 33871, z: 9564, a: -.506, r: 40, kaugus: 500, etak: [529565], takso: [33866.6, 9572, -1.1],
    valis(K) {
      const W = K.G?.W, c = K.mat, G = () => K.G, o = K.o, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), q = (col, ...p) => K.mesh(tyk(p), c(col));
      const aken = (x, z, a, y = 1.1, w = 1, h = 1.7) => { const s = Math.round(Math.sin(a)), k = Math.round(Math.cos(a)), kast = (u, v0, v1, d0, d1, col) => { const X = [x - u * k + d0 * s, x + u * k + d1 * s], Z = [z + u * s + d0 * k, z - u * s + d1 * k]; B(Math.min(...X), v0, Math.min(...Z), Math.max(...X), v1, Math.max(...Z), col); }; kast(w / 2 + .14, y - .1, y + h + .14, 0, .03, VA); kast(w / 2 + .2, y + h + .14, y + h + .28, 0, .09, VA); kast(w / 2, y, y + h, .03, .05, 0x34495a); kast(.035, y, y + h, .05, .07, VA); kast(w / 2 + .18, y - .14, y - .06, 0, .11, VA); };
      B(-9.1, -1.5, -10.15, 9.35, 4, .3, SEIN); B(-4.3, -1.5, .3, 4.5, 4, 1.85, SEIN); B(-15.6, -1.5, -10.2, -9.1, 4.6, 2.72, SEIN); B(9.35, -1.5, -10.1, 16.15, 4.6, 2.8, SEIN);
      K.takista(-9.1, -2, -10.15, 9.35, 5, .3); K.takista(-4.3, -2, .3, 4.5, 5, 1.85); K.takista(-15.6, -2, -10.2, -9.1, 5, 2.72); K.takista(9.35, -2, -10.1, 16.15, 5, 2.8);
      for (const x of [-15.6, -9.1, 9.35, 16.15]) for (const z of [-10.15, 2.75]) B(x - .1, 0, z - .1, x + .1, 4.6, z + .1, VA);
      for (const [x0, x1, z0, z1] of [[-9.1, 9.35, -10.2, .35], [-4.3, 4.5, .3, 1.9]]) { B(x0, 0, z0 - .03, x1, .2, z1 + .03, PRUUN); B(x0, 2.95, z0 - .03, x1, 3.05, z1 + .03, VA); }
      // main roof along x, the two end wings with their gables to the square and the tracks
      q(KATUS, [[-9.5, 3.9, .8], [9.7, 3.9, .8], [9.7, 6.6, -4.9], [-9.5, 6.6, -4.9]], [[9.7, 3.9, -10.6], [-9.5, 3.9, -10.6], [-9.5, 6.6, -4.9], [9.7, 6.6, -4.9]]);
      q(KATUS, [[-4.8, 4, 2.3], [.1, 6, 2.3], [.1, 6, -1], [-4.8, 4, -1]], [[.1, 6, 2.3], [5, 4, 2.3], [5, 4, -1], [.1, 6, -1]]); q(SEIN, [[-4.3, 4, 1.85], [4.5, 4, 1.85], [.1, 5.8, 1.85]]); aken(.1, 1.86, 0, 4.25, .7, .8);
      for (const [x0, x1, z1] of [[-16.1, -8.6, 3.2], [8.85, 16.65, 3.3]]) { const m = (x0 + x1) / 2, y = 4.5, h = 2.6, z0 = -10.7; q(KATUS, [[x0, y, z0], [x0, y, z1], [m, y + h, z1], [m, y + h, z0]], [[x1, y, z1], [x1, y, z0], [m, y + h, z0], [m, y + h, z1]]); q(SEIN, [[x0 + .5, 4.6, z1 - .45], [x1 - .5, 4.6, z1 - .45], [m, y + h - .17, z1 - .45]], [[x1 - .5, 4.6, z0 + .5], [x0 + .5, 4.6, z0 + .5], [m, y + h - .17, z0 + .5]]); aken(m, z1 - .45, 0, 4.9, .7, .8); }
      for (const x of [-7.6, -5.8, 5.9, 7.7]) aken(x, .3, 0); for (const x of [-2.9, 2.9]) aken(x, 1.85, 0);
      for (const x of [-13.8, -11, 11.3, 14.2]) aken(x, 2.76, 0);
      for (const x of [-13.8, -11, -7, -4.2, 4.2, 7, 11.3, 14.2]) aken(x, -10.17, PI);
      for (const z of [-7, -3.5, 0]) { aken(-15.6, z, -H2); aken(16.15, z, H2); }
      const uks = (x, z, a) => { const s = Math.round(Math.cos(a)); B(x - .9, 0, z, x + .9, 2.75, z + .04 * s, VA); B(x - .7, 0, z, x + .7, 2.55, z + .07 * s, 0x3f5a42); B(x - .02, 0, z, x + .02, 2.55, z + .08 * s, 0x1c1a18); };
      uks(0, 1.85, 0); uks(0, -10.15, PI);
      for (const x of [-22, 5]) B(x > 0 ? 5 : -5.7, 5, -5.2, x > 0 ? 5.7 : -5, 7.6, -4.5, TELL);
      const M = K.tex(512, 128, g => { g.fillStyle = '#f2efe4'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#2f4a30'; g.fillRect(0, 64, 512, 64); g.font = 'bold 46px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#20262c'; g.fillText('KEHRA', 256, 34); g.fillStyle = '#f4f0e2'; g.fillText('JAAM JA MUUSEUM', 256, 98, 490); });
      const silt = (alu, x, y, z, w, h, a = 0) => { const g = new T.PlaneGeometry(w, h), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) / 2 + alu); K.mesh(g, M, x, y, z).rotation.y = a; };
      silt(0, 0, 3.4, 1.9, 3, .38); silt(.5, 0, 3.4, -10.2, 3.4, .42, PI);
      K.tegu({ id: 'uks', x: 0, z: 3, y: maa(0, 3), r: 1.2, label: 'Koputa muuseumisse', fn() { const g = G(); g.varu?.helid?.mangi('sammud', g.P.p.x, g.P.p.z, .8); g.say(g.P, K.pick(['KOP KOP', 'silt: tuleme kohe', 'keegi nohises sees']), 2.4); } });
      K.tegu({ id: 'tagauks', x: 0, z: -10.7, y: maa(0, -11.6) + .25, r: 1, label: 'Katsu ust', fn() { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['lukus. sisse käib teiselt poolt', 'link jäi pihku. pane tagasi', 'keegi on seest haagi ette pannud']), 2.4); } });
      // the platform between the house and the rails
      const py = maa(0, -11.6) + .25; B(-20, py - 1.2, -12.9, 20, py, -10.4, 0x97948d); K.pind(-20, -12.9, 20, -10.3, py); B(-20, py, -12.9, 20, py + .012, -12.7, 0xe6c22e);
      for (const x of [-7, 7]) { B(x - .9, py + .4, -10.95, x + .9, py + .47, -10.5, 0x2f4a30); B(x - .9, py + .6, -10.5, x + .9, py + .95, -10.44, 0x2f4a30); for (const d of [-.75, .7]) B(x + d, py, -10.9, x + d + .06, py + .4, -10.55, 0x33363b); K.takista(x - .9, py, -10.95, x + .9, py + .45, -10.44); K.iste(x, -10.75, PI, { h: .47, y: py }); }
      // a short rail of our own and the hand-pumped trolley that rides it
      const rz = -14.3, ry = maa(0, rz) + .1; for (let x = -34; x < 34; x += 1) B(x, maa(x, rz) - .1, rz - .9, x + .25, maa(x, rz) + .08, rz + .9, 0x4a3420);
      for (let x = -34; x < 34; x += 4) for (const d of [-.5, .5]) B(x, maa(x + 2, rz) + .08, rz + d - .04, x + 4, maa(x + 2, rz) + .15, rz + d + .04, 0x6a6e74);
      const d = new T.Group(), osa = (geo, col, x, y, z) => { const m = new T.Mesh(geo, c(col)); m.position.set(x, y, z); d.add(m); return m; };
      osa(new T.BoxGeometry(2.2, .14, 1.4), 0x8a6440, 0, .45, 0); for (const x of [-.75, .75]) for (const z of [-.5, .5]) osa(new T.CylinderGeometry(.28, .28, .1, 10), 0x33363b, x, .28, z).rotation.x = H2; osa(new T.BoxGeometry(.14, .9, .2), 0xb8402e, 0, .95, 0); const kang = osa(new T.BoxGeometry(1.5, .09, .09), 0x33363b, 0, 1.45, 0); osa(new T.BoxGeometry(.4, .1, .9), 0x2f5a8a, -.8, .9, 0);
      d.position.set(0, ry, rz); K.g.add(d); K.lahti(d);
      let t = -1, sc = null;
      const sea = x => { d.position.x = x; d.position.y = maa(x, rz) + .1; const p = G().koht(K, x - .8, rz, H2, d.position.y + .95); if (p && sc) { sc.x = p.x; sc.y = p.y; sc.z = p.z; sc.face = p.face; sc.cam[0] = p.face + PI - .5; } };
      const maha = () => { const g = G(); if (sc && g.P.sc === sc) { g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); g.P.face = sc.out[3]; } sc = null; t = -1; d.position.set(0, ry, rz); };
      K.tick(dt => { if (t < 0) return; if (G().P.sc !== sc) { sc = null; t = -1; d.position.set(0, ry, rz); return; } t += dt; kang.rotation.z = Math.sin(t * 6) * .35; sea(Math.sin(t / 14 * PI * 2) * 30); if (t >= 14) { maha(); G().say(G().P, 'kiirrong jäi maha, ausalt', 2.6); if (!o.dres) { o.dres = 1; G().add(120, 'sõitsid Kehras dresiiniga'); } } });
      K.tegu({ id: 'dresiin', x: 0, z: -12.4, y: py, r: 1.5, label: 'Sõida dresiiniga', fn() { const g = G(), out = g.koht(K, 0, -11.8, 0, py); if (!out) return; t = 0; sc = g.P.sc = { x: 0, y: 0, z: 0, face: 0, cam: [0, .3, 6], out: [out.x, out.y, out.z, out.face], pose: (m, tt) => g.sit?.(m, tt) }; sea(0); g.say(g.P, K.pick(['PUMPA PUMPA', 'piletit pole vaja', 'käed saavad trenni']), 2.4); } });
      K.tegu({ id: 'maha', x: 0, z: rz, y: py, r: 3, sc: 1, on: () => t >= 0, label: 'Hüppa maha', fn() { maha(); } });
      K.inimene({ x: -3, z: -11, y: py, a: PI, pose: 'seisab', nimi: 'jaamavaht Kalju', look: { age: 67, hair: 0xd0d0d0, beard: true, top: 0x30384a }, jutt: ['rongile v. oota ära', 'korstnad on paberivabriku omad', 'vahel haiseb, see on raha', 'dresiini võib laenata'] });
      // the paper mill's chimneys over the tracks
      korstnad(K);
    },
    kauge(K) { K.G?.W?.ground(33871, 9564); korstnad(K); }
  });
}
