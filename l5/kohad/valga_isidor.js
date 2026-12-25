// Valga Isidori church: the red brick Orthodox church with yellow trim, five onion domes and the tall bell tower at the west end. Frame: the middle of the house, +x east (the altar), +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUNA = 0xa4432f, KOLL = 0xd9b56a, KATUS = 0x4a6a5e, KUPPEL = 0x2f6656, KULD = 0xe0bc48, KLAAS = 0x24333f, KIVI = 0x8e887e, PUIT = 0x5a3720;
  const P = [[12.8, 7.5], [9.5, 10.1], [-.6, 10.1], [-.7, 5.3], [-8.7, 5.1], [-8.5, 6.4], [-14, 6.4], [-14, 3.2], [-15.8, 3.2], [-15.7, -2.4], [-14.1, -2.2], [-14.1, -5.8], [-8.7, -5.9], [-8.8, -4.8], [-.7, -4.8], [-.6, -9.6], [9.3, -9.7], [12.7, -6.7]];
  const tyk = (K, l, col) => { const p = []; for (const q of l) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(col)); };
  const telk = (K, x0, z0, x1, z1, y, h, col) => { const m = [(x0 + x1) / 2, y + h, (z0 + z1) / 2]; tyk(K, [[[x0, y, z1], [x1, y, z1], m], [[x1, y, z0], [x0, y, z0], m], [[x1, y, z1], [x1, y, z0], m], [[x0, y, z0], [x0, y, z1], m]], col); };
  const sibul = (K, x, z, y, r) => { const c = K.mat; K.mesh(new T.LatheGeometry([[.72, 0], [1, .3], [1.08, .7], [.95, 1.1], [.6, 1.5], [.25, 1.85], [.08, 2.3], [0, 2.45]].map(([a, b]) => new T.Vector2(a * r, b * r)), 10), c(KUPPEL), x, y, z); const t = y + 2.4 * r; K.mesh(K.sph(r * .14, 6, 4), c(KULD), x, t + .1, z); for (const [w, h, dy] of [[.07, 1.3, .7], [.6, .08, .95], [.34, .07, 1.2]]) K.mesh(new T.BoxGeometry(.07, h * r * .7 + (h > 1 ? .2 : 0), w * r * .8 + .04), c(KULD), x, t + dy * r * .8, z); };
  const trummel = (K, x, z, y, r, h) => { const c = K.mat, K8 = (rr, y0, hh, col) => K.mesh(new T.CylinderGeometry(rr, rr, hh, 8), c(col), x, y0 + hh / 2, z).rotation.y = PI / 8; K8(r, y, h, PUNA); K8(r * 1.12, y + h - .3, .3, KOLL); K8(r * 1.08, y, .25, KOLL); for (let i = 0; i < 8; i++) { const a = i * PI / 4, s = Math.sin(a), q = Math.cos(a), d = r * .93; K.kastR(x + s * d, z + q * d, a, r * .2, .03, y + h * .25, y + h * .72, c(KOLL), false); K.kastR(x + s * (d + .03), z + q * (d + .03), a, r * .12, .03, y + h * .28, y + h * .68, c(KLAAS), false); } sibul(K, x, z, y + h, r * 1.05); };
  const aken = (K, x, z, a, y, w, h) => { const c = K.mat, s = Math.sin(a), q = Math.cos(a), k = (o, ww, y0, y1, col) => K.kastR(x + s * o, z + q * o, a, ww / 2, .03, y0, y1, c(col), false); k(.03, w + .4, y - .15, y + h, KOLL); k(.07, w, y, y + h, KLAAS); k(.1, .07, y, y + h, KOLL); for (const [r, o, col] of [[w / 2 + .2, .04, KOLL], [w / 2, .08, KLAAS]]) K.mesh(new T.CircleGeometry(r, 10, 0, PI), c(col), x + s * o, y + h, z + q * o).rotation.y = a; };
  Koht({
    id: 'valga_isidor', nimi: 'Valga Isidori kirik', x: 79643, z: 182391, a: .576, r: 30, kaugus: 600, etak: [491447], jata: false, takso: [79660, 182408, 2.17], tapp: [],
    kauge(K) { const c = K.mat; K.mesh(new T.BoxGeometry(28, 9, 14), c(PUNA), -1.5, 4.5, 0); K.mesh(new T.BoxGeometry(5, 20, 5), c(PUNA), -12, 10, .4); K.mesh(new T.ConeGeometry(3, 7, 8), c(KUPPEL), -12, 23.5, .4); K.mesh(new T.CylinderGeometry(2.4, 2.4, 6, 8), c(PUNA), 6, 14, .2); K.mesh(K.sph(3, 8, 6), c(KUPPEL), 6, 19, .2); },
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      for (let i = 0; i < P.length; i++) {
        const [x0, z0] = P[i], [x1, z1] = P[(i + 1) % P.length], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L; let nx = -tz, nz = tx; if (W0(x0 + tx * L / 2 + nx * .3, z0 + tz * L / 2 + nz * .3)) { nx = -nx; nz = -nz; }
        const a = Math.atan2(-tz, tx), ky = Math.atan2(nx, nz), osa = (q, o, w, y0, y1, d, col, s = false) => K.kastR(x0 + tx * q + nx * o, z0 + tz * q + nz * o, a, w / 2, d / 2, y0, y1, c(col), s);
        osa(L / 2, -.25, L, -1.6, 8, .5, PUNA, true); osa(L / 2, .05, L + .1, -1.6, .5, .12, KIVI); osa(L / 2, .08, L + .2, 7.4, 8.1, .2, KOLL); osa(L / 2, .05, L + .1, 3.9, 4.15, .1, KOLL);
        for (const q of [.22, L - .22]) osa(q, .06, .44, .5, 7.4, .12, KOLL);
        if (L > 2.5 && i != 8) { const n = Math.max(1, Math.round(L / 3.4)); for (let k = 0; k < n; k++) { const q = (k + .5) * L / n; aken(K, x0 + tx * q, z0 + tz * q, ky, 1.7, Math.min(1.2, L / n - 1.2), 3.6); } }
      }
      function W0(x, z) { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > z != P[j][1] > z && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) s = !s; return s; }
      B(-.7, 7.9, -9.6, 9.4, 8.05, 10.1, KATUS); telk(K, -1, -10, 13.1, 10.4, 8.05, 3.6, KATUS); telk(K, -10, -5.6, 1.5, 6, 8, 3, KATUS); telk(K, -16.1, -6.1, -8.5, 6.7, 7.9, 1.8, KATUS);
      trummel(K, 6, .2, 9.4, 2.6, 5.6); for (const [x, z] of [[1.6, -6.4], [1.6, 6.8], [10.2, -6.4], [10.2, 6.8]]) trummel(K, x, z, 8, 1.25, 3.6);
      const X = -11.6, Z = .4, kast = (h, y0, y1, col) => B(X - h, y0, Z - h, X + h, y1, Z + h, col);
      kast(2.7, 8, 13.2, PUNA); kast(2.95, 12.8, 13.3, KOLL); kast(2.35, 13.3, 18.4, PUNA); kast(2.6, 18, 18.5, KOLL);
      for (const [x, z, a] of [[0, -1, PI], [0, 1, 0], [-1, 0, -H2], [1, 0, H2]]) { aken(K, X + x * 2.35, Z + z * 2.35, a, 14.4, 1.5, 2); aken(K, X + x * 2.7, Z + z * 2.7, a, 9.6, .9, 1.7); }
      telk(K, X - 2.6, Z - 2.6, X + 2.6, Z + 2.6, 18.5, 1.6, KATUS); trummel(K, X, Z, 19, 1.5, 3);
      const dy = maa(-16.6, .4);
      B(-15.98, dy, -.95, -15.86, dy + 3.1, 1.75, KOLL); B(-16.04, dy, -.65, -15.98, dy + 2.7, 1.45, PUIT); B(-16.06, dy, .37, -16.04, dy + 2.7, .43, 0x2a1a10); for (const z of [.15, .65]) K.mesh(K.sph(.07, 6, 4), c(KULD), -16.08, dy + 1.2, z);
      K.mesh(new T.CircleGeometry(1.35, 12, 0, PI), c(KOLL), -15.99, dy + 3.1, .4).rotation.y = -H2; B(-16.04, dy + 3.55, .35, -16.02, dy + 4.15, .45, KULD); B(-16.04, dy + 3.85, .15, -16.02, dy + 3.95, .65, KULD);
      for (const z of [-1.6, 2.4]) { B(-17.3, dy - .4, z - .09, -17.12, dy + 3.6, z + .09, PUIT, true); }
      tyk(K, [[[-17.6, dy + 3.5, -2], [-17.6, dy + 4.5, .4], [-15.8, dy + 4.5, .4], [-15.8, dy + 3.5, -2]], [[-17.6, dy + 4.5, .4], [-17.6, dy + 3.5, 2.8], [-15.8, dy + 3.5, 2.8], [-15.8, dy + 4.5, .4]]], KATUS);
      B(-18, dy - .5, -1.8, -15.9, dy + .04, 2.6, KIVI);
      const ky = maa(-18, -5.5); for (const z of [-6.1, -4.9]) B(-18.1, ky - .3, z - .08, -17.9, ky + 2.4, z + .08, PUIT, true); B(-18.15, ky + 2.4, -6.3, -17.85, ky + 2.55, -4.7, PUIT); K.mesh(new T.CylinderGeometry(.18, .42, .6, 10), c(0x9a7a38), -18, ky + 2, -5.5); B(-18.02, ky + 1, -5.52, -17.98, ky + 1.7, -5.48, 0xc8b898);
      const py = maa(-19, 6); B(-19.3, py + .4, 5.2, -18.8, py + .48, 7, PUIT); B(-19.36, py + .6, 5.2, -19.28, py + 1, 7, PUIT); for (const z of [5.35, 6.85]) B(-19.25, py, z - .05, -18.85, py + .4, z + .05, KIVI); K.takista(-19.4, py, 5.2, -18.8, py + .9, 7); K.iste(-19.02, 6.1, H2, { h: .48, y: py });
      const memm = K.inimene({ x: -18.6, z: 3.6, y: maa(-18.6, 3.6), a: -H2, nimi: 'küünlamemm Zoja', jutt: ['tasa, poisid, see on pühakoda', 'müts peast, enne kui sisse vaatad', 'viis kuplit, loe üle', 'täna on uks kinni, laupäeval tule'], look: { top: 0x3a3448, woman: true, age: 74, hair: 0xd8d4cc } });
      K.tegu({ id: 'kuunal', x: -18.2, z: 2.7, y: maa(-18.2, 2.7), r: 1.3, label: 'Osta küünal 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(memm, 'võta niisama, hea laps'); g.say(memm, K.pick(['pane kellegi eest, kes helistab harva', 'aitäh. see põleb ausalt', 'soovi ära valjult ütle'])); if (!o.kuunal) { o.kuunal = 1; g.add(20, 'panid Isidori kirikus küünla'); } } });
      K.tegu({ id: 'uks', x: -16.8, z: .4, y: dy, r: 1.2, label: 'Koputa uksele', fn() { const g = G(); g.fx('clank'); g.say(memm, K.pick(['kinni. laul on laupäeval', 'koputa vaiksemalt', 'võti on papil, papp on kartulil'])); } });
      K.tegu({ id: 'kell', x: -17.4, z: -5.5, y: ky, r: 1.3, label: 'Tõmba kellanööri', fn() { const g = G(); g.fx('clank'); g.say(memm, K.pick(['üks kord aitab', 'nüüd tuleb terve tänav vaatama', 'ilus hääl, aga aitab'])); } });
      K.tegu({ id: 'kuplid', x: -19.5, z: -1.5, y: maa(-19.5, -1.5), r: 1.6, label: 'Loe kupleid', fn() { const g = G(); g.say(g.P, K.pick(['üks, kaks... kael jäi kinni', 'viis suurt ja torn otsa', 'sain kuus. loen uuesti']), 2.6); if (!o.kuplid) { o.kuplid = 1; g.add(10, 'lugesid kuplid üle'); } } });
    }
  });
}
