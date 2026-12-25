// Halliste Anna kirik: the restored cross-shaped church of fieldstone with brick round arches, red roofs and a tall west tower with a green spire; inside white walls with a painted national pattern, an invented altar painting and the bell chamber. Frame: the west front of the tower, +z out to the west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PU = 0xa5482f, KT = 0x8e382a, VA = 0xf2efe4, TU = 0x4a2f1c, PR = 0x7a5232, KU = 0xc9a03a, HA = 0x918b80, RO = 0x3f6a58, TE = 0x2e3a48, LA = 0x9a7a54, PN = 0xa02028, MU = 0x1c1c24;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], k = h - w * .8; for (let i = 0; i <= 4; i++) { const q = i / 4; l.push([w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } for (let i = 3; i >= 0; i--) { const q = i / 4; l.push([-w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); },
      ketas(m, x, y, z, a, r, d = .05, n = 14) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < n; i++) { const u = i / n * PI * 2, v = (i + 1) / n * PI * 2; kolm(m, p(0, 0), p(Math.cos(u) * r, Math.sin(u) * r), p(Math.cos(v) * r, Math.sin(v) * r)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 31; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#c4bba8'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) { let x = r() * 30; const x0 = x; while (x < x0 + 256) { let w = 24 + r() * 28; if (x0 + 256 - x - w < 22) w = x0 + 256 - x; const c = ['#9a9084', '#aea290', '#868078', '#a88a76', '#bcb29e', '#7c7870'][r() * 6 | 0]; for (const k of [0, -256]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + k + w / 2, y + 16, w / 2 - 2, 13.5, (r() - .5) * .25, 0, 7); g.fill(); } x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
    MA = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, ring = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      const taevas = g.createLinearGradient(0, 0, 0, 384); taevas.addColorStop(0, '#24406a'); taevas.addColorStop(.6, '#e0b060'); taevas.addColorStop(.62, '#4a6a30'); taevas.addColorStop(1, '#2a3a18'); F(taevas, 0, 0, 256, 384);
      ring('rgba(255,230,150,.55)', 128, 96, 74); ring('rgba(255,240,190,.7)', 128, 96, 48);
      for (let i = 0; i < 7; i++) { F('#e8e4d8', 16 + i * 6 + (i > 3 ? 150 : 0), 150 + (i % 3) * 12, 4, 90); ring('#c8b040', 18 + i * 6 + (i > 3 ? 150 : 0), 146 + (i % 3) * 12, 9); }
      const kuub = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w * .3, y); g.lineTo(x + w * .3, y); g.lineTo(x + w / 2, y + h); g.lineTo(x - w / 2, y + h); g.fill(); };
      kuub(108, 128, 100, 220, '#15151c'); F('#a02028', 62, 338, 93, 8); F('#a02028', 104, 132, 8, 206); for (let y = 150; y < 320; y += 24) { F('#d8a030', 100, y, 4, 4); F('#d8a030', 112, y, 4, 4); }
      ring('#f4eee0', 108, 104, 30); ring('#e8c4a0', 108, 110, 21); F('#f4eee0', 84, 82, 48, 18);
      kuub(180, 228, 66, 120, '#e8e2d0'); F('#a02028', 152, 318, 56, 7); F('#a02028', 160, 268, 40, 7); ring('#d8a850', 180, 208, 22); ring('#e8c4a0', 180, 214, 16); F('#a02028', 162, 196, 36, 6);
      F('#f4f0e0', 128, 244, 44, 30); F('#4a2a18', 149, 244, 2, 30); for (let y = 250; y < 270; y += 5) { F('#5a5048', 132, y, 14, 1); F('#5a5048', 154, y, 14, 1); }
      F('#c9a03a', 0, 0, 8, 384); F('#c9a03a', 248, 0, 8, 384); F('#c9a03a', 0, 0, 256, 8); F('#c9a03a', 0, 376, 256, 8);
      F('#f2ecdc', 256, 0, 256, 64); for (let i = 0; i < 8; i++) { const x = 272 + i * 32; g.fillStyle = '#a02028'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * PI * 2, q = k % 2 ? 6 : 14; g.lineTo(x + Math.sin(a) * q, 32 + Math.cos(a) * q); } g.fill(); ring('#1c1c24', x, 32, 4); F('#1c1c24', x + 14, 6, 4, 4); F('#1c1c24', x + 14, 54, 4, 4); F('#2a5a3a', x + 14, 28, 4, 8); } F('#a02028', 256, 0, 256, 3); F('#a02028', 256, 61, 256, 3);
      F('#2a2a30', 256, 64, 256, 64); g.fillStyle = '#f0e4c0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 26px Georgia,serif'; g.fillText('HALLISTE ANNA KIRIK', 384, 96, 244);
      F('#2a2a30', 256, 128, 256, 64); g.fillStyle = '#f0e4c0'; g.fillText('LAUL 148   36   5', 384, 160, 244);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .2;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const plaat = (P, m, x, y, z, a, w, h, u) => { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; P.nel(m, [x - c, y, z - s], [x + c, y, z + s], [x + c, y + h, z + s], [x - c, y + h, z - s], u); };
  const muster = (P, x0, z0, x1, z1, y, h) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / (h * 4))), a = Math.atan2(z0 - z1, x1 - x0); for (let i = 0; i < n; i++) plaat(P, MA, x0 + (x1 - x0) * (i + .5) / n, y, z0 + (z1 - z0) * (i + .5) / n, a, L / n, h, uv(256, 0, 256, 64)); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const aken = (P, x, y, z, a, w, h) => { const nx = Math.sin(a), nz = Math.cos(a); P.kaar(PU, x + nx * .02, y - .25, z + nz * .02, a, w + .6, h + .7, .02); P.kaar(VA, x, y - .05, z, a, w + .18, h + .2, .06); P.kaar(TE, x, y, z, a, w, h, .09); plaat(P, VA, x + nx * .11, y, z + nz * .11, a, .07, h - .1); for (const k of [.28, .55]) plaat(P, VA, x + nx * .11, y + h * k, z + nz * .11, a, w, .07); };
  const lee = (P, x, y, z, a, r) => { P.ketas(PU, x, y, z, a, r + .3, .03, 16); P.ketas(VA, x, y, z, a, r + .08, .06, 16); P.ketas(TE, x, y, z, a, r, .09, 16); };
  const karniis = (P, x0, x1, z0, z1, y) => P.kast(PU, x0 - .2, y - .45, z0 - .2, x1 + .2, y, z1 + .2);
  const katus = (P, x0, x1, z0, z1, y, h, telg, otsad = [1, 1]) => {
    if (telg == 'z') { const m = (x0 + x1) / 2, L = (z1 - z0) / 2; P.nel(KT, [x1 + .5, y - .25, z1], [x1 + .5, y - .25, z0], [m, y + h, z0], [m, y + h, z1], [[0, 0], [L, 0], [L, 3], [0, 3]]); P.nel(KT, [x0 - .5, y - .25, z0], [x0 - .5, y - .25, z1], [m, y + h, z1], [m, y + h, z0], [[0, 0], [L, 0], [L, 3], [0, 3]]); if (otsad[1]) P.kolm(MK, [x0, y, z1 - .03], [x1, y, z1 - .03], [m, y + h - .1, z1 - .03]); if (otsad[0]) P.kolm(MK, [x1, y, z0 + .03], [x0, y, z0 + .03], [m, y + h - .1, z0 + .03]); }
    else { const m = (z0 + z1) / 2, L = (x1 - x0) / 2; P.nel(KT, [x0, y - .25, z1 + .5], [x1, y - .25, z1 + .5], [x1, y + h, m], [x0, y + h, m], [[0, 0], [L, 0], [L, 3], [0, 3]]); P.nel(KT, [x1, y - .25, z0 - .5], [x0, y - .25, z0 - .5], [x0, y + h, m], [x1, y + h, m], [[0, 0], [L, 0], [L, 3], [0, 3]]); P.kolm(MK, [x1 - .03, y, z1], [x1 - .03, y, z0], [x1 - .03, y + h - .1, m]); P.kolm(MK, [x0 + .03, y, z0], [x0 + .03, y, z1], [x0 + .03, y + h - .1, m]); }
  };
  const osa = (P, x0, x1, z0, z1, h) => { P.kast(MK, x0, -2, z0, x1, h, z1); P.kast(HA, x0 - .12, -2, z0 - .12, x1 + .12, .7, z1 + .12); karniis(P, x0, x1, z0, z1, h); };

  Koht({
    id: 'halliste_kirik', nimi: 'Halliste kirik', x: 42515, z: 141033.3, a: -H2, r: 75, kaugus: 800, etak: [240222], takso: [42510.1, 141062.2, 1.57],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      osa(P, -4.2, 4.2, -8, 0, 23); osa(P, -8.2, 8.2, -27.5, -8, 9); osa(P, -12.2, 12.2, -51, -27.5, 9); osa(P, -5.6, 5.6, -59, -51, 7.6); osa(P, -3.5, 3.5, -62.5, -59, 5);
      katus(P, -8.2, 8.2, -27.5, -8, 9, 6.6, 'z'); katus(P, -12.2, 12.2, -45.5, -33, 9, 6, 'x'); katus(P, -8.2, 8.2, -51, -27.5, 9, 6.6, 'z'); katus(P, -5.6, 5.6, -59, -51, 7.6, 4.4, 'z'); katus(P, -3.5, 3.5, -62.5, -59, 5, 2.6, 'z', [1, 0]);
      for (const s of [-1, 1]) for (const [z0, z1] of [[-33, -27.5], [-51, -45.5]]) { P.nel(KT, ...(s > 0 ? [[12.7, 8.75, z1], [12.7, 8.75, z0], [7.5, 11.2, z0], [7.5, 11.2, z1]] : [[-12.7, 8.75, z0], [-12.7, 8.75, z1], [-7.5, 11.2, z1], [-7.5, 11.2, z0]])); }
      for (const y of [8.6, 15.5]) karniis(P, -4.2, 4.2, -8, 0, y);
      for (const [x, z, a] of [[0, 0, 0], [4.2, -4, H2], [-4.2, -4, -H2], [0, -8, PI]]) { for (const u of [-.75, .75]) aken(P, x + Math.cos(a) * u, 17.2, z - Math.sin(a) * u, a, .9, 3.6); lee(P, x, 21.6, z, a, .75); plaat(P, VA, x + Math.sin(a) * .12, 21.55, z + Math.cos(a) * .12, a, .08, .65); plaat(P, TU, x + Math.sin(a) * .13, 21.57, z + Math.cos(a) * .13, a, .5, .08); P.kolm(MK, [x - Math.cos(a) * 4.2, 23, z + Math.sin(a) * 4.2], [x + Math.cos(a) * 4.2, 23, z - Math.sin(a) * 4.2], [x, 26.2, z]); }
      P.toru(RO, 0, 23, -4, 5.94, 3.3, 3, 4, PI / 4); P.toru(RO, 0, 26, -4, 3.3, .12, 13, 8, PI / 8); P.toru(KU, 0, 38.8, -4, .1, .1, 1, 6); P.toru(KU, 0, 39.6, -4, .15, .35, .35, 8); P.toru(KU, 0, 39.95, -4, .35, .08, .3, 8); P.kast(KU, -.07, 40.2, -4.07, .07, 41.8, -3.93); P.kast(KU, -.55, 41, -4.06, .55, 41.14, -3.94);
      aken(P, 0, 10.2, 0, 0, 1.6, 3.6); for (const s of [-1, 1]) aken(P, s * 2.9, 3, 0, 0, .7, 2.2);
      for (const [w, h, c, d] of [[4, 5.6, PU, .04], [3.3, 5.2, VA, .07], [2.7, 4.8, PU, .1]]) P.kaar(c, 0, 0, 0, 0, w, h, d);
      P.kaar(TU, 0, 0, 0, 0, 2.2, 3.9, .14); P.kast(PR, -.04, 0, .14, .04, 3.3, .17); for (const x of [-.55, .55]) for (const y of [.5, 1.6]) plaat(P, PR, x, y, .16, 0, .7, .8);
      plaat(P, MA, 0, 6.1, .12, 0, 4.6, 1.15, uv(256, 64, 256, 64));
      for (const s of [-1, 1]) { const a = s * H2; for (const z of [-12, -18, -24]) aken(P, s * 8.2, 2.6, z, a, 1.3, 4.6); for (const z of [-30.5, -48]) aken(P, s * 12.2, 2.6, z, a, 1.2, 4.4); for (const z of [-36, -39.3, -42.6]) aken(P, s * 12.2, 3.4, z, a, 1.1, z == -39.3 ? 4.8 : 4); lee(P, s * 12.2, 11.8, -39.3, a, 1); aken(P, s * 5.6, 2.4, -55, a, 1, 3.6); for (const z of [-15, -21]) { P.kast(MK, s * 8.2 - .45, -2, z - .45, s * 8.2 + .45, 6.8, z + .45); P.kast(PU, s * 8.2 - .55, 6.8, z - .55, s * 8.2 + .55, 7.1, z + .55); } aken(P, s * 10.2, 2.6, -27.5, 0, 1, 3.4); }
      P.kaar(PU, 12.2, 0, -33.8, H2, 2.2, 3.4, .1); P.kaar(TU, 12.2, 0, -33.8, H2, 1.6, 3, .14);
      aken(P, 0, 1.8, -62.5, PI, 1, 2.6);
      P.toru(KU, 0, 15.6, -59, .07, .07, 1, 5); P.kast(KU, -.4, 16.2, -59.05, .4, 16.34, -58.95);
      for (let z = .2; z < 18; z += 2) P.nel(0xaea698, [-1.4, maa(-1.4, z + 2) + .05, z + 2], [1.4, maa(1.4, z + 2) + .05, z + 2], [1.4, maa(1.4, z) + .05, z], [-1.4, maa(-1.4, z) + .05, z]);
      for (const x of [-6, 6]) { const h = maa(x, 9); P.kast(TU, x - 1.2, h + .42, 8.75, x + 1.2, h + .5, 9.25); P.kast(TU, x - 1.2, h + .6, 8.67, x + 1.2, h + .95, 8.75); for (const u of [-1, .9]) P.kast(0x2c2c30, x + u, h - .2, 8.8, x + u + .1, h + .42, 9.2); K.takista(x - 1.2, h - .5, 8.65, x + 1.2, h + .45, 9.25); K.iste(x, 9, 0, { h: .5, y: h }); }
      P.lopp();
      K.takista(-4.2, -2, -8, 4.2, 23, 0); K.takista(-8.2, -2, -27.5, 8.2, 9, -8); K.takista(-12.2, -2, -51, 12.2, 9, -27.5); K.takista(-5.6, -2, -59, 5.6, 7.6, -51); K.takista(-3.5, -2, -62.5, 3.5, 5, -59); for (const s of [-1, 1]) for (const z of [-15, -21]) K.takista(s * 8.2 - .5, -2, z - .5, s * 8.2 + .5, 7, z + .5);
      K.pind(-2, -.1, 2, 1.2, .04);
      K.uks(0, .45, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.uks(12.45, -33.8, H2, { to: 'kirik', label: 'Astu kõrvaluksest', w: 1.6, y: maa(12.7, -33.8) });
      const h = maa(3.6, 5), mees = K.inimene({ x: 3.6, z: 5, y: h, a: -.4, nimi: 'kirikuvanem Arvo', pose: 'seisab', jutt: ['kirik oli ahervare. nüüd vaata', 'torn paistab üle terve Mulgimaa. peaaegu', 'punane telliskaar, hall maakivi', 'külarahvas tassis ise kive tagasi', 'mütsi võta uksel maha'], look: { top: 0x1c1c24, hair: 0xb0aca0, age: 66, glasses: 1 } });
      K.tegu({ id: 'torn', x: -3, z: 9.5, y: maa(-3, 9), r: 1.8, label: 'Vaata tornitippu', fn: () => { const g = G(), n = o.torn = (o.torn || 0) + 1; g.say(g.P, ['nii kõrge', 'kael teeb krõks', 'rist läigib'][(n - 1) % 3], 2.2); if (n == 1) g.add(30, 'vaatasid Halliste torni'); } });
    },
    kauge(K) { const P = Pliiats(K), C = 0xaaa290; P.kast(C, -4.2, 0, -8, 4.2, 23, 0); P.toru(RO, 0, 23, -4, 5.9, 3.3, 3, 4, PI / 4); P.toru(RO, 0, 26, -4, 3.3, .1, 13.5, 6); for (const [x, z0, z1] of [[8.2, -27.5, -8], [12.2, -51, -27.5]]) P.kast(C, -x, 0, z0, x, 9, z1); P.kast(C, -5.6, 0, -59, 5.6, 7.6, -51); for (const s of [-1, 1]) P.nel(KT, ...(s > 0 ? [[8.7, 8.7, -8], [8.7, 8.7, -51], [0, 15.6, -51], [0, 15.6, -8]] : [[-8.7, 8.7, -51], [-8.7, 8.7, -8], [0, 15.6, -8], [0, 15.6, -51]])); P.lopp(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xf4f0e6, { emissive: 0x2a2822 });
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 8) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const porand = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]), lagi = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
        const sein = (x0, z0, x1, z1, y0 = 0, y1 = 8) => P.sein(SE, x0, z0, x1, z1, y0, y1);
        K.pind(-3.4, -8, 3.4, -.8, 0); porand(-3.4, -8, 3.4, -.8, 0, 0x8a8478); lagi(-3.4, -8, 3.4, -.8, 4, LA);
        sein(3.4, -.8, -3.4, -.8, 0, 4); sein(-3.4, -.8, -3.4, -8, 0, 4); sein(3.4, -8, 3.4, -.8, 0, 4);
        tk(-3.8, -8, -3.4, -.6); tk(3.4, -8, 3.8, -.6); tk(-3.4, -.7, 3.4, -.4);
        P.kaar(PU, 0, 0, -.8, PI, 2.4, 3.5, .03); P.kaar(TU, 0, 0, -.8, PI, 1.9, 3.1, .06); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2 });
        P.kaar(PU, 3.4, 0, -4, -H2, 1.6, 2.8, .02); P.kaar(PR, 3.4, 0, -4, -H2, 1.2, 2.5, .05); K.uks(3.2, -4, -H2, { to: 'torn', label: 'Roni torni', w: 1.2 });
        K.pind(-8, -40, 8, -8, 0); for (let i = 0; i < 12; i++) porand(-8 + i * 16 / 12, -40, -8 + (i + 1) * 16 / 12, -8, 0, i % 2 ? 0x96734e : 0x8c6a47); porand(-.8, -40, .8, -8, .01, PN);
        sein(-3.4, -8, -8, -8); sein(8, -8, 3.4, -8); sein(3.4, -8, -3.4, -8, 4, 8); sein(-8, -8, -8, -40); sein(8, -40, 8, -8);
        tk(-8.4, -40, -8, -7.6); tk(8, -40, 8.4, -7.6); tk(-8, -8, -3.4, -7.6); tk(3.4, -8, 8, -7.6); tk(-8, -40.4, -4.4, -40); tk(4.4, -40.4, 8, -40);
        sein(-8, -40, -4.4, -40); sein(4.4, -40, 8, -40); sein(-4.4, -40, 4.4, -40, 6.4, 8);
        lagi(-8, -40, 8, -8, 8, LA); for (let z = -9; z > -39.5; z -= 2.6) { P.kast(TU, -8, 7.75, z - .12, 8, 8, z + .12); muster(P, -7.9, z + .13, 7.9, z + .13, 7.76, .23); }
        for (const [x0, z0, x1, z1] of [[-7.98, -8, -7.98, -40], [7.98, -40, 7.98, -8], [-7.98, -39.98, -4.4, -39.98], [4.4, -39.98, 7.98, -39.98]]) { muster(P, x0, z0, x1, z1, 6.6, .7); P.sein(0x6a2a28, x0, z0, x1, z1, 1.05, 1.15); P.sein(0x7a8a74, x0 * .999, z0, x1 * .999, z1, 0, 1.05); }
        for (const s of [-1, 1]) for (const z of [-12, -18, -24, -32]) { P.kaar(PU, s * 7.97, 1.9, z, -s * H2, 1.7, 4.4, .02); P.kaar(0xa8c4dc, s * 7.97, 2.05, z, -s * H2, 1.3, 4.05, .05); }
        const pk = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) pk.push([s * 2.9, -14 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 3.6, col: 0x6a7a62 });
        K.pind(-4.4, -50, 4.4, -40, (x, z) => z < -42 ? .36 : .18); porand(-4.4, -42, 4.4, -40, .18, 0xb8b0a0); porand(-4.4, -50, 4.4, -42, .36, 0xc4bcac); P.sein(0x9a9488, -4.4, -40, 4.4, -40, 0, .18); P.sein(0x9a9488, -4.4, -42, 4.4, -42, .18, .36);
        sein(-4.4, -40, -4.4, -50); sein(4.4, -50, 4.4, -40); sein(-4.4, -50, 4.4, -50); lagi(-4.4, -50, 4.4, -40, 8, LA);
        tk(-4.8, -50.2, -4.4, -40); tk(4.4, -50.2, 4.8, -40); tk(-4.4, -50.4, 4.4, -49.9);
        for (const x of [-4.4, 4.4]) plaat(P, MA, x, 6.6, -39.96, 0, .5, .5, uv(256, 0, 64, 64));
        for (let i = 0; i <= 10; i++) { const a = i / 10 * PI; plaat(P, MA, Math.cos(a) * 4.1, 4.6 + Math.sin(a) * 1.9, -39.95, 0, .55, .55, uv(256 + (i % 4) * 64, 0, 64, 64)); }
        P.kast(0xf4f1e8, -1.5, .36, -49.2, 1.5, 1.4, -48.3); plaat(P, MA, 0, .6, -48.28, 0, 2.9, .7, uv(256, 0, 256, 64)); tk(-1.6, -49.3, 1.6, -48.2, 0, 2);
        P.kast(TU, -1.75, 1.45, -49.95, 1.75, 6.25, -49.85); P.kolm(KU, [-1.8, 6.25, -49.84], [1.8, 6.25, -49.84], [0, 7.3, -49.84]); plaat(P, MA, 0, 1.6, -49.82, 0, 3, 4.5, uv(0, 0, 256, 384));
        for (const s of [-1, 1]) { P.toru(KU, s * 1.1, 1.4, -48.6, .08, .05, .45, 6); P.toru(0xffe9a0, s * 1.1, 1.85, -48.6, .05, 0, .16, 5); aken(P, s * 3.1, 2.2, -49.97, 0, .9, 3.6); }
        P.kast(PR, -4.2, .36, -44.6, -3, 2.3, -43.4); P.kast(TU, -4.3, 2.3, -44.7, -2.9, 2.45, -43.3); tk(-4.3, -44.7, -2.9, -43.3, 0, 2.6);
        P.kast(HA, 3, .36, -43.8, 3.7, 1.2, -43.1); P.toru(VA, 3.35, 1.2, -43.45, .15, .42, .28, 10); tk(2.95, -43.85, 3.75, -43.05, 0, 1.8);
        for (const s of [-1, 1]) plaat(P, MA, s * 6.2, 2.6, -39.95, 0, 2, .5, uv(256, 128, 256, 64));
        const Y = 4.2; K.pind(-8, -12, 8, -8, Y); P.kast(SE, -8, Y - .3, -12, 8, Y, -8); P.kast(PR, -8, Y, -12.1, 8, Y + .95, -11.95); muster(P, -8, -11.93, 8, -11.93, Y + .25, .5); muster(P, 8, -12.12, -8, -12.12, Y + .25, .5); tk(-8, -12.15, 8, -11.9, Y - .2, Y + 1.6);
        for (const x of [-5.5, -1.8, 1.8, 5.5]) { P.toru(SE, x, 0, -11.8, .14, .14, Y - .3, 8); K.ring(x, -11.8, .18, 0, 3); }
        P.kast(VA, -3, Y, -9.2, 3, Y + 1.1, -8.1); for (const [cx, w, h, n] of [[0, 1.9, 1.9, 7], [-2.1, 1.5, 1.5, 6], [2.1, 1.5, 1.5, 6]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, cx + q * (w - .2), Y + 1.1, -8.6, .09, .09, h * (1 - Math.abs(q) * .45), 6); } P.kast(KU, cx - w / 2 - .1, Y + h + 1.12, -8.85, cx + w / 2 + .1, Y + h + 1.3, -8.35); }
        for (const z of [-18, -30]) { P.toru(0x8a6a2a, 0, 5.8, z, .03, .03, 2.2, 4); P.toru(KU, 0, 5.1, z, .1, .35, .7, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, Math.sin(a) * .9, 5.4, z + Math.cos(a) * .9, .05, .1, .1, 5); P.toru(0xfff2c8, Math.sin(a) * .9, 5.5, z + Math.cos(a) * .9, .04, .02, .3, 5); } }
        P.kast(PR, -7.3, 0, -38.9, -5.9, 1.1, -38.2); P.kast(VA, -7.2, .78, -38.2, -6, .84, -38); P.kast(TU, -7.3, 1.1, -38.9, -5.9, 1.6, -38.7); tk(-7.4, -39, -5.8, -38, 0, 1.8);
        P.lopp(); K.valgus(0, 6, -20, 0xfff0d4, 15, 28); K.valgus(0, 5.5, -45, 0xffe6bc, 11, 16); K.valgus(0, 3, -4, 0xffdca8, 5, 10);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(5.2, 1.3, -39); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        K.box(5.15, 0, -39.05, 5.25, 1.2, -38.95, K.mat(KU)); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        const opet = K.inimene({ x: -2, z: -45, y: .36, a: .3, nimi: 'õpetaja Liis', pose: 'seisab', jutt: ['muster laes on vöökirjast', 'altaril Anna õpetab tütart lugema', 'kuued on mulgi omad. ingel ka oleks', 'siin lauldi, kui katust veel polnud', 'istu. pink ei küsi, kust sa tuled'], look: { top: 0x141418, hair: 0x9a6a3a, female: 1, age: 44 } });
        K.inimene({ x: -2.6, z: -19.6, a: PI, nimi: 'memm Linda', pose: 'istub', jutt: ['ma mäletan, kui siin kasvas kask', 'psst. ma loen ridu', 'su sõbrad on lärmakad, aga viisakad v'], look: { top: 0x3a4a6a, hair: 0xe4e4e4, glasses: 1, age: 82, female: 1 } });
        tegu('maal', 1.6, -46.6, 'Vaata altarimaali', () => { const g = G(), n = o.maal = (o.maal || 0) + 1; g.say(g.P, ['ema õpetab last. ilus', 'kuub on nagu päris', 'mina lugema ei õppinudki nii'][(n - 1) % 3], 2.8); if (n == 1) g.add(60, 'vaatasid Halliste altarimaali'); }, 1.6, .36);
        tegu('kuunal', 5.2, -38.3, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; g.say(g.P, K.pick(['sõprade eest', 'et Kerb jõuaks koju', 'vaikselt']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g.add(50, 'süütasid küünla'); } });
        tegu('orel', -5.9, -37.2, 'Mängi harmooniumi', () => { const g = G(), n = o.orel = (o.orel || 0) + 1; for (const s of [0, 1.4, 2.8]) g.hiljem?.(s, () => heli(K, 'orel')); g.say(g.P, 'DUUUM', 1.6); g.hiljem?.(3.6, () => g.say(opet, n > 1 ? 'aitäh, sellest piisab' : 'vägev. natuke vale', 2.4)); if (n == 1) g.add(100, 'mängisid Halliste kirikus pilli'); }, 1.6);
        tegu('laul', 0, -26, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAA', 2.2); g.hiljem?.(2.3, () => g.say(opet, K.pick(['südamega, aga mööda', 'julge hääl', 'järgmine salm vaiksemalt']), 2.4)); });
        tegu('kantsel', -3, -42.6, 'Piilu kantslisse', () => { const g = G(); g.say(g.P, K.pick(['sealt näeks, kes magab', 'mina sinna ei roni', 'hea koht toostiks']), 2.4); g.hiljem?.(2.5, () => g.say(opet, 'toosti siin ei peeta', 2.2)); }, 1.5, .36);
      } },
      torn: { h: 7, valgus: { taevas: 0xfff0d8, maa: 0x6a5a46 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        const tk = (x0, z0, x1, z1) => K.takista(x0, 0, z0, x1, 7, z1), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-3.4, -7.4, 3.4, -.8, 0); for (let i = 0; i < 17; i++) P.nel(i % 2 ? 0x7a5832 : 0x6e4e2e, [-3.4 + i * .4, 0, -.8], [-3 + i * .4, 0, -.8], [-3 + i * .4, 0, -7.4], [-3.4 + i * .4, 0, -7.4]);
        P.sein(0xa89c88, -3.4, -7.4, 3.4, -7.4, 0, 7); P.sein(0xa89c88, 3.4, -.8, -3.4, -.8, 0, 7); P.sein(0xa89c88, -3.4, -.8, -3.4, -7.4, 0, 7); P.sein(0xa89c88, 3.4, -7.4, 3.4, -.8, 0, 7);
        P.nel(TU, [-3.4, 7, -7.4], [3.4, 7, -7.4], [3.4, 7, -.8], [-3.4, 7, -.8]);
        tk(-3.8, -7.8, -3.4, -.4); tk(3.4, -7.8, 3.8, -.4); tk(-3.4, -7.8, 3.4, -7.4); tk(-3.4, -.8, 3.4, -.4);
        P.kaar(PU, 3.4, 0, -4, -H2, 1.6, 2.8, .02); P.kaar(PR, 3.4, 0, -4, -H2, 1.2, 2.5, .05); K.uks(3.2, -4, -H2, { to: 'kirik', label: 'Roni alla', w: 1.2 });
        for (const [x, z, a] of [[0, -7.39, 0], [-3.39, -4.1, H2], [0, -.81, PI]]) { P.kaar(PU, x, 2, z, a, 1.5, 2.6, .02); P.kaar(0xb8d4ec, x, 2.15, z, a, 1.1, 2.25, .05); for (let y = 2.4; y < 4; y += .35) plaat(P, TU, x + Math.sin(a) * .08, y, z + Math.cos(a) * .08, a, 1.05, .08); }
        for (const x of [-1.3, 1.3]) P.kast(TU, x - .1, 0, -4.8, x + .1, 4.4, -4.6); P.kast(TU, -1.5, 4.4, -4.85, 1.5, 4.65, -4.55); tk(-1.5, -4.9, -1.1, -4.5); tk(1.1, -4.9, 1.5, -4.5);
        for (let i = 0; i < 9; i++) P.kast(PR, -3.3, i * .38, -7.3 + i * .42, -2.4, i * .38 + .1, -6.9 + i * .42); tk(-3.4, -7.4, -2.3, -3.6);
        P.kast(PR, 1.6, 0, -7.3, 2.8, .7, -6.4); tk(1.6, -7.4, 2.8, -6.4);
        P.lopp(); K.valgus(0, 5, -4, 0xffe6bc, 10, 12);
        const kell = new T.Group(), lisa = (geo, m, y) => kell.add(K.mesh(geo, m, 0, y, 0)); lisa(new T.CylinderGeometry(.35, .75, 1.1, 14), K.mat(0x9a7a34), -.8); lisa(new T.CylinderGeometry(.8, .8, .14, 14), K.mat(0x8a6a2a), -1.4); lisa(new T.CylinderGeometry(.03, .03, 1.6, 4), K.mat(0xc8b184), -2.2); kell.position.set(0, 4.4, -4.7); K.g.add(kell); K.lahti(kell);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); kell.rotation.z = Math.sin(t * 3.2) * Math.min(1, kiigub) * .35; });
        tegu('kell', 0, -3.4, 'Tõmba kellaköit', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 4; for (let i = 0; i < 3; i++) g.hiljem?.(i * 1.2, () => heli(K, 'kell')); g.toast(['BOMM... BOMM...', 'kuulda Mõisakülani', 'varesed lendu'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(100, 'lõid Halliste kella'); });
        tegu('luuk', -1.6, -2.4, 'Piilu luugist', () => { const g = G(); g.say(g.P, K.pick(['näen Opelit', 'põllud, metsad, põllud', 'tuul tõmbab']), 2.4); if (!o.luuk) { o.luuk = 1; g.add(40, 'piilusid tornist'); } });
        tegu('kirst', 2.2, -5.7, 'Ava kirst', () => { const g = G(); g.say(g.P, K.pick(['vanad lauluraamatud', 'tolm ja üks kinnas', 'pudelit ei ole']), 2.4); });
      } }
    }, tapp: []
  });
}
