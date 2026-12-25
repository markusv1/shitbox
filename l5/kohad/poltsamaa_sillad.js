// Põltsamaa sillad ja Roosisaar: railings on the bridges over the winding river, the white gazebo and rose beds on the island, ducks and the fish ladder. Frame: the middle of the island, +z south.
{
  const T = THREE, PI = Math.PI;
  const VA = 0xeeeae0, KI = 0x8d877c, PU = 0x7a5432, TU = 0x45301e, MU = 0x34393e, LE = 0x3f6a32, ROOS = [0xc4243a, 0xe86a8a, 0xf2ece0, 0xd8486a, 0xe8b030];
  const SILLAD = [[[72578, 84752], [72562.5, 84769.5], -5.2, 5.2], [[72611, 84715], [72620, 84706], -7.6, 6.2], [[72569.5, 84720.5], [72578, 84727], -3.8, 3.8], [[72692.5, 84776.3], [72718, 84780], -5, 5]];
  let PILT;
  const silt = K => PILT ||= K.tex(512, 128, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; F('#2e4a32', 0, 0, 512, 128); F('#f0e6c8', 6, 6, 500, 116); F('#2e4a32', 12, 12, 488, 104); g.fillStyle = '#f6ecc8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 46px Georgia,serif'; g.fillText('ROOSISAAR', 256, 46); g.font = '26px Georgia,serif'; g.fillText('Põltsamaa · sildade linn', 256, 90); });
  Koht({
    id: 'poltsamaa_sillad', nimi: 'Põltsamaa sillad ja Roosisaar', x: 72648, z: 84742, a: 0, r: 100, kaugus: 350, takso: [72615.0, 84742.0, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, L = (X, Z) => [X - 72648, Z - 84742];
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, vesi = (x, z, d) => { const v = W?.vesi?.(...K.linna(x, z)); return v == null ? d : v - K.g.position.y; };
      const vaba = (x, z) => { const m = W?.mask?.(...K.linna(x, z)); return m === undefined || m < 20 && m != 2; };
      const M = c => K.mat(c), pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const V = (x, y, z) => { const [X, Z] = K.linna(x, z); return G().V(X, K.g.position.y + y, Z); };
      for (const [p, q, ...off] of SILLAD) {
        let [ax, az] = L(...p), [bx, bz] = L(...q), l = Math.hypot(bx - ax, bz - az), h = -1e9; const ux = (bx - ax) / l, uz = (bz - az) / l, a = Math.atan2(ux, uz), lai = Math.max(...off.map(Math.abs)), mx = (ax + bx) / 2, mz = (az + bz) / 2, yd = (x, z) => Math.max(maa(x, z), h);
        const veed = [-1, 1].flatMap(e => [3, 6, 10].map(d => vesi(mx - uz * e * (lai + d), mz + ux * e * (lai + d), null))).filter(v => v !== null), w = veed.length ? Math.min(...veed) : null;
        if (w !== null && maa(mx, mz) < w + .2) { h = w + .4; const ots = e => { let t = l / 2; while (t < 40 && maa(mx + ux * e * t, mz + uz * e * t) < h) t++; return t; }, t0 = ots(-1), t1 = ots(1); ax = mx - ux * t0; az = mz - uz * t0; bx = mx + ux * t1; bz = mz + uz * t1; l = t0 + t1;
          K.pind(Math.min(ax, bx) - lai, Math.min(az, bz) - lai, Math.max(ax, bx) + lai, Math.max(az, bz) + lai, (x, z) => { const u = (x - ax) * ux + (z - az) * uz, v = (z - az) * ux - (x - ax) * uz; return u >= 0 && u <= l && Math.abs(v) <= lai ? yd(x, z) : -1e9; });
          for (let i = 0, m = Math.ceil(l / 1.5); i < m; i++) { const u = (i + .5) * l / m, x = ax + ux * u, z = az + uz * u, y0 = yd(ax + ux * i * l / m, az + uz * i * l / m), y1 = yd(ax + ux * (i + 1) * l / m, az + uz * (i + 1) * l / m); pane(new T.BoxGeometry(lai * 2, .3, l / m + .05), 0x55565a, x, (y0 + y1) / 2 - .13, z, -Math.atan2(y1 - y0, l / m), a); } }
        const n = Math.ceil(l / 1.5), s = l / n;
        for (const d of off) {
          const P = i => { const x = ax + ux * s * i - uz * d, z = az + uz * s * i + ux * d; return [x, yd(x, z), z]; };
          for (let i = 0; i <= n; i++) { const [x, y, z] = P(i); pane(new T.BoxGeometry(.14, 1.15, .14), MU, x, y + .55, z, 0, a); if (i == 0 || i == n) { pane(new T.BoxGeometry(.5, 1.3, .5), KI, x, y + .6, z, 0, a); pane(new T.SphereGeometry(.16, 8, 6), VA, x, y + 1.38, z); } }
          for (let i = 0; i < n; i++) { const [x0, y0, z0] = P(i), [x1, y1, z1] = P(i + 1), x = (x0 + x1) / 2, y = (y0 + y1) / 2, z = (z0 + z1) / 2, t = -Math.atan2(y1 - y0, s); pane(new T.BoxGeometry(.1, .1, s), VA, x, y + 1.08, z, t, a); pane(new T.BoxGeometry(.05, .05, s), MU, x, y + .6, z, t, a); K.kastR(x, z, a, .08, s / 2, y - 1, y + 1.15, null); pane(new T.BoxGeometry(.3, .5, s), KI, x, y - .22, z, t, a); }
        }
      }
      const GX = 1, GZ = -4, g0 = maa(GX, GZ);
      pane(new T.CylinderGeometry(3, 3.2, .5, 8), KI, GX, g0 - .07, GZ, 0, PI / 8);
      K.pind(GX - 2.6, GZ - 2.6, GX + 2.6, GZ + 2.6, (x, z) => Math.hypot(x - GX, z - GZ) < 2.9 ? g0 + .18 : -1e9);
      for (let i = 0; i < 8; i++) {
        const a = (i + .5) / 8 * PI * 2, x = GX + Math.sin(a) * 2.6, z = GZ + Math.cos(a) * 2.6; pane(new T.CylinderGeometry(.09, .11, 2.8, 8), VA, x, g0 + 1.55, z); K.ring(x, z, .13, g0 - 1, g0 + 3);
        const b = i / 4 * PI, rx = GX + Math.sin(b) * 2.42, rz = GZ + Math.cos(b) * 2.42; if (i % 2) { pane(new T.BoxGeometry(1.8, .08, .08), VA, rx, g0 + 1.05, rz, 0, b); for (let k = -3; k <= 3; k++) pane(new T.BoxGeometry(.05, .85, .05), VA, rx + Math.cos(b) * k * .26, g0 + .62, rz - Math.sin(b) * k * .26); K.kastR(rx, rz, b, .9, .06, g0, g0 + 1.1, null); }
      }
      pane(new T.CylinderGeometry(2.95, 2.95, .22, 8), VA, GX, g0 + 3.02, GZ, 0, PI / 8); pane(new T.ConeGeometry(3.25, 1.6, 8), 0x8a3a34, GX, g0 + 3.9, GZ, 0, PI / 8); pane(new T.SphereGeometry(.22, 8, 6), 0xd2a83c, GX, g0 + 4.85, GZ);
      let k = 0;
      const poosas = (x, z) => { if (!vaba(x, z)) return; const y = maa(x, z), v = ROOS[k % 5]; pane(new T.SphereGeometry(.34, 6, 4).scale(1, .9, 1), LE, x, y + .24, z); for (let j = 0; j < 5; j++) { const a = j * 1.26 + k; pane(new T.OctahedronGeometry(.11), v, x + Math.sin(a) * (j ? .24 : 0), y + (j ? .42 : .58), z + Math.cos(a) * (j ? .24 : 0), a, a); } k++; };
      for (const [r, n] of [[4.6, 20], [6, 26]]) for (let i = 0; i < n; i++) { const a = i / n * PI * 2; if (Math.abs(Math.sin(a * 2)) > .35) poosas(GX + Math.sin(a) * r, GZ + Math.cos(a) * r); }
      for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) poosas(-4 + i * 1.3, 39 + j * 2.6);
      for (let i = 0; i < 9; i++) poosas(-30 + i * 1.2, -8 + (i % 2) * .5);
      for (const [x, z, a] of [[9, -5, -PI / 2], [-7, -5, PI / 2], [1, 37, 0], [9, 37, 0]]) if (vaba(x, z)) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); }
      for (const [x, z] of [[-8, 1], [10, 1], [-7, -10], [10, -10], [-6, 37], [15, 37]]) if (vaba(x, z)) { const y = maa(x, z); pane(new T.CylinderGeometry(.06, .09, 3, 6), MU, x, y + 1.5, z); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0x806830 }), x, y + 3.15, z); K.ring(x, z, .12, y - 1, y + 3); }
      { const x = -12, z = -3, y = maa(x, z); for (const q of [-1.3, 1.3]) pane(new T.BoxGeometry(.12, 2, .12), TU, x + q, y + 1, z); const m = K.mesh(new T.PlaneGeometry(2.8, .7), silt(K), x, y + 1.65, z + .08); m.castShadow = false; pane(new T.BoxGeometry(2.85, .75, .1), TU, x, y + 1.65, z); K.kastR(x, z, 0, 1.45, .1, y, y + 2, null);
        K.tegu({ id: 'silt', x, z: z + 1.4, y, r: 1.3, label: 'Loe tahvlit', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['jõgi teeb siin lookeid', 'sildu on terve hunnik', 'roose kaks tuhat. ma ei loe üle', 'saar. igast küljest märg'][(n - 1) % 4], 2.8); if (n == 1) g.add(30, 'lugesid Roosisaare tahvlit'); } }); }
      const aednik = K.inimene({ x: 8, z: -9, y: maa(8, -9), a: -.7, nimi: 'aednik Hilja', pose: 'tootab', jutt: ['roos torkab, mina torkan vastu', 'kaks tuhat põõsast, üks selg', 'ära astu peenrasse. NÄGIN', 'sõnnik on saladus'], look: { top: 0x4a6a3a, hair: 0xd0d0d0, age: 63, female: 1 } });
      K.tegu({ id: 'nuusuta', x: GX - 4.6, z: GZ + 4.6, y: maa(GX - 4.6, GZ + 4.6), r: 1.6, label: 'Nuusuta roose', fn: () => { const g = G(), n = o.nuus = (o.nuus || 0) + 1; g.say(g.P, ['lõhnab nagu vanaema kreem', 'mesilane oli ees', 'aevastasin kroonlehed laiali', 'see roos lõhnab õlle järgi. v on see minu hingeõhk'][(n - 1) % 4], 2.6); if (n == 1) g.add(30, 'nuusutasid Põltsamaa roose'); } });
      K.tegu({ id: 'nopi', x: 8, z: -7.6, y: maa(8, -7.6), r: 1.3, label: 'Näppa roos', fn: () => { const g = G(); g.say(g.P, 'keegi ei näinud', 1.6); g.hiljem?.(1.4, () => g.say(aednik, K.pick(['MINA NÄGIN', 'pane tagasi. juurtega', 'see roos on nimeline']), 2.4)); if (!o.nopi) { o.nopi = 1; g.add(15, 'jäid roosivargusega vahele'); } } });
      K.tegu({ id: 'tants', x: GX, z: GZ, y: g0 + .18, r: 1.6, label: 'Tantsi lehtlas', fn: () => { const g = G(), n = o.tants = (o.tants || 0) + 1; g.cheer?.(g.P); g.fx?.('choir'); g.say(g.P, ['üksi valss. ilus', 'lehtla keerleb', 'keegi plaksutas. part'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'tantsisid lehtlas'); } });
      for (const s of [-1, 1]) { const x = GX + s * 1.55, z = GZ; pane(new T.BoxGeometry(.5, .08, 1.5), PU, x + s * .1, g0 + .62, z); for (const q of [-.6, .6]) pane(new T.BoxGeometry(.4, .42, .08), TU, x + s * .1, g0 + .38, z + q); K.iste(x, z, -s * PI / 2, { h: .48, y: g0 + .18 }); }
      const vx = 48, vz = 5, vy = vesi(vx, vz, maa(vx, vz) + 1.45), pardid = [0, 1, 2, 3].map(i => { const q = K.lahti(new T.Group()), osa = (geo, c, x, y, z) => { const m = new T.Mesh(geo, M(c)); m.position.set(x, y, z); q.add(m); }; osa(new T.SphereGeometry(.22, 8, 6).scale(.8, .7, 1.3), i == 3 ? 0xf0ece0 : 0x7a6248, 0, .08, 0); osa(new T.SphereGeometry(.11, 8, 6), i % 2 ? 0x2a5a40 : 0x6a5038, 0, .3, .22); osa(new T.BoxGeometry(.09, .04, .13), 0xe0a020, 0, .28, .36); K.g.add(q); return q; });
      let kiire = 0, t0 = 0;
      K.tick(dt => { t0 += dt * (kiire > 0 ? 2.5 : .35); kiire -= dt; const r = kiire > 0 ? .9 : 2.2; pardid.forEach((q, i) => { const a = t0 + i * 1.6; q.position.set(vx + Math.sin(a) * r * (1 + i * .12), vy, vz + Math.cos(a) * r * 1.4); q.rotation.y = a + PI / 2; }); });
      { const x = 40, z = 5; K.tegu({ id: 'pardid', x, z, y: maa(x, z), r: 2.6, label: 'Sööda parte', fn: () => { const g = G(), n = o.part = (o.part || 0) + 1; kiire = 5; g.fx?.('splash'); g.puff?.(V(vx - 1, vy + .3, vz), 5, 0xd8c890); g.say(g.P, ['prääks prääks. tänu eest', 'valge part võttis kõik', 'sai on otsas. nad ei usu', 'üks vaatab mu saapaid'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'söötsid Põltsamaa parte'); } }); }
      for (let i = 0; i < 6; i++) { const x = -34 + i * 2.1, z = 19 + i * 3.1, y = vesi(x, z, maa(x, z) + 1.45); for (let j = -2; j <= 2; j++) pane(new T.DodecahedronGeometry(.34 + (i + j & 1) * .1), KI, x + j * .65, y - .1, z - j * .45, i, j); pane(new T.BoxGeometry(1.6, .06, .2), 0xe8f4f8, x, y + .05, z + .6, 0, -.6); }
      const kala = K.lahti(new T.Mesh(new T.SphereGeometry(.16, 8, 6).scale(.5, .8, 2), M(0xaab8c0))); K.g.add(kala); kala.visible = false; let hype = 0; const ky = vesi(-30, 25, maa(-30, 25) + 1.45);
      K.tick(dt => { if (hype <= 0) return; hype -= dt; const p = 1 - hype / 1.4; kala.visible = hype > 0; kala.position.set(-31 + p * 2, ky + Math.sin(p * PI) * 1.3, 23 + p * 3); kala.rotation.x = -.9 + p * 1.8; kala.rotation.y = .6; });
      K.tegu({ id: 'kalatrepp', x: -25, z: 14, y: maa(-25, 14), r: 2.6, label: 'Vaata kalatreppi', fn: () => { const g = G(), n = o.kala = (o.kala || 0) + 1; hype = 1.4; g.fx?.('splash'); g.say(g.P, ['kala! trepist! ilma käsipuuta', 'see läks tagurpidi', 'kalal on tihedam graafik kui mul', 'viies aste. tubli'][(n - 1) % 4], 2.6); if (n == 3) g.add(60, 'vaatasid kalad trepist üles'); } });
      { const [x, z] = L(72566.6, 84756.5), y = maa(x, z); const vanamees = K.inimene({ x, z, y, a: -2.3, nimi: 'onu Kalju', pose: 'seisab', jutt: ['silla pealt on kõik näha', 'sõjas lasti õhku, tehti uus', 'kala näeb mind. ei võta', 'loen autosid. täna kaks'], look: { top: 0x4a5058, hair: 0xbababa, age: 74 } });
        K.tegu({ id: 'mynt', x: x + 1.1, z: z - 1, y, r: 1.6, label: 'Viska sillalt münt', fn: () => { const g = G(), n = o.mynt = (o.mynt || 0) + 1; if (!g.maksa(1)) return g.say(vanamees, 'tasku tühi mis', 2); g.fx?.('splash'); g.say(g.P, ['soovisin kuiva õlut', 'plõnks. soov läks teele', 'soovisin uut summutit'][(n - 1) % 3], 2.6); if (n == 1) g.add(20, 'viskasid sillalt mündi'); } }); }
      { const [x, z] = L(72614, 84712), y = maa(x, z); K.tegu({ id: 'sillad', x, z, y, r: 2.4, label: 'Trambi sillal', fn: () => { const g = G(), n = o.tramp = (o.tramp || 0) + 1; g.fx?.('clank'); g.say(g.P, ['sild peab', 'peab veel', 'vastu kajab: ÄRA TRAMBI'][(n - 1) % 3], 2.4); if (n == 3) g.add(30, 'proovisid silla ära'); } }); }
    }, tapp: []
  });
}
