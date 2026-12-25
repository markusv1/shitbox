// Hageri Lambertuse kirik (1892): rubble stone and red brick by turns, round arches, a tall west tower; inside the old carved altar, pulpit, organ. Frame: +z west (the tower door).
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
  const PUNA = 0x9a4a36, KATUS = 0x46544e;
  const kere = (P, m, det) => {
    P.plokk(m, -12.3, -11, 13, 4.2, -3, 9); P.viil(KATUS, m, -12.3, -11, 13, 4.2, 9, 15, 'x');
    P.plokk(m, -7.2, 4, 7.9, 16.7, -3, 9); P.viil(KATUS, m, -7.2, 4, 7.9, 16.7, 9, 15);
    P.plokk(m, -10.9, -19.4, 11, -11, -3, 7); P.kelp(KATUS, -10.9, -19.4, 11, -11, 7, 11);
    const A = [[-7.2, -19.4], [-3.2, -23.6], [2.8, -23.6], [6.9, -19.4]]; for (let i = 0; i < 3; i++) { const [ax, az] = A[i + 1], [bx, bz] = A[i]; P.nel(m, [ax, -3, az], [bx, -3, bz], [bx, 7, bz], [ax, 7, az]); P.kolm(KATUS, [ax, 7, az], [bx, 7, bz], [0, 10.5, -19.4]); }
    // the tower: square, four little gables, eight-sided top
    P.plokk(m, -3.3, 16.6, 4.2, 23.6, -3, 21); const cx = .45, cz = 20.1;
    P.viil(KATUS, m, -3.3, 16.6, 4.2, 23.6, 21, 24.5, 'z', .2); P.viil(KATUS, m, -3.3, 16.6, 4.2, 23.6, 21, 24.5, 'x', .2);
    P.toru(m, cx, 21, cz, 2.7, 2.7, 5); P.toru(PUNA, cx, 26, cz, 3, 3, .35); P.toru(KATUS, cx, 26.35, cz, 2.9, .1, 8.5); P.kast(KU, cx - .09, 34.6, cz - .09, cx + .09, 36.4, cz + .09); P.kast(KU, cx - .09, 35.5, cz - .6, cx + .09, 35.72, cz + .6);
    if (!det) return;
    // red brick: corners, bands, window frames
    for (const [x0, z0, x1, z1, h] of [[-12.3, -11, 13, 4.2, 9], [-7.2, 4, 7.9, 16.7, 9], [-3.3, 16.6, 4.2, 23.6, 21]]) { for (const x of [x0, x1]) for (const z of [z0, z1]) P.kast(PUNA, x - .3, -.2, z - .3, x + .3, h, z + .3); P.kast(PUNA, x0 - .15, h - .45, z0 - .15, x1 + .15, h - .05, z1 + .15); }
    for (const z of [7, 10.5, 14]) { P.aken(-7.2, 2, z, -H2, 1.3, 4.2, PUNA, 1); P.aken(7.9, 2, z, H2, 1.3, 4.2, PUNA, 1); }
    for (const [x, a] of [[-12.3, -H2], [13, H2]]) { for (const z of [-7.4, .6]) P.aken(x, 2, z, a, 1.3, 4.2, PUNA, 1); P.kaar(PUNA, x, 9.6, -3.4, a, 2.4, 2.4, .05); P.kaar(KL, x, 9.9, -3.4, a, 1.8, 1.8, .09); }
    for (const [x, a] of [[-10.9, -H2], [11, H2]]) P.aken(x, 1.8, -15.2, a, 1.2, 3.4, PUNA, 1);
    for (const x of [-9, 9]) P.aken(x, 1.8, -19.4, PI, 1.2, 3.4, PUNA, 1);
    for (const [x, z, a, w] of [[cx, 23.6, 0], [-3.3, 20.1, -H2], [4.2, 20.1, H2], [cx, 16.6, PI]]) { for (const q of [-.8, .8]) P.kaar(MUST, x + q * Math.cos(a), 16.5, z - q * Math.sin(a), a, 1.1, 2.8, .06); P.kaar(PUNA, x, 11.5, z, a, 2, 2.2, .04); P.kaar(VA, x, 11.8, z, a, 1.4, 1.5, .08); }
  };
  const MUST = 0x22201e;
  const seinad = K => { for (const [x0, z0, x1, z1] of [[-12.3, -11, 13, 4.2], [-7.2, 4, 7.9, 16.7], [-10.9, -19.4, 11, -11], [-6, -23.3, 5.6, -19.4], [-3.3, 16.6, 4.2, 23.6]]) K.takista(x0, -4, z0, x1, 20, z1); };
  const KM = K => kivid(K, '#b9b0a0', ['#8d867a', '#a39a8a', '#77726a', '#9c9284', '#a08074']);
  Koht({
    id: 'hageri_kirik', nimi: 'Hageri kirik', x: -4737.5, z: 30082, a: -1.473, r: 45, kaugus: 600, etak: [741317], takso: [-4783, 30092, -2.72],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), y = Math.min(.3, maa(.45, 24.2)); kere(P, KM(K), 1); seinad(K);
      P.kaar(PUNA, .45, y, 23.6, 0, 3.2, 4.4, .06); P.kaar(TU, .45, y, 23.6, 0, 2.2, 3.6, .12); P.lapp(MUST, .45, y, 23.6, 0, .06, 2.6, .14);
      K.pind(-1.2, 23.6, 2.1, 25, (x, z) => Math.max(maa(x, z), y)); K.uks(.45, 23.95, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.4, y });
      silt(K, P, 0, ['HAGERI KIRIK'], 3.2, y + 2, 23.6, 0, 1.7, .26);
      vaata(K, 'kivid', 9.5, 12, 'Vaata müüri', ['kivi ja tellis vaheldumisi', 'keegi ladus seda käsitsi', 'Kak arvab, et lego'], 30, 'vaatasid müüri', maa(9.5, 12), 2);
      vaata(K, 'torn', 6, 27, 'Vaata torni', ['torn üle terve küla', 'kuke asemel on rist', 'kael jääb kangeks'], 20, 'vaatasid torni', maa(6, 27), 2.4);
      K.pind(30, 0, 30.1, .1, maa);
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0x9c9486, 0); P.lopp(); },
    sees: { saal: { h: 12, tee(K) {
      const P = Pliiats(K), G = () => K.G;
      saal(K, P, { x0: -6.6, x1: 7.2, z0: -18, z1: 15, h: 6.2, v: 3.2, sein: 0xeee6d6, serv: PUNA, porand: [0x8d6b48, 0x82613f] });
      const c = .3; P.lapp(0x7a2a28, c, .012, 0, 0, .01, .01); P.nel(0x7a2a28, [c - .7, .012, 12], [c + .7, .012, 12], [c + .7, .012, -13], [c - .7, .012, -13]);
      // the old carved altar: a dark wall with gilded figures
      P.kast(VA, c - 1.4, 0, -16.6, c + 1.4, 1.05, -15.8); K.takista(c - 1.5, 0, -18, c + 1.5, 1.3, -15.7);
      P.kast(TU, c - 2.4, 0, -17.9, c + 2.4, 4.8, -17.6); P.kast(KU, c - 2.6, 4.8, -17.9, c + 2.6, 5.1, -17.4); P.kolm(KU, [c - 1.2, 5.1, -17.55], [c + 1.2, 5.1, -17.55], [c, 6.4, -17.55]);
      for (const s of [-1, 1]) { P.toru(KU, c + s * 2, 1.1, -17.4, .15, .12, 3.7, 8); P.toru(KU, c + s * .95, 1.6, -17.45, .28, .12, 1.5, 6); P.toru(0xe8c8a8, c + s * .95, 3.1, -17.45, .17, .12, .34, 6); P.toru(KU, c + s * .95, 1.05, -16.2, .08, .04, .35, 6); P.toru(0xffe9a0, c + s * .95, 1.4, -16.2, .05, 0, .16, 5); }
      P.kast(VA, c - .08, 2, -17.58, c + .08, 4.4, -17.5); P.kast(VA, c - .7, 3.5, -17.58, c + .7, 3.66, -17.5); P.toru(0xe8c8a8, c, 3.66, -17.48, .15, .1, .3, 6);
      // pulpit
      P.toru(TU, -4.6, 0, -11, .25, .2, 1.4, 8); P.toru(TU, -4.6, 1.4, -11, .8, .8, 1.1, 8); P.toru(KU, -4.6, 2.5, -11, .9, .9, .1, 8); K.ring(-4.6, -11, .85, 0, 4);
      pingid(K, c, -10, 8.5, 3.8, 0x8a6a4a); orel(K, P, -6.6, 7.2, 15, 3.4, TU); valja(K, P, c, 14.98, PI);
      kyynlad(K, P, 5.8, -13, ['vanaisale', 'et keegi ei kaoks ära', 'et Boge jõuaks koju']);
      const k = K.inimene({ x: -3.4, z: 10, a: 2.6, nimi: 'köster Endel', pose: 'seisab', jutt: ['uks käib raskelt, nagu peab', 'altar on vanem kui teie auto', 'küünal on seal nurgas', 'mütsid peast, palun'], look: { top: 0x33333c, hair: 0xb0b0b0, age: 66 } });
      orelimeeter(K, 1.2, 10.6, k, ['ilus v', 'see toru seal on uus', 'järgmine lugu on pühapäeval']);
      vaata(K, 'altar', c, -14.6, 'Vaata altarit', ['puust ja kullaga', 'keegi nikerdas neid aastaid', 'nad vaatavad otse sisse'], 40, 'vaatasid vana altarit');
      vaata(K, 'kants', -3.4, -11.2, 'Vaata kantslit', ['siit räägiti pikad jutud', 'üles ei roni', 'Torja mahuks vaevu'], 20, 'vaatasid kantslit');
      P.lopp();
    } } }, tapp: []
  });
}
