// Rapla Maarja-Magdaleena kirik (1901): pale limestone, two west towers with grey spires and red belfry shutters, gabled porch with a red door, many-sided east end with a low wreath of rooms; inside a board vault, galleries, the old baroque altar and pulpit, organ, bell rope. Frame: the west front, +z out to the road, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KR = 0xddd2b2, RK = 0xaab6be, TK = 0x93a4b0, VA = 0xe4e8ea, PU = 0xa03c32, KU = 0xc9a03a, TU = 0x4a2a1a;
  // the pen: triangles by material, one mesh each at the end
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 160), luuk: cell(64, 0, 48, 160), uks: cell(112, 0, 96, 160), vit: [0, 1, 2].map(i => cell(208 + i * 64, 0, 64, 160)), maal: cell(400, 0, 112, 160), laud: cell(0, 160, 128, 128, 3), kiri: cell(128, 160, 384, 40), tahvel: cell(128, 200, 64, 88), tekk: cell(192, 200, 64, 88), silt: cell(256, 200, 256, 40) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#8e3a2e', 0, 0, 64, 160); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) F(['#3d5260', '#4d6675', '#5d7887'][(i + j * 2) % 3], 5 + i * 19, 5 + j * 14, 16, 11.5);
      F('#a03c32', 64, 0, 48, 160); for (let j = 0; j < 22; j++) F('#6e241d', 66, 4 + j * 7.2, 44, 2.6);
      F('#9e3b30', 112, 0, 96, 160); F('#6e241d', 159, 0, 2, 160); for (const x of [120, 168]) for (const y of [10, 62, 114]) { F('#7c2b23', x, y, 32, 40); F('#a8453a', x + 4, y + 4, 24, 32); } F('#222', 152, 84, 4, 6); F('#222', 164, 84, 4, 6);
      // stained glass with coats of arms
      for (let k = 0; k < 3; k++) { const X = 208 + k * 64; F('#3a3f44', X, 0, 64, 160); for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) F(['#d9a53a', '#3f74a8', '#b8483a', '#5a8a52', '#e8dcb4', '#7a5a96'][(r() * 6) | 0], X + 3 + i * 15, 3 + j * 13, 12.5, 11); g.fillStyle = '#e8dcb4'; g.beginPath(); g.moveTo(X + 14, 56); g.lineTo(X + 50, 56); g.lineTo(X + 50, 82); g.quadraticCurveTo(X + 46, 100, X + 32, 108); g.quadraticCurveTo(X + 18, 100, X + 14, 82); g.fill(); F(['#8a2a24', '#24507a', '#2e5a34'][k], X + 18, 60, 28, 20); t(X + 32, 90, 26, ['1899', 'MM', '1901'][k], 14, '#3a2a1c'); }
      // the painting over the altar: a cross against an evening sky
      { const q = g.createLinearGradient(0, 0, 0, 160); q.addColorStop(0, '#2a3152'); q.addColorStop(.6, '#b3754a'); q.addColorStop(1, '#3a2c22'); F(q, 400, 0, 112, 160); F('#3a2418', 452, 22, 8, 122); F('#3a2418', 428, 48, 56, 8); F('#e7c7a4', 451, 56, 10, 46); F('#e7c7a4', 432, 52, 48, 4); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(458, 46, 6, 0, 7); g.fill(); F('#f2ece0', 448, 92, 16, 14); g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(430, 110); g.lineTo(416, 150); g.lineTo(446, 150); g.fill(); g.fillStyle = '#2c4a6e'; g.beginPath(); g.moveTo(482, 112); g.lineTo(466, 150); g.lineTo(498, 150); g.fill(); }
      F('#d9cdb2', 0, 160, 128, 128); for (let i = 0; i < 8; i++) { F('#b7a888', i * 16, 160, 1.5, 128); for (let k = 0; k < 4; k++) F('rgba(120,90,40,.08)', i * 16 + 2, 160 + r() * 100, 12, 28); }
      F('#f1ebda', 128, 160, 384, 40); t(320, 181, 370, 'Au olgu Jumalale kõrges', 24, '#7a5c24');
      F('#2a1a10', 128, 200, 64, 88); F('#f1ebda', 132, 204, 56, 80); ['LAULUD', '23', '141', '5'].forEach((q, i) => t(160, 216 + i * 19, 50, q, i ? 17 : 11, '#1d1a16'));
      F('#8a2430', 192, 200, 64, 88); F(KU && '#d8b050', 220, 214, 8, 56); F('#d8b050', 206, 228, 36, 8); F('#d8b050', 192, 278, 64, 4);
      F('#3a2a1c', 256, 200, 256, 40); t(384, 221, 246, 'EELK RAPLA KOGUDUS', 22, '#f0dca0');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
    MK = K.tex(256, 256, g => { g.fillStyle = '#a89c82'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) { let x = -r() * 20; while (x < 256) { const w = 14 + r() * 30, v = r(), c = v < .12 ? [196, 166, 126] : v < .45 ? [198, 188, 162] : [214, 205, 180], q = r() * 16 - 8; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 10.67 + .7, w - 1.3, 9.4); if (x + w > 256) g.fillRect(x - 256, j * 10.67 + .7, w - 1.3, 9.4); x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  // round-headed flat shape standing on a wall that looks at a, d out of it
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  // window with its cream surround and sill
  const aken = (P, x, y, z, a, w, h, u = C.aken, m = MA) => { kaar(P, KR, null, x, y - .15, z, a, w + .4, h + .35, .03); kaar(P, m, u, x, y, z, a, w, h, .07); };
  // small arches under a cornice
  const hambad = (P, x0, x1, y, z, a, n) => { const c = Math.cos(a), s = Math.sin(a), w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const t = x0 + w * (i + .5); kaar(P, 0xb4a687, null, t * c + z * s, y, -t * s + z * c, a, w * .7, w * 1.1, .03); } };
  const uvq = (a, b, c, d) => { const w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 4, v = a[1] / 4, h = (d[1] - a[1]) / 4; return [[0, v], [w, v], [w, v + h], [0, v + h]]; };
  const sein = (P, x0, z0, x1, z1, y0, y1) => { const a = [x0, y0, z0], b = [x1, y0, z1], c = [x1, y1, z1], d = [x0, y1, z0]; P.nel(MK, a, b, c, d, uvq(a, b, c, d)); }; // seen from where x0 -> x1 runs to the right
  const plokk = (P, x0, y0, z0, x1, y1, z1) => { sein(P, x0, z1, x1, z1, y0, y1); sein(P, x1, z0, x0, z0, y0, y1); sein(P, x1, z1, x1, z0, y0, y1); sein(P, x0, z0, x0, z1, y0, y1); P.nel(KR, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const rist = (P, x, y, z, h, m = VA) => { P.kast(m, x - .09, y, z - .09, x + .09, y + h, z + .09); P.kast(m, x - h * .3, y + h * .62, z - .08, x + h * .3, y + h * .76, z + .08); };
  const RING = [[10.6, -38], [10.6, -45], [6, -50], [-6, -50], [-10.6, -45], [-10.6, -38]], TRUMM = [[7.6, -38], [7.6, -43.5], [3.6, -47], [-3.6, -47], [-7.6, -43.5], [-7.6, -38]];
  // the whole outside; lahe: with all the trimmings, else the far shape
  const kere = (P, lahe) => {
    const M = lahe ? MK : 0xcfc4a4, se = lahe ? sein : (P, x0, z0, x1, z1, y0, y1) => P.nel(0xcfc4a4, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]), pl = lahe ? plokk : (P, x0, y0, z0, x1, y1, z1) => { for (const [a, b, c, d] of [[x0, z1, x1, z1], [x1, z0, x0, z0], [x1, z1, x1, z0], [x0, z0, x0, z1]]) se(P, a, b, c, d, y0, y1); };
    for (const s of [-1, 1]) { // towers
      const x = s * 7.45; pl(P, x - 3.1, 0, -6.4, x + 3.1, 13.6, 0); pl(P, x - 2.95, 13.6, -6.25, x + 2.95, 27.3, -.15);
      P.toru(TK, x, 27.3, -3.2, 3.3 * Math.SQRT2, 2.35 * Math.SQRT2, 1.7, 4, PI / 4); P.toru(TK, x, 29, -3.2, 2.5, .2, 9.4, 8, PI / 8);
      if (lahe) { P.toru(VA, x, 38.2, -3.2, .12, .4, .35, 6); P.toru(VA, x, 38.55, -3.2, .4, .05, .35, 6); rist(P, x, 38.8, -3.2, 2.2); }
      if (!lahe) { for (const [a, X, Z] of [[0, x, -.15], [H2, x + 2.95, -3.2], [-H2, x - 2.95, -3.2], [PI, x, -6.25]]) P.nel(PU, ...[[-1.4, 21.2], [1.4, 21.2], [1.4, 24.6], [-1.4, 24.6]].map(([i, y]) => [X + i * Math.cos(a) + .05 * Math.sin(a), y, Z - i * Math.sin(a) + .05 * Math.cos(a)])); continue; }
      for (const [y, o] of [[13.5, .25], [20.3, .12], [27.15, .3]]) { const e = y > 14 ? 2.95 : 3.1; P.kast(y > 27 ? KR : VA, x - e - o, y, -3.2 - e - o, x + e + o, y + .22, -3.2 + e + o); }
      for (const [a, X, Z] of [[0, x, -.15], [H2, x + 2.95, -3.2], [-H2, x - 2.95, -3.2], [PI, x, -6.25]]) {
        const c = Math.cos(a), q = Math.sin(a); for (const i of [-.68, .68]) aken(P, X + i * c, 21.2, Z - i * q, a, 1.1, 3.3, C.luuk);
        aken(P, X, 14.2, Z, a, 1.45, 5); hambad(P, -2.9, 2.9, 26.2, a ? (a == PI ? 6.25 : (a > 0 ? X : -X)) : -.15, a, 8);
      }
      // buttresses and the slit window
      for (const dx of [-2.75, 2.75]) { pl(P, x + dx - .45, 0, 0, x + dx + .45, 12.3, .4); P.kast(VA, x + dx - .52, 3.4, 0, x + dx + .52, 3.6, .48); P.kast(VA, x + dx - .52, 12.3, 0, x + dx + .52, 12.9, .48); }
      kaar(P, KR, null, x, 4.8, 0, 0, .95, 4.6, .03); kaar(P, MA, C.aken, x, 5, 0, 0, .55, 4.2, .07);
      pl(P, s * 10.6 - .25, 0, -5.9, s * 10.6 + .25, 12.3, -5);
    }
    // middle of the west front with its gable
    pl(P, -4.4, 0, -6.4, 4.4, 17.2, -.35); { const z = -.35; P.kolm(M, [-4.4, 17.2, z], [4.4, 17.2, z], [0, 20.8, z], [[0, 4.3], [2.2, 4.3], [1.1, 5.2]]); for (const s of [-1, 1]) { const a = [s * 4.55, 17.15, z + .12], b = [0, 20.85, z + .12], c = [0, 21.25, z + .12], d = [s * 4.55, 17.55, z + .12]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); } if (lahe) rist(P, 0, 21.1, z, 1.7); }
    // main roof, clerestory, low side roofs
    for (const s of [-1, 1]) {
      se(P, s * 8.4, s > 0 ? -6.4 : -38, s * 8.4, s > 0 ? -38 : -6.4, 11, 14.4);
      s > 0 ? P.nel(RK, [8.8, 14.2, -6.4], [8.8, 14.2, -38], [0, 20.4, -38], [0, 20.4, -6.4]) : P.nel(RK, [-8.8, 14.2, -38], [-8.8, 14.2, -6.4], [0, 20.4, -6.4], [0, 20.4, -38]);
      s > 0 ? P.nel(RK, [10.9, 11.2, -6.4], [10.9, 11.2, -38], [8.4, 12.9, -38], [8.4, 12.9, -6.4]) : P.nel(RK, [-10.9, 11.2, -38], [-10.9, 11.2, -6.4], [-8.4, 12.9, -6.4], [-8.4, 12.9, -38]);
      se(P, s * 10.6, s > 0 ? -6.4 : -38, s * 10.6, s > 0 ? -38 : -6.4, 0, 11.3);
    }
    // the end walls of the nave
    for (const [z, k] of [[-6.4, 1], [-38, -1]]) { const l = [[-10.6, 11.3], [10.6, 11.3], [8.4, 12.9], [8.4, 14.4], [0, 20.4], [-8.4, 14.4], [-8.4, 12.9]]; for (let i = 1; i < 6; i++) { const a = l[0], b = l[i], c = l[i + 1], p = q => [q[0], q[1], z]; k > 0 ? P.kolm(M, p(a), p(b), p(c)) : P.kolm(M, p(a), p(c), p(b)); } }
    se(P, 10.6, -38, -10.6, -38, 0, 11.3);
    // east: tall many-sided choir and the low wreath round it
    for (let i = 0; i < 5; i++) {
      const [ax, az] = TRUMM[i], [bx, bz] = TRUMM[i + 1], [cx, cz] = RING[i], [dx, dz] = RING[i + 1];
      se(P, ax, az, bx, bz, 0, 13.6); P.kolm(TK, [ax * 1.04, 13.4, az], [bx * 1.04, 13.4, bz], [0, 18.4, -40]);
      se(P, cx, cz, dx, dz, 0, 5.2); P.nel(RK, [cx * 1.03, 5, cz - (i % 4 ? .3 : 0)], [dx * 1.03, 5, dz - (i % 4 ? .3 : 0)], [bx, 7.4, bz], [ax, 7.4, az]);
      if (!lahe) continue;
      const a = Math.atan2(az - bz, bx - ax), L = Math.hypot(bx - ax, bz - az), a2 = Math.atan2(cz - dz, dx - cx), L2 = Math.hypot(dx - cx, dz - cz);
      for (const k of [.3, .7]) if (L > 3) aken(P, ax + (bx - ax) * k, 8.2, az + (bz - az) * k, a, 1, 2.7);
      for (let j = 0, n = Math.max(2, L > 4 ? 5 : 3); j < n; j++) { const k = (j + .5) / n; kaar(P, 0xb4a687, null, ax + (bx - ax) * k, 11.8, az + (bz - az) * k, a, .65, 1.2, .03); }
      for (let j = 0, n = Math.round(L2 / 2.2); j < n; j++) { const k = (j + .5) / n; aken(P, cx + (dx - cx) * k, 1.6, cz + (dz - cz) * k, a2, .8, 1.8); }
    }
    pl(P, -.55, 19.3, -38.4, .55, 22, -37.4); P.toru(TK, 0, 22, -37.9, .95, 0, 2.6, 4, PI / 4); if (lahe) rist(P, 0, 24.5, -37.9, 1);
    if (!lahe) return;
    // the porch: gable, stepped round arches, red door
    { const z = .2; pl(P, -2.7, 0, -.35, -1.9, 5.6, z); pl(P, 1.9, 0, -.35, 2.7, 5.6, z); pl(P, -1.9, 4.9, -.35, 1.9, 5.6, z); P.kolm(KR, [-2.7, 5.6, z], [2.7, 5.6, z], [0, 8.1, z]);
      for (const s of [-1, 1]) { const a = [s * 3, 5.45, z + .1], b = [0, 8.2, z + .1], c = [0, 8.55, z + .1], d = [s * 3, 5.8, z + .1]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); } rist(P, 0, 8.4, z, 1.1, 0x3c3c40);
      for (const [w, h, c, d] of [[3.7, 5.3, KR, .36], [3.3, 5.05, 0xb4a687, .39], [2.9, 4.8, 0xd8cba6, .42]]) kaar(P, c, null, 0, .15, -.2, 0, w, h, d); P.nel(MA, [-1.2, .15, .25], [1.2, .15, .25], [1.2, 3.3, .25], [-1.2, 3.3, .25], C.uks); P.kast(0xb4a687, -1.3, 3.3, .2, 1.3, 3.5, .28); }
    // arcade, frieze and window above the porch
    for (let i = 0; i < 7; i++) { const x = (i - 3) * 1.1; kaar(P, KR, null, x, 10.7, -.35, 0, .95, 1.9, .04); kaar(P, i % 2 ? MA : 0xc2b594, i % 2 ? C.aken : null, x, 10.85, -.35, 0, i % 2 ? .45 : .7, i % 2 ? 1.3 : 1.6, .08); }
    hambad(P, -4.3, 4.3, 9.3, -.35, 0, 12); P.kast(VA, -4.4, 13.5, -.4, 4.4, 13.72, -.2); aken(P, 0, 14.3, -.35, 0, .95, 3.2);
    // sides: buttresses, small windows below, tall pairs above, a red side door
    for (const s of [-1, 1]) {
      const X = s * 10.6, a = s * H2;
      for (let i = 0; i < 5; i++) {
        const z = -9.5 - i * 6.3;
        for (const d of [-.9, .9]) aken(P, X, 5.6, z + d, a, 1.15, 3.9);
        if (i == 3 && s > 0) { kaar(P, KR, null, X, 0, z, a, 2.1, 3.7, .05); kaar(P, MA, C.uks, X, 0, z, a, 1.6, 3.4, .1); } else for (const d of [-1.3, 0, 1.3]) aken(P, X, 2, z + d, a, .7, 1.6);
        if (i < 4) { const zz = z - 3.15; pl(P, Math.min(X, X + s * .45), 0, zz - .45, Math.max(X, X + s * .45), 10.4, zz + .45); P.kast(VA, Math.min(X, X + s * .55), 10.4, zz - .52, Math.max(X, X + s * .55), 10.9, zz + .52); }
      }
      hambad(P, s > 0 ? 6.4 : -38, s > 0 ? 38 : -6.4, 10.4, 10.6, a, 36);
      P.kast(VA, Math.min(X, X + s * .2), 4.7, -38, Math.max(X, X + s * .2), 4.9, -6.4);
    }
  };
  // the pale caps of the churchyard gate
  const varav = (K, P) => { for (const x of [-2.6, 2.6]) { plokk(P, x - .5, -.3, 17.6, x + .5, 3.2, 18.6); P.kast(VA, x - .6, 3.2, 17.5, x + .6, 3.4, 18.7); P.toru(VA, x, 3.4, 18.1, .82, 0, 1.3, 4, PI / 4); K.takista(x - .5, -.5, 17.6, x + .5, 3, 18.6); } };
  const laul = K => K.G?.fx?.('choir'), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'rapla_kirik', nimi: 'Rapla kirik', x: 3655.8, z: 46751.4, a: -1.549, r: 55, kaugus: 600, etak: [21487], takso: [3629, 46752, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); varav(K, P); P.nel(0xa89c88, [-1.4, .06, 18.5], [1.4, .06, 18.5], [1.4, .06, .4], [-1.4, .06, .4]); P.lopp();
      K.takista(-10.6, -2, -38, -2.7, 16, 0); K.takista(2.7, -2, -38, 10.6, 16, 0); K.takista(-2.7, -2, -38, 2.7, 16, -.35); K.takista(-2.7, -1, -.35, -1.9, 5, .2); K.takista(1.9, -1, -.35, 2.7, 5, .2);
      K.takista(-10.6, -2, -45, 10.6, 8, -38); K.takista(-8.3, -2, -47.5, 8.3, 8, -45); K.takista(-6, -2, -50, 6, 8, -47.5);
      for (const x of [-10.2, -4.7, 4.7, 10.2]) K.takista(x - .45, -1, 0, x + .45, 8, .4);
      K.pind(-1.9, -.4, 1.9, 1.6, .12);
      K.uks(0, .3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      const taat = K.inimene({ x: 3.6, z: 3.2, a: -.5, nimi: 'kirikuvaht Endel', pose: 'seisab', jutt: ['kaks torni. ühega oleks igav', 'maakirik, aga kahe torniga. meil on uhke', 'tule sisse, sees on tuul väiksem', 'autot torni külge ei seo', '1901 valmis, muru niidan siiamaani'], look: { top: 0x3a4438, hair: 0xc8c8c8, age: 68 } });
      K.tegu({ id: 'torn', x: -5, z: 4, r: 2, label: 'Loe torne', fn: () => { const n = K.o.torn = (K.o.torn || 0) + 1; K.G.say(K.G.P, ['üks. kaks. jah, kaks', 'ikka kaks', 'kui näed nelja, mine magama'][Math.min(2, n - 1)], 2.2); if (n == 3) { K.G.say(taat, 'kolmas torn on sinu peas', 2.4); K.G.add(30, 'lugesid tornid üle'); } } });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .7; } });
    },
    kauge(K) { World.ground(3655.8, 46751.4); const P = Pliiats(K); kere(P, 0); P.lopp(); }, // asking for the ground makes the core fetch it before the far shape is stood on it
    sees: {
      kirik: { h: 16, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .55; const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xf0ecdf, { emissive: 0x2e2c27 }), RI = 0xc9bb98, Y = 4.8, tegu = (id, x, z, label, fn, r = 1.6, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const nel = (m, a, b, c, d, u) => P.nel(m, a, b, c, d, u), tk = (x0, z0, x1, z1, y0 = 0, y1 = 6) => K.takista(x0, y0, z0, x1, y1, z1);
        // floor of boards, a red runner down the middle
        tk(-10.6, -38.4, -10, -.4, 0, 12); tk(10, -38.4, 10.6, -.4, 0, 12); tk(-10.6, -.8, 10.6, -.3, 0, 12);
        K.pind(-9.9, -38, 9.9, -.8, 0); K.pind(-7, -46.4, 7, -38, (x, z) => z < -40 ? .5 : z < -39.3 ? .34 : .17);
        for (let i = 0; i < 12; i++) nel(i % 2 ? 0x8d6b48 : 0x84643f, [-10 + i * 1.667, 0, -.8], [-8.333 + i * 1.667, 0, -.8], [-8.333 + i * 1.667, 0, -38], [-10 + i * 1.667, 0, -38]);
        nel(0x8f2e2c, [-.8, .012, -1], [.8, .012, -1], [.8, .012, -38], [-.8, .012, -38]);
        for (const [z, y] of [[-38, .17], [-39.3, .34], [-40, .5]]) { nel(0xc9c2b2, [-7, y, z], [7, y, z], [7, y, z - (y > .4 ? 6.4 : .7)], [-7, y, z - (y > .4 ? 6.4 : .7)]); nel(0xa8a293, [-7, y - .17, z], [7, y - .17, z], [7, y, z], [-7, y, z]); }
        // walls: west, sides, choir arch and the many-sided apse
        nel(SE, [10, 0, -.8], [-10, 0, -.8], [-10, 11.2, -.8], [10, 11.2, -.8]); for (let i = 0; i < 8; i++) { const p = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * 6.4, 11.2 + Math.pow(Math.sin(q), .8) * 3.8, -.8]; }; P.kolm(SE, [0, 11.2, -.8], p(i), p(i + 1)); }
        nel(SE, [-10, 0, -.8], [-10, 0, -38], [-10, 11.2, -38], [-10, 11.2, -.8]); nel(SE, [10, 0, -38], [10, 0, -.8], [10, 11.2, -.8], [10, 11.2, -38]);
        for (const s of [-1, 1]) { const x0 = s < 0 ? -10 : 6.4, x1 = s < 0 ? -6.4 : 10; nel(SE, [x0, 0, -38], [x1, 0, -38], [x1, 11.2, -38], [x0, 11.2, -38]); tk(x0, -38.4, x1, -37.9); }
        for (let i = 0; i < 8; i++) { const p = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * 6.4, 10 + Math.sin(q) * 3.6]; }, [ax, ay] = p(i), [bx, by] = p(i + 1); nel(SE, [ax, ay, -38], [bx, by, -38], [bx, 15.2, -38], [ax, 15.2, -38]); nel(RI, [ax, ay, -38], [ax * .93, ay - .35, -37.95], [bx * .93, by - .35, -37.95], [bx, by, -38]); }
        const AP = [[-6.4, -38], [-6.4, -43], [-3, -46.6], [3, -46.6], [6.4, -43], [6.4, -38]];
        for (let i = 0; i < 5; i++) { const [ax, az] = AP[i], [bx, bz] = AP[i + 1]; nel(SE, [ax, 0, az], [bx, 0, bz], [bx, 11, bz], [ax, 11, az]); P.kolm(SE, [ax, 11, az], [bx, 11, bz], [0, 14.6, -40.5]); if (i != 2) { const a = Math.atan2(az - bz, bx - ax); aken(P, (ax + bx) / 2, 3.4, (az + bz) / 2, a, 1.6, 6, C.vit[i % 3]); } }
        tk(-6.9, -46, -6.4, -38); tk(6.4, -46, 6.9, -38); tk(-6.4, -47, 6.4, -45.9); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (6.2 - i * .85), z = -43.4 - i * .9; tk(x - .4, z - .9, x + .4, z, 0, 5); }
        // tall windows of the side walls, low ones under the galleries, at the places seen outside
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -9.5 - i * 6.3, X = s * 9.98, a = -s * H2; for (const d of [-.9, .9]) aken(P, X, 5.9, z + d, a, 1.15, 3.9); for (const d of [-1.3, 0, 1.3]) aken(P, X, 1.6, z + d, a, .7, 1.7); }
        // board vault with ribs over the middle, flat boards over the galleries
        const V = 8, pv = i => { const q = PI - i / V * PI; return [Math.cos(q) * 6.4, 11.2 + Math.pow(Math.sin(q), .8) * 3.8]; };
        for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1); for (let j = 0; j < 6; j++) { const z0 = -.8 - j * 6.2, z1 = z0 - 6.2; nel(MA, [ax, ay, z0], [ax, ay, z1], [bx, by, z1], [bx, by, z0], C.laud); } for (let j = 0; j < 7; j++) { const z = -.82 - j * 6.19; nel(RI, [ax, ay - .2, z + .14], [ax, ay - .2, z - .14], [bx, by - .2, z - .14], [bx, by - .2, z + .14]); } }
        nel(MA, [-10, 11.2, -.8], [-10, 11.2, -38], [-6.4, 11.2, -38], [-6.4, 11.2, -.8], C.laud); nel(MA, [6.4, 11.2, -.8], [6.4, 11.2, -38], [10, 11.2, -38], [10, 11.2, -.8], C.laud);
        P.toru(KU, 0, 14.6, -19.4, .1, .55, .35, 8);
        // slender half columns, side galleries and the organ loft
        for (const s of [-1, 1]) for (let j = 0; j < 6; j++) { const z = -7 - j * 6.19; if (j < 6) { P.toru(SE, s * 6.55, 0, z, .24, .2, 11.2, 8); P.toru(RI, s * 6.55, 10.6, z, .22, .4, .6, 8); P.toru(RI, s * 6.55, 0, z, .42, .3, .5, 8); K.ring(s * 6.55, z, .3, 0, 9); } }
        const rinn = (x0, z0, x1, z1) => { P.kast(SE, x0, Y - .45, z0, x1, Y, z1); P.kast(0xb8a57c, x0, Y, z0, x1, Y + .9, z1); P.kast(TU, x0 - .06, Y + .9, z0 - .06, x1 + .06, Y + 1.02, z1 + .06); tk(x0, z0, x1, z1, Y, Y + 1.4); };
        K.pind(-10, -7, 10, -.8, Y); K.pind(-10, -37, -6.5, -7, Y); K.pind(6.5, -37, 10, -7, Y);
        for (const s of [-1, 1]) { const x0 = s < 0 ? -10 : 6.7, x1 = s < 0 ? -6.7 : 10; nel(SE, [x0, Y - .45, -37], [x1, Y - .45, -37], [x1, Y - .45, -7], [x0, Y - .45, -7]); nel(0x96754f, [x0, Y, -7], [x1, Y, -7], [x1, Y, -37], [x0, Y, -37]); rinn(s < 0 ? -6.72 : 6.5, -37, s < 0 ? -6.5 : 6.72, -7); rinn(x0, -37.2, x1, -37); }
        nel(SE, [-10, Y - .45, -7], [10, Y - .45, -7], [10, Y - .45, -.8], [-10, Y - .45, -.8]); nel(0x96754f, [-10, Y, -.8], [10, Y, -.8], [10, Y, -7], [-10, Y, -7]); rinn(-6.5, -7.2, 6.5, -6.98);
        // organ: white and gold case with three fields of pipes
        { const y = Y; P.kast(0xe8e2d0, -4.6, y, -2.2, 4.6, y + 2, -.85); P.kast(KU, -4.7, y + 2, -2.25, 4.7, y + 2.14, -.85); tk(-4.6, -2.3, 4.6, -.8, y, y + 2.5);
          for (const [cx, w, h, n] of [[0, 2.8, 4.6, 9], [-3.2, 2.2, 3.6, 7], [3.2, 2.2, 3.6, 7]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5, H = h * (1 - Math.abs(q) * .5), x = cx + q * (w - .3); P.toru(0xc4ccd2, x, y + 2.14, -1.5, .11, .11, H, 6); P.kast(0x30343a, x - .06, y + 2.6, -1.62, x + .06, y + 2.72, -1.385); } P.kast(0xe8e2d0, cx - w / 2 - .1, y + 2.1, -1.4, cx - w / 2 + .05, y + h + 2.2, -1.1); P.kast(0xe8e2d0, cx + w / 2 - .05, y + 2.1, -1.4, cx + w / 2 + .1, y + h + 2.2, -1.1); P.kast(KU, cx - w / 2 - .2, y + h + 2.2, -1.75, cx + w / 2 + .2, y + h + 2.45, -1.05); }
          P.kast(TU, -.8, y, -3.1, .8, y + 1.05, -2.45); P.kast(0xf4eede, -.6, y + .8, -3.22, .6, y + .86, -3.08); P.kast(TU, -.5, y, -4.1, .5, y + .5, -3.75); tk(-.85, -3.2, .85, -2.4, y, y + 1.2); }
        // stair door and the bell rope under the towers
        aken(P, 8.6, .02, -.82, PI, 1.5, 2.7, C.uks); aken(P, 8.6, Y + .02, -.82, PI, 1.5, 2.7, C.uks);
        aken(P, 0, 0, -.82, PI, 2.6, 4, C.uks); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2.4 });
        // pews: two blocks below, long ones along the galleries
        const pk = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) pk.push([s * 3.25, -10.5 - i * 2.15, PI]); K.kobar('kirikupink', pk, { w: 4.4, col: 0x9a7248 });
        for (const s of [-1, 1]) K.kobar('kirikupink', [0, 1, 2, 3, 4].map(i => [s * 7.6, -10.1 - i * 6.19, -s * H2]), { w: 4.6, y: Y, col: 0x9a7248 });
        for (const [x, z] of [[1.6, -10.5], [-1.6, -15], [2, -23.4], [-4, -32]]) K.iste(x, z, PI, { h: .45 }); K.iste(7.6, -16.3, -H2, { h: .45, y: Y });
        for (const s of [-1, 1]) { P.nel(MA, [s * 6.55 - .3, 2, -13.14 + .27], [s * 6.55 + .3, 2, -13.14 + .27], [s * 6.55 + .3, 2.85, -13.14 + .27], [s * 6.55 - .3, 2.85, -13.14 + .27], C.tahvel); }
        // altar table, rail, the old baroque altar wall with its painting
        P.kast(0xf4f1e8, -1.5, .5, -44.7, 1.5, 1.55, -43.8); P.nel(MA, [-.55, .7, -43.78], [.55, .7, -43.78], [.55, 1.55, -43.78], [-.55, 1.55, -43.78], C.tekk); tk(-1.6, -44.8, 1.6, -43.7, 0, 2);
        P.kast(TU, -2.7, .5, -46.5, 2.7, 2.2, -45.9); P.kast(TU, -2.1, 2.2, -46.45, 2.1, 6.4, -46.1); P.nel(MA, [-1.15, 2.5, -46.08], [1.15, 2.5, -46.08], [1.15, 5.8, -46.08], [-1.15, 5.8, -46.08], C.maal);
        for (const s of [-1, 1]) { for (const x of [1.55, 2.35]) { P.toru(KU, s * x, 2.3, -45.9, .15, .13, 3.8, 8); P.toru(KU, s * x, 6.1, -45.9, .18, .28, .3, 8); } P.toru(KU, s * 2.75, 4.2, -46.1, .05, .5, 1.2, 5); P.toru(KU, s * 2.3, 6.9, -46, .3, .05, .9, 6); P.toru(KU, s * 1.1, 1.55, -44.3, .1, .05, .35, 6); P.toru(0xffe9a0, s * 1.1, 1.9, -44.3, .06, 0, .18, 5); }
        P.kast(KU, -2.6, 6.4, -46.5, 2.6, 6.75, -45.8); P.kast(TU, -1, 6.75, -46.45, 1, 8.2, -46.1); P.toru(KU, 0, 7.45, -46.05, .5, .5, .06, 10); P.kolm(KU, [-1.2, 8.2, -46.05], [1.2, 8.2, -46.05], [0, 9.2, -46.05]); rist(P, 0, 9.1, -46.05, 1, KU);
        for (let i = 0; i < 16; i++) { const x = -5.2 + i * .693; if (Math.abs(x) < 1.1) continue; P.toru(0xe8e2d0, x, .5, -41.8, .08, .06, .8, 6); } for (const s of [-1, 1]) { P.kast(TU, Math.min(s * 1.1, s * 5.4), 1.3, -41.9, Math.max(s * 1.1, s * 5.4), 1.42, -41.7); tk(Math.min(s * 1.1, s * 5.4), -41.9, Math.max(s * 1.1, s * 5.4), -41.7, 0, 1.5); }
        P.nel(MA, [-3.8, 12.5, -37.9], [3.8, 12.5, -37.9], [3.8, 13.3, -37.9], [-3.8, 13.3, -37.9], C.kiri);
        // pulpit with its sounding board, on the north side of the arch
        { const x = -5.6, z = -35.6; P.toru(TU, x, 0, z, .35, .28, 2, 7); P.toru(KU, x, 1.7, z, .35, 1.05, .6, 8, PI / 8); P.toru(TU, x, 2.3, z, 1.05, 1.05, 1.1, 8, PI / 8); P.toru(KU, x, 3.4, z, 1.15, 1.15, .1, 8, PI / 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; P.toru(KU, x + Math.sin(a) * 1.02, 2.3, z + Math.cos(a) * 1.02, .06, .06, 1.1, 5); } P.kast(TU, x - .2, 3.4, z - 1.05, x + .2, 5.2, z - .9); P.toru(TU, x, 5.2, z, 1.25, 1.25, .25, 8, PI / 8); P.toru(KU, x, 5.45, z, 1, .08, .8, 8, PI / 8); K.ring(x, z, 1.1, 0, 5); for (let i = 0; i < 6; i++) P.kast(TU, x - .9 - i * .02, 0, z + 1 + (5 - i) * .3, x - .2, .35 + i * .33, z + 1.3 + (5 - i) * .3); tk(x - 1.1, z + 1, x - .1, z + 2.9, 0, 2); }
        // the life-size wooden crucifix and the font
        P.kast(TU, 6.25, 2, -40.6, 6.35, 5.4, -40.4); P.kast(TU, 6.25, 4.4, -41.5, 6.35, 4.62, -39.5); P.kast(0xb8895c, 6.14, 2.7, -40.66, 6.26, 4.5, -40.34); P.kast(0xb8895c, 6.16, 4.42, -41.35, 6.24, 4.56, -39.65); P.kast(0xb8895c, 6.1, 4.55, -40.64, 6.28, 4.92, -40.36); P.kast(0xf0ead8, 6.1, 3.3, -40.7, 6.28, 3.6, -40.3);
        { const x = 4.4, z = -39; P.toru(0xd8d0c0, x, .17, z, .42, .16, .75, 8); P.toru(0xd8d0c0, x, .92, z, .16, .55, .4, 8); P.toru(0x6a8aa0, x, 1.33, z, .46, .46, .01, 8); K.ring(x, z, .55, 0, 1.4); }
        // brass chandeliers, candle stand, collection box
        for (const z of [-15, -28]) { P.toru(0x8a6a2a, 0, 9.6, z, .03, .03, 5.4, 4); P.toru(KU, 0, 8.4, z, .08, .32, .7, 8); P.toru(KU, 0, 9.1, z, .32, .08, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = Math.sin(a) * 1.1, Z = z + Math.cos(a) * 1.1; P.toru(KU, X / 2, 9, (Z + z) / 2, .04, .04, .05, 4); P.toru(KU, X, 8.95, Z, .04, .12, .1, 6); P.toru(0xfff2c8, X, 9.05, Z, .045, .02, .35, 5); } }
        P.kast(0x2c2c30, -8.3, 0, -9.3, -8.2, 1, -9.2); P.kast(0x2c2c30, -8.85, 1, -9.55, -7.65, 1.06, -8.95); tk(-8.9, -9.6, -7.6, -8.9, 0, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, -8.7 + (i % 4) * .3, 1.06, -9.4 + (i >> 2) * .3, .035, .035, .14 + (i % 3) * .04, 5);
        P.kast(TU, 2.3, 0, -3.3, 2.75, 1.05, -2.9); P.kast(KU, 2.4, 1.05, -3.18, 2.65, 1.07, -3.02); tk(2.3, -3.3, 2.75, -2.9, 0, 1.2);
        P.nel(MA, [1.6, 2.6, -.83], [-1.6, 2.6, -.83], [-1.6, 3.1, -.83], [1.6, 3.1, -.83], C.silt);
        P.lopp(); K.valgus(0, 9, -26, 0xfff0d4, 14, 30); K.valgus(0, 8, -42, 0xffe6bc, 9, 16); K.valgus(0, 2.6, -4, 0xffdca8, 3, 9);
        // the rope goes up into the north tower
        const koos = new T.Group(), osa = (geo, m, y) => { const q = K.mesh(geo, m, 0, y, 0); koos.add(q); }; osa(new T.CylinderGeometry(.035, .035, 3.6, 5), K.mat(0xc8b184), 2.9); osa(new T.CylinderGeometry(.08, .08, .5, 8), K.mat(PU), 1.35); koos.position.set(-8.2, 0, -3.4); K.g.add(koos); K.lahti(koos);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-7.6, 1.3, -9.4); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? Math.abs(Math.sin(t * 3.4)) * -.45 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        // people
        const opet = K.inimene({ x: 2.6, z: -40.6, y: .5, a: -.2, nimi: 'õpetaja Aadu', pose: 'seisab', jutt: ['900 kohta, vali kasvõi kolm', 'altar on vanast kirikust, mina uuemast', 'su sõbrad istusid eile siin. vaikselt, ime küll', 'palveta, et see opel käima läheks', 'lagi on laudadest, ära karju liiga kõvasti'], look: { top: 0x121214, hair: 0x9a9288, age: 55 } });
        K.inimene({ x: -2.2, z: -12.7, a: PI, nimi: 'memm Hilja', pose: 'istub', jutt: ['istu, pink ei hammusta', 'ma olen siin pulmadest saati', 'see Kerb võtku müts maha', 'jutlus oli pikk, kommid said otsa', 'orel ajab ülakorrusel tolmu lahti'], look: { top: 0x5a3a5a, hair: 0xe0e0e0, glasses: 1, age: 81, female: 1 } });
        const org = K.inimene({ x: 2.3, z: -3.9, y: Y, a: PI - .9, nimi: 'organist Priit', pose: 'seisab', jutt: ['kolmas orel siin majas, esimene minu oma', 'vennad Kriisad tegid, mina ainult vajutan', 'pedaale on rohkem kui opelil', 'kui ma mängin, ei kuule keegi su telefoni'], look: { top: 0x2f3a58, hair: 0x6a4a2a, glasses: 1, age: 44 } });
        const c2 = (x, y, z, a) => { const g = G(), c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
        tegu('yles', 8.6, -2.4, 'Mine rõdule', () => c2(8.6, Y, -3.4, PI), 1.6); tegu('alla', 8.6, -2.4, 'Mine alla', () => c2(8.6, 0, -3.4, PI), 1.6, Y);
        tegu('kell', -7.4, -3.4, 'Tõmba kellaköit', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 4; for (let i = 0; i < 4; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.toast(['BIMM... BAMM...', 'kogu Rapla vaatab kella', 'keegi arvas, et on pühapäev'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(150, 'helistasid Rapla üles'); if (n == 3) hiljem(K, 2, () => g.say(g.P, 'käed on nüüd pikemad', 2.4)); }, 1.6);
        tegu('orel', 0, -4.4, 'Mängi orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1, c = g.koht?.(K, 0, -3.95, 0, Y); if (c && !g.P.sc) { const q = g.P.sc = { x: c.x, y: c.y + .52, z: c.z, face: c.face, cam: [c.face + PI - .7, .25, 5], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.35 + Math.sin(t * 8) * .25, 0, .35); m.armR?.rotation.set(-1.35 - Math.sin(t * 7) * .25, 0, -.35); } }; hiljem(K, 6, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); } }); }
          for (const s of [0, 1.4, 2.8]) hiljem(K, s, () => heli(K, 'orel')); hiljem(K, 3.4, () => g.say(org, n > 1 ? 'jälle see üks sõrm' : 'see oli peaaegu koraal', 2.4)); if (n == 1) g.add(120, 'mängisid orelit ühe sõrmega'); }, 1.5, Y);
        tegu('kuunal', -8.2, -8.4, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'et homme pea ei valutaks', 'Torjale natuke mõistust']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g.add(50, 'süütasid küünla'); } }, 1.5);
        tegu('korjandus', 2.5, -2.3, 'Pane euro karpi', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['katuse jaoks', 'võta, ära küsi', 'see oli õlleraha']), 2); if (!o.euro) { o.euro = 1; g.add(80, 'toetasid katust'); } }, 1.3);
        tegu('laul', -1.3, -20, 'Laula kaasa', () => { const g = G(); laul(K); g.say(g.P, 'LAA LAA LAAAA', 2.2); hiljem(K, 2.2, () => g.say(opet, K.pick(['valesti, aga südamest', 'sõnad on tahvlil', 'jätka, pink talub']), 2.4)); }, 1.6);
        tegu('onn', 0, -40.8, 'Küsi õnnistust', () => { const g = G(); g.say(opet, K.pick(['mine rahuga ja sõida vaikselt', 'olgu su pohmell lühike', 'ja hoia oma sõpru, ka Kaku']), 2.8); if (!o.onn) { o.onn = 1; g.add(70, 'said õnnistuse kaasa'); } }, 1.8, .5);
      } }
    }, tapp: []
  });
}
