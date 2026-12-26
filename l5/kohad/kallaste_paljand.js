// Kallaste red sandstone cliff on lake Peipsi: banded red wall full of swallow holes, two shallow caves, grass and pines on top, wooden stairs down to the sand, a woman selling smoked fish. Frame: at the foot of the wall, +z out to the lake, +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 141628, Z0 = 81780, PUU = 0x8a6a46, TUME = 0x4a3420, MUST = 0x2a140e, ROHI = 0x8a9260;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); },
      toru(m, x, y, z, r0, r1, h, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp(g) { for (const [m, q] of B) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); o.computeVertexNormals(); if (g) g.add(new T.Mesh(o, m)); else K.mesh(o, m); } B.clear(); }
    };
  };
  let LK, SL;
  const pildid = K => {
    if (LK) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    LK = K.tex(256, 256, g => {
      g.fillStyle = '#b4573a'; g.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256;) { const h = 4 + r() * 16; g.fillStyle = ['#a8462f', '#c0664a', '#b85a38', '#cc7c58', '#9c3f2c', '#d69a74'][r() * 6 | 0]; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x * .049 + y) * 3); for (let x = 256; x >= 0; x -= 32) g.lineTo(x, y + h + Math.sin(x * .049 + y * 2) * 3); g.fill(); y += h; }
      for (let i = 0; i < 1400; i++) { g.fillStyle = r() < .5 ? 'rgba(80,25,15,.28)' : 'rgba(245,200,160,.22)'; g.fillRect(r() * 256, r() * 256, 1 + r() * 7, 1 + r() * 2); }
    });
    LK.map.wrapS = LK.map.wrapT = T.RepeatWrapping; LK.emissive = new T.Color(0xffffff); LK.emissiveMap = LK.map; LK.emissiveIntensity = .08;
    SL = K.tex(512, 128, g => { g.fillStyle = '#f0e8cc'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#5a3a20'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 116); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#7a2e1c'; g.font = 'bold 46px Georgia,serif'; g.fillText('KALLASTE PALJAND', 256, 48, 480); g.fillStyle = '#2a1a10'; g.font = 'bold 28px Georgia,serif'; g.fillText('liivakivi ja pääsukesed. ära kraabi', 256, 94, 480); });
  };
  const PIIR = [[-36, 8], [-30, 6], [-20, 2], [-10, -.5], [0, 0], [10, 1], [20, 0], [30, -2], [50, -6]];
  const zf = x => { for (let i = 1; i < PIIR.length; i++) if (x <= PIIR[i][0]) { const [a, p] = PIIR[i - 1], [b, q] = PIIR[i]; return p + (q - p) * Math.max(0, (x - a) / (b - a)); } return -6; };
  const lohk = (x, y) => Math.sin(x * 1.3 + y * .8) * .22 + Math.sin(x * .47 - y * 2.1) * .2 + Math.sin(x * 3.1 + y * 4.3) * .07;
  const KOOPAD = [[-8, -4, 2.8], [10, 13, 2.6]];
  const maa = () => {
    const y0 = World.ground(X0, Z0), g = (x, z) => World.ground(X0 + z, Z0 - x) - y0, sm = (a, b, v) => Math.max(0, Math.min(1, (v - a) / (b - a)));
    const jalg = x => g(x, zf(x)), taga = x => zf(x) - 16, ylal = x => { const k = sm(-36, -24, x) * (1 - sm(40, 50, x)); return jalg(x) + k * Math.max(4.4, Math.min(6.5, g(x, taga(x)) - .8 - jalg(x))); };
    const pealt = (x, z) => { const a = taga(x), k = sm(a, zf(x), z), y = g(x, a) - .05; return y + (ylal(x) - y) * k; };
    return { g, jalg, taga, ylal, pealt };
  };
  const KY = 24, KA = 36;
  const kalju = (K, P, M, lahe) => {
    const step = lahe ? 1 : 4;
    for (let x = -36; x < 50; x += step) {
      const x1 = x + step, koobas = KOOPAD.find(k => x >= k[0] && x < k[1]);
      const veerg = q => { const f = M.jalg(q), t = M.ylal(q), l = [f - 1.2, f + .9, f + 1.8, f + 2.7]; for (let i = 1; i <= 3; i++) l.push(f + 2.7 + (t - f - 2.7) * i / 3); return l.map((y, i) => [q, y, zf(q) + (lahe && i < 6 ? lohk(q, y - f) : 0) - (i == 6 ? .05 : 0) - (koobas && i < 4 ? .25 : 0)]); };
      const A = veerg(x), C = veerg(x1);
      for (let i = koobas && lahe ? 3 : 0; i < 6; i++) if (C[i + 1][1] > C[i][1] - .01 || A[i + 1][1] > A[i][1] - .01) P.nel(LK, A[i], C[i], C[i + 1], A[i + 1], [[x / 7, A[i][1] / 6], [x1 / 7, C[i][1] / 6], [x1 / 7, C[i + 1][1] / 6], [x / 7, A[i + 1][1] / 6]]);
      for (let j = 0; j < 4; j++) { const p = (q, k) => [q, M.pealt(q, M.taga(q) + (zf(q) - .05 - M.taga(q)) * k), M.taga(q) + (zf(q) - .05 - M.taga(q)) * k]; P.nel(j == 3 ? 0x9a8a5c : ROHI, p(x, (j + 1) / 4), p(x1, (j + 1) / 4), p(x1, j / 4), p(x, j / 4)); }
    }
  };
  Koht({
    id: 'kallaste_paljand', nimi: 'Kallaste liivakivipaljand', x: X0, z: Z0, a: H2, r: 58, kaugus: 600, etak: [], takso: [141535.2, 81766, 0],
    valis(K) {
      pildid(K); const M = maa(), P = Pliiats(K), G = () => K.G, o = K.o, { g, jalg, taga, ylal, pealt } = M;
      kalju(K, P, M, 1);
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 260; i++) { const x = -26 + r() * 66, f = jalg(x), t = ylal(x), y = t - .5 - r() * r() * 2.4; if (y < f + 2.8) continue; const z = zf(x) + lohk(x, y - f) + .09, w = .06 + r() * .07; P.kolm(MUST, [x - w, y, z], [x, y - w * .7, z], [x + w, y, z]); P.kolm(MUST, [x - w, y, z], [x + w, y, z], [x, y + w * .7, z]); }
      for (const [a, b, h] of KOOPAD) {
        const f = x => jalg(x), c = f((a + b) / 2) + h, z0 = zf(a) - 2.9, z1 = zf(b) - 2.9;
        P.nel(0x7a3222, [a, f(a) - 1, z0], [b, f(b) - 1, z1], [b, c, z1], [a, c, z0]); P.nel(0x94402a, [a, f(a) - 1, zf(a) - .1], [a, f(a) - 1, z0], [a, c, z0], [a, c, zf(a) - .1]); P.nel(0x94402a, [b, f(b) - 1, z1], [b, f(b) - 1, zf(b) - .1], [b, c, zf(b) - .1], [b, c, z1]); P.nel(0x682a1c, [a, c, z0], [b, c, z1], [b, c, zf(b) + .1], [a, c, zf(a) + .1]);
        for (let x = a; x < b; x++) P.nel(LK, [x, c, zf(x) + .1], [x + 1, c, zf(x + 1) + .1], [x + 1, c + .25, zf(x + 1) - .2], [x, c + .25, zf(x) - .2]);
        for (const [x, q] of [[a, 1], [b, -1]]) { const Z = zf(x) + .14, uv = [[x / 7, c / 6], [(x + q) / 7, c / 6], [x / 7, (c - 1.2) / 6]], p = [[x - q * .3, c + .1, Z], [x + q * 1.5, c + .1, Z], [x - q * .3, c - 1.6, Z]]; P.kolm(LK, ...(q > 0 ? [p[0], p[2], p[1]] : p), q > 0 ? [uv[0], uv[2], uv[1]] : uv); if (q > 0) P.kolm(LK, [x - .3, f(x) - .4, Z], [x + .55, f(x) - .4, Z], [x - .3, c - 1.4, Z]); else P.kolm(LK, [x - .55, f(x) - .4, Z], [x + .3, f(x) - .4, Z], [x + .3, c - 1.4, Z]); }
        for (let x = a; x < b; x++) { const q = (x, z) => [x, g(x, z) + .06, z]; P.nel(0xc89a74, q(x, zf(x) + .4), q(x + 1, zf(x + 1) + .4), q(x + 1, zf(x + 1) - 1.3), q(x, zf(x) - 1.3)); P.nel(0xb08060, q(x, zf(x) - 1.3), q(x + 1, zf(x + 1) - 1.3), q(x + 1, zf(x + 1) - 2.9), q(x, zf(x) - 2.9)); }
        K.takista(a, -12, Math.min(z0, z1) - 1.2, b, c, Math.min(z0, z1));
      }
      for (let x = -36; x < 50; x++) { const k = KOOPAD.find(k => x >= k[0] && x < k[1]), z = Math.min(zf(x), zf(x + 1)), t = Math.min(ylal(x), ylal(x + 1)) - .3, f = jalg(x); if (t - f < .6) continue; if (!k) K.takista(x, f - 4, z - .9, x + 1, t, z - .05); else { K.takista(x, f + k[2], z - .9, x + 1, t, z - .05); if (x == k[0]) K.takista(x - .25, f - 4, z - 2.9, x, t, z); if (x == k[1] - 1) K.takista(x + 1, f - 4, z - 2.9, x + 1.25, t, z); } }
      K.pind(-36, -22, 50, 9, (x, z) => z >= taga(x) && z <= zf(x) - .02 ? pealt(x, z) : -1e9);
      const ya = ylal(KY), yb = g(KA + 1, zf(KA + 1) + 1) + .05, ty = x => x < KY ? ya : ya + (yb - ya) * Math.min(1, (x - KY) / (KA - KY));
      K.pind(KY - 3, -6, KA, 6, (x, z) => z > zf(x) - .2 && z < zf(x) + 2 ? ty(x) : -1e9);
      for (let i = 0, n = 30; i < n; i++) { const x = KY + (KA - KY) * i / n, x1 = KY + (KA - KY) * (i + 1) / n, y = ty(x1); P.kast(i % 2 ? PUU : 0x7c5e3e, x, y - .12, zf(x) - .05, x1, y, zf(x) + 1.85); }
      P.kast(PUU, KY - 3, ya - .14, zf(KY - 1) - .4, KY, ya, zf(KY - 1) + 1.85);
      for (let x = KY - 3; x < KA; x += 1.5) { const x1 = x + 1.5, y = ty(x), y1 = ty(x1), z = zf(x) + 1.9, z1 = zf(x1) + 1.9; P.kast(TUME, x - .06, jalg(x) - .5, z - .06, x + .06, y + 1, z + .06); P.nel(TUME, [x, y + .92, z], [x1, y1 + .92, z1], [x1, y1 + 1.02, z1], [x, y + .92 + .1, z]); P.nel(TUME, [x1, y1 + .92, z1], [x, y + .92, z], [x, y + 1.02, z], [x1, y1 + 1.02, z1]); for (let k = 0; k < 3; k++) { const q = x + k * .5, Z = zf(q + .25) + 1.9; K.takista(q, ty(q + .5) - .1, Z - .06, q + .5, ty(q) + 1, Z + .06); } }
      K.takista(KY - 3.1, ya - .2, zf(KY - 3) - .2, KY - 3, ya + 1, zf(KY - 3) + 2);
      for (let x = -28; x < 44; x += 2) { if (x >= KY - 4 && x < KY) continue; const y = Math.min(ylal(x), ylal(x + 2)), z = Math.min(zf(x), zf(x + 2)) - .7; P.kast(TUME, x - .06, ylal(x) - .4, zf(x) - .76, x + .06, ylal(x) + .8, zf(x) - .64); P.nel(0xc8b890, [x, ylal(x) + .65, zf(x) - .7], [x + 2, ylal(x + 2) + .65, zf(x + 2) - .7], [x + 2, ylal(x + 2) + .72, zf(x + 2) - .7], [x, ylal(x) + .72, zf(x) - .7]); P.nel(0xc8b890, [x + 2, ylal(x + 2) + .65, zf(x + 2) - .7], [x, ylal(x) + .65, zf(x) - .7], [x, ylal(x) + .72, zf(x) - .7], [x + 2, ylal(x + 2) + .72, zf(x + 2) - .7]); K.takista(x, y - .2, z - .08, x + 2, y + .8, z + .08); }
      for (const [x, d, h] of [[-24, 9, 6], [-17, 12, 7.5], [-6, 13, 6.5], [2, 11, 7], [31, 10, 6], [38, 7, 7], [44, 9, 5.5]]) { const z = zf(x) - d, y = pealt(x, z) - .3; P.toru(0x7a4a30, x, y, z, .22, .14, h * .6, 6); P.toru(0x3c5a38, x, y + h * .4, z, 1.7, 0, h * .4); P.toru(0x44643e, x, y + h * .62, z, 1.3, 0, h * .38); K.ring(x, z, .3, y, y + 3); }
      for (let i = 0; i < 46; i++) { const x = -30 + r() * 72, z = zf(x) + .5 + r() * 2.6, q = .12 + r() * .28; if (x > KY - 4 && x < KA + 1) continue; P.toru(i % 3 ? 0xb06a4c : 0xc89070, x, g(x, z) - .08, z, q, q * .4, q * .7, 5); }
      for (let x = -28; x < 46; x += 3) { const q = (x, d) => [x, g(x, zf(x) + d) + .05, zf(x) + d]; P.nel(0xd8b088, q(x, 2.4), q(x + 3, 2.4), q(x + 3, .2), q(x, .2)); }
      { const x = 14, z = -20, y = pealt(x, z); for (const k of [-1.3, 1.3]) P.kast(TUME, x + 3 - .07, y - .5, z + k - .07, x + 3 + .07, y + 1.9, z + k + .07); P.nel(SL, [x + 2.92, y + 1.1, z - 1.5], [x + 2.92, y + 1.1, z + 1.5], [x + 2.92, y + 1.85, z + 1.5], [x + 2.92, y + 1.85, z - 1.5]); P.nel(PUU, [x + 2.92, y + 1.1, z + 1.5], [x + 2.92, y + 1.1, z - 1.5], [x + 2.92, y + 1.85, z - 1.5], [x + 2.92, y + 1.85, z + 1.5]); K.takista(x + 2.9, y - 1, z - 1.4, x + 3.1, y + 1.9, z + 1.4); }
      const bx = 3, bz = zf(bx) - 3, by = pealt(bx, bz); P.kast(PUU, bx - 1.1, by + .4, bz - .3, bx + 1.1, by + .48, bz + .2); P.kast(PUU, bx - 1.1, by + .6, bz - .42, bx + 1.1, by + .95, bz - .34); for (const k of [-.9, .9]) P.kast(TUME, bx + k - .06, by - .3, bz - .4, bx + k + .06, by + .6, bz + .1);
      K.iste(bx - .5, bz, 0, { h: .48, y: by });
      const mx = 8, mz = -13, my = pealt(mx, mz); P.kast(PUU, mx - .9, my + .75, mz - .4, mx + .9, my + .85, mz + .4); for (const [i, k] of [[-.8, -.3], [.8, -.3], [-.8, .3], [.8, .3]]) P.kast(TUME, mx + i - .05, my - .4, mz + k - .05, mx + i + .05, my + .75, mz + k + .05);
      for (let i = 0; i < 7; i++) { const x = mx - .6 + i * .2; P.kolm(0xc8923a, [x - .06, my + .87, mz - .25], [x, my + .9, mz + .12], [x + .06, my + .87, mz - .25]); P.kolm(0x9a6a24, [x, my + .87, mz + .08], [x - .06, my + .87, mz + .27], [x + .06, my + .87, mz + .27]); }
      K.takista(mx - .9, my - .5, mz - .4, mx + .9, my + .9, mz + .4);
      P.lopp();
      const memm = K.inimene({ x: mx, z: mz - .9, y: my, a: 0, nimi: 'kalamemm Praskovja', pose: 'seisab', jutt: ['suitsukala, eile veel ujus', 'liiv on punane, mitte mina kuri', 'pääsukesed elavad siin korterites', 'trepiga alla, koopad on seal', 'järv on suur, teist kallast ei näe', 'sibulat tahad, mine Kolkjasse'], look: { top: 0x2f4a7a, hair: 0xd0d0d0, age: 72, female: 1 } });
      K.tegu({ id: 'kala', x: mx, z: mz + .9, y: my, r: 1.7, label: 'Osta suitsukala (3 €)', fn: () => { const gg = G(); if (!gg.maksa(3)) return gg.say(memm, 'raha pole, vaata järve', 2.4); gg.fx?.('gulp'); gg.say(memm, K.pick(['näpud puhtaks, poiss', 'luud sülita järve', 'hea v? ise püüdsin']), 2.4); if (!o.kala) { o.kala = 1; gg.add(60, 'sõid Peipsi kala'); } } });
      K.tegu({ id: 'jarv', x: -1, z: zf(-1) - 1.8, y: ylal(-1), r: 2, label: 'Vaata järve', fn: () => { const gg = G(); gg.say(gg.P, K.pick(['nagu meri, ainult magedam', 'teist kallast pole', 'Kak arvas et see on Soome']), 2.6); if (!o.vaade) { o.vaade = 1; gg.add(50, 'vaatasid Peipsit ülevalt'); } } });
      const hoik = (x, id) => K.tegu({ id, x, z: zf(x) - .8, y: jalg(x), r: 1.8, label: 'Hõika koopasse', fn: () => { const gg = G(), t = K.pick(['ÕLUT', 'KERB', 'HALLOO', 'OPEL']); gg.say(gg.P, t + '!!', 1.4); gg.hiljem(.9, () => gg.toast(t.toLowerCase() + '... ' + t.toLowerCase() + '...')); if (!o.kaja) { o.kaja = 1; gg.add(40, 'koobas vastas'); } } });
      hoik(-6, 'kaja1'); hoik(11.5, 'kaja2');
      K.iste(-6.8, zf(-6.8) - 1.5, 0, { h: .4, y: g(-6.8, zf(-6.8) - 1.5) });
      { const y = g(-6.8, zf(-6.8) - 1.5), z = zf(-6.8) - 1.6; const q = Pliiats(K); q.toru(0x8a5a40, -6.8, y - .3, z, .4, .34, .65); q.kolm(0xa06a4c, [-7.1, y + .36, z - .25], [-6.8, y + .36, z + .35], [-6.5, y + .36, z - .25]); q.lopp(); }
      const sx = 2, sz = zf(sx) + 2.6;
      K.tegu({ id: 'augud', x: sx, z: sz, y: g(sx, sz), r: 3, label: 'Loe pesaauke', fn: () => { const gg = G(), n = o.augud = (o.augud || 0) + 1; gg.say(gg.P, ['üks, kaks... sada... kurat', 'sain 212, üks vaatas vastu', 'iga auk on kellegi kodu'][(n - 1) % 3], 2.6); if (n == 3) gg.add(70, 'lugesid pääsukeste korterid'); } });
      const linnud = [];
      for (let i = 0; i < 9; i++) { const q = new T.Group(), L = Pliiats(K); L.kolm(0x3a3430, [0, 0, .14], [-.3, .03, -.06], [0, 0, -.04]); L.kolm(0x3a3430, [0, 0, -.04], [-.3, .03, -.06], [0, 0, .14]); L.kolm(0x3a3430, [0, 0, .14], [0, 0, -.04], [.3, .03, -.06]); L.kolm(0x3a3430, [.3, .03, -.06], [0, 0, -.04], [0, 0, .14]); L.lopp(q); K.g.add(q); K.lahti(q); linnud.push(q); }
      K.tick((dt, t) => linnud.forEach((q, i) => { const v = t * (.5 + i % 3 * .12) + i * 2.3, cx = -15 + i * 6; q.position.set(cx + Math.sin(v) * 7, ylal(Math.max(-24, Math.min(38, cx))) - 1.5 + Math.sin(v * 2.3 + i) * 1.3, zf(cx) + 4 + Math.cos(v) * 2.6); q.rotation.y = v + H2; }));
    },
    kauge(K) { World.ground(X0, Z0); pildid(K); const P = Pliiats(K); kalju(K, P, maa(), 0); P.lopp(); }
  });
}
