// Nissi Maarja kirik (1873), Riisipere: pale stone, one tall tower of 52.5 m with a sharp spire; inside coloured choir windows, pews, organ. Frame: +z west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xeeebe0, TU = 0x4a3020, KU = 0xc9a03a, KL = 0x2a3a46, KI = 0x8a8880;
  // the pen: flat triangles by colour, one mesh each at the end; outward is where the corners run counterclockwise
  const Pliiats = K => {
    const B = new Map(), kolm = (m, a, b, c) => { m = typeof m == 'number' ? K.mat(m) : m; let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = (i + .5) / n * PI * 2, b = (i + 1.5) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // walls of a rectangle
      plokk(m, x0, z0, x1, z1, y0, y1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); },
      // a saddle roof, ridge along z or x, the gables in the colour g
      viil(m, g, x0, z0, x1, z1, e, r, telg = 'z', o = .4) { const y = e - .1;
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(m, [x1 + o, y, z1 + .15], [x1 + o, y, z0 - .15], [c, r, z0 - .15], [c, r, z1 + .15]); nel(m, [x0 - o, y, z0 - .15], [x0 - o, y, z1 + .15], [c, r, z1 + .15], [c, r, z0 - .15]); kolm(g, [x0, e, z1], [x1, e, z1], [c, r, z1]); kolm(g, [x1, e, z0], [x0, e, z0], [c, r, z0]); }
        else { const c = (z0 + z1) / 2; nel(m, [x0 - .15, y, z1 + o], [x1 + .15, y, z1 + o], [x1 + .15, r, c], [x0 - .15, r, c]); nel(m, [x1 + .15, y, z0 - o], [x0 - .15, y, z0 - o], [x0 - .15, r, c], [x1 + .15, r, c]); kolm(g, [x1, e, z1], [x1, e, z0], [x1, r, c]); kolm(g, [x0, e, z0], [x0, e, z1], [x0, r, c]); } },
      // a hip roof
      kelp(m, x0, z0, x1, z1, e, r, o = .5) { const w = x1 - x0, d = z1 - z0, c = (x0 + x1) / 2, k = (z0 + z1) / 2, l = Math.abs(w - d) / 2, a = w >= d ? [c - l, r, k] : [c, r, k - l], b = w >= d ? [c + l, r, k] : [c, r, k + l], A = [x0 - o, e, z1 + o], B_ = [x1 + o, e, z1 + o], C = [x1 + o, e, z0 - o], D = [x0 - o, e, z0 - o];
        if (w >= d) { nel(m, A, B_, b, a); nel(m, C, D, a, b); kolm(m, B_, C, b); kolm(m, D, A, a); } else { nel(m, B_, C, a, b); nel(m, D, A, b, a); kolm(m, A, B_, b); kolm(m, C, D, a); } },
      // a flat arched shape on a wall that looks at a, d out of it
      kaar(m, x, y, z, a, w, h, d = .05, terav = 0) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; if (terav) l.push([w / 2, h - w * .8], [w * .32, h - w * .32], [0, h], [-w * .32, h - w * .32], [-w / 2, h - w * .8]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
        const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], o = p([0, h * .45]); for (let i = 0; i < l.length; i++) kolm(m, o, p(l[i]), p(l[(i + 1) % l.length])); },
      // a flat rectangle on such a wall
      lapp(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      aken(x, y, z, a, w, h, raam = VA, kaarjas = 0, klaas = KL) { const f = kaarjas ? P.kaar : P.lapp; f(raam, x, y - .12, z, a, w + .28, h + .26, .03); f(klaas, x, y, z, a, w, h, .06); P.lapp(raam, x, y, z, a, .07, h - (kaarjas ? w * .2 : 0), .08); P.lapp(raam, x, y + h * .55, z, a, w, .07, .085); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); const uv = []; for (let i = 0; i < q.length; i += 3) uv.push((q[i] + q[i + 2]) / 4, q[i + 1] / 4); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  const maaks = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // something to look at or do: the lines in turn, points the first time
  const vaata = (K, id, x, z, label, sonad, p, tegi, y = 0, r = 1.6, fx) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; if (fx) fx(n); g.say(g.P, sonad[(n - 1) % sonad.length], 2.6); if (n == 1 && p) g.add(p, tegi); } });
  // lettered boards, all in one picture
  let PILT;
  const silt = (K, P, i, list, x, y, z, a, w, h) => { PILT ||= K.tex(512, 64 * list.length, g => list.forEach((t, j) => { g.fillStyle = '#efe7d0'; g.fillRect(0, j * 64, 512, 64); g.strokeStyle = '#3a2418'; g.lineWidth = 6; g.strokeRect(3, j * 64 + 3, 506, 58); g.fillStyle = '#2a1a10'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 484); }));
    const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) + list.length - 1 - i) / list.length); const m = K.mesh(q, PILT, x + Math.sin(a) * .1, y, z + Math.cos(a) * .1); m.rotation.y = a; };
  // the stonework, one picture that repeats
  let MK;
  const kivid = (K, alus, toonid) => { if (MK) return MK; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; MK = K.tex(256, 256, g => { g.fillStyle = alus; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 20; while (x < 256) { const w = 14 + r() * 30; g.fillStyle = toonid[r() * toonid.length | 0]; g.fillRect(x, j * 16 + 1, w - 2, 14); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1, w - 2, 14); x += w; } } }); MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; return MK; };
  // a church or a hall inside: walls, board floor, a vault or a flat ceiling, windows in the long walls
  const saal = (K, P, o) => {
    const { x0, x1, z0, z1, h } = o, c = (x0 + x1) / 2, tk = K.takista, S = K.mat(o.sein, { emissive: new T.Color(o.sein).multiplyScalar(.22) });
    K.pind(x0, z0, x1, z1, 0); tk(x0 - .5, -1, z0 - .5, x0, 9, z1 + .5); tk(x1, -1, z0 - .5, x1 + .5, 9, z1 + .5); tk(x0, -1, z0 - .5, x1, 9, z0); tk(x0, -1, z1, x1, 9, z1 + .5);
    const n = Math.round((x1 - x0) / 1.1); for (let i = 0; i < n; i++) { const a = x0 + i * (x1 - x0) / n, b = x0 + (i + 1) * (x1 - x0) / n; P.nel(o.porand[i % 2], [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    P.nel(S, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(S, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]); P.nel(S, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(S, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]);
    const V = o.v ? 8 : 1, pv = i => { const q = PI - i / V * PI; return o.v ? [c + Math.cos(q) * (x1 - x0) / 2, h + Math.max(0, Math.sin(q)) * o.v] : [i ? x1 : x0, h]; };
    for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1); P.nel(o.lagi ?? S, [ax, ay, z1], [ax, ay, z0], [bx, by, z0], [bx, by, z1]); if (o.v) { P.kolm(S, [c, h, z0], [bx, by, z0], [ax, ay, z0]); P.kolm(S, [c, h, z1], [ax, ay, z1], [bx, by, z1]); }
      for (let z = z0 + 2; z < z1; z += 4.5) P.nel(o.serv, [ax, ay - .15, z - .12], [ax, ay - .15, z + .12], [bx, by - .15, z + .12], [bx, by - .15, z - .12]); }
    for (let z = z0 + 4; z < z1 - 2; z += 4.5) for (const [x, a] of [[x0 + .02, H2], [x1 - .02, -H2]]) P.aken(x, 1.6, z, a, 1.2, Math.min(3.6, h - 2.2), o.serv, 1, o.klaas ?? 0xdce6e8);
    K.valgus(c, h - .6, (z0 + z1) / 2, 0xfff0d4, 12, 30); K.valgus(c, h - 1.5, z0 + 3.5, 0xffe2b0, 8, 14);
  };
  // the leaves of a door inside, and the way out
  const valja = (K, P, x, z, a, w = 1.8, h = 2.9) => { P.kaar(VA, x, 0, z, a, w + .3, h + .15, .02); P.kaar(TU, x, 0, z, a, w, h, .04); P.lapp(KU, x, 1.1, z, a, .05, h - 1.3, .06); K.uks(x + Math.sin(a) * .3, z + Math.cos(a) * .3, a, { to: null, label: 'Mine välja', w: 2 }); };
  // candles one can light, the flames stay
  const kyynlad = (K, P, x, z, sonad) => { P.kast(0x2c2c30, x - .05, 0, z - .05, x + .05, 1, z + .05); P.kast(0x8a6a2a, x - .5, 1, z - .25, x + .5, 1.05, z + .25); for (let i = 0; i < 8; i++) P.toru(0xf4eede, x - .36 + (i % 4) * .24, 1.05, z - .11 + (i >> 2) * .22, .03, .03, .12 + (i % 3) * .04, 5); K.takista(x - .55, 0, z - .3, x + .55, 1.3, z + .3);
    const leek = new T.Mesh(new T.ConeGeometry(.045, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(x - .36, 1.3, z - .11); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
    K.tegu({ id: 'kuunal', x, z: z + .8, r: 1.4, label: 'Süüta küünal', fn: () => { const g = K.G; leek.visible = true; heli(K, 'sammud'); g.say(g.P, K.pick(sonad), 2.4); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid küünla'); } } }); };
  // pews in two blocks with a way up the middle, some to sit on
  const pingid = (K, c, z0, z1, lai, col) => { const l = [], rz = []; for (let z = z0; z <= z1; z += 1.7) rz.push(z); for (const z of rz) for (const s of [-1, 1]) l.push([c + s * (.8 + lai / 2), z, PI]); K.kobar('kirikupink', l, { w: lai, col }); for (const [s, i] of [[1, 1], [-1, 2], [1, rz.length - 2]]) K.iste(c + s * (.8 + lai / 4), rz[i], PI, { h: .45 }); };
  const orelimeeter = (K, x, z, org, sonad) => K.tegu({ id: 'orel', x, z, r: 1.6, label: 'Kuula orelit', fn: () => { const g = K.G, n = K.o.orel = (K.o.orel || 0) + 1; for (const s of [0, 3]) hiljem(K, s, () => heli(K, 'orel')); g.say(g.P, 'tsss... orel', 2); hiljem(K, 6.5, () => g.say(org, sonad[(n - 1) % sonad.length], 2.8)); if (n == 1) g.add(100, 'kuulasid orelit'); } });
  // an organ on its loft against the wall at z1
  const orel = (K, P, x0, x1, z1, gy, kol) => { const c = (x0 + x1) / 2; P.kast(kol, x0, gy - .25, z1 - 2.2, x1, gy, z1); P.kast(VA, x0, gy, z1 - 2.2, x1, gy + .8, z1 - 2.08); for (const x of [c - (x1 - x0) * .3, c + (x1 - x0) * .3]) { P.toru(kol, x, 0, z1 - 2, .14, .14, gy - .25, 8); K.ring(x, z1 - 2, .2, 0, gy); }
    for (const [dx, m, H] of [[-1.7, 6, 1.7], [0, 9, 2.4], [1.7, 6, 1.7]]) { P.kast(TU, c + dx - .75, gy, z1 - .8, c + dx + .75, gy + .8, z1 - .05); for (let i = 0; i < m; i++) { const q = i / (m - 1) - .5; P.toru(0xc4ccd2, c + dx + q * 1.3, gy + .8, z1 - .45, .09, .09, H * (1 - Math.abs(q) * .5), 6); } } };
  const KATUS = 0x6a3a30, MUST = 0x22201e, SERV = 0xe2ddcc;
  const kere = (P, m, det) => {
    P.plokk(m, -8.6, -12.5, 7.7, 15.9, -3, 10); P.viil(KATUS, m, -8.6, -12.5, 7.7, 15.9, 10, 17);
    P.plokk(m, -7, -18.5, 5.9, -12.5, -3, 8.5); P.viil(KATUS, m, -7, -18.5, 5.9, -12.5, 8.5, 14);
    const A = [[-7, -18.5], [-3.4, -22.2], [2.3, -22.2], [5.9, -18.5]]; for (let i = 0; i < 3; i++) { const [ax, az] = A[i + 1], [bx, bz] = A[i]; P.nel(m, [ax, -3, az], [bx, -3, bz], [bx, 8.5, bz], [ax, 8.5, az]); P.kolm(KATUS, [ax, 8.5, az], [bx, 8.5, bz], [-.5, 12, -18.5]); }
    // the tower, 52 and a half metres with the cross
    const cx = -.4, cz = 18.6; P.plokk(m, -4.6, 15.6, 3.8, 21.6, -3, 26); P.viil(KATUS, m, -4.6, 15.6, 3.8, 21.6, 26, 30, 'z', .2); P.viil(KATUS, m, -4.6, 15.6, 3.8, 21.6, 26, 30, 'x', .2);
    P.toru(m, cx, 26, cz, 3.1, 3.1, 7); P.toru(SERV, cx, 33, cz, 3.45, 3.45, .4); P.toru(KATUS, cx, 33.4, cz, 3.2, .1, 16.6); P.toru(KU, cx, 49.8, cz, .35, .35, .6); P.kast(KU, cx - .09, 50.3, cz - .09, cx + .09, 52.5, cz + .09); P.kast(KU, cx - .09, 51.4, cz - .7, cx + .09, 51.62, cz + .7);
    if (!det) return;
    for (const y of [12, 20, 25.6]) P.kast(SERV, -4.8, y, 15.4, 4, y + .35, 21.8);
    for (let i = 0; i < 8; i++) { const a = (i + 1) / 8 * PI * 2; P.kaar(MUST, cx + Math.sin(a) * 2.87, 28.6, cz + Math.cos(a) * 2.87, a, 1, 3.2, .06, 1); }
    for (const [x, z, a] of [[cx, 21.6, 0], [-4.6, 18.6, -H2], [3.8, 18.6, H2]]) { P.aken(x, 13.5, z, a, 1.6, 4.6, SERV, 1); P.kaar(SERV, x, 21.4, z, a, 2.4, 2.4, .05); P.kaar(VA, x, 21.7, z, a, 1.8, 1.8, .09); }
    for (const z of [-9, -3, 3, 9]) { P.aken(-8.6, 2.2, z, -H2, 1.5, 5.6, SERV, 1); P.aken(7.7, 2.2, z, H2, 1.5, 5.6, SERV, 1); }
    for (const z of [-12, -6, 0, 6, 12]) for (const [x, q] of [[-8.6, -1], [7.7, 1]]) { P.kast(m, x + Math.min(0, q * .8), -1, z - .45, x + Math.max(0, q * .8), 7.5, z + .45); P.kast(SERV, x + Math.min(0, q * .9), 7.5, z - .5, x + Math.max(0, q * .9), 7.9, z + .5); }
    for (const [x, a] of [[-7, -H2], [5.9, H2]]) P.aken(x, 2, -15.5, a, 1.3, 4.4, SERV, 1);
    P.aken(-.5, 2.4, -22.2, PI, 1.4, 4.6, SERV, 1, 0x3a4a7a);
  };
  const seinad = K => { for (const [x0, z0, x1, z1] of [[-9.3, -12.5, 8.4, 15.9], [-7, -18.5, 5.9, -12.5], [-5, -22, 4, -18.5], [-4.6, 15.6, 3.8, 21.6]]) K.takista(x0, -4, z0, x1, 20, z1); };
  const KM = K => kivid(K, '#d8d4c4', ['#bdb8a6', '#cac5b4', '#aca798', '#d0cbbc']);
  Koht({
    id: 'nissi_kirik', nimi: 'Nissi kirik', x: -24265.8, z: 36266.7, a: -1.266, r: 45, kaugus: 800, etak: [9229], takso: [-24213, 36272, -1.6],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), y = Math.min(.3, maa(-.4, 22.2)); kere(P, KM(K), 1); seinad(K);
      P.kaar(SERV, -.4, y, 21.6, 0, 3.4, 4.8, .06, 1); P.kaar(TU, -.4, y, 21.6, 0, 2.2, 3.8, .12, 1); P.lapp(MUST, -.4, y, 21.6, 0, .06, 2.4, .14);
      K.pind(-2, 21.6, 1.2, 23, (x, z) => Math.max(maa(x, z), y)); K.uks(-.4, 21.95, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.4, y });
      silt(K, P, 0, ['NISSI MAARJA KIRIK'], 2.5, y + 2, 21.6, 0, 1.9, .24);
      vaata(K, 'torn', 7, 27, 'Vaata torni', ['viiskümmend meetrit, hull', 'paistab üle terve Riisipere', 'üks torn, aga korralik'], 30, 'vaatasid Nissi torni', maa(7, 27), 2.4);
      vaata(K, 'vaikus', 10.5, 6, 'Kuula vaikust', ['ainult tuul', 'isegi Kerb on vait', 'hea koht mõelda'], 20, 'seisid korra vait', maa(10.5, 6), 2);
      K.pind(32, 0, 32.1, .1, maa);
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0xc8c3b2, 0); P.lopp(); },
    sees: { saal: { h: 13, tee(K) {
      const P = Pliiats(K), c = -.45;
      saal(K, P, { x0: -7.8, x1: 6.9, z0: -17.5, z1: 14.5, h: 7, v: 3.6, sein: 0xf1ede0, serv: 0xb8ae98, porand: [0x70604e, 0x68584a] });
      P.nel(0x2a4a6a, [c - .7, .012, 11.5], [c + .7, .012, 11.5], [c + .7, .012, -12.5], [c - .7, .012, -12.5]);
      // the choir: two coloured windows and the cross between
      for (const [x, k, k2] of [[c - 3, 0x3a5a9a, 0xd8a83a], [c + 3, 0xa83a3a, 0x4a8a5a]]) { P.aken(x, 1.8, -17.48, 0, 1.4, 4.4, KU, 1, k); P.lapp(k2, x, 3.1, -17.48, 0, .6, 1.3, .1); P.toru(0xe8c8a8, x, 4.4, -17.3, .14, .1, .3, 6); }
      P.kast(VA, c - 1.3, 0, -16.2, c + 1.3, 1.05, -15.4); K.takista(c - 1.4, 0, -17.5, c + 1.4, 1.3, -15.3);
      P.kast(TU, c - .11, 1.4, -17.45, c + .11, 4.8, -17.3); P.kast(TU, c - 1, 3.6, -17.45, c + 1, 3.82, -17.3);
      for (const s of [-1, 1]) { P.toru(KU, c + s * .9, 1.05, -15.8, .08, .04, .35, 6); P.toru(0xffe9a0, c + s * .9, 1.4, -15.8, .05, 0, .16, 5); P.toru(0x8a6a4a, c + s * 1.9, 0, -15, .22, .18, .5, 8); P.toru(0x4a7a3a, c + s * 1.9, .5, -15, .35, 0, .9, 7); K.ring(c + s * 1.9, -15, .3, 0, 1.4); }
      pingid(K, c, -10, 8.3, 4.6, 0xc8bca0); orel(K, P, -7.8, 6.9, 14.5, 3.6, 0x8a7a60); valja(K, P, c, 14.48, PI);
      kyynlad(K, P, -6.2, -13.5, ['vaikne soov', 'et opel käima läheks', 'emale mõeldes']);
      const n = K.inimene({ x: 4, z: 10, a: -2.6, nimi: 'proua Helvi', pose: 'seisab', jutt: ['tulge aga, uks on lahti', 'aknaid vaadake ka', 'kirik on jahe, pange nööbid kinni', 'väljas on kivimüür, ärge istuge'], look: { top: 0x4a5a6a, hair: 0xd8d8d8, glasses: 1, female: 1, age: 72 } });
      orelimeeter(K, c + .8, 10.4, n, ['see käib südamesse', 'vanaisa mängis sama lugu', 'aplausi siin ei tehta']);
      vaata(K, 'aknad', c - 2.4, -13.6, 'Vaata vitraaže', ['valgus tuleb värviliselt', 'sinine ja punane', 'ei ole telekas, aga hea'], 40, 'vaatasid vitraaže');
      P.lopp();
    } } }, tapp: []
  });
}
