// Kreenholmi kellatorn ja kellaga värav (1897, Kose tn 12): punasest tellisest kindluse moodi vee- ja kellatorn sakilise paagiosaga, madal tiib jõe ääres, kõrval väravakaar kellaga; sees vahiruum ja kellavärk. Raam: torni ja värava vahel, x itta, z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196630, OZ = 72;
  const KR = 0xd9ccae, TU = 0x5a2a1e, KT = 0x45484c, PL = 0x6a4a2c, RA = 0x2a2a2e, KU = 0xc9a03a;
  const OUT = [[667.8, 58.5], [675.3, 67.5], [644.8, 93], [638.5, 86], [605, 114], [597.8, 105.5], [636.8, 73], [637.3, 73.3], [647.3, 64.8], [651.5, 69.8], [656, 66], [657.3, 67.3]].map(([x, z]) => [196000 + x - OX, z - OZ]);
  const CX = 196651 - OX, CZ = 76.5 - OZ, CA = .695, H = 5.4, G0 = [196626.5 - OX, 81.5 - OZ], G1 = [196617.3 - OX, 70.5 - OZ];
  const Pliiats = K => {
    const B = new Map(), Q = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = Q(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, a, b, y0, y1) => { const w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    const poore = (x, z, a, u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)];
    const kast = (m, x, z, a, hw, hd, y0, y1) => { const p = [[-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]].map(([u, v]) => poore(x, z, a, u, v)); for (let i = 0; i < 4; i++) sein(m, p[i], p[(i + 1) % 4], y0, y1); nel(m, ...p.map(q => [q[0], y1, q[1]])); };
    const kaar = (m, u, x, y, z, a, w, h, d = .05, round) => {
      const c = Math.cos(a), s = Math.sin(a), l = []; if (round) for (let i = 0; i < 20; i++) { const q = i / 20 * PI * 2; l.push([Math.cos(q) * w / 2, h / 2 + Math.sin(q) * w / 2]); } else { l.push([-w / 2, 0], [w / 2, 0]); for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } }
      const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0] + (u[1] - u[0]) * (i / w + .5), u[2] + (u[3] - u[2]) * j / h] : [0, 0], o = [0, h * (round ? .5 : .45)];
      for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
    };
    return { kolm, nel, sein, kast, kaar, poore, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
  };
  const cell = (x, y, w, h) => [(x + 1) / 512, (x + w - 1) / 512, 1 - (y + h - 1) / 512, 1 - (y + 1) / 512];
  const C = { siffer: cell(0, 0, 256, 256), aken: cell(256, 0, 96, 256), uks: cell(352, 0, 128, 256), tabel: cell(0, 256, 256, 128) };
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#6e2e20'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 16; i++) { const v = r() * 26 - 13 | 0; g.fillStyle = `rgb(${150 + v * 1.5 | 0},${60 + v},${43 + v})`; g.fillRect(i * 16 + j % 2 * 8, j * 8 + 1, 14.6, 6.6); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.map.needsUpdate = true;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      F('#d9ccae', 0, 0, 256, 256); O('#2a2a2e', 128, 128, 122); O('#f4efdc', 128, 128, 108); g.fillStyle = '#1e1c1a'; g.font = 'bold 24px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => g.fillText(t, 128 + Math.sin(i * PI / 6) * 86, 128 - Math.cos(i * PI / 6) * 86));
      F('#27343e', 256, 0, 96, 256); for (let y = 30; y < 256; y += 38) F('#d9ccae', 256, y, 96, 4); F('#d9ccae', 302, 0, 4, 256);
      F('#4a2a1a', 352, 0, 128, 256); for (let x = 352; x < 480; x += 21) F('#32190c', x, 0, 2, 256); for (const y of [50, 190]) F('#222', 352, y, 128, 9); O('#c9a03a', 405, 136, 7);
      F('#e8dfc6', 0, 256, 256, 128); g.fillStyle = '#8c1f1c'; g.font = 'bold 22px Georgia,serif'; g.fillText('VÄRAVA REEGLID', 128, 276, 240); g.fillStyle = '#3a2c22'; g.font = '18px Georgia,serif'; ['hiline = trahv', 'viin jääb väravasse', 'puuvillas ei suitsetata', 'vaht ei maga, mõtleb'].forEach((t, i) => g.fillText(t, 128, 304 + i * 22, 240));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .12; MA.needsUpdate = true;
  };
  const yks = os => { const p = [], n = []; for (const g of os) { const q = g.index ? g.toNonIndexed() : g; p.push(...q.attributes.position.array); n.push(...q.attributes.normal.array); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); return G; };
  const uvq = c => [[c[0], c[2]], [c[1], c[2]], [c[1], c[3]], [c[0], c[3]]];
  const kell = (K, P, x, y, z, a, d, list) => {
    P.kaar(KR, null, x, y - d / 2 - .2, z, a, d + .4, d + .4, .05, 1); P.kaar(MA, C.siffer, x, y - d / 2, z, a, d, d, .09, 1);
    for (const [w, l, o] of [[d * .07, d * .27, .13], [d * .045, d * .4, .16]]) { const g = new T.Group(), q = new T.BoxGeometry(w, l, .03); q.translate(0, l / 2 - d * .05, 0); const h = K.mesh(q, K.mat(0x17161a), 0, 0, 0); g.add(h); g.position.set(x + Math.sin(a) * o, y, z + Math.cos(a) * o); g.rotation.y = a; K.g.add(g); K.lahti(g); list.push([h, o > .14]); }
  };
  const kaib = (K, list) => K.tick(() => { const h = K.G?.kell ?? 12; for (const [m, min] of list) m.rotation.z = -(min ? (h % 1) : (h % 12) / 12) * PI * 2; });
  const heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const torn = (P, y0, lahe) => {
    const M = lahe ? MK : 0x94422f, q = (u, v) => P.poore(CX, CZ, CA, u, v);
    P.kast(M, CX, CZ, CA, H, H, y0 - 3, y0 + 28); P.kast(KR, CX, CZ, CA, H + .25, H + .25, y0 + 27.6, y0 + 28.1); P.kast(TU, CX, CZ, CA, H + .45, H + .45, y0 + 28.1, y0 + 28.9); P.kast(M, CX, CZ, CA, H + .75, H + .75, y0 + 28.9, y0 + 35.6); P.kast(KR, CX, CZ, CA, H + 1, H + 1, y0 + 35.6, y0 + 36);
    for (let i = 0; i < 4; i++) { const t = CA + i * H2, w = (u, d) => P.poore(CX, CZ, t, u, d);
      for (const u of [-4.4, -1.5, 1.5, 4.4]) { const [x, z] = w(u, H + .45); P.kast(M, x, z, t, .7, .3, y0 + 36, y0 + 38); }
      if (!lahe) continue;
      for (const u of [-3.6, 0, 3.6]) { const [x, z] = w(u, H + .75); P.kaar(KR, null, x, y0 + 30, z, t, 2.4, 4.6, .03); P.kaar(MA, C.aken, x, y0 + 30.2, z, t, 1.8, 4.2, .08); }
      for (const u of [-4.6, -2.3, 0, 2.3, 4.6]) { const [x, z] = w(u, H + .55); P.kast(TU, x, z, t, .25, .2, y0 + 27.2, y0 + 28.1); }
      for (const u of [-H + .4, H - .4]) { const [x, z] = w(u, H); P.kast(M, x, z, t, .55, .25, y0, y0 + 27.6); }
      for (const [y, h] of [[3, 3.6], [9.5, 3.6], [16, 3.6]]) { const [x, z] = w(0, H); P.kaar(KR, null, x, y0 + y - .1, z, t, 2, h + .4, .04); P.kaar(MA, C.aken, x, y0 + y, z, t, 1.5, h, .09); }
    }
    const top = [CX, y0 + 43, CZ], c = [q(-H, H), q(H, H), q(H, -H), q(-H, -H)]; for (let i = 0; i < 4; i++) P.kolm(KT, [c[i][0], y0 + 36, c[i][1]], [c[(i + 1) % 4][0], y0 + 36, c[(i + 1) % 4][1]], top);
    P.kast(KU, CX, CZ, CA, .08, .08, y0 + 42.6, y0 + 45);
  };
  Koht({
    id: 'narva_varavahoone', nimi: 'Kreenholmi kellatorn', x: OX, z: OZ, a: 0, r: 40, kaugus: 700, etak: [633721], takso: [196623, 61, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K), W = K.G?.W || World, f0 = W.ground(OX, OZ), y = (x, z) => W.ground(x + OX, z + OZ) - f0, kellad = [], o = K.o;
      let ala = 0; OUT.forEach((p, i) => { const q = OUT[(i + 1) % OUT.length]; ala += p[0] * q[1] - q[0] * p[1]; }); const p = ala > 0 ? OUT.slice().reverse() : OUT, all = Math.min(...p.map(v => y(...v))) - 2, y0 = y(196642 - OX, 69 - OZ), yl = y0 + 8;
      p.forEach((a, i) => {
        const b = p[(i + 1) % p.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L, at = (k, d) => [a[0] + dx * k + nx * d, a[1] + dz * k + nz * d], ang = Math.atan2(-dz, dx), n = Math.atan2(nx, nz);
        P.sein(MK, a, b, all, yl); P.sein(KR, at(0, .15), at(1, .15), yl - .5, yl - .2); P.sein(TU, at(0, .2), at(1, .2), yl, yl + .5); P.sein(TU, b, a, yl, yl + .5);
        for (let k = 0, m = Math.floor(L / 3.2); k < m; k++) { const [x, z] = at((k + .5) / m, 0); if (Math.hypot(x - (196642 - OX), z - (69.2 - OZ)) < 2) continue; for (const h of [1.2, 4.6]) { P.kaar(KR, null, x, y0 + h - .1, z, n, 1.5, 2.6, .04); P.kaar(MA, C.aken, x, y0 + h, z, n, 1.1, 2.3, .09); } }
        K.kastR((a[0] + b[0]) / 2 - nx * .35, (a[1] + b[1]) / 2 - nz * .35, ang, L / 2, .35, all, yl, null);
      });
      const v2 = p.map(q => new T.Vector2(q[0], q[1])); for (const t of T.ShapeUtils.triangulateShape(v2, [])) { let [a, b, c] = t.map(i => p[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; P.kolm(KT, [a[0], yl, a[1]], [b[0], yl, b[1]], [c[0], yl, c[1]]); }
      torn(P, y0, 1); K.kastR(CX, CZ, CA, H, H, all, y0 + 30, null);
      for (let i = 0; i < 4; i++) { const t = CA + i * H2, [x, z] = P.poore(CX, CZ, t, 0, H); kell(K, P, x, y0 + 24.3, z, t, 3.8, kellad); }
      const da = -2.44, dx = 196642 - OX, dz = 69.15 - OZ; P.kaar(KR, null, dx, y0, dz, da, 2.6, 3.9, .06); P.kaar(MA, C.uks, dx, y0, dz, da, 2, 3.6, .12);
      K.uks(dx - .2, dz - .23, da, { to: 'vaht', label: 'Astu vahiruumi', w: 2, y: y0 });
      { const gx = G1[0] - G0[0], gz = G1[1] - G0[1], L = Math.hypot(gx, gz), ang = Math.atan2(-gz, gx), mx = (G0[0] + G1[0]) / 2, mz = (G0[1] + G1[1]) / 2, gy = y(mx, mz), at = (u, v = 0) => P.poore(mx, mz, ang, u, v), R = 2.6;
        const tulp = (u, hw, h) => { const [x, z] = at(u); P.kast(MK, x, z, ang, hw, .65, gy - 1.5, gy + h); P.kast(KR, x, z, ang, hw + .12, .77, gy + h, gy + h + .3); K.kastR(x, z, ang, hw, .65, gy - 2, gy + h, null); };
        for (const s of [-1, 1]) { tulp(s * 3.3, .7, 5.2); tulp(s * (L / 2 - .4), .5, 4); const [x, z] = at(s * (L / 4 + 1.8)); P.kast(MK, x, z, ang, (L / 2 - 4.8) / 2 + .1, .35, gy - 1.5, gy + 2.6); P.kast(KR, x, z, ang, (L / 2 - 4.8) / 2 + .1, .45, gy + 2.6, gy + 2.85); K.kastR(x, z, ang, (L / 2 - 4.8) / 2 + .1, .35, gy - 2, gy + 2.85, null);
          const [px, pz] = at(s * 3.3); P.kast(KT, px, pz, ang, .5, .5, gy + 5.5, gy + 6.2);
          for (let i = 0; i < 9; i++) { const [bx, bz] = at(s * 2.55, -.8 - i * .27); P.kast(RA, bx, bz, ang, .035, .035, gy + .15, gy + 3.2 + (i % 2) * .25); } for (const h of [.3, 2.9]) { const [bx, bz] = at(s * 2.55, -1.9); P.kast(RA, bx, bz, ang, .04, 1.15, gy + h, gy + h + .1); } }
        for (let i = 0; i < 12; i++) { const pt = (k, r) => { const t = PI - k / 12 * PI, [x, z] = at(Math.cos(t) * r, 0); return [x, gy + 3.6 + Math.sin(t) * r * .75, z]; }; for (const d of [.55, -.55]) { const off = v => { const [ox, oz] = P.poore(0, 0, ang, 0, d); return [v[0] + ox, v[1], v[2] + oz]; }, A = off(pt(i, R)), B = off(pt(i + 1, R)), C1 = off(pt(i + 1, R + 1)), D = off(pt(i, R + 1)); d > 0 ? P.nel(i % 2 ? MK : TU, A, D, C1, B) : P.nel(i % 2 ? MK : TU, A, B, C1, D); } P.nel(TU, ...[[pt(i, R + 1), -.55], [pt(i, R + 1), .55], [pt(i + 1, R + 1), .55], [pt(i + 1, R + 1), -.55]].map(([v, d]) => { const [ox, oz] = P.poore(0, 0, ang, 0, d); return [v[0] + ox, v[1], v[2] + oz]; })); }
        P.kast(MK, mx, mz, ang, 1.5, .55, gy + 6.2, gy + 9); P.kast(KR, mx, mz, ang, 1.7, .7, gy + 9, gy + 9.3); for (const u of [-1.1, 0, 1.1]) { const [x, z] = at(u); P.kast(MK, x, z, ang, .3, .5, gy + 9.3, gy + 10); }
        for (const [t, v] of [[ang, .56], [ang + PI, -.56]]) { const [x, z] = at(0, v); kell(K, P, x, gy + 7.6, z, t, 2.1, kellad); }
        const [sx, sz] = at(0, .72), [sx2, sz2] = at(0, -.72); for (const [x, z, t] of [[sx, sz, ang], [sx2, sz2, ang + PI]]) { const s = K.silt('KRIINHOLM', 2.6, .5, { bg: '#1e262c', fg: '#e8dcb4' }); s.position.set(x, gy + 5.75, z); s.rotation.y = t; }
        const [vx, vz] = at(4.6, 1.8), vaht = K.inimene({ x: vx, z: vz, y: y(vx, vz), a: ang, nimi: 'väravavaht Pjotr', pose: 'seisab', jutt: ['värav on lahti, mine aga', 'kell on õige, sina oled hiljaks jäänud', 'siit käis iga päev kümme tuhat inimest', 'taskud pahupidi, vana komme', 'torni kell näeb kõike'], look: { top: 0x33465a, hair: 0x9a9a9a, age: 64 } });
        const [bx, bz] = at(-4.4, 1.8); K.tegu({ id: 'hilja', x: bx, z: bz, y: y(bx, bz), r: 2, label: 'Vaata kella', fn: () => { const g = K.G, h = Math.floor(g.kell ?? 12); g.say(g.P, 'kell on ' + (h % 12 || 12) + ' läbi', 2); hiljem(K, 2, () => g.say(vaht, h >= 6 && h < 9 ? 'jõudsid täpselt, imelik' : 'vahetus algas kell kuus', 2.4)); if (!o.kell) { o.kell = 1; g.add(30, 'vaatasid vabrikukella'); } } }); }
      P.lopp(); kaib(K, kellad);
      let paev = -1; K.tick(() => { const d = W.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .12 + (1 - d) * .6; } });
    },
    kauge(K) { const P = Pliiats(K); torn(P, World.ground(196642, 69) - World.ground(OX, OZ), 0); P.lopp(); },
    sees: {
      vaht: { h: 4.2, valgus: { taevas: 0xffe8cc, maa: 0x6a4a3a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-4, 0, 4, 8, 0); tk(-4.5, -.5, 4.5, 0, 5); tk(-4.5, 8, 4.5, 8.5, 5); tk(-4.5, 0, -4, 8, 5); tk(4, 0, 4.5, 8, 5);
        for (let i = 0; i < 8; i++) P.nel(i % 2 ? 0x7a5a3a : 0x6e5034, [-4 + i, 0, 8], [-3 + i, 0, 8], [-3 + i, 0, 0], [-4 + i, 0, 0]);
        P.sein(MK, [-4, 0], [4, 0], 0, 4.2); P.sein(MK, [4, 8], [-4, 8], 0, 4.2); P.sein(MK, [-4, 8], [-4, 0], 0, 4.2); P.sein(MK, [4, 0], [4, 8], 0, 4.2);
        P.nel(0x4a3424, [-4, 4.2, 0], [4, 4.2, 0], [4, 4.2, 8], [-4, 4.2, 8]); for (const z of [2, 4, 6]) P.kast(PL, 0, z, 0, 4, .12, 3.9, 4.2);
        K.uks(0, .15, 0, { to: null, label: 'Mine välja', w: 2 }); P.kaar(MA, C.uks, 0, 0, .02, 0, 2, 3.4);
        for (const z of [2.6, 5.4]) { P.kaar(KR, null, -3.98, 1.1, z, H2, 1.4, 2.5, .02); P.kaar(MA, C.aken, -3.98, 1.25, z, H2, 1.05, 2.2, .05); }
        P.nel(MA, [3.97, 1.4, 1], [3.97, 1.4, 3], [3.97, 2.4, 3], [3.97, 2.4, 1], uvq(C.tabel));
        P.kast(PL, -2.4, 7.95, 0, .9, .04, 1.2, 2.4); for (let i = 0; i < 18; i++) P.kast(KU, -3.1 + (i % 6) * .28, 7.9, 0, .03, .02, 1.45 + (i / 6 | 0) * .3, 1.62 + (i / 6 | 0) * .3);
        P.kast(TU, 3.75, 4.6, 0, .22, .45, .9, 2.4); P.kaar(MA, C.siffer, 3.52, 1.8, 4.6, -H2, .5, .5, .02, 1); P.kast(KU, 3.48, 4.6, 0, .04, .2, 1.4, 1.5); tk(3.5, 4.1, 4, 5.1, 2.5);
        P.kast(PL, .2, 6.6, 0, 1, .5, .72, .8); for (const x of [-.7, 1.1]) P.kast(RA, x, 6.6, 0, .05, .4, 0, .72); tk(-.8, 6.1, 1.2, 7.1, .9);
        P.kast(0xd8d4c8, -.2, 6.6, .4, .18, .18, .8, 1.05); P.kast(0xb8c8d8, .5, 6.5, 0, .06, .06, .8, .92);
        P.kast(RA, 3.3, 7.3, 0, .5, .5, 0, 1.1); P.kast(RA, 3.3, 7.3, 0, .1, .1, 1.1, 4.2); P.kast(0xe06020, 2.79, 7.3, 0, .02, .22, .35, .65); tk(2.8, 6.8, 3.8, 7.8, 1.2);
        K.asi('taburet', -1.3, 6.6); K.iste(-1.3, 6.6, H2, { h: .45 });
        const memm = K.inimene({ x: 1.9, z: 6.6, a: -H2, nimi: 'valvur Galina', pose: 'istub', jutt: ['enne kaardist, siis tee', 'kolmkümmend aastat samal toolil', 'viin jääb väravasse, loe seina', 'üles minnes hoia käsipuust'], look: { top: 0x5a3a4a, hair: 0xc0b8a8, age: 69, female: 1, glasses: 1 } }); K.asi('taburet', 1.9, 6.6);
        tegu('kaart', 3, 4.6, 'Löö kaart kella', () => { const g = G(), n = o.kaart = (o.kaart || 0) + 1; heli(K, 'kolks'); g.say(g.P, K.pick(['KLÕNKS, tööl', 'palka ikka ei tule', 'olen kirjas, keegi nägi']), 2.2); if (n == 1) g.add(60, 'lõid kaardi kella'); if (n == 3) hiljem(K, 2, () => g.say(memm, 'sa ei tööta siin', 2.4)); });
        tegu('voti', -2.4, 7.1, 'Võta võti', () => { heli(K, 'klirin'); G().say(memm, K.pick(['see on kempsu võti', 'pane tagasi, kullake', 'ükski ei käi ühegi uksega']), 2.4); });
        tegu('tee', .2, 5.6, 'Joo teed', () => { heli(K, 'klirin'); G().say(G().P, K.pick(['kange nagu vabrik', 'seal on midagi sees', 'soe hakkas, aitäh']), 2.2); if (!o.tee) { o.tee = 1; G().add(30, 'jõid vahi teed'); } });
        P.kaar(MA, C.uks, 2.6, 0, 7.98, PI, 1.6, 3.1); K.uks(2.6 - .9, 7.8, PI, { to: 'torn', label: 'Roni kella juurde', w: 1.6 });
        P.lopp(); K.valgus(0, 3.4, 4, 0xffdca8, 8, 12); K.valgus(3, 1, 7, 0xff9a50, 3, 5);
      } },
      torn: { h: 6, valgus: { taevas: 0xffe8cc, maa: 0x5a4434 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-5, 0, 5, 10, 0); tk(-5.5, -.5, 5.5, 0, 6); tk(-5.5, 10, 5.5, 10.5, 6); tk(-5.5, 0, -5, 10, 6); tk(5, 0, 5.5, 10, 6);
        for (let i = 0; i < 10; i++) P.nel(i % 2 ? 0x6a4e32 : 0x60442c, [-5 + i, 0, 10], [-4 + i, 0, 10], [-4 + i, 0, 0], [-5 + i, 0, 0]);
        P.sein(MK, [-5, 0], [5, 0], 0, 6); P.sein(MK, [5, 10], [-5, 10], 0, 6); P.sein(MK, [-5, 10], [-5, 0], 0, 6); P.sein(MK, [5, 0], [5, 10], 0, 6);
        P.nel(0x3a2a1c, [-5, 6, 0], [5, 6, 0], [5, 6, 10], [-5, 6, 10]); for (const z of [2.5, 5, 7.5]) P.kast(PL, 0, z, 0, 5, .15, 5.6, 6);
        K.uks(0, .15, 0, { to: 'vaht', label: 'Mine alla', w: 2 }); P.kaar(MA, C.uks, 0, 0, .02, 0, 2, 3.4);
        P.kaar(TU, null, 0, 1.2, 9.98, PI, 4.6, 4.6, .02, 1); P.kaar(MA, C.siffer, 0, 1.4, 9.98, PI, 4.2, 4.2, .05, 1);
        for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, q = t => [3.2 + Math.sin(t) * 1.6, 3 + Math.cos(t) * 1.6]; P.sein(0x4a5a60, q(a), q(b), 0, 3.4); P.sein(RA, q(a), q(b), 1.6, 1.75); P.kolm(0x3a474c, [q(a)[0], 3.4, q(a)[1]], [q(b)[0], 3.4, q(b)[1]], [3.2, 3.6, 3]); } K.ring(3.2, 3, 1.65, 0, 4);
        P.kaar(KR, null, -4.98, 2, 2.4, H2, 1.4, 2.6, .02); P.kaar(MA, C.aken, -4.98, 2.15, 2.4, H2, 1.05, 2.3, .05);
        P.kast(RA, -2.8, 7, 0, 1.3, .7, 0, .8); for (const x of [-4, -1.6]) P.kast(RA, x, 7, 0, .08, .6, .8, 3); tk(-4.2, 6.2, -1.4, 7.8, 3);
        const rattad = [];
        for (const [x, y, r, s, c] of [[-3.3, 1.9, .8, 1, KU], [-2.1, 2.3, .55, -1.45, 0x9a7a34], [-2.5, 1.2, .35, 2.3, 0xb08c3c]]) { const os = [new T.TorusGeometry(r, .07, 5, 20)]; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; os.push(new T.BoxGeometry(.1, .14, .1).rotateZ(a - H2).translate(Math.cos(a) * (r + .1), Math.sin(a) * (r + .1), 0)); } for (let i = 0; i < 3; i++) os.push(new T.BoxGeometry(r * 2, .07, .06).rotateZ(i * PI / 3));
          const g = K.mesh(yks(os), K.mat(c), 0, 0, 0); g.position.set(x, y, 6.9); K.g.add(g); K.lahti(g); rattad.push([g, s]); }
        const pendel = new T.Group(); pendel.add(K.mesh(new T.BoxGeometry(.06, 2.6, .06), K.mat(RA), 0, -1.3, 0)); const ketas = K.mesh(new T.CylinderGeometry(.32, .32, .1, 14), K.mat(KU), 0, -2.6, 0); ketas.rotation.x = H2; pendel.add(ketas); pendel.position.set(1, 3.4, 8.6); K.g.add(pendel); K.lahti(pendel); P.kast(PL, 1, 8.6, 0, .5, .15, 3.4, 3.6);
        let jookseb = o.keri ? 1 : 0; K.tick((dt, t) => { if (!jookseb) return; pendel.rotation.z = Math.sin(t * 2.4) * .28; for (const [g, s] of rattad) g.rotation.z += dt * .5 * s; });
        tegu('keri', -2.8, 5.6, 'Keera kella üles', () => { const g = G(), n = o.keri = (o.keri || 0) + 1; jookseb = 1; heli(K, 'kolks'); hiljem(K, .6, () => heli(K, 'kolks')); g.say(g.P, K.pick(['käib jälle', 'krääks, krääks, valmis', 'aeg läheb nüüd edasi']), 2.2); if (n == 1) g.add(120, 'keerasid vabriku kella üles'); });
        tegu('loo', 1, 8, 'Löö tunnid', () => { const g = G(), n = Math.floor(g.kell ?? 12) % 12 || 12; for (let i = 0; i < Math.min(4, n); i++) hiljem(K, i * 1.1, () => heli(K, 'kell', 1)); g.toast('BOMM... BOMM...'); hiljem(K, 2, () => g.say(g.P, 'kõrvad lukus nüüd', 2.2)); });
        tegu('paak', 1.4, 3, 'Koputa paaki', () => { heli(K, 'tilk'); heli(K, 'kolks', .4); G().say(G().P, K.pick(['õõnes, vesi läinud', 'keegi koputas vastu v', 'siia mahuks palju õlut']), 2.4); });
        tegu('piilu', 0, 8.9, 'Piilu kellaaugust', () => { heli(K, 'tuul'); G().say(G().P, K.pick(['kogu vabrik on peo peal', 'all seisab vaht ja vaatab kella', 'jõgi, tornid, palju telliseid']), 2.4); });
        K.inimene({ x: -.6, z: 5, a: PI, nimi: 'kellassepp Anton', pose: 'seisab', jutt: ['elektrikell, aga mina olen vanaviisi', 'kolm minutit taga, nagu alati', 'ära näpi pendlit', 'see kell äratas kogu asumit'], look: { top: 0x3a3a32, hair: 0xd0d0d0, age: 72, glasses: 1 } });
        P.lopp(); K.valgus(0, 4.6, 6, 0xfff0d0, 10, 14); K.valgus(-2, 3, 2, 0xffdca8, 4, 8);
      } }
    }, tapp: []
  });
}
