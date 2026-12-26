// Paide Vallitorn (Pikk Hermann): the white eight-sided limestone tower on Vallimägi, on the real outline with the long entrance passage to the east; six floors of eras with a time machine, the roof with the flag and the view over Paide. Frame: the tower's middle, +z east (the door), +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, S8 = PI / 8, TAN = Math.tan(S8);
  const VA = 0xe6e2d4, KI = 0xcbc4b0, KA = 0x8d8a82, PU = 0x6b4526, TU = 0x2b1c12, KU = 0xc9a03a, ME = 0x8f969c, PN = 0x9a2f28;
  const AP = 7.39, AS = 5.54, KOR = 4.6, DEKK = 27.6, N = 6;
  const WIN = [[1, 6], [0, 3], [4, 7], [1, 6], [0, 3, 4, 7], [0, 1, 3, 4, 6, 7]];
  const AJAD = [['orduaeg', '1265'], ['jüriöö', '1343'], ['liivi sõda', '1573'], ['rootsi aeg', '1680'], ['vabariik', '1924'], ['tulevik', '2099']];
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
  let MK, MS;
  const pildid = K => {
    if (MK) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#c4bda8'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 20; j++) { let x = -r() * 20; while (x < 256) { const w = 16 + r() * 34, v = r(), c = v < .1 ? [196, 184, 154] : v < .4 ? [222, 218, 204] : [236, 232, 220], q = r() * 14 - 7; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 12.8 + .8, w - 1.5, 11.3); if (x + w > 256) g.fillRect(x - 256, j * 12.8 + .8, w - 1.5, 11.3); x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.emissive = new T.Color(0xffffff); MK.emissiveMap = MK.map; MK.emissiveIntensity = .05;
    MS = K.tex(512, 512, g => {
      const L = [...AJAD.map(a => a[1] + '  ' + a[0]), 'AJAMASIN', 'PAIDE VALLITORN'];
      L.forEach((t, i) => { const y = i * 64; g.fillStyle = i == 6 ? '#1c2a44' : '#e9dcb8'; g.fillRect(0, y, 512, 64); g.strokeStyle = i == 6 ? '#8fd0ff' : '#5a3a1c'; g.lineWidth = 6; g.strokeRect(3, y + 3, 506, 58); g.fillStyle = i == 6 ? '#bfe6ff' : '#3a2412'; g.font = 'bold 36px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 480); });
    });
    MS.emissive = new T.Color(0xffffff); MS.emissiveMap = MS.map; MS.emissiveIntensity = .25;
  };
  // sign i of the atlas, flat, w wide, looking at a
  const silt = (P, i, x, y, z, a, w) => { const h = w / 8, c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2, v0 = 1 - (i + 1) / 8, v1 = 1 - i / 8; P.nel(MS, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], [[0, v0], [1, v0], [1, v1], [0, v1]]); };
  // a face k of the octagon at apothem ap: u metres along it (to the right for who looks at it), inside = seen from within
  const pinnal = (ap, k, inside) => { const t = S8 + k * PI / 4, cx = Math.sin(t) * ap, cz = Math.cos(t) * ap, q = inside ? -1 : 1, rx = Math.cos(t) * q, rz = -Math.sin(t) * q; return (u, y) => [cx + rx * u, y, cz + rz * u]; };
  const uvw = (u0, u1, y0, y1) => [[u0 / 3.2, y0 / 3.2], [u1 / 3.2, y0 / 3.2], [u1 / 3.2, y1 / 3.2], [u0 / 3.2, y1 / 3.2]];
  // one face with window holes [half width, y0, y1], holes above one another
  const sein = (P, ap, k, y0, y1, holes, inside, m = MK) => { const at = pinnal(ap, k, inside), h = ap * TAN, q = (u0, u1, a, b) => b - a > .01 && P.nel(m, at(u0, a), at(u1, a), at(u1, b), at(u0, b), uvw(u0, u1, a, b)); if (!holes.length) return q(-h, h, y0, y1); const w = Math.max(...holes.map(o => o[0])); q(-h, -w, y0, y1); q(w, h, y0, y1); let y = y0; for (const [ww, a, b] of holes) { q(-w, w, y, a); if (ww < w) { q(-w, -ww, a, b); q(ww, w, a, b); } y = b; } q(-w, w, y, y1); };
  const flag = (P, y) => { P.toru(0x3a3a3c, 0, y, 0, .09, .05, 6.6, 6); P.toru(KU, 0, y + 6.6, 0, .14, .02, .25, 6); for (const [i, c] of [[0, 0x1a6fd0], [1, 0x14141a], [2, 0xf4f4f4]]) P.kast(c, .08, y + 6 - i * .5, -.02, 3, y + 6.5 - i * .5, .02); };
  const merlonid = (P, ap, y, m) => { for (let k = 0; k < 8; k++) { const at = pinnal(ap, k), t = S8 + k * PI / 4, n = [Math.sin(t) * -.55, Math.cos(t) * -.55]; for (const u of [-ap * TAN + .55, 0, ap * TAN - .55]) { const p = (du, dy, inner) => { const q = at(u + du, y + dy); return [q[0] + (inner ? n[0] : 0), q[1], q[2] + (inner ? n[1] : 0)]; }; P.nel(m, p(-.5, 0), p(.5, 0), p(.5, 1.2), p(-.5, 1.2), uvw(0, 1, 0, 1.2)); P.nel(m, p(.5, 0, 1), p(-.5, 0, 1), p(-.5, 1.2, 1), p(.5, 1.2, 1), uvw(0, 1, 0, 1.2)); P.nel(VA, p(-.5, 1.2), p(.5, 1.2), p(.5, 1.2, 1), p(-.5, 1.2, 1)); P.nel(KI, p(.5, 0), p(.5, 0, 1), p(.5, 1.2, 1), p(.5, 1.2)); P.nel(KI, p(-.5, 0, 1), p(-.5, 0), p(-.5, 1.2), p(-.5, 1.2, 1)); } } };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // held in a pose for a while
  const poos = (K, x, z, y, a, sek, pose, cam = [.25, 4], parast) => { const g = K.G, P = g.P, q = g.koht?.(K, x, z, a, y); if (!q || P.sc) return false; const sc = P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .9, ...cam], out: [q.x, q.y, q.z, q.face], pose }; hiljem(K, sek, () => { if (P.sc === sc) { P.sc = null; P.p.set(...sc.out.slice(0, 3)); } parast?.(); }); return true; };
  const tants = (m, t) => { m.armL?.rotation.set(-2.4 + Math.sin(t * 6) * .4, 0, .5); m.armR?.rotation.set(-2.4 - Math.sin(t * 6) * .4, 0, -.5); if (m.torso) m.torso.rotation.z = Math.sin(t * 3) * .15; };

  const valine = (K, P) => {
    const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    for (let k = 0; k < 8; k++) {
      const holes = []; for (let n = 0; n < N; n++) if (WIN[n].includes(k)) holes.push([n < 4 ? .3 : .55, n * KOR + 1.25, n * KOR + (n < 4 ? 2.6 : 2.9)]);
      sein(P, AP, k, -3, 29, holes, false); sein(P, AP + .25, k, -3, 1.6, [], false);
      const at = pinnal(AP, k), at2 = pinnal(AP + .25, k), h = AP * TAN, h2 = (AP + .25) * TAN;
      P.nel(KI, at2(-h2, 1.6), at2(h2, 1.6), at(h, 1.85), at(-h, 1.85));
      const dk = pinnal(AP - .05, k); for (const [w, a, b] of holes) { P.nel(0x1b1a18, dk(-w, a), dk(w, a), dk(w, b), dk(-w, b)); const f = pinnal(AP + .06, k); P.nel(VA, f(-w - .12, a - .2), f(w + .12, a - .2), f(w + .12, a), f(-w - .12, a)); P.nel(KI, f(-w - .1, b), f(w + .1, b), f(w + .1, b + .18), f(-w - .1, b + .18)); }
      const o = pinnal(AP + .14, k), oh = (AP + .14) * TAN; for (const y of [27.4, 28.8]) P.nel(VA, o(-oh, y), o(oh, y), o(oh, y + .22), o(-oh, y + .22));
      P.nel(VA, at(-h, 29.02), at(h, 29.02), pinnal(AP - .55, k)(h - .23, 29.02), pinnal(AP - .55, k)(-h + .23, 29.02));
      const i = pinnal(AP - .55, k, true), ih = (AP - .55) * TAN; P.nel(KI, i(-ih, 27.4), i(ih, 27.4), i(ih, 29), i(-ih, 29));
    }
    merlonid(P, AP + .02, 29.02, MK);
    for (let k = 0; k < 8; k++) { const at = pinnal(AP - .5, k), h = (AP - .5) * TAN; P.kolm(0x6e6a62, at(-h, 27.4), at(h, 27.4), [0, 27.4, 0]); }
    flag(P, 27.4);
    // the long passage to the door
    const y = maa(-.4, 20), W = (x0, z0, x1, z1, a, b) => { const L = Math.hypot(x1 - x0, z1 - z0); P.nel(MK, [x0, a, z0], [x1, a, z1], [x1, b, z1], [x0, b, z0], uvw(0, L, a, b)); };
    W(1.6, 20, 1.6, 6.6, -2, 3.3); W(-2.4, 6.6, -2.4, 20, -2, 3.3);
    W(-2.4, 20, -1.45, 20, -2, 3.3); W(.65, 20, 1.6, 20, -2, 3.3); W(-1.45, 20, .65, 20, y + 2.5, 3.3); W(-1.45, 20, .65, 20, -2, y);
    P.kolm(MK, [-2.4, 3.3, 20], [1.6, 3.3, 20], [-.4, 4.6, 20], [[0, 1], [1.2, 1], [.6, 1.4]]);
    P.nel(0x7a3428, [1.85, 3.2, 20.2], [1.85, 3.2, 6.6], [-.4, 4.65, 6.6], [-.4, 4.65, 20.2]); P.nel(0x6c2e24, [-2.65, 3.2, 6.6], [-2.65, 3.2, 20.2], [-.4, 4.65, 20.2], [-.4, 4.65, 6.6]);
    for (const x of [-1.6, .65]) P.kast(VA, x, y, 19.95, x + .15, y + 2.5, 20.15); P.kast(VA, -1.6, y + 2.5, 19.95, .8, y + 2.72, 20.15);
    // the dark wooden door with its iron bands
    P.nel(0x4a2e18, [-1.45, y, 19.85], [.65, y, 19.85], [.65, y + 2.5, 19.85], [-1.45, y + 2.5, 19.85]); P.kast(0x2a1a0e, -.43, y, 19.85, -.37, y + 2.5, 19.9); for (const h of [.5, 1.9]) P.kast(0x222226, -1.4, y + h, 19.85, .6, y + h + .1, 19.9); for (const x of [-.6, -.25]) P.kast(KU, x, y + 1.15, 19.85, x + .08, y + 1.25, 19.95);
    for (const z of [9.5, 13, 16.5]) { P.nel(0x1b1a18, [1.63, 1.2, z + .25], [1.63, 1.2, z - .25], [1.63, 2.2, z - .25], [1.63, 2.2, z + .25]); P.nel(0x1b1a18, [-2.43, 1.2, z - .25], [-2.43, 1.2, z + .25], [-2.43, 2.2, z + .25], [-2.43, 2.2, z - .25]); }
    silt(P, 7, -.4, y + 2.85, 20.18, 0, 2.6);
  };
  // broken walls of the order castle round the tower: x, z, turn, length, height
  const VAREM = [[20, -28, .7, 11, 2.4], [-9, -31, .1, 9, 1.7], [31, -9, 1.55, 13, 2.8], [29, 16, -.6, 7, 1.4], [-24, -14, -.8, 8, 2.1]];
  const varemed = (K, P) => {
    const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [x, z, a, L, h] of VAREM) for (let u = -L / 2; u < L / 2 - .5;) { const w = .8 + r() * 1.1, q = u + w / 2, cx = x + q * Math.cos(a), cz = z - q * Math.sin(a), g = maa(cx, cz), H = h * (.4 + r() * .6), c = Math.cos(a), sn = Math.sin(a), p = (i, j, k) => [cx + i * c + k * sn, g + j, cz - i * sn + k * c];
      for (const [i0, k0, i1, k1] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) P.nel(MK, p(i0 * w / 2, -.6, k0 * .55), p(i1 * w / 2, -.6, k1 * .55), p(i1 * w / 2, H, k1 * .55), p(i0 * w / 2, H, k0 * .55), uvw(u, u + w, 0, H + .6));
      P.nel(KA, p(-w / 2, H, .55), p(w / 2, H, .55), p(w / 2, H, -.55), p(-w / 2, H, -.55)); K.kastR(cx, cz, a, w / 2, .55, g - .5, g + H, null); u += w; }
  };

  // the shell of floor n inside: floor, walls with niches, ceiling beams, stairs up and down, time machine
  const korrus = (K, n) => {
    pildid(K); MK.emissiveIntensity = .2; const P = Pliiats(K), y = n * KOR, G = () => K.G, o = K.o;
    for (let k = 0; k < 8; k++) {
      const t = S8 + k * PI / 4, win = WIN[n].includes(k), wi = .75, wo = n < 4 ? .3 : .55, a = y + 1.15, b = y + (n < 4 ? 2.75 : 3.05);
      sein(P, AS, k, y, y + KOR - .2, win ? [[wi, a, b]] : [], true);
      if (win) { const i = pinnal(AS, k, true), e = pinnal(AP, k), c = [0xb8b09c, 0xd8d2c0, 0xa8a08c]; const j = (u, v, Y0, Y1) => [i(u, Y0), e(-v, Y1)];
        const [p0, p1] = j(-wi, -wo, a, a), [p2, p3] = j(wi, wo, a, a), [q0, q1] = j(-wi, -wo, b, b), [q2, q3] = j(wi, wo, b, b);
        P.nel(c[1], p0, p2, p3, p1); P.nel(c[0], p1, q1, q0, p0); P.nel(c[2], p2, q2, q3, p3); P.nel(c[0], q0, q1, q3, q2); }
      const f = pinnal(AS, k), h = AS * TAN;
      P.kolm(n % 2 ? 0x8a6a45 : 0x7d5d3c, f(-h, y), f(h, y), [0, y, 0]); if (n < N - 1 || k % 2) P.kolm(k % 2 ? 0x54391f : 0x5e4024, f(h, y + KOR - .2), f(-h, y + KOR - .2), [0, y + KOR - .2, 0]); else P.kolm(n == N - 1 ? 0x1b2040 : 0x54391f, f(h, y + KOR - .2), f(-h, y + KOR - .2), [0, y + KOR - .2, 0]);
      K.kastR(Math.sin(t) * (AS + .3), Math.cos(t) * (AS + .3), t, h + .15, .3, y - .1, y + KOR, null);
    }
    K.pind(-6.05, -6.05, 6.05, 6.05, y);
    for (const x of [-2.2, 2.2]) P.kast(TU, x - .15, y + KOR - .45, -5.1, x + .15, y + KOR - .2, 5.1);
    // stairs in the wall
    const trepp = (k, yles) => { const t = S8 + k * PI / 4, s = Math.sin(t), c = Math.cos(t), f = pinnal(AS - .04, k, true); P.nel(0x17130f, f(-.75, y), f(.75, y), f(.75, y + 2.3), f(-.75, y + 2.3)); const g = pinnal(AS - .08, k, true); P.nel(VA, g(-.9, y + 2.3), g(.9, y + 2.3), g(.9, y + 2.55), g(-.9, y + 2.55));
      const h = pinnal(AS - .09, k, true); for (let i = 0; i < 6; i++) { const u = yles ? -.7 + i * .2 : .7 - i * .2, v = .18 + i * .2; P.nel(0xb4ac98, h(u - .1, y), h(u + .1, y), h(u + .1, y + (yles ? v : 1.3 - v)), h(u - .1, y + (yles ? v : 1.3 - v))); }
      K.uks(s * (AS - .15), c * (AS - .15), t + PI, { to: yles ? (n == N - 1 ? 'katus' : 'k' + (n + 1)) : 'k' + (n - 1), label: yles ? (n == N - 1 ? 'Mine katusele' : 'Mine üles') : 'Mine alla', w: 1.4, y }); };
    trepp(2, true); if (n) trepp(5, false);
    // the name of the age and the time machine beside it
    { const at = pinnal(AS - .1, 3, true)(0, 0), t = S8 + 3 * PI / 4; silt(P, n, at[0], y + 3.2, at[2], t + PI, 3.2);
      const x = Math.sin(t) * 4.9, z = Math.cos(t) * 4.9; silt(P, 6, Math.sin(t) * (AS - .12), y + 2.45, Math.cos(t) * (AS - .12), t + PI, 1.8);
      for (const q of [-.8, .8]) { const px = x + Math.cos(t) * q, pz = z - Math.sin(t) * q; P.toru(KU, px, y, pz, .07, .07, 2.4, 6); P.toru(0x6fd0ff, px, y + 2.4, pz, .12, .02, .18, 6); K.ring(px, pz, .1, y, y + 2.4); }
      P.toru(0x3a6a9a, x, y + .01, z, .7, .7, .05, 10);
      K.tegu({ id: 'aeg' + n, x: Math.sin(t) * 4.2, z: Math.cos(t) * 4.2, y, r: 1.2, label: 'Käivita ajamasin', fn: () => { const g = G(); g.vali?.('Kuhu aega v', [...AJAD.map(([nimi, a], i) => ({ label: `${a} ${nimi}`, i })).filter(q => q.i != n), { label: 'katusele, olevikku', i: 6 }].map(q => ({ label: q.label, fn: () => { heli(K, 'kell'); o.masin = (o.masin || 0) + 1; g.toast('VUHHH... ' + (q.i == 6 ? 'täna' : AJAD[q.i][1]), 'huge'); if (o.masin == 1) g.add(100, 'rändasid ajas'); g.sisse('paide_vallitorn', q.i == 6 ? 'katus' : 'k' + q.i); } }))); } }); }
    K.valgus(0, y + 3.6, 0, n == 5 ? 0x9ab8ff : 0xffdcae, 11, 15); K.valgus(3, y + 2, 3, 0xffcf90, 4, 8);
    if (!o['k' + n]) { o['k' + n] = 1; if (Object.keys(o).filter(q => /^k\d$/.test(q)).length == N) hiljem(K, 1, () => G()?.add(200, 'käisid torni läbi kõik ajad')); }
    return P;
  };
  const tegu = (K, n, id, x, z, label, fn, r = 1.4) => K.tegu({ id: id + n, x, z, y: n * KOR, r, label, fn });
  // a wooden bench of the tower, its sitter looks towards a
  const pingike = (K, P, x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + u * c + v * s, z - u * s + v * c], kast = (u, v, w, d, y0, y1, m) => { const [px, pz] = at(u, v), q = (i, k) => [px + i * c + k * s, pz - i * s + k * c], p = (i, k, h) => { const [X, Z] = q(i * w / 2, k * d / 2); return [X, h, Z]; }; for (const [i0, k0, i1, k1] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) P.nel(m, p(i0, k0, y0), p(i1, k1, y0), p(i1, k1, y1), p(i0, k0, y1)); P.nel(m, p(-1, 1, y1), p(1, 1, y1), p(1, -1, y1), p(-1, -1, y1)); }; kast(0, 0, 1.6, .42, y + .38, y + .46, PU); kast(0, -.22, 1.6, .08, y + .6, y + .92, PU); for (const u of [-.7, .7]) { kast(u, 0, .09, .36, y, y + .38, TU); kast(u, -.22, .09, .08, y + .38, y + .62, TU); } K.kastR(x, z, a, .8, .24, y, y + .46, null); K.iste(x, z, a, { h: .46, y }); };
  const pink = (K, P, n, x, z, a) => pingike(K, P, x, n * KOR, z, a);
  const laud = (P, K, x, y, z, w, d, h = .8) => { P.kast(PU, x - w / 2, y + h - .08, z - d / 2, x + w / 2, y + h, z + d / 2); for (const i of [-1, 1]) for (const j of [-1, 1]) P.kast(TU, x + i * (w / 2 - .12) - .06, y, z + j * (d / 2 - .12) - .06, x + i * (w / 2 - .12) + .06, y + h - .08, z + j * (d / 2 - .12) + .06); K.takista(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2); };

  const TOAD = [
    (K, P) => { // 0: the order comes
      const y = 0, G = () => K.G, o = K.o;
      const ryytel = (x, z) => { for (const q of [-.18, .18]) P.kast(ME, x + q - .11, y, z - .12, x + q + .11, y + .85, z + .12); P.kast(ME, x - .34, y + .85, z - .2, x + .34, y + 1.55, z + .2); P.kast(PN, x - .05, y + .9, z + .21, x + .05, y + 1.5, z + .215); P.kast(PN, x - .25, y + 1.22, z + .21, x + .25, y + 1.32, z + .215); P.toru(ME, x, y + 1.55, z, .19, .17, .35, 8); P.toru(ME, x, y + 1.9, z, .17, 0, .16, 8); P.kast(TU, x - .13, y + 1.7, z + .17, x + .13, y + 1.75, z + .2); for (const q of [-.45, .45]) P.kast(ME, x + q - .08, y + .8, z - .1, x + q + .08, y + 1.5, z + .1); P.toru(PU, x + .55, y, z + .1, .03, .03, 2.3, 5); P.toru(ME, x + .55, y + 2.3, z + .1, .09, 0, .3, 4); K.ring(x, z, .45, 0, 2); };
      ryytel(3.6, -3); ryytel(-3.6, -3);
      // the sword in the stone
      P.toru(KA, 0, 0, -3.3, .75, .5, .6, 7); P.kast(0xd4d8dc, -.06, .55, -3.32, .06, 1.35, -3.28); P.kast(KU, -.28, 1.35, -3.36, .28, 1.43, -3.24); P.kast(TU, -.05, 1.43, -3.34, .05, 1.7, -3.26); P.toru(KU, 0, 1.7, -3.3, .08, .02, .1, 6); K.ring(0, -3.3, .75, 0, 1.2);
      tegu(K, 0, 'mook', 0, -2.1, 'Tõmba mõõka', () => { const g = G(), c = o.mook = (o.mook || 0) + 1; poos(K, 0, -2.25, 0, PI, 1.6, (m, t) => { m.armL?.rotation.set(-1.3, 0, -.3); m.armR?.rotation.set(-1.3, 0, .3); if (m.torso) m.torso.rotation.x = -.15 + Math.sin(t * 9) * .04; }, [.2, 3.6], () => { g.say(g.P, c == 3 ? 'liigutas! ...ei liigutanud' : K.pick(['ei tule', 'selg ütles naks', 'keegi on liimiga pannud']), 2.4); if (c == 3) g.add(70, 'proovisid saada Paide kuningaks'); }); });
      laud(P, K, -3.4, 0, 1.6, 1.4, .8); P.toru(ME, -3.4, .8, 1.6, .22, .18, .28, 8); P.toru(ME, -3.4, 1.08, 1.6, .18, 0, .18, 8);
      tegu(K, 0, 'kiiver', -2.3, 1.6, 'Proovi kiivrit', () => { const g = G(); heli(K, 'kolks'); g.say(g.P, K.pick(['MA EI NÄE MIDAGI', 'lõhnab nagu vana saabas', 'nüüd olen ma rüütel']), 2.4); if (!o.kiiver) { o.kiiver = 1; g.add(40, 'proovisid kiivrit'); } });
      pink(K, P, 0, 3.4, 1.8, -H2);
      K.inimene({ x: 2, z: -3.6, a: 0, nimi: 'torniteenija Aili', jutt: ['see torn lasti õhku ja ehitati uuesti', 'ajamasin on seal, ära söö seal sees', 'kuus korrust, kuus aega', 'mõõk on kivis 1265. aastast. umbes', 'katusel hoia mütsist kinni'], look: { top: 0x7a2f3a, hair: 0x9a9a9a, age: 58, female: 1, glasses: 1 } });
    },
    (K, P) => { // 1: the night of St George and the four kings: quiet
      const y = KOR, G = () => K.G, o = K.o;
      [-2.4, -.8, .8, 2.4].forEach(x => { P.toru(KA, x, y, -3.5, .45, .3, 1.15, 5); P.toru(KU, x, y + 1.15, -3.5, .24, .26, .12, 8); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; P.toru(KU, x + Math.sin(a) * .22, y + 1.27, -3.5 + Math.cos(a) * .22, .04, 0, .14, 4); } K.ring(x, -3.5, .45, y, y + 1.2); });
      P.toru(0xf4eede, 0, y, -2.4, .06, .06, .3, 6);
      const leek = new T.Mesh(new T.ConeGeometry(.05, .16, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(0, y + .38, -2.4); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      tegu(K, 1, 'kuunal', 0, -1.8, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; g.say(g.P, 'olgu neil rahu', 2.4); });
      tegu(K, 1, 'loe', -2.4, -2.3, 'Loe kive', () => { const g = G(), c = o.loe = (o.loe || 0) + 1; g.say(g.P, ['neli kuningat', 'eestlaste omad, ise valitud', 'tulid siia rääkima', 'koju ei saanud keegi'][(c - 1) % 4], 2.8); });
      pink(K, P, 1, -3.6, .6, H2); pink(K, P, 1, 3.6, .6, -H2);
      K.inimene({ x: 3.4, z: -2.4, y, a: -.7, nimi: 'ajaloomees Arvo', jutt: ['1343, jüriöö', 'neli meest tulid läbirääkimistele', 'siin korrusel räägime tasa', 'nende nimesid me ei tea'], look: { top: 0x2f3a30, hair: 0x7a6a50, age: 52, glasses: 1 } });
    },
    (K, P) => { // 2: the Livonian war: a cannon that fires cabbages
      const y = 2 * KOR, G = () => K.G, o = K.o;
      for (const x of [-.55, .55]) { for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2, R = .5, X = x + Math.sign(x) * .06; P.nel(PU, [X, y + .5 + Math.sin(a) * R, 1.2 + Math.cos(a) * R], [X, y + .5 + Math.sin(b) * R, 1.2 + Math.cos(b) * R], [X, y + .5 + Math.sin(b) * (R - .14), 1.2 + Math.cos(b) * (R - .14)], [X, y + .5 + Math.sin(a) * (R - .14), 1.2 + Math.cos(a) * (R - .14)]); } P.kast(PU, x - .05, y + .46, .75, x + .05, y + .54, 1.65); P.kast(PU, x - .05, y + .08, 1.16, x + .05, y + .92, 1.24); }
      P.kast(TU, -.45, y + .4, .3, .45, y + .65, 1.9); const toru = new T.Mesh(new T.CylinderGeometry(.2, .3, 2, 10), K.mat(0x3a3d42)); toru.rotation.x = -H2 + .12; toru.position.set(0, y + .92, 1.6); K.g.add(toru); K.lahti(toru); K.takista(-.7, y, .3, .7, y + 1.2, 2.7);
      for (let i = 0; i < 6; i++) P.toru(0x26282c, 1.6 + (i % 3) * .32 + (i > 2 ? .16 : 0), y + (i > 2 ? .26 : 0), -2.6, .16, .1, .26, 7);
      P.toru(PU, -1.9, y, -2.8, .4, .34, .8, 9); K.ring(-1.9, -2.8, .42, y, y + .8);
      const kapsas = new T.Mesh(new T.IcosahedronGeometry(.22, 0), K.mat(0x8fbf5a)); kapsas.visible = false; K.g.add(kapsas); K.lahti(kapsas); let lend = 0;
      K.tick(dt => { if (!lend) return; lend += dt; const u = Math.min(1, lend / .7); kapsas.visible = u < 1; kapsas.position.set(0, y + 1.1 + Math.sin(u * PI) * .5, 2.7 + u * 2.2); toru.position.z = 1.6 - Math.max(0, .35 - lend); if (u >= 1) lend = 0; });
      tegu(K, 2, 'laadi', 1.6, 1.4, 'Lae kahur', () => { const g = G(); o.laetud = 1; heli(K, 'kolks'); g.say(g.P, K.pick(['kuul sees', 'kuul oli kapsapea', 'pulber ja palved sees']), 2.2); });
      tegu(K, 2, 'pauk', 0, -.3, 'Tulista kahurit', () => { const g = G(); if (!o.laetud) return g.say(g.P, 'tühi on, lae enne', 2); o.laetud = 0; lend = .001; heli(K, 'kolks'); g.toast('PAUHH', 'huge'); g.puff?.(); o.pauk = (o.pauk || 0) + 1; hiljem(K, 1, () => g.say(mees, K.pick(['müür jäi terveks, kapsas mitte', 'mööda. nagu aastal 1573', 'ära mu kõrva juures tee', 'lõuna on valmis, kapsasupp']), 2.6)); if (o.pauk == 1) g.add(90, 'tulistasid kapsaga'); });
      pink(K, P, 2, 3.6, 1.4, -H2);
      const mees = K.inimene({ x: -2.3, z: 2.4, y, a: 2, nimi: 'kahurimees Ott', jutt: ['piiramine kestab, istu', 'linnus käis käest kätte', 'mina ei tea enam, kelle poolel olen', 'pulber on kuiv, sokid mitte'], look: { top: 0x5a4a32, hair: 0x6a3a1a, age: 40 } });
    },
    (K, P) => { // 3: Swedish time: a tavern
      const y = 3 * KOR, G = () => K.G, o = K.o;
      laud(P, K, -1.4, y, -2.2, 2.4, 1); laud(P, K, 2.6, y, .8, 1.1, 1.1);
      for (const [x, z] of [[-2.2, -2.3], [-1.2, -2], [-.5, -2.4], [2.6, .8]]) { P.toru(0x9a7a4a, x, y + .8, z, .09, .08, .22, 8); P.toru(0xf6efd8, x, y + 1.02, z, .09, .07, .05, 8); }
      P.toru(PU, -4, y, 1.4, .55, .5, 1.1, 10); for (const h of [.2, .85]) P.toru(0x3a3a3c, -4, y + h, 1.4, .58, .58, .07, 10); K.ring(-4, 1.4, .6, y, y + 1.1);
      for (const [x, z, a] of [[-2.1, -1.1, PI], [-.7, -1.1, PI], [2.6, 1.9, PI]]) K.asi('taburet', x, z, a, { y });
      K.iste(-2.1, -1.1, PI, { h: .45, y }); K.iste(-.7, -1.1, PI, { h: .45, y }); K.iste(2.6, 1.9, PI, { h: .45, y });
      tegu(K, 3, 'kali', -3, 1.2, 'Võta kali', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['rootsi kali, rootsi hind', 'vaht habemes', 'hea ja hapu']), 2.2); if (!o.kali) { o.kali = 1; g.add(40, 'jõid kalja rootsi ajast'); } }, 1.3);
      tegu(K, 3, 'taring', 2.6, 0, 'Viska täringut', () => { const g = G(), a = 1 + Math.random() * 6 | 0, b = 1 + Math.random() * 6 | 0; heli(K, 'klirin'); g.say(g.P, `sul ${a}, mehel ${b}`, 2); hiljem(K, 1.6, () => g.say(mees, a > b ? 'sa sohid' : a < b ? 'kõrts võidab alati' : 'viik, uus ring', 2.2)); if (a > b && !o.taring) { o.taring = 1; g.add(60, 'võitsid kõrtsimeest'); } });
      const mees = K.inimene({ x: -1.4, z: -3.3, y, a: 0, nimi: 'kõrtsmik Jaak', jutt: ['vana hea rootsi aeg, räägivad', 'kas tõesti hea? õlu oli lahja', 'võlga ei anna, kuningas keelas', 'koolis käimine tuli moodi, hirmus'], look: { top: 0xd8d0bc, hair: 0x4a2a14, age: 46 } });
      K.inimene({ x: -.7, z: -2.9, y, a: -.2, pose: 'joob', nimi: 'talupoeg', jutt: ['ma tulin ainult soola järele', 'see oli kolm päeva tagasi', 'naine arvab, et ma olen laadal'], look: { top: 0x6a6048, hair: 0xb89a6a, age: 39 } });
    },
    (K, P) => { // 4: the republic: a gramophone and a dance floor
      const y = 4 * KOR, G = () => K.G, o = K.o;
      for (let i = -2; i < 2; i++) for (let j = -2; j < 2; j++) if ((i + j) & 1) P.kast(0xc8b48a, i * 1.2, y, j * 1.2, i * 1.2 + 1.2, y + .012, j * 1.2 + 1.2);
      laud(P, K, -3, y, -3.2, 1, .8); P.kast(TU, -3.3, y + .8, -3.45, -2.7, y + 1.05, -2.95); P.toru(0x111114, -3, y + 1.05, -3.2, .24, .24, .03, 12); P.toru(KU, -3, y + 1.1, -3.4, .05, .42, .55, 8);
      let mang = 0; const paar = [[1.2, -2, 0], [-1, -1.6, PI]].map(([x, z, a], i) => K.inimene({ x, z, y, a, pose: 'tantsib', nimi: i ? 'preili Linda' : 'härra Juhan', jutt: i ? ['ma tantsin juba sada aastat', 'lokid on papiljottidega', 'astu mu jalale ja oled leitud'] : ['riik on noor ja mina ka', 'mul on uus kaabu', 'foxtrott on terviseks hea'], look: i ? { top: 0xd86a8a, hair: 0x3a2410, age: 24, female: 1 } : { top: 0x2a2e3a, hair: 0x1c140c, age: 28 } }));
      tegu(K, 4, 'grammo', -2.4, -2.3, 'Keera grammofoni', () => { const g = G(); mang = 8; o.plaat = (o.plaat || 0) + 1; for (let i = 0; i < 6; i++) hiljem(K, i * 1.2, () => heli(K, 'kell')); g.say(g.P, K.pick(['KRÕBIN JA VALSS', 'nõel on nüri, lugu on hea', 'vanaema lemmik']), 2.4); }, 1.3);
      tegu(K, 4, 'tants', .6, .6, 'Tantsi', () => { const g = G(); if (!poos(K, .6, .6, y, PI, 4, tants, [.3, 4.2])) return; g.say(g.P, mang > 0 ? 'jalad teavad ise' : 'ilma muusikata, aga südamega', 2.4); if (!o.tants) { o.tants = 1; g.add(80, 'tantsisid aastal 1924'); } });
      K.tick(dt => { mang -= dt; });
      pink(K, P, 4, 3.6, .8, -H2); pink(K, P, 4, -3.6, .8, H2);
    },
    (K, P) => { // 5: the future, and the sky
      const y = 5 * KOR, G = () => K.G, o = K.o;
      const tp = []; for (let i = 0; i < 40; i++) { const q = new T.TetrahedronGeometry(.05 + (i % 3) * .02).translate(Math.sin(i * 2.4) * (1 + (i % 7) * .6), y + KOR - .28, Math.cos(i * 2.4) * (1 + (i % 7) * .6)); tp.push(...q.attributes.position.array); }
      const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(tp, 3)); const taht = new T.Mesh(tg, new T.MeshBasicMaterial({ color: 0xfff4c0 })); K.g.add(taht); K.lahti(taht);
      P.toru(ME, 0, y, -2.6, .7, .5, .9, 10); P.toru(0x2a3a66, 0, y + .9, -2.6, .55, .55, .08, 10); K.ring(0, -2.6, .7, y, y + 1);
      const kera = new T.Mesh(new T.IcosahedronGeometry(.45, 1), new T.MeshBasicMaterial({ color: 0x6fd0ff, wireframe: true })); kera.position.set(0, y + 1.55, -2.6); K.g.add(kera); K.lahti(kera); K.tick(dt => { kera.rotation.y += dt * .6; });
      P.toru(0x555a66, 3.4, y, -1.6, .25, .06, 1.1, 6); P.kast(KU, 3.3, y + 1.1, -2.2, 3.5, y + 1.3, -1.1); K.ring(3.4, -1.6, .3, y, y + 1.3);
      tegu(K, 5, 'ennusta', 0, -1.4, 'Küsi tulevikku', () => { const g = G(), c = o.ennu = (o.ennu || 0) + 1; heli(K, 'kell'); g.say(g.P, K.pick(['aastal 2099 opel ikka käivitub', 'Torja kasvatab teise habeme', 'õlu maksab 40 eurot', 'Paidest saab pealinn. jälle arutavad', 'pohmell on ravitud, peaaegu']), 3); if (c == 1) g.add(60, 'nägid tulevikku'); });
      tegu(K, 5, 'pikksilm', 2.6, -1, 'Vaata tähti', () => { const g = G(); g.say(g.P, K.pick(['see täht vilgutas mulle', 'suur vanker, ilma rattata', 'see on lihtsalt lamp']), 2.4); });
      pink(K, P, 5, -3.4, -.6, H2); pink(K, P, 5, 3.4, 1.8, -H2);
      K.inimene({ x: -1.8, z: -3, y, a: .7, nimi: 'ajavaht Mia', jutt: ['siin on taevakorrus', 'tulevikust tagasi ei saa raha', 'ülevalt paistab kogu Järvamaa', 'kõige parem vaade on trepi taga'], look: { top: 0x3a5aa0, hair: 0xd8c8f0, age: 27, female: 1 } });
    }
  ];

  const katus = K => {
    pildid(K); MK.emissiveIntensity = .08; const P = Pliiats(K), y = DEKK, G = () => K.G, o = K.o, A = AP - .55;
    for (let k = 0; k < 8; k++) {
      const t = S8 + k * PI / 4, f = pinnal(A, k), h = A * TAN, i = pinnal(A, k, true), e = pinnal(AP, k);
      P.kolm(k % 2 ? 0x77726a : 0x6e6a62, f(-h, y), f(h, y), [0, y, 0]);
      P.nel(MK, i(-h, y), i(h, y), i(h, y + 1.4), i(-h, y + 1.4), uvw(0, 2 * h, 0, 1.4)); P.nel(VA, e(-AP * TAN, y + 1.42), e(AP * TAN, y + 1.42), f(h, y + 1.42), f(-h, y + 1.42));
      P.nel(MK, e(-AP * TAN, y - .2), e(AP * TAN, y - .2), e(AP * TAN, y + 1.42), e(-AP * TAN, y + 1.42), uvw(0, 2 * AP * TAN, 0, 1.6));
      K.kastR(Math.sin(t) * (A + .3), Math.cos(t) * (A + .3), t, h + .15, .3, y - .1, y + 3, null);
    }
    merlonid(P, AP + .02, y + 1.42, MK); K.pind(-7.45, -7.45, 7.45, 7.45, y); flag(P, y); K.ring(0, 0, .25, y, y + 4);
    // the little stair house
    { const t = S8 + 5 * PI / 4, x = Math.sin(t) * 5, z = Math.cos(t) * 5; P.toru(KI, x, y, z, 1.1, 1.1, 2.4, 8); P.toru(0x7a3428, x, y + 2.4, z, 1.35, 0, 1, 8); K.ring(x, z, 1.1, y, y + 3);
      const u = -Math.sin(t), v = -Math.cos(t), px = x + u * 1.12, pz = z + v * 1.12, c = Math.cos(t), s = -Math.sin(t); P.nel(0x17130f, [px + c * .5, y, pz + s * .5], [px - c * .5, y, pz - s * .5], [px - c * .5, y + 2, pz - s * .5], [px + c * .5, y + 2, pz + s * .5]);
      K.uks(x + u * 1.25, z + v * 1.25, t + PI, { to: 'k5', label: 'Mine alla', w: 1, y }); }
    // binoculars towards the square
    const bx = 1.2, bz = -5.6; P.toru(0x3a3a3c, bx, y, bz, .12, .08, 1.2, 6); P.kast(0x2a5a7a, bx - .25, y + 1.2, bz - .2, bx + .25, y + 1.45, bz + .15); K.ring(bx, bz, .25, y, y + 1.4);
    let sc = null; K.tegu({ id: 'binokkel', x: bx, z: bz + 1, y, r: 1.2, label: 'Vaata binoklist', fn: () => { const g = G(), p = g.P, q = g.koht?.(K, bx, bz + .55, PI, y); if (!q || p.sc) return; let n = 0, t0 = 0; const V = new T.Vector3(), W2 = new T.Vector3();
      const siht = [[48514, 75, 59404, 'keskväljak'], [48527, 85, 59344, 'kirik'], [48700, 74, 59110, 'lauluväljak'], [47700, 72, 59690, 'bussijaam']];
      sc = p.sc = { x: q.x, y: q.y, z: q.z, face: q.face, out: [q.x, q.y, q.z, q.face], pose: m => { for (const a of [m.armL, m.armR]) a?.rotation.set(-1.9, 0, 0); }, vaade(cam, dt) { t0 += dt; if (t0 > 4) { t0 = 0; n = (n + 1) % siht.length; g.toast(siht[n][3]); } const w = K.g.localToWorld(V.set(0, DEKK + 3.2, 0)), s = siht[n]; W2.set(s[0] - w.x, s[1] - w.y, s[2] - w.z).normalize(); cam.position.copy(w).addScaledVector(W2, 7.6); cam.position.y = w.y; cam.lookAt(s[0] + Math.sin(t0 * .4) * 12, s[1], s[2]); } }; g.toast(siht[0][3]); if (!o.bino) { o.bino = 1; g.add(120, 'vaatasid Paidet ülevalt'); } } });
    K.tegu({ id: 'bkinni', x: bx, z: bz + .55, y, r: 3, sc: 1, on: () => G()?.P.sc === sc, label: 'Lõpeta vaatamine', fn: () => { G().P.sc = null; } });
    K.tegu({ id: 'hyua', x: -3.5, z: -3.5, y, r: 1.6, label: 'Hüüa üle linna', fn: () => { const g = G(), c = o.hyud = (o.hyud || 0) + 1; g.say(g.P, K.pick(['PAIDEEEE', 'KERB, TULE ÜLES', 'MA NÄEN SIIT OPELIT', 'TERE KOGU JÄRVAMAA']), 2.4); g.cheer?.(g.P); hiljem(K, 2.4, () => g.say(g.P, 'keegi all vastas: ole vait', 2.4)); if (c == 1) g.add(50, 'hüüdsid tornist'); } });
    K.tegu({ id: 'lipp', x: 1.2, z: .4, y, r: 1.4, label: 'Tervita lippu', fn: () => { const g = G(); poos(K, .9, .9, y, PI + .8, 2.5, m => { m.armR?.rotation.set(-.1, 0, -.1); if (m.head) m.head.rotation.x = -.35; }, [.1, 4]); g.say(g.P, 'ilus lehvib', 2.2); } });
    pingike(K, P, 3.8, y, 2.4, -H2 - .6);
    K.inimene({ x: -4, z: 2.6, y, a: 1.9, nimi: 'tuulemees Raul', jutt: ['30 meetrit, ära sülita', 'valge torn paistab kaugele', 'all on arvamusfestival, ülal on tuul', 'ma ei tule siit enne kevadet'], look: { top: 0xc86a20, hair: 0x8a8a80, age: 61 } });
    P.lopp();
  };

  const sees = {};
  AJAD.forEach((a, n) => { sees['k' + n] = { h: KOR, valis: true, auk: n ? false : [-5.6, -5.6, 5.6, 5.6], tee(K) { const P = korrus(K, n); TOAD[n](K, P); if (!n) { const y = 0; P.kast(PU, -.6, y, 5.3, .6, y + 2.3, 5.4); P.kast(0x17130f, -.5, y, 5.28, .5, y + 2.2, 5.32); K.takista(-.7, 0, 5.3, .7, 2.3, 5.6); K.uks(0, 5.2, PI, { to: null, label: 'Mine välja', w: 1.2 }); } P.lopp(); } }; });
  sees.katus = { h: 6, valis: true, auk: false, tee: katus };

  Koht({
    id: 'paide_vallitorn', nimi: 'Paide Vallitorn', x: 48636, z: 59143.6, a: H2, r: 40, kaugus: 900, etak: [740159], takso: [48684, 59139, -H2],
    valis(K) {
      pildid(K); MK.emissiveIntensity = .05; const P = Pliiats(K), o = K.o, G = () => K.G; valine(K, P); varemed(K, P); P.lopp();
      const y = K.G?.W?.ground ? K.G.W.ground(...K.linna(-.4, 20)) - K.g.position.y : 0;
      K.ring(0, 0, AP + .2, -4, 30); K.takista(-2.45, -3, 6, 1.65, 4, 20);
      K.uks(-.4, 20.1, 0, { to: 'k0', label: 'Astu torni', w: 2, y });
      K.tegu({ id: 'vaata', x: 4, z: 23, y, r: 2.2, label: 'Vaata torni', fn: () => { const g = G(), n = o.vaata = (o.vaata || 0) + 1; g.say(g.P, ['kael jääb kangeks', 'kaheksa nurka, lugesin üle', 'Pikk Hermann. päris pikk', 'valge nagu uus'][(n - 1) % 4], 2.4); if (n == 1) g.add(30, 'nägid Paide torni'); } });
    },
    kauge(K) { K.G?.W?.ground?.(48636, 59143.6); const P = Pliiats(K); for (let k = 0; k < 8; k++) { const at = pinnal(AP, k), h = AP * TAN; P.nel(VA, at(-h, -3), at(h, -3), at(h, 29), at(-h, 29)); for (const u of [-h + .55, h - .55]) P.nel(VA, at(u - .5, 29), at(u + .5, 29), at(u + .5, 30.2), at(u - .5, 30.2)); P.kolm(KA, at(-h, 29), at(h, 29), [0, 29, 0]); } flag(P, 29); P.lopp(); },
    sees, tapp: []
  });
}
