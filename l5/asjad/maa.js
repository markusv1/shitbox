// Level 5, things of the collective farm: cows, pig, tractor, bales, sacks, churn, trough. Each prop is one mesh with coloured corners.
{
  // parts: [w, h, d, x, y (bottom), z, colour, rx?, rz?] is a box; { r, h, x, y (middle), z, c, n?, rx?, rz?, r2? } a cylinder
  const uks = (o, A, osad) => {
    const T = A.T, P = [], N = [], C = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(1, 1, 1), c = new T.Color();
    for (const p of osad) {
      const box = Array.isArray(p), g0 = box ? new T.BoxGeometry(p[0], p[1], p[2]) : new T.CylinderGeometry(p.r2 ?? p.r, p.r, p.h, p.n || 10), g = g0.toNonIndexed(); g0.dispose();
      if (box) m.compose(v.set(p[3], p[4] + p[1] / 2, p[5]), q.setFromEuler(e.set(p[7] || 0, 0, p[8] || 0)), s); else m.compose(v.set(p.x, p.y, p.z), q.setFromEuler(e.set(p.rx || 0, 0, p.rz || 0)), s);
      g.applyMatrix4(m); c.set(box ? p[6] : p.c); const a = g.attributes.position.array, b = g.attributes.normal.array;
      for (let i = 0; i < a.length; i += 3) { P.push(a[i], a[i + 1], a[i + 2]); N.push(b[i], b[i + 1], b[i + 2]); C.push(c.r, c.g, c.b); } g.dispose();
    }
    const g = new T.BufferGeometry(); for (const [k, l] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(k, new T.Float32BufferAttribute(l, 3)); A.mesh(g, A.mat(0xffffff, { vertexColors: true }), 0, 0, 0);
  };
  const jalad = (x, z, y, h, w, col, sorg) => [-1, 1].flatMap(i => [-1, 1].flatMap(k => [[w, h, w, i * x, y, k * z, col], [w + .02, .1, w + .03, i * x, 0, k * z, sorg]]));
  const lehm = (keha, laik) => (o, A) => uks(o, A, [[.66, .68, 1.45, 0, .68, -.1, keha], ...jalad(.22, .48, .08, .66, .15, keha, 0x2a2420), [.68, .38, .5, 0, .99, -.42, laik], [.68, .42, .34, 0, .7, .3, laik], [.4, .12, .5, .08, 1.36, .12, laik],
    [.34, .42, .42, 0, 1.02, .72, keha, -.5], [.36, .36, .42, 0, 1.04, 1.0, laik], [.28, .2, .2, 0, .98, 1.22, 0xd8a89a], [.05, .05, .02, -.08, 1.08, 1.325, 0x4a2a24], [.05, .05, .02, .08, 1.08, 1.325, 0x4a2a24], [.04, .06, .04, -.17, 1.27, 1.14, 0x14100c], [.04, .06, .04, .17, 1.27, 1.14, 0x14100c],
    [.2, .09, .12, -.27, 1.28, .9, keha], [.2, .09, .12, .27, 1.28, .9, keha], [.06, .17, .06, -.14, 1.4, .9, 0xe8dcb8, 0, .4], [.06, .17, .06, .14, 1.4, .9, 0xe8dcb8, 0, -.4], [.3, .16, .34, 0, .52, -.42, 0xe0a0a0], [.06, .1, .06, -.09, .43, -.34, 0xd08888], [.06, .1, .06, .09, .43, -.34, 0xd08888],
    [.07, .7, .07, 0, .66, -.87, keha, .12], [.11, .2, .11, 0, .46, -.92, 0x2a2420], [.3, .1, .06, 0, .92, .84, 0x8a3a2a]]);
  Asi({
    maa_lehm: { w: .8, d: 2.2, h: 1.45, teeb: lehm(0xf0ede4, 0x24201e) },
    maa_lehm2: { w: .8, d: 2.2, h: 1.45, teeb: lehm(0xa0522a, 0x8a4222) },
    maa_siga: { w: .65, d: 1.3, h: .85, teeb(o, A) { const s = 0xe6a298, t = 0xd4887e; uks(o, A, [[.54, .46, .95, 0, .28, -.08, s], [.46, .1, .7, 0, .73, -.1, s], ...jalad(.18, .3, .08, .24, .13, s, 0x6a4a40), [.42, .4, .32, 0, .36, .5, s], { r: .12, h: .14, x: 0, y: .5, z: .72, c: t, rx: Math.PI / 2, n: 8 }, [.045, .06, .02, -.05, .47, .79, 0x5a2e2a], [.045, .06, .02, .05, .47, .79, 0x5a2e2a], [.05, .05, .02, -.12, .63, .665, 0x1a1210], [.05, .05, .02, .12, .63, .665, 0x1a1210], [.13, .16, .05, -.16, .72, .5, t, .35, .3], [.13, .16, .05, .16, .72, .5, t, .35, -.3], { r: .05, h: .04, x: 0, y: .66, z: -.6, c: t, rx: Math.PI / 2, n: 6 }, [.03, .12, .03, .04, .66, -.62, t, 0, .7], [.3, .08, .24, .13, .42, -.2, 0x8a6a4a]]); } },
    // a blue collective farm tractor with a white cab; the driver's seat is open
    maa_traktor: { w: 2, d: 3.6, h: 2.6, teeb(o, A) { const s = 0x2f6fb0, t = 0x24272b, v = 0x22222a, h = 0xd8d4c8, pool = Math.PI / 2; uks(o, A, [
      ...[-1, 1].flatMap(i => [{ r: .72, h: .42, x: i * .76, y: .72, z: -.95, c: v, rz: pool, n: 12 }, { r: .34, h: .46, x: i * .76, y: .72, z: -.95, c: 0xc0392b, rz: pool, n: 6 }, { r: .42, h: .28, x: i * .66, y: .42, z: 1.25, c: v, rz: pool }, { r: .2, h: .32, x: i * .66, y: .42, z: 1.25, c: h, rz: pool, n: 6 }, [.48, .1, 1.1, i * .76, 1.48, -.95, s], [.06, 1.15, .06, i * .48, 1.3, -1.15, t], [.06, 1.15, .06, i * .48, 1.3, -.1, t]]),
      [.7, .35, 2.9, 0, .55, .1, t], [.66, .6, 1.5, 0, .9, .85, s], [.6, .5, .06, 0, .94, 1.62, t], [.14, .14, .05, -.22, 1.3, 1.64, 0xfff0b0], [.14, .14, .05, .22, 1.3, 1.64, 0xfff0b0], [1.04, .12, 1.15, 0, .98, -.6, t], [1.12, .12, 1.25, 0, 2.45, -.62, h], [.9, .5, .08, 0, 1.1, -1.18, s], [1.02, .42, .08, 0, 1.1, -.08, s], [.46, .12, .42, 0, 1.3, -.82, 0x5a3a28], [.46, .46, .1, 0, 1.42, -1.04, 0x5a3a28],
      { r: .07, h: 1.3, x: .2, y: 2.05, z: .55, c: 0x3a302a, n: 8 }, { r: .2, h: .05, x: 0, y: 1.72, z: -.32, c: t, rx: .9, n: 10 }, [.05, .4, .05, 0, 1.38, -.18, t, -.6], [.3, .1, .2, 0, .6, -1.6, t]]); } },
    maa_rull: { w: 1.3, d: 1.2, h: 1.3, teeb(o, A) { uks(o, A, [{ r: .65, h: 1.2, x: 0, y: .65, z: 0, c: 0xc8a850, rz: Math.PI / 2, n: 14 }, { r: .46, h: 1.22, x: 0, y: .65, z: 0, c: 0xb4923c, rz: Math.PI / 2, n: 12 }, { r: .22, h: 1.24, x: 0, y: .65, z: 0, c: 0xd8bc68, rz: Math.PI / 2, n: 10 }, { r: .66, h: .06, x: -.3, y: .65, z: 0, c: 0x6a8a4a, rz: Math.PI / 2, n: 14 }, { r: .66, h: .06, x: .3, y: .65, z: 0, c: 0x6a8a4a, rz: Math.PI / 2, n: 14 }]); } },
    maa_pakk: { w: 1, d: .5, h: .45, teeb(o, A) { uks(o, A, [[1, .45, .5, 0, 0, 0, 0xc9ab55], [.04, .47, .52, -.26, -.005, 0, 0x7a5a30], [.04, .47, .52, .26, -.005, 0, 0x7a5a30], [.3, .02, .07, .1, .45, .1, 0xdcc478], [.24, .02, .05, -.3, .45, -.12, 0xa88c40], [.2, .03, .02, .3, .2, .25, 0xdcc478]]); } },
    maa_kott: { w: .7, d: .6, h: .8, teeb(o, A) { uks(o, A, [[.55, .6, .4, 0, 0, 0, 0xc9b48a, 0, .03], [.4, .14, .3, 0, .59, 0, 0xc0a878], [.2, .08, .16, 0, .72, 0, 0xa89060], [.24, .04, .02, 0, .7, .085, 0x6a4a30], [.34, .2, .02, 0, .24, .21, 0x4a7a40], [.24, .04, .03, 0, .33, .21, 0xf0ecd8], [.3, .03, .3, .3, 0, .18, 0xd8b850]]); } },
    maa_piimanou: { w: .42, d: .42, h: .72, teeb(o, A) { uks(o, A, [{ r: .2, h: .5, x: 0, y: .25, z: 0, c: 0xb8bec2 }, { r: .2, r2: .12, h: .12, x: 0, y: .56, z: 0, c: 0xaab0b4 }, { r: .12, h: .06, x: 0, y: .65, z: 0, c: 0xb8bec2 }, { r: .15, h: .04, x: 0, y: .7, z: 0, c: 0x8a9094 }, { r: .21, h: .04, x: 0, y: .1, z: 0, c: 0x80868a }, { r: .21, h: .04, x: 0, y: .42, z: 0, c: 0x80868a }]); } },
    // a feeding trough of planks with hay and mash, low enough to step over
    maa_kuna: { w: 1.45, d: .55, h: .42, teeb(o, A) { uks(o, A, [[1.45, .1, .42, 0, .08, 0, 0x6e5238], [1.45, .26, .07, 0, .16, -.21, 0x7a5c3e], [1.45, .26, .07, 0, .16, .21, 0x7a5c3e], [.08, .34, .5, -.68, 0, 0, 0x5a422c], [.08, .34, .5, .68, 0, 0, 0x5a422c], [1.28, .1, .34, 0, .2, 0, 0x8a7a3a], [.4, .1, .26, -.3, .27, 0, 0xc9ab55], [.3, .08, .24, .35, .27, .02, 0xa89040]]); } }
  });
}
