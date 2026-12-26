// Kuradisild on Toomemägi: the dark concrete bridge of 1913 over Lossi street, two slender arches, a heavy panelled parapet with seats in it, a wreath with two years on one side and a bronze head on the other. Frame: the middle of the road, +z along the bridge to the east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116846, Z0 = 113843, BE = 0x55544f, TU = 0x45443f, PA = 0x6b6a63, TEE = 0x78746a, PR = 0x5a6a50;
  let KIRI;
  Koht({
    id: 'tartu_kuradisild', nimi: 'Kuradisild', x: X0, z: Z0, a: 1.116, r: 22, kaugus: 250, etak: [], takso: [116864, 113810, -.5],
    valis(K) {
      const o = K.o, G = () => K.G, maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      const A = -17, B = 18, V = 6.6, D = Math.max(maa(0, -V), maa(0, V), maa(0, 0)) + 4.2, gA = 1.15, gB = 1.3;
      const Y = z => z < -V ? gA + (D - gA) * Math.max(0, z - A) / (-V - A) : z > V ? gB + (D - gB) * Math.max(0, B - z) / (B - V) : D;
      const Q = new Map();
      const kolm = (c, a, b, d) => { let q = Q.get(c); if (!q) Q.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
      const kylg = (c, x, s, z0, z1, a0, a1, b0, b1) => { const p = [x, a0, z0], q = [x, a1, z1], r = [x, b1, z1], t = [x, b0, z0]; s > 0 ? nel(c, q, p, t, r) : nel(c, p, q, r, t); };
      const kaar = z => D - 2.3 + 1.75 * (1 - (z / V) ** 2);
      const posti = [A, -14, -11, -8.6, -V, -4.4, -2.2, 0, 2.2, 4.4, V, 9, 12, 15, B];
      for (let i = 0; i < posti.length - 1; i++) {
        const z0 = posti[i], z1 = posti[i + 1], y0 = Y(z0), y1 = Y(z1), zm = (z0 + z1) / 2, keskel = Math.abs(zm) < V, iste = Math.abs(Math.abs(zm) - 3.3) < 1.2;
        K.pind(-2.2, z0, 2.2, z1, (x, z) => Y(z));
        nel(TEE, [-2.3, y0 + .01, z0], [-2.3, y1 + .01, z1], [2.3, y1 + .01, z1], [2.3, y0 + .01, z0]);
        for (const s of [-1, 1]) {
          const x = s * 2.55, sise = s * 2.2;
          if (keskel) {
            kylg(BE, x, s, z0, z1, y0 - .4, y1 - .4, y0, y1);
            for (const xx of [s * 1.6, s * 2.4]) kylg(TU, xx, Math.sign(xx - s * 2), z0, z1, kaar(z0), kaar(z1), kaar(z0) + .32, kaar(z1) + .32);
            nel(TU, [s * 2.4, kaar(z0), z0], [s * 2.4, kaar(z1), z1], [s * 1.6, kaar(z1), z1], [s * 1.6, kaar(z0), z0]);
            if (z0 > -V + .1 && kaar(z0) + .3 < D - .5) K.box(s * 2 - .2, kaar(z0) + .2, z0 - .14, s * 2 + .2, D - .2, z0 + .14, K.mat(TU), false);
          } else { kylg(BE, x, s, z0, z1, maa(x, z0) - 1, maa(x, z1) - 1, y0, y1); K.takista(s > 0 ? 2.22 : -2.75, maa(0, z0) - 3, z0, s > 0 ? 2.75 : -2.22, Math.min(y0, y1) - .45, z1); }
          const h = 1.05;
          kylg(BE, x, s, z0, z1, y0, y1, y0 + h, y1 + h); if (!iste) kylg(BE, sise, -s, z0, z1, y0, y1, y0 + h, y1 + h);
          kylg(PA, x + s * .02, s, z0 + .3, z1 - .3, Y(z0 + .3) + .2, Y(z1 - .3) + .2, Y(z0 + .3) + .8, Y(z1 - .3) + .8);
          const a = s > 0 ? [sise, x + .1] : [x - .1, sise];
          nel(TU, [a[0], y0 + h, z0], [a[0], y1 + h, z1], [a[1], y1 + h, z1], [a[1], y0 + h, z0]);
          K.box(x - .2, y0 - .1, z0 - .2, x + .2, y0 + 1.3, z0 + .2, K.mat(TU), false);
          if (iste) { const u = s * 2.48; kylg(TU, u, -s, z0, z1, y0, y1, y0 + h, y1 + h); K.box(Math.min(s * 2.12, u), D, z0 + .25, Math.max(s * 2.12, u), D + .42, z1 - .25, K.mat(PA), false); K.iste(s * 2.25, zm, -s * H2, { h: .42, y: D }); }
          K.takista(s > 0 ? 2.36 : -2.7, Math.min(y0, y1) - .2, z0, s > 0 ? 2.7 : -2.36, Math.max(y0, y1) + 1.2, z1);
        }
        if (keskel) nel(TU, [2.55, y0 - .4, z0], [2.55, y1 - .4, z1], [-2.55, y1 - .4, z1], [-2.55, y0 - .4, z0]);
      }
      for (const z of [-V - .5, V + .5]) { const g = maa(0, z) - 1; for (const s of [-1, 1]) { K.box(s * 2.25 - .55, g, z - .6, s * 2.25 + .55, D + .05, z + .6, K.mat(BE), false); K.box(s * 2.55 - .35, D, z - .4, s * 2.55 + .35, D + 1.55, z + .4, K.mat(BE), false); K.box(s * 2.55 - .45, D + 1.55, z - .5, s * 2.55 + .45, D + 1.75, z + .5, K.mat(TU), false); } K.box(-2.5, g, z - .55, 2.5, D - .05, z + .55, K.mat(BE), false); K.takista(-2.8, g, z - .6, 2.8, D - .5, z + .6); }
      for (const [c, p] of Q) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); }
      KIRI ||= K.tex(256, 128, g => { g.fillStyle = '#55544f'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#8a9a70'; g.lineWidth = 12; g.beginPath(); g.arc(128, 64, 46, 0, 7); g.stroke(); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; g.fillStyle = '#7a8a62'; g.beginPath(); g.ellipse(128 + Math.cos(a) * 48, 64 + Math.sin(a) * 48, 11, 5, a + 1, 0, 7); g.fill(); } g.fillStyle = '#cfd6b8'; g.font = 'bold 28px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1613', 40, 66); g.fillText('1913', 216, 66); });
      const vits = K.mesh(new T.PlaneGeometry(3.2, 1.6), KIRI, 2.66, D + .15, 0); vits.rotation.y = H2;
      const m = K.mesh(new T.CylinderGeometry(.75, .75, .14, 20), K.mat(PR), -2.66, D + .2, 0); m.rotation.z = H2;
      const pea = K.mesh(new T.SphereGeometry(.34, 10, 8), K.mat(0x8a9a76), -2.74, D + .34, 0); pea.scale.x = .45;
      K.box(-2.82, D - .3, -.34, -2.72, D + .08, .34, K.mat(0x8a9a76), false);
      K.tick(() => { for (const t of World.tiles.values()) { if (t.st != 2 || t.kuradisild) continue; t.kuradisild = 1; const koht = ([x, z]) => World.kohalik(K.raam, t.x + x, t.z + z); let muutus = 0;
        for (const r of t.r) { if (!(r.lvl > 0 && r.c == 3 && r.ys)) continue; const p = r.pts.map((q, i) => [q, r.ys[i], koht(q)]), ots = q => Math.hypot(...q[2]) < 1; if (!ots(p[0])) p.reverse(); if (!ots(p[0])) continue; const s = Math.sign(p[1][2][1]), piir = s < 0 ? -A - .3 : B - .3, i = p.findIndex(q => q[2][1] * s > piir); if (i < 1) continue;
          const [a, ya, ka] = p[i - 1], [b, yb, kb] = p[i], u = (piir - ka[1] * s) / (kb[1] * s - ka[1] * s), uus = [[a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], ya + (yb - ya) * u], alles = [uus, ...p.slice(i)]; for (const q of new Set([...t.tekid.m.values()].flat())) if (r.pts.some((v, k) => k && q.w == r.w / 2 && q.x0 == r.pts[k - 1][0] && q.z0 == r.pts[k - 1][1])) q.w = -1; r.pts = alles.map(q => q[0]); r.ys = alles.map(q => q[1]); r.pts.forEach((v, k) => k && t.tekk(...r.pts[k - 1], ...v, r.w, r.ys[k - 1], r.ys[k])); muutus = 1; }
        if (!muutus) continue; const s = World.OSAD.sillad; if (s) { s.tileOff(t); t.osad.sillad = s.tile(t); } } });
      K.tegu({ id: 'vile', x: 0, z: 0, y: D, r: 2, label: 'Vilista', fn: () => { const g = G(), n = o.vile = (o.vile || 0) + 1; g.say(g.P, 'vuu-vüüt', 1.4); g.hiljem(1.3, () => g.toast(['silla alt: kes kutsus', 'silla alt: jälle sina', 'silla alt: mul on lõuna'][Math.min(2, n - 1)])); if (n == 1) g.add(50, 'kutsusid kuradit'); } });
      K.tegu({ id: 'alla', x: 0, z: 1.6, y: D, r: 1.8, label: 'Vaata alla', fn: () => G().say(G().P, K.pick(['autod sõidavad kuradile', 'pea käib ringi', 'sealt all ma just tulin']), 2.4) });
      K.tegu({ id: 'vits', x: 1.6, z: -1, y: D, r: 1.8, label: 'Uuri pärga', fn: () => G().say(G().P, K.pick(['kaks aastaarvu, kolmsada vahet', 'keegi pidas juubelit', 'betoon peab, mina vaevu']), 2.6) });
      const mees = K.inimene({ x: -1.4, z: -1.4, y: D, a: H2, nimi: 'tudeng Rasmus', pose: 'seisab', jutt: ['inglisild on hea, see on aus', 'siin võib hingata küll', 'must sild, must kohv, must eksam', 'kurat elab silla all, üürivaba'], look: { top: 0x1c1c20, age: 23 } });
    }
  });
}
