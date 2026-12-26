// The artificial lake of Türi: a pier with a pedal boat that really goes round the lake, a diving tower, benches and a little bandstand on the grass. Frame: west of the beach, +z south, the water to +x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tyri_tehisjarv', nimi: 'Türi tehisjärv', x: 41200, z: 68170, a: 0, r: 80, kaugus: 420, takso: [41040, 68162, 1.6],
    valis(K) {
      const W = K.G?.W, c = K.mat, G = () => K.G, o = K.o, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s);
      // the water lies 1.5 m above the bottom of the lake
      const vesi = maa(70, 20) + 1.5, ots = 46; let dy = vesi + .35;
      for (let x = 30; x <= ots; x++) dy = Math.max(dy, maa(x, 0) + .95); // the core's deep water follows the bed near the shore
      // pier: a ramp from the sand, then level over the water
      const alg = 22, ay = maa(alg, 0), tee = x => x < 30 ? ay + (dy - ay) * Math.max(0, x - alg) / 8 : dy;
      for (let x = alg; x < ots; x += .5) B(x, tee(x + .25) - .12, -1.1, x + .46, tee(x + .25) + .02, 1.1, 0x8a6a44);
      for (let x = 30; x <= ots; x += 4) for (const z of [-1.1, .98]) B(x - .06, vesi - 2, z, x + .06, dy, z + .12, 0x4a3420);
      K.pind(alg, -1.1, ots, 1.1, x => tee(x) + .02); K.pind(ots - 3, -2.6, ots, 2.6, dy + .02); B(ots - 3, dy - .12, -2.6, ots, dy + .02, -1.1, 0x8a6a44); B(ots - 3, dy - .12, 1.1, ots, dy + .02, 2.6, 0x8a6a44);
      // the pedal boat by the end of the pier
      const paat = new T.Group(), osa = (geo, col, x, y, z, rx = 0) => { const m = new T.Mesh(geo, c(col)); m.position.set(x, y, z); m.rotation.x = rx; paat.add(m); return m; };
      for (const s of [-.55, .55]) { osa(new T.BoxGeometry(.4, .34, 2.6), 0xe8e6e0, s, .1, 0); osa(new T.ConeGeometry(.26, .6, 4), 0xe8e6e0, s, .1, 1.55, H2); }
      osa(new T.BoxGeometry(1.5, .1, 1.8), 0xd8402e, 0, .3, -.1); osa(new T.BoxGeometry(1.3, .1, .4), 0x2f5a8a, 0, .55, -.45); osa(new T.BoxGeometry(1.3, .55, .1), 0x2f5a8a, 0, .82, -.7); osa(new T.CylinderGeometry(.24, .24, .2, 10), 0xc8a23c, 0, .42, .55).rotation.z = H2;
      const DX = ots + 1.3; paat.position.set(DX, vesi, 0); K.g.add(paat); K.lahti(paat);
      // a loop on the lake and back to the pier, in the frame of the place
      const R = [[DX, 0], [DX + 6, 14], [66, 34], [84, 40], [92, 18], [82, -6], [62, -12], [DX + 3, -8], [DX, 0]];
      const kohal = s => { const i = Math.min(R.length - 2, Math.floor(s)), k = s - i, [a, b] = [R[i], R[i + 1]]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
      let s = -1, sc = null;
      const maha = () => { const g = G(); if (sc && g.P.sc === sc) { g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); g.P.face = sc.out[3]; } sc = null; s = -1; paat.position.set(DX, vesi, 0); paat.rotation.y = 0; };
      const sea = (x, z, a) => { paat.position.set(x, vesi, z); paat.rotation.y = a; const q = G().koht(K, x - .4 * Math.cos(a) - .45 * Math.sin(a), z + .4 * Math.sin(a) - .45 * Math.cos(a), a, vesi + .6); if (q && sc) { sc.x = q.x; sc.y = q.y; sc.z = q.z; sc.face = q.face; sc.cam[0] = q.face + PI; } };
      K.tick(dt => { if (s < 0) return; if (G().P.sc !== sc) { sc = null; s = -1; paat.position.set(DX, vesi, 0); paat.rotation.y = 0; return; } const [a, b] = [R[Math.floor(s)], R[Math.floor(s) + 1]]; s += dt * 4 / Math.hypot(b[0] - a[0], b[1] - a[1]); if (s >= R.length - 1) { maha(); G().say(G().P, 'jalad on nüüd keedetud', 2.6); if (!o.ring) { o.ring = 1; G().add(120, 'sõitsid Türi järvel ringi'); } return; } const [x, z, f] = kohal(s); sea(x, z, f); });
      K.tegu({ id: 'paat', x: ots - .8, z: 0, y: dy, r: 1.6, label: 'Sõida paadiga', fn() { const g = G(), out = g.koht(K, ots - 1, 0, -H2, dy + .02); if (!out) return; s = 0; sc = g.P.sc = { x: 0, y: 0, z: 0, face: 0, cam: [0, .35, 6], out: [out.x, out.y, out.z, out.face], pose: (m, t) => g.sit?.(m, t) }; sea(DX, 0, 0); g.say(g.P, K.pick(['vänta nagu jaksad', 'kapten on kohal', 'päästevest v. ei']), 2.4); } });
      K.tegu({ id: 'paadist', x: DX, z: 0, y: dy, r: 3, sc: 1, on: () => s >= 0, label: 'Tule kaldale', fn() { maha(); } });
      // diving tower out in the water
      { const x = 62, z = 16; for (const dx of [-1, .85]) for (const dz of [-1, .85]) B(x + dx, vesi - 2, z + dz, x + dx + .15, vesi + 5, z + dz + .15, 0xe8e6e0); for (const [h, l] of [[1.2, 1.6], [3, 2], [5, 2.6]]) { B(x - 1.1, vesi + h, z - 1.1, x + 1.1, vesi + h + .12, z + 1.1, 0x2f7a9a); B(x + 1.1, vesi + h, z - .35, x + 1.1 + l, vesi + h + .1, z + .35, 0x2f7a9a); } K.takista(x - 1.1, vesi - 2, z - 1.1, x + 1.1, vesi + 6, z + 1.1); }
      // benches looking at the water
      for (const z of [-9, 9, 15]) { const x = 20, y = maa(x, z); B(x - .28, y + .4, z - .9, x + .18, y + .47, z + .9, 0x2f5a3a); B(x - .34, y + .55, z - .9, x - .28, y + .95, z + .9, 0x2f5a3a); for (const d of [-.75, .7]) B(x - .25, y - .2, z + d, x + .1, y + .4, z + d + .06, 0x33363b); K.takista(x - .34, y, z - .9, x + .18, y + .45, z + .9); K.iste(x, z, H2, { h: .47, y }); }
      // the bandstand: a half shell with a board floor, open to the west side of the lawn
      { const x = -45, z = 18, y = maa(x, z), f = y + .5; let lo = y; for (const d of [-4, 4]) for (const e of [-3, 3]) lo = Math.min(lo, maa(x + d, z + e));
        B(x - 4, lo - .4, z - 3, x + 4, f, z + 3, 0x8a6a44); K.pind(x - 4, z - 3, x + 4, z + 3, f); K.pind(x - 1, z + 3, x + 1, z + 5, (px, pz) => maa(px, pz) + (f - maa(px, pz)) * Math.max(0, Math.min(1, (z + 5 - pz) / 2))); for (let i = 0; i < 4; i++) { const zz = z + 3 + i * .5, top = f - (i + 1) * (f - maa(x, z + 5)) / 5; B(x - 1, lo - .4, zz, x + 1, top, zz + .5, 0x8a877e); }
        for (let i = 0; i < 7; i++) { const a = PI * (.5 + i / 6), px = x + Math.sin(a) * 4, pz = z + Math.cos(a) * 2.8, q = K.mesh(new T.BoxGeometry(2.2, 3.4, .16), c(i % 2 ? 0xf0e8d0 : 0xd8b860), px, f + 1.7, pz); q.rotation.y = Math.atan2(Math.sin(a) / 4, Math.cos(a) / 2.8); K.ring(px, pz, .8, f, f + 3); }
        B(x - 4.6, f + 3.4, z - 3.4, x + 4.6, f + 3.65, z + .6, 0x8a3f30);
        K.tegu({ id: 'laul', x, z: z + .5, y: f, r: 1.8, label: 'Laula laval', fn() { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(g.P, K.pick(['JÄRVE ÄÄRES LAA LAA', 'sõnad läksid ujuma', 'part plaksutas üksi']), 2.8); if (n == 1) g.add(40, 'laulsid Türi kõlakojas'); } }); }
      K.inimene({ x: 24, z: -3, y: maa(24, -3), a: H2, pose: 'seisab', nimi: 'paadimees Arvo', look: { age: 56, hair: 0x8a8a8a, beard: true, top: 0x2f5a8a }, jutt: ['paat on kai lõpus', 'tund aega on ring', 'järv on tehtud, kalad päris', 'tornist hüpata ei luba. täna'] });
    }
  });
}
