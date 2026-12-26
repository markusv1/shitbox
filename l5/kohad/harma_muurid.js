// Härma müürid: the high red Devonian sandstone wall on the right bank of the Piusa. Frame: the foot of the wall, +z towards the river and the viewer on the other bank.
{
  const T = THREE, PI = Math.PI, X0 = 157944, Z0 = 177120, A = -.735;
  Koht({
    id: 'harma_muurid', nimi: 'Härma müürid', x: X0, z: Z0, a: A, r: 45, kaugus: 450, takso: [157896, 177185, 2.5],
    valis(K) {
      const G = () => K.G, o = K.o, c = Math.cos(A), s = Math.sin(A), M = v => K.mat(v);
      const maa = (x, z) => World.ground(X0 + x * c + z * s, Z0 - x * s + z * c) - World.ground(X0, Z0);
      const liiv = K.tex(512, 512, g => {
        let q = 3; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
        const V = ['#9c4a32', '#b0603e', '#c07c52', '#90402c', '#c89466', '#a65236', '#d2b088', '#883828'];
        for (let y = 0; y < 512;) { const h = 14 + r() * 46; g.fillStyle = V[r() * V.length | 0]; g.fillRect(0, y, 512, h + 2); y += h; }
        for (let i = 0; i < 420; i++) { const x = r() * 512, y = r() * 512, l = 20 + r() * 60; g.strokeStyle = r() < .5 ? 'rgba(90,30,16,.35)' : 'rgba(255,222,170,.3)'; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - .5) * 22); g.stroke(); }
        for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(70,22,12,.45)'; g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 12, 2 + r() * 6, 0, 0, 7); g.fill(); }
      });
      liiv.map.wrapS = liiv.map.wrapT = T.RepeatWrapping; liiv.side = 2;
      const P = [], U = [], N = 46, x0 = -34, x1 = 34, R = i => (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1;
      const veerg = i => {
        const x = x0 + (x1 - x0) * i / N, e = Math.min(1, Math.min(x - x0, x1 - x) / 11), f = maa(x, 4) - .8, t = Math.max(maa(x, -3) + 1, f + (15 + 2.5 * Math.sin(x * .17) + R(i) * 1.6) * e + 1);
        const out = [[x, f, 4]];
        for (let k = 1; k <= 7; k++) { const q = k / 7; out.push([x + (R(i * 9 + k) - .5) * .8, f + (t - f) * q, 4 - 6.5 * q * q - 1.2 * q + (R(i * 7 + k * 3) - .5) * 1.7 * e + 1.3 * Math.sin(x * .33) * e]); }
        out.push([x, t + .3, -5], [x, Math.max(maa(x, -10) + .6, t - 4), -10], [x, maa(x, -19) - .8, -19]);
        return out;
      };
      const C = []; for (let i = 0; i <= N; i++) C.push(veerg(i));
      const kolm = (a, b, d) => { for (const v of [a, b, d]) { P.push(...v); U.push(v[0] / 22, (v[1] - v[2] * .25) / 17); } };
      const L = C[0].length, G1 = 7 + 1;
      for (let i = 0; i < N; i++) for (let k = 0; k < G1 - 1; k++) { kolm(C[i][k], C[i + 1][k], C[i + 1][k + 1]); kolm(C[i][k], C[i + 1][k + 1], C[i][k + 1]); }
      const mk = (p, m, uv) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.mesh(g, m); };
      mk(P, liiv, U);
      { const q = [], m = new T.MeshLambertMaterial({ color: 0x46602c, side: 2 }); for (let i = 0; i < N; i++) for (let k = G1 - 1; k < L - 1; k++) q.push(...C[i][k], ...C[i + 1][k], ...C[i + 1][k + 1], ...C[i][k], ...C[i + 1][k + 1], ...C[i][k + 1]); mk(q, m); }
      for (let i = 0; i < N; i += 2) { const a = C[i], b = C[Math.min(N, i + 2)], x = (a[0][0] + b[0][0]) / 2; K.takista(a[0][0], maa(x, 2) - 3, Math.abs(x) < 28 ? -9 : -6, b[0][0], Math.max(maa(x, 2) + 6, a[8][1]), (a[1][2] + b[1][2]) / 2 + .2); }
      const mand = (x, y, z, h) => { K.mesh(K.cyl(.12, .22, h * .5, 6), M(0x7a4a30), x, y + h * .25, z); for (let k = 0; k < 3; k++) K.mesh(new T.ConeGeometry(h * (.24 - k * .05), h * .34, 7), M(k % 2 ? 0x2f5230 : 0x375c34), x, y + h * (.52 + k * .19), z); };
      for (let i = 3; i < N - 2; i += 2) { const v = C[i][8]; mand(v[0] + R(i) - .5, v[1] - .6, v[2] - R(i + 5) * 3, 3.5 + R(i * 3) * 4); }
      for (let i = 0; i < 22; i++) { const v = C[6 + (R(i + 40) * 34 | 0)][3 + (i % 3)]; const m = K.mesh(new T.CircleGeometry(.12 + R(i) * .18, 6), M(0x3a1a10), v[0], v[1], v[2] + .18); m.scale.y = .7; }
      for (let i = 0; i < 16; i++) { const x = -28 + i * 3.7 + R(i) * 2, z = 4.3 + R(i + 9) * 1.2, r = .3 + R(i + 3) * .7; const m = K.mesh(new T.DodecahedronGeometry(r, 0), M(i % 3 ? 0xb4653c : 0x8a8478), x, maa(x, z) + r * .3, z); m.rotation.set(i, i * 2, 0); }
      const Y = (x, z) => maa(x, z), bz = 14;
      { const y = Y(-4, bz); K.box(-4.06, y - .4, bz - .06, -3.94, y + 1.7, bz + .06, M(0x54361f)); const t = K.silt('HÄRMA MÜÜRID\nliivakivi, vanem kui su naljad', 2, .9, { bg: '#2f5a3a' }); t.position.set(-4, y + 1.85, bz + .08); }
      K.tegu({ id: 'silt', x: -4, z: bz + 1.2, y: Y(-4, bz), r: 1.3, label: 'Loe silti', fn: () => G().say(G().P, K.pick(['400 miljonit aastat vana', 'eesti kõrgeim devoni sein', 'ronida ei tohi. variseb']), 2.8) });
      const onu = K.inimene({ x: 3.2, z: bz + .6, y: Y(3.2, bz + .6), a: PI + .3, nimi: 'kalamees Arvo', pose: 'seisab', jutt: ['kala näeb su varju', 'jõgi on külm ka juulis', 'müür on punane, nina ka', 'pääsukesed elavad aukudes', 'siin ei levi. hea ju'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 64 } });
      K.tegu({ id: 'karju', x: 0, z: bz - 1.5, y: Y(0, bz - 1.5), r: 1.4, label: 'Karju üle jõe', fn: () => { const g = G(), n = o.karju = (o.karju || 0) + 1, t = ['HEEEI', 'KUS MU ÕLU ON', 'BOGEEE'][(n - 1) % 3]; g.say(g.P, t, 1.6); g.hiljem?.(1.7, () => g.toast(['...heei', '...õlu on...', '...geee'][(n - 1) % 3])); g.hiljem?.(3.6, () => g.say(onu, K.pick(['nüüd läksid kalad', 'kaja on viisakam kui sina']), 2.4)); if (n == 1) g.add(50, 'kuulasid Härma kaja'); } });
      const kivi = K.mesh(new T.DodecahedronGeometry(.09, 0), M(0x6a6660), 0, -30, 0); K.lahti(kivi); let lend = -1, mitu = 0;
      K.tick(dt => { if (lend < 0) return; lend += dt * 1.1; const z = bz - 2 - lend * 6; kivi.position.set(-1.5, Math.max(maa(-1.5, z) + .15, Y(-1.5, bz - 2) + 1.2 - lend * 2.5 + Math.abs(Math.sin(lend * PI * 3)) * .7), z); if (lend > 1.5) { lend = -1; kivi.position.y = -30; G()?.say(G().P, mitu > 2 ? mitu + ' hüpet' : 'plärts', 2); } });
      K.tegu({ id: 'kivi', x: -1.5, z: bz - 1.8, y: Y(-1.5, bz - 1.8), r: 1.2, label: 'Viska lutsu', on: () => lend < 0, fn: () => { const g = G(); lend = 0; mitu = 1 + (Math.random() * 5 | 0); if (!o.kivi) { o.kivi = 1; g.add(30, 'viskasid Piusasse lutsu'); } } });
      { const x = 6, y = Y(x, bz + 2); K.asi('pink', x, bz + 2, PI, { y }); K.iste(x, bz + 2, PI, { h: .45, y }); }
      K.tegu({ id: 'vaata', x: 1, z: bz + 1, y: Y(1, bz + 1), r: 1.3, label: 'Imetle müüri', fn: () => { const g = G(), n = o.vaata = (o.vaata || 0) + 1; g.say(g.P, ['kurat, päris kõrge', 'keegi on värvinud v', 'see triip on minuvanune', 'koju sellist seina ei mahu'][(n - 1) % 4], 2.6); if (n == 1) g.add(100, 'vaatasid Härma müüri'); } });
    }, tapp: []
  });
}
