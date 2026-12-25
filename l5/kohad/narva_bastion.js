// Narva Victoria bastion (1683-1704): the high battered limestone rampart over the river with the Dark Garden (Pimeaed) on top, a bench that sees both castles, and the dark dripping casemates below with their bats and echo. Frame: world axes, the origin in the middle of the bastion.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196803, OZ = -2070, KORG = 23;
  const P = [[196751.2, -2104.6], [196738, -2152], [196764.7, -2162.8], [196896.7, -2115.3], [196831.2, -1998.2], [196782, -1994]].map(([x, z]) => [x - OX, z - OZ]);
  const y0 = () => World.ground(OX, OZ), gy = (x, z) => World.ground(OX + x, OZ + z) - y0(), off = h => Math.max(.6, h * .11);
  const sees = (x, z) => P.every((a, i) => { const b = P[(i + 1) % P.length]; return (b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]) >= 0; });
  const uksA = () => { const a = P[3], b = P[4], t = .45, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], w = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], H = KORG - y0(), o = off(H - gy(...w) + 1) + .9, p = [w[0] + n[0] * o, w[1] + n[1] * o]; return { w, n, o, p, a: Math.atan2(n[0], n[1]), y: gy(p[0] + n[0], p[1] + n[1]) }; };
  const UX = 44, UZ = -10;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let MK, MS;
  const kivi = (K, pohi, toonid, sammal) => { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => { g.fillStyle = pohi; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 30; while (x < 256) { const w = 20 + r() * 40, c = toonid[(r() * toonid.length) | 0], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 16 + 1.5, w - 2.5, 13.5); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1.5, w - 2.5, 13.5); x += w; } } for (let i = 0; i < 70; i++) { g.fillStyle = sammal; g.beginPath(); g.ellipse(r() * 256, r() * 256, 3 + r() * 11, 2 + r() * 6, 0, 0, 7); g.fill(); } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  const pildid = K => { if (MK) return; MK = kivi(K, '#8d8470', [[196, 188, 166], [182, 172, 148], [206, 200, 182], [170, 158, 130]], 'rgba(78,96,52,.22)'); MS = kivi(K, '#35332c', [[118, 112, 98], [96, 92, 82], [128, 116, 94], [84, 82, 74]], 'rgba(40,70,40,.4)'); MS.emissive = new T.Color(0xffffff); MS.emissiveMap = MS.map; MS.emissiveIntensity = .12; };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), kaja = (K, n, k = 4) => { for (let i = 0; i < k; i++) hiljem(K, i * .42, () => heli(K, n, .9 * Math.pow(.6, i))); };
  const kaar = (Q, m, x, y, z, nx, nz, w, h) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * nz, y + j, z - i * nx]; for (let i = 0; i < l.length; i++) Q.kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
  const myyr = (K, Q, kaugel) => {
    const H = KORG - y0(), n = P.map((a, i) => { const b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; });
    const nurk = i => { const a = n[(i + n.length - 1) % n.length], b = n[i], d = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / d, (a[1] + b[1]) / d]; };
    let s = 0; const koik = [];
    for (let i = 0; i < 5; i++) {
      const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.ceil(L / (kaugel ? 40 : 6)), ma = i ? nurk(i) : n[i], mb = i < 4 ? nurk(i + 1) : n[i];
      const punkt = j => { const t = j / k, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, m = j == 0 ? ma : j == k ? mb : n[i], g = gy(x, z), top = Math.max(H, g) + 1, o = off(top - g), base = Math.min(g, gy(x + m[0] * (o + .5), z + m[1] * (o + .5))) - 1; return { x, z, m, top, base, o, s: s + L * t }; };
      for (let j = 0; j < k; j++) {
        const p = punkt(j), q = punkt(j + 1), at = (v, e, y) => [v.x + v.m[0] * e, y, v.z + v.m[1] * e], uv = (v, y) => [v.s / 5, y / 5];
        const riba = (m, e0, y0p, y0q, e1, y1p, y1q, e0q = e0, e1q = e1) => Q.nel(m, at(q, e0q, y0q), at(p, e0, y0p), at(p, e1, y1p), at(q, e1q, y1q), [uv(q, y0q), uv(p, y0p), uv(p, y1p), uv(q, y1q)]);
        if (kaugel) { riba(0xb7ad94, p.o, p.base, q.base, .15, p.top, q.top, q.o); continue; }
        riba(MK, p.o, p.base, q.base, .15, p.top - 1.1, q.top - 1.1, q.o);
        riba(0xd6cfba, .15, p.top - 1.1, q.top - 1.1, .42, p.top - .95, q.top - .95); riba(0xd6cfba, .42, p.top - .95, q.top - .95, .15, p.top - .8, q.top - .8);
        riba(MK, .15, p.top - .8, q.top - .8, .15, p.top, q.top);
        riba(0xd6cfba, .3, p.top, q.top, -.55, p.top, q.top); riba(0x8c8676, -.55, p.top, q.top, -.55, p.top - 1.6, q.top - 1.6);
        const mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, l = L / k, e = (p.o + q.o) / 2 * .6, t = (p.top + q.top) / 2;
        K.kastR(mx + n[i][0] * (e - .5) / 2, mz + n[i][1] * (e - .5) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), l / 2 + .25, (e + .5) / 2, Math.min(p.base, q.base), t, null, true);
        koik.push({ i, j, p, q, x: mx, z: mz, n: n[i] });
      }
      s += L;
    }
    return koik;
  };
  const lagi = (K, Q) => {
    const H = KORG - y0(), S = 4;
    const loika = poly => { for (let i = 0; i < P.length && poly.length; i++) { const a = P[i], b = P[(i + 1) % P.length], f = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), out = []; poly.forEach((p, k) => { const q = poly[(k + 1) % poly.length], u = f(p), v = f(q); if (u >= 0) out.push(p); if ((u < 0) != (v < 0)) { const t = u / (u - v); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); poly = out; } return poly; };
    for (let x = -68; x < 96; x += S) for (let z = -96; z < 80; z += S) {
      const q = loika([[x, z + S], [x + S, z + S], [x + S, z], [x, z]]); if (q.length < 3) continue; const g = q.map(p => gy(...p)); if (g.every(v => v > H)) continue;
      const p = q.map((v, i) => [v[0], Math.max(g[i], H) + .05, v[1]]);
      for (let i = 1; i < p.length - 1; i++) { const a = p[0], b = p[i], c = p[i + 1], up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0; Q.kolm(0x555f3a, a, up ? b : c, up ? c : b); }
    }
    K.pind(-68, -96, 96, 80, (x, z) => sees(x, z) && gy(x, z) < H ? H + .05 : -1e9);
  };
  const silt = (K, t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  Koht({
    id: 'narva_bastion', nimi: 'Victoria bastion', x: OX, z: OZ, a: 0, r: 100, kaugus: 700, takso: [196756, -2045, 0],
    valis(K) {
      pildid(K); const Q = Pliiats(K), H = KORG - y0(), osad = myyr(K, Q), U = uksA(), [dx, dz] = U.n; lagi(K, Q);
      for (const v of osad) if ((v.i == 2 || v.i == 3) && v.j % 2 && Math.hypot(v.x - U.w[0], v.z - U.w[1]) > 6) { const { p, q, n } = v, base = (p.base + q.base) / 2, top = (p.top + q.top) / 2, o = (p.o + q.o) / 2, y = base + 2.6; if (top - y < 4) continue; const e = o + (.15 - o) * ((y + 1.1 - base) / (top - 1.1 - base)) + .25; kaar(Q, 0xe0d8c4, v.x + n[0] * e, y - .25, v.z + n[1] * e, ...n, 1.7, 2); kaar(Q, 0x17150f, v.x + n[0] * (e + .03), y, v.z + n[1] * (e + .03), ...n, 1.15, 1.55); }
      { const [px, pz] = U.p, y = U.y, tx = dz, tz = -dx, at = (s, e, h) => [px + tx * s + dx * e, h, pz + tz * s + dz * e], tahk = (m, s0, s1, e, h0, h1) => Q.nel(m, at(s0, e, h0), at(s1, e, h0), at(s1, e, h1), at(s0, e, h1), [[s0 / 5, h0 / 5], [s1 / 5, h0 / 5], [s1 / 5, h1 / 5], [s0 / 5, h1 / 5]]);
        tahk(MK, -2.4, 2.4, -.55, y - 2.5, y + 4.2);
        for (const s of [-2.4, 2.4]) { Q.nel(MK, at(s, s < 0 ? -U.o : -.55, y - 2.5), at(s, s < 0 ? -.55 : -U.o, y - 2.5), at(s, s < 0 ? -.55 : -U.o, y + 4.2), at(s, s < 0 ? -U.o : -.55, y + 4.2)); }
        Q.nel(0xd6cfba, at(-2.6, -.4, y + 4.2), at(2.6, -.4, y + 4.2), at(2.6, -U.o, y + 4.6), at(-2.6, -U.o, y + 4.6));
        kaar(Q, 0xd6cfba, px - dx * .52, y - .1, pz - dz * .52, dx, dz, 2.9, 3.4); kaar(Q, 0x14120e, px - dx * .49, y - .1, pz - dz * .49, dx, dz, 2.1, 2.95);
        silt(K, 'KASEMATID', 2.6, .48, px - dx * .45, y + 3.75, pz - dz * .45, U.a, { bg: '#4a3a28', fg: '#f0e4c0' });
        K.pind(px - 1.2, pz - 1.2, px + 1.2, pz + 1.2, y);
        K.uks(px - dx * .2, pz - dz * .2, U.a, { to: 'kasemat', label: 'Mine kasematti', w: 2.4, y }); }
      { const y = H + .05; Q.kast(MK, UX - .9, y - 1.5, UZ - 1.3, UX + 1.5, y + 2.6, UZ + 1.3); Q.kast(0x8a4a36, UX - 1.1, y + 2.6, UZ - 1.5, UX + 1.7, y + 2.85, UZ + 1.5);
        kaar(Q, 0x14120e, UX - .93, y, UZ, -1, 0, 1.3, 2.2); K.takista(UX - .9, y - 1.5, UZ - 1.3, UX + 1.5, y + 2.6, UZ + 1.3);
        silt(K, 'ALLA', 1.1, .3, UX - .95, y + 2.4, UZ, -H2, { bg: '#4a3a28', fg: '#f0e4c0' });
        K.uks(UX - 1.1, UZ, -H2, { to: 'kasemat', label: 'Mine trepist alla', w: 1.4, y }); }
      const y = H + .05, iste = (x, z, a) => { const s = Math.sin(a), c = Math.cos(a); K.kastR(x, z, a, 1.1, .24, y + .36, y + .45, K.mat(0x7a5432), false); K.kastR(x - s * .26, z - c * .26, a, 1.1, .05, y + .65, y + .95, K.mat(0x7a5432), false); for (const q of [-.9, .9]) K.kastR(x + c * q, z - s * q, a, .06, .22, y, y + .36, K.mat(0x2c2c30), false); K.iste(x + c * .5, z - s * .5, a, { h: y + .45, y }); K.iste(x - c * .5, z + s * .5, a, { h: y + .45, y }); };
      iste(23, 67, 0);
      K.tegu({ id: 'vaade', x: 26, z: 70, y, r: 4, label: 'Vaata linnuseid', fn: () => { const g = K.G, k = K.o.vaade = (K.o.vaade || 0) + 1; g.say(g.P, ['kaks linnust korraga', 'vahtivad teineteist sajandeid', 'kumbki ei pilguta'][(k - 1) % 3], 2.6); if (k == 1) g.add(120, 'vaatasid mõlemat linnust'); } });
      { const x = 58, z = 2, m = K.mat(0x24262a); Q.kast(0x5a3a22, x - 1.1, y + .15, z - .55, x + .7, y + .6, z + .55); for (const s of [-.68, .68]) K.mesh(new T.CylinderGeometry(.42, .42, .14, 10).rotateX(H2), K.mat(0x3a2818), x - .4, y + .42, z + s);
        K.mesh(new T.CylinderGeometry(.17, .28, 2.5, 10).rotateZ(-H2 + .08), m, x + .15, y + .88, z); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.14, 8, 6), m, x - 1.5 + (i % 3) * .28 + (i > 2 ? .14 : 0), y + .14 + (i > 2 ? .22 : 0), z + 1.2);
        K.takista(x - 1.7, y - 1, z - .8, x + 1.4, y + 1.1, z + 1.4);
        K.tegu({ id: 'kahur', x: x - 1.6, z: z - .8, y, r: 3, label: 'Lase PAUK', fn: () => { const g = K.G, k = K.o.pauk = (K.o.pauk || 0) + 1, c = K.linna(x + 1.6, z); heli(K, 'raskeuks', 1); g.puff?.(new T.Vector3(c[0] ?? c.x, g.P.p.y + 1, c[1] ?? c.z), 24, 0xcccccc, { sp: 3, up: 2, s: .2 }); g.toast(['PAUK', 'PAUUUK', 'keegi teisel kaldal ehmatas'][(k - 1) % 3], k == 1 ? 'huge' : ''); if (k == 1) g.add(100, 'lasid bastionilt pauku'); } }); }
      for (const [x, z] of [[-30, -46], [0, -52], [30, -32], [50, -4], [34, 40], [8, 60], [-16, 50], [-24, 6]]) { const b = Math.max(gy(x, z), H); Q.kast(0x2c2c30, x - .07, b, z - .07, x + .07, b + 3.2, z + .07); Q.kast(0xffe9a8, x - .2, b + 3.2, z - .2, x + .2, b + 3.55, z + .2); Q.kast(0x2c2c30, x - .27, b + 3.55, z - .27, x + .27, b + 3.65, z + .27); K.ring(x, z, .15, b - 1, b + 3); }
      { const x = -28, z = 16, b = Math.max(gy(x, z), H); for (const s of [-1.3, 1.3]) { Q.kast(0x3a3028, x - .09, b - .5, z + s - .09, x + .09, b + 2.6, z + s + .09); K.ring(x, z + s, .15, b - 1, b + 3); } silt(K, 'PIMEAED', 2.7, .55, x - .02, b + 2.5, z, -H2, { bg: '#2e4a32', fg: '#f0e4c0' }); silt(K, 'PIMEAED', 2.7, .55, x + .02, b + 2.5, z, H2, { bg: '#2e4a32', fg: '#f0e4c0' }); }
      iste(-24, 24, -H2); iste(12, -44, PI); iste(40, 24, H2);
      const memm = K.inimene({ x: 20, z: 65, y, a: .6, nimi: 'memm Zoja', pose: 'seisab', jutt: ['näed, kaks linnust', 'siin ma käisin tantsimas', 'pimeaed, aga päeval valge', 'alt kostab vahel luksumist', 'ära üle müüri kummardu'], look: { top: 0x6a3a5a, hair: 0xd8d8d8, glasses: 1, age: 76, female: 1 } });
      K.inimene({ x: 56, z: -3, y, a: H2, nimi: 'mees pinoklitega', pose: 'seisab', jutt: ['kalamehed ei saa midagi', 'jõgi voolab, mina vaatan', 'müür on kuusteist meetrit', 'kahur on rohkem ilu pärast'], look: { top: 0x3a4a3a, hair: 0x888078, age: 61 } });
      K.tegu({ id: 'huua', x: 62, z: 14, y, r: 3.5, label: 'Hüüa alla', fn: () => { const g = K.G; g.say(g.P, K.pick(['HALLOOO', 'KAS ÕLUT ON', 'MA OLEN KÕRGEL']), 2); hiljem(K, 1.8, () => g.say(memm, K.pick(['vaikselt, aed magab', 'keegi ei vasta, kallis']), 2.4)); } });
      Q.lopp();
    },
    kauge(K) { World.ground(OX, OZ); const Q = Pliiats(K); myyr(K, Q, 1); Q.lopp(); },
    sees: {
      kasemat: { h: 3.6, auk: false, valgus: { taevas: 0x8a90a0, maa: 0x3a362c, jou: .7 }, tee(K) {
        pildid(K); const Q = Pliiats(K), U = uksA(), X = U.p[0] - U.n[0] * .2, Z = U.p[1] - U.n[1] * .2, Y = U.y, KH = 2.2, o = K.o;
        const uv = (a, b) => [a / 3, b / 3];
        const sein = (x0, z0, x1, z1, h = KH) => { const l = Math.hypot(x1 - x0, z1 - z0); Q.nel(MS, [x0, Y, z0], [x1, Y, z1], [x1, Y + h, z1], [x0, Y + h, z0], [uv(0, 0), uv(l, 0), uv(l, h), uv(0, h)]); K.takista(Math.min(x0, x1) - (x0 == x1 ? .25 : 0), Y - 1, Math.min(z0, z1) - (z0 == z1 ? .25 : 0), Math.max(x0, x1) + (x0 == x1 ? .25 : 0), Y + 3, Math.max(z0, z1) + (z0 == z1 ? .25 : 0)); };
        const porand = (x0, z0, x1, z1) => { K.pind(x0, z0, x1, z1, Y); Q.nel(MS, [x0, Y, z1], [x1, Y, z1], [x1, Y, z0], [x0, Y, z0], [uv(x0, z1), uv(x1, z1), uv(x1, z0), uv(x0, z0)]); };
        const volv = (x0, z0, x1, z1, mooda, kork = 1.1) => { const N = 6, c = mooda == 'x' ? (z0 + z1) / 2 : (x0 + x1) / 2, r = mooda == 'x' ? (z1 - z0) / 2 : (x1 - x0) / 2, p = (i, t) => { const q = i / N * PI, v = c - Math.cos(q) * r, y = Y + KH + Math.sin(q) * kork; return mooda == 'x' ? [t, y, v] : [v, y, t]; }, [a, b] = mooda == 'x' ? [x0, x1] : [z0, z1];
          for (let i = 0; i < N; i++) { const u = [[0, i / 2], [(b - a) / 3, i / 2], [(b - a) / 3, (i + 1) / 2], [0, (i + 1) / 2]]; mooda == 'x' ? Q.nel(MS, p(i, a), p(i, b), p(i + 1, b), p(i + 1, a), u) : Q.nel(MS, p(i, b), p(i, a), p(i + 1, a), p(i + 1, b), u);
            const m = t => mooda == 'x' ? [t, Y + KH, c] : [c, Y + KH, t]; mooda == 'x' ? (Q.kolm(MS, m(a), p(i, a), p(i + 1, a)), Q.kolm(MS, m(b), p(i + 1, b), p(i, b))) : (Q.kolm(MS, m(a), p(i + 1, a), p(i, a)), Q.kolm(MS, m(b), p(i, b), p(i + 1, b))); } };
        const C = X - 24, D = X - 14;
        porand(D, Z - 1.6, X + .8, Z + 1.6); porand(C, Z - 6, D, Z + 6); porand(C + 1.5, Z - 17, C + 4.5, Z - 6);
        volv(D, Z - 1.6, X + .8, Z + 1.6, 'x', .9); volv(C, Z - 6, D, Z + 6, 'x', 1.4); volv(C + 1.5, Z - 17, C + 4.5, Z - 6, 'z', .9);
        sein(D, Z - 1.6, X + .8, Z - 1.6); sein(X + .8, Z + 1.6, D, Z + 1.6); sein(X + .8, Z - 1.6, X + .8, Z + 1.6);
        sein(D, Z - 6, D, Z - 1.6); sein(D, Z + 1.6, D, Z + 6); sein(D, Z + 6, C, Z + 6); sein(C, Z + 6, C, Z - 6);
        sein(C, Z - 6, C + 1.5, Z - 6); sein(C + 4.5, Z - 6, D, Z - 6); sein(C + 1.5, Z - 6, C + 1.5, Z - 17); sein(C + 4.5, Z - 17, C + 4.5, Z - 6); sein(C + 1.5, Z - 17, C + 4.5, Z - 17);
        kaar(Q, 0x2a2218, X + .77, Y, Z, -1, 0, 2, 2.7); kaar(Q, 0x9fb0b8, X + .75, Y + 1.9, Z, -1, 0, .7, .5);
        K.uks(X, Z, -H2, { to: null, label: 'Mine õue', w: 2, y: Y });
        kaar(Q, 0xb8a878, C + 3, Y, Z - 16.97, 0, 1, 1.8, 2.6); for (let i = 0; i < 5; i++) Q.kast(0x6a665a, C + 2.2, Y + i * .22, Z - 16.9 - 0, C + 3.8, Y + i * .22 + .06, Z - 16.6 + (4 - i) * .07);
        K.uks(C + 3, Z - 16.4, 0, { to: null, label: 'Mine trepist üles', w: 1.8, y: Y });
        silt(K, 'ÜLES', 1, .28, C + 3, Y + 2.8, Z - 16.9, 0, { bg: '#4a3a28', fg: '#f0e4c0' });
        const leegid = [], tuli = (x, z, nx, nz) => { Q.kast(0x1c1a16, x + nx * .06 - .04, Y + 1.5, z + nz * .06 - .04, x + nx * .06 + .04, Y + 1.85, z + nz * .06 + .04); const f = new T.Mesh(new T.ConeGeometry(.09, .26, 5), new T.MeshBasicMaterial({ color: 0xffb040 })); f.position.set(x + nx * .1, Y + 2, z + nz * .1); K.g.add(f); K.lahti(f); leegid.push(f); };
        tuli(X - 4, Z - 1.6, 0, 1); tuli(X - 10, Z + 1.6, 0, -1); tuli(C, Z - 3.5, 1, 0); tuli(C, Z + 3.5, 1, 0); tuli(C + 1.5, Z - 12, 1, 0);
        { const x = C + 4, z = Z + 3.4, m = K.mat(0x202226); kaar(Q, 0x0c0b08, x, Y + .7, Z + 5.96, 0, -1, 1.3, 1.1); Q.kast(0x5a3a22, x - .5, Y + .15, z - .7, x + .5, Y + .6, z + .8); for (const s of [-.62, .62]) K.mesh(new T.CylinderGeometry(.38, .38, .13, 10).rotateZ(H2), K.mat(0x3a2818), x + s, Y + .38, z); K.mesh(new T.CylinderGeometry(.16, .26, 2.3, 10).rotateX(H2), m, x, Y + .85, z + .4); K.takista(x - .75, Y, z - .8, x + .75, Y + 1.2, Z + 6);
          for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.15, 8, 6), m, C + 6.6 + (i % 3) * .3, Y + .15 + ((i / 3) | 0) * .2, Z + 5.4 + ((i / 3) | 0) * .06); K.takista(C + 6.4, Y, Z + 5.2, C + 7.4, Y + .7, Z + 6); }
        for (const [x, z] of [[D - .7, Z + 5.2], [D - 1.6, Z + 5.3], [D - .7, Z + 4.2]]) K.asi('tynn', x, z, 0, { y: Y });
        for (const [x, z, r] of [[C + 5, Z - 3, 1.1], [X - 8, Z + .5, .6], [C + 3, Z - 10, .7]]) K.mesh(new T.CircleGeometry(r, 12).rotateX(-H2), K.mat(0x31424a, { emissive: 0x0a1418 }), x, Y + .015, z);
        const tilk = new T.Mesh(new T.SphereGeometry(.035, 5, 4), new T.MeshBasicMaterial({ color: 0x9fd0e8 })); K.g.add(tilk); K.lahti(tilk);
        const hiired = []; for (let i = 0; i < 7; i++) { const g = new T.Group(); g.position.set(C + 2 + (i * .83) % 2, Y + 2.55 + (i % 2) * .12, Z - 9 - i * .8); const m = K.mat(0x1a1416), k = K.mesh(new T.ConeGeometry(.09, .3, 5).rotateX(PI), m, 0, 0, 0); g.add(k); const t = [-1, 1].map(s => { const w = new T.Group(); w.add(K.mesh(new T.BoxGeometry(.26, .02, .16), m, s * .13, 0, 0)); g.add(w); w.rotation.z = -s * 1.3; return w; }); K.g.add(g); K.lahti(g); hiired.push({ g, t, y: g.position.y }); }
        let lend = 0, ja = 0; K.tick((dt, t) => { leegid.forEach((f, i) => f.scale.y = 1 + Math.sin(t * 7 + i * 2) * .15 + Math.sin(t * 11 + i) * .08); ja += dt; const u = ja % 2.6; tilk.position.set(C + 5, Y + Math.max(.03, 3.2 - u * u * 5), Z - 3); lend = Math.max(0, lend - dt); hiired.forEach((h, i) => { h.t.forEach((w, j) => w.rotation.z = (j ? -1 : 1) * (lend ? Math.sin(t * 9 + i) * .7 : 1.3)); h.g.position.y = h.y - (lend ? Math.abs(Math.sin(t * 2 + i)) * .5 : 0); h.g.position.x = C + 2 + (i * .83) % 2 + (lend ? Math.sin(t * 2.5 + i * 2) * .6 : 0); }); });
        { const m = 0x0c0b09, a = C - 12, b = X + 14, c = Z - 28, d = Z + 18, u = Y - .5, v = Y + 9; Q.nel(m, [a, u, d], [b, u, d], [b, u, c], [a, u, c]); Q.nel(m, [a, u, c], [b, u, c], [b, v, c], [a, v, c]); Q.nel(m, [b, u, d], [a, u, d], [a, v, d], [b, v, d]); Q.nel(m, [a, u, d], [a, u, c], [a, v, c], [a, v, d]); Q.nel(m, [b, u, c], [b, u, d], [b, v, d], [b, v, c]); Q.nel(m, [a, v, c], [b, v, c], [b, v, d], [a, v, d]); }
        Q.lopp(); K.valgus(X - 6, Y + 2.4, Z, 0xffc070, 7, 13); K.valgus(C + 5, Y + 2.9, Z, 0xffc070, 10, 16); K.valgus(C + 3, Y + 2.4, Z - 12, 0xa0b0ff, 5, 11);
        const giid = K.inimene({ x: D - 2.4, z: Z - 4.6, y: Y, a: -.3, nimi: 'giid Sveta', pose: 'seisab', jutt: ['kaks korrust käike', 'siin on aastaringi niiske', 'nahkhiiri ei puutu', 'hüüa, kaja on tasuta', 'ära eksi, ma ei otsi', 'rootslased ehitasid, meie koristame'], look: { top: 0x8a2a2a, hair: 0x3a2418, age: 39, female: 1 } });
        const t = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: Y, r, label, fn });
        t('kaja', C + 5, Z - 1, 'Hüüa kaja', () => { const g = K.G, k = o.kaja = (o.kaja || 0) + 1, s = K.pick(['ÕLUT', 'HALLOOO', 'KERB']); g.say(g.P, s + '!', 1.4); kaja(K, 'naer'); for (let i = 1; i < 4; i++) hiljem(K, i * .9, () => g.toast(s.toLowerCase() + '...'.repeat(i))); if (k == 1) g.add(90, 'ajasid kaja üles'); if (k == 3) hiljem(K, 3.8, () => g.say(giid, 'kaja väsis ära', 2.2)); }, 2.4);
        t('hiired', C + 3, Z - 9, 'Vaata nahkhiiri', () => { const g = K.G; lend = 4; kaja(K, 'kilin', 3); g.say(g.P, K.pick(['nad magavad pea alaspidi', 'üks vaatas mind', 'Torja magab samamoodi']), 2.4); if (!o.hiired) { o.hiired = 1; g.add(80, 'äratasid nahkhiired'); } });
        t('kuul', C + 7, Z + 4.6, 'Tõsta kuuli', () => { const g = K.G, k = o.kuul = (o.kuul || 0) + 1; hiljem(K, 1, () => kaja(K, 'raskeuks', 3)); g.say(g.P, ['oi see on raske', 'õlakott on kergem', 'jalg, KURAT'][(k - 1) % 3], 2.2); if (k == 1) g.add(60, 'tõstsid kahurikuuli'); }, 1.6);
        t('kahur', C + 2.9, Z + 2.6, 'Koputa kahurit', () => { const g = K.G; kaja(K, 'klirin', 4); g.say(g.P, 'kõmm õõnes', 2); }, 1.6);
        t('tynn', D - 1.6, Z + 4, 'Kalla tünnist', () => { const g = K.G; if (o.tynn) return g.say(g.P, 'tünn on tühi', 2); o.tynn = 1; heli(K, 'pudel'); g.take('beer'); g.say(giid, 'see oli giidi oma', 2.4); }, 1.4);
      } }
    }, tapp: []
  });
}
