// Vana tööliste staadion Narvas Kreenholmi taga: puust pingiread, roostes väravad, kulunud värav-kaar ja pall, mida saab lüüa. Raam: väljaku keskpunkt, z lõunasse.
{
  const PI = Math.PI, H2 = PI / 2, OX = 195814, OZ = -37;
  const G = K => K.G, VX = 30, VZ = 47;
  Koht({
    id: 'narva_staadion', nimi: 'Vana staadion', x: OX, z: OZ, a: 0, r: 70, kaugus: 250, etak: [], jata: true, takso: [195814, -168, H2],
    valis(K) {
      const T = THREE, M = c => K.mat(c), o = K.o, W = K.G?.W || World, y0 = W.ground(OX, OZ), Y = (x, z) => W.ground(OX + x, OZ + z) - y0;
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      for (const s of [-1, 1]) {
        const z = s * 46, y = Y(0, z);
        for (const x of [-3.6, 3.6]) B(x - .07, y, z - .07, x + .07, y + 2.4, z + .07, 0xd8d4c8, true);
        B(-3.67, y + 2.33, z - .07, 3.67, y + 2.47, z + .07, 0xd8d4c8);
        for (const x of [-3.6, 3.6]) B(x - .04, y, z + s * 1.6 - .04, x + .04, y + 1.2, z + s * 1.6 + .04, 0x8a5a3a, true);
        for (let x = -3; x <= 3.1; x += 1) B(x - .012, y, z + s * 1.6 - .012, x + .012, y + 1.2, z + s * 1.6 + .012, 0x9a9a94);
        B(-3.6, y + 1.18, z + s * 1.6 - .02, 3.6, y + 1.22, z + s * 1.6 + .02, 0x9a9a94);
      }
      for (let i = -1; i <= 1; i++) B(-VX, Y(0, i * 45) + .005, i * 45 - .06, VX, Y(0, i * 45) + .025, i * 45 + .06, 0xe0ded4);
      for (const x of [-VX, VX]) B(x - .06, Y(0, 0) + .005, -45, x + .06, Y(0, 0) + .025, 45, 0xe0ded4);
      const yp = Y(-46, 0);
      for (let r = 0; r < 3; r++) { const x = -44 - r * 1.1; for (let z = -18; z < 18; z += 4.2) { if (r == 1 && z > 5 && z < 9) continue; B(x - .25, yp + .4 + r * .42, z, x + .25, yp + .5 + r * .42, z + 3.9, (z + r) % 3 ? 0x7a8a5a : 0x9a6a3a); for (const q of [.3, 3.6]) B(x - .1, yp, z + q - .08, x + .1, yp + .4 + r * .42, z + q + .08, 0x5a564e); K.takista(x - .25, yp, z, x + .25, yp + .5 + r * .42, z + 3.9); } }
      for (const z of [-10, 0, 10]) K.iste(-44, z, H2, { h: .5, y: yp });
      for (const x of [-4.4, 4.4]) B(x - .5, Y(0, -62), -62.5, x + .5, Y(0, -62) + 4.2, -61.5, 0xcfc2a0, true);
      const yv = Y(0, -62); B(-5, yv + 4.2, -62.4, 5, yv + 5.3, -61.6, 0xcfc2a0);
      const silt = K.silt('TÖÖLISTE STAADION', 8, .8, { bg: '#7a2a24', fg: '#f0e8d0' }); silt.position.set(0, yv + 4.75, -62.45); silt.rotation.y = PI;
      const silt2 = K.silt('TÖÖLISTE STAADION', 8, .8, { bg: '#7a2a24', fg: '#f0e8d0' }); silt2.position.set(0, yv + 4.75, -61.55);
      const pall = new T.Group(); K.g.add(pall); K.lahti(pall);
      K.mesh(new T.IcosahedronGeometry(.22, 1), M(0xf2f0e8), 0, 0, 0, pall); for (const [a, b, c] of [[0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]]) K.mesh(new T.IcosahedronGeometry(.07, 0), M(0x1e1e1e), a * .18, b * .18, c * .18, pall);
      const p = { x: 0, z: 0, y: 0, vx: 0, vz: 0, vy: 0, paus: 0 }, aseta = () => pall.position.set(p.x, Y(p.x, p.z) + .22 + p.y, p.z);
      let loo;
      const nupp = K.tegu({ id: 'pall', x: 0, z: 0, y: Y(0, 0), r: 2.2, label: 'Löö palli', on: () => !p.paus, fn() {
        const g = G(K), a = g.P.face, v = 14 + K.rnd() * 12; p.vx = Math.sin(a) * v + (K.rnd() - .5) * 2; p.vz = Math.cos(a) * v + (K.rnd() - .5) * 2; p.vy = 2 + K.rnd() * 4; g.fx('clank');
      } });
      K.tick(dt => {
        dt = Math.min(dt, .05);
        if (p.paus && (p.paus -= dt) <= 0) { p.paus = 0; p.x = p.z = p.y = p.vx = p.vz = p.vy = 0; }
        const s = Math.hypot(p.vx, p.vz);
        if (s > .05 || p.y > .01) {
          const z0 = p.z; p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt; p.vy -= 12 * dt;
          if (p.y <= 0) { p.y = 0; p.vy = p.vy < -2 ? -p.vy * .5 : 0; const k = Math.max(0, 1 - dt * .9); p.vx *= k; p.vz *= k; }
          if (!p.paus && Math.abs(z0) < 46 && Math.abs(p.z) >= 46 && Math.abs(p.x) < 3.5 && p.y < 2.3) { o.varavad = (o.varavad || 0) + 1; p.vx *= .1; p.vz *= .1; p.paus = 2.5; const g = G(K); g.toast('VÄRAV!', 'huge'); g.cheer?.(g.P); g.say(loo, K.pick(['nagu vanasti', 'GOOOL', 'kohe koondisse']), 2.4); if (o.varavad == 1) g.add(30, 'lõid Narvas värava'); }
          if (Math.abs(p.x) > 33) { p.x = Math.sign(p.x) * 33; p.vx *= -.6; }
          if (Math.abs(p.z) > 50) { p.z = Math.sign(p.z) * 50; p.vz *= -.6; }
        } else p.vx = p.vz = 0;
        aseta(); nupp.x = p.x; nupp.z = p.z; nupp.y = Y(p.x, p.z);
      });
      aseta();
      loo = K.inimene({ x: -5, z: 3, y: Y(-5, 3), a: H2, nimi: 'treener Vova', pose: 'seisab', jutt: ['siin mängis terve vabrik', 'löö jalaga, mitte jutuga', 'murul on vanad saladused', 'värav on seal, mitte seal'] });
      const vanamees = K.inimene({ x: -44, z: 3.4, y: yp, a: H2, nimi: 'fänn Jura', pose: 'seisab', jutt: ['ma olen siin kuuskümmend aastat', 'kohtunik oli alati pime', 'varsti tuleb poolaeg'] });
      K.tegu({ id: 'huik', x: -42.5, z: -8, y: yp, r: 2, label: 'Ela kaasa', fn() { const g = G(K); g.say(g.P, K.pick(['LÖÖ JUBA', 'KOHTUNIK ON LOLL', 'OLE-OLE-OLE']), 2); g.say(vanamees, 'ikka kõvemini', 2.2); } });
    }
  });
}
