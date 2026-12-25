// Heimtali mõisa ringtall: the many-sided ring of fieldstone and brick under red tiles with two tall arched gateways, the craft museum behind the north gate and the round riding hall with its stalls. Frame: the middle of the ring, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PU = 0xa5482f, KT = 0x9a3f2e, VA = 0xece6d8, TU = 0x4a2f1c, PR = 0x6a4428, KU = 0xc9a03a, HA = 0x8d877c, TE = 0x2e3640, LA = 0xa88458;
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
  const R = [[-5, 20.3], [-13.2, 14.3], [-16, 15.5], [-17, 13.5], [-21.2, 15.3], [-23.7, 9.3], [-21.7, -4.7], [-13.5, -12.5], [-5.5, -17.7], [1.8, -19.5], [15, -16.2], [21.5, -11.7], [22.8, -9.2], [18.5, -6.7], [19.3, -4.2], [17.5, -3.5], [18, 6.5]];
  let MK, MT, MA;
  const pildid = K => {
    if (MK) return; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const korda = (w, h, f) => { const m = K.tex(w, h, f); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    MK = korda(256, 256, g => { g.fillStyle = '#b0a795'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) { let x = r() * 30; const x0 = x; while (x < x0 + 256) { let w = 24 + r() * 28; if (x0 + 256 - x - w < 22) w = x0 + 256 - x; const c = ['#8e857a', '#a89a8a', '#77726a', '#a07e6a', '#b8ac96', '#6c6862'][r() * 6 | 0]; for (const k of [0, -256]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + k + w / 2, y + 16, w / 2 - 2, 13.5, (r() - .5) * .25, 0, 7); g.fill(); } x += w; } } });
    MT = korda(128, 128, g => { g.fillStyle = '#9a4430'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(255,190,150,.18)'; g.fillRect(i * 16 + 3, 0, 5, 128); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(i * 16 + 11, 0, 4, 128); } for (let j = 0; j < 8; j++) { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, j * 16 + 14, 128, 2); for (let i = 0; i < 8; i++) if (r() < .25) { g.fillStyle = r() < .5 ? 'rgba(60,20,10,.3)' : 'rgba(255,170,120,.25)'; g.fillRect(i * 16, j * 16, 14, 14); } } });
    MA = K.tex(512, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      ['HEIMTALI RINGTALL', 'KÄSITÖÖMUUSEUM', 'TALL JA MANEEŽ', 'MITTE SÖÖTA NÄPPU'].forEach((q, i) => { F('#efe4c4', 0, i * 40, 320, 40); F('#4a2a18', 0, i * 40, 320, 3); F('#4a2a18', 0, i * 40 + 37, 320, 3); t(q, 160, i * 40 + 21, 300, 27, '#3a2010'); });
      F('#e8e0cc', 0, 160, 256, 96); for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) { const x = i * 16 + 8, y = 172 + j * 24, c = ['#a02028', '#1c1c24', '#a02028', '#2a5a3a'][j]; g.fillStyle = c; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 7, y); g.lineTo(x, y + 10); g.lineTo(x - 7, y); g.fill(); F(j % 2 ? '#e8e0cc' : '#d8a030', x - 2, y - 2, 4, 4); }
      F('#15151a', 320, 0, 96, 160); F('#a02028', 320, 120, 96, 8); F('#a02028', 364, 0, 8, 120); for (let y = 10; y < 116; y += 14) { F('#d8a030', 362, y, 3, 3); F('#d8a030', 371, y, 3, 3); }
      F('#e4dcc4', 416, 0, 96, 160); for (let y = 0; y < 160; y += 16) { F('#a02028', 416, y, 96, 5); F('#1c1c24', 416, y + 8, 96, 2); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .18;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - y / 256], [x / 512, 1 - y / 256]];
  const plaat = (P, m, x, y, z, a, w, h, u) => { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; P.nel(m, [x - c, y, z - s], [x + c, y, z + s], [x + c, y + h, z + s], [x - c, y + h, z - s], u); };
  const silt = (P, i, x, y, z, a, w) => plaat(P, MA, x, y, z, a, w, w / 8, uv(0, i * 40, 320, 40));
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const hobune = (K, x, y, z, a, col, lahti) => {
    const g = new T.Group(), pea = new T.Group(), m = K.mat(col), t = K.mat(0x241810), b = (p, mm, w, h, d, X, Y, Z) => K.mesh(new T.BoxGeometry(w, h, d), mm, X, Y, Z, p);
    b(g, m, .62, .7, 1.5, 0, 1.15, 0); for (const i of [-.2, .2]) for (const j of [-.55, .55]) { b(g, m, .16, .8, .18, i, .45, j); b(g, t, .18, .1, .2, i, .05, j); }
    b(g, t, .14, .7, .16, 0, 1.05, -.86); pea.position.set(0, 1.35, .65); const k = b(pea, m, .28, .85, .4, 0, .25, .15); k.rotation.x = .6; b(pea, m, .28, .3, .62, 0, .62, .55); b(pea, t, .08, .7, .18, 0, .45, -.04).rotation.x = .6; for (const i of [-.09, .09]) b(pea, m, .07, .18, .06, i, .85, .32);
    g.add(pea); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); if (lahti) { K.lahti(g); } return { g, pea };
  };
  const keskele = (p, k) => [p[0] * k, p[1] * k];

  Koht({
    id: 'heimtali_mois', nimi: 'Heimtali ringtall', x: 45967, z: 122431, a: 0, r: 34, kaugus: 450, etak: [6133519], takso: [46008.2, 122413.8, -2.63],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const E = 4.6, rist = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      R.forEach((A, i) => {
        const B = R[(i + 1) % R.length], L = Math.hypot(A[0] - B[0], A[1] - B[1]), dx = (A[0] - B[0]) / L, dz = (A[1] - B[1]) / L, nx = -dz, nz = dx, fa = Math.atan2(nx, nz), mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2;
        P.sein(MK, B[0], B[1], A[0], A[1], -2, E - .4);
        const riba = (m, y0, y1, d) => P.sein(m, B[0] + nx * d - dx * d, B[1] + nz * d - dz * d, A[0] + nx * d + dx * d, A[1] + nz * d + dz * d, y0, y1);
        riba(VA, E - .4, E, .14); riba(PU, E - .6, E - .4, .07);
        K.kastR(mx, mz, Math.atan2(-dz, dx), L / 2, .25, -2, E + .5, null);
        const I = keskele(A, .56), J = keskele(B, .56), Ao = [A[0] * 1.02, A[1] * 1.02], Bo = [B[0] * 1.02, B[1] * 1.02], u = L / 2;
        P.nel(MT, [Bo[0], E - .05, Bo[1]], [Ao[0], E - .05, Ao[1]], [I[0], 8.4, I[1]], [J[0], 8.4, J[1]], [[0, 0], [u, 0], [u * .78, 4], [u * .22, 4]]);
        P.sein(VA, J[0], J[1], I[0], I[1], 8.3, 9.4); P.kolm(MT, [J[0] * 1.06, 9.4, J[1] * 1.06], [I[0] * 1.06, 9.4, I[1] * 1.06], [0, 11.8, 0], [[0, 0], [u * .6, 0], [u * .3, 5]]);
        const [vx, vz] = rist(B, A, .5); if (L > 3) plaat(P, TE, I[0] / 2 + J[0] / 2 + vx * .004, 8.55, I[1] / 2 + J[1] / 2 + vz * .004, Math.atan2(I[0] + J[0], I[1] + J[1]), Math.min(2.4, L * .3), .6);
        const varav = i == 9 || i == R.length - 1, n = Math.floor(L / 3.4);
        for (let k = 0; k < n; k++) { const q = (k + .5) / n; if (varav && Math.abs(q - .5) * L < 2.8) continue; const [x, z] = rist(B, A, q); P.kaar(PU, x, 1.3, z, fa, 1.35, 1.95, .04); P.kaar(TE, x, 1.45, z, fa, .95, 1.6, .07); plaat(P, VA, x + nx * .09, 1.45, z + nz * .09, fa, .06, 1.4); plaat(P, VA, x + nx * .09, 2.3, z + nz * .09, fa, .9, .06); plaat(P, HA, x + nx * .1, 1.2, z + nz * .1, fa, 1.4, .14); }
        for (let y = -.2; y < E - .7; y += .5) plaat(P, PU, A[0] + nx * .05 - dx * .25, y, A[1] + nz * .05 - dz * .25, fa, y * 2 % 2 ? .3 : .46, .42);
        if (varav) {
          const x = mx + nx * .1, z = mz + nz * .1, h = maa(mx + nx, mz + nz);
          P.kaar(PU, x, h, z, fa, 4.1, 4.15, .05); P.kaar(VA, x, h, z, fa, 3.3, 3.75, .08); P.kaar(0x5a3420, x, h, z, fa, 3, 3.55, .11);
          plaat(P, TU, x + nx * .14, h, z + nz * .14, fa, .08, 2.8); for (const k of [-1.1, -.55, .55, 1.1]) plaat(P, TU, x + nx * .13 + dx * k, h + .1, z + nz * .13 + dz * k, fa, .04, 2.4);
          silt(P, i == 9 ? 0 : 2, x + nx * .25, h + 4.15, z + nz * .25, fa, 4.6); if (i == 9) silt(P, 1, x + nx * .25 + dx * 3.6, h + 2.2, z + nz * .25 + dz * 3.6, fa, 2.6);
          K.uks(mx + nx * .45, mz + nz * .45, fa, i == 9 ? { to: 'muuseum', label: 'Astu muuseumisse', w: 3, y: h } : { to: 'tall', label: 'Astu talli', w: 3, y: h });
        }
      });
      P.toru(VA, 0, 11.5, 0, 1.1, 1.1, 1.3, 8); P.toru(MT, 0, 12.8, 0, 1.5, 0, 1.5, 8); for (let i = 0; i < 4; i++) plaat(P, TE, Math.sin(i * H2) * 1.1, 11.8, Math.cos(i * H2) * 1.1, i * H2, .6, .8);
      P.toru(TU, 0, 14.2, 0, .05, .05, 1.2, 5); P.kast(TU, -.6, 15.2, -.03, .5, 15.55, .03); P.kast(TU, .3, 15.5, -.03, .55, 16, .03); for (const x of [-.55, -.3, .2, .4]) P.kast(TU, x, 14.95, -.02, x + .07, 15.25, .02);
      const hh = maa(8, -23);
      for (const x of [10.6, 13.4]) P.kast(TU, x - .08, hh - .3, -22.1, x + .08, hh + 1.1, -21.9); P.kast(PR, 10.5, hh + .95, -22.1, 13.5, hh + 1.1, -21.9); K.takista(10.5, hh - .5, -22.2, 13.5, hh + 1.2, -21.8);
      { const h = maa(14, -21); P.kast(PR, 13.6, h, -20.9, 15.4, h + .65, -20.1); P.kast(0x5a86a8, 13.7, h + .65, -20.8, 15.3, h + .67, -20.2); K.takista(13.6, h - .5, -20.9, 15.4, h + .7, -20.1); }
      { const h = maa(-9, -22); P.kast(TU, -10.2, h + .42, -22.3, -7.8, h + .5, -21.8); P.kast(TU, -10.2, h + .6, -22.38, -7.8, h + .95, -22.3); for (const x of [-10, -8.1]) P.kast(0x2c2c30, x, h, -22.25, x + .1, h + .42, -21.85); K.takista(-10.2, h - .3, -22.4, -7.8, h + .45, -21.8); K.iste(-9, -22, PI, { h: .5, y: h }); }
      { const h = maa(-14, -18); P.toru(0xc8a850, -14, h, -18.5, .8, .5, 1, 9); P.toru(0xc8a850, -15.4, h, -17.5, .65, .4, .8, 9); K.ring(-14.5, -18.1, 1.3, h - .5, h + 1.2); }
      P.lopp();
      const ru = hobune(K, 12, maa(12, -23.4), -23.4, 0, 0x8a4a24, true); K.takista(11.5, hh - .5, -24.3, 12.5, hh + 1.6, -22.5);
      const kutsar = K.inimene({ x: 8.2, z: -23.2, y: maa(8, -23), a: -2.6, nimi: 'kutsar Jaan', pose: 'seisab', jutt: ['ring on ümmargune, hobune ei jää nurka', 'väljas maakivi, sees käsitöö', 'see on Muki. ta ei hammusta. tihti', 'põhjavärav muuseumi, lõuna poolt talli', 'härra tahtis talli, mis näeks välja nagu tort'], look: { top: 0x3a2c1c, hair: 0x8a8a84, age: 61 } });
      let vaata = 0; K.tick((dt, t) => { vaata = Math.max(0, vaata - dt); ru.pea.rotation.x = vaata ? .9 + Math.sin(t * 8) * .1 : Math.max(0, Math.sin(t * .5)) * .7; });
      const tegu = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      tegu('porgand', 12, -21.2, 'Anna porgand', () => { const g = G(), n = o.porgand = (o.porgand || 0) + 1; vaata = 3; g.say(g.P, ['võta, Muki', 'ettevaatlikult', 'viimane porgand'][(n - 1) % 3], 2); g.hiljem?.(2.1, () => g.say(kutsar, ['nüüd oled tema inimene', 'ta otsib su taskuid', 'porgand läks, sõrmed alles'][(n - 1) % 3], 2.4)); if (n == 1) g.add(60, 'söötsid ringtalli hobust'); });
      tegu('jook', 14.5, -18.9, 'Loputa nägu', () => { const g = G(); g.say(g.P, K.pick(['BRR', 'see on hobuse joogivesi', 'ärkasin']), 2.2); g.varu?.elu?.lahe(4); });
      tegu('ring', 3, -23, 'Loe tahke', () => { const g = G(); g.say(g.P, K.pick(['viisteist... v kuusteist', 'kaotasin järje', 'ring nagu ring']), 2.6); g.hiljem?.(2.7, () => g.say(kutsar, 'igaüks saab ise numbri', 2.4)); if (!o.tahud) { o.tahud = 1; g.add(30, 'lugesid talli tahke'); } });
    },
    kauge(K) { const P = Pliiats(K), Q = [0, 2, 4, 6, 7, 9, 11, 14, 16].map(i => R[i]); Q.forEach((A, i) => { const B = Q[(i + 1) % Q.length]; P.sein(0x968c7c, B[0], B[1], A[0], A[1], -1, 4.6); P.nel(0x9a4430, [B[0], 4.6, B[1]], [A[0], 4.6, A[1]], [A[0] * .56, 8.4, A[1] * .56], [B[0] * .56, 8.4, B[1] * .56]); P.kolm(0x9a4430, [B[0] * .58, 8.4, B[1] * .58], [A[0] * .58, 8.4, A[1] * .58], [0, 11.8, 0]); }); P.lopp(); },
    sees: {
      muuseum: { h: 4.2, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xece6d6, { emissive: 0x282418 });
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        const sein = (x0, z0, x1, z1) => { P.sein(0x8a6a48, x0, z0, x1, z1, 0, 1.2); P.sein(SE, x0, z0, x1, z1, 1.2, 4.2); };
        K.pind(-10, -16, 10, -6.6, 0); for (let i = 0; i < 20; i++) P.nel(i % 2 ? 0x8a6238 : 0x7e5832, [-10 + i, 0, -6.6], [-9 + i, 0, -6.6], [-9 + i, 0, -16], [-10 + i, 0, -16]);
        sein(-10, -16, 10, -16); sein(10, -6.6, -10, -6.6); sein(-10, -6.6, -10, -16); sein(10, -16, 10, -6.6);
        P.nel(VA, [-10, 4.2, -16], [10, 4.2, -16], [10, 4.2, -6.6], [-10, 4.2, -6.6]); for (let x = -8; x < 9; x += 3.2) P.kast(TU, x - .12, 3.98, -16, x + .12, 4.2, -6.6);
        tk(-10.4, -16.4, -10, -6.2); tk(10, -16.4, 10.4, -6.2); tk(-10, -16.4, 10, -16); tk(-10, -6.6, 10, -6.2);
        P.kaar(PR, 0, 0, -15.98, 0, 2.6, 3.4, .02); K.uks(0, -15.7, 0, { to: null, label: 'Mine välja', w: 2.4 });
        P.kaar(PU, 0, 0, -6.62, PI, 2.4, 3.2, .02); P.kaar(PR, 0, 0, -6.62, PI, 1.9, 2.9, .05); K.uks(0, -6.85, PI, { to: 'tall', label: 'Mine talli', w: 1.8 });
        for (const x of [-6.5, -3, 3, 6.5]) { P.kaar(PU, x, 1.6, -15.98, 0, 1.4, 2, .02); P.kaar(0x9ab8d0, x, 1.72, -15.98, 0, 1.05, 1.7, .05); }
        const M = (x, z, y, a, w, h, u) => plaat(P, MA, x, y, z, a, w, h, u);
        for (let z = -14.4; z < -8; z += 1.5) M(-9.97, z, 1.5 + (z * 10 & 1) * .1, H2, 1, 1.6, uv(416, 0, 96, 160));
        for (const x of [-7.5, -5.6]) { P.kast(TU, x - .5, 2.95, -6.75, x + .5, 3, -6.7); M(x, -6.66, 1.3, PI, 1.1, 1.7, uv(320, 0, 96, 160)); }
        for (const x of [4, 6.4]) M(x, -6.66, 1.8, PI, 2.2, .85, uv(0, 160, 256, 96));
        const teljed = (x, z) => { for (const i of [-.9, .9]) for (const j of [-.7, .7]) P.kast(PR, x + i - .08, 0, z + j - .08, x + i + .08, 1.9, z + j + .08); for (const y of [.75, 1.8]) for (const j of [-.7, .7]) P.kast(PR, x - .98, y, z + j - .06, x + .98, y + .12, z + j + .06); for (let i = -7; i <= 7; i++) P.kast(i % 3 ? 0xe4dcc4 : 0xa02028, x + i * .1 - .012, .9, z - .65, x + i * .1 + .012, .92, z + .65); plaat(P, MA, x, .93, z + .68, 0, 1.5, .25, uv(0, 160, 256, 40)); P.kast(PR, x - .7, .45, z + 1.05, x + .7, .55, z + 1.35); tk(x - 1, z - .8, x + 1, z + .8, 0, 2); };
        teljed(-6.6, -11.4);
        { const x = -2.8, z = -8.2; for (const [r, d] of [[.48, 0], [.38, .02]]) P.ketas(d ? 0xece6d6 : PR, x, .85, z + d, 0, r, .02, 12); for (let i = 0; i < 6; i++) { const a = i / 6 * PI; plaat(P, PR, x - Math.cos(a) * 0, .83, z + .06, 0, .85, .04); } P.ketas(PR, x, .85, z + .08, 0, .09); P.kast(PR, x - .5, .2, z - .15, x + .9, .32, z + .15); P.kast(PR, x + .65, .3, z - .05, x + .75, 1.1, z + .05); P.toru(0xe8e0cc, x + .7, 1.1, z, .14, .08, .35, 7); tk(x - .55, z - .2, x + 1, z + .2, 0, 1.4); }
        const laud = (x0, z0, x1, z1) => { P.kast(PR, x0, .8, z0, x1, .9, z1); for (const x of [x0 + .08, x1 - .2]) for (const z of [z0 + .08, z1 - .2]) P.kast(TU, x, 0, z, x + .12, .8, z + .12); tk(x0, z0, x1, z1, 0, 1); };
        laud(3.2, -13.4, 6.8, -12); for (let i = 0; i < 8; i++) { const x = 3.5 + i * .42, c = [0xa02028, 0x1c1c24, 0xe4dcc4, 0x2a5a3a][i % 4]; P.kast(c, x, .9, -13 + (i % 2) * .4, x + .2, .94, -12.62 + (i % 2) * .4); P.kast(c, x + .2, .9, -12.75 + (i % 2) * .4, x + .3, .93, -12.65 + (i % 2) * .4); }
        laud(6.6, -9.6, 8.8, -8.4); for (const [x, c] of [[7, 0xb0602c], [7.6, 0x8a4a24], [8.3, 0xc0823c]]) { P.toru(c, x, .9, -9, .16, .24, .2, 9); P.toru(c, x, 1.1, -9, .24, .12, .18, 9); }
        for (const [x, z] of [[9.2, -15.2], [-9.2, -15.2]]) { P.kast(0x3a5a6a, x - .55, 0, z - .4, x + .55, .75, z + .4); plaat(P, MA, x, .2, z + .42, 0, .9, .35, uv(0, 160, 256, 48)); tk(x - .55, z - .4, x + .55, z + .4, 0, 1); }
        P.lopp(); K.valgus(-5, 3.4, -11, 0xffe6bc, 9, 13); K.valgus(5, 3.4, -11, 0xffe6bc, 9, 13);
        const memm = K.inimene({ x: -4.9, z: -10, a: -2.2, nimi: 'kuduja Helju', pose: 'seisab', jutt: ['mulgi kuub on must ja punase nööriga', 'kirjad on vanemad kui su auto', 'kindal on sada silmust ringi. nagu meie tall', 'sukka kootakse vaikides, muidu läheb sassi', 'ära puutu lõnga. sa oled kleepuv'], look: { top: 0x7a2430, hair: 0xd8d8d8, female: 1, glasses: 1, age: 72 } });
        tegu('kuub', -6.4, -8, 'Proovi mulgi kuube', () => { const g = G(); g.say(g.P, K.pick(['olen nüüd peremees', 'kuub on kitsas, mees on uhke', 'palav nagu saunas']), 2.4); g.hiljem?.(2.5, () => g.say(memm, K.pick(['nööbid lähevad teistpidi', 'peaaegu mulk', 'võta seljast, sa higistad']), 2.4)); if (!o.kuub) { o.kuub = 1; g.add(70, 'kandsid mulgi kuube'); } });
        tegu('koo', -6.6, -9.8, 'Koo üks rida', () => { const g = G(), n = o.koo = (o.koo || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['klõps. klõps', 'lõng läks sõlme', 'vaip kasvas sentimeetri'][(n - 1) % 3], 2.4); if (n > 1) g.hiljem?.(2.5, () => g.say(memm, 'harutame lahti', 2.2)); if (n == 1) g.add(60, 'kudusid telgedel'); });
        tegu('vokk', -2.6, -9.3, 'Lükka vokki', () => { const g = G(); g.say(g.P, K.pick(['VUUUR', 'ketran nagu kass', 'kus see pidur on']), 2.2); if (!o.vokk) { o.vokk = 1; g.add(40, 'keerutasid vokki'); } });
        tegu('kindad', 5, -11.2, 'Proovi kindaid', () => { const g = G(); g.say(g.P, K.pick(['mõlemad on vasakud', 'soe nagu vanaema juures', 'need ma ostaks']), 2.4); g.hiljem?.(2.5, () => g.say(memm, 'muuseum ei ole pood', 2.2)); });
        tegu('savi', 7.6, -10.6, 'Koputa potti', () => { const g = G(); g.say(g.P, K.pick(['kõmm. terve', 'sees pole õlut', 'see on vana pott']), 2.2); });
      } },
      tall: { h: 6, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xe4dcc8, { emissive: 0x24201a });
        const C = 4, N = 16, Ra = 11.2, pt = (i, r = Ra) => { const a = (i + .5) / N * PI * 2; return [Math.sin(a) * r, C + Math.cos(a) * r]; };
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-Ra, C - Ra, Ra, C + Ra, 0);
        for (let i = 0; i < N; i++) {
          const A = pt(i), B = pt(i + 1), mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2, a = Math.atan2(-mx, C - mz), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
          P.nel(i % 2 ? 0xb89868 : 0xb09060, [0, 0, C], [A[0], 0, A[1]], [B[0], 0, B[1]], [0, 0, C]);
          P.sein(0x8a6a48, B[0], B[1], A[0], A[1], 0, 1.4); P.sein(SE, B[0], B[1], A[0], A[1], 1.4, 4);
          P.nel(PR, [A[0], 4, A[1]], [B[0], 4, B[1]], [0, 6, C], [0, 6, C]); P.nel(PR, [B[0], 4, B[1]], [A[0], 4, A[1]], [0, 6, C], [0, 6, C]);
          K.kastR(mx, mz, Math.atan2(-(B[1] - A[1]), B[0] - A[0]), L / 2 + .2, .12, 0, 5, null);
          if (i % 2 == 0) { P.kaar(PU, mx, 1.8, mz, a, 1.2, 1.7, .04); P.kaar(0x9ab8d0, mx, 1.9, mz, a, .85, 1.45, .07); }
        }
        for (const i of [2, 3, 4, 5]) { const A = pt(i - .5, Ra), B = pt(i - .5, Ra - 2.6), a = Math.atan2(-(B[1] - A[1]), B[0] - A[0]), mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2; P.sein(PR, A[0], A[1], B[0], B[1], 0, 1.4); P.sein(PR, B[0], B[1], A[0], A[1], 0, 1.4); P.toru(TU, B[0], 0, B[1], .09, .09, 1.7, 6); K.kastR(mx, mz, a, 1.3, .1, 0, 1.5, null); }
        P.kaar(PU, 0, 0, C - Ra * .98 + .05, 0, 2.4, 3.2, .02); P.kaar(PR, 0, 0, C - Ra * .98 + .05, 0, 1.9, 2.9, .05); K.uks(0, -6.7, 0, { to: 'muuseum', label: 'Mine muuseumisse', w: 1.8 });
        P.kaar(PU, 0, 0, C + Ra * .98 - .05, PI, 3.4, 3.8, .02); P.kaar(PR, 0, 0, C + Ra * .98 - .05, PI, 2.9, 3.5, .05); K.uks(0, 14.7, PI, { to: null, label: 'Mine välja', w: 2.6 });
        silt(P, 3, -3.7, 2.7, C + 9.9, PI + .39, 2.4);
        P.toru(TU, 0, 0, C, .2, .16, 6, 8); K.ring(0, C, .3, 0, 5);
        for (const [x, z] of [[6.4, -.8], [7.4, .2], [6.8, -.3]]) P.kast(0xc8a850, x - .5, z > 0 ? 0 : x > 6.6 ? .5 : 0, z - .35, x + .5, (z > 0 ? 0 : x > 6.6 ? .5 : 0) + .5, z + .35); K.takista(5.9, 0, -1.2, 7.9, 1, .55);
        for (let i = 0; i < 3; i++) { P.kast(TU, -7.3, 1 + i * .02, -1 + i * .7, -6.6, 1.25, -.6 + i * .7); P.kast(0x8a4a24, -7.2, 1.25, -.95 + i * .7, -6.7, 1.4, -.65 + i * .7); } P.kast(PR, -7.1, 0, -1.2, -6.8, 1, 1); K.takista(-7.4, 0, -1.2, -6.5, 1.5, 1.1);
        P.lopp(); K.valgus(0, 4.5, 4, 0xffe6bc, 14, 24); K.valgus(0, 3, 12, 0xfff0d4, 5, 9);
        const seisab = [[2, 0x6a3a1c], [3, 0x2a241e], [4, 0xc0a478]].map(([i, c]) => { const [x, z] = pt(i, Ra - 1.5); return hobune(K, x, 0, z, Math.atan2(x, z - C), c, true); });
        for (const i of [2, 3, 4]) { const [x, z] = pt(i, Ra - 1.5); K.ring(x, z, .8, 0, 2); }
        const jooksja = hobune(K, 0, 0, C + 4, 0, 0x9a5a2a, true); let kiire = 0, nurk = 0;
        K.tick((dt, t) => { kiire = Math.max(0, kiire - dt); nurk += dt * (kiire ? 1.5 : .35); const x = Math.sin(nurk) * 3.6, z = C + Math.cos(nurk) * 3.6; jooksja.g.position.set(x, Math.abs(Math.sin(t * (kiire ? 11 : 4))) * (kiire ? .18 : .04), z); jooksja.g.rotation.y = nurk + H2; seisab.forEach((h, i) => h.pea.rotation.x = Math.max(0, Math.sin(t * .6 + i * 2)) * .6); });
        const tallimees = K.inimene({ x: -4.6, z: 9.6, a: 2.2, nimi: 'tallimees Kalle', pose: 'seisab', jutt: ['ring tall, ring elu', 'sõnnik ei loe nädalapäevi', 'see jookseb ringi alates esmaspäevast', 'hobune on targem kui auto. tema käivitub', 'ära seisa selja taga'], look: { top: 0x4a5a3a, hair: 0x5a3a1a, age: 44 } });
        tegu('utsita', 0, 10.6, 'Utsita hobust', () => { const g = G(); kiire = 6; heli(K, 'sammud'); g.say(g.P, 'NÕÕ! NÕÕÕ!', 2); g.hiljem?.(2.1, () => g.say(tallimees, K.pick(['nüüd ta ei peatu', 'see oli küll vale sõna', 'vaata, kuidas läheb']), 2.4)); if (!o.noo) { o.noo = 1; g.add(70, 'ajasid hobuse galopile'); } });
        tegu('harja', 8.2, 6.4, 'Harja hobust', () => { const g = G(), n = o.harja = (o.harja || 0) + 1; g.say(g.P, K.pick(['seisa, ilus', 'läigib juba', 'harjan oma juukseid ka']), 2.2); if (n == 1) g.add(50, 'harjasid hobust'); });
        tegu('hein', 5.6, -.4, 'Viska heina pikali', () => { const g = G(); g.say(g.P, K.pick(['mmm, hein', 'kõrred on püksis', 'uinak oleks hea']), 2.4); g.varu?.elu?.lahe(8); });
        tegu('sadul', -5.8, -.1, 'Istu sadulasse', () => { const g = G(); g.say(g.P, K.pick(['sadul on, hobust pole', 'jõudsime kohale', 'hüaa, pukk']), 2.4); if (!o.sadul) { o.sadul = 1; g.add(40, 'ratsutasid pukiga'); } });
      } }
    }, tapp: []
  });
}
