// Õisu mõis: the long manor house on its high plinth with three projecting bays, the six grouped columns under a triangular pediment and the red hipped roof, stone terraces stepping down towards the lake, the statue hall and the old cheese school inside. Frame: the middle of the house, +z out to the courtyard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SE = 0xe8cf8c, VA = 0xf4f0e4, KT = 0x9a3f2e, HA = 0x928c80, TE = 0x3a4450, TU = 0x4a2f1c, PR = 0x6a4428, KU = 0xc9a03a, MA_ = 0xeeeae0;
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
  let MT, MA;
  const pildid = K => {
    if (MT) return; let s = 23; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MT = K.tex(128, 128, g => { g.fillStyle = '#98422f'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) { g.fillStyle = ['#a04632', '#8a3828', '#a85038', '#80342a'][r() * 4 | 0]; g.fillRect(i * 16 + (j % 2) * 8 + .5, j * 16, 15, 14); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(i * 16 + (j % 2) * 8, j * 16 + 13, 16, 3); } });
    MT.map.wrapS = MT.map.wrapT = T.RepeatWrapping;
    MA = K.tex(512, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      ['ÕISU MÕIS', 'JUUSTUKODA', 'TERRASSID JA JÄRV →', 'PARIMAD PIIMAD 1925'].forEach((q, i) => { F('#efe4c4', 0, i * 40, 320, 40); F('#4a2a18', 0, i * 40, 320, 3); F('#4a2a18', 0, i * 40 + 37, 320, 3); t(q, 160, i * 40 + 21, 300, 27, '#3a2010'); });
      F('#c9a03a', 320, 0, 192, 144); const q = g.createLinearGradient(0, 8, 0, 136); q.addColorStop(0, '#9ac0e0'); q.addColorStop(.55, '#d8e4e0'); q.addColorStop(.56, '#4a7090'); q.addColorStop(.75, '#5a8098'); q.addColorStop(.76, '#4a6a34'); q.addColorStop(1, '#2a3a1c'); F(q, 328, 8, 176, 128);
      F('#e8cf8c', 396, 58, 70, 18); F('#98422f', 392, 50, 78, 9); for (let i = 0; i < 7; i++) F('#f4f0e4', 400 + i * 10, 61, 4, 12); for (let i = 0; i < 9; i++) { g.fillStyle = '#28442a'; g.beginPath(); g.arc(336 + i * 7 + (i > 4 ? 112 : 0), 74, 8, 0, 7); g.fill(); }
      F('#2a2a2a', 0, 164, 320, 92); F('#38503c', 6, 170, 308, 80); ['piim + laap = kalgend', 'vajuta. oota. oota veel', 'auke ei puurita!'].forEach((q, i) => t(q, 160, 188 + i * 24, 290, 20, '#e8ece0'));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .18;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - y / 256], [x / 512, 1 - y / 256]];
  const plaat = (P, m, x, y, z, a, w, h, u) => { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; P.nel(m, [x - c, y, z - s], [x + c, y, z + s], [x + c, y + h, z + s], [x - c, y + h, z - s], u); };
  const silt = (P, i, x, y, z, a, w) => plaat(P, MA, x, y, z, a, w, w / 8, uv(0, i * 40, 320, 40));
  const aken = (P, x, y, z, a, w, h, kaar) => { const nx = Math.sin(a), nz = Math.cos(a), p = (m, W, y0, H, d) => plaat(P, m, x + nx * d, y0, z + nz * d, a, W, H); p(VA, w + .34, y - .17, h + .34, .04); p(TE, w, y, h, .07); p(VA, .06, y, h, .09); p(VA, w, y + h * .66, .06, .09); p(VA, w + .55, y + h + .28, .14, .1); if (kaar) p(VA, .3, y + h + .12, .24, .11); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const OSAD = [[-19.8, 18.6, -5.2, 11.6], [-19.9, -10.4, -13.4, -5.1], [18.4, 27.9, -13.3, -5.1], [-3.6, 11.9, -6.7, -5.1], [0, 8.2, -11, -6.7], [18.7, 27.9, -5.2, 15.1], [-19.7, -10.3, 11.6, 15.2], [-.8, 9, 11.6, 15.1], [-28.9, -19.8, -7.7, .3]];
  const viil = (P, x0, x1, z0, z1, y, h, o = .5) => {
    x0 -= o; x1 += o; z0 -= o; z1 += o; const w = x1 - x0, d = z1 - z0, k = Math.min(w, d) / 2, a = w >= d ? [x0 + k, (z0 + z1) / 2] : [(x0 + x1) / 2, z0 + k], b = w >= d ? [x1 - k, (z0 + z1) / 2] : [(x0 + x1) / 2, z1 - k], A = [a[0], y + h, a[1]], B = [b[0], y + h, b[1]], p = [x0, y, z1], q = [x1, y, z1], r = [x1, y, z0], s = [x0, y, z0];
    const u = (L, H = 2) => [[0, 0], [L / 2, 0], [L / 2 - H / 2, H], [H / 2, H]];
    if (w >= d) { P.nel(MT, p, q, B, A, u(w)); P.nel(MT, r, s, A, B, u(w)); P.kolm(MT, q, r, B); P.kolm(MT, s, p, A); } else { P.nel(MT, q, r, A, B, u(d)); P.nel(MT, s, p, B, A, u(d)); P.kolm(MT, p, q, B); P.kolm(MT, r, s, A); }
  };
  const maja = (P, lahe) => {
    for (const [x0, x1, z0, z1] of OSAD) { P.kast(HA, x0 - .1, -12, z0 - .1, x1 + .1, 1.8, z1 + .1); P.kast(SE, x0, 1.8, z0, x1, 6.8, z1); P.kast(VA, x0 - .15, 1.7, z0 - .15, x1 + .15, 1.95, z1 + .15); P.kast(VA, x0 - .3, 6.8, z0 - .3, x1 + .3, 7.15, z1 + .3); }
    viil(P, -19.8, 27.9, -5.2, 11.6, 7.1, 4.6); for (const i of [1, 2, 5, 6, 7, 8]) { const [x0, x1, z0, z1] = OSAD[i]; viil(P, x0, x1, i == 1 || i == 2 ? z0 : i == 8 ? z0 : z0 - 3, i == 1 || i == 2 ? z1 + 3 : z1, 7.12, i == 8 ? 3 : 3.6); } viil(P, -3.6, 11.9, -11, -5.1, 7.1, 3);
    for (const x of [-15, -5, 13, 23]) { P.kast(SE, x - .5, 9.5, 2.4, x + .5, 12.6, 3.6); P.kast(HA, x - .65, 12.6, 2.25, x + .65, 12.85, 3.75); }
    const fr = (z, x0, x1) => { P.kolm(SE, [x0, 7.15, z], [x1, 7.15, z], [(x0 + x1) / 2, 10.4, z]); const m = (x0 + x1) / 2, q = (s) => { const a = [m + s * ((x1 - x0) / 2 + .4), 7.15, z + .05], b = [m, 10.45, z + .05], c = [m, 10.85, z + .05], d = [m + s * ((x1 - x0) / 2 + .4), 7.45, z + .05]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }; q(-1); q(1); P.kast(VA, x0 - .3, 6.95, z - .1, x1 + .3, 7.3, z + .08); };
    fr(17.3, -.9, 9.1);
    P.nel(MT, [9.6, 7.3, 17.5], [9.6, 7.3, 13], [4.1, 10.95, 13], [4.1, 10.95, 17.5]); P.nel(MT, [-1.4, 7.3, 13], [-1.4, 7.3, 17.5], [4.1, 10.95, 17.5], [4.1, 10.95, 13]);
    P.kast(VA, -.9, 6.5, 15.1, 9.1, 6.95, 17.3); P.kast(HA, -.9, -3, 15.1, 9.1, 1.8, 17.3);
    for (const x of [-.4, .5, 2.2, 6, 7.7, 8.6]) { P.kast(VA, x - .32, 1.8, 16.45, x + .32, 2.1, 17.1); P.toru(VA, x, 2.1, 16.8, .25, .2, 4.2, 10); P.kast(VA, x - .34, 6.3, 16.45, x + .34, 6.5, 17.1); }
    if (!lahe) return;
    aken(P, 4.1, 7.75, 17.3, 0, .9, .9);
    const rida = (x0, x1, z, a, n) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n; aken(P, x, 3, z, a, 1.3, 2.7, true); aken(P, x, .45, z, a, 1.1, .8); } };
    rida(-19.7, -10.3, 15.2, 0, 3); rida(18.7, 27.9, 15.1, 0, 3); rida(-10.3, -.8, 11.6, 0, 3); rida(9, 18.7, 11.6, 0, 3);
    for (const x of [.6, 7.6]) aken(P, x, 3, 15.1, 0, 1.3, 2.7, true);
    rida(-19.9, -10.6, -13.4, PI, 3); rida(18.4, 27.8, -13.3, PI, 3); rida(-10.4, -3.6, -5.2, PI, 2); rida(11.9, 18.4, -5.2, PI, 2); rida(.1, 8.2, -11, PI, 3);
    for (const z of [-2, 3, 8]) { aken(P, -19.8, 3, z + 3, -H2, 1.2, 2.6, true); aken(P, 27.9, 3, z + 3, H2, 1.3, 2.7, true); aken(P, 27.9, .45, z + 3, H2, 1.1, .8); }
    for (const z of [-6, -1.5]) aken(P, -28.9, 3, z, -H2, 1.2, 2.6);
    for (const x of [-27, -22]) { aken(P, x, 3, .3, 0, 1.2, 2.6); aken(P, x, 3, -7.7, PI, 1.2, 2.6); }
    for (const x of [-19.8, -10.3, -.8, 9, 18.7, 27.8]) for (const s of [-.3, .3]) if (x + s > -19.9 && x + s < 27.9) P.kast(VA, x + s - .2, 1.9, x < -.9 || x > 9.1 ? 15.05 : 15, x + s + .2, 6.8, x < -.9 || x > 9.1 ? 15.3 : 15.2);
    plaat(P, VA, 4.1, 1.8, 15.14, 0, 2.3, 3.9); plaat(P, 0x6a3a20, 4.1, 1.8, 15.18, 0, 1.9, 3.5); plaat(P, TU, 4.1, 1.8, 15.2, 0, .06, 3.5); for (const x of [3.6, 4.6]) for (const y of [2.2, 3.4]) plaat(P, 0x7c4a2a, x, y, 15.2, 0, .6, .9);
    silt(P, 0, 4.1, 5.65, 15.2, 0, 4.4);
  };
  const skulptuur = (P, x, y, z, a, kaal) => { P.kast(HA, x - .35, y, z - .35, x + .35, y + .9, z + .35); P.toru(MA_, x, y + .9, z, .32, .2, 1.1, 8); P.toru(MA_, x, y + 2, z, .2, .12, .25, 8); P.toru(MA_, x, y + 2.25, z, .1, .17, .18, 8); P.toru(MA_, x, y + 2.43, z, .17, .05, .15, 8); const c = Math.cos(a), s = Math.sin(a); if (kaal) { P.kast(KU, x + c * .42 - .02, y + 1.5, z - s * .42 - .02, x + c * .42 + .02, y + 2.4, z - s * .42 + .02); P.kast(KU, x + c * .42 - .25, y + 2.38, z - s * .42 - .02, x + c * .42 + .25, y + 2.42, z - s * .42 + .02); for (const i of [-.25, .25]) P.toru(KU, x + c * .42 + i, y + 1.95, z - s * .42, .12, .04, .08, 8); } else { P.ketas(0x9ab8d0, x + c * .4, y + 1.85, z - s * .4, a, .18, .06); P.kast(KU, x + c * .4 - .03, y + 1.4, z - s * .4 - .03, x + c * .4 + .03, y + 1.7, z - s * .4 + .03); } };

  Koht({
    id: 'oisu_mois', nimi: 'Õisu mõis', x: 48764.9, z: 136003.3, a: 1.275, r: 75, kaugus: 420, etak: [467237], takso: [48795.4, 136038.4, 1.07],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(P, true);
      const Y = 1.8, hz = maa(4.1, 23);
      P.kast(HA, -.9, -3, 17.3, 1.6, Y - .2, 17.35);
      for (let i = 0; i < 9; i++) { const y = Y - (Y - hz) * (i + 1) / 10, z = 17.3 + i * .55; P.kast(0xb4aea2, 1.3, y - 1.5, z, 6.9, y, z + .55); }
      K.pind(1.3, 15, 6.9, 17.4, Y); K.pind(1.3, 17.35, 6.9, 22.4, (x, z) => Y - (Y - hz) * Math.min(1, Math.max(0, (z - 16.9) / 5.5)));
      for (const x of [1.1, 7.1]) { P.kast(HA, x - .25, -3, 17.3, x + .25, Y + .5, 18.2); P.kast(HA, x - .25, -3, 18.2, x + .25, hz + 1, 22.2); P.toru(VA, x, Y + .5, 17.75, .25, .35, .35, 8); P.toru(VA, x, Y + .85, 17.75, .35, .1, .2, 8); K.takista(x - .25, -3, 17.3, x + .25, Y + 1.2, 18.2); K.takista(x - .25, -3, 18.2, x + .25, Y + .3, 22.2); }
      for (const [x0, x1, z0, z1] of OSAD) { if (x0 == -.8) continue; K.takista(x0, -12, z0, x1, 7, z1); }
      K.takista(-.8, -12, 11.6, 9, 7, 15); K.takista(-.9, -3, 15.1, 1.3, 6.5, 17.3); K.takista(6.9, -3, 15.1, 9.1, 6.5, 17.3);
      K.uks(4.1, 15.4, 0, { to: 'saal', label: 'Astu mõisahäärberisse', w: 2.2, y: Y });
      const aste = (z, korg) => { for (const [a, b] of [[-24, -14], [-14, -5], [-5, 1], [7, 14], [14, 23], [23, 32]]) { const h0 = maa(a, z), h1 = maa(b, z), t0 = h0 + korg, t1 = h1 + korg; P.nel(HA, [b, h1 - 1.5, z - .4], [a, h0 - 1.5, z - .4], [a, t0, z - .4], [b, t1, z - .4]); P.nel(HA, [a, h0 - 1.5, z + .4], [b, h1 - 1.5, z + .4], [b, t1, z + .4], [a, t0, z + .4]); P.nel(0xb8b2a4, [a, t0, z + .4], [b, t1, z + .4], [b, t1, z - .4], [a, t0, z - .4]); K.takista(a, Math.min(h0, h1) - 2, z - .45, b, Math.max(h0, h1) + korg, z + .45); } for (const x of [1, 7]) { const h = maa(x, z); P.kast(HA, x - .45, h - 1.5, z - .5, x + .45, h + korg + .35, z + .5); P.toru(VA, x, h + korg + .35, z, .22, .42, .45, 8); P.toru(0x3a6a2a, x, h + korg + .8, z, .4, 0, .5, 7); K.takista(x - .45, h - 2, z - .5, x + .45, h + korg + .8, z + .5); } };
      for (const z of [-22, -31, -40]) aste(z, .75);
      for (let z = -44; z < -14; z += 3) { const a = maa(4, z) + .06, b = maa(4, z + 3) + .06; P.nel(0xc0b498, [1.6, b, z + 3], [6.4, b, z + 3], [6.4, a, z], [1.6, a, z]); }
      { const x = 15, z = -18, h = maa(x, z); P.kast(TU, x - 1.2, h + .42, z - .25, x + 1.2, h + .5, z + .25); P.kast(TU, x - 1.2, h + .6, z + .25, x + 1.2, h + .95, z + .33); for (const u of [-1, .9]) P.kast(0x2c2c30, x + u, h - .2, z - .2, x + u + .1, h + .42, z + .2); K.takista(x - 1.2, h - .5, z - .3, x + 1.2, h + .45, z + .35); K.iste(x, z, PI, { h: .5, y: h }); }
      { const x = 12, z = 23, h = maa(x, z); for (const u of [-1.3, 1.3]) P.kast(TU, x + u - .06, h - .3, z - .06, x + u + .06, h + 1.5, z + .06); silt(P, 2, x, h + 1.3, z + .08, 0, 3); plaat(P, TU, x, h + 1.3, z - .02, PI, 3, .38); K.takista(x - 1.4, h - .5, z - .1, x + 1.4, h + 1.6, z + .1); }
      P.lopp();
      const aednik = K.inimene({ x: -6, z: 22, y: maa(-6, 22), a: .5, nimi: 'aednik Silvi', pose: 'seisab', jutt: ['kuus sammast, kaks ja kaks ja kaks', 'maja taga läheb mägi astmetena alla', 'muru on niidetud, ära tee lohke', 'järv paistab, kui võsa lubab', 'siin õpiti juustu tegema. päris koolis'], look: { top: 0x4a6a3a, hair: 0xc8a060, female: 1, age: 51 } });
      const tegu = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      tegu('jarv', 4, -44, 'Vaata järve', () => { const g = G(); g.say(g.P, K.pick(['ohhoo, vesi', 'seal ujuks', 'ilus. vait nüüd']), 2.6); g.varu?.elu?.lahe(10); if (!o.jarv) { o.jarv = 1; g.add(60, 'imetlesid Õisu järve'); } }, 2.4);
      tegu('veere', -10, -26, 'Veere nõlvast alla', () => { const g = G(), n = o.veere = (o.veere || 0) + 1; heli(K, 'sammud'); g.say(g.P, 'UIIIII', 2); g.hiljem?.(2.1, () => g.say(g.P, K.pick(['muru suus', 'maailm käib ringi', 'härrad nii ei teinud']), 2.4)); if (n == 1) g.add(70, 'veeresid terrassil'); });
      tegu('sammas', 10.5, 19, 'Kallista sammast', () => { const g = G(); g.say(g.P, K.pick(['külm sõber', 'tema ei lähe ära', 'kuus tükki, valin ühe']), 2.4); g.hiljem?.(2.5, () => g.say(aednik, 'sammas on abielus. majaga', 2.4)); });
    },
    kauge(K) { const P = Pliiats(K); for (const i of [0, 1, 2, 5, 6, 8]) { const [x0, x1, z0, z1] = OSAD[i]; P.kast(SE, x0, -6, z0, x1, 7, z1); } const M = (a, b, c, d) => P.nel(KT, a, b, c, d); M([-20, 7, 12], [28, 7, 12], [20, 11.7, 3], [-12, 11.7, 3]); M([28, 7, -5.6], [-20, 7, -5.6], [-12, 11.7, 3], [20, 11.7, 3]); P.kolm(KT, [28, 7, 12], [28, 7, -5.6], [20, 11.7, 3]); P.kolm(KT, [-20, 7, -5.6], [-20, 7, 12], [-12, 11.7, 3]); P.lopp(); },
    sees: {
      saal: { h: 5, valgus: { taevas: 0xfff4e0, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SN = K.mat(0xc8d4c0, { emissive: 0x222620 });
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 5) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        const sein = (x0, z0, x1, z1) => { P.sein(VA, x0, z0, x1, z1, 0, 1); P.sein(SN, x0, z0, x1, z1, 1, 5); };
        K.pind(-5, 1, 14, 14.4, 0); for (let i = 0; i < 19; i++) P.nel(i % 2 ? 0x8a5c34 : 0x7c5230, [-5 + i, 0, 14.4], [-4 + i, 0, 14.4], [-4 + i, 0, 1], [-5 + i, 0, 1]);
        sein(14, 14.4, -5, 14.4); sein(-5, 1, 14, 1); sein(-5, 14.4, -5, 1); sein(14, 1, 14, 14.4);
        P.nel(VA, [-5, 5, 1], [14, 5, 1], [14, 5, 14.4], [-5, 5, 14.4]);
        tk(-5.4, .6, -5, 14.8); tk(14, .6, 14.4, 14.8); tk(-5, .6, 14, 1); tk(-5, 14.4, 14, 14.8);
        plaat(P, VA, 4.1, 0, 14.38, PI, 2.3, 3.6); plaat(P, 0x6a3a20, 4.1, 0, 14.36, PI, 1.9, 3.3); K.uks(4.1, 14.2, PI, { to: null, label: 'Mine välja', w: 1.9 });
        plaat(P, VA, 13.98, 0, 5, -H2, 2, 3.2); plaat(P, 0x8a5a30, 13.96, 0, 5, -H2, 1.6, 3); silt(P, 1, 13.94, 3.3, 5, -H2, 2.8); K.uks(13.8, 5, -H2, { to: 'juust', label: 'Mine juustukotta', w: 1.6 });
        for (const x of [-2.5, .5, 7.7, 10.7]) { plaat(P, VA, x, .9, 14.37, PI, 1.6, 3); plaat(P, 0xa8c8e0, x, 1, 14.35, PI, 1.35, 2.8); plaat(P, VA, x, 1, 14.33, PI, .07, 2.8); }
        plaat(P, MA, 4.1, 1.7, 1.02, 0, 3, 2.25, uv(320, 0, 192, 144));
        P.nel(0x7a2430, [1.6, .01, 12.5], [6.6, .01, 12.5], [6.6, .01, 4], [1.6, .01, 4]);
        skulptuur(P, -.2, 0, 2.2, 0, true); skulptuur(P, 8.4, 0, 2.2, PI, false); tk(-.6, 1.8, .2, 2.6); tk(8, 1.8, 8.8, 2.6);
        P.kast(0x141214, -4, .75, 5, -2, 1.05, 6.4); P.kast(0xf4f0e6, -2, .78, 5.2, -1.85, .84, 6.2); for (const [x, z] of [[-3.9, 5.1], [-3.9, 6.3], [-2.1, 5.7]]) P.kast(0x141214, x - .06, 0, z - .06, x + .06, .75, z + .06); P.kast(TU, -1.4, .4, 5.4, -.9, .5, 6); tk(-4.1, 4.9, -1.8, 6.5, 0, 1.2);
        P.toru(0x8a6a2a, 4.1, 4.1, 8, .03, .03, .9, 4); P.toru(KU, 4.1, 3.6, 8, .1, .35, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, 4.1 + Math.sin(a) * .8, 3.85, 8 + Math.cos(a) * .8, .05, .1, .1, 5); P.toru(0xfff2c8, 4.1 + Math.sin(a) * .8, 3.95, 8 + Math.cos(a) * .8, .04, .02, .28, 5); }
        K.asi('diivan', -3.9, 11.6, H2, { col: 0x3a5a6a }); K.asi('diivan', 12.9, 10.6, -H2, { col: 0x6a2a34 }); K.asi('lill', -4.3, 1.7); K.asi('lill', 13.3, 1.7);
        P.lopp(); K.valgus(4.1, 3.6, 8, 0xffe6bc, 13, 20); K.valgus(4.1, 3, 2.5, 0xfff0d4, 6, 9);
        const proua = K.inimene({ x: 10, z: 4, a: -.7, nimi: 'giid Eha', pose: 'seisab', jutt: ['vasakul õiglus, paremal tarkus. marmorist', 'kujud seisid enne õues. nüüd on soojas', 'maja on üle kahesaja viiekümne aasta vana', 'saapad puhtad v', 'juustukoda on sealpool. järgi nina'], look: { top: 0x4a2a4a, hair: 0x8a8a8a, female: 1, glasses: 1, age: 58 } });
        tegu('oiglus', -.2, 3.4, 'Küsi õigluselt', () => { const g = G(), n = o.oig = (o.oig || 0) + 1; g.say(g.P, 'kes viimase õlle jõi', 2.2); g.hiljem?.(2.3, () => g.say(proua, ['kaalud näitavad sind', 'kuju vaikib. targem temast', 'küsi tarkuse käest'][(n - 1) % 3], 2.4)); if (n == 1) g.add(40, 'pöördusid õigluse poole'); });
        tegu('tarkus', 8.4, 3.4, 'Vaata tarkuse peeglisse', () => { const g = G(); g.say(g.P, K.pick(['tarkust ei paista', 'ilus mees. tark v', 'peegel on kivist']), 2.4); if (!o.peegel) { o.peegel = 1; g.add(40, 'otsisid peeglist tarkust'); } });
        tegu('klaver', -1.2, 5.7, 'Mängi klaverit', () => { const g = G(), n = o.klaver = (o.klaver || 0) + 1; heli(K, 'orel'); g.say(g.P, K.pick(['PLINN PLONN', 'kahe sõrme valss', 'see klahv ei tööta']), 2.2); if (n > 2) g.hiljem?.(2.3, () => g.say(proua, 'aitab küll', 2)); if (n == 1) g.add(50, 'mängisid mõisas klaverit'); });
        tegu('maal', 4.1, 2.4, 'Uuri maali', () => { const g = G(); g.say(g.P, K.pick(['see maja, ainult väiksem', 'järv on alles', 'mind pole peal']), 2.4); });
      } },
      juust: { h: 3.6, valgus: { taevas: 0xfff4e0, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SN = K.mat(0xf0ece0, { emissive: 0x26241e });
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        const sein = (x0, z0, x1, z1) => { P.sein(0x6a8aa0, x0, z0, x1, z1, 0, 1.4); P.sein(SN, x0, z0, x1, z1, 1.4, 3.6); };
        K.pind(14, 1, 24, 10, 0); for (let i = 0; i < 10; i++) for (let j = 0; j < 9; j++) P.nel((i + j) % 2 ? 0xb0663e : 0x9a5434, [14 + i, 0, 2 + j], [15 + i, 0, 2 + j], [15 + i, 0, 1 + j], [14 + i, 0, 1 + j]);
        sein(24, 10, 14, 10); sein(14, 1, 24, 1); sein(14, 10, 14, 1); sein(24, 1, 24, 10);
        P.nel(VA, [14, 3.6, 1], [24, 3.6, 1], [24, 3.6, 10], [14, 3.6, 10]);
        tk(13.6, .6, 14, 10.4); tk(24, .6, 24.4, 10.4); tk(14, .6, 24, 1); tk(14, 10, 24, 10.4);
        plaat(P, 0x8a5a30, 14.02, 0, 5, H2, 1.6, 3); K.uks(14.2, 5, H2, { to: 'saal', label: 'Mine saali', w: 1.6 });
        for (const x of [17, 21]) { plaat(P, VA, x, 1.6, 9.98, PI, 1.4, 1.6); plaat(P, 0xa8c8e0, x, 1.7, 9.96, PI, 1.2, 1.4); }
        plaat(P, MA, 19, 1.7, 1.02, 0, 3.2, .92, uv(0, 164, 320, 92)); silt(P, 3, 19, 2.8, 1.03, 0, 3.2);
        P.toru(0xc0783a, 16, 0, 2.6, .55, .75, .9, 12); P.toru(0xf4efd8, 16, .86, 2.6, .68, .68, .02, 12); P.toru(0x8a5424, 16, .9, 2.6, .78, .78, .08, 12); K.ring(16, 2.6, .8, 0, 1.2);
        for (const y of [.5, 1.2, 1.9]) { P.kast(PR, 23.2, y, 1.2, 24, y + .08, 8.4); for (let z = 1.7; z < 8.2; z += .8) P.toru((z * 5 + y * 3 | 0) % 3 ? 0xe8b840 : 0xd89c30, 23.6, y + .08, z, .3, .3, .22, 12); } for (const z of [1.2, 4.8, 8.4]) P.kast(TU, 23.2, 0, z - .06, 23.3, 2.1, z + .06); tk(23.1, 1, 24, 8.5, 0, 2.2);
        P.kast(PR, 17.4, .8, 5.2, 20.6, .92, 6.6); for (const x of [17.5, 20.4]) for (const z of [5.3, 6.4]) P.kast(TU, x, 0, z, x + .1, .8, z + .1); tk(17.4, 5.2, 20.6, 6.6, 0, 1);
        P.toru(0xe8b840, 18, .92, 5.9, .32, .32, .24, 12); P.toru(0xf0c850, 18.8, .92, 5.7, .18, .18, .14, 10); for (let i = 0; i < 5; i++) P.kast(0xf4d460, 19.3 + i * .22, .92, 5.6 + (i % 2) * .4, 19.42 + i * .22, 1.02, 5.72 + (i % 2) * .4);
        for (const [x, z] of [[15, 8.4], [15.8, 9.1], [14.9, 9.3]]) { P.toru(0xb8c0c4, x, 0, z, .3, .3, .6, 10); P.toru(0xb8c0c4, x, .6, z, .3, .14, .16, 10); P.toru(0x8a9498, x, .76, z, .16, .16, .1, 10); K.ring(x, z, .32, 0, 1); }
        P.lopp(); K.valgus(19, 3, 5.5, 0xfff0d4, 10, 14);
        const meister = K.inimene({ x: 21.6, z: 7.6, a: -2.3, nimi: 'juustumeister Ülo', pose: 'seisab', jutt: ['juust ei kiirusta. sina ka ära', 'augud tulevad ise, ma ei puuri', 'see ketas on vanem kui su auto pidurid', 'pese käed. ei, päriselt pese', 'vadak on tervislik. maitse on teine asi'], look: { top: 0xe8e8e4, hair: 0x7a7a74, age: 55 } });
        tegu('maitse', 19, 4.4, 'Maitse juustu', () => { const g = G(), n = o.maitse = (o.maitse || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['mmm', 'veel üks tükk', 'see haiseb nagu Boge sokk'][(n - 1) % 3], 2.4); g.hiljem?.(2.5, () => g.say(meister, ['aitäh. kaks aastat laagerdus', 'kolmandat tasuta ei saa', 'siis on küps'][(n - 1) % 3], 2.4)); if (n == 1) g.add(60, 'maitsesid mõisajuustu'); });
        tegu('sega', 16, 4, 'Sega katelt', () => { const g = G(); heli(K, 'sammud'); g.say(g.P, K.pick(['lurts. lurts', 'kalgendab juba', 'käekell kukkus sisse']), 2.4); g.hiljem?.(2.5, () => g.say(meister, K.pick(['õiget pidi sega', 'sul on juustumehe käed', 'kui midagi kukkus, siis maksad']), 2.4)); if (!o.sega) { o.sega = 1; g.add(70, 'segasid juustukatelt'); } });
        tegu('veereta', 22.4, 4.5, 'Keera juustukera', () => { const g = G(); g.say(g.P, K.pick(['uhh, raske', 'teine külg ka', 'ta naeratab mulle']), 2.2); if (!o.keera) { o.keera = 1; g.add(40, 'keerasid juustu'); } });
        tegu('piim', 16.2, 7.8, 'Rüüpa piima', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['soe veel', 'vuntsid valged', 'lehm tervitab']), 2.2); });
      } }
    }, tapp: []
  });
}
