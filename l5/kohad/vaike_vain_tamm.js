// Väinatamm: the stone causeway over Väike väin between Muhu and Saaremaa: boulders along both shores, reeds, swans, and a place to watch birds beside the road. Frame: on the middle of the road, z along it (+z towards Saaremaa), x across.
{
  const T = THREE, PI = Math.PI, X = -91300, Z = 96556, A = -.657, C = Math.cos(A), S = Math.sin(A);
  const maa = (x, z) => World.ground(X + x * C + z * S, Z - x * S + z * C);
  Koht({
    id: 'vaike_vain_tamm', nimi: 'Väinatamm', x: X, z: Z, a: A, r: 110, kaugus: 500,
    valis(K) {
      const y0 = World.ground(X, Z), mere = -y0, y = (x, z) => Math.max(maa(x, z) - y0, mere);
      const kivi = (x, z, r, c) => { const m = K.mesh(new T.DodecahedronGeometry(r, 0), K.mat(c), x, y(x, z) + r * .15, z); m.rotation.set(x, z, x * z); m.scale.y = .6; }, KV = [0x8a8780, 0x74716a, 0xa09c92];
      for (let z = -100, i = 0; z <= 100; z += 2.2, i++) for (const s of [-1, 1]) { let d = 7; while (d < 20 && maa(s * d, z) > -.15) d += 1; kivi(s * (d + Math.sin(i * 5 + s) * .7), z + s * .5, .55 + (i * 7 % 5) * .13, KV[(i + s + 4) % 3]);
        if (i % 7 == 3) for (let k = 0; k < 9; k++) { const u = s * (d + 1.5 + (k * 5 % 4) * .7), v = z + (k - 4) * .45; K.mesh(new T.ConeGeometry(.07, 1.5 + (k % 3) * .3, 4), K.mat(k % 2 ? 0x9a8a4a : 0x7a8a3e), u, mere + .7, v); } }
      const d = Math.max(y(9, 0), mere + .25), PUU = K.mat(0x7a5a3a);
      for (let i = 0; i < 9; i++) K.box(7, d - .2, -4 + i * .9, 11.6, d + .05, -3.15 + i * .9, PUU, false);
      K.pind(6.4, -4, 11.6, 4.1, d + .05); for (const [a, b, c, e] of [[11.6, -4, 11.8, 4.1], [7, -4.2, 11.8, -4], [7, 4.1, 11.8, 4.3]]) { K.box(a, d + .9, b, c, d + 1, e, PUU, false); K.takista(a, d - 2, b, c, d + 1.1, e); } for (const z of [-4, -2, 0, 2, 4]) K.box(11.62, d, z - .06, 11.74, d + .95, z + .06, PUU, false);
      K.asi('pink', 8.6, -2.6, 0, { y: d }); K.iste(8.6, -2.6, 0, { h: .45, y: d });
      K.box(11, d, 1.35, 11.12, d + 1.25, 1.47, K.mat(0x3a3c40)); for (const z of [1.28, 1.52]) K.mesh(new T.CylinderGeometry(.1, .08, .4, 8), K.mat(0x26282c), 11.1, d + 1.4, z).rotation.z = PI / 2;
      for (const z of [-1.1, 1.1]) K.box(7.1, d - .5, z - .06 + 3, 7.2, d + 1.5, z + .06 + 3, PUU); const s = K.silt('VÄINATAMM\nMuhu ja Saaremaa vahel', 2.4, .9, { bg: '#28486a' }); s.position.set(7.15, d + 1.9, 3); s.rotation.y = -PI / 2; const s2 = K.silt('linde võib vaadata\nsööta mitte pirukaga', 2.4, .7, { bg: '#28486a' }); s2.position.set(7.22, d + 1.2, 3); s2.rotation.y = PI / 2;
      const parv = new T.Group(), lisa = (geo, c, x, y1, z) => { const m = K.mesh(geo, K.mat(c), x, y1, z); parv.add(m); return m; }; K.g.add(parv);
      for (let i = 0; i < 14; i++) { const s = i < 9 ? 1 : -1, x = s * (21 + (i * 7 % 13)), z = -16 + (i * 11 % 33), luik = i % 3 != 2, k = luik ? 1 : .6, c = luik ? 0xf4f3ee : 0x6a5238;
        lisa(new T.SphereGeometry(.38 * k, 8, 6), c, x, mere + .15 * k, z).scale.set(1.5, .7, 1); lisa(new T.CylinderGeometry(.06 * k, .08 * k, .55 * k, 6), c, x - s * .48 * k, mere + .5 * k, z).rotation.z = s * .25; lisa(new T.SphereGeometry(.11 * k, 6, 5), luik ? c : 0x2a5a3a, x - s * .58 * k, mere + .8 * k, z); lisa(new T.ConeGeometry(.05 * k, .18 * k, 5), 0xe89020, x - s * .72 * k, mere + .78 * k, z).rotation.z = s * PI / 2; }
      K.lahti(parv); K.tick((dt, t) => { parv.position.y = Math.sin(t * 1.3) * .04; parv.position.z = Math.sin(t * .11) * 2.5; });
      const vana = K.inimene({ x: 10.6, z: -1.2, y: d, a: PI / 2, nimi: 'linnuvaatleja Ülo', pose: 'seisab', jutt: ['tšš, luik mõtleb', 'kolmkümmend aastat vaatan, üks tuttav part', 'tamm valmis 1896, pardid juba enne', 'kevadel on siin tuhat lindu ja üks mina', 'vesi on põlvini, ära proovi'], look: { top: 0x55603a, hair: 0xb0aaa0, age: 66, glasses: 1 } });
      K.tegu({ id: 'linnud', x: 10.4, z: 1.4, y: d, r: 1.4, label: 'Vaata linde', fn: () => { const g = K.G, c = g.koht(K, 10.4, 1.4, PI / 2, d); if (g.P.sc) return; const by = c.y - d, sx = X + 24 * C, sz = Z - 24 * S, ex = X + 11.4 * C + 1.4 * S, ez = Z - 11.4 * S + 1.4 * C;
        const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.pose(m, t, 0); for (const a of [m.armL, m.armR]) { a.rotation.set(-1.5, 0, 0); a.userData.k.rotation.x = -1.6; } }, vaade: (cam, dt, t) => { cam.position.set(ex, c.y + 2.4, ez); cam.lookAt(sx + Math.sin(t * .4) * 4, by + mere, sz + Math.cos(t * .4) * 4); } };
        g.say(g.P, K.pick(['luik vaatab vastu', 'see part on purjus', 'üheksa luike ja null õlut']), 3); g.hiljem(5, () => { if (g.P.sc === q) g.P.sc = null; if (!K.o.linnud) { K.o.linnud = 1; g.add(90, 'vaatasid Väinatammil linde'); } }); } });
      K.tegu({ id: 'leib', x: 9.6, z: -.2, y: d, r: 1.1, label: 'Viska leiba', fn: () => { const g = K.G; g.fx('swing'); g.say(vana, K.pick(['see oli sinu lõuna', 'part sai, luik solvus', 'ära viska mütsi järele']), 2.6); } });
    }
  });
}
