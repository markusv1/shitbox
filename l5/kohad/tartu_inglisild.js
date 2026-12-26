// Inglisild on Toomemägi: the white footbridge over Lossi street with a Latin motto and a round portrait; hold your breath crossing it and the wish comes true. Frame: the middle of the road, +z along the bridge to the north-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116945, Z0 = 113766, VA = 0xf2efe4, KR = 0xe4dcc4, KI = 0xb9ae96, LAUD = 0x9a8a70;
  let SILT;
  Koht({
    id: 'tartu_inglisild', nimi: 'Inglisild', x: X0, z: Z0, a: .6435, r: 22, kaugus: 250, etak: [], takso: [116976, 113754, -1.15],
    valis(K) {
      const o = K.o, G = () => K.G, maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      const A = -16, B = 19, V = 5.6, D = Math.max(maa(0, -V), maa(0, V), maa(0, 0)) + 4.2, gA = maa(0, A), gB = maa(0, B);
      const Y = z => z < -V ? gA + (D - gA) * Math.max(0, z - A) / (-V - A) : z > V ? gB + (D - gB) * Math.max(0, B - z) / (B - V) : D;
      const Q = new Map();
      const kolm = (c, a, b, d) => { let q = Q.get(c); if (!q) Q.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
      const kylg = (c, x, z0, z1, a0, a1, b0, b1) => { const p = [x, a0, z0], q = [x, a1, z1], r = [x, b1, z1], s = [x, b0, z0]; x > 0 ? nel(c, q, p, s, r) : nel(c, p, q, r, s); };
      const riba = (c, x, z0, z1, y0, y1, w) => { for (const s of [x - w / 2, x + w / 2]) { const p = [s, y0, z0], q = [s, y1, z1], r = [s, y1 + .1, z1], t = [s, y0 + .1, z0]; s > x ? nel(c, q, p, t, r) : nel(c, p, q, r, t); } nel(c, [x - w / 2, y0 + .1, z0], [x - w / 2, y1 + .1, z1], [x + w / 2, y1 + .1, z1], [x + w / 2, y0 + .1, z0]); };
      const posti = [A, -13.5, -11, -8.4, -V, -3.7, -1.85, 0, 1.85, 3.7, V, 8, 11, 14, B];
      for (let i = 0; i < posti.length - 1; i++) {
        const z0 = posti[i], z1 = posti[i + 1], y0 = Y(z0), y1 = Y(z1), keskel = Math.abs((z0 + z1) / 2) < V;
        K.pind(-1.6, z0, 1.6, z1, (x, z) => Y(z));
        nel(LAUD, [-1.7, y0 + .01, z0], [-1.7, y1 + .01, z1], [1.7, y1 + .01, z1], [1.7, y0 + .01, z0]);
        for (const s of [-1, 1]) {
          const x = s * 1.7;
          if (keskel) { const u = z => D - 1.95 + 1.55 * (1 - (z / V) ** 2); kylg(VA, x, z0, z1, u(z0), u(z1), D, D); kylg(KR, x * 1.02, z0, z1, u(z0), u(z1), u(z0) + .22, u(z1) + .22); }
          else { kylg(KR, x, z0, z1, maa(x, z0) - 1, maa(x, z1) - 1, y0, y1); K.takista(s > 0 ? 1.62 : -1.95, maa(0, z0) - 3, z0, s > 0 ? 1.95 : -1.62, Math.min(y0, y1) - .45, z1); }
          riba(VA, x, z0, z1, y0 - .05, y1 - .05, .22); riba(VA, x, z0, z1, y0 + 1, y1 + 1, .16);
          const p = (z, y) => [x, y, z];
          for (const [a, b] of [[p(z0, y0 + .1), p(z1, y1 + 1)], [p(z0, y0 + 1), p(z1, y1 + .1)]]) { nel(VA, a, b, [b[0], b[1] + .07, b[2]], [a[0], a[1] + .07, a[2]]); nel(VA, b, a, [a[0], a[1] + .07, a[2]], [b[0], b[1] + .07, b[2]]); }
          K.box(x - .09, y0, z0 - .09, x + .09, y0 + 1.2, z0 + .09, K.mat(VA), false);
          K.takista(s > 0 ? 1.62 : -1.82, Math.min(y0, y1) - .2, z0, s > 0 ? 1.82 : -1.62, Math.max(y0, y1) + 1.15, z1);
        }
        if (keskel) { const u = z => D - 1.95 + 1.55 * (1 - (z / V) ** 2); nel(KR, [1.7, u(z0), z0], [1.7, u(z1), z1], [-1.7, u(z1), z1], [-1.7, u(z0), z0]); }
      }
      for (const z of [-V - .45, V + .45]) { const g = maa(0, z) - 1; for (const s of [-1, 1]) { K.box(s * 1.5 - .45, g, z - .55, s * 1.5 + .45, D + .05, z + .55, K.mat(KI), false); K.box(s * 1.75 - .28, D, z - .32, s * 1.75 + .28, D + 1.5, z + .32, K.mat(VA), false); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(KR), s * 1.75, D + 1.66, z); } K.box(-1.7, g, z - .5, 1.7, D - .05, z + .5, K.mat(KI), false); K.takista(-2, g, z - .55, 2, D - .5, z + .55); }
      for (const [c, p] of Q) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); }
      SILT ||= K.tex(512, 64, g => { g.fillStyle = '#f2efe4'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#4a4436'; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OTIUM REFICIT VIRES', 256, 34, 496); });
      for (const s of [-1, 1]) {
        const x = s * 1.82, m = K.mesh(new T.CylinderGeometry(.55, .55, .12, 20), K.mat(0x6a5a40), x, D + .1, 0); m.rotation.z = H2;
        const n = K.mesh(new T.SphereGeometry(.26, 10, 8), K.mat(0xc2a870), x + s * .05, D + .2, 0); n.scale.x = .45;
        const k = K.mesh(new T.BoxGeometry(.08, .24, .5), K.mat(0xc2a870), x + s * .05, D - .14, 0);
      }
      const kiri = K.mesh(new T.PlaneGeometry(4.6, .5), SILT, 1.84, D - .75, 0); kiri.rotation.y = H2;
      const kohalik = () => { const P = G().P.p, f = K.raam, dx = P.x - f.x, dz = P.z - f.z, c = Math.cos(f.a), s = Math.sin(f.a); return [dx * c - dz * s, dx * s + dz * c, P.y - f.y]; };
      K.tick(() => { for (const t of World.tiles.values()) { if (t.st != 2 || t.inglisild) continue; t.inglisild = 1; const oma = (x, z) => { const [u, v] = World.kohalik(K.raam, t.x + x, t.z + z); return Math.abs(u) < 2.5 && v > A - 1 && v < B + 2; }, l = t.r.filter(r => r.lvl > 0 && r.c == 3 && r.pts.every(p => oma(...p))); if (!l.length) continue; for (const r of l) { r.lvl = 0; delete r.ys; } for (const q of new Set([...t.tekid.m.values()].flat())) if (oma(q.x0 + q.dx * q.l / 2, q.z0 + q.dz * q.l / 2)) q.w = -1; const s = World.OSAD.sillad; if (s) { s.tileOff(t); t.osad.sillad = s.tile(t); } } });
      let hing = 0, siht = 0;
      for (const [id, z, t] of [['hinga', -12.5, 1], ['hingb', 13, -1]]) K.tegu({ id, x: 0, z, y: Y(z), r: 2.2, label: 'Hoia hinge', on: () => !hing, fn: () => { hing = .01; siht = t > 0 ? 12 : -11.5; G().say(G().P, 'mõmm. mm. mmm', 2); G().toast('jookse teise otsa, hingamata'); } });
      K.tick(dt => {
        if (!hing || !G()?.P) return; hing += dt; const [x, z, y] = kohalik();
        if (Math.abs(x) > 3 || y < Y(z) - 1.5) { hing = 0; G().say(G().P, 'ahh, kukkus välja', 2.2); }
        else if (siht > 0 ? z > siht : z < siht) { hing = 0; o.soov = (o.soov || 0) + 1; G().say(G().P, K.pick(['soovisin, et opel käivituks', 'soovisin tasuta õlut', 'soovisin, et pea ei valutaks', 'ei ütle, muidu ei täitu']), 2.8); G().toast('SOOV LÄKS TEELE', 'huge'); if (o.soov == 1) G().add(90, 'hoidsid silla peal hinge kinni'); }
        else if (hing > 10) { hing = 0; G().say(G().P, 'PUUHH. hing sai otsa', 2.4); }
      });
      K.tegu({ id: 'vaata', x: 0, z: 0, y: D, r: 1.8, label: 'Vaata alla', fn: () => G().say(G().P, K.pick(['autod käivad läbi silla', 'sülitada ei tohi', 'kõrgem kui paistab']), 2.4) });
      K.inimene({ x: -1.1, z: 2.6, y: D, a: H2, nimi: 'tudeng Kadri', pose: 'seisab', jutt: ['ära hinga, siis soov täitub', 'mina soovisin eksamit läbi', 'parrot vaatab, ole viisakas', 'kolmas kord täna, varsti minestan'], look: { female: 1, age: 21 } });
    }
  });
}
