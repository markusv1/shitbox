// Toolse ordulinnuse varemed: broken limestone walls on the real outline at the tip of the point, three square towers on the land side, the round gun tower, a wooden walk to look at the sea. Frame: the middle of the ruin, +z south (land), -z the sea, +x east.
{
  const T = THREE, PI = Math.PI, A = -.239;
  Koht({
    id: 'toolse_linnus', nimi: 'Toolse linnuse varemed', x: 97639, z: -14248, a: A, r: 40, kaugus: 600, etak: [471376, 312258], takso: [97625, -14215, A], tapp: [],
    kauge(K) { for (const [x, z, h] of [[-19, 8, 12], [1, 8.5, 13]]) K.mesh(new T.BoxGeometry(6, h, 4), K.mat(0x9a948a), x, h / 2, z); K.mesh(new T.BoxGeometry(36, 5, 2), K.mat(0x8a847a), -4, 2.5, -9.5); },
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      // limestone: flat grey stones in mortar
      const paas = K.tex(256, 256, g => { g.fillStyle = '#8d877a'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256;) { const h = 10 + r() * 12 | 0; for (let x = -r() * 30; x < 256;) { const w = 22 + r() * 40, v = r() * 46 | 0; g.fillStyle = `rgb(${128 + v},${123 + v},${110 + v})`; g.fillRect(x + 1.5, y + 1.5, w - 3, Math.min(h, 256 - y) - 3); x += w; } y += h; } for (let i = 0; i < 260; i++) { g.fillStyle = r() < .5 ? 'rgba(70,90,50,.25)' : 'rgba(255,250,230,.2)'; g.fillRect(r() * 256, r() * 256, 3 + r() * 6, 2 + r() * 4); } });
      paas.emissive?.setHex(0); paas.emissiveMap = null; paas.map.wrapS = paas.map.wrapT = T.RepeatWrapping; paas.needsUpdate = true;
      const boks = (x0, y0, z0, x1, y1, z1, m = paas) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + cx, Y = p.getY(i) + cy, Z = p.getZ(i) + cz; u.setXY(i, (Math.abs(n.getX(i)) > .5 ? Z : X) / 3, (Math.abs(n.getY(i)) > .5 ? Z : Y) / 3); } K.mesh(g, m, cx, cy, cz); };
      // a ruined wall along x or z: h = [[how far from the start, height]], holes = [[middle, width, from, to]] in metres
      const mur = (x0, z0, x1, z1, h, augud = [], t = 1.4) => {
        const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, kor = q => { let i = 1; while (i < h.length - 1 && h[i][0] < q) i++; const [a, u] = h[i - 1], [b, v] = h[i]; return u + (v - u) * Math.max(0, Math.min(1, (q - a) / (b - a || 1))); };
        const cuts = new Set([0, L]); for (let q = 1.1; q < L; q += 1.1) cuts.add(q); for (const [m, w] of augud) { cuts.add(m - w / 2); cuts.add(m + w / 2); } const l = [...cuts].sort((a, b) => a - b);
        for (let i = 1; i < l.length; i++) { const p = l[i - 1], q = l[i]; if (q - p < .05) continue; const m = (p + q) / 2, ax = x0 + ux * p, az = z0 + uz * p, bx = x0 + ux * q, bz = z0 + uz * q, X0 = Math.min(ax, bx) - Math.abs(uz) * t / 2, X1 = Math.max(ax, bx) + Math.abs(uz) * t / 2, Z0 = Math.min(az, bz) - Math.abs(ux) * t / 2, Z1 = Math.max(az, bz) + Math.abs(ux) * t / 2, y = maa((X0 + X1) / 2, (Z0 + Z1) / 2), H = Math.max(.4, kor(m) + (r() - .5) * 1.1);
          let q0 = -.8; const osa = (a, b) => { if (b - a < .15) return; boks(X0, y + a, Z0, X1, y + b, Z1); K.takista(X0, y + a, Z0, X1, y + b, Z1); };
          for (const [am, w, a, b] of augud) if (Math.abs(m - am) < w / 2) { osa(q0, Math.min(a, H)); q0 = Math.max(q0, b); } osa(q0, H); }
      };
      // the house on the sea side
      mur(-18, -9.7, 14.6, -9.7, [[0, 5], [2, 7], [6, 5], [12, 6.5], [19, 7.5], [25, 6], [33, 4.5]], [[2, 1.4, 2.2, 3.8], [8, 1.4, 2.2, 3.8], [18, 1.5, 4.4, 5.9], [26, 1.6, 4.4, 5.9], [30, 1.3, 1.6, 3]]);
      mur(-22, -5.6, -22, 10, [[0, 6], [6, 8], [11, 5], [15.6, 11]], [[5, 1.5, 2.6, 4], [10, 2.6, 0, 3.2]]);
      mur(14.6, -9.7, 14.6, 3, [[0, 4.5], [6, 3], [12.7, 4.5]], [[8, 2.6, -1, 9]]);
      mur(-19, -1.5, 14.6, -1.5, [[0, 3.5], [8, 6], [14, 4.5], [20, 3.5], [27, 2.5], [33.6, 3]], [[4, 1.8, -1, 2.6], [12, 1.2, 2.8, 4.4], [17, 2, -1, 2.7], [28, 2.2, -1, 9]], 1.1);
      mur(-9, -9, -9, -2, [[0, 4], [7, 3]], [[4, 1.6, -1, 2.5]], 1); mur(4, -9, 4, -2, [[0, 1.6], [7, 2.8]], [[2, 1.8, -1, 9]], 1);
      // the wall between the two yards, with its gate
      mur(-3.2, -.8, -3.2, 6.75, [[0, 4.5], [3, 5], [7.5, 5]], [[3.6, 2.6, -1, 3.3]], 1.1);
      // the south side: curtain walls with gun slits, three towers
      mur(-15.9, 6.75, -3.2, 6.75, [[0, 7], [6, 4.5], [12.7, 6]], [[3, .5, 1.2, 2], [6.4, .5, 1.2, 2], [9.8, .5, 1.2, 2]]);
      mur(5.1, 8, 16.2, 8, [[0, 6], [5, 4.8], [11, 5]], [[3, .5, 1.2, 2], [7, 2.8, -1, 9]]);
      mur(-22, 10, -15.8, 10, [[0, 12.5], [3, 13.2], [6.2, 11]], [[3, 1, 4.5, 6.2], [3, .9, 8.5, 9.8]]);
      mur(-15.8, 10, -15.8, 6.75, [[0, 11], [3.2, 7]], [[1.6, .8, 4.5, 6]]);
      mur(-3.2, 6.75, -3.2, 10.3, [[0, 8], [3.5, 12]]);
      mur(-3.2, 10.4, 5.1, 10.4, [[0, 12], [3, 13.5], [8.3, 12.5]], [[4.2, 1.3, 4.6, 6.6], [4.2, 1.1, 8.8, 10.4], [1.8, .4, 1.4, 2.1], [6.6, .4, 1.4, 2.1]]);
      mur(5.1, 10.4, 5.1, 8, [[0, 12.5], [2.4, 8]]);
      mur(16.2, 8, 16.2, 13.1, [[0, 5], [5, 4.5]]); mur(16.2, 13.1, 25.6, 13.1, [[0, 4.5], [5, 5.5], [9.4, 3.5]], [[4.6, 1, 1.8, 3]]); mur(25.6, 13.1, 25.6, 3, [[0, 3.5], [5, 4.5], [10, 2.5]]); mur(25.6, 3, 14.6, 3, [[0, 2.5], [11, 4.5]], [[5.5, 2.2, -1, 9]]);
      // what is left of the outer work
      mur(-5, 17.4, 15, 17.4, [[0, .7], [6, 2.4], [12, 1.2], [20, 1.8]], [[9, 3.4, -1, 9]], 1); mur(-5, 17.4, -5, 23.6, [[0, 1.6], [6.2, .6]], [], 1); mur(15, 17.4, 15, 23.6, [[0, 1.8], [6.2, .8]], [], 1); mur(-5, 23.6, 15, 23.6, [[0, .9], [10, 1.4], [20, .6]], [[9, 3.4, -1, 9]], 1);
      // the round gun tower at the north-west corner, half fallen
      { const x = -22, z = -9.7, R = 3.9; for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2, sx = x + Math.sin(a) * R, sz = z + Math.cos(a) * R, y = maa(sx, sz), H = 3.2 + Math.max(0, Math.sin(a * 1.3 + 3.4)) * 4.2 + r() * .8;
          if (a > .5 && a < 1.45) continue; const q = new T.BoxGeometry(1.14, H + .8, 1.2), u = q.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) + i * .4) / 2.6, u.getY(k) * (H + .8) / 3); K.mesh(q, paas, sx, y + H / 2 - .4, sz).rotation.y = a; K.kastR(sx, sz, a, .57, .6, y - .8, y + H, null); }
        K.tegu({ id: 'kaja', x, z, y: maa(x, z), r: 1.8, label: 'Karju torni', fn() { const g = G(), n = o.kaja = (o.kaja || 0) + 1; g.say(g.P, ['HÕÕÕÕ', 'KES SEAL ON', 'ÕLUT', 'TULGE VÄLJA'][(n - 1) % 4], 1.6); g.hiljem(1.7, () => g.say(g.P, ['kaja: hõõ', 'kaja: ei ole kedagi', 'kaja: ise too', 'kaja vaikib. kahtlane'][(n - 1) % 4], 2.4)); if (n == 1) g.add(20, 'rääkisid suurtükitorniga'); } }); }
      // fallen stones
      for (const [x, z, k] of [[-26, -2, .9], [-12, -14, 1.3], [8, -13.5, .8], [20, -4, 1.1], [10, 3, .5], [-7, 2.4, .4], [19, 17, .7], [-26, 14, 1], [29, 9, .8], [-2, -15, .7], [-13, 3.5, .45]]) { const y = maa(x, z), m = K.mesh(new T.DodecahedronGeometry(k, 0), c(0x99938a), x, y + k * .3, z); m.scale.y = .6; m.rotation.y = x; if (k > .6) K.ring(x, z, k * .8, y - 1, y + k * .7); }
      // the wooden stair and walk along the sea wall
      const Y = 3.4, PU = 0x8a6a44, y0 = maa(-7, -7.9), yd = maa(6, -7.9) + Y, pinn = x => x < 1 ? y0 + (yd - y0) * Math.max(0, (x + 7) / 8) : yd;
      K.pind(-7, -9, 1, -7, x => pinn(x)); K.pind(1, -9, 13.8, -7, yd);
      for (let x = -7; x < 1; x += .4) K.box(x, pinn(x + .2) - .1, -9, x + .36, pinn(x + .2), -7, c(PU), false);
      K.box(1, yd - .12, -9, 13.9, yd, -7, c(PU), false); for (let x = 1.6; x < 14; x += 3) K.box(x - .1, maa(x, -7.2) - .2, -7.3, x + .1, yd, -7.1, c(0x5a4028), false);
      for (let x = -6; x < 13.9; x += 1) { const y = pinn(x); K.box(x - .05, y, -7.08, x + .05, y + 1.05, -6.98, c(0x5a4028), false); K.takista(x - .5, y, -7.05, x + .5, y + 1, -6.95); K.box(x - .5, pinn(x) + .98, -7.1, x + .5, pinn(x) + 1.08, -6.96, c(PU), false); }
      K.takista(13.8, yd, -9, 13.9, yd + 1.1, -7);
      K.tegu({ id: 'meri', x: 8, z: -8.2, y: yd, r: 1.6, label: 'Vaata merd', fn() { const g = G(), n = o.meri = (o.meri || 0) + 1, [X, Z] = K.linna(8, -8.3); g.P.sc = { x: X, y: K.g.position.y + yd, z: Z, face: A + PI, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], meri: 1, pose() {}, cam: [A, .2, 3.6] }; g.say(g.P, ['nii palju vett', 'piraate pole. kahju', 'seal on Soome, vist', 'ma võiks siia jääda'][(n - 1) % 4], 3); g.varu.elu?.lahe?.(15); if (n == 1) g.add(60, 'vaatasid Toolses merd'); } });
      K.tegu({ id: 'aitab', sc: 1, x: 8, z: -8, y: yd, r: 9, on: () => !!G().P.sc?.meri, label: 'Aitab merest', fn() { const g = G(), q = g.P.sc.out; g.P.sc = null; g.P.p.set(q[0], q[1], q[2]); } });
      // the signs, the bench, the treasure hunter
      { const x = -8, z = 28, y = maa(x, z); for (const u of [-.8, .8]) K.box(x + u - .05, y - .3, z - .05, x + u + .05, y + 1.6, z + .05, c(0x5a4028), true); const q = K.silt('TOOLSE\nORDULINNUS 1471', 1.8, .8, { bg: '#e8e0c8', fg: '#3a2a18' }); q.position.set(x, y + 1.3, z + .07);
        K.tegu({ id: 'tahvel', x, z: z + 1.1, y, r: 1.3, label: 'Loe tahvlit', fn() { G().say(G().P, K.pick(['ehitati piraatide vastu', 'piraadid tulid ikka', 'kive ei tohi koju viia', 'katust lubati varsti']), 2.8); } }); }
      { const x = 9, z = 3.5, y = maa(x, z); K.box(x - 1, y + .4, z - .25, x + 1, y + .48, z + .25, c(PU), false); for (const u of [-.85, .85]) K.box(x + u - .08, y - .2, z - .2, x + u + .08, y + .4, z + .2, c(0x6a665e), false); K.takista(x - 1, y - .5, z - .25, x + 1, y + .45, z + .25); K.iste(x, z, PI, { h: .48, y }); }
      { const x = -10, z = 2.5, y = maa(x, z);
        const m = K.inimene({ x, z, y, a: .5, pose: 'seisab', nimi: 'aardekütt Ott', look: { age: 49, hair: 0x8a6a3a, beard: true, top: 0x5a6a3a }, jutt: ['otsin ordu kulda', 'leidsin juba 40 pudelikorki', 'detektor piiksub mu enda saapa peale', 'kaevasin eile, leidsin eilse augu'] });
        K.mesh(new T.CylinderGeometry(.03, .03, 1.1, 6), c(0x3a3d42), x + .45, y + .55, z + .35).rotation.x = -.5; K.mesh(new T.TorusGeometry(.22, .035, 5, 12), c(0x22262c), x + .45, y + .08, z + .65).rotation.x = PI / 2;
        K.tegu({ id: 'aare', x: 19, z: 8, y: maa(19, 8), r: 1.6, label: 'Kaeva aaret', fn() { const g = G(), n = o.aare = (o.aare || 0) + 1; g.fx('clank'); g.say(g.P, ['kivi', 'veel kivi', 'vana kahvel', 'MÜNT. 20 senti', 'siin on ainult ajalugu'][Math.min(n - 1, 4)], 2.4); if (n == 4) g.add(40, 'leidsid ordu 20 senti'); if (n == 2) g.say(m, 'see on minu auk', 2.4); } });
        for (let i = 0; i < 7; i++) K.mesh(new T.DodecahedronGeometry(.18, 0), c(0x6a5a46), 19.6 + Math.sin(i) * .4, maa(19.6, 8) + .08, 8 + Math.cos(i * 2) * .4); }
      // a campfire of somebody else's, and a flag on the tallest tower
      { const x = -11, z = -4.5, y = maa(x, z); for (let i = 0; i < 9; i++) K.mesh(new T.DodecahedronGeometry(.16, 0), c(0x55524c), x + Math.sin(i * .7) * .55, y + .08, z + Math.cos(i * .7) * .55); for (const a of [.3, 1.4, 2.5]) K.mesh(new T.CylinderGeometry(.06, .07, .8, 6), c(0x2a2018), x, y + .14, z).rotation.set(PI / 2, a, 0, 'YXZ');
        K.tegu({ id: 'loke', x: x + 1.2, z, y, r: 1.2, label: 'Grilli vorsti', fn() { const g = G(), n = o.vorst = (o.vorst || 0) + 1; if (n > 3) return g.say(g.P, 'vorstid otsas', 2); g.fx('gulp'); g.say(g.P, K.pick(['väljast süsi, seest külm', 'ordurüütli eine', 'liiv krudiseb hamba all']), 2.4); } }); }
    }
  });
}
