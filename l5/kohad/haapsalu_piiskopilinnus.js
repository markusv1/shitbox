// Haapsalu piiskopilinnus: ruined ring wall, the convent house round its yard, the cathedral with its round baptistery and the White Lady's window, the watch tower one can go up. Frame: along the cathedral, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = -68548, OZ = 53650, A = -.219, CA = Math.cos(A), SA = Math.sin(A);
  const LUBI = 0xcfc5ab, KATUS = 0x93503c, PUU = 0x6b4a2e, TUME = 0x2e2a26, KULD = 0xc9a03a, VALGE = 0xefe9da;
  // ramparts [x0, z0, x1, z1]: the walls of the map with the paths and houses cut out
  const MYYR = [[-119.7,3.7,-108.1,3.2],[-109.2,-15.7,-106.5,27.3],[-106.5,27.3,-114.7,30.4],[-114.7,30.3,-117.5,34.5],[-117.6,34.6,-117.7,37.1],[-117.7,37,-115.5,42.2],[-115.5,42.2,-112.4,43.8],[-112.4,44,-107.2,44.3],[-107.2,44.2,-105,67.3],[-105.1,67.4,-104.8,97.4],[-12,108.3,-71,107.8],[-76.9,107.5,-103.5,108.7],[-109,-34.1,-76,-34.4],[-76,-34.4,-75.6,-38.2],[-75.6,-38.1,-70.2,-37.8],[-70.2,-37.8,-70.1,-34.6],[127.6,-13.7,127.5,-8.4],[127.4,-8.4,125.6,-8.4],[125.5,-8.4,121.7,4.4],[121.7,4.3,110.8,33.5],[110.7,33.5,114.2,35.3],[114.3,35.2,114.5,39],[114.4,39,111.8,41.1],[111.9,41.2,107.9,40.6],[107.8,40.6,98.7,71.3],[97.4,77.9,97.2,83.8],[23,109.3,-12,108.4],[56.8,-52.3,70.2,-45.4],[70.2,-45.4,96.1,-29.5],[96.1,-29.6,122.1,-13.8],[122,-13.8,127.5,-13.7],[19.9,-33.1,35.9,-45.9],[-70.1,-34.5,-21.8,-33.3],[97.1,83.8,99.6,106],[99.6,106,105.5,104.8],[105.6,104.7,106.9,113.7],[106.9,113.8,100.5,115],[100.5,115,99.2,110.1],[93.7,109.9,58,110.3],[57.9,110.3,22.9,109.4]];
  const KONVENT = [[-21,13.7],[-21.1,-2],[-23.5,-9.5],[-21.9,-33.2],[19.8,-33.1],[19.9,4.3],[9,4.3],[9.2,-18.4],[-7.2,-18.6],[-11,-16],[-11.3,13.8]];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 192), uks: cell(64, 0, 128, 192), roos: cell(192, 0, 128, 128), maal: cell(320, 0, 112, 160), vaip: cell(432, 0, 80, 160), silt: cell(0, 192, 320, 64), latt: cell(320, 192, 128, 64), tahvel: cell(0, 256, 256, 96) };
  let MA, MK, MV;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#8d8368', 0, 0, 512, 512);
      const kaar = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w * .7); g.quadraticCurveTo(x, y + w * .2, x + w / 2, y); g.quadraticCurveTo(x + w, y + w * .2, x + w, y + w * .7); g.lineTo(x + w, y + h); g.fill(); };
      F('#bfb59a', 0, 0, 64, 192); kaar(6, 6, 52, 182, '#26303a'); for (let j = 0; j < 12; j++) for (let i = 0; i < 3; i++) F(['#33414c', '#3d5058', '#2b3640'][(r() * 3) | 0], 11 + i * 15, 42 + j * 12, 13, 10);
      F('#cfc5ab', 64, 0, 128, 192); kaar(70, 8, 116, 184, '#9c9278'); kaar(80, 24, 96, 168, '#5a3a24'); for (let i = 1; i < 6; i++) F('#3d2614', 80 + i * 16, 56, 2, 136); for (const y of [90, 150]) F('#222', 82, y, 92, 4); F('#c9a03a', 116, 122, 6, 10);
      F('#cfc5ab', 192, 0, 128, 128); g.save(); g.translate(256, 64); g.fillStyle = '#9c9278'; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.fill(); g.fillStyle = '#222b36'; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { g.rotate(PI / 6); g.fillStyle = ['#8a2a30', '#2c4a6e', '#b98a2c'][i % 3]; g.beginPath(); g.ellipse(0, -34, 9, 17, 0, 0, 7); g.fill(); F('#cfc5ab', -2, -54, 4, 54); } g.fillStyle = '#cfc5ab'; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); g.restore();
      F('#7a5c24', 320, 0, 112, 160); F('#22304a', 326, 6, 100, 148); F('#d8b050', 372, 30, 8, 100); F('#d8b050', 348, 56, 56, 8); F('#3a5a3a', 326, 122, 100, 32);
      F('#7a2430', 432, 0, 80, 160); F('#d8b050', 436, 0, 4, 160); F('#d8b050', 504, 0, 4, 160); for (let j = 0; j < 4; j++) t(472, 25 + j * 36, 60, '✚', 24, '#d8b050');
      F('#4a3220', 0, 192, 320, 64); t(160, 225, 300, 'PIISKOPILINNUS', 34, '#f0dca0');
      F('#26303a', 320, 192, 128, 64); for (let i = -4; i < 12; i++) { g.strokeStyle = '#8d8368'; g.lineWidth = 3; g.beginPath(); g.moveTo(320 + i * 16, 192); g.lineTo(384 + i * 16, 256); g.moveTo(384 + i * 16, 192); g.lineTo(320 + i * 16, 256); g.stroke(); }
      F('#e8dfc4', 0, 256, 256, 96); ['EHITATUD 13. SAJANDIL', 'PIISKOP ELAS SIIN', 'MÜÜRI ÄÄRES ÄRA KUSE'].forEach((q, i) => t(128, 278 + i * 26, 240, q, 18, '#3a2a1c'));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
    MK = K.tex(256, 256, g => { g.fillStyle = '#8f8670'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 18; j++) { let x = -r() * 20; while (x < 256) { const w = 16 + r() * 34, v = r(), c = v < .12 ? [178, 154, 120] : v < .45 ? [190, 182, 158] : [210, 202, 178], q = r() * 22 - 11; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; const y = j * 14.2 + r() * 2; g.fillRect(x, y, w - 2, 12); if (x + w > 256) g.fillRect(x - 256, y, w - 2, 12); x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.side = T.FrontSide;
    MV = K.tex(128, 256, g => { g.clearRect(0, 0, 128, 256); g.fillStyle = 'rgba(235,245,255,.92)'; g.beginPath(); g.arc(64, 46, 22, 0, 7); g.fill(); g.beginPath(); g.moveTo(46, 36); g.quadraticCurveTo(20, 130, 34, 150); g.lineTo(50, 90); g.fill(); g.beginPath(); g.moveTo(50, 66); g.quadraticCurveTo(64, 74, 78, 66); g.lineTo(88, 130); g.quadraticCurveTo(100, 210, 112, 250); g.lineTo(16, 250); g.quadraticCurveTo(30, 200, 40, 130); g.fill(); g.fillStyle = 'rgba(70,90,130,.75)'; for (const x of [56, 72]) { g.beginPath(); g.arc(x, 44, 3.5, 0, 7); g.fill(); } }, { transparent: true });
    MV.transparent = true; MV.depthWrite = false; MV.emissive = new T.Color(0x8899bb); MV.emissiveMap = MV.map;
  };
  // wall of stone seen from where x0 -> x1 runs to the right
  const sein = (P, x0, z0, x1, z1, y0, y1, y2 = y1) => { const L = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(MK, [x0, y0, z0], [x1, y0, z1], [x1, y2, z1], [x0, y1, z0], [[0, y0 / 4], [L, y0 / 4], [L, y2 / 4], [0, y1 / 4]]); };
  const plokk = (P, x0, y0, z0, x1, y1, z1, lagi = LUBI) => { sein(P, x0, z1, x1, z1, y0, y1); sein(P, x1, z0, x0, z0, y0, y1); sein(P, x1, z1, x1, z0, y0, y1); sein(P, x0, z0, x0, z1, y0, y1); P.nel(lagi, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  // flat picture on a wall that looks at a
  const pilt = (P, u, x, y, z, a, w, h, m = MA) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2, ox = Math.sin(a) * .06, oz = Math.cos(a) * .06; P.nel(m, [x - c + ox, y, z + s + oz], [x + c + ox, y, z - s + oz], [x + c + ox, y + h, z - s + oz], [x - c + ox, y + h, z + s + oz], u); };
  const silinder = (P, cx, cz, r, y0, y1, n, m) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2; sein(P, cx + Math.sin(a) * r, cz + Math.cos(a) * r, cx + Math.sin(b) * r, cz + Math.cos(b) * r, y0, y1); } };
  // gable roof over a box, ridge along x (or z)
  const katus = (P, x0, z0, x1, z1, y, h, telg = 0, m = KATUS) => {
    if (!telg) { const c = (z0 + z1) / 2; P.nel(m, [x0, y, z1], [x1, y, z1], [x1, y + h, c], [x0, y + h, c]); P.nel(m, [x1, y, z0], [x0, y, z0], [x0, y + h, c], [x1, y + h, c]); P.kolm(MK, [x1, y, z1], [x1, y, z0], [x1, y + h, c]); P.kolm(MK, [x0, y, z0], [x0, y, z1], [x0, y + h, c]); }
    else { const c = (x0 + x1) / 2; P.nel(m, [x1, y, z1], [x1, y, z0], [c, y + h, z0], [c, y + h, z1]); P.nel(m, [x0, y, z0], [x0, y, z1], [c, y + h, z1], [c, y + h, z0]); P.kolm(MK, [x0, y, z1], [x1, y, z1], [c, y + h, z1]); P.kolm(MK, [x1, y, z0], [x0, y, z0], [c, y + h, z0]); }
  };
  const linnas = (x, z) => [OX + x * CA + z * SA, OZ - x * SA + z * CA];
  const maa = (x, z) => { const [X, Z] = linnas(x, z), y0 = World.ground(OX, OZ); return World.ground(X, Z) - y0; };
  const myyrid = (K, P, lahe) => {
    let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [x0, z0, x1, z1] of MYYR) {
      const L = Math.hypot(x1 - x0, z1 - z0); if (L < 1) continue; const ux = (x1 - x0) / L, uz = (z1 - z0) / L, n = Math.max(1, Math.round(L / (lahe ? 4 : 30))), nx = -uz * .8, nz = ux * .8; let h0 = 5 + r() * 2;
      for (let i = 0; i < n; i++) {
        const ax = x0 + ux * L * i / n, az = z0 + uz * L * i / n, bx = x0 + ux * L * (i + 1) / n, bz = z0 + uz * L * (i + 1) / n, y = maa((ax + bx) / 2, (az + bz) / 2), h1 = 4.4 + r() * 2.8, a = y + h0, b = y + h1;
        sein(P, ax + nx, az + nz, bx + nx, bz + nz, y - 1.2, a, b); sein(P, bx - nx, bz - nz, ax - nx, az - nz, y - 1.2, b, a);
        P.nel(LUBI, [ax + nx, a, az + nz], [bx + nx, b, bz + nz], [bx - nx, b, bz - nz], [ax - nx, a, az - nz]);
        if (!i) sein(P, ax - nx, az - nz, ax + nx, az + nz, y - 1.2, a); if (i == n - 1) sein(P, bx + nx, bz + nz, bx - nx, bz - nz, y - 1.2, b);
        if (lahe) K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(-uz, ux), L / n / 2, .8, y - 1.5, y + 4.4, null);
        h0 = h1;
      }
    }
  };
  const TX = -24, TZ = -5.4;
  const torn = (P, lahe) => {
    silinder(P, TX, TZ, 4.3, -1, 22, 12, MK);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, x = TX + Math.sin(a) * 4, z = TZ + Math.cos(a) * 4; P.toru(LUBI, x, 22, z, .3, .3, 4.6, 6); }
    P.toru(LUBI, TX, 26.6, TZ, 4.6, 4.6, .5, 12); P.toru(KATUS, TX, 27.1, TZ, 4.9, 0, 8.6, 12); P.toru(TUME, TX, 35.5, TZ, .1, .1, 2.6, 5); P.kast(KULD, TX, 37.2, TZ - .05, TX + 1.3, 37.9, TZ + .05);
    if (!lahe) return;
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, p = t => [TX + Math.sin(t) * 4.3, TZ + Math.cos(t) * 4.3], q = t => [TX + Math.sin(t) * 3.95, TZ + Math.cos(t) * 3.95], [ax, az] = p(a), [bx, bz] = p(b), [cx, cz] = q(a), [dx, dz] = q(b); sein(P, ax, az, bx, bz, 22, 23.1); sein(P, dx, dz, cx, cz, 22, 23.1); P.nel(LUBI, [ax, 23.1, az], [bx, 23.1, bz], [dx, 23.1, dz], [cx, 23.1, cz]); P.kolm(0x8a6a48, [TX, 22, TZ], [ax, 22, az], [bx, 22, bz]); }
    for (const [y, a] of [[6, -H2], [12, -H2], [17, -H2], [9, PI], [15, 0]]) pilt(P, C.aken, TX + Math.sin(a) * 4.18, y, TZ + Math.cos(a) * 4.18, a, .7, 2);
  };
  const konvent = (P, lahe) => {
    for (let i = 0; i < KONVENT.length; i++) {
      const [ax, az] = KONVENT[i], [bx, bz] = KONVENT[(i + 1) % KONVENT.length]; sein(P, bx, bz, ax, az, -1.2, 9);
      if (!lahe) continue; const L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bz - az, -(bx - ax)), n = Math.floor(L / 4.2);
      for (let j = 0; j < n; j++) { const k = (j + .5) / n, x = ax + (bx - ax) * k, z = az + (bz - az) * k; if (Math.hypot(x - 1, z + 18.5) < 3 || x < -20 && z > -11 && z < 0) continue; for (const [y, h] of [[1.3, 2], [5.3, 2.4]]) pilt(P, C.aken, x, y, z, a, 1, h); }
    }
    katus(P, -22.3, -33.5, -10.6, 13.6, 9, 4.6, 1); katus(P, -10.6, -33.5, 9, -18.2, 9, 4.6); katus(P, 9, -33.5, 20.2, 4.6, 9, 4.6, 1);
    P.nel(LUBI, [-11.3, 8.9, 13.8], [-7, 8.9, 13.8], [-7, 8.9, -16], [-11.3, 8.9, -16]);
  };
  const kirik = (P, lahe) => {
    // nave, steep roof, the gables east and west
    for (const [a, b, c, d] of [[-21, 31.5, -.9, 31.5], [11.7, 31.5, 20, 31.5], [20, 13.6, -21, 13.6], [20, 31.5, 20, 13.6], [-21, 13.6, -21, 31.5]]) sein(P, a, b, c, d, -1.2, 13.5);
    sein(P, -.9, 31.5, 11.7, 31.5, 8, 13.5); katus(P, -21, 13.6, 20, 31.5, 13.5, 10.5);
    // low annexes by the east end
    for (const [x0, z0, x1, z1] of [[6.9, 7.5, 20, 13.6], [11.7, 31.5, 20, 42.9]]) { plokk(P, x0, -1.2, z0, x1, 7.5, z1); katus(P, x0, z0, x1, z1, 7.5, 2.8, z1 > 40 ? 1 : 0); }
    // the round baptistery with its cone
    silinder(P, 5, 35, 5.7, -1.2, 11, 14, MK); P.toru(KATUS, 5, 11, 35, 6.3, 0, 7, 14); P.toru(KULD, 5, 17.8, 35, .15, .15, 1.2, 5);
    if (!lahe) return;
    for (const x of [-20.6, -12, -3, 6.5]) for (const [z, k] of [[13.6, -1], [31.5, 1]]) { if (k > 0 && x > -1) continue; plokk(P, x - .5, -1.2, Math.min(z, z + k * 1.1), x + .5, 10, Math.max(z, z + k * 1.1)); }
    for (const x of [-16.3, -7.5, 1.5]) pilt(P, C.aken, x, 3, 13.6, PI, 2, 8);
    for (const x of [-16.3, -7.5, 14.5]) pilt(P, C.aken, x, 3, 31.5, 0, 2, 8);
    for (const z of [18, 27]) pilt(P, C.aken, 20, 3, z, H2, 2, 8);
    pilt(P, C.uks, -21, 0, 22.55, -H2, 3.6, 5); pilt(P, C.roos, -21, 7, 22.55, -H2, 6, 6); pilt(P, C.uks, 16.6, 0, 7.5, PI, 2, 3.2);
    pilt(P, C.aken, -21, 16, 22.55, -H2, .9, 3.5);
    for (const a of [-1.1, -.22, .66]) pilt(P, C.aken, 5 + Math.sin(a) * 5.58, 2.2, 35 + Math.cos(a) * 5.58, a, 1.3, 5.2);
    P.kast(TUME, -21.3, 24, 22.45, -21.1, 26, 22.65); P.kast(TUME, -21.3, 25.1, 21.95, -21.1, 25.35, 23.15);
  };
  // she comes slowly and goes slowly: no flashing
  const daam = (K, x, y, z, a, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), MV.clone()); m.material.opacity = 0; m.visible = false; m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); K.lahti(m); return m; };
  const paista = (m, k) => { m.material.opacity += (k - m.material.opacity) * .03; m.visible = m.material.opacity > .02; };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .8);
  const uuh = (K, v = .5) => K.G?.varu?.helid?.mangi('daam', null, null, v, { f: (t, o, k) => { for (const [f, d] of [[523, 0], [587, 1.2], [494, 2.4]]) k.tone('sine', f, f * .97, 1.6, .12, t + d, o, .4); }, dur: 5 });
  const modu = (K, x, y, z) => K.tegu({ id: 'modu', x, z, y, r: 1.8, label: 'Osta mõdu', fn: () => { const G = K.G; if (G.who == 'habe') return G.say(G.P, 'teeme parem shotte', 2.4); if (G.item[G.S.hand]) return G.say(G.P, 'käed on täis', 2); if (!G.maksa(3)) return G.say(G.P, 'raha on otsas', 2); G.item.modu ||= { n: 'kruus mõdu', joob: 6, make: () => { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.07, .06, .17, 8), K.mat(0x8a5a30), 0, .04, 0, g); World.mesh(new T.CylinderGeometry(.072, .072, .03, 8), K.mat(0xf4ecd0), 0, .14, 0, g); return g; } }; G.take('modu'); G.say(G.P, 'piiskopi enda retsept', 2.4); heli(K, 'klirin'); } });

  Koht({
    id: 'haapsalu_piiskopilinnus', nimi: 'Haapsalu piiskopilinnus', x: OX, z: OZ, a: A, r: 62, kaugus: 420, etak: [198400, 6944584], takso: [-68520, 53563, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G;
      konvent(P, 1); kirik(P, 1); torn(P, 1); myyrid(K, P, 1);
      // solid: convent ranges, church, baptistery, tower
      K.takista(-21.9, -2, -33.2, -11, 9, 13.6); K.takista(-11, -2, -33.2, 9.2, 9, -18.6); K.takista(9, -2, -33.2, 20, 9, 4.3); K.takista(-21, -2, 13.6, 20, 12, 31.5); K.takista(6.9, -2, 7.5, 20, 8, 13.6); K.takista(11.7, -2, 31.5, 20, 8, 42.9);
      K.ring(5, 35, 5.6, -2, 10); K.ring(TX, TZ, 4.2, -2, 21.6);
      for (const x of [-20.6, -12, -3, 6.5]) K.takista(x - .5, -2, 12.5, x + .5, 8, 13.6); for (const x of [-20.6, -12, -3]) K.takista(x - .5, -2, 31.5, x + .5, 8, 32.6);
      // the top of the tower
      K.pind(TX - 3, TZ - 3, TX + 3, TZ + 3, 22);
      for (const [a, b, c, d] of [[-3.4, -3.4, -2.9, 3.4], [2.9, -3.4, 3.4, 3.4], [-3, -3.4, 3, -2.9], [-3, 2.9, 3, 3.4]]) K.takista(TX + a, 21.8, TZ + b, TX + c, 24.5, TZ + d);
      const vii = (x, z, a, y) => { const g = G(), c = g.koht(K, x, z, a, y); g.P.p.set(c.x, c.y + .1, c.z); g.P.face = c.face; g.cv.yaw = c.face; g.P.v.set(0, 0, 0); heli(K, 'sammud'); };
      K.tegu({ id: 'torni', x: TX - 5.2, z: TZ, r: 1.8, label: 'Mine vahitorni', fn: () => { vii(TX, TZ, -H2, 22); if (!K.o.torn) { K.o.torn = 1; G().add(120, 'ronisid piiskopi vahitorni'); } G().say(G().P, '29 meetrit. jalad värisevad', 2.6); } });
      K.tegu({ id: 'alla', x: TX + 1.5, z: TZ, y: 22, r: 1.6, label: 'Mine alla', fn: () => vii(TX - 5.4, TZ, -H2, maa(TX - 5.4, TZ)) });
      let naha = 0; K.tegu({ id: 'vaata', x: TX - 1.5, z: TZ, y: 22, r: 1.6, label: 'Vaata kaugele', fn: () => { const g = G(); g.say(g.P, ['näe, meri. ja veel meri', 'seal on minu opel v', 'Hiiumaa paistab. vist', 'kõik katused on punased'][naha++ % 4], 2.4); } });
      plokk(P, TX - 5.4, maa(TX - 5.4, TZ) - .5, TZ + 1.1, TX - 4.4, maa(TX - 5.4, TZ) + .1, TZ + 2);
      // the doors
      pilt(P, C.uks, 1, 0, -18.55, 0, 2.2, 3.4); pilt(P, C.silt, 1, 3.6, -18.5, 0, 4.4, .9);
      K.uks(1, -18.4, 0, { to: 'muuseum', label: 'Mine muuseumi', w: 2 });
      K.uks(-21.1, 22.55, -H2, { to: 'kirik', label: 'Astu toomkirikusse', w: 2.6 });
      K.uks(16.6, 7.4, PI, { to: 'kirik', label: 'Astu toomkirikusse', w: 2 });
      // the White Lady's window, on the south side of the baptistery
      const a = -.22, wx = 5 + Math.sin(a) * 5.75, wz = 35 + Math.cos(a) * 5.75, d = daam(K, wx, 4.2, wz, a, 1.2, 2.6); let kuni = 0;
      K.tegu({ id: 'daam', x: wx - .8, z: wz + 3.5, r: 3, label: 'Oota valget daami', fn: () => { kuni = 14; uuh(K); const g = G(); g.say(g.P, 'augustis täiskuu. või siis praegu', 2.4); hiljem(K, 4, () => { g.say(g.P, 'AKNAS ON KEEGI', 2.4); if (!K.o.daam) { K.o.daam = 1; g.add(150, 'nägid Valget daami'); } }); } });
      pilt(P, C.tahvel, 11.7, 1, 37.5, -H2, 2.8, 1.1);
      // the yard: mead stall, barrels, benches, a cannon, the sign
      const y0 = maa(0, -8); P.kast(PUU, -6.6, y0 - .4, -10.4, -4.4, y0 + 1, -9.6); for (const x of [-6.6, -4.5]) P.kast(PUU, x, y0, -10.6, x + .12, y0 + 2.4, -10.48); katus(P, -7, -11.4, -4, -9.2, y0 + 2.4, .7, 0, 0x8a2430); K.takista(-6.6, -2, -10.4, -4.4, y0 + 1, -9.6);
      modu(K, -5.5, y0, -8.8);
      const m = K.inimene({ x: -5.5, z: -11.2, y: y0, a: 0, nimi: 'mõdumüüja Malle', jutt: ['mõdu, kolm eurot, munk tegi', 'piiskop võttis alati kaks', 'müüri külge ei pissita', 'valge daam ei maksa kunagi'], look: { top: 0x6a2a2a, hair: 0xb07a3a, age: 46, female: 1 } });
      for (const [x, z, k] of [[5.5, -13, 1], [5.5, -7, 1], [-4, 2.5, -1]]) { const y = maa(x, z); P.kast(0x9a7248, x - .3, y + .38, z - 1, x + .3, y + .46, z + 1); P.kast(0x9a7248, x + k * .28, y + .46, z - 1, x + k * .36, y + 1.05, z + 1); for (const q of [-.85, .85]) P.kast(TUME, x - .25, y - .2, z + q - .06, x + .25, y + .38, z + q + .06); K.takista(x - .32, -2, z - 1, x + .36, y + .46, z + 1); K.iste(x, z, -k * H2, { h: y + .46 }); }
      K.asi('tynn', -7.6, -10, 0, { y: y0 }); K.asi('tynn', -8.2, -9, 0, { y: y0 });
      for (const [x, z, q] of [[-33, 6, -1], [-33, -20, -2]]) { const y = maa(x, z); P.kast(PUU, x - .7, y, z - .5, x + .7, y + .7, z + .5); P.kast(TUME, x - 1.7, y + .7, z - .22, x + .4, y + 1.12, z + .22); K.takista(x - 1.7, y - 1, z - .5, x + .7, y + 1.2, z + .5); }
      K.tegu({ id: 'suurtykk', x: -33, z: 7.4, r: 2, label: 'Tulista suurtükki', fn: () => { const g = G(); g.say(g.P, 'PAUH', 2); heli(K, 'romu'); hiljem(K, 1.6, () => g.say(g.P, K.pick(['see oli ainult suuga', 'piiskop ärkas üles', 'kajakad lahkusid linnast']), 2.4)); } });
      const ys = maa(27, -5); for (const z of [-6.7, -3.3]) P.kast(PUU, 26.9, ys - .5, z, 27.1, ys + 2.3, z + .12); P.kast(PUU, 26.9, ys + 1.4, -6.7, 27.06, ys + 2.3, -3.2); pilt(P, C.silt, 27.1, ys + 1.5, -4.95, H2, 3.4, .7); K.takista(26.9, -3, -6.7, 27.1, ys + 2.3, -3.2);
      P.lopp();
      const taat = K.inimene({ x: -27, z: 22.5, y: maa(-27, 22.5), a: -H2, nimi: 'kellamees Kaarel', jutt: ['see on Läänemaa suurim kirik', 'aken on ümmargune, meelega', 'daam käib augustis, mina aasta ringi', 'vahitorni trepp on tasuta'], look: { top: 0x3a3a48, hair: 0xd8d8d8, age: 70 } });
      // at night somebody walks across the yard
      const kummitus = daam(K, 0, 1.6, -2, 0, 1.1, 2.2);
      K.tick((dt, t) => { kuni = Math.max(0, kuni - dt); paista(d, kuni > 0 && kuni < 12 ? 1 : 0); const oo = (World.paevas ?? 1) < .25; paista(kummitus, oo && Math.sin(t * .11) > .2 ? .6 : 0); kummitus.position.set(Math.sin(t * .07) * 6, y0 + 1.4 + Math.sin(t * .8) * .15, -3 + Math.cos(t * .05) * 8); MA.emissiveIntensity = .06 + (1 - (World.paevas ?? 1)) * .5; });
    },
    kauge(K) { World.ground(OX, OZ); pildid(K); const P = Pliiats(K); konvent(P, 0); kirik(P, 0); torn(P, 0); P.lopp(); },
    sees: {
      muuseum: { h: 5.2, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -20, x1 = 18, z0 = -31.6, z1 = -18.9, H = 5;
        K.pind(x0, z0, x1, z1, 0); for (const [a, b, c, d] of [[x0 - .4, z0 - .4, x1 + .4, z0], [x0 - .4, z1, x1 + .4, z1 + .4], [x0 - .4, z0, x0, z1], [x1, z0, x1 + .4, z1]]) K.takista(a, 0, b, c, H, d);
        for (let i = 0; i < 19; i++) for (let j = 0; j < 6; j++) { const x = x0 + i * 2, z = z0 + j * 2.117; P.nel((i + j) % 2 ? 0x8d8372 : 0x7b7263, [x, 0, z + 2.117], [x + 2, 0, z + 2.117], [x + 2, 0, z], [x, 0, z]); }
        sein(P, x0, z0, x1, z0, 0, H); sein(P, x1, z1, x0, z1, 0, H); sein(P, x0, z1, x0, z0, 0, H); sein(P, x1, z0, x1, z1, 0, H);
        P.nel(VALGE, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]); for (let x = x0 + 6; x < x1; x += 7.4) { P.kast(LUBI, x - .25, H - .5, z0, x + .25, H, z1); for (const z of [z0 + .15, z1 - .15]) P.kast(LUBI, x - .25, 0, z - .15, x + .25, H - .5, z + .15); }
        pilt(P, C.uks, 1, 0, z1, PI, 2.2, 3.2); K.uks(1, z1 - .1, PI, { to: null, label: 'Mine õue', w: 2 });
        for (const x of [-16, -9, -2, 6, 13]) pilt(P, C.latt, x, 2.4, z0, 0, 1.6, 1.4); for (const x of [-13, -6, 9]) pilt(P, C.vaip, x, 1.3, z0, 0, 1.4, 2.8);
        pilt(P, C.tahvel, -5, 1.3, z1, PI, 3, 1.2); pilt(P, C.maal, x1, 1.4, -25, -H2, 1.8, 2.6);
        // model of the whole castle on a table
        P.kast(PUU, -8, 0, -26.5, -4, .9, -23.5); P.kast(0x5a7a3a, -7.8, .9, -26.3, -4.2, .93, -23.7); for (const [a, b, c, d, h] of [[-7.6, -26.1, -4.4, -26, .18], [-7.6, -24, -4.4, -23.9, .18], [-7.6, -26, -7.5, -24, .18], [-4.5, -26, -4.4, -24, .18], [-6.5, -25.6, -5.5, -25.1, .28], [-6.6, -24.9, -5.4, -24.5, .4], [-6.75, -25.4, -6.55, -25.2, .75]]) { P.kast(LUBI, a, .93, b, c, .93 + h, d); if (h > .2) P.kast(KATUS, a, .93 + h, b, c, 1.03 + h, d); } K.takista(-8, 0, -26.5, -4, 1.2, -23.5);
        // armour, the bishop's chair, the mitre, a chest
        const raud = (x, z) => { P.toru(TUME, x, 0, z, .45, .45, .15, 8); for (const d of [-.14, .14]) P.kast(0x9aa2aa, x + d - .08, .15, z - .08, x + d + .08, 1, z + .08); P.toru(0xaab2ba, x, 1, z, .26, .34, .7, 8); for (const d of [-.42, .42]) P.kast(0x9aa2aa, x + d - .07, .95, z - .07, x + d + .07, 1.65, z + .07); P.toru(0xb8c0c8, x, 1.72, z, .18, .16, .34, 8); P.kast(TUME, x - .12, 1.9, z + .12, x + .12, 1.95, z + .19); P.toru(0x8a2430, x, 2.06, z, .06, 0, .35, 5); K.ring(x, z, .45, 0, 2.2); };
        raud(-12, -30.6); raud(-9, -30.6);
        P.kast(0x5a2430, -18.8, 0, -26.2, -17.6, .45, -24.8); P.kast(PUU, -19.2, 0, -26.3, -18.8, 2.4, -24.7); for (const z of [-26.35, -24.8]) P.kast(PUU, -18.8, 0, z, -17.7, .85, z + .15); P.toru(KULD, -19, 2.4, -25.5, .2, 0, .5, 4); K.takista(-19.2, 0, -26.3, -18.8, 2.4, -24.7);
        K.iste(-18.2, -25.5, H2, { h: .45 });
        K.asi('vitriin', 8, -30.2, 0); K.takista(12, 0, -31, 13, 1.1, -29.8); P.kast(LUBI, 12, 0, -31, 13, 1.1, -29.8); P.toru(VALGE, 12.5, 1.1, -30.4, .22, .26, .3, 4); P.toru(VALGE, 12.5, 1.4, -30.4, .26, 0, .4, 4); P.toru(KULD, 12.5, 1.25, -30.4, .27, .27, .07, 4);
        K.asi('tynn', 16.8, -20.2, 0); K.asi('tynn', 17, -21.6, 0); K.asi('baarilett', 14.4, -20.8, PI, { w: 2 }); modu(K, 14.4, 0, -22);
        const tk2 = (a, b, c, d) => K.takista(a, 0, b, c, .46, d); for (const x of [6, -14]) { P.kast(PUU, x - 1, .38, -20.3, x + 1, .46, -19.7); for (const q of [-.85, .85]) P.kast(TUME, x + q - .06, 0, -20.25, x + q + .06, .38, -19.75); tk2(x - 1, -20.3, x + 1, -19.7); K.iste(x, -20, PI, { h: .46 }); }
        P.lopp(); K.valgus(-12, 4, -25, 0xffdfae, 8, 16); K.valgus(3, 4, -25, 0xffe8c4, 8, 16); K.valgus(13, 3.5, -23, 0xffd7a0, 6, 10);
        const giid = K.inimene({ x: 2.6, z: -27, a: 0, nimi: 'giid Gerda', jutt: ['piiskop valitses saari ja Läänemaad', 'makett on päris. peaaegu', 'raudrüü sees pole kedagi. vist', 'kuldmütsi ei tohi proovida', 'valge daam müüriti seina. armastuse pärast'], look: { top: 0x2f4a3a, hair: 0x8a5a2a, glasses: 1, age: 38, female: 1 } });
        K.inimene({ x: 14.4, z: -19.8, a: PI, nimi: 'mõdumees Priidik', jutt: ['keldrist toodud, vanem kui sina', 'võta, rüütlid võtsid ka'], look: { top: 0x5a4a2a, hair: 0x4a3020, age: 52 } });
        K.tegu({ id: 'myts', x: 12.5, z: -28.9, r: 1.5, label: 'Proovi piiskopi mütsi', fn: () => { const g = G(); g.say(g.P, 'olen nüüd piiskop', 2.2); hiljem(K, 2, () => g.say(giid, 'PANE TAGASI', 2)); if (!o.myts) { o.myts = 1; g.add(60, 'olid korraks piiskop'); } } });
        K.tegu({ id: 'makett', x: -6, z: -22.6, r: 1.6, label: 'Uuri maketti', fn: () => { const g = G(); g.say(g.P, K.pick(['mina olen see täpp seal', 'vahitorn on pöidlapikkune', 'parkimist polnud ka siis']), 2.4); } });
        K.tegu({ id: 'raud', x: -10.5, z: -29.4, r: 1.7, label: 'Koputa raudrüüd', fn: () => { const g = G(); heli(K, 'klirin'); g.say(g.P, 'kas keegi on kodus', 2); hiljem(K, 2.2, () => g.say(g.P, K.pick(['vastas koputusega. ma lähen', 'tühi nagu mu rahakott', 'kõliseb nagu Torja pea']), 2.6)); } });
      } },
      kirik: { h: 17, valgus: { taevas: 0xfff8ea, maa: 0x8a7e6a }, tee(K) {
        pildid(K); MA.emissiveIntensity = .6; const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xf0ecdf, { emissive: 0x2e2c27 }), x0 = -20, x1 = 19, z0 = 14.6, z1 = 30.5, H = 10, cz = (z0 + z1) / 2;
        const tk = (a, b, c, d, y1 = H) => K.takista(a, 0, b, c, y1, d), nel = (m, a, b, c, d, u) => P.nel(m, a, b, c, d, u);
        K.pind(x0, z0, x1, z1, 0); K.pind(.5, z1 - .2, 9.5, 39.6, 0);
        tk(x0 - .5, z0 - .5, x1 + .5, z0); tk(x0 - .5, z0, x0, z1); tk(x1, z0, x1 + .5, z1); tk(x0 - .5, z1, 3, z1 + .5); tk(7, z1, x1 + .5, z1 + .5);
        for (let i = 0; i < 13; i++) { const x = x0 + i * 3; nel(i % 2 ? 0x9a917e : 0x8a8270, [x, 0, z1], [x + 3, 0, z1], [x + 3, 0, z0], [x, 0, z0]); }
        nel(0x8f2e2c, [x0 + 1, .012, cz + .9], [15, .012, cz + .9], [15, .012, cz - .9], [x0 + 1, .012, cz - .9]);
        // white walls, the pointed vault with its ribs
        const s = (a, b, c, d, y0 = 0, y1 = H) => nel(SE, [a, y0, b], [c, y0, d], [c, y1, d], [a, y1, b]);
        s(x0, z0, x1, z0); s(x1, z1, 7, z1); s(3, z1, x0, z1); s(7, z1, 3, z1, 6, H); s(x0, z1, x0, z0); s(x1, z0, x1, z1);
        const V = 8, pv = i => { const k = i / V * 2 - 1; return [cz + k * (z1 - z0) / 2, H + 5.4 * (1 - Math.abs(k) ** 1.7)]; };
        for (let i = 0; i < V; i++) { const [az, ay] = pv(i), [bz, by] = pv(i + 1); nel(SE, [x0, ay, az], [x1, ay, az], [x1, by, bz], [x0, by, bz]); P.kolm(SE, [x0, H, cz], [x0, ay, az], [x0, by, bz]); P.kolm(SE, [x1, H, cz], [x1, by, bz], [x1, ay, az]); for (const x of [-7, 6]) nel(0xb4a687, [x - .25, ay - .25, az], [x + .25, ay - .25, az], [x + .25, by - .25, bz], [x - .25, by - .25, bz]); }
        for (const x of [-7, 6]) for (const [z, k] of [[z0, 1], [z1, -1]]) { P.kast(LUBI, x - .35, 0, Math.min(z, z + k * .4), x + .35, H, Math.max(z, z + k * .4)); tk(x - .35, Math.min(z, z + k * .4), x + .35, Math.max(z, z + k * .4)); }
        for (const x of [-13.5, -.5, 12]) pilt(P, C.aken, x, 2.6, z0, 0, 1.8, 6.5); for (const x of [-13.5, -.5, 12]) pilt(P, C.aken, x, 2.6, z1, PI, 1.8, 6.5);
        pilt(P, C.roos, x0, 6.6, cz, H2, 5, 5); pilt(P, C.uks, x0, 0, cz, H2, 3, 4); pilt(P, C.uks, 16.6, 0, z0, 0, 2, 3.2);
        K.uks(x0 + .1, cz, H2, { to: null, label: 'Mine välja', w: 2.6 }); K.uks(16.6, z0 + .1, 0, { to: null, label: 'Mine linnuse õue', w: 2 });
        // organ pipes beside the west door, pews, altar, pulpit
        P.kast(PUU, x0, 0, z0 + .2, x0 + 1.4, 2, z0 + 4.4); for (let i = 0; i < 13; i++) P.toru(0xc4ccd2, x0 + .8, 2, z0 + .6 + i * .28, .11, .11, 4.6 - Math.abs(i - 6) * .35, 6); tk(x0, z0, x0 + 1.5, z0 + 4.5);
        const pk = []; for (let i = 0; i < 9; i++) for (const k of [-1, 1]) pk.push([-13 + i * 2.2, cz + k * 3.9, H2]); K.kobar('kirikupink', pk, { w: 4.6, col: 0x8a6238 });
        for (const [x, z] of [[-6.4, cz - 2.6], [2.4, cz + 2.6], [6.8, cz - 3]]) K.iste(x, z, H2, { h: .45 });
        P.kast(0xc9c2b2, 14.5, 0, cz - 4, x1, .18, cz + 4); K.pind(14.5, cz - 4, x1, cz + 4, .18);
        P.kast(0xf4f1e8, 17.2, .18, cz - 1.4, 18.2, 1.3, cz + 1.4); tk(17.2, cz - 1.4, 18.3, cz + 1.4, 1.5); pilt(P, C.maal, x1, 2, cz, -H2, 3, 4.6);
        for (const k of [-1, 1]) { P.toru(KULD, 17.7, 1.3, cz + k, .1, .05, .4, 6); P.toru(0xffe9a0, 17.7, 1.72, cz + k, .05, 0, .16, 5); }
        P.toru(PUU, 11, 0, z0 + 1.3, .3, .25, 1.6, 7); P.toru(PUU, 11, 1.6, z0 + 1.3, .9, .9, 1.1, 8); P.toru(KULD, 11, 2.7, z0 + 1.3, 1, 1, .1, 8); K.ring(11, z0 + 1.3, .9, 0, 3);
        for (const x of [-9, 4]) { P.toru(TUME, x, 7.4, cz, .03, .03, 7.6, 4); P.toru(KULD, x, 6.8, cz, .9, .9, .1, 10); for (let i = 0; i < 8; i++) P.toru(0xfff2c8, x + Math.sin(i * PI / 4) * .85, 6.9, cz + Math.cos(i * PI / 4) * .85, .05, .02, .3, 5); }
        // the round baptistery: font, window, the white shape on the wall
        const CX = 5, CZ = 35, R = 5; for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, b = (i + 1) / 14 * PI * 2, p = t => [CX + Math.sin(t) * R, Math.max(z1, CZ + Math.cos(t) * R)], [ax, az] = p(a), [bx, bz] = p(b); if (Math.max(az, bz) < z1 + .1) continue; P.kolm(0x8a8270, [CX, .006, CZ], [ax, .006, az], [bx, .006, bz]); nel(SE, [bx, 0, bz], [ax, 0, az], [ax, 6, az], [bx, 6, bz]); K.kastR((ax + bx) / 2 + Math.sin((a + b) / 2) * .25, (az + bz) / 2 + Math.cos((a + b) / 2) * .25, (a + b) / 2, Math.hypot(bx - ax, bz - az) / 2 + .1, .25, 0, 6, null); }
        tk(2, z1 + .5, 2.5, 32.6); tk(7.5, z1 + .5, 8, 32.6); s(3, z1, 3, 32, 0, 6); s(7, 32, 7, z1, 0, 6);
        nel(0x8a8270, [1, .004, 37], [9, .004, 37], [9, .004, z1], [1, .004, z1]);
        nel(SE, [0, 6, 30.5], [10, 6, 30.5], [10, 6, 40], [0, 6, 40]);
        { const x = CX, z = CZ; P.toru(0xd8d0c0, x, 0, z, .45, .18, .8, 8); P.toru(0xd8d0c0, x, .8, z, .18, .6, .45, 8); P.toru(0x6a8aa0, x, 1.25, z, .5, .5, .02, 8); K.ring(x, z, .6, 0, 1.4); }
        pilt(P, C.aken, CX, 1.2, CZ + R - .15, PI, 1.6, 4.4);
        P.lopp(); K.valgus(-8, 8, cz, 0xfff0d4, 14, 24); K.valgus(12, 7, cz, 0xffe6bc, 12, 20); K.valgus(5, 4, 35, 0xcfdcff, 6, 8);
        const d = daam(K, 7.6, 2, 37.6, -2.35, 1.4, 2.8); let kuni = 0; K.tick((dt, t) => { kuni = Math.max(0, kuni - dt); paista(d, kuni > 0 && kuni < 16 ? .9 : 0); d.position.y = 1.7 + Math.sin(t * .7) * .12; });
        const ope = K.inimene({ x: 15.6, z: cz - 2.6, a: -H2, nimi: 'õpetaja Liisa', jutt: ['suur kirik, sambaid ei ole', 'kõla on nii hea, et sosin kostab', 'ristimiskabel on ümmargune', 'daam on meie oma, ära karda'], look: { top: 0x121214, hair: 0x9a9288, glasses: 1, age: 50, female: 1 } });
        K.tegu({ id: 'oota', x: CX - 1.8, z: 35.5, r: 1.8, label: 'Oota valget daami', fn: () => { kuni = 19; const g = G(); g.say(g.P, 'ootan. vaikselt', 2.2); hiljem(K, 3, () => uuh(K, .7)); hiljem(K, 5, () => { g.say(g.P, 'oi. tere õhtust', 2.4); if (!o.daam) { o.daam = 1; g.add(200, 'nägid Valget daami lähedalt'); } }); hiljem(K, 8, () => g.say(ope, 'näed. ta on viisakas', 2.4)); } });
        K.tegu({ id: 'kaja', x: -3, z: cz, r: 2.2, label: 'Hüüa kaja', fn: () => { const g = G(); g.say(g.P, 'HALLOOO', 2); hiljem(K, 1.5, () => g.toast('...alloo ...loo ...oo')); hiljem(K, 3, () => g.say(ope, 'tasa. kirik siin', 2.2)); } });
        K.tegu({ id: 'kuunal', x: 13.6, z: cz + 3, r: 1.6, label: 'Süüta küünal', fn: () => { const g = G(); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'daamile, et tal soe oleks']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünla toomkirikus'); } } });
        P.kast(TUME, 14, 0, cz + 4.4, 14.6, 1, cz + 5); P.toru(0xf4eede, 14.3, 1, cz + 4.7, .06, .06, .3, 6); P.lopp(); tk(14, cz + 4.4, 14.6, cz + 5, 1.3);
      } }
    }, tapp: []
  });
}
