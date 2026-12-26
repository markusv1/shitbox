// Tohisoo mõis in Kohila: the two-floor manor house with its porch, one hall inside, the park and a footbridge over the Keila river. Frame: the middle of the house, +z south.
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
  // a room or a hall inside: walls, board floor, a vault or a flat ceiling, windows in the long walls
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
  const SEIN = 0xe9e2cc, VALGE = 0xf8f6ee, KATUS = 0x5a3a34, KIVI = 0x948f84, PUU = 0x8a6a44;
  Koht({
    id: 'kohila_keskus', nimi: 'Tohisoo mõis ja park', x: 1764.7, z: 29796.7, a: 0, r: 60, kaugus: 500, etak: [523503], takso: [1779, 29821, -2.47],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), y = Math.min(.4, maa(0, 13.4));
      // two floors, hip roofs, the middle stands out on both sides
      for (const [x0, z0, x1, z1, h, r] of [[-22, -6.5, -15.2, 12.6, 7.8, 11], [-15.2, -6.8, 16, 10, 7.8, 11.5], [16, -8, 22, 10.5, 7.8, 11], [-6.2, -12.6, 4.4, 10, 8.6, 12], [-3, 9, 3.2, 12.4, 8.6, 11]]) { P.plokk(SEIN, x0, z0, x1, z1, -3, h); P.kelp(KATUS, x0, z0, x1, z1, h, r); P.kast(VALGE, x0 - .2, h - .35, z0 - .2, x1 + .2, h, z1 + .2); P.kast(KIVI, x0 - .1, -3, z0 - .1, x1 + .1, .7, z1 + .1); K.takista(x0, -5, z0, x1, h, z1); }
      const rida = (x0, x1, n, z, a) => { for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n; P.aken(x, 1.4, z, a, 1.2, 2.1, VALGE); P.aken(x, 4.8, z, a, 1.2, 2, VALGE); } };
      rida(-21.6, -15.6, 2, 12.6, 0); rida(-14.8, -3.4, 4, 10, 0); rida(3.6, 15.6, 4, 10, 0); rida(16.4, 21.6, 2, 10.5, 0); rida(-21.6, -6.6, 5, -6.8, PI); rida(4.8, 15.6, 4, -6.8, PI); rida(-5.8, 4, 3, -12.6, PI);
      for (const [x, a] of [[-22, -H2], [22, H2]]) for (const z of [-3, 2, 7]) { P.aken(x, 1.4, z, a, 1.2, 2.1, VALGE); P.aken(x, 4.8, z, a, 1.2, 2, VALGE); }
      for (const x of [-1.8, 2]) P.aken(x, 4.8, 12.4, 0, 1, 2.2, VALGE, 1);
      // the porch: two columns and a balcony over the door
      for (const x of [-2.4, 2.6]) { const q = maa(x, 14.2); P.toru(VALGE, x, q - .2, 14.2, .24, .2, 3.9 - q, 10); K.ring(x, 14.2, .28, q - 1, 4); }
      P.kast(VALGE, -2.9, 3.7, 12.4, 3.1, 4.1, 14.6); for (let x = -2.8; x <= 3; x += .48) P.kast(VALGE, x - .05, 4.1, 14.45, x + .05, 4.8, 14.55); P.kast(VALGE, -2.9, 4.8, 14.4, 3.1, 4.92, 14.6);
      P.lapp(VALGE, .1, y, 12.4, 0, 2.2, 3.2, .04); P.lapp(TU, .1, y, 12.4, 0, 1.7, 3, .08); P.lapp(VALGE, .1, y, 12.4, 0, .07, 2.2, .1);
      K.pind(-1.6, 12.4, 1.8, 14, (x, z) => Math.max(maa(x, z), y)); K.uks(.1, 12.75, 0, { to: 'saal', label: 'Astu mõisa', w: 2.2, y });
      silt(K, P, 0, ['TOHISOO MÕIS'], .1, 3.9, 14.6, 0, 2.6, .32);
      // the park: benches, a board, the path to the footbridge
      for (const [x, z, a] of [[-10, 19, 0], [11, 19, 0], [28, -20, -H2]]) { const q = maa(x, z); K.asi('pink', x, z, a, { y: q }); K.iste(x, z, a, { h: .45, y: q }); }
      vaata(K, 'park', -16, 18, 'Imetle parki', ['vanad puud, päris vanad', 'muru on niidetud. keegi viitsib', 'siin ei karju'], 30, 'imetlesid parki', maa(-16, 18), 2);
      // the footbridge over the river, a little arched
      const BX = 163.3, za = -72, zb = -33, ya = maa(BX, za), yb = maa(BX, zb), h = z => { const q = Math.max(0, Math.min(1, (z - za) / (zb - za))); return ya + (yb - ya) * q + Math.sin(q * PI) * .9 + .06; };
      for (let z = za; z < zb - .01; z += 1) { const a = h(z), b = h(z + 1); P.nel(PUU, [BX - 1.2, b, z + 1], [BX + 1.2, b, z + 1], [BX + 1.2, a, z], [BX - 1.2, a, z]); P.nel(TU, [BX - 1.2, a - .12, z], [BX + 1.2, a - .12, z], [BX + 1.2, b - .12, z + 1], [BX - 1.2, b - .12, z + 1]);
        for (const s of [-1.2, 1.2]) { P.kast(TU, BX + s - .06, a - .1, z, BX + s + .06, a + 1.05, z + .12); for (const [d, yy] of [[.05, .95], [.03, .5]]) { P.nel(PUU, [BX + s + d, a + yy, z], [BX + s + d, a + yy + .1, z], [BX + s + d, b + yy + .1, z + 1], [BX + s + d, b + yy, z + 1]); P.nel(PUU, [BX + s - d, b + yy, z + 1], [BX + s - d, b + yy + .1, z + 1], [BX + s - d, a + yy + .1, z], [BX + s - d, a + yy, z]); } } }
      for (const z of [-60, -53, -46]) for (const s of [-1, 1]) P.kast(TU, BX + s - .18, maa(BX + s, z) - .5, z - .18, BX + s + .18, h(z), z + .18);
      for (const s of [-1.2, 1.2]) for (let z = za; z < zb; z += 3) K.takista(BX + s - .08, h(z) - .5, z, BX + s + .08, h(z) + 1.1, z + 3);
      K.pind(BX - 1.2, za, BX + 1.2, zb, (x, z) => h(z));
      vaata(K, 'sild', BX, -51, 'Vaata jõge', ['Keila jõgi läheb oma teed', 'seal all ujus midagi', 'Kak tahab alla hüpata. ei', 'münti siia ei viska, siia istud'], 50, 'ületasid jõe jala', h(-51), 1.6);
      K.pind(30, 0, 30.1, .1, maa);
      P.lopp();
    },
    sees: { saal: { h: 6, tee(K) {
      const P = Pliiats(K), G = () => K.G;
      saal(K, P, { x0: -6, x1: 6.2, z0: -5.5, z1: 8, h: 4.2, sein: 0xd8c8a0, serv: 0xf0ead8, porand: [0x9a7048, 0x8c643e], klaas: 0xcfe4ee });
      P.nel(0x7a2f34, [-3, .012, 5], [3, .012, 5], [3, .012, -2], [-3, .012, -2]);
      // the fireplace, the piano, a long table for the courses
      P.kast(VALGE, -1.3, 0, -5.45, 1.3, 1.6, -4.9); P.kast(0x22201e, -.7, .1, -4.93, .7, 1, -4.88); P.kast(VALGE, -1.5, 1.6, -5.45, 1.5, 1.75, -4.75); K.takista(-1.5, 0, -5.5, 1.5, 1.8, -4.75);
      const tuli = new T.Mesh(new T.ConeGeometry(.25, .5, 6), new T.MeshBasicMaterial({ color: 0xff9030 })); tuli.position.set(0, .35, -4.84); tuli.scale.z = .2; K.g.add(tuli); K.lahti(tuli); K.tick((dt, t) => tuli.scale.y = 1 + Math.sin(t * 6) * .15);
      P.kast(TU, -1.6, 2.2, -5.48, -.4, 3.6, -5.42); P.kast(0x5a7a5a, -1.48, 2.32, -5.45, -.52, 3.48, -5.39); P.kast(KU, .5, 2.2, -5.48, 1.5, 3.4, -5.42); P.kast(0x4a5a7a, .62, 2.32, -5.45, 1.38, 3.28, -5.39);
      P.kast(0x1c1816, 3.8, .6, -5.2, 5.8, 1.25, -4.4); P.kast(VA, 3.95, .72, -4.42, 5.65, .8, -4.2); for (const x of [3.9, 5.6]) P.kast(0x1c1816, x, 0, -4.5, x + .1, .6, -4.4); K.takista(3.8, 0, -5.3, 5.8, 1.3, -4.2);
      P.kast(PUU, -1.2, .72, -.6, 1.2, .8, 3.6); for (const x of [-1.05, .95]) for (const z of [-.45, 3.35]) P.kast(TU, x, 0, z, x + .1, .72, z + .1); K.takista(-1.2, 0, -.6, 1.2, .85, 3.6);
      for (const z of [0, 1.5, 3]) for (const s of [-1, 1]) { K.asi('tool', s * 1.75, z, -s * H2, {}); if (z != 1.5) K.iste(s * 1.75, z, -s * H2, { h: .46 }); }
      valja(K, P, .1, 7.98, PI, 1.7, 2.8);
      const m = K.inimene({ x: -3.6, z: -2.6, a: .6, nimi: 'majahoidja Tiiu', pose: 'seisab', jutt: ['mõis põles ja ehitati uuesti', 'täna koolitust pole, istuge', 'kamin on päris, puud minu', 'jõe peal on sild, käige ära'], look: { top: 0x3a5a5a, hair: 0xb0a090, female: 1, age: 57 } });
      vaata(K, 'klaver', 4.8, -3.4, 'Mängi klaverit', ['plink plonk', 'see oli peaaegu lugu', 'klaver palub rahu'], 40, 'mängisid mõisa klaverit', 0, 1.4, () => { heli(K, 'klirin'); hiljem(K, .4, () => heli(K, 'klirin')); });
      vaata(K, 'kamin', 0, -4, 'Soojenda käsi', ['mmm, soe', 'nagu härra kohe', 'sokid võiks ka kuivatada'], 30, 'soojendasid mõisas käsi');
      K.tegu({ id: 'tee', x: 0, z: 4.4, r: 1.3, label: 'Võta teed', fn: () => { const g = G(), n = K.o.tee = (K.o.tee || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['pärnaõie tee. tore', 'keeksi ka v', 'koolituse parim osa'][(n - 1) % 3], 2.4); if (n == 1) { g.add(40, 'jõid mõisas teed'); hiljem(K, 2.6, () => g.say(m, 'tass tagasi ka', 2.2)); } } });
      P.lopp();
    } } }, tapp: []
  });
}
