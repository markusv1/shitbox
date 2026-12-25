// Kasari vana sild (1904): the long low concrete arch bridge over the Kasari flood meadow; the map draws the deck, this adds the arches, piers, parapets and lamps. Frame: +z along the bridge to the east end.
{
  const T = THREE, PI = Math.PI, X = -42502, Z = 77770, N = 13, Z0 = -145, Z1 = 145, BE = 0xbab6aa, BT = 0x9c988c, KI = 0x8c7a72, RA = 0x34383c;
  const A = [-42634, 77830], B = [-42370, 77710], a0 = Math.atan2(B[0] - A[0], B[1] - A[1]);
  // the heights of the deck exactly as the core lays it: straight along the whole road, never under the ground at a point
  const tee = [[-42634, 77830], [-42370, 77710], [-42347, 77698], [-42332, 77683], [-42314, 77654], [-42307, 77641], [-42303, 77628]];
  const korgused = y0 => { const l = tee.slice(1).map((p, i) => Math.hypot(p[0] - tee[i][0], p[1] - tee[i][1])), L = l.reduce((s, v) => s + v), a = World.ground(...tee[0]), b = World.ground(...tee[6]); return [a - y0, Math.max(a + (b - a) * l[0] / L, World.ground(...tee[1])) - y0]; };
  Koht({
    id: 'kasari_sild', nimi: 'Kasari vana sild', x: X, z: Z, a: a0, r: 150, kaugus: 600, takso: [-42690, 77854, 1.7],
    valis(K) {
      const [ya, yb] = korgused(World.ground(X, Z)), dek = z => ya + (yb - ya) * Math.max(0, Math.min(1, (z - Z0) / (Z1 - Z0))), P = LAAS.pliiats(K);
      const M = c => K.mat(c, { side: T.DoubleSide }), be = M(BE), bt = M(BT), ki = M(KI), span = (Z1 - Z0) / N;
      // the low arches, both faces and the soffit
      for (let i = 0; i < N; i++) {
        const z0 = Z0 + i * span + 1.1, z1 = Z0 + (i + 1) * span - 1.1, kaar = k => { const z = z0 + (z1 - z0) * k, u = 2 * k - 1; return [z, -.2 + (dek(z) - .75 + .2) * Math.sqrt(Math.max(0, 1 - u * u * .92))]; };
        for (let j = 0; j < 8; j++) {
          const [p, py] = kaar(j / 8), [q, qy] = kaar((j + 1) / 8);
          for (const x of [-2.66, 2.66]) { P.nel(be, [x, py, p], [x, qy, q], [x, dek(q) - .05, q], [x, dek(p) - .05, p]); P.nel(bt, [x * 1.02, py - .02, p], [x * 1.02, qy - .02, q], [x * 1.02, qy + .22, q], [x * 1.02, py + .22, p]); }
          P.nel(bt, [-2.66, py, p], [2.66, py, p], [2.66, qy, q], [-2.66, qy, q]);
        }
      }
      // granite piers with pointed cutwaters
      for (let i = 0; i <= N; i++) {
        const z = Z0 + i * span, y = dek(z);
        P.kast(ki, -2.75, -2.2, z - 1.15, 2.75, y - .05, z + 1.15); P.kast(be, -2.95, y - .9, z - 1.3, 2.95, y - .6, z + 1.3);
        for (const s of [-1, 1]) { const x = s * 2.75, t = s * 4.1, h = Math.min(y - 1.2, 1.3); P.nel(ki, [x, -2.2, z - 1.15], [t, -2.2, z], [t, h, z], [x, h, z - 1.15]); P.nel(ki, [t, -2.2, z], [x, -2.2, z + 1.15], [x, h, z + 1.15], [t, h, z]); P.kolm(bt, [x, h, z - 1.15], [t, h, z], [x, h + .5, z]); P.kolm(bt, [t, h, z], [x, h, z + 1.15], [x, h + .5, z]); }
        if (i && i < N) K.takista(-2.75, -3, z - 1.15, 2.75, y - 1, z + 1.15);
        // a lamp post on each side
        if (i % 2 == 0) for (const s of [-1, 1]) { P.kast(RA, s * 2.72 - .07, y + .9, z - .07, s * 2.72 + .07, y + 3.1, z + .07); P.kast(0xfff0b8, s * 2.72 - .16, y + 3.1, z - .16, s * 2.72 + .16, y + 3.45, z + .16); P.kast(RA, s * 2.72 - .2, y + 3.45, z - .2, s * 2.72 + .2, y + 3.55, z + .2); }
      }
      // the parapet: pillars, a rail, and a wall one cannot fall over
      const samm = span / 8;
      for (let i = 0; i < N * 8; i++) {
        const z = Z0 + i * samm, q = z + samm, y = dek(z), v = dek(q);
        for (const s of [-1, 1]) {
          P.kast(be, s * 2.64 - .14, y + .85, z - .14, s * 2.64 + .14, y + 1.2, z + .14);
          P.nel(be, [s * 2.52, y + 1.12, z], [s * 2.52, v + 1.12, q], [s * 2.52, v + 1.24, q], [s * 2.52, y + 1.24, z]); P.nel(be, [s * 2.76, y + 1.12, z], [s * 2.76, v + 1.12, q], [s * 2.76, v + 1.24, q], [s * 2.76, y + 1.24, z]); P.nel(be, [s * 2.52, y + 1.24, z], [s * 2.52, v + 1.24, q], [s * 2.76, v + 1.24, q], [s * 2.76, y + 1.24, z]);
        }
        // cobbles
        const c = i % 2 ? 0x77746c : 0x6e6b64; P.nel(M(c), [-2.35, y + .07, z], [2.35, y + .07, z], [2.35, v + .07, q], [-2.35, v + .07, q]);
      }
      for (let i = 0; i < 13; i++) { const z = -139 + i * 23.66, e = Math.min(Z1, z + 23.66), y = dek(z), v = dek(e); for (const s of [-1, 1]) K.takista(Math.min(s * 2.45, s * 2.9), Math.min(y, v) - .9, z, Math.max(s * 2.45, s * 2.9), Math.max(y, v) + 1.3, e); }
      // the stone with the year, the board, a bench in the middle
      const y = dek(0), yw = dek(-130);
      P.kast(0x8a857a, 1.7, yw, -131, 2.45, yw + 1.3, -130); K.takista(1.7, yw - .5, -131, 2.45, yw + 1.3, -130);
      const s = K.silt('KASARI VANA SILD 1904', 2.6, .42, { bg: '#2c3a44', fg: '#f0ead8' }); s.position.set(1.69, yw + .95, -130.5); s.rotation.y = -PI / 2; K.g.add(s);
      P.kast(0x6a5034, -2.4, y + .42, -3.4, -1.85, y + .52, -1.4); for (const z of [-3.2, -1.6]) P.kast(RA, -2.35, y, z - .08, -1.9, y + .42, z + .08); K.takista(-2.4, y - .3, -3.4, -1.85, y + .5, -1.4);
      // the rod over the rail and the float far below
      const vy = dek(6); P.kast(0x8a6a45, 1.6, vy + 1.2, 6, 4.4, vy + 1.25, 6.05); P.kast(0xd8d8d0, 4.38, .3, 6.02, 4.4, vy + 1.2, 6.03); P.kast(0x8a8f94, 1.5, vy, 4.6, 2.1, vy + .4, 5.2);
      P.lopp(); K.iste(-1.95, -2.4, PI / 2, { h: .5, y });
      const kalur = K.inimene({ x: 1.4, z: 6, y: vy, a: PI / 2, nimi: 'kalamees Vello', pose: 'seisab', jutt: ['tasa. haug mõtleb', 'kevadel on vesi siia-sinna, heinamaa peal ka', 'kolmsada meetrit silda, üks särg', '1904 valati, ma nii kaua pole oodanud', 'all on 13 auku, mina õngitsen ühest'], look: { top: 0x4a5a3a, hair: 0x8a8276, age: 66 } });
      LAAS.tegu(K, 'sylg', -1.8, 14, 'Sülita alla', () => LAAS.ytle(K, 'sylg', ['ptüi... üks... kaks... plärts', 'tuul tõi tagasi', 'kalamees vaatab kurjalt']), { y: dek(14), r: 1.5 });
      LAAS.tegu(K, 'ong', 1.6, 5, 'Proovi õnge', () => { const G = K.G; if (G.P.sc) return; LAAS.hoia(K, 1.5, 7.4, PI / 2, { y: dek(7.4), kaua: 4, cam: [2.4, .3, 4.5], pose: (m, t) => { G.pose(m, t, 0); m.armL.rotation.set(-1.3, 0, .2); m.armR.rotation.set(-1.3 + Math.sin(t * 2) * .1, 0, -.2); }, lopp: () => { const n = K.o.kala = (K.o.kala || 0) + 1; G.say(kalur, ['kummik. täitsa hea kummik', 'särg. peaaegu näha', 'HAUG!!! ei, oks'][(n - 1) % 3], 2.6); if (n == 1) G.add(60, 'õngitsesid Kasari sillalt'); } }); }, { y: vy, r: 1.8 });
      // both ends walked
      let t0 = 0; K.tick(dt => { const G = K.G; if (!G || (t0 -= dt) > 0) return; t0 = .5; const [x, z] = World.kohalik(World.kohtS.get('kasari_sild').f, G.P.p.x, G.P.p.z); if (Math.abs(x) > 2.5 || Math.abs(z) > 143) return; if (z < -118) K.o.ots1 = 1; if (z > 118) K.o.ots2 = 1; if (K.o.ots1 && K.o.ots2 && !K.o.tehtud) { K.o.tehtud = 1; G.add(100, 'käisid Kasari silla otsast otsani'); G.say(G.P, 'pikk nagu pühapäev', 2.4); } });
    },
    sees: {}, tapp: []
  });
}
