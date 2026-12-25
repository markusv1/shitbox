// Tartu raekoda (1789): salmon pink town hall with white trim, a middle part under a gable with an oval window, red hip roof and the open tower with its clock, carillon and onion cap; the pharmacy downstairs on the right. Inside the hall, the council room, the pharmacy and the bell loft. Frame: the middle of the house, +z the front to the square.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = (K, k = 0, D = 0) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m, C = Math.cos(k), S = Math.sin(k), t = p => k ? [p[0] * C - p[1] * S, p[0] * S + p[1] * C, p[2]] : p;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...t(a), ...t(b), ...t(c)); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, v, j) => [x + Math.sin(v) * r, y + j, z + Math.cos(v) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const pulk = (m, a, b, r, n = 5, r1 = r) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u), q = (p, s, i) => { const w = i / n * PI * 2; return [p[0] + (u.x * Math.cos(w) + v.x * Math.sin(w)) * s, p[1] + (u.y * Math.cos(w) + v.y * Math.sin(w)) * s, p[2] + (u.z * Math.cos(w) + v.z * Math.sin(w)) * s]; }; for (let i = 0; i < n; i++) { nel(m, q(a, r, i), q(a, r, i + 1), q(b, r1, i + 1), q(b, r1, i)); kolm(m, q(b, r1, i), q(b, r1, i + 1), b); } };
    const pall = (m, x, y, z, r, n = 7) => { toru(m, x, y, z, r, r * .7, r * .7, n); toru(m, x, y + r * .7, z, r * .7, 0, r * .3, n); toru(m, x, y, z, r, r * .7, -r * .7, n); toru(m, x, y - r * .7, z, r * .7, 0, -r * .3, n); };
    const at = (x, z, a) => (i, y, d = 0) => [x + i * Math.cos(a) + d * Math.sin(a), y, z - i * Math.sin(a) + d * Math.cos(a)];
    const lapp = (m, x, y, z, a, w, h, d = 0, u) => { const p = at(x, z, a); d += D; nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d), u); };
    const kaar = (m, x, y, z, a, w, h, d = 0) => { d += D; const p = at(x, z, a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } for (let i = 0; i < l.length; i++) { const A = l[i], E = l[(i + 1) % l.length]; kolm(m, p(0, y + h * .45, d), p(A[0], y + A[1], d), p(E[0], y + E[1], d)); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, kast, toru, pulk, pall, at, lapp, kaar, lopp };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const maapind = K => { const [X, Z] = K.linna(0, 0), h = World.ground(X, Z); return (x, z) => World.ground(...K.linna(x, z)) - h; };
  const RO = 0xeb9f8e, RT = 0xda897a, VA = 0xf4efe2, HA = 0x9a9690, KA = 0xa2503a, TU = 0x4a2c1c, KU = 0xd8ac3c, RH = 0x56685e, KL = 0x50646c, PR = 0x8a6a32;
  let PILT;
  const C = { apteek: cell(0, 0, 320, 64), raekoda: cell(0, 64, 320, 56), kell: cell(384, 0, 128, 128, 2), aken: cell(320, 0, 64, 96), purgid: cell(0, 128, 256, 128, 2), kaart: cell(256, 128, 256, 128, 2), tahvel: cell(0, 256, 192, 128, 2), pilt: cell(192, 256, 128, 160, 2), noot: cell(320, 256, 128, 96, 2) };
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647, F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, z, c, w = 500, f = 'Georgia,serif') => { g.fillStyle = c; g.font = `bold ${z}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }, o = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
    F('#fff', 0, 0, 512, 512);
    F('#f4efe2', 0, 0, 320, 64); t('APTEEK', 182, 34, 44, '#1d5a3a'); F('#1d7a46', 22, 26, 40, 14); F('#1d7a46', 35, 13, 14, 40);
    F('#efe6d2', 0, 64, 320, 56); t('RAEKODA', 160, 93, 36, '#5a3a1a');
    F('#3e566a', 320, 0, 64, 96); F('#566f84', 323, 3, 28, 42); F('#f4efe2', 350, 0, 4, 96); for (const y of [0, 46, 92]) F('#f4efe2', 320, y, 64, 4); F('#f4efe2', 320, 0, 3, 96); F('#f4efe2', 381, 0, 3, 96); F('rgba(255,255,255,.16)', 356, 6, 10, 34);
    o('#c99c34', 448, 64, 64); o('#1c2430', 448, 64, 56); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; t(['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i], 448 + Math.sin(a) * 43, 65 - Math.cos(a) * 43, 13, '#e8c45a', 22); }
    F('#4a2c1a', 0, 128, 256, 128); for (let j = 0; j < 3; j++) { F('#2a180c', 0, 164 + j * 43, 256, 5); for (let i = 0; i < 10; i++) { const x = 6 + i * 25, c = ['#e8e2d0', '#7a4a2a', '#3a6a5a', '#c8b890', '#5a7ac0'][(r() * 5) | 0]; F(c, x, 138 + j * 43, 18, 26); F('#222', x + 3, 134 + j * 43, 12, 5); F('#f4efe2', x + 2, 147 + j * 43, 14, 9); t(['KÖHA', 'PEA', 'MAO', 'UNI', 'KAAN', 'SALV', 'SOOL'][(r() * 7) | 0], x + 9, 152 + j * 43, 6, '#222', 13); } }
    F('#e6d8b4', 256, 128, 256, 128); g.strokeStyle = '#5a80a8'; g.lineWidth = 12; g.beginPath(); g.moveTo(256, 150); g.bezierCurveTo(350, 170, 420, 230, 512, 216); g.stroke(); g.fillStyle = '#b8603a'; for (let i = 0; i < 46; i++) F('#b8603a', 270 + r() * 200, 165 + r() * 80, 9 + r() * 8, 7 + r() * 6); F('#e79a8a', 352, 182, 26, 18); t('TARTU', 446, 146, 20, '#5a3a1a'); o('#c00', 365, 191, 4);
    F('#20362c', 0, 256, 192, 128); t('VOLIKOGU', 96, 278, 24, '#f4efe2'); ['1. auk tänaval', '2. auk eelarves', '3. kohv', '4. auk, uuesti'].forEach((q, i) => t(q, 96, 306 + i * 21, 17, '#e8f0e0', 176, 'sans-serif'));
    F('#c9a24a', 192, 256, 128, 160); F('#2c2a33', 200, 264, 112, 144); o('#e0b48c', 256, 316, 24); F('#1c1c24', 226, 340, 60, 60); F('#f4efe2', 248, 342, 16, 26); o('#dcd8d0', 240, 298, 14); o('#dcd8d0', 270, 298, 14); o('#dcd8d0', 256, 290, 16); o('#222', 248, 314, 2.6); o('#222', 264, 314, 2.6); F('#8a4a3a', 249, 330, 14, 3);
    F('#f4efe2', 320, 256, 128, 96); for (let j = 0; j < 5; j++) F('#444', 328, 274 + j * 8, 112, 1); for (let i = 0; i < 9; i++) { const y = 278 + (r() * 6 | 0) * 4; o('#222', 338 + i * 12, y, 4); F('#222', 341 + i * 12, y - 18, 1.5, 18); } t('KELLAMÄNG', 384, 334, 16, '#222');
  });
  const BX = [-15.5, -12.4, -9.3, -6.2, 6.2, 9.3, 12.4, 15.5];
  const kellaseier = (K, P, x, y, z, a) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; const h = (w, l) => { const q = new T.Group(), m = K.mesh(new T.BoxGeometry(w, l, .03), K.mat(0xf0d060), 0, l * .4, 0); q.add(m); g.add(q); K.lahti(q); return q; }, tund = h(.11, .72), min = h(.07, 1.08); min.position.z = .03; K.g.add(g); K.lahti(g); return () => { const k = K.G?.kell ?? 12; tund.rotation.z = -(k % 12) / 12 * PI * 2; min.rotation.z = -(k % 1) * PI * 2; }; };
  const kere = (P, lahe, mat) => {
    const { kast, nel, kolm, toru, lapp, kaar } = P, X = 18.3, Z = 9.8;
    kast(RO, -X, -2, -Z, X, 11.3, Z); kast(RO, -4.7, -2, Z, 4.7, 11.3, Z + .45);
    { const y = 11.6, R = 17.2, x = X + .5, z = Z + .5, r = 10.5; kast(VA, -x, 11.25, -z, x, y, z); kast(VA, -5.1, 11.25, Z, 5.1, y, Z + .95);
      nel(KA, [-x, y, z], [x, y, z], [r, R, 0], [-r, R, 0]); nel(KA, [x, y, -z], [-x, y, -z], [-r, R, 0], [r, R, 0]); kolm(KA, [x, y, z], [x, y, -z], [r, R, 0]); kolm(KA, [-x, y, -z], [-x, y, z], [-r, R, 0]); }
    { const z = Z + .7; kolm(RO, [-4.9, 11.6, z], [4.9, 11.6, z], [0, 15.2, z]); for (const s of [-1, 1]) { const a = [s * 5.2, 11.55, z + .12], b = [0, 15.3, z + .12], c = [0, 15.75, z + .12], d = [s * 5.2, 12, z + .12]; s < 0 ? nel(VA, a, b, c, d) : nel(VA, b, a, d, c); nel(KA, [s * 5.2, 12, z + .12], [0, 15.75, z + .12], [0, 15.75, 3], [s * 5.2, 12, 6]); if (s > 0) nel(KA, [0, 15.75, z + .12], [s * 5.2, 12, z + .12], [s * 5.2, 12, 6], [0, 15.75, 3]); }
      if (lahe) { kaar(VA, 0, 12.25, z, 0, 1.3, 2, .03); kaar(KL, 0, 12.4, z, 0, 1, 1.7, .06); for (const s of [-1, 1]) toru(VA, s * 1.15, 12.2, z + .05, .28, .08, 1.1, 6); toru(KU, 0, 14.35, z + .08, .3, .05, .5, 8); } }
    kast(RO, -2.7, 14.5, -2.7, 2.7, 20.4, 2.7); for (const s of [-1, 1]) for (const q of [-1, 1]) kast(VA, s * 2.82 - .22, 14.5, q * 2.82 - .22, s * 2.82 + .22, 20.4, q * 2.82 + .22);
    kast(VA, -3.15, 20.4, -3.15, 3.15, 20.9, 3.15);
    for (const s of [-1, 1]) for (const q of [-1, 1]) kast(VA, s * 2.05 - .32, 20.9, q * 2.05 - .32, s * 2.05 + .32, 24.6, q * 2.05 + .32);
    kast(VA, -2.6, 24.6, -2.6, 2.6, 25.3, 2.6);
    toru(RH, 0, 25.3, 0, 3.5, 2.3, 1.2, 8, PI / 8); toru(RH, 0, 26.5, 0, 2.3, 1.15, 1.3, 8, PI / 8); toru(VA, 0, 27.8, 0, 1.15, 1.15, 1.3, 8, PI / 8); toru(RH, 0, 29.1, 0, 1.4, 1.75, .6, 8, PI / 8); toru(RH, 0, 29.7, 0, 1.75, .25, 1.7, 8, PI / 8); toru(KU, 0, 31.4, 0, .1, .1, 1.3, 6); P.pall(KU, 0, 32.9, 0, .45); toru(KU, 0, 33.3, 0, .05, .05, 1.2, 4); kast(KU, .05, 34, -.04, 1, 34.4, .04);
    for (const [a, x, z] of [[0, 0, 2.7], [PI, 0, -2.7]]) { if (mat) lapp(mat, x, 16.6, z, a, 2.9, 2.9, .06, C.kell); else lapp(0x1c2430, x, 16.6, z, a, 2.6, 2.6, .06); }
    for (const a of [H2, -H2]) kaar(KL, a > 0 ? 2.7 : -2.7, 16, 0, a, 1.5, 3, .05);
    if (!lahe) return;
    for (const [x, y, z, r] of [[0, 22.6, 0, .75], [-1.1, 22.1, 1.2, .42], [1.1, 22.1, 1.2, .42], [-1.2, 22.2, -1.1, .36], [1.2, 22, -1.1, .5]]) { toru(PR, x, y, z, r, r * .55, r * .8, 8); toru(PR, x, y + r * .8, z, r * .55, r * .2, r * .35, 8); kast(TU, x - .05, y + r * 1.15, z - .05, x + .05, 24.6, z + .05); }
    for (const [a, b, c, d] of [[-2.9, 2.9, 2.9, 2.9], [-2.9, -2.9, 2.9, -2.9], [-2.9, -2.9, -2.9, 2.9], [2.9, -2.9, 2.9, 2.9]]) { kast(VA, a - .06, 21.95, b - .06, c + .06, 22.07, d + .06); for (let i = 1; i < 12; i++) { const x = a + (c - a) * i / 12, z = b + (d - b) * i / 12; kast(VA, x - .045, 20.9, z - .045, x + .045, 21.95, z + .045); } }
    for (const a of [0, H2, PI, -H2]) kaar(VA, Math.sin(a) * 2.33, 24.1, Math.cos(a) * 2.33, a, 3.4, .55, 0);
    kast(RT, -X - .06, 0, -Z - .06, X + .06, 4.5, Z + .06); kast(RT, -4.76, 0, Z, 4.76, 4.5, Z + .51);
    for (let y = .55; y < 4.4; y += .55) { kast(0xa95e54, -X - .08, y, -Z - .08, X + .08, y + .05, Z + .08); kast(0xa95e54, -4.78, y, Z, 4.78, y + .05, Z + .53); }
    kast(HA, -X - .18, 4.5, -Z - .18, X + .18, 4.85, Z + .18); kast(HA, -4.9, 4.5, Z, 4.9, 4.85, Z + .66); kast(HA, -X - .1, -2, -Z - .1, X + .1, .12, Z + .1);
    const aken = (x, y, z, a, w, h, up) => { lapp(VA, x, y - .16, z, a, w + .34, h + .32, .08); lapp(PILT, x, y, z, a, w, h, .11, C.aken); if (up) { const p = P.at(x, z, a); kolm(VA, p(-w / 2 - .25, y + h + .28, .12), p(w / 2 + .25, y + h + .28, .12), p(0, y + h + .68, .12)); } };
    for (const [z, a] of [[Z, 0], [-Z, PI]]) {
      const n = z > 0;
      for (const x of BX) { if (!(n && x == 12.4)) aken(x, 1.25, z + (n ? .06 : -.06), a, 1.3, 2.2); aken(x, 5.75, z, a, 1.35, 2.45, 1); aken(x, 9.05, z, a, 1.3, 1.6); }
      const zk = n ? Z + .45 : -Z;
      for (const x of [-2.9, 0, 2.9]) { aken(x, 5.75, zk, a, 1.45, 2.55, 1); aken(x, 9.05, zk, a, 1.35, 1.65); }
      if (!n) for (const x of [-2.9, 0, 2.9]) aken(x, 1.25, zk - .06, a, 1.3, 2.2);
      for (const x of [-17.9, -4.65, -1.45, 1.45, 4.65, 17.9]) { const q = Math.abs(x) < 5 ? zk : z; lapp(VA, x, 4.85, q, a, .42, 6.4, .05); lapp(VA, x, 10.95, q, a, .65, .3, .08); }
    }
    for (const s of [-1, 1]) for (const z of [-6.5, -2.2, 2.2, 6.5]) { const a = s * H2, x = s * X; aken(x + s * .06, 1.25, z, a, 1.3, 2.2); aken(x, 5.75, z, a, 1.35, 2.45, 1); aken(x, 9.05, z, a, 1.3, 1.6); }
    for (const [x, z] of [[-12, -2], [-7, 3], [7, -3], [12, 2]]) { kast(VA, x - .45, 13, z - .35, x + .45, 18, z + .35); kast(KA, x - .55, 18, z - .45, x + .55, 18.2, z + .45); }
    { const z = Z + .53; kaar(VA, 0, 0, z, 0, 3, 4.2, .02); kaar(TU, 0, .15, z, 0, 2.3, 3.7, .06); kast(0x2e1a10, -.03, .15, z + .06, .03, 3.6, z + .09); for (const s of [-1, 1]) { for (const y of [.5, 1.9]) lapp(0x6a4128, s * .58, y, z, 0, .7, 1.1, .09); kast(KU, s * .16 - .04, 1.5, z + .08, s * .16 + .04, 1.66, z + .16);
        kast(0x222222, s * 2.2 - .05, 2.6, z, s * 2.2 + .05, 2.7, z + .4); toru(0xfff0b0, s * 2.2, 2.2, z + .4, .12, .2, .42, 6); toru(0x222222, s * 2.2, 2.62, z + .4, .28, .02, .2, 6); }
      kast(HA, -2.1, -.9, z - .1, 2.1, .14, z + .55); kast(HA, -2.6, -.9, z - .1, 2.6, .03, z + 1); lapp(PILT, 0, 4.9, Z + .66, 0, 3.6, .6, .02, C.raekoda); }
    { const z = Z + .1; kaar(VA, 12.4, 0, z, 0, 2.2, 3.55, .02); kaar(TU, 12.4, .1, z, 0, 1.6, 3.2, .06); lapp(PILT, 12.4, 1.2, z, 0, 1, 1.4, .09, C.aken); lapp(PILT, 12.4, 3.68, z, 0, 3.6, .72, .12, C.apteek); kast(HA, 11.3, -.9, z - .1, 13.5, .08, z + .5);
      kast(0x1d7a46, 14, 3.1, z + .2, 14.16, 4, z + .5); kast(0x1d7a46, 14, 3.4, z, 14.16, 3.7, z + .75); }
    for (const x of [9.3, 15.5]) for (let i = 0; i < 4; i++) { const u = x - .45 + i * .3; toru([0x3a8a5a, 0xc86a2a, 0x3a5aa8, 0xa83a4a][i], u, 1.28, Z + .22, .1, .1, .28, 6); toru(VA, u, 1.56, Z + .22, .04, .04, .12, 5); }
  };
  const TUBA = (K, P, x0, z0, x1, z1, y, h, sein, por, lagi = 0xf2ead8) => {
    const { nel, kast, lapp } = P, w = x1 - x0, d = z1 - z0, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    if (por.length) { const n = Math.round(w / 1.1), m = Math.round(d / 1.1); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = x0 + w * i / n, b = x0 + w * (i + 1) / n, c = z0 + d * j / m, e = z0 + d * (j + 1) / m; nel(por[(i + j) % por.length], [a, y, e], [b, y, e], [b, y, c], [a, y, c]); } } else nel(por, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); nel(lagi, [x0, y + h, z0], [x1, y + h, z0], [x1, y + h, z1], [x0, y + h, z1]);
    for (const [x, z, a, l] of [[xm, z0, 0, w], [xm, z1, PI, w], [x0, zm, H2, d], [x1, zm, -H2, d]]) { lapp(sein, x, y, z, a, l, h); lapp(VA, x, y, z, a, l, .18, .02); lapp(VA, x, y + h - .25, z, a, l, .25, .02); }
    K.takista(x0 - .4, y, z0 - .4, x0, y + h, z1 + .4); K.takista(x1, y, z0 - .4, x1 + .4, y + h, z1 + .4); K.takista(x0, y, z0 - .4, x1, y + h, z0); K.takista(x0, y, z1, x1, y + h, z1 + .4); K.pind(x0, z0, x1, z1, y);
  };
  const uksepilt = (P, x, y, z, a, w = 1.5) => { P.kaar(VA, x, y, z, a, w + .3, 3.05, .02); P.kaar(TU, x, y, z, a, w, 2.9, .09); const p = P.at(x, z, a); P.kast(KU, p(w * .3, 0, .08)[0] - .05, y + 1.2, p(w * .3, 0, .08)[2] - .05, p(w * .3, 0, .08)[0] + .05, y + 1.34, p(w * .3, 0, .08)[2] + .05); };
  const heli = (K, n) => K.G?.fx?.(n), mina = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, k, p, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(p, t); } }, loe = (K, k) => K.o[k] = (K.o[k] || 0) + 1;
  const kellad = (K, x, z, noodid, samm = .45) => noodid.forEach((n, i) => K.G.hiljem(i * samm, () => { const f = 523 * 2 ** (n / 12), [X, Z] = K.linna(x, z); K.G.varu?.helid?.mangi('kell', X, Z, 1, { R: 190, dur: 3, f: (t0, o, q) => q.kell(f, 2, .45, t0, o) }); }));
  const LUGU = [[0, 4, 7, 4, 0, 7, 12, 7], [7, 5, 4, 2, 4, 5, 7, 0], [12, 11, 12, 7, 9, 7, 5, 4]];

  Koht({
    id: 'tartu_raekoda', nimi: 'Tartu raekoda', x: 117185.6, z: 113712.2, a: 2.048, r: 24, kaugus: 700, etak: [719819], takso: [117222, 113696, -1.22],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1, PILT); P.lopp();
      K.takista(-18.3, -3, -9.8, 18.3, 18, 9.8); K.takista(-4.7, -3, 9.8, 4.7, 12, 10.25); K.pind(-2.6, 10.3, 2.6, 11.4, (x, z) => .14 - Math.max(0, z - 10.6) * .2);
      const seier = [kellaseier(K, P, 0, 18.05, 2.82, 0), kellaseier(K, P, 0, 18.05, -2.82, PI)]; K.tick(() => seier.forEach(f => f()));
      K.uks(0, 10.5, 0, { to: 'fuajee', label: 'Astu raekotta', w: 2.3 }); K.uks(12.4, 10.2, 0, { to: 'apteek', label: 'Astu apteeki', w: 1.6 });
      K.tegu({ id: 'kellamang', x: -5, z: 14, r: 3, label: 'Kuula kellamängu', fn: () => { const n = loe(K, 'kuulas'); kellad(K, 0, 0, LUGU[n % 3]); mina(K, ['kuula, linn mängib', 'seda ma tean. vist', 'ilusam kui mu äratus'][(n - 1) % 3], 3); punkt(K, 'p_k', 60, 'kuulasid raekoja kellamängu'); } });
      K.tegu({ id: 'aeg', x: 5, z: 14, r: 2.5, label: 'Vaata tornikella', fn: () => { const k = K.G.kell ?? 12; mina(K, `kell on ${Math.floor(k)}.${String(Math.floor(k % 1 * 60)).padStart(2, '0')}. ${k > 17 ? 'õlle aeg' : 'liiga vara õlleks. vist'}`, 2.6); } });
    },
    kauge(K) { World.ground(117185.6, 113712.2); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 4.6, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K, 0, .08), { kast, toru, lapp, nel } = P;
        TUBA(K, P, -5, -9.3, 5, 9.3, 0, 4.4, 0xf0d9a8, [0xb9a890, 0x8c7c68]);
        kast(0x8a2c2c, -1, 0, -5, 1, .03, 9.2);
        uksepilt(P, 0, 0, 9.3, PI, 2.3); K.uks(0, 9, PI, { to: null, label: 'Mine välja', w: 2.3 });
        uksepilt(P, 5, 0, 2, -H2); K.uks(4.7, 2, -H2, { to: 'apteek', label: 'Mine apteeki' });
        uksepilt(P, -5, 0, 2, H2); K.uks(-4.7, 2, H2, { to: 'saal', label: 'Mine volikogu saali' });
        for (let i = 0; i < 9; i++) kast(TU, 2.6 + i * .2, 0, -8.9, i < 8 ? 2.8 + i * .2 : 4.8, i * .34 + .1, -7.7); kast(TU, 2.4, 0, -7.75, 2.52, 1.2, -7.63); K.takista(2.5, 0, -9.3, 5, 3, -7.6); K.uks(3.2, -7.4, 0, { to: 'torn', label: 'Roni torni', w: 1.2 });
        kast(TU, -2, 0, -6.6, 2, 1.05, -5.8); kast(VA, -2.15, 1.05, -6.75, 2.15, 1.12, -5.65); K.takista(-2.15, 0, -6.75, 2.15, 1.15, -5.65); kast(0x222228, -.9, 1.12, -6.2, -.3, 1.55, -6.14); toru(KU, 1.2, 1.12, -6.1, .14, .03, .16, 8);
        lapp(PILT, 0, 1.7, -9.3, 0, 1.6, 2, .03, C.pilt);
        kast(TU, -3.9, 0, -.9, -2.1, .8, 1.3); P.nel(PILT, [-3.8, .81, 1.2], [-2.2, .81, 1.2], [-2.2, .81, -.8], [-3.8, .81, -.8], C.kaart); K.takista(-3.9, 0, -.9, -2.1, .9, 1.3);
        for (let i = 0; i < 14; i++) { const x = -3.6 + (i % 4) * .4, z = -.5 + (i >> 2) * .42; kast(0xe79a8a, x, .82, z, x + .2, .95, z + .18); kast(KA, x - .02, .95, z - .02, x + .22, 1.02, z + .2); } kast(VA, -2.6, .82, .7, -2.4, 1.25, .9); toru(KA, -2.5, 1.25, .8, .16, 0, .22, 4);
        kast(TU, 4.2, 0, 4.2, 4.9, .45, 6.6); kast(TU, 4.82, .45, 4.2, 4.95, 1.1, 6.6); K.takista(4.2, 0, 4.2, 4.95, .46, 6.6); K.iste(4.5, 5, -H2, { h: .46 }); K.iste(4.5, 6, -H2, { h: .46 });
        toru(KU, 0, 3.2, 0, .5, .08, .5, 8); toru(TU, 0, 3.7, 0, .03, .03, .7, 4); for (let i = 0; i < 6; i++) toru(0xfff4c8, Math.sin(i) * .48, 3.2, Math.cos(i) * .48, .07, .02, .24, 5);
        P.lopp(); K.valgus(0, 3.4, 0, 0xffe8c0, 9, 14); K.valgus(0, 3.2, -6, 0xffe2b0, 5, 9);
        const inf = K.inimene({ x: -.4, z: -7.3, a: 0, nimi: 'infoleti Kadri', pose: 'seisab', jutt: ['tere tulemast. kaarti v', 'torn on üleval, vets on allkorrusel. vist', 'linnapea on lõunal, alates teisipäevast', 'apteek on siit paremal. või vasakul, kuidas seisad', 'kellamäng mängib ise. enamasti'], look: { top: 0x3a4a6a, hair: 0xb88a4a, age: 34, female: 1 } });
        K.tegu({ id: 'kaart', x: -1.5, z: 0, r: 1.2, label: 'Uuri linna maketti', fn: () => { mina(K, ['see roosa kast oleme meie', 'otsin kõrtsi. neid on mitu', 'jõgi on õigel pool, hea', 'mu maja pole peal, solvav'][loe(K, 'makett') % 4], 2.6); punkt(K, 'p_m', 30, 'leidsid ennast maketilt'); } });
        K.tegu({ id: 'kella', x: 1.2, z: -4.9, r: 1.3, label: 'Löö letikella', fn: () => { heli(K, 'ring'); K.G.say(inf, ['ma olen siinsamas', 'üks kord aitab', 'see kell on kirjade jaoks', 'veel kord ja saad kaardi vastu pead'][loe(K, 'letikell') % 4], 2.4); } });
      } },
      saal: { h: 4.6, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K, 0, .08), { kast, toru, lapp, nel } = P;
        TUBA(K, P, -17.8, -9.3, -5, 9.3, 0, 4.4, 0xdfe0c8, [0x8a6440, 0x815c3a]);
        for (const z of [-6, -2, 2, 6]) lapp(PILT, -17.8, 1, z, H2, 1.4, 2.3, .03, C.aken);
        for (const x of [-15, -11.4]) { lapp(PILT, x, 1, 9.3, PI, 1.4, 2.3, .03, C.aken); lapp(PILT, x, 1.2, -9.3, 0, 1.4, 1.8, .03, C.pilt); }
        uksepilt(P, -5, 0, 2, -H2); K.uks(-5.3, 2, -H2, { to: 'fuajee', label: 'Mine fuajeesse' });
        kast(0x2f5a44, -14.8, .72, -1, -8, .8, 1); kast(TU, -14.4, 0, -.6, -14.1, .72, .6); kast(TU, -8.7, 0, -.6, -8.4, .72, .6); K.takista(-14.8, 0, -1, -8, .85, 1);
        const tool = (x, z, a, c = 0x7a2a2a) => { const q = P.at(x, z, a), k = (u, y, v, w, h, d, m) => { const [X, , Z] = q(u, 0, v), s = Math.abs(Math.sin(a)) > .5; kast(m, X - (s ? d : w) / 2, y, Z - (s ? w : d) / 2, X + (s ? d : w) / 2, y + h, Z + (s ? w : d) / 2); }; for (const u of [-.2, .2]) for (const v of [-.2, .2]) k(u, 0, v, .05, .42, .05, TU); k(0, .4, 0, .48, .08, .48, c); k(0, .48, -.22, .46, .7, .06, c); K.takista(x - .24, 0, z - .24, x + .24, .42, z + .24); K.iste(x, z, a, { h: .48 }); };
        for (let i = 0; i < 5; i++) { tool(-13.9 + i * 1.35, 1.55, PI); tool(-13.9 + i * 1.35, -1.55, 0); }
        for (let i = 0; i < 5; i++) { const x = -13.9 + i * 1.35; nel(VA, [x - .15, .83, .75], [x + .15, .83, .75], [x + .15, .83, .35], [x - .15, .83, .35]); toru(0xbcd8e0, x + .3, .8, -.5, .05, .06, .14, 6); }
        tool(-15.8, 0, H2, 0x9a2222); kast(KU, -16.14, 1.18, -.3, -16, 1.45, .3);
        lapp(PILT, -8.2, 1.2, -9.3, 0, 2.6, 1.75, .04, C.tahvel); lapp(PILT, -8.4, 1.2, 9.3, PI, 1.5, 1.9, .04, C.pilt);
        for (const x of [-14, -8.8]) { toru(KU, x, 3.4, 0, .45, .08, .45, 8); toru(TU, x, 3.85, 0, .03, .03, .55, 4); for (let i = 0; i < 6; i++) toru(0xfff4c8, x + Math.sin(i) * .42, 3.4, Math.cos(i) * .42, .06, .02, .22, 5); }
        P.lopp(); K.valgus(-14, 3.5, 0, 0xffe8c0, 8, 13); K.valgus(-8.6, 3.5, 0, 0xffe8c0, 8, 13);
        const vana = K.inimene({ x: -7.4, z: -6.6, a: -.4, nimi: 'volikogu Arvo', pose: 'seisab', jutt: ['koosolek algas kell kümme. eelmisel aastal', 'me arutame auku. auk ootab', 'hääletame: kes on kohvi poolt', 'ära istu punasele, see on eelarvest ostetud', 'su sõbrad tahtsid siia sauna. lükati tagasi'], look: { top: 0x2a2a34, hair: 0xb0aca4, glasses: 1, age: 63 } });
        K.tegu({ id: 'haamer', x: -15.2, z: 1.4, r: 1.5, label: 'Löö haamriga', fn: () => { heli(K, 'hit'); const n = loe(K, 'haamer'); mina(K, ['VASTU VÕETUD', 'õlu on nüüd seaduslik', 'järgmine punkt: lõuna', 'istung on lõppenud. igaveseks'][(n - 1) % 4], 2.4); if (n == 2) K.G.say(vana, 'sa pole isegi valitud', 2.4); punkt(K, 'p_h', 70, 'võtsid ainuisikuliselt määruse vastu'); } });
        K.tegu({ id: 'konet', x: -10, z: 3.4, r: 1.6, label: 'Pea kõne', fn: () => { mina(K, ['kallid linlased. edasi ei tulnud', 'ma luban igasse kraani longerot', 'sild saab veel kõveram', 'aitäh, ma ei võta küsimusi'][loe(K, 'kone') % 4], 2.8); K.G.hiljem(2.6, () => K.G.say(vana, K.pick(['aplaus, palun väike', 'protokolli: ei midagi', 'sama hea kui päris']), 2.4)); punkt(K, 'p_n', 50, 'pidasid volikogus kõne'); } });
      } },
      apteek: { h: 4.6, valgus: { taevas: 0xfff8ec, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K, 0, .08), { kast, toru, lapp, nel } = P;
        TUBA(K, P, 5, -9.3, 17.8, 9.3, 0, 4.4, 0xcfe0cc, [0xa89c88, 0x5e6e62]);
        uksepilt(P, 12.4, 0, 9.3, PI, 1.7); K.uks(12.4, 9, PI, { to: null, label: 'Mine välja', w: 1.6 });
        uksepilt(P, 5, 0, 2, H2); K.uks(5.3, 2, H2, { to: 'fuajee', label: 'Mine fuajeesse' });
        for (const x of [9.3, 15.5]) lapp(PILT, x, 1.1, 9.3, PI, 1.4, 2.2, .03, C.aken);
        for (let i = 0; i < 4; i++) { lapp(PILT, 7.4 + i * 2.75, .5, -9.3, 0, 2.6, 1.3, .06, C.purgid); lapp(PILT, 7.4 + i * 2.75, 1.85, -9.3, 0, 2.6, 1.3, .06, C.purgid); }
        kast(TU, 7.5, 0, -6.4, 14.5, 1.05, -5.6); kast(0xe8e4d8, 7.35, 1.05, -6.55, 14.65, 1.13, -5.45); K.takista(7.35, 0, -6.55, 14.65, 1.15, -5.45);
        for (const [x, c] of [[8, 0x3a8a5a], [8.45, 0xc86a2a], [8.9, 0x3a5aa8], [13.5, 0xa83a4a], [13.95, 0x3a8a5a]]) { toru(c, x, 1.13, -6, .16, .16, .34, 8); toru(VA, x, 1.47, -6, .07, .03, .16, 6); }
        toru(KU, 11.9, 1.13, -6, .06, .04, .42, 6); kast(KU, 11.45, 1.53, -6.02, 12.35, 1.57, -5.98); for (const s of [-.45, .45]) toru(KU, 11.9 + s, 1.3, -6, .17, .2, .05, 8);
        kast(0xf4f2ea, 15.6, 0, .2, 16.6, .16, 1.2); kast(0xf4f2ea, 16.45, .16, .6, 16.6, 1.8, .8); toru(VA, 16.45, 1.8, .7, .26, .26, .1, 10); K.takista(16.4, 0, .5, 16.7, 1.9, .9);
        kast(TU, 16.4, 0, -4.4, 17.2, .9, -3.6); toru(0x9ac8c8, 16.8, .9, -4, .34, .34, .55, 10); toru(TU, 16.8, 1.45, -4, .36, .3, .1, 10); for (let i = 0; i < 6; i++) kast(0x1c2414, 16.45, 1.02 + i * .07, -4.1 + i % 3 * .08, 16.52, 1.07 + i * .07, -3.96 + i % 3 * .08); K.takista(16.4, 0, -4.4, 17.2, 1.5, -3.6);
        kast(TU, 17.3, 0, 3, 17.8, 2.6, 7); lapp(PILT, 17.3, .2, 4, -H2, 1.9, 1.15, .02, C.purgid); lapp(PILT, 17.3, 1.4, 4, -H2, 1.9, 1.15, .02, C.purgid); lapp(PILT, 17.3, .2, 6, -H2, 1.9, 1.15, .02, C.purgid); lapp(PILT, 17.3, 1.4, 6, -H2, 1.9, 1.15, .02, C.purgid); K.takista(17.3, 0, 3, 17.8, 2.6, 7);
        for (const [z, i] of [[4.6, 0], [5.8, 1]]) { kast(TU, 7, 0, z - .3, 7.6, .45, z + .3); K.takista(7, 0, z - .3, 7.6, .45, z + .3); K.iste(7.3, z, H2, { h: .46 }); }
        P.lopp(); K.valgus(11, 3.6, -4, 0xfff4e0, 9, 14); K.valgus(11, 3.6, 4, 0xfff4e0, 7, 12);
        const roht = K.inimene({ x: 10.4, z: -7.2, a: 0, nimi: 'proviisor Ene', pose: 'seisab', jutt: ['pea valutab v kõht v mõlemad', 'see apteek on siin kauem kui sinu suguvõsa mäletab', 'kaane enam ei müü. vaatad niisama', 'vett joo. tasuta rohi, keegi ei usu', 'retsepti pole, naeratust ka mitte'], look: { top: 0xf0eee8, hair: 0x7a4a2a, glasses: 1, age: 52, female: 1 } });
        K.tegu({ id: 'rohi', x: 9, z: -4.6, r: 1.3, label: 'Küsi pohmellirohtu (2 €)', fn: () => { const G = K.G; if (!G.maksa(2)) return G.say(roht, 'raha enne, siis pea terveks', 2.4); heli(K, 'gulp'); G.S.drunk = Math.max(0, (G.S.drunk || 0) - 30); G.say(roht, K.pick(['neela ja ära küsi mis see oli', 'kurgivesi pudelis. töötab', 'homme tänad']), 2.6); punkt(K, 'p_r', 60, 'ostsid pohmellirohtu'); } });
        K.tegu({ id: 'klaret', x: 13, z: -4.6, r: 1.3, label: 'Proovi köharohtu', fn: () => { const G = K.G, n = loe(K, 'koha'); if (n > 2) return G.say(roht, 'sa ei köhi, sa lihtsalt tahad', 2.6); heli(K, 'gulp'); G.S.drunk = Math.min(100, (G.S.drunk || 0) + 7); mina(K, ['maitseb nagu lagrits ja kahetsus', 'ma ei köhi enam kunagi'][n - 1], 2.6); punkt(K, 'p_kh', 40, 'jõid apteegi köharohtu'); } });
        K.tegu({ id: 'kaal', x: 14.9, z: .7, r: 1.2, label: 'Astu kaalule', fn: () => { heli(K, 'clank'); mina(K, K.G.who == 'habe' ? 'kaal näitab: tule üksinda' : ['kaheksakümmend ja habe', 'koos saabastega, see ei loe', 'eile oli vähem'][loe(K, 'kaalu') % 3], 2.6); punkt(K, 'p_ka', 30, 'kaalusid ennast apteegis'); } });
        K.tegu({ id: 'kaanid', x: 15.6, z: -3.4, r: 1.2, label: 'Koputa kaanipurgile', fn: () => { heli(K, 'clank'); mina(K, ['üks vaatas vastu', 'nad plaanivad midagi', 'see paks on juba söönud', 'ma nimetan selle Peetriks'][loe(K, 'kaan') % 4], 2.6); punkt(K, 'p_kn', 25, 'tutvusid kaanidega'); } });
      } },
      torn: { h: 3.6, valis: true, auk: false, valgus: { taevas: 0xfff0d8, maa: 0x6a5644 }, tee(K) {
        pildid(K); const P = Pliiats(K, 0, .08), { kast, toru, lapp, nel, pall } = P, Y = 21, x = 3.6;
        nel(0x7a5a3a, [-x, Y, x], [x, Y, x], [x, Y, -x], [-x, Y, -x]); nel(0x5a4028, [-x, Y + 3.5, -x], [x, Y + 3.5, -x], [x, Y + 3.5, x], [-x, Y + 3.5, x]); K.pind(-x, -x, x, x, Y);
        for (const s of [-1, 1]) for (const q of [-1, 1]) kast(VA, s * x - .35, Y, q * x - .35, s * x + .35, Y + 3.5, q * x + .35);
        for (const [a, b, c, d] of [[-x, x, x, x], [-x, -x, x, -x], [-x, -x, -x, x], [x, -x, x, x]]) { kast(VA, a - .08, Y + 1.05, b - .08, c + .08, Y + 1.17, d + .08); kast(VA, a - .1, Y + 3.2, b - .1, c + .1, Y + 3.5, d + .1); for (let i = 1; i < 16; i++) { const X = a + (c - a) * i / 16, Z = b + (d - b) * i / 16; kast(VA, X - .05, Y, Z - .05, X + .05, Y + 1.05, Z + .05); } }
        K.takista(-x - .3, Y, -x - .3, -x + .15, Y + 4, x + .3); K.takista(x - .15, Y, -x - .3, x + .3, Y + 4, x + .3); K.takista(-x, Y, -x - .3, x, Y + 4, -x + .15); K.takista(-x, Y, x - .15, x, Y + 4, x + .3);
        kast(TU, -3.5, Y + 3.25, -.1, 3.5, Y + 3.45, .1); const kellad3 = [];
        for (let i = 0; i < 7; i++) { const u = -2.7 + i * .9, r = .42 - i * .035, g = new T.Group(); g.position.set(u, Y + 3.25, 0); const q = K.mesh(new T.CylinderGeometry(r * .5, r, r * 1.3, 10), K.mat(PR), 0, -r * 1.1, 0); g.add(q); K.g.add(g); K.lahti(g); kellad3.push(g); }
        kast(TU, -1.2, Y, -3.1, 1.2, Y + .9, -2.5); for (let i = 0; i < 11; i++) { const u = -1 + i * .2; kast(0xc8a46a, u - .035, Y + .9, -2.75, u + .035, Y + .96, -2.3); kast(0x2a2a2c, u - .012, Y + .9, -2.8, u + .012, Y + 2.7, -2.776); } K.takista(-1.2, Y, -3.1, 1.2, Y + 1, -2.3);
        lapp(PILT, 0, Y + 1.25, -2.95, 0, .9, .68, 0, C.noot);
        kast(TU, -.6, Y, -1.8, .6, Y + .5, -1.45); K.iste(0, -1.6, PI, { h: .52, y: Y });
        kast(TU, -3.2, Y, 1.9, -2.4, Y + .8, 2.6); K.takista(-3.2, Y, 1.9, -2.4, Y + .8, 2.6); toru(0x8a9098, -2.8, Y + .8, 2.25, .12, .1, .3, 8);
        for (let i = 0; i < 5; i++) { const u = -2 + i * .9; toru(0x8a8a92, u, Y + 1.17, x - .05, .09, .06, .13, 6); toru(0x8a8a92, u + .07, Y + 1.28, x - .02, .05, .03, .09, 5); }
        P.lopp(); K.valgus(0, Y + 2.8, 0, 0xffe8c0, 6, 9);
        let lookus = 0; K.tick((dt, t) => { lookus = Math.max(0, lookus - dt); kellad3.forEach((g, i) => g.rotation.x = lookus ? Math.sin(t * 6 + i * 1.7) * .25 * Math.min(1, lookus / 2) : 0); });
        K.uks(3, -1.4, -H2, { to: 'fuajee', label: 'Roni alla', y: Y, w: 1 }); kast(TU, 2.4, Y + .01, -1.95, 3.4, Y + .05, -.85); P.lopp();
        K.tegu({ id: 'mang', x: 0, z: -1.6, y: Y, r: 1.7, label: 'Mängi kellamängu', fn: () => { const n = loe(K, 'mang'); lookus = 5; kellad(K, 0, 0, n % 4 == 0 ? [0, 1, 6, 1, 11, 2, 0, 13] : LUGU[n % 3], n % 4 == 0 ? .3 : .45); mina(K, n % 4 == 0 ? 'vale pulk. kogu linn kuulis' : K.pick(['kogu plats vaatab üles', 'ma olen nüüd muusik', 'rusikatega käib paremini']), 3); punkt(K, 'p_mg', 150, 'mängisid tornis kellamängu'); } });
        K.tegu({ id: 'vaade', x: 0, z: 2.6, y: Y, r: 1.6, label: 'Vaata platsile', fn: () => { mina(K, ['sealt nad suudlevad. terve päeva', 'viltune maja on ikka viltu', 'jõgi paistab. vesi ka', 'keegi all lehvitab. või kakleb'][loe(K, 'vaade') % 4], 2.8); punkt(K, 'p_v', 40, 'vaatasid Tartut ülevalt'); } });
        K.tegu({ id: 'tuvi', x: 2, z: 2.4, y: Y, r: 1.2, label: 'Räägi tuviga', fn: () => { mina(K, ['kurr kurr sulle ka', 'ta elab siin üürita', 'ta ei kuule enam ammu midagi'][loe(K, 'tuvid') % 3], 2.6); } });
      } }
    }, tapp: []
  });
}
