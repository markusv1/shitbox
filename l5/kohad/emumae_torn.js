// Emumäe vaatetorn: the wooden lookout tower on the highest hill of Pandivere, 115 steps in six flights to a roofed platform high above the trees, with a picnic table at its foot. Frame: the middle of the tower, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot, atan2 } = Math;
  const LAUD = 0x9a8262, LAUD2 = 0x8c7454, POST = 0x6a5238, KATUS = 0x4a3c30;
  const N = 6, DY = 3.05, TOP = N * DY, A = 2.9; // flights, their height, the top floor, half width of the legs
  const jalg = y => A + 1.3 * max(0, 1 - y / (TOP + 1)); // the legs lean in
  const torn = (K, lahe) => {
    const M = c => K.mat(c);
    const latt = (x0, y0, z0, x1, y1, z1, w, c) => { const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = hypot(dx, dy, dz), m = K.mesh(new T.BoxGeometry(w, w, L), M(c), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.rotation.set(-atan2(dy, hypot(dx, dz)), atan2(dx, dz), 0, 'YXZ'); };
    for (const x of [-1, 1]) for (const z of [-1, 1]) latt(x * jalg(-1), -1.5, z * jalg(-1), x * A, TOP + 2.5, z * A, .3, POST);
    if (lahe) for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) { const y0 = i * DY, y1 = y0 + DY, a = jalg(y0), b = jalg(y1), q = k * H2, p = (u, r, y) => [u * cos(q) + r * sin(q), y, -u * sin(q) + r * cos(q)]; latt(...p(-a, a, y0), ...p(b, b, y1), .1, POST); latt(...p(a, a, y0), ...p(-b, b, y1), .1, POST); latt(...p(-b, b, y1), ...p(b, b, y1), .14, POST); }
    K.mesh(new T.ConeGeometry(4.7, 2, 4, 1, true).rotateY(PI / 4), K.mat(KATUS, { side: T.DoubleSide }), 0, TOP + 3.4, 0);
    latt(0, TOP + 4.2, 0, 0, TOP + 5.6, 0, .08, POST);
    if (!lahe) { K.box(-3, TOP - .2, -3, 3, TOP, 3, M(LAUD2), false); K.box(-3, TOP + .9, -3, 3, TOP + 1.05, 3, M(LAUD), false); }
  };
  Koht({
    id: 'emumae_torn', nimi: 'Emumäe vaatetorn', x: 94669, z: 52421, a: 0, r: 30, kaugus: 420, takso: [94688, 52402, 0], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, M = c => K.mat(c), f = K.raam;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - f.y : 0;
      torn(K, 1);
      const lava = (x0, z0, x1, z1, y) => { K.pind(x0, z0, x1, z1, y); K.box(x0, y - .16, z0, x1, y - .005, z1, M(LAUD2), false); };
      // a railing one can not walk through
      const aed = (x0, z0, x1, z1, y) => { K.box(x0, y + .98, z0, x1, y + 1.08, z1, M(POST), false); K.box(x0, y + .5, z0, x1, y + .56, z1, M(POST), false); const n = Math.ceil(max(x1 - x0, z1 - z0) / 1.3); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0 - .08) * i / n, z = z0 + (z1 - z0 - .08) * i / n; K.box(x, y, z, x + .08, y + 1, z + .08, M(POST), false); } K.takista(x0, y, z0, x1, y + 1.15, z1); };
      // ---- the stairs: odd flights on the east going north, even ones on the west going south, a landing at each end
      const Z = 1.5, U = 2.45;
      for (let i = 0; i < N; i++) {
        const s = i % 2 ? -1 : 1, x = s * 1.2, z0 = s * Z, z1 = -s * Z, y0 = i * DY, y1 = y0 + DY, h = z => y0 + DY * max(0, min(1, (z - z0) / (z1 - z0))), n = 18;
        K.pind(x - .7, -Z, x + .7, Z, (u, v) => h(v));
        for (let k = 0; k < n; k++) { const z = z0 + (z1 - z0) * (k + .5) / n; K.box(x - .7, h(z) - .07, z - .11, x + .7, h(z), z + .11, M(LAUD), false); }
        for (const q of [-.72, .72]) { for (const up of [-.14, .98]) { const m = K.mesh(new T.BoxGeometry(.07, up > 0 ? .08 : .2, hypot(DY, 2 * Z)), M(POST), x + q, (y0 + y1) / 2 + up, 0); m.rotation.x = s * atan2(DY, 2 * Z); }
          for (let k = 0; k < 6; k++) { const a = -Z + Z * 2 * k / 6, b = a + Z / 3, lo = min(h(a), h(b)), hi = max(h(a), h(b)); K.takista(x + q - .04, lo + .35, a, x + q + .04, hi + 1.1, b); } }
        if (i == 0) for (let k = 0; k < 6; k++) { const a = -Z + Z * 2 * k / 6, lo = min(h(a), h(a + Z / 3)); if (lo > 1.9) K.takista(x - .7, -1, a, x + .7, lo - .5, a + Z / 3); }
        // the landing at the far end of this flight
        const zz = -s * U, b = -s * Z;
        if (i < N - 1) { lava(-2.05, min(b, zz + -s * .1), 2.05, max(b, zz - s * .1), y1);
          aed(-2.05, -s * 2.55 - .04, 2.05, -s * 2.55 + .04, y1); for (const q of [-2.05, 2.01]) aed(q, min(b, -s * 2.55), q + .06, max(b, -s * 2.55), y1); aed(-.48, b - .03, .48, b + .03, y1); }
      }
      // ---- the top floor: a ring round the hole where the stairs come up (the last flight is on the west, going south)
      lava(-.5, -3.2, 3.2, 3.2, TOP); lava(-3.2, 1.5, -.5, 3.2, TOP); lava(-3.2, -3.2, -.5, -1.5, TOP); lava(-3.2, -1.5, -1.9, 1.5, TOP);
      aed(-3.2, -3.2, 3.2, -3.12, TOP); aed(-3.2, 3.12, 3.2, 3.2, TOP); aed(-3.2, -3.2, -3.12, 3.2, TOP); aed(3.12, -3.2, 3.2, 3.2, TOP);
      aed(-.52, -1.5, -.46, 1.5, TOP); aed(-1.94, -1.5, -1.88, 1.5, TOP); aed(-1.9, -1.56, -.5, -1.5, TOP);
      // ---- what one does up there
      const vaatleja = K.inimene({ x: 2.3, z: -2.3, y: TOP, a: PI * .75, pose: 'seisab', nimi: 'matkaja Sirje', look: { age: 52, female: 1, hair: 0xa87848, top: 0x2a6a8a, glasses: 1 }, jutt: ['sada viisteist astet, lugesin', 'ilmaga näeb 30 kilti', 'Pandivere kõrgeim, ära vaidle', 'alla on raskem, põlved'] });
      let vaade = null;
      K.tegu({ id: 'kaugele', x: 2.2, z: 1.4, y: TOP, r: 1.4, label: 'Vaata kaugele', on: () => !G().P.sc, fn: () => {
        const g = G(), P = g.P; let t = 0; const [cx, cz] = K.linna(0, 0), Y = f.y + TOP + 1.9;
        vaade = P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, pose: () => {}, out: [P.p.x, P.p.y, P.p.z, P.face], vaade: (cam, dt) => { t += dt || 0; const a = -.6 + t * .22; cam.position.set(cx + sin(a) * 4.8, Y, cz + cos(a) * 4.8); cam.lookAt(cx + sin(a) * 60, Y - 9, cz + cos(a) * 60); } };
        g.say(P, K.pick(['pool Eestit paistab', 'näen oma maja. ei näe', 'kõik on nii väike ja kaine', 'põllud, mets, jälle põllud']), 3); if (!o.vaade) { o.vaade = 1; g.add(120, 'nägid Emumäelt pool Eestit'); } } });
      K.tegu({ id: 'piisab', x: 0, z: 0, y: 0, r: 99, sc: 1, on: () => !!vaade && G().P.sc === vaade, label: 'Aitab vaatamisest', fn: () => { vaade = null; G().P.sc = null; } });
      K.tegu({ id: 'huika', x: 1, z: 2.5, y: TOP, r: 1.4, label: 'Huika Eestile', fn: () => { const g = G(); g.say(g.P, K.pick(['HÕISSA PANDIVERE', 'KES MU VÕTMED VÕTTIS', 'MA OLEN KÕRGEL', 'EMA VAATA']), 2.4); g.hiljem(2, () => g.say(vaatleja, K.pick(['kuulsin. kahjuks', 'Rakveres vastati', 'linnud lahkusid']), 2.4)); } });
      K.tegu({ id: 'sylg', x: -2.4, z: 2.4, y: TOP, r: 1.1, label: 'Lase alla tatt', fn: () => { const g = G(); g.say(g.P, 'üks... kaks...', 1.8); g.hiljem(2.2, () => g.say(g.P, K.pick(['plöks. 20 meetrit', 'tuul tõi tagasi', 'keegi all vaatas üles']), 2.4)); } });
      K.box(2.55, TOP + .42, -1, 3.05, TOP + .48, .8, M(LAUD), false); for (const z of [-.9, .65]) K.box(2.6, TOP, z, 3, TOP + .42, z + .1, M(POST), false); K.takista(2.55, TOP, -1, 3.05, TOP + .48, .8); K.iste(2.75, -.1, -H2, { h: .48, y: TOP });
      // ---- at the foot: the sign, a picnic table, a box for the visitors' book, little spruces
      { const x = 2.6, z = 6.5, y = maa(x, z); for (const q of [-.7, .7]) K.box(x + q - .05, y - .2, z - .05, x + q + .05, y + 1.5, z + .05, M(POST)); const t = K.silt('EMUMÄGI 166 m', 1.6, .5, { bg: '#2e5a3a', fg: '#f4ecd6' }); t.position.set(x, y + 1.35, z + .07);
        K.tegu({ id: 'tahvel', x, z: z + 1, y, r: 1.2, label: 'Loe tahvlit', fn: () => { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, ['mäge 80 meetrit, torni 21', '115 astet. ei mingit lifti', 'ronid omal vastutusel'][(n - 1) % 3], 2.6); } }); }
      { const x = -8, z = 6, y = maa(x, z); K.box(x - 1.1, y + .72, z - .42, x + 1.1, y + .8, z + .42, M(LAUD), false); for (const u of [-.85, .85]) K.box(x + u - .08, y - .3, z - .25, x + u + .08, y + .72, z + .25, M(POST), false); K.takista(x - 1.1, y - .2, z - .42, x + 1.1, y + .8, z + .42); for (const v of [-.85, .85]) { K.box(x - 1.1, y + .4, z + v - .17, x + 1.1, y + .46, z + v + .17, M(LAUD), false); for (const u of [-.85, .85]) K.box(x + u - .06, y - .3, z + v - .1, x + u + .06, y + .4, z + v + .1, M(POST), false); K.iste(x, z + v, v < 0 ? 0 : PI, { h: .46, y }); }
        K.tegu({ id: 'voileib', x: x + 1.8, z, y, r: 1.3, label: 'Söö võileib ära', fn: () => { const g = G(); if (o.leib) return g.say(g.P, 'kotis on ainult paber', 2); o.leib = 1; g.fx?.('gulp'); g.say(g.P, 'vorst oli eilne, mägi värske', 2.6); g.varu.elu?.soo?.(10); g.add(20, 'pidasid mäel piknikku'); } }); }
      { const x = -3.4, z = 7, y = maa(x, z); K.box(x - .06, y - .2, z - .06, x + .06, y + 1, z + .06, M(POST)); K.box(x - .22, y + 1, z - .16, x + .22, y + 1.3, z + .16, M(KATUS), false);
        K.tegu({ id: 'raamat', x, z: z + .9, y, r: 1, label: 'Kirjuta külalisraamatusse', fn: () => { const g = G(); g.say(g.P, K.pick(['"olin siin. vist"', '"liiga palju treppi"', '"Kerb on loll" ... sobib']), 2.6); if (!o.raamat) { o.raamat = 1; g.add(20, 'jätsid mäele jälje'); } } }); }
      let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 40; i++) { const a = r() * PI * 2, d = 13 + r() * 16, x = sin(a) * d, z = cos(a) * d; if (x > 9 && z < 2 || abs(x) < 6 && z > 0) continue; const y = maa(x, z), h = 2 + r() * 4; K.mesh(new T.CylinderGeometry(.08, .12, h * .3, 5), M(0x5a3c28), x, y + h * .15, z); K.mesh(new T.ConeGeometry(h * .24, h * .8, 7), M(i % 2 ? 0x2f4c30 : 0x3c5a34), x, y + h * .65, z); K.ring(x, z, .2, y - .5, y + h * .5); }
    },
    kauge(K) { torn(K, 0); }, sees: {}
  });
}
