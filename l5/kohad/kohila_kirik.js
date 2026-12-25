// Kohila (Angerja) Orthodox church (1901): red brick with white bands, green onion domes, a belfry over the porch; inside the wall of icons and candles. Frame: +z west.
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
      viil(m, g, x0, z0, x1, z1, e, r, telg = 'z', o = .4) { const y = e - .1, ox = telg == 'z' ? o : .15, oz = telg == 'z' ? .15 : o; nel(m, [x0 - ox, y, z0 - oz], [x1 + ox, y, z0 - oz], [x1 + ox, y, z1 + oz], [x0 - ox, y, z1 + oz]);
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(m, [x1 + o, y, z1 + .15], [x1 + o, y, z0 - .15], [c, r, z0 - .15], [c, r, z1 + .15]); nel(m, [x0 - o, y, z0 - .15], [x0 - o, y, z1 + .15], [c, r, z1 + .15], [c, r, z0 - .15]); kolm(g, [x0, e, z1], [x1, e, z1], [c, r, z1]); kolm(g, [x1, e, z0], [x0, e, z0], [c, r, z0]); }
        else { const c = (z0 + z1) / 2; nel(m, [x0 - .15, y, z1 + o], [x1 + .15, y, z1 + o], [x1 + .15, r, c], [x0 - .15, r, c]); nel(m, [x1 + .15, y, z0 - o], [x0 - .15, y, z0 - o], [x0 - .15, r, c], [x1 + .15, r, c]); kolm(g, [x1, e, z1], [x1, e, z0], [x1, r, c]); kolm(g, [x0, e, z0], [x0, e, z1], [x0, r, c]); } },
      // a hip roof
      kelp(m, x0, z0, x1, z1, e, r, o = .5) { const w = x1 - x0, d = z1 - z0, c = (x0 + x1) / 2, k = (z0 + z1) / 2, l = Math.abs(w - d) / 2, a = w >= d ? [c - l, r, k] : [c, r, k - l], b = w >= d ? [c + l, r, k] : [c, r, k + l], A = [x0 - o, e, z1 + o], B_ = [x1 + o, e, z1 + o], C = [x1 + o, e, z0 - o], D = [x0 - o, e, z0 - o]; nel(m, D, C, B_, A);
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
  const PUNA = 0xb8704e, KATUS = 0x3f6a54, MUST = 0x22201e;
  const sibul = (P, x, y, z, r) => { P.toru(VA, x, y, z, r * .7, r * .7, r * .9, 10); let yy = y + r * .9; for (const [a, b, h] of [[.7, 1.05, .55], [1.05, .85, .55], [.85, .35, .55], [.35, .06, .6]]) { P.toru(KATUS, x, yy, z, r * a, r * b, r * h, 10); yy += r * h; } P.kast(KU, x - .05, yy - .1, z - .05, x + .05, yy + 1.1, z + .05); P.kast(KU, x - .35, yy + .6, z - .04, x + .35, yy + .72, z + .04); };
  const kere = (P, m, det) => {
    P.plokk(m, -5, -12.5, 5.1, 1.2, -3, 8); P.kelp(KATUS, -5, -12.5, 5.1, 1.2, 8, 11.5);
    P.plokk(m, -3.3, -14.7, 3.4, -12.5, -3, 6); P.kelp(KATUS, -3.3, -14.7, 3.4, -12.5, 6, 7.6, .25);
    P.plokk(m, -3.7, 1.1, 3.6, 6.1, -3, 6); P.viil(KATUS, m, -3.7, 1.1, 3.6, 6.1, 6, 8.6);
    P.toru(m, 0, 9.5, -5.6, 2.3, 2.3, 4, 8); sibul(P, 0, 13.5, -5.6, 2.2);
    P.plokk(m, -5.5, 6, 5, 11.9, -3, 7); P.kelp(KATUS, -5.5, 6, 5, 11.9, 7, 8.6, .25);
    P.plokk(m, -2.9, 6.1, 2.4, 11.6, 7, 15); P.toru(m, -.25, 15, 8.85, 2.5, 2.5, 3, 8); P.toru(KATUS, -.25, 18, 8.85, 2.9, .5, 5, 8); sibul(P, -.25, 22.6, 8.85, .9);
    P.plokk(m, -2.1, 11.9, 1.5, 15.4, -3, 4); P.viil(KATUS, m, -2.1, 11.9, 1.5, 15.4, 4, 5.8, 'z', .25);
    if (!det) return;
    for (const [x0, z0, x1, z1, h] of [[-5, -12.5, 5.1, 1.2, 8], [-5.5, 6, 5, 11.9, 7], [-2.9, 6.1, 2.4, 11.6, 15], [-3.7, 1.1, 3.6, 6.1, 6]]) P.kast(VA, x0 - .15, h - .35, z0 - .15, x1 + .15, h, z1 + .15);
    for (const z of [-10, -5.6, -1.2]) { P.aken(-5, 1.8, z, -H2, 1.1, 3.8, VA, 1); P.aken(5.1, 1.8, z, H2, 1.1, 3.8, VA, 1); }
    for (const [x, a] of [[-5.5, -H2], [5, H2]]) P.aken(x, 1.8, 9, a, 1, 3, VA, 1);
    for (const [x, z, a] of [[-.25, 11.6, 0], [-2.9, 8.85, -H2], [2.4, 8.85, H2], [-.25, 6.1, PI]]) { P.kaar(VA, x, 10.8, z, a, 2, 3.2, .04); P.kaar(MUST, x, 11, z, a, 1.5, 2.8, .08); }
    for (let i = 0; i < 8; i++) { const a = (i + 1) / 8 * PI * 2; P.kaar(VA, Math.sin(a) * 2.13, 10.3, -5.6 + Math.cos(a) * 2.13, a, .8, 2.3, .04); P.kaar(KL, Math.sin(a) * 2.13, 10.45, -5.6 + Math.cos(a) * 2.13, a, .5, 2, .08); }
    P.aken(-4, 1.8, 11.9, 0, .9, 2.8, VA, 1); P.aken(3.5, 1.8, 11.9, 0, .9, 2.8, VA, 1);
  };
  const seinad = K => { for (const [x0, z0, x1, z1] of [[-5, -12.5, 5.1, 1.2], [-3.3, -14.7, 3.4, -12.5], [-3.7, 1.1, 3.6, 6.1], [-5.5, 6, 5, 11.9], [-2.1, 11.9, 1.5, 15.4]]) K.takista(x0, -4, z0, x1, 20, z1); };
  const KM = K => kivid(K, '#d0a088', ['#b06048', '#a85a42', '#bc6e52', '#9c5440']);
  Koht({
    id: 'kohila_kirik', nimi: 'Kohila kirik', x: 1711.2, z: 28767.4, a: -2.255, r: 36, kaugus: 600, etak: [35896], takso: [1689, 28746, .8],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), y = Math.min(.3, maa(-.3, 16)); kere(P, KM(K), 1); seinad(K);
      P.kaar(VA, -.3, y, 15.4, 0, 2.4, 3.5, .05); P.kaar(TU, -.3, y, 15.4, 0, 1.7, 3, .1); P.lapp(MUST, -.3, y, 15.4, 0, .06, 2.1, .12);
      K.pind(-1.6, 15.4, 1, 16.8, (x, z) => Math.max(maa(x, z), y)); K.uks(-.3, 15.75, 0, { to: 'saal', label: 'Astu kirikusse', w: 2, y });
      silt(K, P, 0, ['KOHILA KIRIK'], -1.55, y + 2, 15.4, 0, .95, .2);
      vaata(K, 'kupl', 9, 4, 'Vaata kupleid', ['rohelised sibulad', 'kuldsed ristid otsas', 'üks suur, teine väike'], 30, 'vaatasid kupleid', maa(9, 4), 2.4);
      vaata(K, 'muur', -8, -5, 'Vaata telliseid', ['punane tellis, valge serv', 'sada aastat ja veel', 'siin hoiti vahepeal kaupa'], 20, 'vaatasid telliseid', maa(-8, -5), 2);
      K.pind(20, 0, 20.1, .1, maa);
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0xb06a4e, 0); P.lopp(); },
    sees: { saal: { h: 10, tee(K) {
      const P = Pliiats(K), G = () => K.G;
      saal(K, P, { x0: -4.6, x1: 4.7, z0: -12, z1: 11, h: 5.6, v: 2.4, sein: 0xf4ecd8, serv: 0xb8924a, porand: [0x8a5a3a, 0x80522f] });
      // the wall of icons with its middle doors
      P.kast(VA, -4.6, 0, -8.1, 4.7, 3.8, -7.9); P.kast(KU, -4.6, 3.8, -8.15, 4.7, 4, -7.85); K.takista(-4.6, 0, -8.2, 4.7, 4, -7.8);
      P.kaar(KU, 0, 0, -7.9, 0, 1.7, 3.3, .03); for (const s of [-1, 1]) P.lapp(0x8a6a2a, s * .38, .1, -7.9, 0, .66, 2.3, .06);
      for (const x of [-3.6, -2.2, 2.3, 3.7]) { P.lapp(KU, x, 1, -7.9, 0, 1, 1.6, .04); P.lapp([0x7a2a2a, 0x2a4a7a][x * x > 8 ? 0 : 1], x, 1.1, -7.9, 0, .8, 1.4, .06); P.kaar(KU, x, 1.9, -7.9, 0, .48, .48, .08); P.kaar(0xd8a878, x, 2, -7.9, 0, .24, .28, .1); }
      for (let i = -3; i <= 3; i++) { P.lapp(KU, i * 1.2, 2.85, -7.9, 0, .7, .8, .04); P.lapp([0x2a5a4a, 0x7a3a2a][i & 1], i * 1.2, 2.93, -7.9, 0, .52, .64, .06); }
      P.toru(KU, 0, 3.9, -8, .06, .06, .9, 4); P.kast(KU, -.3, 4.45, -8.04, .3, 4.55, -7.96);
      // rug, candle stands, benches by the walls
      P.nel(0x8a2a2a, [-1, .012, 8], [1, .012, 8], [1, .012, -7.6], [-1, .012, -7.6]);
      for (const x of [-2.4, 2.4]) { P.toru(KU, x, 0, -6.4, .25, .08, .2, 8); P.toru(KU, x, .2, -6.4, .05, .05, .8, 6); P.toru(KU, x, 1, -6.4, .3, .35, .06, 10); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; P.toru(0xf0d890, x + Math.sin(a) * .24, 1.06, -6.4 + Math.cos(a) * .24, .015, .015, .2, 4); P.toru(0xffb040, x + Math.sin(a) * .24, 1.26, -6.4 + Math.cos(a) * .24, .03, 0, .09, 4); } K.ring(x, -6.4, .35, 0, 1.3); }
      for (const [x, a] of [[-4.25, H2], [4.35, -H2]]) for (const z of [0, 4]) { K.asi('pink', x, z, a, {}); K.iste(x, z, a, { h: .45 }); }
      P.toru(KU, 0, 6.2, -2, .03, .03, 1.8, 4); P.toru(KU, 0, 5.7, -2, .9, .9, .1, 12); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * .85, 5.8, -2 + Math.cos(a) * .85, .04, .02, .22, 4); }
      valja(K, P, 0, 10.98, PI);
      kyynlad(K, P, -3.4, -5, ['terviseks, päriselt', 'rahu kõigile', 'et jalg haiget ei teeks']);
      const m = K.inimene({ x: 3.2, z: 7, a: -2.5, nimi: 'tädi Vera', pose: 'seisab', jutt: ['siin seistakse, mitte ei istuta', 'torni saab muuseumiööl', 'küünal enne, jutt pärast', 'ukse kõrval on pink väsinule'], look: { top: 0x3a2a4a, hair: 0x6a5a50, female: 1, age: 64 } });
      vaata(K, 'ikoon', 0, -6.6, 'Vaata ikoone', ['kuld läigib küünla valgel', 'nad kõik vaatavad sind', 'Kak võtab mütsi maha'], 40, 'vaatasid ikoone');
      K.tegu({ id: 'kellad', x: -2.5, z: 8, r: 1.5, label: 'Küsi kellamängu', fn: () => { const g = G(); g.say(g.P, 'kas kella saab v', 2); hiljem(K, 2, () => { g.say(m, 'korra, ja viisakalt', 2.4); for (const s of [0, .9, 1.8, 2.7]) hiljem(K, s, () => heli(K, 'klirin')); }); if (!K.o.kell) { K.o.kell = 1; g.add(70, 'kuulasid kirikukella'); } } });
      P.lopp();
    } } }, tapp: []
  });
}
