// Eesti Maanteemuuseum in Varbuse: the old post station round its yard, the tea house with the carriages, the machine hall across the road, road machines in the open and the street where the road surface gets younger. Frame: the middle of the yard, +z to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const OK = 0xd8b26a, VA = 0xf0ead8, TE = 0x9a4634, TU = 0x4a3020, PU = 0x8a6038, HA = 0x8a8a86, MU = 0x222226, KO = 0xd8a020, RO = 0x4a6a48;
  const cell = (x, y, w, h, e = 1) => [(x + e) / 512, 1 - (y + h - e) / 512, (x + w - e) / 512, 1 - (y + e) / 512];
  const SILT = ['POSTIJAAM', 'TEEMAJA', 'MASINAHALL', 'TÕLLAKUUR', 'TÖÖKODA', 'SOOSILD', 'MULDTEE', 'KRUUSATEE', 'MUNAKIVITEE', 'TÕRVATEE', 'ASFALT', 'BUSSIPEATUS', 'BENSIIN', 'MAANTEEMUUSEUM'];
  const C = Object.fromEntries(SILT.map((s, i) => [s, cell(0, i * 28, 256, 28)]));
  C.kaart = cell(256, 0, 256, 176); C.verst = cell(256, 176, 64, 128); C.mark = cell(320, 176, 128, 128); C.silt50 = cell(448, 176, 64, 64); C.hoi = cell(448, 240, 64, 64);
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      SILT.forEach((q, i) => { F('#f0e6cc', 0, i * 28, 256, 28); F('#4a2a18', 2, i * 28 + 2, 252, 24); F('#f0e6cc', 4, i * 28 + 4, 248, 20); t(128, i * 28 + 15, 240, q, 19, '#2a1a10'); });
      F('#e6dcb8', 256, 0, 256, 176); g.strokeStyle = '#8a5a30'; g.lineWidth = 4; for (const l of [[270, 40, 340, 60, 410, 50, 500, 90], [340, 60, 350, 110, 420, 140, 470, 165], [280, 130, 350, 110, 410, 50]]) { g.beginPath(); g.moveTo(l[0], l[1]); for (let i = 2; i < l.length; i += 2) g.lineTo(l[i], l[i + 1]); g.stroke(); } for (const [x, y, n] of [[340, 60, 'Tartu'], [420, 140, 'Võru'], [350, 110, 'Varbuse'], [280, 130, 'Valga'], [492, 90, 'Räpina']]) { O(n == 'Varbuse' ? '#c02a20' : '#3a2a1a', x, y, 5); t(x, y - 13, 80, n, 13, '#2a1a10'); } t(384, 14, 240, 'POSTITEED 1863', 16, '#4a2a18');
      F('#f4f0e0', 256, 176, 64, 128); for (let i = 0; i < 8; i++) F('#1c1c20', 256, 176 + i * 16, 64, i % 2 ? 0 : 8); F('#f4f0e0', 262, 204, 52, 62); t(288, 222, 48, '23', 26, '#1c1c20'); t(288, 250, 48, 'versta', 14, '#1c1c20');
      F('#a8843a', 320, 176, 128, 128); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { F('#f4ecd4', 326 + i * 31, 182 + j * 31, 25, 25); F(['#a83a2a', '#2a5a8a', '#4a7a3a', '#7a4a8a'][(i + j * 3) % 4], 329 + i * 31, 185 + j * 31, 19, 19); }
      O('#c02a20', 480, 208, 30); O('#fff', 480, 208, 23); t(480, 210, 40, '50', 24, '#111');
      F('#fff', 448, 240, 64, 64); g.fillStyle = '#c02a20'; g.beginPath(); g.moveTo(480, 242); g.lineTo(510, 298); g.lineTo(450, 298); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(480, 254); g.lineTo(500, 292); g.lineTo(460, 292); g.fill(); t(480, 280, 20, '!', 24, '#111');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .12;
    MK = K.tex(256, 256, g => { g.fillStyle = '#b8b0a0'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 10; j++) { let x = -r() * 20; while (x < 256) { const w = 18 + r() * 34, v = r(), c = v < .25 ? [150, 112, 96] : v < .55 ? [132, 130, 126] : [160, 150, 132], q = r() * 24 - 12; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.beginPath(); g.ellipse(x + w / 2, j * 25.6 + 13, w / 2 - 1, 11.5, 0, 0, 7); g.fill(); if (x + w > 256) { g.beginPath(); g.ellipse(x + w / 2 - 256, j * 25.6 + 13, w / 2 - 1, 11.5, 0, 0, 7); g.fill(); } x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const ratas = (m, x, y, z, r, w, t = 'z', n = 10) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (a, d) => t == 'z' ? [x + Math.cos(a) * r, y + Math.sin(a) * r, z + d] : [x + d, y + Math.sin(a) * r, z - Math.cos(a) * r]; nel(m, q(a, -w / 2), q(b, -w / 2), q(b, w / 2), q(a, w / 2)); kolm(m, q(a, w / 2), q(b, w / 2), t == 'z' ? [x, y, z + w / 2] : [x + w / 2, y, z]); kolm(m, q(b, -w / 2), q(a, -w / 2), t == 'z' ? [x, y, z - w / 2] : [x - w / 2, y, z]); } };
    const silt = (c, x, y, z, a, w, h) => { const co = Math.cos(a) * w / 2, si = Math.sin(a) * w / 2; nel(MA, [x - co, y - h / 2, z + si], [x + co, y - h / 2, z - si], [x + co, y + h / 2, z - si], [x - co, y + h / 2, z + si], [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    return {
      kolm, nel, kast, ratas, silt, sein,
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } },
      maja(m, gm, x0, z0, x1, z1, h, rh, i, rm = TE) {
        sein(m, x0, z1, x1, z1, -2, h); sein(m, x1, z0, x0, z0, -2, h); sein(m, x1, z1, x1, z0, -2, h); sein(m, x0, z0, x0, z1, -2, h);
        const o = .5, A = [x0 - o, h - .1, z1 + o], B = [x1 + o, h - .1, z1 + o], C = [x1 + o, h - .1, z0 - o], D = [x0 - o, h - .1, z0 - o], g = i ? rm : gm;
        if (x1 - x0 > z1 - z0) { const z = (z0 + z1) / 2, R = [x0 - o + i, h + rh, z], S = [x1 + o - i, h + rh, z]; nel(rm, A, B, S, R); nel(rm, C, D, R, S); kolm(g, B, C, S); kolm(g, D, A, R); }
        else { const x = (x0 + x1) / 2, R = [x, h + rh, z1 + o - i], S = [x, h + rh, z0 - o + i]; nel(rm, B, C, S, R); nel(rm, D, A, R, S); kolm(g, C, D, S); kolm(g, A, B, R); }
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x0, z1, x1, z1], [x0, z0, x0, z1], [x1, z0, x1, z1]]) kast(HA, a - .06, -2, b - .06, c + .06, .5, d + .06);
      },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const aken = (P, x, y, z, a, w = 1, h = 1.3, raam = VA) => { const c = Math.cos(a), s = Math.sin(a), q = (m, i, j, k, l, d) => { const p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(i, k), p(j, k), p(j, l), p(i, l)); }; q(raam, -w / 2 - .1, w / 2 + .1, -.1, h + .1, .02); q(0x32424e, -w / 2, w / 2, 0, h, .035); q(raam, -.035, .035, 0, h, .05); q(raam, -w / 2, w / 2, h * .62, h * .62 + .06, .05); };
  const uks = (P, x, y, z, a, w, h, m = TU) => { const c = Math.cos(a), s = Math.sin(a), q = (m, i, j, k, l, d) => { const p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(i, k), p(j, k), p(j, l), p(i, l)); }; q(VA, -w / 2 - .14, w / 2 + .14, 0, h + .14, .03); q(m, -w / 2, w / 2, 0, h, .05); q(MU, -.02, .02, 0, h, .06); q(KO, .12, .2, h * .45, h * .52, .065); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const poos = (K, x, y, z, a, sek, pose, cam = .8, d = 4.5) => { const g = K.G, c = g.koht?.(K, x, z, a, y); if (!c || g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - cam, .25, d], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => pose(m, t, g) }; hiljem(K, sek, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); } }); };
  const istub = (m, t, g) => g.sit?.(m, t), roolib = (m, t, g) => { g.sit?.(m, t); m.armL?.rotation.set(-1.3 + Math.sin(t * 5) * .15, 0, .25); m.armR?.rotation.set(-1.3 - Math.sin(t * 5) * .15, 0, -.25); };
  const nali = (K, id, x, y, z, label, read, p, tegi, fn, r = 1.6) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, o = K.o, n = o[id] = (o[id] || 0) + 1; g.say(g.P, read[(n - 1) % read.length], 2.6); fn?.(g, n); if (n == 1 && p) g.add(p, tegi); } });

  Koht({
    id: 'varbuse_maanteemuuseum', nimi: 'Maanteemuuseum', x: 130140, z: 153728, a: -1.071, r: 115, kaugus: 450, etak: [674692, 674694, 674682, 674687, 674690], takso: [130106.7, 153748.4, -1.07],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, tk = (x0, z0, x1, z1, y0 = -2, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1);
      const lame = (m, x0, z0, x1, z1, dy, nx = 2, nz = 2) => { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz, p = (x, z) => [x, maa(x, z) + dy, z]; P.nel(m, p(a, d), p(b, d), p(b, c), p(a, c)); } };
      P.maja(OK, OK, -6.8, 8, 15, 22, 4.2, 3.6, 3); P.maja(OK, OK, 15, 10.4, 16.9, 15.8, 2.8, 1, .8); tk(-6.8, 8, 15, 22); tk(15, 10.4, 16.9, 15.8);
      for (const x of [-4.6, -1.6, 1.2, 7, 10, 12.8]) { aken(P, x, 1.2, 22, 0, 1.1, 1.7); aken(P, x, 1.2, 8, PI, 1.1, 1.7); }
      for (const z of [11.5, 18.5]) aken(P, -6.8, 1.2, z, -H2, 1.1, 1.7); aken(P, 15, 1.2, 19, H2, 1.1, 1.7);
      uks(P, 4, 0, 22, 0, 1.7, 2.7); uks(P, 4, 0, 8, PI, 1.6, 2.6); P.kast(VA, -6.9, 3.85, 7.9, 15.1, 4.1, 22.1);
      for (const x of [-2.5, 9]) P.kast(0xa85a44, x, 6.3, 14.6, x + .7, 8.6, 15.4);
      P.silt(C.POSTIJAAM, 4, 3.4, 22.1, 0, 3.6, .5); P.silt(C.POSTIJAAM, 4, 3.4, 7.9, PI, 3.6, .5);
      K.uks(4, 22.15, 0, { to: 'naitus', label: 'Astu muuseumi', w: 1.8 }); K.uks(4, 7.85, PI, { to: 'naitus', label: 'Astu muuseumi', w: 1.8 });
      P.maja(MK, MK, 24.4, -21, 36, 22.3, 3.6, 3.8, 3.5); tk(24.4, -21, 36, 22.3);
      for (let z = -17; z <= 19; z += 4.5) { if (Math.abs(z - 4) > 3) aken(P, 24.4, 1.3, z, -H2, 1.2, 1.2, 0xa85a44); aken(P, 36, 1.3, z, H2, 1.2, 1.2, 0xa85a44); }
      uks(P, 24.4, 0, 4, -H2, 2.2, 2.8); P.silt(C.TEEMAJA, 24.3, 3.25, 4, -H2, 3.2, .45);
      K.uks(24.25, 4, -H2, { to: 'teemaja', label: 'Astu teemajja', w: 2.2 });
      P.maja(MK, MK, -28.2, -21, -17, -4, 3.4, 3.2, 0); tk(-28.2, -21, -17, -4); for (const z of [-17, -12.5, -8]) uks(P, -17, 0, z, H2, 2.8, 2.6, PU); P.silt(C['TÕLLAKUUR'], -16.9, 3.05, -12.5, H2, 3.2, .45);
      P.maja(MK, PU, -6.2, -28.8, 18.2, -18.7, 3, 2.6, 0); tk(-6.2, -28.8, 18.2, -18.7); for (const x of [-2, 6, 14]) aken(P, x, 1, -18.7, 0, 1.3, 1.1, 0xa85a44); uks(P, 2, 0, -18.7, 0, 1.6, 2.3); uks(P, 10, 0, -18.7, 0, 1.6, 2.3); P.silt(C['TÖÖKODA'], 6, 2.7, -18.6, 0, 3, .4);
      { const Q = [[-41.6, 71.2], [9, 70.8], [44.3, 90.6], [-41.4, 92]], h = 6, S = 0xb4bcc2, KA = 0x5a6670;
        for (let i = 0; i < 4; i++) { const [ax, az] = Q[i], [bx, bz] = Q[(i + 1) % 4]; P.sein(S, bx, bz, ax, az, -2, h); }
        P.nel(KA, [Q[3][0], h, Q[3][1]], [Q[2][0], h, Q[2][1]], [Q[1][0], h, Q[1][1]], [Q[0][0], h, Q[0][1]]);
        for (let x = -39; x <= 8; x += 2.5) P.kast(0x9aa4aa, x, 0, 70.72, x + .12, h, 70.82); P.kast(KA, -41.7, h - .5, 70.6, 9, h + .1, 70.8);
        uks(P, -16, 0, 70.74, PI, 4, 3.6, 0x8a3a2a); P.silt(C.MASINAHALL, -16, 4.6, 70.6, PI, 7, .9);
        tk(-41.6, 71.1, 9, 92); tk(9, 76, 18, 91); tk(18, 81, 27, 91); tk(27, 86, 36, 91);
        K.uks(-16, 70.6, PI, { to: 'hall', label: 'Astu masinahalli', w: 4 }); }
      lame(0x9a9284, -17, -18.7, 24.4, 8, .05, 6, 4); lame(0x8a8478, 2.8, 22, 5.2, 34, .07, 1, 4); lame(0x8a8478, -17, 68, -13, 70.8, .06, 1, 1);
      { const y = maa(-9, 31); P.kast(TU, -12.2, y - .3, 30.9, -12, y + 2.6, 31.1); P.kast(TU, -6, y - .3, 30.9, -5.8, y + 2.6, 31.1); P.kast(TU, -12, y + 1.7, 30.93, -6, y + 2.5, 31.07); P.silt(C.MAANTEEMUUSEUM, -9, y + 2.1, 31.1, 0, 5.8, .65); P.silt(C.MAANTEEMUUSEUM, -9, y + 2.1, 30.9, PI, 5.8, .65); K.takista(-12.2, y - .3, 30.9, -12, y + 2.6, 31.1); K.takista(-6, y - .3, 30.9, -5.8, y + 2.6, 31.1); }
      const verst = (x, z) => { const y = maa(x, z); P.kast(VA, x - .15, y - .3, z - .15, x + .15, y + 1.9, z + .15); P.silt(C.verst, x, y + 1.2, z + .16, 0, .3, .6); P.silt(C.verst, x, y + 1.2, z - .16, PI, .3, .6); P.toru(MU, x, y + 1.9, z, .2, .02, .3, 4); K.ring(x, z, .2, y, y + 2); };
      verst(0, 31);
      nali(K, 'verst', 0, maa(0, 32), 32, 'Loe verstaposti', ['23 versta Tartusse. jala ei lähe', 'verst on 1,07 kilti. peaaegu aus', 'post ei liigu, sina liigud'], 30, 'lugesid verstaposti');
      { const x = 48, z = -12, y = maa(x, z); for (const [dx, r] of [[-2.2, .65], [2.2, .5]]) for (const s of [-1, 1]) P.ratas(MU, x + dx, y + r, z + s * .95, r, .16);
        P.kast(RO, x - 2.5, y + 1.05, z - .7, x + 2.5, y + 1.22, z - .55); P.kast(RO, x - 2.5, y + 1.05, z + .55, x + 2.5, y + 1.22, z + .7); P.nel(0x5a6a70, [x - .9, y + .15, z - 1.5], [x + .5, y + .15, z + 1.5], [x + .5, y + .7, z + 1.5], [x - .9, y + .7, z - 1.5]); P.nel(0x5a6a70, [x + .5, y + .15, z + 1.5], [x - .9, y + .15, z - 1.5], [x - .9, y + .7, z - 1.5], [x + .5, y + .7, z + 1.5]);
        P.kast(RO, x + 1.2, y + 1.2, z - .1, x + 1.35, y + 2, z + .1); P.ratas(0xa83a2a, x + 1.2, y + 2.1, z, .35, .06, 'x'); P.kast(TU, x + 1.7, y + .5, z - .6, x + 2.7, y + .6, z + .6); P.kast(RO, x + 2.5, y + .9, z - .07, x + 4.4, y + 1.04, z + .07); tk(x - 2.9, z - 1.5, x + 2.8, z + 1.5, y - 1, y + 1.3);
        nali(K, 'bit', x + 1.6, y, z + 2.2, 'Keera höövli ratast', ['kriiks. tera liikus sentimeetri', 'vajab kaht hobust, sina oled üks', 'see on Eesti esimene teehöövel. ole viisakas'], 70, 'keerasid sajandivanust höövlit', () => heli(K, 'klirin')); }
      const suits = [];
      { const x = 60, z = -12, y = maa(x, z); P.ratas(0x3a3a3e, x - 1.6, y + .7, z, .7, 1.7, 'z', 14); for (const s of [-1, 1]) P.ratas(0x3a3a3e, x + 1.4, y + 1, z + s * .85, 1, .55, 'z', 14);
        P.ratas(0x2a4a3a, x - .5, y + 1.65, z, .55, 2.2, 'x', 12); P.toru(MU, x - 1.3, y + 2.1, z, .16, .2, 1.3, 8); P.kast(0x2a4a3a, x + .6, y + 1.2, z - .65, x + 2.3, y + 1.35, z + .65); P.kast(0x2a4a3a, x + 2.1, y + 1.35, z - .65, x + 2.3, y + 2.2, z + .65); for (const s of [-1, 1]) P.kast(MU, x + .7, y + 1.35, z + s * .62 - .04, x + .8, y + 3, z + s * .62 + .04); P.kast(TE, x + .4, y + 3, z - .8, x + 2.5, y + 3.12, z + .8); P.kast(KO, x - 1.65, y + 1.35, z - .9, x - 1.55, y + 1.5, z + .9); tk(x - 2.4, z - 1.4, x + 2.5, z + 1.4, y - 1, y + 1.3);
        for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.DodecahedronGeometry(.28), K.mat(0xd8d8dc, { transparent: true, opacity: .6 })); m.visible = false; K.g.add(m); K.lahti(m); suits.push(m); }
        let aur = 0; K.tick((dt, t) => { aur = Math.max(0, aur - dt); suits.forEach((m, i) => { m.visible = aur > 0; const q = (t * .5 + i / 4) % 1; m.position.set(x - 1.3 + q * .8, y + 3.5 + q * 2.4, z); m.scale.setScalar(.6 + q * 1.4); }); });
        nali(K, 'rull', x + 1.4, y, z + 2.4, 'Küta teerull käima', ['TŠUH TŠUH TŠUH', 'aur käib, rull mitte', 'kiirus kolm kilti tunnis. trahvi ei saa'], 80, 'kütsid teerulli käima', () => { aur = 9; heli(K, 'sammud'); hiljem(K, 1, () => G().toast('TUUUUT')); }); }
      { const x = 74, z = -12, y = maa(x, z); for (const [dx, r] of [[-3, .55], [1.4, .8], [3, .8]]) for (const s of [-1, 1]) { P.ratas(MU, x + dx, y + r, z + s * 1.05, r, .42); P.ratas(0xc8c8c8, x + dx, y + r, z + s * 1.28, r * .35, .05, 'z', 8); }
        P.kast(KO, x - 3.3, y + 1.15, z - .2, x + .8, y + 1.5, z + .2); P.kast(KO, x + .8, y + .9, z - .7, x + 3.6, y + 1.9, z + .7); P.kast(MU, x - 1.6, y + .25, z - 1.6, x - 1.4, y + .9, z + 1.6); P.kast(KO, x - 1.55, y + .9, z - .1, x - 1.45, y + 1.2, z + .1); P.kast(KO, x - .2, y + 1.5, z - .7, x + 1.4, y + 1.62, z + .7); for (const a of [-.15, 1.3]) for (const s of [-.65, .6]) P.kast(MU, x + a, y + 1.6, z + s, x + a + .07, y + 2.9, z + s + .07); P.kast(KO, x - .3, y + 2.9, z - .75, x + 1.5, y + 3.05, z + .75); P.ratas(MU, x + .2, y + 2.15, z, .25, .05, 'x'); P.toru(MU, x + 3, y + 1.9, z - .4, .09, .09, 1, 6); tk(x - 3.6, z - 1.4, x + 3.7, z + 1.4, y - 1, y + 1.3);
        nali(K, 'kabiin', x + .6, y, z + 2.3, 'Istu höövli rooli', ['BRRRRÕNN', 'ma siluks selle õue ära', 'pidurit pole, aga hoogu ka mitte'], 80, 'istusid teehöövli roolis', () => poos(K, x + .75, y + 2, z, -H2, 6, roolib, 1.1, 5.5), 2); }
      { const x = 89, z = -12, y = maa(x, z); for (const dx of [-.6, 2.4]) for (const s of [-1, 1]) P.ratas(MU, x + dx, y + .55, z + s * 1, .55, .35); P.kast(0x3a5a7a, x - 1.3, y + .8, z - 1, x + .4, y + 2.6, z + 1); P.kast(0x32424e, x - 1.34, y + 1.7, z - .85, x - 1.29, y + 2.4, z + .85); P.kast(0x4a5a3a, x + .5, y + .9, z - 1.05, x + 3.2, y + 1.7, z + 1.05);
        for (const s of [-1, 1]) { const a = [x - 2.9, y + .1, z], b = [x - 1.6, y + .1, z + s * 1.8], c = [x - 1.6, y + 1.4, z + s * 1.8], d = [x - 2.9, y + 1.4, z]; P.nel(0xe86a20, a, b, c, d); P.nel(0xe86a20, b, a, d, c); } tk(x - 2.9, z - 1.8, x + 3.3, z + 1.8, y - 1, y + 1.3);
        nali(K, 'sahk', x - 2, y, z + 2.8, 'Uuri lumesahka', ['suvel on tal puhkus', 'sellega saaks opeli kraavist v ei', 'sahk on teravam kui mina'], 40, 'uurisid lumesahka'); }
      { K.inimene({ x: 54, z: -5, y: maa(54, -5), a: 0, nimi: 'teemeister Kalju', pose: 'seisab', jutt: ['masinad on õues, tujud toas', 'vana höövel ei kurda', 'tee ei saa kunagi valmis. see ongi töö', 'iga kiht teed on uuem kui eelmine. kõnni ja vaata', 'auk teel on kah ajalugu'], look: { top: 0xe86a20, hair: 0xb8b8b8, age: 63 } }); }
      const Z0 = 6, Z1 = 13, nimed = ['SOOSILD', 'MULDTEE', 'KRUUSATEE', 'MUNAKIVITEE', 'TÕRVATEE', 'ASFALT'], varv = [0x5a5a38, 0x8a6a48, 0xa89a80, 0x6a6862, 0x3a3634, 0x2a2a2e];
      nimed.forEach((n, i) => { const x = 42 + i * 11; lame(varv[i], x, Z0, x + 11, Z1, .08, 3, 1); const y = maa(x + 1, Z1 + 1); P.kast(TU, x + .9, y - .3, Z1 + .9, x + 1.1, y + 1.3, Z1 + 1.1); P.kast(TU, x + .2, y + 1.3, Z1 + .93, x + 2.8, y + 1.75, Z1 + 1.07); P.silt(C[n], x + 1.5, y + 1.52, Z1 + 1.09, 0, 2.5, .34); P.silt(C[n], x + 1.5, y + 1.52, Z1 + .91, PI, 2.5, .34); K.takista(x + .9, y - .3, Z1 + .9, x + 1.1, y + 1.7, Z1 + 1.1); });
      for (let i = 0; i < 18; i++) { const x = 42.3 + i * .6, y = maa(x, 9.5); P.ratas(i % 2 ? PU : TU, x, y + .1, 9.5, .17, 6 - (i % 3) * .3, 'z', 6); }
      for (let i = 0; i < 40; i++) { const x = 42 + (i % 20) * .55, z = i < 20 ? 5.3 : 13.8, y = maa(x, z); P.toru(0x8a8a3a, x, y, z, .08, .01, .5 + (i % 3) * .2, 4); }
      for (let i = 0; i < 70; i++) { const x = 75.3 + (i % 14) * .78 + (i / 14 | 0) % 2 * .3, z = 6.6 + (i / 14 | 0) * 1.4, y = maa(x, z); P.toru([0x8a847a, 0x76726c, 0x9a8a7a][i % 3], x, y + .06, z, .34, .22, .1, 6); }
      for (let i = 0; i < 4; i++) { const x = 98 + i * 2.8, y = maa(x, 9.5); P.kast(VA, x, y + .05, 9.42, x + 1.4, y + .1, 9.58); }
      nali(K, 'soo', 46, maa(46, 9.5), 9.5, 'Kõnni soosillal', ['palgid laulavad', 'vanad tegid seda 4. sajandil. mina ei teeks üldse', 'vasak jalg soos'], 50, 'kõndisid muinasteel');
      { const x = 58, z = 9, y = maa(x, z); for (const dx of [-.8, .9]) for (const s of [-1, 1]) P.ratas(TU, x + dx, y + .55, z + s * .8, .55, .12); P.kast(PU, x - 1.3, y + .8, z - .65, x + 1.4, y + 1.2, z + .65); P.kast(0xc8a860, x - 1.1, y + 1.2, z - .5, x + .6, y + 1.6, z + .5); for (const s of [-.45, .4]) P.kast(PU, x - 3, y + .85, z + s, x - 1.3, y + .93, z + s + .06); tk(x - 1.4, z - .9, x + 1.5, z + .9, y - 1, y + 1.4);
        nali(K, 'vanker', x, y, z + 1.9, 'Lama heinakoormas', ['hein torgib igalt poolt', 'siit saab hea uinaku', 'hobune läks lõunale'], 60, 'põõnasid heinavankril', () => poos(K, x - .2, y + 1.65, z, -H2, 6, (m, t, g) => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, 1.3), 1.8); }
      { const x = 69, z = 10, y = maa(x, z); for (const dx of [-.6, .6]) P.ratas(MU, x + dx, y + .42, z, .42, .07, 'z', 12); P.kast(0x2a4a6a, x - .55, y + .6, z - .03, x + .5, y + .68, z + .03); P.kast(0x2a4a6a, x - .5, y + .42, z - .03, x - .44, y + 1.05, z + .03); P.kast(MU, x - .65, y + 1, z - .08, x - .3, y + 1.08, z + .08); P.kast(HA, x + .45, y + .42, z - .03, x + .52, y + 1.2, z + .03); P.kast(MU, x + .42, y + 1.15, z - .25, x + .55, y + 1.2, z + .25); verst(71.5, 12);
        nali(K, 'ratas', x, y, z + 1.3, 'Helista rattakella', ['TRILLI TRALL', 'keegi ei hüpanud eest', 'ketti pole, aga kell töötab'], 30, 'helistasid muuseumi ratta kella', () => heli(K, 'klirin'), 1.4); }
      { const x = 80.5, z = 8, y = maa(x, z); for (const dx of [-1.2, 1.2]) for (const s of [-1, 1]) P.ratas(MU, x + dx, y + .48, z + s * .75, .42, .2); P.kast(0x5a1e1e, x - 1.8, y + .55, z - .65, x + 1.8, y + 1.15, z + .65); P.kast(0x5a1e1e, x - .4, y + 1.15, z - .65, x + 1.1, y + 1.95, z + .65); for (const s of [-.66, .66]) P.kast(0x8ab0c0, x - .25, y + 1.35, z + s - .02, x + .95, y + 1.8, z + s + .02); P.kast(0x8ab0c0, x - .43, y + 1.35, z - .5, x - .39, y + 1.8, z + .5); for (const s of [-.45, .45]) P.toru(0xf4eeb0, x - 1.82, y + .95, z + s, .12, .12, .12, 6); tk(x - 1.9, z - .9, x + 1.9, z + .9, y - 1, y + 1.9);
        const px = 83.5, pz = 14, py = maa(px, pz); P.kast(0xb83a2a, px - .3, py - .2, pz - .2, px + .3, py + 1.7, pz + .2); P.toru(VA, px, py + 1.7, pz, .25, .2, .3, 8); P.silt(C.BENSIIN, px, py + 1.3, pz - .22, PI, .6, .18); K.takista(px - .3, py - .2, pz - .2, px + .3, py + 2, pz + .2);
        nali(K, 'pump', px, py, pz - 1.1, 'Tangi vanaautot', ['bensiin sai 1938 otsa', 'pump annab ainult lõhna', 'liiter maksis mõne sendi. vanasti'], 40, 'üritasid muuseumiautot tankida', null, 1.3); }
      { const x = 92, z = 14.6, y = maa(x, z); P.kast(0x3a6a4a, x - 1.8, y - .3, z + .7, x + 1.8, y + 2.4, z + .85); for (const s of [-1.8, 1.65]) P.kast(0x3a6a4a, x + s, y - .3, z - .5, x + s + .15, y + 2.4, z + .85); P.kast(HA, x - 2, y + 2.4, z - .8, x + 2, y + 2.55, z + 1); P.silt(C.BUSSIPEATUS, x, y + 2.15, z + .68, PI, 2.4, .32); P.kast(PU, x - 1.5, y + .4, z + .2, x + 1.5, y + .48, z + .65); K.takista(x - 1.8, y - .3, z + .7, x + 1.8, y + 2.4, z + .85); K.iste(x, z + .4, PI, { h: .48, y });
        nali(K, 'buss', x, y, z - 1.3, 'Oota bussi', ['buss tuli 1983. jäid hiljaks', 'veel viis minutit. juba kolmandat korda', 'sõiduplaan on eksponaat'], 30, 'ootasid bussi muuseumis', null, 1.4); }
      { const y = maa(102, 14); for (const [x, c] of [[100, C.silt50], [103.5, C.hoi]]) { P.kast(HA, x - .05, y - .3, 13.95, x + .05, y + 2, 14.05); P.silt(c, x, y + 2.3, 14.08, 0, .7, .7); P.silt(c, x, y + 2.3, 13.92, PI, .7, .7); K.ring(x, 14, .12, y, y + 2.6); }
        nali(K, 'mark', 101.8, y, 12.5, 'Loe liiklusmärke', ['viiskümmend. opel ei jõuagi', 'hüüumärk tähendab: midagi on', 'märk on uus, auk on vana'], 30, 'tegid liiklusteooria ära'); }
      P.lopp();
    },
    sees: {
      naitus: { h: 4, valgus: { taevas: 0xfff4e0, maa: 0x7a6a58 }, tee(K) {
        pildid(K); const P = Pliiats(K), tk = (x0, z0, x1, z1, y0 = 0, y1 = 3) => K.takista(x0, y0, z0, x1, y1, z1), G = () => K.G;
        K.pind(-6.4, 8.4, 14.6, 21.6, 0); const sein = (x0, z0, x1, z1) => { P.sein(0xe8d8b0, x1, z1, x0, z0, 0, 4); tk(Math.min(x0, x1) - .15, Math.min(z0, z1) - .15, Math.max(x0, x1) + .15, Math.max(z0, z1) + .15); };
        sein(-6.4, 21.6, 14.6, 21.6); sein(14.6, 8.4, -6.4, 8.4); sein(14.6, 21.6, 14.6, 8.4); sein(-6.4, 8.4, -6.4, 21.6);
        for (let i = 0; i < 20; i++) { const x = -6.4 + i * 1.05; P.nel(i % 2 ? 0x8a6440 : 0x805c3a, [x, 0, 21.6], [x + 1.05, 0, 21.6], [x + 1.05, 0, 8.4], [x, 0, 8.4]); }
        P.nel(0xd8c8a0, [-6.4, 4, 8.4], [14.6, 4, 8.4], [14.6, 4, 21.6], [-6.4, 4, 21.6]); for (let x = -3; x < 14; x += 3.4) P.kast(TU, x, 3.75, 8.4, x + .25, 4, 21.6);
        for (const x of [-4.6, -1.6, 1.2, 7, 10, 12.8]) { aken(P, x, 1.2, 21.58, PI, 1.1, 1.7); aken(P, x, 1.2, 8.42, 0, 1.1, 1.7); }
        uks(P, 4, 0, 21.56, PI, 1.7, 2.7); uks(P, 4, 0, 8.44, 0, 1.6, 2.6); K.uks(4, 21.4, PI, { to: null, label: 'Mine tee poole välja', w: 1.8 }); K.uks(4, 8.6, 0, { to: null, label: 'Mine õue', w: 1.8 });
        P.kast(PU, 8.6, 0, 11.4, 12.2, 1.05, 12.1); P.kast(TU, 8.5, 1.05, 11.3, 12.3, 1.12, 12.2); tk(8.5, 11.3, 12.3, 12.2, 0, 1.2); P.kast(MU, 9.2, 1.12, 11.6, 9.4, 1.3, 11.8); P.kast(VA, 9.8, 1.12, 11.5, 10.3, 1.14, 11.9); P.toru(KO, 11.6, 1.12, 11.7, .14, .1, .18, 8);
        P.silt(C.mark, 12.9, 2.2, 8.46, 0, 1.2, 1.2); for (const [x, z] of [[13.6, 9.4], [13.8, 10.3], [13.2, 9]]) { P.toru(0xb8a070, x, 0, z, .35, .25, .7, 7); P.toru(TU, x, .7, z, .1, .14, .15, 6); K.ring(x, z, .35, 0, .9); }
        const jaam = K.inimene({ x: 10.4, z: 10.4, a: 0, nimi: 'postkontori ülem Aleksei', pose: 'seisab', jutt: ['hobuseid on 33, kõik väsinud', 'kiri jõuab Võrru homme. või sügisel', 'jaama ülem on tähtis mees. mina', 'reisija ootab, hobune sööb', 'pass ette! nali, muuseum on'], look: { top: 0x1e3a2a, hair: 0x7a5a3a, age: 48 } });
        nali(K, 'kiri', 9.6, 0, 13, 'Saada kiri', ['"ema, olen muuseumis. saada raha"', '"Torja võlgneb mulle kolm õlut"', '"opel on elus. enam-vähem"'], 60, 'saatsid posti teel kirja', () => hiljem(K, 2.8, () => G().say(jaam, 'tempel peal. TUMM', 2)), 1.4);
        P.kast(TU, -6.38, 1, 12.2, -6.32, 3.6, 17.8); P.nel(MA, [-6.3, 1.15, 17.6], [-6.3, 1.15, 12.4], [-6.3, 3.45, 12.4], [-6.3, 3.45, 17.6], [[C.kaart[0], C.kaart[1]], [C.kaart[2], C.kaart[1]], [C.kaart[2], C.kaart[3]], [C.kaart[0], C.kaart[3]]]);
        nali(K, 'kaart', -5.2, 0, 15, 'Uuri postiteid', ['Tartust Võrru siit läbi. vanasti ka', 'telefon pakuks teist teed', 'Põlvat pole kaardil. solvang'], 40, 'uurisid postiteid', null, 1.6);
        { const x = -1.2, z = 17.6; for (const dx of [-1, 1.1]) for (const s of [-1, 1]) P.ratas(TU, x + dx, .6, z + s * .9, .6, .1, 'z', 12); P.kast(0x1c3a2c, x - 1.2, .75, z - .75, x + 1.2, 1, z + .75); P.kast(0x1c3a2c, x - 1.2, 1, z + .68, x + 1.2, 2.4, z + .75); P.kast(0x1c3a2c, x - 1.2, 1, z - .75, x - 1.12, 2.4, z + .75); P.kast(0x1c3a2c, x + 1.12, 1, z - .75, x + 1.2, 2.4, z + .75); P.kast(MU, x - 1.3, 2.4, z - .85, x + 1.3, 2.52, z + .85); P.kast(0x8a2a24, x - 1.1, 1, z + .2, x + 1.1, 1.25, z + .68); P.kast(KO, x - .3, 1.4, z + .755, x + .3, 1.9, z + .77); tk(x - 1.3, z - .95, x + 1.3, z + .95, 0, 2.5);
          nali(K, 'toll', x, 0, z - 1.8, 'Istu postitõlda', ['KÜÜTI MIND TARTUSSE', 'vedrud on puust, tagumik teab', 'pilet kolm kopikat, õlu eraldi'], 70, 'sõitsid paigal postitõllas', () => poos(K, x, 1.22, z + .3, PI, 6, istub, .3, 3.2), 1.6); }
        { const x = -3.8, z = 10.4, HO = 0x7a4a2a; for (const [a, b] of [[-.8, -.3], [-.8, .3], [.7, -.3], [.7, .3]]) P.kast(HO, x + a, 0, z + b - .08, x + a + .16, .9, z + b + .08); P.kast(HO, x - 1, .85, z - .4, x + 1, 1.6, z + .4); P.kast(HO, x + .75, 1.4, z - .18, x + 1.15, 2.2, z + .18); P.kast(HO, x + .95, 1.95, z - .17, x + 1.6, 2.3, z + .17); P.kast(MU, x + .8, 2.2, z - .05, x + 1, 2.45, z + .05); P.kast(MU, x - 1.12, .8, z - .07, x - 1, 1.55, z + .07); P.kast(0xc8a860, x + 1.6, 0, z - .5, x + 2.4, .7, z + .5); tk(x - 1.2, z - .6, x + 2.4, z + .6, 0, 2);
          nali(K, 'hobu', x + .3, 0, z + 1.4, 'Paita postihobust', ['IHAHAA', 'ta on topis. ära räägi talle', 'vaatas mind nagu võlausaldaja'], 50, 'paitasid posti hobust', null, 1.5); }
        P.kast(PU, 12, .72, 17.4, 13.6, .8, 19); for (const [x, z] of [[12.1, 17.5], [13.4, 17.5], [12.1, 18.8], [13.4, 18.8]]) P.kast(TU, x, 0, z, x + .1, .72, z + .1); tk(12, 17.4, 13.6, 19, 0, .85); P.toru(KO, 12.8, .8, 18.2, .16, .2, .4, 8); P.toru(KO, 12.8, 1.2, 18.2, .08, .08, .18, 8);
        for (const z of [16.6, 19.8]) { P.kast(PU, 12, .42, z - .22, 13.6, .5, z + .22); for (const x of [12.1, 13.4]) P.kast(TU, x, 0, z - .2, x + .1, .42, z + .2); tk(12, z - .22, 13.6, z + .22, 0, .5); K.iste(12.8, z, z < 18 ? 0 : PI, { h: .5 }); }
        nali(K, 'tee', 11.3, 0, 18.2, 'Joo samovariteed', ['kuum. keel läks ära', 'reisija tee, kaks tundi tõmmanud', 'hobusele ei anta'], 40, 'jõid postijaamas teed', g => g.fx?.('gulp'), 1.3);
        P.kast(0x4a6a5a, 13.4, 0, 13.6, 14.6, 3.2, 15); P.kast(MU, 13.36, .5, 13.95, 13.4, 1.1, 14.65); tk(13.4, 13.6, 14.6, 15, 0, 3.2);
        P.silt(C.POSTIJAAM, 4, 3.3, 8.46, 0, 2.6, .36);
        K.inimene({ x: 12.8, z: 16.6, a: 0, nimi: 'reisija Liisa', pose: 'istub', jutt: ['ootan hobust 1863. aastast', 'kohver on raske, mees veel raskem', 'kas Võru on veel alles v', 'ära minu teed joo'], look: { top: 0x6a2a3a, hair: 0x4a2a1a, age: 31, female: 1 } });
        P.lopp(); K.valgus(0, 3.4, 15, 0xffe8c0, 9, 16); K.valgus(9, 3.4, 15, 0xffe8c0, 9, 16);
      } },
      teemaja: { h: 4, valgus: { taevas: 0xfff0d8, maa: 0x6a6058 }, tee(K) {
        pildid(K); const P = Pliiats(K), tk = (x0, z0, x1, z1, y0 = 0, y1 = 3) => K.takista(x0, y0, z0, x1, y1, z1), G = () => K.G;
        K.pind(24.9, -20.5, 35.5, 21.8, 0); const sein = (x0, z0, x1, z1) => { P.sein(MK, x1, z1, x0, z0, 0, 4); tk(Math.min(x0, x1) - .15, Math.min(z0, z1) - .15, Math.max(x0, x1) + .15, Math.max(z0, z1) + .15); };
        sein(24.9, 21.8, 35.5, 21.8); sein(35.5, -20.5, 24.9, -20.5); sein(35.5, 21.8, 35.5, -20.5); sein(24.9, -20.5, 24.9, 21.8);
        for (let i = 0; i < 12; i++) { const z = -20.5 + i * 3.525; P.nel(i % 2 ? 0x7a7268 : 0x827a70, [24.9, 0, z + 3.525], [35.5, 0, z + 3.525], [35.5, 0, z], [24.9, 0, z]); }
        P.nel(0x8a6a48, [24.9, 4, -20.5], [35.5, 4, -20.5], [35.5, 4, 21.8], [24.9, 4, 21.8]); for (let z = -18; z < 21; z += 4) P.kast(TU, 24.9, 3.7, z, 35.5, 4, z + .3);
        for (let z = -17; z <= 19; z += 4.5) { aken(P, 35.48, 1.3, z, -H2, 1.2, 1.2, 0xa85a44); if (Math.abs(z - 4) > 3) aken(P, 24.92, 1.3, z, H2, 1.2, 1.2, 0xa85a44); }
        uks(P, 24.96, 0, 4, H2, 2.2, 2.8); K.uks(25.1, 4, H2, { to: null, label: 'Mine õue', w: 2.2 });
        P.kast(PU, 30, 0, 18.2, 34.5, 1.05, 19); P.kast(TU, 29.9, 1.05, 18.1, 34.6, 1.12, 19.1); tk(29.9, 18.1, 34.6, 19.1, 0, 1.2); for (let i = 0; i < 6; i++) P.toru([0xc89040, 0x8a3a20, 0xe8d8a0][i % 3], 30.5 + i * .7, 1.12, 18.5, .22, .14, .14, 8);
        P.silt(C.TEEMAJA, 32.2, 2.9, 21.7, PI, 3.6, .5);
        const perenaine = K.inimene({ x: 32.2, z: 20.2, a: PI, nimi: 'perenaine Tiiu', pose: 'seisab', jutt: ['supp on kuum, saiake on soojem', 'maantee peal ei sööda, siin söödakse', 'tõllad on tagapool, ära supiga mine', 'kuuskümmend aastat tee-ehitajatele süüa'], look: { top: 0xd8d0c0, hair: 0xb0a090, age: 55, female: 1 } });
        const osta = (id, x, label, hind, utle, p, tegi) => K.tegu({ id, x, z: 17.2, r: 1.2, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(perenaine, 'raha enne, lusikas pärast', 2.2); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!K.o[id]) { K.o[id] = 1; g.add(p, tegi); } } });
        osta('supp', 31, 'Söö suppi (3 €)', 3, 'hernesupp. kõht laulab', 60, 'sõid teemajas hernesuppi'); osta('saiake', 33.4, 'Osta saiake (1 €)', 1, 'kaneeli on rohkem kui saia', 30, 'sõid teemaja saiakest');
        for (const [x, z] of [[27.6, 14], [32.4, 14], [27.6, 9.5], [32.4, 9.5]]) { K.asi('laud_ymar', x, z, 0, {}); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2, {}); } K.iste(x - .85, z, H2, { h: .45 }); }
        K.inimene({ x: 33.25, z: 14, a: -H2, nimi: 'ekskursant Ülle', pose: 'istub', jutt: ['buss läks ilma minuta', 'kolm tundi muuseumis, jalad surnud', 'see hernesupp päästis päeva'], look: { top: 0x3a7a8a, hair: 0x9a9a9a, glasses: 1, age: 67, female: 1 } });
        const vanker = (z, c, kate) => { const x = 31.4; for (const dz of [-1.1, 1.2]) for (const s of [-1, 1]) P.ratas(TU, x + s * 1, .6, z + dz, .6, .1, 'x', 12); P.kast(c, x - .85, .7, z - 1.5, x + .85, 1.15, z + 1.5); P.kast(0x8a2a24, x - .75, 1.15, z + .3, x + .75, 1.35, z + .9); P.kast(c, x - .85, 1.15, z + .9, x + .85, 2, z + 1.05); if (kate) { P.kast(MU, x - .95, 2.4, z - .2, x + .95, 2.5, z + 1.3); for (const s of [-.85, .78]) P.kast(MU, x + s, 1.15, z + 1.2, x + s + .07, 2.4, z + 1.27); } for (const s of [-.5, .44]) P.kast(PU, x + s, .7, z - 3, x + s + .06, .78, z - 1.5); tk(x - 1.2, z - 1.8, x + 1.2, z + 1.8, 0, 2.5); };
        vanker(-1.5, 0x1c2a44, 1); vanker(-8, 0x5a1e1e, 0);
        { const x = 31.4, z = -15; for (const s of [-1, 1]) { P.kast(TU, x + s * .7 - .05, 0, z - 1.5, x + s * .7 + .05, .1, z + 1.3); P.kast(TU, x + s * .7 - .05, .1, z - 1.6, x + s * .7 + .05, .7, z - 1.5); P.kast(TU, x + s * .7 - .05, .1, z - .8, x + s * .7 + .05, .5, z - .7); P.kast(TU, x + s * .7 - .05, .1, z + .8, x + s * .7 + .05, .5, z + .9); } P.kast(0x2a5a3a, x - .8, .5, z - 1, x + .8, .9, z + 1.2); P.kast(0x2a5a3a, x - .8, .9, z + 1.05, x + .8, 1.7, z + 1.2); tk(x - .9, z - 1.7, x + .9, z + 1.4, 0, 1.8); }
        nali(K, 'troska', 29.4, 0, -1.5, 'Istu troskasse', ['söör, kuhu sõidutan', 'hobune on lõunal. nädala', 'tunnen end parunina'], 70, 'mängisid tõllas parunit', () => poos(K, 31.4, 1.32, -.9, PI, 6, istub, .9, 3.5), 1.4);
        nali(K, 'kuljus', 29.4, 0, -8, 'Helista kuljuseid', ['KILIN KÕLIN', 'jõulud tulid kolm korda', 'perenaine vaatab kurjalt'], 30, 'kõlistasid kuljuseid', () => heli(K, 'klirin'), 1.4);
        nali(K, 'saan', 29.4, 0, -15, 'Uuri saani', ['talvel ilma pidurita. julged', 'vanaisal oli samasugune. vist', 'lund pole, saan ootab'], 30, 'uurisid vana saani', null, 1.4);
        P.lopp(); K.valgus(30, 3.4, 13, 0xffe0b0, 9, 18); K.valgus(30, 3.4, -6, 0xffe0b0, 9, 20);
      } },
      hall: { h: 6, valgus: { taevas: 0xeef4ff, maa: 0x70747a }, tee(K) {
        pildid(K); const P = Pliiats(K), tk = (x0, z0, x1, z1, y0 = 0, y1 = 3) => K.takista(x0, y0, z0, x1, y1, z1), G = () => K.G;
        K.pind(-41, 71.6, 8, 91.4, 0); const sein = (x0, z0, x1, z1) => { P.sein(0xc4ccd0, x1, z1, x0, z0, 0, 5.8); tk(Math.min(x0, x1) - .15, Math.min(z0, z1) - .15, Math.max(x0, x1) + .15, Math.max(z0, z1) + .15); };
        sein(-41, 91.4, 8, 91.4); sein(8, 71.6, -41, 71.6); sein(8, 91.4, 8, 71.6); sein(-41, 71.6, -41, 91.4);
        P.nel(0x74787a, [-41, 0, 91.4], [8, 0, 91.4], [8, 0, 71.6], [-41, 0, 71.6]); P.nel(0x8a9298, [-41, 5.8, 71.6], [8, 5.8, 71.6], [8, 5.8, 91.4], [-41, 5.8, 91.4]); for (let x = -38; x < 7; x += 6) { P.kast(0x5a6670, x, 5.45, 71.6, x + .25, 5.8, 91.4); P.kast(VA, x + 2.8, 5.7, 74, x + 3.2, 5.78, 89); }
        P.kast(KO, -41, .004, 80.3, 8, .012, 80.45); P.kast(KO, -41, .004, 83.3, 8, .012, 83.45);
        uks(P, -16, 0, 71.66, 0, 4, 3.6, 0x8a3a2a); K.uks(-16, 71.8, 0, { to: null, label: 'Mine välja', w: 4 });
        P.silt(C.MASINAHALL, -16, 4.6, 91.3, PI, 8, 1);
        const hoovel = (x, c) => { const z = 87.5; for (const [dx, r] of [[-2.6, .5], [1.2, .7], [2.6, .7]]) for (const s of [-1, 1]) P.ratas(MU, x + dx, r, z + s * 1, r, .35); P.kast(c, x - 2.9, 1, z - .18, x + .7, 1.3, z + .18); P.kast(c, x + .7, .8, z - .65, x + 3.1, 1.7, z + .65); P.kast(MU, x - 1.4, .2, z - 1.4, x - 1.2, .8, z + 1.4); P.kast(c, x - .1, 1.3, z - .6, x + 1.2, 1.4, z + .6); for (const a of [-.1, 1.15]) for (const s of [-.6, .55]) P.kast(MU, x + a, 1.4, z + s, x + a + .06, 2.6, z + s + .06); P.kast(c, x - .2, 2.6, z - .65, x + 1.3, 2.72, z + .65); tk(x - 3.2, z - 1.4, x + 3.2, z + 1.4); };
        hoovel(-36, RO); hoovel(-27, 0x3a5a8a); hoovel(-18, KO);
        nali(K, 'h1', -36, 0, 85, 'Uuri vana höövlit', ['värv on originaal. rooste ka', 'seda vedas hobune. hea hobune', 'tera kulus kruusateel'], 40, 'uurisid vana höövlit');
        nali(K, 'h2', -27, 0, 85, 'Loe silti', ['V-1, Eestis tehtud höövel', 'meie oma, sõber', 'keegi nokitses siin kaua'], 40, 'lugesid höövli silti');
        nali(K, 'h3', -18, 0, 85, 'Istu kollasesse masinasse', ['BRRRM. suu teeb mootorit', 'kangid on kõik valed', 'keegi ei näinud, et ma mängin'], 60, 'mängisid masinahallis', () => poos(K, -17.45, 1.75, 87.5, -H2, 6, roolib, .8, 4), 1.8);
        const auto = (x, z, c) => { for (const dx of [-1.1, 1.1]) for (const s of [-1, 1]) P.ratas(MU, x + dx, .36, z + s * .72, .36, .2); P.kast(c, x - 1.7, .45, z - .75, x + 1.7, 1, z + .75); P.kast(c, x - .7, 1, z - .7, x + .9, 1.6, z + .7); for (const s of [-.71, .71]) P.kast(0x8ab0c0, x - .55, 1.12, z + s - .02, x + .75, 1.5, z + s + .02); tk(x - 1.8, z - .85, x + 1.8, z + .85, 0, 1.7); };
        auto(-35, 76, 0x9ac0b0); auto(-29, 76, 0xd8a8a0); auto(-23, 76, 0xc8c8b0);
        for (const dx of [-.55, .55]) P.ratas(MU, -10 + dx, .32, 87.5, .32, .14); P.kast(0x8a2a24, -10.5, .45, 87.35, -9.5, .75, 87.65); P.kast(MU, -10.35, .75, 87.35, -9.8, .86, 87.65); P.kast(HA, -9.55, .3, 87.46, -9.48, 1.15, 87.54); P.kast(MU, -9.6, 1.1, 87.15, -9.5, 1.16, 87.85); tk(-10.9, 87.1, -9.1, 87.9, 0, 1.2);
        nali(K, 'auto', -29, 0, 77.8, 'Piilu vana auto sisse', ['istmed lõhnavad 1974. aasta järele', 'spidomeeter lubab sada. valetab', 'see roosa oleks mulle paras'], 40, 'piilusid vanasse autosse', null, 1.8);
        { const x = 0, z = 77; for (const dx of [-2.6, 2.6]) for (const s of [-1, 1]) P.ratas(MU, x + dx, .5, z + s * 1.15, .5, .3); P.kast(0xd8c890, x - 3.8, .6, z - 1.2, x + 3.8, 1.4, z + 1.2); P.kast(0x2a6a7a, x - 3.8, 2.3, z - 1.2, x + 3.8, 2.8, z + 1.2); for (let i = 0; i <= 6; i++) for (const s of [-1.2, 1.12]) P.kast(0xd8c890, x - 3.8 + i * 1.25, 1.4, z + s, x - 3.7 + i * 1.25, 2.3, z + s + .08); P.kast(0x8a2a24, x - 3, 1.4, z + .2, x + 3, 1.55, z + .9); tk(x - 3.9, z - 1.3, x + 3.9, z + 1.3, 0, 2.9);
          nali(K, 'liinib', x - 2, 0, z + 2.2, 'Sõida vana liinibussiga', ['PILETIKONTROLL', 'järgmine peatus: eilne päev', 'aken on lahti olnud 1981. aastast'], 60, 'sõitsid seisva bussiga', () => poos(K, x - 1, 1.55, z + .5, H2, 6, istub, .9, 4.5), 1.8); }
        P.kast(HA, -7, 0, 73.4, -2, .15, 74.6); P.nel(KO, [-7, .15, 74.55], [-3.6, .15, 74.55], [-3.6, .2, 74.55], [-7, .2, 74.55]); P.kast(0x8a2a24, -6, .5, 73.6, -5.2, .65, 74.4); P.kast(0x8a2a24, -6.15, .65, 73.6, -6, 1.5, 74.4); P.kast(HA, -5.8, .15, 73.9, -5.4, .5, 74.1); tk(-7, 73.4, -2, 74.6, 0, .7);
        nali(K, 'kelk', -5.6, 0, 76, 'Proovi turvavöö kelku', ['KOLKS. vöö päästis', 'kaheksa kilti tunnis tundub nagu sada', 'mul on nüüd uus kael'], 70, 'proovisid turvavöö kelku', () => { hiljem(K, 1.5, () => heli(K, 'klirin')); poos(K, -5.6, .65, 74, H2, 3, istub, .9, 3.5); }, 1.8);
        P.kast(HA, 6, 0, 85, 6.15, 2.2, 85.15); P.kast(MU, 5.85, 2.2, 84.85, 6.3, 3.4, 85.3); tk(5.9, 84.9, 6.25, 85.25, 0, 3.4);
        const tuled = [0xff3020, 0xffc020, 0x30e050].map((c, i) => { const m = new T.Mesh(new T.SphereGeometry(.14, 8, 6), new T.MeshBasicMaterial({ color: c })); m.position.set(6.07, 3.15 - i * .38, 84.84); K.g.add(m); K.lahti(m); return m; });
        let faas = 0; const naita = () => tuled.forEach((m, i) => m.scale.setScalar(i == faas ? 1.15 : .45)); naita();
        nali(K, 'foor', 6, 0, 83.6, 'Vajuta valgusfoori', ['roheline! mine', 'kollane. kiirusta', 'punane. oota nagu inimene'], 30, 'mängisid fooriga', (g, n) => { faas = [2, 1, 0][(n - 1) % 3]; naita(); heli(K, 'sammud'); }, 1.5);
        K.inimene({ x: -13, z: 75, a: -.4, nimi: 'giid Marten', pose: 'seisab', jutt: ['siin on höövleid rohkem kui sul sõpru', 'ära roni. no hea küll, roni', 'turvavöö kelk on rahva lemmik', 'vanim masin on peaaegu sajane', 'foor töötab, teda keegi ei kuula'], look: { top: 0xc03a2a, hair: 0x3a2a1a, age: 27 } });
        P.lopp(); K.valgus(-30, 5, 82, 0xf4f8ff, 14, 30); K.valgus(-12, 5, 82, 0xf4f8ff, 14, 30); K.valgus(2, 5, 80, 0xf4f8ff, 10, 24);
      } }
    }, tapp: []
  });
}
