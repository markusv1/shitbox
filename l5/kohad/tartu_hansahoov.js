// Hansahoop: the Hanseatic log tavern with live music on Turu street: a two storey log wing with a tall red roof to the Aleksandri side, plaster and timber wings round the yard with a wagon, a small windmill and a fountain; inside the long log room with the bar, the fire and the band. Frame: the log front, +z south-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, [ax, az], [bx, bz], y0, y1, w = 4, h = 4) => { const L = Math.hypot(bx - ax, bz - az) / w; nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[0, y0 / h], [L, y0 / h], [L, y1 / h], [0, y1 / h]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lagi(m, pts, y) { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { const [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]), up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); up > 0 ? kolm(m, a, b, c) : kolm(m, a, c, b); } },
      pilt(m, u, x, y, z, a, w, h) { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const servad = (pts, fn) => pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > .05) fn(a, b, L, Math.atan2(a[1] - b[1], b[0] - a[0]), i); });
  const tokked = (K, pts, h, y = -2) => servad(pts, (a, b, L, q) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, q, L / 2, .2, y, h, null, true));
  const ruum = (K, P, x0, z0, x1, z1, h, ms, mp, ml, w = 4) => {
    K.pind(x0, z0, x1, z1, 0); P.nel(mp, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], [[0, 0], [(x1 - x0) / w, 0], [(x1 - x0) / w, (z1 - z0) / w], [0, (z1 - z0) / w]]); P.nel(ml, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) P.sein(ms, a, b, 0, h, w, w);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const laud = (K, P, x, z, w, d, h, col, jalg) => { P.kast(col, x - w / 2, h - .06, z - d / 2, x + w / 2, h, z + d / 2); for (const i of [-1, 1]) for (const j of [-1, 1]) P.kast(jalg, x + i * (w / 2 - .12) - .04, 0, z + j * (d / 2 - .12) - .04, x + i * (w / 2 - .12) + .04, h - .06, z + j * (d / 2 - .12) + .04); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, h, z + d / 2); };
  const pingp = (K, P, x, z, w, col, jalg) => { P.kast(col, x - w / 2, .4, z - .18, x + w / 2, .46, z + .18); for (const i of [-1, 1]) P.kast(jalg, x + i * (w / 2 - .15) - .05, 0, z - .14, x + i * (w / 2 - .15) + .05, .4, z + .14); };
  const ost = (K, muuja, id, n, hind, col, w, h, o = {}) => {
    const G = K.G; if (G.S.hand) return G.say(G.P, 'käed on täis', 2), 0; if (hind && !G.maksa?.(hind)) return G.say(muuja || G.P, 'raha on otsas', 2.2), 0;
    if (id != 'beer' && G.item) { G.item[id] ||= { n, joob: o.joob || 0, sook: o.sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(w, w * .8, h, 8), K.mat(col))); return g; } }; } o.sook ? G.drink?.(id) : G.take?.(id); return 1;
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const L = [[-5.1,-56.3],[1.6,-54.5],[3.3,-60.7],[18.5,-56.8],[17.5,-53.5],[25.7,-51.7],[23.8,-42],[25.2,-40.9],[25.5,-39.1],[24.5,-37.3],[22.7,-37],[20.7,-28.4],[22.3,-27.2],[22.7,-25.4],[21.5,-23.8],[19.7,-23.4],[18.1,-16.5],[19.5,-15.4],[20.1,-13.9],[19.4,-12.4],[18.6,-12.1],[17.3,-11.7],[15.3,-3.1],[17,-2.8],[15.4,4.5],[13.3,3.8],[14.2,0.1],[-14.2,-0.1],[-15,-26.6],[-8.8,-26.4],[-8.6,-16.3],[7.3,-14.2],[14.8,-46],[.4,-49.8],[-.1,-47.8],[-6.6,-49.4]].reverse();
  let LG, AT;
  const pildid = K => {
    if (LG) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    LG = K.tex(256, 256, g => { for (let j = 0; j < 8; j++) { const y = j * 32, v = r() * 20 | 0; g.fillStyle = `rgb(${128 + v},${86 + v},${48 + v / 2 | 0})`; g.fillRect(0, y, 256, 32); g.fillStyle = 'rgba(255,230,180,.22)'; g.fillRect(0, y + 6, 256, 7); g.fillStyle = 'rgba(30,15,5,.45)'; g.fillRect(0, y + 24, 256, 8); g.fillStyle = '#d8c8a0'; g.fillRect(0, y + 30, 256, 2); for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(40,20,8,.4)'; g.fillRect(r() * 240, y + 4 + r() * 18, 8 + r() * 26, 1.5); } } });
    LG.map.wrapS = LG.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#3a2412', 0, 0, 384, 80); g.strokeStyle = '#d8b050'; g.lineWidth = 5; g.strokeRect(6, 6, 372, 68); t(192, 42, 340, 'HANSAHOOP', 50, '#f4d890');
      F('#3a2412', 0, 80, 384, 48); t(192, 105, 370, 'KÕRTS · ELAV MUUSIKA · ÕLU', 26, '#f0e4c0');
      F('#e8e0cc', 384, 0, 128, 128); F('#2a3848', 394, 10, 108, 108); F('#f0b860', 398, 70, 100, 44); for (const x of [394, 446, 498]) F('#e8e0cc', x, 10, 5, 108); F('#e8e0cc', 394, 62, 108, 5);
      F('#5a3018', 384, 128, 128, 128); for (let i = 0; i < 8; i++) F(i % 2 ? '#6c3c20' : '#4e2a14', 384 + i * 16, 128, 14, 128); for (const y of [150, 224]) F('#201a16', 384, y, 128, 8); F('#d8b050', 480, 190, 10, 10);
      F('#1c1c1c', 0, 128, 256, 128); t(128, 152, 230, 'TÄNA ÕHTUL', 26, '#fff'); t(128, 190, 230, 'PALGILÕHKUJAD', 30, '#f0c040'); t(128, 232, 230, 'torupill ja trumm', 20, '#bbb');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .2;
  };
  const U = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + 1) / 256], [(x + 1) / 512, 1 - (y + 1) / 256]];
  const C = { nimi: U(0, 0, 384, 80), ala: U(0, 80, 384, 48), aken: U(384, 0, 128, 128), uks: U(384, 128, 128, 128), plakat: U(0, 128, 256, 128) };

  Koht({
    id: 'tartu_hansahoov', nimi: 'Hansahoop', x: 118214.8, z: 114706.9, a: -PI / 4, r: 68, kaugus: 350, etak: [715795, 7868432], takso: [118186, 114714, 1.9],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
      servad(L, (a, b, n, q) => {
        const palk = (a[1] + b[1]) / 2 > -27 && Math.max(a[0], b[0]) < 15.5;
        P.sein(palk ? LG : 0xe8dcc0, a, b, -2, 7, 2.6, 2.6);
        P.sein(0x6a6058, [a[0], a[1]], [b[0], b[1]], 7, 7.25, 1, 1);
        const nx = (a[1] - b[1]) / n, nz = (b[0] - a[0]) / n, turn = Math.atan2(nx, nz);
        if (!palk) { const P2 = (f, y0, y1, w) => { const x = a[0] + (b[0] - a[0]) * f + nx * .05, z = a[1] + (b[1] - a[1]) * f + nz * .05; P.pilt(0x5a3420, undefined, x, y0, z, turn, w, y1 - y0); }; for (let i = 0; i <= n / 2.4; i++) P2(i / Math.max(1, n / 2.4 | 0) * .98 + .01, 3.5, 6.9, .16); if (n > 1.5) P2(.5, 3.4, 3.6, n); }
        for (let i = 0, m = Math.floor(n / 3.2); i < m; i++) { const f = (i + .5) / m, x = a[0] + (b[0] - a[0]) * f + nx * .09, z = a[1] + (b[1] - a[1]) * f + nz * .09; for (const y of [1.1, 4.4]) if (!(y < 2 && (Math.abs(x + 7) < 3 && Math.abs(z) < 1) || (Math.abs(x) < 3 && z < -13 && z > -17))) P.pilt(AT, C.aken, x, y, z, turn, 1.15, 1.4); }
      });
      tokked(K, L, 9);
      P.lagi(0x8a4a32, L, 7.25);
      { const x0 = -14.8, x1 = 14.8, za = .7, zb = -14.4, zm = (za + zb) / 2, h = 7.2, t = 12.6; P.nel(0xa8432c, [x0, h, za], [x1, h, za], [x1, t, zm], [x0, t, zm]); P.nel(0x8c3522, [x1, h, zb], [x0, h, zb], [x0, t, zm], [x1, t, zm]); P.kolm(LG, [x0 + .5, h, zb + .5], [x0 + .5, h, za - .5], [x0 + .5, t - .3, zm]); P.kolm(LG, [x1 - .5, h, za - .5], [x1 - .5, h, zb + .5], [x1 - .5, t - .3, zm]); P.kast(0x5a3420, x0, t - .15, zm - .12, x1, t + .1, zm + .12);
        for (const x of [-8, 0, 8]) { P.kast(0xe8dcc0, x - .9, 7.6, -1.5, x + .9, 9.2, .1); P.pilt(AT, C.aken, x, 7.75, .12, 0, 1.2, 1.3); P.kolm(0x8c3522, [x - 1.1, 9.2, .3], [x + 1.1, 9.2, .3], [x, 10.3, .3]); P.nel(0xa8432c, [x, 10.3, .3], [x + 1.1, 9.2, .3], [x + 1.1, 9.2, -2.6], [x, 10.3, -2.6]); P.nel(0xa8432c, [x - 1.1, 9.2, .3], [x, 10.3, .3], [x, 10.3, -2.6], [x - 1.1, 9.2, -2.6]); }
        P.kast(0x8a4a38, 10, 9, zm - .6, 11.1, 13.6, zm + .6); }
      P.pilt(AT, C.uks, -7, 0, .1, 0, 1.9, 2.7); P.kast(0x3a2412, -8.15, 2.7, 0, -5.85, 2.9, .35);
      P.pilt(AT, C.nimi, -7, 3.35, .14, 0, 5.4, 1.1); P.pilt(AT, C.ala, -7, 2.92, .42, 0, 2.4, .3);
      P.pilt(AT, C.plakat, -2.6, 1, .12, 0, 2, 1);
      for (const x of [-9, -5]) { P.kast(0x222220, x - .05, 2.5, 0, x + .05, 2.6, .5); P.toru(0xffd880, x, 2.2, .45, .13, .17, .3, 6); }
      for (const x of [-11.6, 3, 7.6, 11.8]) { P.toru(0x6a4426, x, 0, 1, .38, .46, .45, 10); P.toru(0x6a4426, x, .45, 1, .46, .38, .45, 10); P.toru(0x222220, x, .2, 1, .44, .44, .06, 10); P.toru(0x4a8a3a, x, .9, 1, .3, .1, .35, 8); K.ring(x, 1, .46, -1, 1.3); }
      { const z = -15.6; P.pilt(AT, C.uks, .6, 0, -15.16, PI - .132, 1.8, 2.6); P.pilt(AT, C.ala, .7, 2.8, -15.19, PI - .132, 3.2, .42); }
      K.uks(-7, .3, 0, { to: 'korts', label: 'Mine kõrtsi', w: 1.8 });
      K.uks(.6, -15.55, PI - .132, { to: 'korts', label: 'Mine hoovist sisse', w: 1.8 });
      { const x = 4, z = -28; P.kast(0x7a5030, x - 1.6, .7, z - .8, x + 1.6, .82, z + .8); for (const s of [-1, 1]) { P.kast(0x7a5030, x - 1.6, .82, z + s * .8 - .05, x + 1.6, 1.3, z + s * .8 + .05); for (const dx of [-1.1, 1.1]) { const cz = z + s * 1; for (let i = 0; i < 10; i++) { const q = i / 10 * PI * 2, w = (i + 1) / 10 * PI * 2; P.kolm(0x4a3020, [x + dx, .58, cz], [x + dx + Math.cos(q) * .58, .58 + Math.sin(q) * .58, cz], [x + dx + Math.cos(w) * .58, .58 + Math.sin(w) * .58, cz]); P.kolm(0x4a3020, [x + dx, .58, cz], [x + dx + Math.cos(w) * .58, .58 + Math.sin(w) * .58, cz], [x + dx + Math.cos(q) * .58, .58 + Math.sin(q) * .58, cz]); } } } for (const dx of [-.8, .2]) P.toru(0x8a5a30, x + dx, .82, z, .42, .36, .8, 10); P.kast(0x4a3020, x + 1.6, .62, z - .05, x + 3, .72, z + .05); K.takista(x - 1.8, -1, z - 1.1, x + 1.8, 1.6, z + 1.1); }
      { const x = -1, z = -40; P.toru(0x8a6a48, x, 0, z, 1.2, .8, 3.4, 8); P.toru(0x8c3522, x, 3.4, z, 1.05, .05, 1.2, 8); P.pilt(AT, C.aken, x, 1, z + 1.12, 0, .6, .7); K.ring(x, z, 1.25, -1, 4.6);
        const g = new T.Group(); for (let i = 0; i < 4; i++) { const h = new T.Group(); h.add(new T.Mesh(new T.BoxGeometry(.1, 2.2, .05), K.mat(0x4a3020))); const l = new T.Mesh(new T.BoxGeometry(.5, 1.6, .03), K.mat(0xe8dcc0)); l.position.set(.25, .25, 0); h.add(l); h.children[0].position.y = 0; for (const c of h.children) c.position.y += 1.1; h.rotation.z = i * H2; g.add(h); } g.position.set(x, 3.1, z + 1.3); K.lahti(g); K.g.add(g); K.tick((dt, t) => { g.rotation.z = t * .5; }); }
      { const x = 4, z = -20.5; P.toru(0x8a8478, x, 0, z, 1.3, 1.4, .5, 12); P.toru(0x5a90b0, x, .5, z, 1.15, 1.15, .02, 12); P.toru(0x8a8478, x, .5, z, .18, .14, .9, 8); P.toru(0x9a948a, x, 1.4, z, .2, .55, .18, 10); P.toru(0xbcdcec, x, 1.58, z, .08, .02, .4, 6); K.ring(x, z, 1.4, -1, 1.5); }
      for (const [x, z] of [[-3.5, -22], [-3.5, -34], [9, -34]]) { laud(K, P, x, z, 1.9, .8, .75, 0x8a5a30, 0x4a3020); for (const s of [-1, 1]) { pingp(K, P, x, z + s * .75, 1.9, 0x8a5a30, 0x4a3020); K.iste(x, z + s * .75, s > 0 ? PI : 0, { h: .46 }); } }
      P.lopp();
      const G1 = K.inimene({ x: 8, z: -24.5, a: -H2, nimi: 'kutsar Jaak', look: { top: 0x5a4a2a, hair: 0xb0a090, age: 55 }, jutt: ['vanker on, hobune on lõunal', 'tuulik jahvatab ainult tuult', 'purskkaevus ujumine on keelatud', 'sees mängib bänd'] });
      K.tegu({ id: 'mynt', x: 4, z: -18.5, r: 1.6, label: 'Viska münt', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['plärts', 'soovisin külma õlut', 'soovisin uut karpi']), 2.4); if (!o.mynt) { o.mynt = 1; g.add(20, 'soovisid midagi'); } } });
      K.tegu({ id: 'vanker', x: 4, z: -26, r: 1.6, label: 'Uuri vankrit', fn: () => { const g = G(); g.say(g.P, K.pick(['tünnid on tühjad', 'parem kui Opel', 'rattaid on neli, hästi']), 2.4); g.say(G1, 'ära roni peale', 2.2); } });
    },
    sees: {
      korts: { h: 4.6, valgus: { taevas: 0xffe0b0, maa: 0x6a4428, jou: 1.6 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -12.6, -13.2, 12.6, -.5, 4.6, LG, 0x7a5434, 0xc8a878, 2.6);
        for (let x = -12; x < 12; x += 1.2) P.kast(0x6a4828, x, .002, -13.2, x + .03, .006, -.5);
        for (let x = -9.5; x < 12; x += 3.8) P.kast(0x3a2412, x - .15, 4.3, -13.2, x + .15, 4.6, -.5);
        for (const x of [-4.4, 4.4]) { P.kast(0x4a3020, x - .18, 0, -5.4, x + .18, 4.4, -5.04); K.takista(x - .2, 0, -5.4, x + .2, 4, -5); }
        P.pilt(AT, C.uks, -7, 0, -.52, PI, 1.9, 2.7); K.uks(-7, -.9, PI, { to: null, label: 'Mine tänavale', w: 1.8 });
        P.pilt(AT, C.uks, 0, 0, -13.18, 0, 1.8, 2.6); K.uks(0, -12.8, 0, { to: null, label: 'Mine hoovi', w: 1.8 });
        for (const x of [-10.5, 0, 5, 9]) P.pilt(AT, C.aken, x, 1.2, -.52, PI, 1.2, 1.4);
        K.asi('baarilett', -9.6, -7, H2, { w: 6, vana: 1 }); K.asi('olletapp', -9.65, -7, -H2, { y: 1.1, n: 4 }); K.asi('pudeliriiul', -12.3, -7, H2, { w: 5 });
        const pukid = [-5, -6.4, -7.8, -9.2]; K.kobar('baaripukk', pukid.map(z => [-8.6, z, -H2])); for (const z of pukid) K.iste(-8.6, z, -H2, { h: .76 });
        { const x = 12.6, z = -10; P.kast(0x8a8478, x - 1, 0, z - 1.3, x, 2.1, z - .8); P.kast(0x8a8478, x - 1, 0, z + .8, x, 2.1, z + 1.3); P.kast(0x8a8478, x - 1.1, 1.7, z - 1.4, x, 2.2, z + 1.4); P.kast(0x8a8478, x - .7, 2.2, z - .9, x, 4.6, z + .9); P.kast(0x141210, x - .1, 0, z - .8, x - .02, 1.7, z + .8); for (const [dz, s] of [[-.35, .3], [0, .45], [.35, .25]]) { P.toru(K.mat(0xff9a20, { emissive: 0xff7010 }), x - .55, .1, z + dz, .2, 0, .5 + s, 6); } P.kast(0x3a2412, x - .8, 0, z - .6, x - .3, .14, z + .6); K.takista(x - 1.1, 0, z - 1.4, x, 2.2, z + 1.4); K.valgus(x - 1.4, 1, z, 0xff8a30, 8, 8); }
        for (const [x, z] of [[-3.4, -3.6], [3.4, -3.6], [8.4, -3.6], [8.2, -9.6]]) { laud(K, P, x, z, 2.4, .9, .76, 0x9a6a3a, 0x4a3020); for (const s of [-1, 1]) { pingp(K, P, x, z + s * .8, 2.4, 0x8a5a30, 0x4a3020); for (const d of [-.6, .6]) K.iste(x + d, z + s * .8, s > 0 ? PI : 0, { h: .46 }); } for (const d of [-.7, .3, .9]) { P.toru(0xd8a030, x + d, .76, z + (d > .5 ? .2 : -.2), .07, .08, .19, 7); P.toru(0xf6efdc, x + d, .95, z + (d > .5 ? .2 : -.2), .082, .082, .04, 7); } }
        P.kast(0x5a3820, -4.2, 0, -13.2, -.95, .35, -9.8); P.kast(0x5a3820, .95, 0, -13.2, 5, .35, -9.8); K.pind(-4.2, -13.2, -.95, -9.8, .35); K.pind(.95, -13.2, 5, -9.8, .35);
        P.pilt(AT, C.plakat, 3, 2.2, -13.18, 0, 2.8, 1.4); P.pilt(AT, C.nimi, -3, 2.9, -13.18, 0, 3.4, .72);
        for (const x of [-6, 6]) { P.toru(0x222220, x, 3.5, -6.5, .02, .02, 1.1, 4); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = a + PI / 4, px = x + Math.sin(a) * .9, pz = -6.5 + Math.cos(a) * .9, qx = x + Math.sin(b) * .9, qz = -6.5 + Math.cos(b) * .9; P.nel(0x4a3020, [px, 3.45, pz], [qx, 3.45, qz], [qx, 3.55, qz], [px, 3.55, pz]); P.nel(0x4a3020, [qx, 3.45, qz], [px, 3.45, pz], [px, 3.55, pz], [qx, 3.55, qz]); P.toru(0xf4eede, px, 3.55, pz, .04, .04, .2, 5); P.toru(K.mat(0xffd060, { emissive: 0xffa020 }), px, 3.75, pz, .05, 0, .13, 5); } }
        { P.toru(0x8a2a20, 3.6, .35, -11.6, .32, .32, .5, 10); P.toru(0xe8dcc0, 3.6, .85, -11.6, .33, .33, .04, 10); K.ring(3.6, -11.6, .35, .35, 1.2); }
        P.lopp(); K.valgus(-3, 3.6, -5, 0xffc070, 10, 18); K.valgus(3, 3.4, -10, 0xffa860, 9, 14);
        const ylle = K.inimene({ x: -11, z: -7, a: H2, pose: 'tootab', nimi: 'kõrtsmik Kaie', look: { top: 0x7a2a20, hair: 0x8a5a2a, female: 1, age: 44 }, jutt: ['pruun õlu on maja oma', 'seakõrv tuleb homme', 'kamin põleb, ära küünitle', 'bänd mängib kuni jaksab'] });
        const laulja = K.inimene({ x: -2.4, z: -11.2, y: .35, a: .1, nimi: 'torupillimees Priit', pose: 'tootab', look: { top: 0xd8d0bc, hair: 0xc08040, age: 38 }, jutt: ['kott täis, keel kuiv', 'soovilugu on üks õlu', 'naabrid on juba harjunud'] });
        K.inimene({ x: 2.3, z: -11.3, y: .35, a: -.1, nimi: 'trummar Eeva', pose: 'tootab', look: { top: 0x20303a, hair: 0x141414, female: 1, age: 26 }, jutt: ['löön ühe ja siis veel', 'kui ma peatun, jäädakse magama'] });
        K.inimene({ x: 9.4, z: -4.4, a: 0, nimi: 'Hillar lauast', pose: 'istub', look: { top: 0x3a5a3a, hair: 0x9a9a92, age: 58 }, jutt: ['siin on isegi tool palgist', 'ma tulin lõunale. eile', 'terviseks, ükskõik mis'] });
        K.tegu({ id: 'olu', x: -8.6, z: -7.6, r: 1.8, label: 'Osta maja õlu 4 €', fn: () => { const g = G(); if (g.who == 'habe') return g.say(ylle, 'sulle ainult viin', 2.4); if (ost(K, ylle, 'beer', 0, 4)) { g.say(ylle, K.pick(['kõlks', 'palgine pruun', 'vaht tasuta']), 2.2); if (!o.olu) { o.olu = 1; g.add(50, 'jõid Hansahoobis'); } } } });
        K.tegu({ id: 'viin', x: -8.6, z: -5.2, r: 1.5, label: 'Võta shott 3 €', fn: () => { const g = G(); if (ost(K, ylle, 'vodka', 0, 3, 0xe8f0f4, .03, .08)) g.say(ylle, 'põhjani', 2); } });
        K.tegu({ id: 'soovi', x: 0, z: -9, r: 1.8, label: 'Küsi soovilugu', fn: () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(laulja, ['ÕLU ON MU ARM JA OPEL MU HÄDA', 'LÄKS METSA KOLM MEEST, TULI KAKS', 'PALK PALGI PEALE, KANN KANNU KÕRVALE'][(n - 1) % 3], 3); if (n == 1) g.add(60, 'tellisid loo'); } });
        K.tegu({ id: 'tants', x: 0, z: -7, r: 1.8, label: 'Tantsi', fn: () => { const g = G(); for (const s of [0, 1.8]) hiljem(K, s, () => g.cheer?.(g.P)); if (!o.tants) { o.tants = 1; g.add(70, 'tantsisid kõrtsis'); } } });
        K.tegu({ id: 'kamin', x: 10.6, z: -10, r: 1.4, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['ai, soe', 'sokid võiks ka kuivatada', 'siia võiks jäädagi']), 2.2); G().varu.elu?.lahe(8); } });
      } }
    }, tapp: []
  });
}
