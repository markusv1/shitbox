// Tartu Peetri kirik in Ülejõe: red brick neo-gothic hall with buttresses and pointed windows, a many-sided east end and the tall slender spire with four little ones; inside white walls, brick arches, altar painting, organ and pews. Frame: middle of the church, +z the tower front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TE = 0xb4563c, KAT = 0x4c5359, KII = 0x55635f, VA = 0xe6dccb, KL = 0x2b3540, TU = 0x3f2415, KU = 0xc9a03a, SE = 0xece6d8;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return {
      kolm, nel, kast,
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let TEL, MAAL;
  const pildid = K => {
    if (TEL) return;
    TEL = K.tex(256, 256, g => { g.fillStyle = '#d8c8b8'; g.fillRect(0, 0, 256, 256); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let j = 0; j < 24; j++) for (let i = -1; i < 9; i++) { const v = r() * 34 - 17; g.fillStyle = `rgb(${190 + v | 0},${92 + v | 0},${66 + v | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 10.67 + 1, 30, 9); } });
    TEL.map.wrapS = TEL.map.wrapT = T.RepeatWrapping;
    MAAL = K.tex(128, 192, g => { const q = g.createLinearGradient(0, 0, 0, 192); q.addColorStop(0, '#e8c47a'); q.addColorStop(.55, '#7a8aa8'); q.addColorStop(1, '#4a5a3a'); g.fillStyle = q; g.fillRect(0, 0, 128, 192); g.fillStyle = '#f4efe2'; g.beginPath(); g.moveTo(50, 70); g.lineTo(78, 70); g.lineTo(90, 170); g.lineTo(38, 170); g.fill(); g.fillRect(16, 82, 40, 9); g.fillRect(72, 82, 40, 9); g.fillStyle = '#7a3028'; g.beginPath(); g.moveTo(66, 70); g.lineTo(82, 80); g.lineTo(88, 160); g.lineTo(70, 165); g.fill(); g.fillStyle = '#e2b490'; g.beginPath(); g.arc(64, 52, 13, 0, 7); g.fill(); g.fillStyle = '#5a3a20'; g.fillRect(50, 40, 28, 9); g.fillRect(50, 45, 6, 22); g.fillRect(72, 45, 6, 22); g.strokeStyle = '#ffe9a0'; g.lineWidth = 2; g.beginPath(); g.arc(64, 52, 21, 0, 7); g.stroke(); });
    MAAL.emissive = new T.Color(0xffffff); MAAL.emissiveMap = MAAL.map; MAAL.emissiveIntensity = .12;
  };
  const kaar = (P, m, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w * .8], [w * .3, h - w * .3], [0, h], [-w * .3, h - w * .3], [-w / 2, h - w * .8]], p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c];
    for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .4]), p(l[i]), p(l[(i + 1) % l.length]));
  };
  const aken = (P, x, y, z, a, w, h) => { kaar(P, VA, x, y - .2, z, a, w + .45, h + .5, .04); kaar(P, KL, x, y, z, a, w, h, .08); const c = Math.cos(a), s = Math.sin(a); P.nel(VA, ...[[-.05, 0], [.05, 0], [.05, h - w * .6], [-.05, h - w * .6]].map(([i, j]) => [x + i * c + .1 * s, y + j, z - i * s + .1 * c])); };
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 3; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 3], [w, y0 / 3], [w, y1 / 3], [0, y1 / 3]]); };
  const plokk = (P, m, x0, y0, z0, x1, y1, z1) => { sein(P, m, x0, z1, x1, z1, y0, y1); sein(P, m, x1, z0, x0, z0, y0, y1); sein(P, m, x1, z1, x1, z0, y0, y1); sein(P, m, x0, z0, x0, z1, y0, y1); P.nel(VA, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const tugi = (P, m, x, z, a, h) => { const c = Math.cos(a), s = Math.sin(a), ex = Math.abs(c) * .45 + Math.abs(s) * .5, ez = Math.abs(s) * .45 + Math.abs(c) * .5; plokk(P, m, x + s * .4 - ex, -1, z + c * .4 - ez, x + s * .4 + ex, h, z + c * .4 + ez); P.toru(TE, x + s * .4, h, z + c * .4, .6, 0, 1.3, 4, PI / 4); };
  const APS = [[9.5, -16.8], [9, -19.8], [5, -22.3], [-4, -22.3], [-8, -19.8], [-8.5, -16.8]];
  const kere = (P, lahe) => {
    const m = lahe ? TEL : TE, X = 13.6, Z0 = -16.8, Z1 = 13;
    for (const s of [-1, 1]) {
      sein(P, m, s * X, s > 0 ? Z1 : Z0, s * X, s > 0 ? Z0 : Z1, -1, 10.5);
      const a = [s * 14.2, 10.3, Z1], b = [s * 14.2, 10.3, Z0], c = [0, 21, Z0], d = [0, 21, Z1];
      s > 0 ? P.nel(KAT, a, b, c, d) : P.nel(KAT, b, a, d, c);
      if (lahe) for (let i = 0; i < 5; i++) { const z = -13.4 + i * 5.9; aken(P, s * X, 2.6, z, s * H2, 2, 6.6); }
      if (lahe) for (let i = 0; i < 6; i++) tugi(P, m, s * X, -16.4 + i * 5.85, s * H2, 8.4);
    }
    for (const [z, k] of [[Z1, 1], [Z0, -1]]) { sein(P, m, -X * k, z, X * k, z, -1, 10.5); P.kolm(m, [-X * k, 10.5, z], [X * k, 10.5, z], [0, 21, z], [[0, 3.5], [9, 3.5], [4.5, 7]]); }
    for (let i = 0; i < 5; i++) {
      const [ax, az] = APS[i], [bx, bz] = APS[i + 1];
      sein(P, m, ax, az, bx, bz, -1, 11); P.kolm(KAT, [ax * 1.05, 10.8, az - .2], [bx * 1.05, 10.8, bz - .2], [.5, 18, -17]);
      if (lahe) { const a = Math.atan2(az - bz, bx - ax); aken(P, (ax + bx) / 2, 3, (az + bz) / 2, a, 1.5, 6.2); }
    }
    for (const s of [-1, 1]) {
      const x = 1 + s * 7.4; plokk(P, m, x - 2.3, -1, 12, x + 2.3, 16, 18.4); P.toru(KII, x, 16, 15.2, 3.1, 0, 7, 4, PI / 4);
      if (lahe) { aken(P, x, 2.2, 18.4, 0, 1.4, 4.6); aken(P, x, 9, 18.4, 0, 1.4, 4.6); aken(P, x + s * 2.3, 5, 15.2, s * H2, 1.3, 5); tugi(P, m, x + s * 2, 18.4, 0, 9); }
    }
    plokk(P, m, -4, -1, 11.5, 6, 31, 21);
    for (const [a, x, z] of [[0, 1, 21], [H2, 6, 16.25], [-H2, -4, 16.25], [PI, 1, 11.5]]) {
      const c = Math.cos(a), s = Math.sin(a), p = (i, y, d = 0) => [x + i * c + d * s, y, z - i * s + d * c];
      P.kolm(m, p(-4.4, 31), p(4.4, 31), p(0, 37), [[0, 0], [3, 0], [1.5, 2]]);
      if (!lahe) continue;
      for (const k of [-1, 1]) aken(P, ...p(k * 1.5, 23), a, 1.4, 6);
      kaar(P, VA, ...p(0, 31.8), a, 1.8, 1.9, .06); kaar(P, KL, ...p(0, 32), a, 1.3, 1.4, .09);
      for (const i of [-4.4, 4.4]) P.nel(VA, p(i, 30.8, .1), p(0, 36.8, .1), p(0, 37.4, .1), p(i, 31.4, .1));
    }
    for (const [x, z] of [[-3.4, 12.1], [5.4, 12.1], [-3.4, 20.4], [5.4, 20.4]]) { plokk(P, m, x - .9, 31, z - .9, x + .9, 34.5, z + .9); P.toru(KII, x, 34.5, z, 1.15, 0, 8.5, 6); if (lahe) P.toru(KU, x, 42.8, z, .12, .12, .5, 5); }
    P.toru(KII, 1, 31, 16.25, 4.7, 3.2, 5, 8, PI / 8); P.toru(KII, 1, 36, 16.25, 3.2, .1, 20, 8, PI / 8);
    P.kast(KU, .85, 55.6, 16.1, 1.15, 58.4, 16.4); P.kast(KU, .25, 57.2, 16.12, 1.75, 57.5, 16.38);
    if (!lahe) return;
    for (const s of [-1, 1]) for (const i of [3.9, 5]) tugi(P, m, 1 + s * i, 21, 0, i > 4 ? 14 : 22);
    for (const [w, h, c, d] of [[5, 7.4, VA, .05], [4.3, 6.9, 0x8f3a28, .08], [3.6, 6.4, VA, .11], [3, 5.9, TU, .14]]) kaar(P, c, 1, -.2, 21, 0, w, h, d);
    P.kast(0x241308, .95, 0, 21.1, 1.05, 4.2, 21.18); for (const i of [-.9, .9]) P.kast(KU, 1 + i * .3 - .06, 1.9, 21.14, 1 + i * .3 + .06, 2.05, 21.22);
    P.kolm(m, [-2.2, 6.4, 21.15], [4.2, 6.4, 21.15], [1, 10.4, 21.15]); for (const s of [-1, 1]) { const a = [1 + s * 3.4, 6.2, 21.3], b = [1, 10.5, 21.3], c = [1, 10.95, 21.3], d = [1 + s * 3.4, 6.65, 21.3]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
    aken(P, 1, 12, 21, 0, 3, 8);
  };
  const heli = (K, n) => K.G?.fx?.(n), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  Koht({
    id: 'tartu_peetri', nimi: 'Tartu Peetri kirik', x: 117536, z: 112548.5, a: -.478, r: 45, kaugus: 700, etak: [712913], takso: [117514, 112611.5, 2.86],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.nel(0xa89c88, [-1.6, .03, 30], [3.6, .03, 30], [3.6, .03, 21], [-1.6, .03, 21]); P.lopp();
      K.takista(-13.9, -2, -16.8, 13.9, 14, 13); K.takista(-9.5, -2, -20.5, 10.5, 12, -16.8); K.takista(-6, -2, -22.6, 7, 12, -20.5);
      K.takista(-8.7, -2, 12, -4, 16, 18.6); K.takista(6, -2, 12, 10.7, 16, 18.6); K.takista(-4.6, -2, 11.5, -.8, 30, 21.6); K.takista(2.8, -2, 11.5, 6.6, 30, 21.6); K.takista(-.8, -2, 11.5, 2.8, 30, 20.9);
      K.pind(-1.6, 20.8, 3.6, 24, .05);
      K.uks(1, 21.2, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.6 });
      const memm = K.inimene({ x: 5.4, z: 25, a: -.7, nimi: 'memm Virve', pose: 'seisab', jutt: ['torn on 57 meetrit, loe üle', 'üks suur ja neli väikest', 'Emajõe tagant paistab kätte', 'uks on raske, lükka julgelt', 'müts võta seespool maha'], look: { top: 0x3c4a6a, hair: 0xe4e4e4, female: 1, age: 77, glasses: 1 } });
      K.tegu({ id: 'torn', x: -3.5, z: 27, r: 2, label: 'Vaata torni', fn: () => { const g = K.G, n = K.o.torn = (K.o.torn || 0) + 1; g.say(g.P, ['kael jäi kangeks', 'ikka veel pikk', 'pilved on vist kinni jäänud'][(n - 1) % 3], 2.2); if (n == 1) g.add(40, 'vahtisid torni'); if (n == 3) g.say(memm, 'pikali on parem vaadata', 2.4); } });
    },
    kauge(K) { World.ground(117536, 112548.5); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 15, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, tegu = (id, x, z, label, fn, r = 1.7) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-12.8, -16.4, 12.8, 20.4, 0);
        for (let i = 0; i < 16; i++) P.nel(i % 2 ? 0x8d6b48 : 0x84643f, [-13 + i * 1.625, 0, 20.6], [-11.375 + i * 1.625, 0, 20.6], [-11.375 + i * 1.625, 0, -16.6], [-13 + i * 1.625, 0, -16.6]);
        P.nel(0x8a2c2c, [0, .012, 20], [2, .012, 20], [2, .012, -14], [0, .012, -14]);
        sein(P, K.mat(SE), -13, 20.6, -13, -16.6, 0, 10); sein(P, K.mat(SE), 13, -16.6, 13, 20.6, 0, 10); sein(P, K.mat(SE), 13, 20.6, -13, 20.6, 0, 10); sein(P, K.mat(SE), -13, -16.6, 13, -16.6, 0, 10);
        for (const [z, k] of [[-16.6, 1], [20.6, -1]]) P.kolm(SE, [-13 * k, 10, z], [13 * k, 10, z], [0, 15.5, z]);
        for (const s of [-1, 1]) { P.nel(0x9a7a58, [s * 13, 10, s > 0 ? -16.6 : 20.6], [s * 13, 10, s > 0 ? 20.6 : -16.6], [0, 15.5, s > 0 ? 20.6 : -16.6], [0, 15.5, s > 0 ? -16.6 : 20.6]);
          for (let i = 0; i < 5; i++) { const z = -12 + i * 6; aken(P, s * 12.98, 2.6, z, -s * H2, 1.8, 6.2); P.kast(0xbfe0f4, s * 12.86 - .01, 3.4, z - .6, s * 12.86 + .01, 4.4, z - .2); P.kast(0xf0c860, s * 12.86 - .01, 4.6, z + .2, s * 12.86 + .01, 5.6, z + .6); }
          for (let i = 0; i < 6; i++) { const z = -14.8 + i * 6.2; P.toru(TE, s * 6.4, 0, z, .45, .35, 8, 8); P.toru(VA, s * 6.4, 0, z, .7, .55, .5, 8); P.toru(VA, s * 6.4, 7.7, z, .4, .75, .6, 8); K.ring(s * 6.4, z, .55, 0, 8); P.kast(TE, s * 6.55 - .12, 8.3, z - .25, s * 6.55 + .12, 12.6, z + .25);
            if (i < 5) { const Q = [[z, 8.3], [z + 1.3, 10.1], [z + 3.1, 10.9], [z + 4.9, 10.1], [z + 6.2, 8.3]]; for (let j = 0; j < 4; j++) { const [a, b] = Q[j], [c, d] = Q[j + 1], x = s * 6.4; P.nel(TE, [x, b, a], [x, d, c], [x, d + .45, c], [x, b + .45, a]); P.nel(TE, [x, d, c], [x, b, a], [x, b + .45, a], [x, d + .45, c]); } } } }
        for (let j = 0; j < 7; j++) { const z = -15 + j * 6; for (const s of [-1, 1]) { const a = [s * 13, 9.9, z - .15], b = [0, 15.3, z - .15], c = [0, 15.3, z + .15], d = [s * 13, 9.9, z + .15]; s > 0 ? (P.nel(TU, a, b, c, d), P.nel(TU, d, c, b, a)) : (P.nel(TU, d, c, b, a), P.nel(TU, a, b, c, d)); } }
        K.takista(-13.5, 0, -17, -13, 12, 21); K.takista(13, 0, -17, 13.5, 12, 21); K.takista(-13, 0, -17, 13, 12, -16.4); K.takista(-13, 0, 20.4, 13, 12, 21);
        for (const [w, h, c, d] of [[8, 11.6, TE, .03], [7, 11, SE, .06]]) kaar(P, c, 1, 0, -16.6, 0, w, h, d);
        P.kast(0xb9b0a0, -3.6, 0, -16.4, 5.6, .14, -12.6); P.kast(0xf4f1e8, -.6, .14, -15.4, 2.6, 1.25, -14.4); P.kast(TU, -1.3, 0, -16.5, 3.3, 2, -16); P.kast(TU, -.7, 2, -16.5, 2.7, 6.6, -16.2); P.kolm(TU, [-.9, 6.6, -16.19], [2.9, 6.6, -16.19], [1, 9, -16.19]);
        P.nel(MAAL, [-.3, 2.4, -16.18], [2.3, 2.4, -16.18], [2.3, 6.3, -16.18], [-.3, 6.3, -16.18]); P.kast(KU, .9, 9, -16.3, 1.1, 10.2, -16.15); P.kast(KU, .5, 9.6, -16.3, 1.5, 9.8, -16.15);
        for (const x of [-.2, 2.2]) { P.toru(KU, x, 1.25, -14.9, .12, .06, .45, 6); P.toru(0xffe9a0, x, 1.75, -14.9, .06, 0, .2, 5); } K.takista(-1.4, 0, -16.5, 3.4, 2, -14.3);
        P.kast(VA, -5, 0, -13.4, -4, 1.1, -12.4); P.toru(VA, -4.5, 1.1, -12.9, .25, .6, .35, 8); K.takista(-5.1, 0, -13.5, -3.9, 1.5, -12.3);
        const pk = []; for (let i = 0; i < 9; i++) for (const x of [-2.9, 4.9]) pk.push([x, -9 + i * 2.4, PI]); K.kobar('kirikupink', pk, { w: 4.4, col: 0x8a6440 });
        for (const [x, z] of [[-1.4, -9], [3.4, -1.8], [-4, 5.4]]) K.iste(x, z, PI, { h: .45 });
        P.kast(0x96754f, -13, 5.2, 15.6, 13, 5.6, 20.6); P.kast(TU, -13, 5.6, 15.5, 13, 6.5, 15.7);
        P.kast(0xe8e2d0, -4.2, 5.6, 19.2, 6.2, 7.4, 20.5); for (let i = 0; i < 17; i++) { const x = -3.8 + i * .6, h = 2 + Math.abs(Math.sin(i * .78)) * 2; P.toru(0xc8d0d6, x, 7.4, 19.7, .16, .16, h, 6); } P.kast(KU, -4.3, 7.35, 19.3, 6.3, 7.5, 20.4);
        for (const x of [-9, 11]) { P.toru(TE, x, 0, 16.2, .3, .3, 5.2, 8); K.ring(x, 16.2, .35, 0, 5); }
        for (const z of [-6, 6]) { P.toru(0x6a5020, 1, 9, z, .03, .03, 6, 4); P.toru(KU, 1, 8.4, z, .1, .4, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = 1 + Math.sin(a) * 1.2, Z = z + Math.cos(a) * 1.2; P.toru(KU, x, 8.9, Z, .04, .14, .12, 6); P.toru(0xfff2c8, x, 9.02, Z, .05, .02, .35, 5); } }
        P.nel(0x241308, [2.3, 0, 20.55], [-.3, 0, 20.55], [-.3, 3.2, 20.55], [2.3, 3.2, 20.55]); K.uks(1, 20.3, PI, { to: null, label: 'Mine välja', w: 2.6 });
        P.kast(TU, -4.2, 0, 17.8, -3.2, 1.1, 18.4); K.takista(-4.3, 0, 17.7, -3.1, 1.3, 18.5);
        P.kast(0x2c2c30, 8, 0, -13, 8.1, 1, -12.9); P.kast(0x2c2c30, 7.3, 1, -13.3, 8.8, 1.06, -12.6); for (let i = 0; i < 8; i++) P.toru(0xf4eede, 7.45 + (i % 4) * .4, 1.06, -13.15 + (i >> 2) * .4, .04, .04, .15 + (i % 3) * .05, 5); K.takista(7.2, 0, -13.4, 8.9, 1.3, -12.5);
        const leek = new T.Mesh(new T.ConeGeometry(.05, .16, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(7.45, 1.33, -13.15); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        P.lopp(); K.valgus(1, 9, -4, 0xfff0d4, 14, 34); K.valgus(1, 6, -13, 0xffe6bc, 8, 14); K.valgus(1, 4.5, 13, 0xffdca8, 6, 16);
        const opet = K.inimene({ x: 3.8, z: -12.3, a: -.3, nimi: 'õpetaja Joosep', pose: 'seisab', jutt: ['pilt ütleb: tule', 'neli väikest torni valvavad suurt', 'istu natuke, linn ootab', 'sõpradega kirikus, tubli', 'orelil on 22 registrit'], look: { top: 0x121214, hair: 0x6a5a4a, age: 48 } });
        K.inimene({ x: -2.6, z: 3, a: PI, nimi: 'taat Elmar', pose: 'istub', jutt: ['ma ainult puhkan silmi', 'jutlus oli hea, ma arvan', 'pingid on samad mis mu noorusest'], look: { top: 0x5a5048, hair: 0xd8d8d8, age: 82 } });
        const org = K.inimene({ x: -7, z: 13, a: 1.9, nimi: 'organist Kadri', pose: 'seisab', jutt: ['orel on üleval, mina all', 'kontserdi ajal ära krõbista', 'akustika teeb igaühe lauljaks'], look: { top: 0x3a2a4a, hair: 0x7a4a2a, female: 1, age: 35 } });
        tegu('kuunal', 8, -11.7, 'Süüta küünal', () => { const g = K.G; leek.visible = true; g.say(g.P, K.pick(['sõprade eest', 'vanaema eest', 'et Opel koju jõuaks']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünla'); } }, 1.6);
        tegu('pilt', 1, -12, 'Vaata altarimaali', () => { const g = K.G; g.say(g.P, K.pick(['ta vaatab otse mulle', 'käed lahti, kutsub', 'ilus. päriselt ilus']), 2.4); if (!o.maal) { o.maal = 1; g.add(40, 'vaatasid maali kaua'); } });
        tegu('laul', 1, 2, 'Ümise laulu', () => { const g = K.G; heli(K, 'choir'); g.say(g.P, 'mm-mmm-mmmm', 2.2); hiljem(K, 2.2, () => g.say(org, K.pick(['peaaegu õige noot', 'kaja parandas ära', 'veel, aga vaiksemalt']), 2.4)); });
        tegu('korjandus', -3.7, 17, 'Pane euro karpi', () => { const g = K.G; if (!g.maksa(1)) return g.say(opet, 'pole hullu, tule niisama', 2.2); heli(K, 'klirin'); g.say(opet, K.pick(['aitäh, katus tänab', 'torn tänab ka']), 2.2); if (!o.euro) { o.euro = 1; g.add(60, 'toetasid torni'); } }, 1.5);
      } }
    }, tapp: []
  });
}
