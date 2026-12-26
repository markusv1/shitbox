// A. H. Tammsaare muuseum (Vargamäe): the long thatched rehielamu, the heir's house with the exhibition, the granary, on the real outlines; the sweep well, the stone fence, the neighbour behind it, a ditch to dig at the edge of the bog. Frame: the museum's point, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PV = 0x8a7a62, TU = 0x3a2a1a, PU = 0x7a5836, VA = 0xece6d6, KI = 0x8f8d86, K2 = 0x777570, RO = 0x5a7a3a, MU = 0x3f2d1e;
  // the houses: middle, turn, length (u), width (v)
  const REHI = { x: -1.4, z: -13.2, a: .05, L: 30, W: 11, h: 2.8, hr: 7.4 }, MAJA = { x: -.6, z: 9.3, a: -.245, L: 14.4, W: 9.8, h: 3, hr: 5.6 }, AIT = { x: 24.5, z: 27.7, a: -.19 + H2, L: 19.6, W: 7.2, h: 2.4, hr: 4.4 };
  const koht = (H, u, v) => [H.x + u * Math.cos(H.a) + v * Math.sin(H.a), H.z - u * Math.sin(H.a) + v * Math.cos(H.a)];
  let MP, MR;
  const pildid = K => {
    if (MP) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MP = K.tex(256, 256, g => { g.fillStyle = '#2e251c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, v = 92 + r() * 30 | 0; const q = g.createLinearGradient(0, y, 0, y + 30); q.addColorStop(0, `rgb(${v + 34},${v + 20},${v})`); q.addColorStop(1, `rgb(${v - 30},${v - 38},${v - 46})`); g.fillStyle = q; g.fillRect(0, y + 1, 256, 29); for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(30,20,10,.35)'; g.fillRect(r() * 256, y + 4 + r() * 22, 20 + r() * 50, 1.4); } } });
    MR = K.tex(256, 256, g => { g.fillStyle = '#8b7c58'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { const v = r(); g.fillStyle = v < .4 ? '#6c5f40' : v < .75 ? '#a89668' : '#7d7050'; g.fillRect(r() * 256, r() * 256, 1.5, 9 + r() * 14); } for (let y = 0; y < 256; y += 42) { g.fillStyle = 'rgba(40,30,15,.35)'; g.fillRect(0, y, 256, 5); } });
    for (const m of [MP, MR]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .08; }
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    // a box turned by a round its own middle
    const kast = (m, x, z, a, w, d, y0, y1) => { const c = Math.cos(a), s = Math.sin(a), p = (i, k, y) => [x + i * w / 2 * c + k * d / 2 * s, y, z - i * w / 2 * s + k * d / 2 * c]; for (const [i0, k0, i1, k1] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) nel(m, p(i0, k0, y0), p(i1, k1, y0), p(i1, k1, y1), p(i0, k0, y1)); nel(m, p(-1, 1, y1), p(1, 1, y1), p(1, -1, y1), p(-1, -1, y1)); };
    return {
      kolm, nel, kast,
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  // a log house with a half hipped thatched roof; aknad: [side, along], uksed: [side, along, width]; side 0 = +v, 1 = -v, 2 = +u, 3 = -u
  const maja = (P, H, y0, aknad, uksed, katus = 1) => {
    const { L, W, h, hr } = H, p = (u, v, y) => { const [x, z] = koht(H, u, v); return [x, y0 + y, z]; }, uv = (l, a, b) => [[0, a / 2], [l / 2, a / 2], [l / 2, b / 2], [0, b / 2]];
    const kylg = s => s == 0 ? [[-L / 2, W / 2], [1, 0], L, [0, 1]] : s == 1 ? [[L / 2, -W / 2], [-1, 0], L, [0, -1]] : s == 2 ? [[L / 2, W / 2], [0, -1], W, [1, 0]] : [[-L / 2, -W / 2], [0, 1], W, [-1, 0]];
    for (let s = 0; s < 4; s++) { const [[u0, v0], [du, dv], l] = kylg(s); P.nel(MP, p(u0, v0, -.5), p(u0 + du * l, v0 + dv * l, -.5), p(u0 + du * l, v0 + dv * l, h), p(u0, v0, h), uv(l, -.5, h)); }
    const ava = (s, t, w, a, b, m, o) => { const [[u0, v0], [du, dv], l, [nu, nv]] = kylg(s), at = (d, y) => p(u0 + du * (t + d) + nu * o, v0 + dv * (t + d) + nv * o, y); P.nel(m, at(-w / 2, a), at(w / 2, a), at(w / 2, b), at(-w / 2, b)); };
    for (const [s, t] of aknad) { ava(s, t, 1.1, .85, 1.95, VA, .03); ava(s, t, .9, .95, 1.85, 0x2a3a44, .05); ava(s, t, .06, .95, 1.85, VA, .07); ava(s, t, .9, 1.38, 1.44, VA, .07); }
    for (const [s, t, w] of uksed) { ava(s, t, w + .24, 0, 2.3, TU, .03); ava(s, t, w, 0, 2.18, 0x5a4128, .06); ava(s, t, .05, 0, 2.18, TU, .08); }
    if (!katus) return;
    const e = .55, rl = L / 2 - 2.6, ey = h - .15, kk = (u) => u / 3;
    for (const s of [1, -1]) { const a = p(-L / 2 - e, s * (W / 2 + e), ey), b = p(L / 2 + e, s * (W / 2 + e), ey), c = p(rl, 0, hr), d = p(-rl, 0, hr), U = [[0, 0], [kk(L + 2 * e), 0], [kk(L - 1.4), 2.4], [kk(1.4), 2.4]]; s > 0 ? P.nel(MR, a, b, c, d, U) : P.nel(MR, b, a, d, c, U); P.nel(0x4a4030, s > 0 ? b : a, s > 0 ? a : b, p(s > 0 ? -L / 2 - e : L / 2 + e, s * (W / 2 + e), ey - .22), p(s > 0 ? L / 2 + e : -L / 2 - e, s * (W / 2 + e), ey - .22)); }
    for (const s of [1, -1]) { const a = p(s * (L / 2 + e), s * (W / 2 + e), ey), b = p(s * (L / 2 + e), -s * (W / 2 + e), ey), c = p(s * rl, 0, hr); P.kolm(MR, a, b, c, [[0, 0], [3, 0], [1.5, 2]]); }
    const [x, z] = koht(H, 0, 0); P.kast(MU, x, z, H.a, rl * 2 + .2, .3, y0 + hr - .1, y0 + hr + .12);
    for (let u = -rl + .4; u < rl; u += 1.5) for (const s of [-1, 1]) { const [X, Z] = koht(H, u, s * .22); P.kast(PV, X, Z, H.a, .1, .1, y0 + hr - .35, y0 + hr + .35); }
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const poos = (K, x, z, y, a, sek, pose, parast, cam = [.3, 4]) => { const g = K.G, P = g.P, q = g.koht?.(K, x, z, a, y); if (!q || P.sc) return false; const sc = P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .9, ...cam], out: [q.x, q.y, q.z, q.face], pose }; hiljem(K, sek, () => { if (P.sc === sc) { P.sc = null; P.p.set(...sc.out.slice(0, 3)); } parast?.(); }); return true; };
  const kaevab = (m, t) => { const q = Math.sin(t * 7); m.armL?.rotation.set(-.9 - q * .5, 0, .2); m.armR?.rotation.set(-.9 - q * .5, 0, -.2); if (m.torso) m.torso.rotation.x = .35 + q * .2; };

  // inside walls of a house: from one point to another in house metres
  const vahe = (K, H, a, b, o) => { const [x0, z0] = koht(H, ...a), [x1, z1] = koht(H, ...b); K.sein(x0, z0, x1, z1, { t: .24, m: MP, piit: K.mat(MU), ...o }); };
  const kest = (K, H, P, o) => { // walls, floor and ceiling of a room in a house
    const u = H.L / 2 - .25, v = H.W / 2 - .25, at = (i, j, y) => { const [x, z] = koht(H, i, j); return [x, y, z]; };
    vahe(K, H, [-u, -v], [u, -v], { h: o.h, aken: o.a1 || [] }); vahe(K, H, [-u, v], [u, v], { h: o.h, aken: o.a0 || [] }); vahe(K, H, [-u, -v], [-u, v], { h: o.h }); vahe(K, H, [u, -v], [u, v], { h: o.h, uks: [[v, 1.3]] });
    P.nel(o.porand, at(-u, v, .01), at(u, v, .01), at(u, -v, .01), at(-u, -v, .01)); P.nel(o.lagi, at(-u, -v, o.h), at(u, -v, o.h), at(u, v, o.h), at(-u, v, o.h));
    for (let i = -u + 1.6; i < u; i += 2.6) { const [x, z] = koht(H, i, 0); P.kast(TU, x, z, H.a, .24, v * 2, o.h - .22, o.h); }
    const xs = [[-u, -v], [u, -v], [u, v], [-u, v]].map(q => koht(H, ...q)); K.pind(Math.min(...xs.map(q => q[0])) - .3, Math.min(...xs.map(q => q[1])) - .3, Math.max(...xs.map(q => q[0])) + .3, Math.max(...xs.map(q => q[1])) + .3, 0);
    // the door out, drawn shut
    const d = (j, y) => at(u - .14, j, y); P.nel(0x5a4128, d(-.65, 0), d(.65, 0), d(.65, 2.1), d(-.65, 2.1)); { const [x, z] = koht(H, u, 0); K.kastR(x, z, H.a + H2, .65, .1, 0, 2.2, null); }
    const [x, z] = koht(H, u - .75, 0); K.uks(x, z, H.a - H2, { to: null, label: 'Mine õue', w: 1.3 });
  };
  const laud = (K, P, H, u, v, w, d, y = .76, m = PU) => { const [x, z] = koht(H, u, v); P.kast(m, x, z, H.a, w, d, y - .08, y); for (const i of [-1, 1]) for (const j of [-1, 1]) { const [X, Z] = koht(H, u + i * (w / 2 - .12), v + j * (d / 2 - .12)); P.kast(TU, X, Z, H.a, .1, .1, 0, y - .08); } K.kastR(x, z, H.a, w / 2, d / 2, 0, y, null); };
  const pingike = (K, P, H, u, v, a, w = 1.6, y0 = 0, x0, z0) => { const [x, z] = H ? koht(H, u, v) : [x0, z0], A = a + (H ? H.a : 0); P.kast(PU, x, z, A, w, .4, y0 + .4, y0 + .47); for (const i of [-1, 1]) P.kast(TU, x + i * (w / 2 - .15) * Math.cos(A), z - i * (w / 2 - .15) * Math.sin(A), A, .1, .34, y0, y0 + .4); K.kastR(x, z, A, w / 2, .2, y0, y0 + .45, null); K.iste(x, z, A, { h: .47, y: y0 }); };
  const tegu = (K, H, id, u, v, label, fn, r = 1.4) => { const [x, z] = koht(H, u, v); K.tegu({ id, x, z, r, label, fn }); };
  const inime = (K, H, u, v, a, q) => { const [x, z] = koht(H, u, v); return K.inimene({ x, z, a: H.a + a, ...q }); };

  const VAIDLUS = [['Aed on vale koha peal', 'see aed on seisnud vanaisast saati', 'liigutasid seda öösel, ma nägin'], ['Sinu siga käib mu põllul', 'siga on vaba hing', 'siga käib kus tahab, sina ka'], ['Kes kraavi kinni ajas v', 'vesi ise valis tee', 'kopraga räägi, mitte minuga']];

  Koht({
    id: 'tammsaare_muuseum', nimi: 'Tammsaare muuseum (Vargamäe)', x: 49041, z: 34298, a: 0, r: 60, kaugus: 450, etak: [52941, 46382, 52943], takso: [49072, 34300, -H2],
    valis(K) {
      pildid(K); MP.emissiveIntensity = MR.emissiveIntensity = .06; const P = Pliiats(K), G = () => K.G, o = K.o;
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const Y = H => maa(H.x, H.z);
      maja(P, REHI, Y(REHI), [[0, 4], [0, 8], [0, 12], [1, 22], [1, 26], [3, 5.5]], [[2, 5.5, 1.5], [0, 20, 1.1]]);
      maja(P, MAJA, Y(MAJA), [[0, 2.4], [0, 5.6], [0, 8.8], [0, 12], [1, 3], [1, 7.2], [1, 11.4], [3, 4.9]], [[2, 4.9, 1.2]]);
      maja(P, AIT, Y(AIT), [], [[0, 4, 1], [0, 9.8, 1], [0, 15.6, 1]]);
      for (const H of [REHI, MAJA, AIT]) { const [x, z] = koht(H, 0, 0); K.kastR(x, z, H.a, H.L / 2, H.W / 2, Y(H) - 1, Y(H) + H.h, null); K.kastR(x, z, H.a, H.L / 2 + .5, H.W / 2 + .5, Y(H) + 2.6, Y(H) + H.hr - .6, null); }
      // the porch of the rehielamu to the north
      { const [x, z] = koht(REHI, 2, -7.6), y = Y(REHI); P.kast(MP, x, z, REHI.a, 6, 4.4, y - .5, y + 2.2); P.toru(MR, x, y + 2.1, z, 4.2, 0, 2.2, 4, PI / 4 + REHI.a); K.kastR(x, z, REHI.a, 3, 2.2, y - 1, y + 3, null); }
      { const [x, z] = koht(MAJA, 7.9, 0), y = Y(MAJA); for (const v of [-.9, .9]) { const [X, Z] = koht(MAJA, 8.4, v); P.kast(VA, X, Z, MAJA.a, .14, .14, y - .2, y + 2.55); } P.kast(MU, x, z, MAJA.a, 1.6, 2.4, y + 2.55, y + 2.7); }
      for (const [H, u, to, lab] of [[REHI, 15.05, 'rehi', 'Astu rehielamusse'], [MAJA, 7.25, 'maja', 'Astu näitusele']]) { const [x, z] = koht(H, u + .1, 0); K.uks(x, z, H.a + H2, { to, label: lab, w: 1.4, y: maa(x, z) }); }
      // the museum's board by the road
      { const x = 21, z = 3, y = maa(x, z); for (const q of [-.9, .9]) { P.kast(TU, x, z + q, 0, .12, .12, y - .2, y + 2); K.ring(x, z + q, .12, y, y + 2); } const m = K.silt('VARGAMÄE\nA. H. Tammsaare muuseum', 2, .9, { bg: '#4a3420', fg: '#f4e8c8', font: 'Georgia' }); m.position.set(x + .08, y + 1.55, z); m.rotation.y = H2;
        K.tegu({ id: 'silt', x: x + 1.2, z, y, r: 1.4, label: 'Loe silti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['tee tööd ja näe vaeva', 'siis tuleb ka armastus. räägitakse', 'kirjaniku sünnikoht, vaata et ei trambi'][(n - 1) % 3], 2.8); if (n == 1) g.add(40, 'jõudsid Vargamäele'); } }); }
      // the sweep well
      { const x = -13, z = .5, y = maa(x, z); P.toru(0x6a543a, x, y - .2, z, .75, .75, 1.05, 8); P.toru(0x17222a, x, y + .86, z, .6, .6, .01, 8); K.ring(x, z, .8, y - .5, y + 1);
        P.kast(TU, x - 3.2, z, 0, .28, .28, y - .3, y + 3.4); K.ring(x - 3.2, z, .22, y, y + 3.4);
        const kook = new T.Group(), osa = (w, h, d, X, Yy, m) => { const q = K.mesh(new T.BoxGeometry(w, h, d), K.mat(m), X, Yy, 0); kook.add(q); }; osa(6.6, .16, .16, 0, 0, PU); osa(.5, .5, .4, -3, 0, K2); osa(.04, 3, .04, 3.2, -1.5, TU); osa(.36, .36, .36, 3.2, -3, PU); kook.position.set(x - 3.2, y + 3.45, z); kook.rotation.z = .2; K.g.add(kook); K.lahti(kook);
        let t = 0; K.tick(dt => { if (!t) return; t = Math.max(0, t - dt); kook.rotation.z = .2 - Math.sin((3 - t) / 3 * PI) * .48; });
        K.tegu({ id: 'kaev', x, z: z + 1.5, y, r: 1.4, label: 'Tõsta kaevust vett', fn: () => { const g = G(), n = o.kaev = (o.kaev || 0) + 1; t = 3; heli(K, 'tilk'); hiljem(K, 1.8, () => { g.fx?.('gulp'); g.say(g.P, K.pick(['jääkülm, hambad valutavad', 'kaevus oli konn', 'parem kui poe oma']), 2.4); }); if (n == 1) g.add(50, 'jõid Vargamäe kaevu'); } }); }
      // stones: the fence between the farms, and the one that wants lifting
      { let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647, kivi = (x, z, q) => P.toru(r() < .5 ? KI : K2, x, maa(x, z) - .15, z, q, q * .55, q * (1 + r() * .5), 6, r() * 2);
        for (let z = -24; z <= 30; z += .85) { const x = -24.5 + Math.sin(z * .2) * .6; kivi(x, z, .42 + r() * .18); kivi(x + .1, z + .4, .24); K.takista(x - .45, -5, z - .45, x + .45, maa(x, z) + .95, z + .45); }
        const kx = -15, kz = 20, ky = maa(kx, kz), kivid = new T.Group(); K.g.add(kivid); K.lahti(kivid);
        P.toru(KI, kx, ky - .2, kz, .7, .45, .75, 7); K.ring(kx, kz, .7, ky - .3, ky + .6);
        K.tegu({ id: 'kivi', x: kx + 1.3, z: kz, y: ky, r: 1.3, label: 'Juuri kivi', fn: () => { const g = G(), n = o.kivi = (o.kivi || 0) + 1; poos(K, kx + 1.15, kz, ky, -H2, 1.6, kaevab, () => { g.say(g.P, n % 4 ? K.pick(['ei liigu', 'selg ütles ei', 'see kivi on siin põliselanik']) : 'LIIGUTAS. terve sõrme laiuse', 2.4); if (n == 4) g.add(90, 'juurisid Vargamäe kivi'); }); } }); }
      // the ditch at the bog's edge: three lengths are done, the rest is dug by hand
      { const x = -20, kihid = [[1.1, .06, 2.22, 0, .05, 0x241a12], [.7, .07, 2.22, 0, .08, 0x33505a], [.55, .32, 2.1, 1.05, .08, 0x5a4028]].map(([w, h, d, dx, dy, c]) => { const pos = [], nor = []; for (let i = 0; i < 10; i++) { const z = -8 + i * 2.2, q = new T.BoxGeometry(w, h, d).translate(x + dx, maa(x, z) + dy, z).toNonIndexed(); pos.push(...q.attributes.position.array); nor.push(...q.attributes.normal.array); }
          const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); const m = K.mesh(g, K.mat(c)); K.lahti(m); return m; });
        const nah = () => kihid.forEach(m => m.geometry.setDrawRange(0, (3 + (o.kraav || 0)) * 36)); nah();
        K.tegu({ id: 'kraav', x: x + 2.2, z: 0, y: maa(x + 2.2, 0), r: 3.2, label: 'Kaeva kraavi', fn: () => { const g = G(); if ((o.kraav || 0) >= 7) return g.say(g.P, 'kraav on valmis, raba kuivab saja aastaga', 2.8); const z = -8 + (3 + (o.kraav || 0)) * 2.2;
          if (!poos(K, x + 1.3, z, maa(x + 1.3, z), -H2, 2.2, kaevab, () => { o.kraav = (o.kraav || 0) + 1; nah(); g.say(g.P, K.pick(['jälle meeter maad', 'muda on saapas', 'tee tööd, näe muda', 'vesi jookseb. vales suunas']), 2.4); g.add(o.kraav == 7 ? 250 : 15, o.kraav == 7 ? 'kaevasid Vargamäe kraavi valmis' : 'kaevasid meetri kraavi'); if (o.kraav == 7) g.toast('KRAAV VALMIS', 'huge'); })) return; heli(K, 'kolks'); } }); }
      // the bog beyond the fence: pools, tussocks, small pines
      { let s = 4; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 70; i++) { const x = -28 - r() * 24, z0 = r() * 40, z = z0 < 20 ? -30 + z0 : z0 + 4, y = maa(x, z); if (i < 10) P.toru(0x24343a, x, y + .02, z, 1 + r() * 1.6, .9, .03, 7); else if (i < 26) { const h = 1 + r() * 2; P.toru(0x5a4430, x, y - .1, z, .08, .05, h, 4); P.toru(0x3a5236, x, y + h * .45, z, .55, 0, h * .7, 5); } else P.toru(r() < .5 ? 0x9a8a50 : 0x8a5a44, x, y - .08, z, .4, .05, .35, 5, r()); } }
      // the neighbour behind the fence
      const naaber = K.inimene({ x: -25.8, z: 18, y: maa(-25.8, 18), a: H2, nimi: 'naaber Pearu', jutt: ['mis sa vahid üle minu aia', 'see kraav tuleb minu poole', 'kõrtsis näeme, siis räägime', 'minu muru on rohelisem, mina ütlen'], look: { top: 0x4a4038, hair: 0xa8602a, age: 57 } });
      K.tegu({ id: 'vaidle', x: -23, z: 18, y: maa(-23, 18), r: 1.8, label: 'Vaidle naabriga', fn: () => { const g = G(); g.vali?.('Mis on mureks v', VAIDLUS.map(([label, a, b]) => ({ label, fn: () => { g.say(g.P, label.toLowerCase(), 2.2); hiljem(K, 2.3, () => g.say(naaber, a, 2.4)); hiljem(K, 4.8, () => g.say(g.P, b, 2.4)); hiljem(K, 7.3, () => { const n = o.riid = (o.riid || 0) + 1; g.say(naaber, n % 3 ? 'kohtus näeme' : 'hea küll, tule kalja jooma', 2.6); if (n == 1) g.add(100, 'alustasid naabriga riidu'); if (n == 3) g.add(150, 'leppisid Pearuga ära'); }); } }))); } });
      pingike(K, P, null, 0, 0, 0, 2, maa(9, -4.5), 9, -4.5);
      K.inimene({ x: 14, z: -2, y: maa(14, -2), a: H2 + .6, nimi: 'sulane Kaarel', jutt: ['rehielamu on pikk, ära eksi', 'näitus on selles väiksemas majas', 'kraav ise end ei kaeva', 'peremees magab, räägi tasa', 'raba on seal, ära sinna astu'], look: { top: 0xd8d0bc, hair: 0xc89a50, age: 23 } });
      P.lopp();
    },
    kauge(K) { pildid(K); K.G?.W?.ground?.(49041, 34298); const P = Pliiats(K), maa = H => K.G?.W?.ground ? K.G.W.ground(49041 + H.x, 34298 + H.z) - K.g.position.y : 0; for (const H of [REHI, MAJA, AIT]) maja(P, H, maa(H), [], []); P.lopp(); },
    sees: {
      // the rehielamu: threshing floor at the door, the smoke room with its stove, the chamber at the far end
      rehi: { h: 3.2, valis: true, tee(K) {
        pildid(K); MP.emissiveIntensity = .22; const P = Pliiats(K), H = REHI, G = () => K.G, o = K.o;
        kest(K, H, P, { h: 3, porand: 0x7a6248, lagi: 0x2e2218, a0: [[11, 1.1, .95, 1.85], [19, 1.1, .95, 1.85]], a1: [[3.7, 1.1, .95, 1.85], [7.7, 1.1, .95, 1.85]] });
        vahe(K, H, [5.5, -5.25], [5.5, 5.25], { h: 3, uks: [[5.25, 1.4]] }); vahe(K, H, [-6, -5.25], [-6, 5.25], { h: 3, uks: [[5.25, 1.3]] });
        const kast = (m, u, v, w, d, y0, y1, solid = true) => { const [x, z] = koht(H, u, v); P.kast(m, x, z, H.a, w, d, y0, y1); if (solid) K.kastR(x, z, H.a, w / 2, d / 2, y0, y1, null); };
        const toru = (m, u, v, y, r0, r1, h, n = 8) => { const [x, z] = koht(H, u, v); P.toru(m, x, y, z, r0, r1, h, n); };
        // threshing floor: sheaves, sacks, a cart wheel, the flail
        for (const [u, v] of [[8, -3.8], [9.2, -4], [10.4, -3.7], [8.6, -3], [12.5, 3.8], [13.3, 3.2]]) { toru(0xc8aa58, u, v, 0, .55, .25, .9, 7); toru(0x8a6a30, u, v, .9, .25, .4, .35, 7); const [x, z] = koht(H, u, v); K.ring(x, z, .5, 0, 1.2); }
        for (const [u, v] of [[8.2, 4], [9, 4.2]]) { toru(0xa89878, u, v, 0, .34, .24, .75, 7); const [x, z] = koht(H, u, v); K.ring(x, z, .34, 0, .8); }
        kast(PU, 7, -1.7, .06, .06, 0, 1.6, false); kast(TU, 7.2, -1.7, .5, .1, 1.5, 1.6, false);
        tegu(K, H, 'rehi', 9.6, -1.8, 'Peksa rehte', () => { const g = G(), n = o.peks = (o.peks || 0) + 1, [x, z] = koht(H, 9.6, -2.2); if (!poos(K, x, z, 0, H.a + PI, 2, kaevab, () => { g.say(g.P, K.pick(['vili lendab, käed ka', 'terad kingas', 'koot tagasi, AI']), 2.4); if (n == 3) g.add(90, 'peksid Vargamäel rehte'); })) return; heli(K, 'kolks'); hiljem(K, .7, () => heli(K, 'kolks')); });
        inime(K, H, 11.6, -1.6, -.6, { nimi: 'sulane Juss', jutt: ['rehi ei peksa ennast', 'mina olen siin kolmandat päeva järjest', 'peremees ütles, et puhkus on sügisel. järgmisel', 'koer magab heintes, ära sega'], look: { top: 0x6a6450, hair: 0x6a4a20, age: 31 } });
        // smoke room: the great stove, the long table
        kast(0x6a665e, 3.4, -3.4, 2.8, 2.6, 0, 1.1); kast(0x7a766e, 3.4, -3.8, 2.4, 1.6, 1.1, 1.7, false); for (let i = 0; i < 14; i++) toru(i % 2 ? KI : 0x55524c, 2.5 + (i % 5) * .45, -4.2 + (i % 3) * .4, 1.7, .22, .1, .24 + (i % 3) * .05, 5);
        kast(0x17100c, 3.4, -2.08, .9, .04, .15, .75, false);
        const leek = new T.Mesh(new T.ConeGeometry(.2, .42, 6), new T.MeshBasicMaterial({ color: 0xff8a30 })); { const [x, z] = koht(H, 3.4, -2.04); leek.position.set(x, .36, z); leek.scale.z = .3; } K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 6) * .12; });
        tegu(K, H, 'ahi', 3.4, -1.2, 'Soojenda käsi', () => { const g = G(); g.varu?.elu?.lahe?.(10); g.say(g.P, K.pick(['soe, suits silmas', 'kerisel võiks saia küpsetada', 'siit ma ei lähe']), 2.4); if (!o.ahi) { o.ahi = 1; g.add(30, 'soojendasid rehetoas'); } });
        laud(K, P, H, -1.6, 2.2, 3.4, 1); pingike(K, P, H, -2.3, 3.3, PI, 1.5); pingike(K, P, H, -.7, 3.3, PI, 1.5); pingike(K, P, H, -1.6, 1.1, 0, 2.4);
        for (const u of [-2.6, -1.6, -.6]) toru(0x9a6a3a, u, 2.2, .76, .16, .2, .14); toru(PU, -1.1, 2.4, .76, .1, .1, .26);
        tegu(K, H, 'kama', -3.8, 2.2, 'Söö kama', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['hapupiimaga, nagu peab', 'lusikas jääb püsti', 'kõht on täis, töö ootab']), 2.4); if (!o.kama) { o.kama = 1; g.add(40, 'sõid talukama'); } });
        inime(K, H, .4, -1.6, -.4, { nimi: 'perenaine Mari', jutt: ['pühi jalad ära', 'enne söö, siis räägi', 'suits käib uksest välja, küll ta läheb', 'peremees on kraavis, kus mujal', 'talvel magame kõik siin, soe on'], look: { top: 0x3a4a6a, hair: 0x7a5a3a, age: 45, female: 1 } });
        // the chamber: bed, cradle, spinning wheel, chest
        { const [x, z] = koht(H, -13, -3.6); K.asi('voodi', x, z, H.a, {}); }
        kast(PU, -9.6, -4.3, 1, .6, .18, .55); kast(0xece6d6, -9.6, -4.3, .8, .45, .55, .62, false);
        tegu(K, H, 'hall', -9.6, -3.3, 'Kiiguta hälli', () => { const g = G(), n = o.hall = (o.hall || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['äiu äiu', 'magab. ma ka varsti', 'hällis on kass'][(n - 1) % 3], 2.4); });
        { const [x, z] = koht(H, -8.4, 3.6), rat = new T.Mesh(new T.TorusGeometry(.38, .035, 5, 14), K.mat(PU)); rat.position.set(x, .78, z); rat.rotation.y = H.a; K.g.add(rat); K.lahti(rat); const kod = [0, 1].map(i => { const m = new T.Mesh(new T.BoxGeometry(.72, .035, .035), K.mat(PU)); m.rotation.z = i * H2; rat.add(m); return m; }); let hoog = 0; K.tick(dt => { hoog = Math.max(0, hoog - dt); rat.rotation.z += dt * hoog * 2.5; });
          kast(TU, -8.4, 3.6, 1, .35, 0, .38);
          tegu(K, H, 'vokk', -8.4, 2.5, 'Vurra vokki', () => { const g = G(); hoog = 4; heli(K, 'sammud'); g.say(g.P, K.pick(['lõng läks sõlme', 'vurrr', 'sokist sai pool']), 2.4); if (!o.vokk) { o.vokk = 1; g.add(40, 'ketrasid lõnga'); } }); }
        kast(0x6a2a20, -13.6, 3.6, 1.4, .7, 0, .65); kast(0x2a2a2c, -13.6, 3.6, 1.44, .74, .3, .36, false);
        tegu(K, H, 'kirst', -12.4, 3.4, 'Ava kirst', () => { const g = G(), n = o.kirst = (o.kirst || 0) + 1; heli(K, 'kolks'); g.say(g.P, ['pulmasärk ja koiliblikas', 'vana raha, enam ei kehti', 'paber: kohtukutse, kuues', 'kirst haigutab, sulgen'][(n - 1) % 4], 2.6); if (n == 4) g.add(60, 'tuhnisid rehielamu kirstus'); });
        pingike(K, P, H, -10.6, 1, PI, 1.4);
        P.lopp(); for (const [u, i] of [[10, 9], [0, 11], [-10.5, 8]]) { const [x, z] = koht(H, u, 0); K.valgus(x, 2.5, z, 0xffcf90, i, 13); }
      } },
      // the exhibition in the heir's house: five black show cases and the writer's desk
      maja: { h: 3.2, valis: true, tee(K) {
        pildid(K); MP.emissiveIntensity = .18; const P = Pliiats(K), H = MAJA, G = () => K.G, o = K.o;
        kest(K, H, P, { h: 3, porand: 0x9a7a52, lagi: 0xd8d0bc, a0: [[4.45, 1.1, .95, 1.85], [10.85, 1.1, .95, 1.85]], a1: [[2.75, 1.1, .95, 1.85], [6.95, 1.1, .95, 1.85]] });
        const at = (u, v) => koht(H, u, v), vit = [['prillid', 0x8a8e94, 'ümarad. nendega näeb ka raba läbi', (x, z) => { for (const q of [-.09, .09]) P.toru(0xc8ccd0, x + q, 1.12, z, .07, .07, .02, 10); }], ['sulepea', KI, 'tindiplekk on originaal', (x, z) => { P.kast(0x1c1c20, x, z, .6, .42, .035, 1.12, 1.16); P.toru(0x2a3a7a, x + .2, 1.1, z - .1, .07, .06, .09, 8); }], ['kübar', 0x4a3a2a, 'ära proovi. juba proovisid v', (x, z) => { P.toru(MU, x, 1.1, z, .26, .26, .03, 10); P.toru(MU, x, 1.13, z, .15, .13, .18, 10); }], ['käsikiri', VA, 'viis köidet, mina lugesin kaant', (x, z) => { for (let i = 0; i < 4; i++) P.kast(i % 2 ? VA : 0xd8cfb4, x, z, i * .08, .36, .26, 1.1 + i * .025, 1.125 + i * .025); }], ['kirjutusmasin', 0x2a2a2e, 'klahv a on kulunud', (x, z) => { P.kast(0x25252a, x, z, 0, .42, .3, 1.1, 1.22); P.kast(VA, x, z - .1, 0, .24, .02, 1.22, 1.42); }]];
        vit.forEach(([nimi, c, utle, joonis], i) => {
          const u = -4.6 + i * 2.2, v = i % 2 ? 2.3 : -2.3, [x, z] = at(u, v);
          P.kast(0x141416, x, z, H.a, .85, .85, 0, 1.1); P.kast(0x141416, x, z, H.a, .85, .85, 1.75, 1.95); for (const q of [-.4, .4]) for (const w of [-.4, .4]) { const [X, Z] = at(u + q, v + w); P.kast(0x141416, X, Z, H.a, .05, .05, 1.1, 1.75); } joonis(x, z); K.kastR(x, z, H.a, .43, .43, 0, 1.95, null);
          const [tx, tz] = at(u, v + (v > 0 ? -1.1 : 1.1)); K.tegu({ id: 'vit' + i, x: tx, z: tz, r: 1.1, label: 'Vaata: ' + nimi, fn: () => { const g = G(); g.say(g.P, utle, 2.8); o.vit = o.vit || {}; if (!o.vit[i]) { o.vit[i] = 1; g.add(20, 'uurisid: ' + nimi); if (Object.keys(o.vit).length == 5) g.add(150, 'vaatasid kogu näituse läbi'); } } });
        });
        // the desk
        laud(K, P, H, -6.2, 1, .9, 1.8, .78, 0x5a3a22); { const [x, z] = at(-6.2, .7); P.kast(VA, x, z, H.a + .2, .3, .42, .78, .8); const [x1, z1] = at(-6.3, 1.5); P.toru(0x3a6a4a, x1, .78, z1, .12, .03, .34, 8); P.toru(0xffe9a0, x1, 1.12, z1, .1, .06, .08, 8); }
        pingike(K, P, H, -5.3, 1, -H2, .8);
        { const [x, z] = at(-5.3, -.3); K.tegu({ id: 'kirjuta', x, z, r: 1.3, label: 'Kirjuta romaani', fn: () => { const g = G(), n = o.leht = (o.leht || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['oli kord üks kraav', 'kraav oli pikk. väga pikk', 'naaber oli vastik', 'kõik vaidlesid. 600 lehekülge', 'lõpp. või järgmine köide v'][(n - 1) % 5], 2.8); if (n == 5) g.add(120, 'kirjutasid romaani viie lausega'); } }); }
        pingike(K, P, H, 3.2, 3.6, PI, 1.8); pingike(K, P, H, -1, -3.8, 0, 1.6);
        const giid = inime(K, H, 3.6, 2.6, -2.6, { nimi: 'giid Tiina', jutt: ['viis asja, viis musta kasti', 'kirjanik sündis siinsamas talus', 'palun näpud klaasist eemale', 'tõde on vasakul, õigus paremal', 'rehielamu vaata ka kindlasti'], look: { top: 0x2a2a30, hair: 0x9a5a30, age: 38, female: 1, glasses: 1 } });
        P.lopp(); for (const u of [-3.5, 3.5]) { const [x, z] = at(u, 0); K.valgus(x, 2.7, z, 0xfff0d8, 8, 11); }
      } }
    }, tapp: []
  });
}
