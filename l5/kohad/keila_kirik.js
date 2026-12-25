// Keila Miikaeli kirik: grey limestone, a long nave under red tiles, a three-sided east end, the tall west tower with four gables, pinnacles, a dark octagonal spire and the four evangelists; old graves to the north, inside a renaissance altar, coats of arms and the organ. Frame: +z west, +x south, the middle of the house in the map.
{
  const MUUR = ['#8f8b82', '#b9b4a8', '#a8a397', '#c4bfb2'], PAAS = 1, TERAV = true, KATUS = 0x8e3f32, RAAM = 0xd9d2bf, DOOR = '#4a2a1c', LAUD = '#c9b490', KIRI = 'Au olgu Jumalale kõrges', SILT = 'EELK KEILA KOGUDUS';
  const T = THREE, PI = Math.PI, H2 = PI / 2, KU = 0xc9a03a, VA = 0xeeebe0, TU = 0x3f2818, MU = 0x26221e;
  // the pen: triangles by material, one mesh each at the end
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = PI / n) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 160), uks: cell(64, 0, 96, 160), vit: [0, 1, 2].map(i => cell(160 + i * 64, 0, 64, 160)), maal: cell(352, 0, 128, 160), hele: cell(0, 256, 64, 160), laud: cell(64, 256, 128, 128), kiri: cell(0, 160, 512, 44), tahvel: cell(192, 256, 64, 88), silt: cell(0, 208, 512, 44) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#d8d2c0', 0, 0, 64, 160); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) F(['#2f4250', '#3d5564', '#4a6474'][(i + j * 2) % 3], 5 + i * 19, 5 + j * 14, 16, 12); F('#d8d2c0', 0, 78, 64, 4);
      F(DOOR, 64, 0, 96, 160); F('#1c100a', 111, 0, 2, 160); for (const x of [72, 120]) for (const y of [10, 62, 114]) { F('rgba(0,0,0,.28)', x, y, 32, 40); F('rgba(255,255,255,.1)', x + 4, y + 4, 24, 32); } F('#111', 103, 86, 5, 7); F('#111', 116, 86, 5, 7);
      for (let k = 0; k < 3; k++) { const X = 160 + k * 64; F('#3a3f44', X, 0, 64, 160); for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) F(['#d9a53a', '#3f74a8', '#b8483a', '#5a8a52', '#e8dcb4', '#7a5a96'][(r() * 6) | 0], X + 3 + i * 15, 3 + j * 13, 12.5, 11); F('#f1e6c4', X + 28, 34, 8, 90); F('#f1e6c4', X + 12, 58, 40, 8); }
      // the painting over the altar: a cross against an evening sky
      { const q = g.createLinearGradient(0, 0, 0, 160); q.addColorStop(0, '#232b4c'); q.addColorStop(.62, '#b8774a'); q.addColorStop(1, '#382a20'); F(q, 352, 0, 128, 160); F('#2c1a10', 412, 22, 9, 122); F('#2c1a10', 386, 48, 60, 9); g.fillStyle = 'rgba(255,224,150,.3)'; g.beginPath(); g.arc(416, 50, 30, 0, 7); g.fill(); g.fillStyle = '#2c4a6e'; g.beginPath(); g.moveTo(392, 108); g.lineTo(374, 150); g.lineTo(408, 150); g.fill(); g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(444, 112); g.lineTo(428, 150); g.lineTo(462, 150); g.fill(); F('#2a1c14', 352, 144, 128, 16); }
      F('#f1ebda', 0, 160, 512, 44); t(KIRI, 256, 184, 500, 30, '#7a5c24');
      F('#33231a', 0, 208, 512, 44); t(SILT, 256, 232, 500, 28, '#f0dca0');
      F('#c9c3b0', 0, 256, 64, 160); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) F(['#fbf3d4', '#e4eef2', '#f6e8c0', '#dce8d8'][(i * 2 + j) % 4], 5 + i * 19, 261 + j * 14, 16, 12);
      F(LAUD, 64, 256, 128, 128); for (let i = 0; i < 8; i++) F('rgba(60,35,10,.28)', 64 + i * 16, 256, 1.5, 128);
      F('#2a1a10', 192, 256, 64, 88); F('#f1ebda', 196, 260, 56, 80); ['LAULUD', '23', '141', '5'].forEach((q, i) => t(q, 224, 272 + i * 19, 50, i ? 17 : 11, '#1d1a16'));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
    // the wall: blocks of stone, or old plaster with a few stains
    MK = K.tex(256, 256, g => {
      g.fillStyle = MUUR[0]; g.fillRect(0, 0, 256, 256);
      if (PAAS) for (let j = 0; j < 20; j++) { let x = -r() * 20; while (x < 256) { const w = 16 + r() * 34, c = MUUR[1 + (r() * 3 | 0)]; g.fillStyle = c; g.fillRect(x, j * 12.8 + .8, w - 1.6, 11.4); if (x + w > 256) g.fillRect(x - 256, j * 12.8 + .8, w - 1.6, 11.4); x += w; } }
      else for (let i = 0; i < 420; i++) { g.globalAlpha = .12 + r() * .18; g.fillStyle = MUUR[1 + (r() * 3 | 0)]; const x = r() * 244, y = r() * 248; g.fillRect(x, y, 3 + r() * 12, 2 + r() * 7); g.globalAlpha = 1; }
    });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  // flat arched shape standing on a wall that looks at a, d out of it; terav: pointed
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05, terav = TERAV) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]];
    if (terav) l.push([w / 2, h - w * .8], [w * .34, h - w * .34], [0, h], [-w * .34, h - w * .34], [-w / 2, h - w * .8]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const aken = (P, x, y, z, a, w, h, u = C.aken, raam = RAAM) => { kaar(P, raam, null, x, y - .18, z, a, w + .42, h + .42, .03); kaar(P, MA, u, x, y, z, a, w, h, .12); };
  const ketas = (P, m, x, y, z, a, r, d, n = 12) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < n; i++) { const A = i / n * PI * 2, B = (i + 1) / n * PI * 2; P.kolm(m, p(0, 0), p(Math.cos(A) * r, Math.sin(A) * r), p(Math.cos(B) * r, Math.sin(B) * r)); } };
  const rist = (P, x, y, z, h, m = 0x2c2c30) => { P.kast(m, x - .08, y, z - .08, x + .08, y + h, z + .08); P.kast(m, x - h * .3, y + h * .62, z - .07, x + h * .3, y + h * .74, z + .07); };
  const uvq = (a, b, c, d) => { const w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 4, v = a[1] / 4, h = (d[1] - a[1]) / 4; return [[0, v], [w, v], [w, v + h], [0, v + h]]; };
  const sein = (P, x0, z0, x1, z1, y0, y1, m = MK) => { const a = [x0, y0, z0], b = [x1, y0, z1], c = [x1, y1, z1], d = [x0, y1, z0]; P.nel(m, a, b, c, d, uvq(a, b, c, d)); }; // seen from where x0 -> x1 runs to the right
  const plokk = (P, x0, z0, x1, z1, y0, y1, m = MK) => { sein(P, x0, z1, x1, z1, y0, y1, m); sein(P, x1, z0, x0, z0, y0, y1, m); sein(P, x1, z1, x1, z0, y0, y1, m); sein(P, x0, z0, x0, z1, y0, y1, m); };
  // a house part with a saddle roof, the ridge along z (or x)
  const hoone = (P, x0, z0, x1, z1, e, r, m, telg = 'z', kat = KATUS) => {
    plokk(P, x0, z0, x1, z1, -3, e, m); if (m === MK) P.kast(RAAM, x0 - .14, e - .22, z0 - .14, x1 + .14, e, z1 + .14);
    const o = .4, y = e - .12;
    if (telg == 'z') { const c = (x0 + x1) / 2; P.nel(kat, [x1 + o, y, z1 + .2], [x1 + o, y, z0 - .2], [c, r, z0 - .2], [c, r, z1 + .2]); P.nel(kat, [x0 - o, y, z0 - .2], [x0 - o, y, z1 + .2], [c, r, z1 + .2], [c, r, z0 - .2]); P.kolm(m, [x0, e, z1], [x1, e, z1], [c, r, z1], [[0, 0], [(x1 - x0) / 4, 0], [(x1 - x0) / 8, (r - e) / 4]]); P.kolm(m, [x1, e, z0], [x0, e, z0], [c, r, z0], [[0, 0], [(x1 - x0) / 4, 0], [(x1 - x0) / 8, (r - e) / 4]]); }
    else { const c = (z0 + z1) / 2; P.nel(kat, [x0 - .2, y, z1 + o], [x1 + .2, y, z1 + o], [x1 + .2, r, c], [x0 - .2, r, c]); P.nel(kat, [x1 + .2, y, z0 - o], [x0 - .2, y, z0 - o], [x0 - .2, r, c], [x1 + .2, r, c]); P.kolm(m, [x1, e, z1], [x1, e, z0], [x1, r, c], [[0, 0], [(z1 - z0) / 4, 0], [(z1 - z0) / 8, (r - e) / 4]]); P.kolm(m, [x0, e, z0], [x0, e, z1], [x0, r, c], [[0, 0], [(z1 - z0) / 4, 0], [(z1 - z0) / 8, (r - e) / 4]]); }
  };
  // the many-sided east end: points from the north corner round to the south one, the roof runs up to the middle of the wall it leans on
  const apsiid = (P, pts, e, r, m) => { const a = pts[0], b = pts[pts.length - 1], tipp = [(a[0] + b[0]) / 2, r, (a[1] + b[1]) / 2]; for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; sein(P, ax, az, bx, bz, -3, e, m); P.kolm(KATUS, [ax, e - .05, az], [bx, e - .05, bz], tipp); } };
  // windows spread along a wall: kylg 'l' south (+x), 'p' north, 'ida', 'laas'
  const rida = (P, kylg, koht, a0, a1, n, y, w, h) => { for (let i = 0; i < n; i++) { const t = a0 + (a1 - a0) * (i + .5) / n; kylg == 'l' ? aken(P, koht, y, t, H2, w, h) : kylg == 'p' ? aken(P, koht, y, t, -H2, w, h) : aken(P, t, y, koht, kylg == 'ida' ? PI : 0, w, h); } };
  // the four faces of a tower: fn(x, z, a)
  const kylgi = (x0, z0, x1, z1, fn) => { const x = (x0 + x1) / 2, z = (z0 + z1) / 2; fn(x, z1, 0, x1 - x0); fn(x1, z, H2, z1 - z0); fn(x, z0, PI, x1 - x0); fn(x0, z, -H2, z1 - z0); };
  // the outer door: a frame of two arches and the leaves
  const portaal = (P, x, y, z, a, w = 2.2, h = 3.4) => { kaar(P, RAAM, null, x, y, z, a, w + 1, h + .55, .04); kaar(P, 0x8a8378, null, x, y, z, a, w + .5, h + .28, .09); kaar(P, MA, C.uks, x, y, z, a, w, h, .15); };
  const kukk = (P, x, y, z) => { P.toru(KU, x, y, z, .1, .45, .4, 8); P.toru(KU, x, y + .4, z, .45, .08, .4, 8); P.kast(KU, x - .03, y + .7, z - .03, x + .03, y + 1.3, z + .03); P.kast(KU, x - .5, y + 1.3, z - .03, x + .35, y + 1.7, z + .03); P.kast(KU, x + .2, y + 1.7, z - .03, x + .45, y + 2.05, z + .03); P.kolm(KU, [x - .5, y + 1.5, z + .03], [x - .95, y + 2.05, z + .03], [x - .3, y + 1.7, z + .03]); P.kolm(KU, [x - .5, y + 1.5, z - .03], [x - .3, y + 1.7, z - .03], [x - .95, y + 2.05, z - .03]); };
  const G_ = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const maaks = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const paevaks = K => { let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .7; } }); };
  // a gravestone, a flat slab or a ring cross, on the ground; it stands in the way
  const haud = (K, P, maa, x, z, liik) => { const y = maa(x, z) - .1; if (liik == 'ring') { const m = 0x8d8a80; P.kast(m, x - .12, y, z - .07, x + .12, y + .75, z + .07); ketas(P, m, x, y + 1.05, z, 0, .4, .07); ketas(P, m, x, y + 1.05, z, PI, .4, .07); for (const a of [0, PI]) { const d = a ? -.08 : .08; P.kast(0x5c5a52, x - .05, y + .72, z + d - .005, x + .05, y + 1.38, z + d + .005); P.kast(0x5c5a52, x - .33, y + 1, z + d - .006, x + .33, y + 1.1, z + d + .006); } } else if (liik == 'plaat') { P.kast(0x99958a, x - .45, y, z - .9, x + .45, y + .24, z + .9); P.kast(0x6f6c63, x - .04, y + .24, z - .6, x + .04, y + .25, z + .4); P.kast(0x6f6c63, x - .25, y + .24, z - .35, x + .25, y + .251, z - .27); } else rist(P, x, y, z, 1.25); K.takista(x - .45, y - 1, z - (liik == 'plaat' ? .9 : .12), x + .45, y + (liik == 'plaat' ? .3 : 1.4), z + (liik == 'plaat' ? .9 : .12)); };
  // inside: the hall. o: cx middle, w half width, z0 east end, z1 west end, h wall height, v vault rise, sammas pillar offset or 0, post pillar z list, uks 'l' = the door in the south wall at uz
  const saal = (K, P, o) => {
    const { cx, w, z0, z1, h } = o, x0 = cx - w, x1 = cx + w, tk = (a, b, c, d, e = 0, f = 9) => K.takista(a, e, b, c, f, d), nel = P.nel, SE = K.mat(o.sein, { emissive: new T.Color(o.sein).multiplyScalar(.16) }), KUP = o.lagi ?? SE;
    tk(x0 - .5, z0 - .5, x0, z1 + .5); tk(x1, z0 - .5, x1 + .5, z1 + .5); tk(x0, z0 - .5, x1, z0); tk(x0, z1, x1, z1 + .5);
    K.pind(x0, z0 + 5.6, x1, z1, 0); K.pind(x0, z0, x1, z0 + 5.6, (x, z) => z < z0 + 5 ? .34 : .17);
    const n = Math.round(w * 2 / 1.2); for (let i = 0; i < n; i++) { const a = x0 + i * w * 2 / n, b = x0 + (i + 1) * w * 2 / n; nel(o.porand[i % 2], [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    nel(o.vaip, [cx - .75, .012, z1 - .6], [cx + .75, .012, z1 - .6], [cx + .75, .012, z0 + 5.6], [cx - .75, .012, z0 + 5.6]);
    for (const [z, y, d] of [[z0 + 5.6, .17, .6], [z0 + 5, .34, 5]]) { nel(0xb9b2a2, [x0, y, z], [x1, y, z], [x1, y, z - d], [x0, y, z - d]); nel(0x948e80, [x0, y - .17, z], [x1, y - .17, z], [x1, y, z], [x0, y, z]); }
    nel(SE, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); nel(SE, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    nel(SE, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); nel(SE, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]);
    // the vault: across the width in eight strips, ribs or beams at every bay
    const V = 8, pv = i => { const q = PI - i / V * PI; return [cx + Math.cos(q) * w, h + Math.pow(Math.max(0, Math.sin(q)), o.terav ? .65 : 1) * o.v]; }, bays = Math.round((z1 - z0) / 6.2), bl = (z1 - z0) / bays;
    for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1); for (let j = 0; j < bays; j++) { const a = z0 + j * bl, b = a + bl; nel(KUP, [ax, ay, b], [ax, ay, a], [bx, by, a], [bx, by, b], o.lagi ? C.laud : undefined); } P.kolm(SE, [cx, h, z0], [bx, by, z0], [ax, ay, z0]); P.kolm(SE, [cx, h, z1], [ax, ay, z1], [bx, by, z1]); for (let j = 0; j <= bays; j++) { const z = Math.min(z1 - .15, Math.max(z0 + .15, z0 + j * bl)); nel(o.serv, [ax, ay - .2, z - .14], [ax, ay - .2, z + .14], [bx, by - .2, z + .14], [bx, by - .2, z - .14]); } }
    for (const [zz, s] of [[z0 + .02, 1], [z1 - .02, -1]]) for (const x of [x0, x1]) P.kast(o.serv, Math.min(x, x + (x < cx ? .2 : -.2)), 0, zz - .02, Math.max(x, x + (x < cx ? .2 : -.2)), h, zz + .02);
    // tall windows in both long walls, the door wall skips its own
    for (let j = 0; j < bays; j++) { const z = z0 + (j + .5) * bl; if (j == 0 && bays > 4) continue; for (const [x, a] of [[x0 + .02, H2], [x1 - .02, -H2]]) { if (o.uks == 'l' && x > cx && Math.abs(z - o.uz) < 3) continue; aken(P, x, 2.2, z, a, 1.3, Math.min(5, h - 2.4), o.vitraaz && j % 2 ? C.vit[j % 3] : C.hele, o.serv); } }
    for (const s of [-1, 1]) aken(P, cx + s * (w - 1.7), 2.4, z0 + .02, 0, 1.3, Math.min(5, h - 1.6), C.vit[s > 0 ? 0 : 1], o.serv);
    if (o.sammas) for (const s of [-1, 1]) for (const z of o.post) { const x = cx + s * o.sammas; P.toru(SE, x, .4, z, .36, .32, h - 1, 10); P.toru(o.serv, x, 0, z, .52, .42, .42, 8); P.toru(o.serv, x, h - .6, z, .34, .62, .6, 8); P.toru(SE, x, h, z, .3, .24, Math.sin(Math.acos(o.sammas / w)) * o.v * .9, 6); K.ring(x, z, .45, 0, 9); }
    // pews in two blocks, a few to sit on
    const lai = (o.sammas ? o.sammas - .5 : w - .9) - .9, px = .9 + lai / 2, pink = [], rz = [];
    for (let z = z0 + 9; z < z1 - 5.2; z += 1.9) rz.push(z);
    for (const z of rz) for (const s of [-1, 1]) if (!(o.uks == 'l' && s > 0 && Math.abs(z - o.uz) < 2)) pink.push([cx + s * px, z, PI]);
    K.kobar('kirikupink', pink, { w: lai, col: o.pink });
    for (const [s, i] of [[1, 0], [-1, 2], [1, 3], [-1, rz.length - 1]]) if (rz[i] !== undefined && !(o.uks == 'l' && s > 0 && Math.abs(rz[i] - o.uz) < 2)) K.iste(cx + s * (px - lai / 4), rz[i], PI, { h: .45 });
    // the organ on its loft above the west end
    const gy = Math.min(3.9, h - 2.6), gz = z1 - 2.6;
    P.kast(o.serv, x0, gy - .3, gz, x1, gy, z1); P.kast(o.rinn ?? 0xe6e0d0, x0, gy, gz, x1, gy + .85, gz + .12); P.kast(TU, x0, gy + .85, gz - .05, x1, gy + .97, gz + .18);
    for (const x of [cx - w * .55, cx + w * .55]) { P.toru(o.serv, x, 0, gz + .15, .16, .16, gy - .3, 8); K.ring(x, gz + .15, .2, 0, gy); }
    for (const [dx, pw, ph, m] of [[0, 2.3, 2.9, 9], [-2.5, 1.7, 2.2, 7], [2.5, 1.7, 2.2, 7]]) { const H = Math.min(ph, h + o.v * .6 - gy - 1.2); for (let i = 0; i < m; i++) { const q = i / (m - 1) - .5, x = cx + dx + q * (pw - .3); P.toru(0xc4ccd2, x, gy + .9, z1 - .7, .1, .1, H * (1 - Math.abs(q) * .45), 6); } P.kast(o.orel, cx + dx - pw / 2, gy, z1 - 1, cx + dx + pw / 2, gy + .9, z1 - .02); P.kast(o.orel, cx + dx - pw / 2 - .08, gy + .9, z1 - .8, cx + dx - pw / 2 + .06, gy + H + 1.1, z1 - .5); P.kast(o.orel, cx + dx + pw / 2 - .06, gy + .9, z1 - .8, cx + dx + pw / 2 + .08, gy + H + 1.1, z1 - .5); P.kast(KU, cx + dx - pw / 2 - .12, gy + H + 1.1, z1 - 1, cx + dx + pw / 2 + .12, gy + H + 1.32, z1 - .45); }
    // chandeliers
    for (const z of [z0 + 9, z1 - 9]) { const y = h - 1.4; P.toru(0x8a6a2a, cx, y + .5, z, .03, .03, o.v + .9, 4); P.toru(KU, cx, y - .3, z, .08, .3, .5, 8); P.toru(KU, cx, y + .2, z, .3, .06, .4, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = cx + Math.sin(a), Z = z + Math.cos(a); P.toru(KU, X, y, Z, .04, .12, .08, 5); P.toru(0xfff2c8, X, y + .08, Z, .04, .015, .3, 4); } }
    // altar table and rail
    P.kast(0xf4f1e8, cx - 1.3, .34, z0 + 1.4, cx + 1.3, 1.34, z0 + 2.2); P.kast(o.kate, cx - .5, .55, z0 + 2.2, cx + .5, 1.36, z0 + 2.23); rist(P, cx, .9, z0 + 2.25, .4, KU); tk(cx - 1.4, z0, cx + 1.4, z0 + 2.3);
    for (const s of [-1, 1]) { P.toru(KU, cx + s, 1.34, z0 + 1.8, .09, .04, .35, 6); P.toru(0xffe9a0, cx + s, 1.69, z0 + 1.8, .05, 0, .16, 5); const a = cx + s * 1.3, b = cx + s * Math.min(4.4, w - 1.2); for (let x = 0; x < Math.abs(b - a); x += .5) P.toru(0xe8e2d0, a + s * x, .34, z0 + 4.2, .06, .05, .72, 5); P.kast(TU, Math.min(a, b), 1.06, z0 + 4.1, Math.max(a, b), 1.16, z0 + 4.3); tk(Math.min(a, b), z0 + 4.1, Math.max(a, b), z0 + 4.3, 0, 1.3); }
    P.kast(TU, cx - 3, .34, z0 + .05, cx + 3, 1.6, z0 + .5); tk(cx - 3, z0, cx + 3, z0 + .55);
    P.nel(MA, [cx - w * .62, h + .05, z0 + .06], [cx + w * .62, h + .05, z0 + .06], [cx + w * .62, h + .05 + w * .106, z0 + .06], [cx - w * .62, h + .05 + w * .106, z0 + .06], C.kiri);
    // hymn boards
    for (const [x, a] of [[x0 + .04, H2], [x1 - .04, -H2]]) kaar(P, MA, C.tahvel, x, 1.7, z0 + 7, a, .7, .95, 0, false);
    // the way out
    const UK = (x, z, a) => { aken(P, x - Math.sin(a) * .28, 0, z - Math.cos(a) * .28, a, 2, 3.1, C.uks, o.serv); K.uks(x, z, a, { to: null, label: 'Mine välja', w: 2.2 }); };
    o.uks == 'l' ? UK(x1 - .3, o.uz, -H2) : UK(cx, z1 - .3, PI);
    K.valgus(cx, h - .5, (z0 + z1) / 2, 0xfff0d4, 13, 28); K.valgus(cx, h - 1.5, z0 + 4, 0xffe6bc, 9, 15); K.valgus(cx, 2.6, z1 - 3.5, 0xffdca8, 3, 9);
  };
  // the altar wall: a painting between columns, pediment, cross; tipp 2 = a second tier and wings
  const altar = (P, cx, z0, o) => {
    const z = z0 + .5, m = o.puit, s2 = o.sambad;
    P.kast(m, cx - 1.9, 1.6, z0 + .05, cx + 1.9, 5, z); P.nel(MA, [cx - 1.05, 2, z + .02], [cx + 1.05, 2, z + .02], [cx + 1.05, 4.65, z + .02], [cx - 1.05, 4.65, z + .02], C.maal);
    for (const s of [-1, 1]) { for (const d of [1.3, 1.72]) { P.toru(s2, cx + s * d, 1.6, z + .12, .13, .11, 3.2, 8); P.toru(KU, cx + s * d, 4.8, z + .12, .13, .22, .22, 8); P.toru(KU, cx + s * d, 1.6, z + .12, .2, .14, .2, 8); } P.toru(KU, cx + s * 2.15, 2.4, z0 + .3, .05, .4, 1.4, 5); P.toru(KU, cx + s * 1.8, 5.35, z0 + .3, .25, .04, .7, 6); }
    P.kast(KU, cx - 2.1, 5.02, z0 + .05, cx + 2.1, 5.35, z + .2);
    if (o.tipp == 2) { P.kast(m, cx - 1, 5.35, z0 + .05, cx + 1, 6.7, z); ketas(P, KU, cx, 6.05, z, 0, .55, .03); ketas(P, 0xf4ecd0, cx, 6.05, z, 0, .32, .05); for (const s of [-1, 1]) { P.toru(s2, cx + s * .8, 5.35, z + .1, .09, .08, 1.35, 6); P.toru(KU, cx + s * 1.35, 5.35, z0 + .35, .22, .05, .9, 6); P.kast(m, cx + s * 2.2 - .35, 1.6, z0 + .05, cx + s * 2.2 + .35, 3.9, z0 + .25); ketas(P, KU, cx + s * 2.2, 4.1, z0 + .25, 0, .35, .02); } P.kast(KU, cx - 1.2, 6.7, z0 + .05, cx + 1.2, 6.95, z + .1); }
    const y = o.tipp == 2 ? 6.95 : 5.35; P.kolm(KU, [cx - 1.1, y, z], [cx + 1.1, y, z], [cx, y + .8, z]); rist(P, cx, y + .7, z - .1, .9, KU);
  };
  const kantsel = (K, P, x, z, m) => { P.toru(m, x, 0, z, .3, .24, 1.6, 8); P.toru(KU, x, 1.35, z, .3, .9, .5, 8); P.toru(m, x, 1.85, z, .9, .9, 1, 8); P.toru(KU, x, 2.85, z, 1, 1, .09, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, x + Math.sin(a) * .88, 1.85, z + Math.cos(a) * .88, .05, .05, 1, 5); } P.toru(m, x, 4.5, z, 1.05, 1.05, .22, 8); P.toru(KU, x, 4.72, z, .85, .06, .65, 8); P.kast(m, x - .2, 2.9, z - .8, x + .2, 4.5, z - .68); K.ring(x, z, .95, 0, 5); };
  // candles one can light, the flame stays
  const kyynlad = (K, P, x, z, sonad) => { P.kast(0x2c2c30, x - .05, 0, z - .05, x + .05, 1, z + .05); P.kast(0x2c2c30, x - .55, 1, z - .28, x + .55, 1.05, z + .28); for (let i = 0; i < 8; i++) P.toru(0xf4eede, x - .4 + (i % 4) * .27, 1.05, z - .13 + (i >> 2) * .26, .032, .032, .13 + (i % 3) * .04, 5); K.takista(x - .6, 0, z - .32, x + .6, 1.3, z + .32);
    const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(x - .4, 1.3, z - .13); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
    K.tegu({ id: 'kuunal', x, z: z + .75, r: 1.5, label: 'Süüta küünal', fn: () => { const g = K.G; leek.visible = true; heli(K, 'sammud'); g.say(g.P, K.pick(sonad), 2.4); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid küünla'); } } }); };
  // ask for the organ: it plays, the organist says something after
  const orelinupp = (K, x, z, org, sonad) => K.tegu({ id: 'orel', x, z, r: 1.6, label: 'Kuula orelit', fn: () => { const g = K.G, n = K.o.orel = (K.o.orel || 0) + 1; for (const s of [0, 3.2]) hiljem(K, s, () => heli(K, 'orel')); g.say(g.P, 'tsss... orel', 2); hiljem(K, 7, () => g.say(org, sonad[(n - 1) % sonad.length], 2.8)); if (n == 1) g.add(120, 'kuulasid orelit lõpuni'); } });
  // a thing to look at or do: says the lines in turn, points the first time
  const vaata = (K, id, x, z, label, sonad, punktid, jarel, r = 1.6) => K.tegu({ id, x, z, r, y: K.valine ? K.valine(x, z) : 0, label, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; g.say(g.P, sonad[(n - 1) % sonad.length], 2.6); if (n == 1 && punktid) g.add(punktid, jarel); } });
  const seinad = K => { for (const [x0, z0, x1, z1, h] of [[-6.4, -7, 9.5, 21.2, 9], [-10.6, -16.8, -4.8, -7, 4], [-4.8, -17.5, 8.1, -7, 9], [-4, -20.5, 7, -17.5, 9], [-1.8, -22.9, 4.7, -20.5, 9], [-3.3, 21.2, 6.2, 29.1, 28]]) K.takista(x0, -4, z0, x1, h, z1); };
  const TORN = 0x343c3a;
  const kere = (P, lahe) => {
    const m = lahe ? MK : 0xb6b1a4;
    hoone(P, -6.4, -7, 9.5, 21.2, 8, 16.5, m); hoone(P, -4.8, -17.5, 8.1, -7, 7.5, 14.5, m); hoone(P, -10.6, -16.8, -4.8, -7.2, 3.6, 5.8, m);
    apsiid(P, [[8.1, -17.5], [4.7, -22.7], [-1.8, -22.9], [-4.8, -17.5]], 7.5, 13.5, m);
    // the tower: shaft, a gable on every side, pinnacles on the corners, the spire
    plokk(P, -3.3, 21.2, 6.2, 29.1, -3, 28, m);
    const cx = 1.45, cz = 25.15;
    P.toru(TORN, cx, 28.3, cz, 4.7, 0, 18.5, 8);
    kylgi(-3.3, 21.2, 6.2, 29.1, (x, z, a, w) => { const c = Math.cos(a), s = Math.sin(a), p = (i, y, d) => [x + i * c + d * s, y, z - i * s + d * c]; P.kolm(lahe ? MK : m, p(-w / 2, 28, 0), p(w / 2, 28, 0), p(0, 33.5, 0), [[0, 0], [2, 0], [1, 1.4]]); P.nel(TORN, p(-w / 2 - .2, 28, .15), p(0, 33.8, .15), p(0, 33.8, -3.4), p(-w / 2 - .2, 28, -.4)); P.nel(TORN, p(0, 33.8, .15), p(w / 2 + .2, 28, .15), p(w / 2 + .2, 28, -.4), p(0, 33.8, -3.4)); });
    for (const x of [-3.1, 6]) for (const z of [21.4, 28.9]) { P.kast(RAAM, x - .45, 27.4, z - .45, x + .45, 30.2, z + .45); P.toru(TORN, x, 30.2, z, .65, 0, 3.2, 4); }
    P.toru(KU, cx, 46.4, cz, .4, .4, .8, 8); rist(P, cx, 47, cz, 2.1, KU);
    if (!lahe) return;
    for (const y of [11.5, 20, 27.6]) P.kast(RAAM, -3.55, y, 20.95, 6.45, y + .35, 29.35);
    kylgi(-3.3, 21.2, 6.2, 29.1, (x, z, a) => { const c = Math.cos(a), s = Math.sin(a); for (const i of [-1.1, 1.1]) aken(P, x + i * c, 21, z - i * s, a, 1.4, 5.6, C.uks); ketas(P, RAAM, x, 29.8, z, a, 1.05, .06); ketas(P, MU, x, 29.8, z, a, .8, .1); });
    // the four evangelists, one in a niche on every side
    kylgi(-3.3, 21.2, 6.2, 29.1, (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), X = x + s * .32, Z = z + c * .32; kaar(P, 0x4a463e, null, x, 13.4, z, a, 2, 4.4, .05); P.toru(VA, X, 13.8, Z, .5, .3, 2.1, 6); P.toru(VA, X, 15.9, Z, .26, .24, .5, 6); P.kast(KU, X - .25, 14.8, Z - .25, X + .25, 15.2, Z + .25); P.kast(RAAM, x - .9 + s * .3, 13.4, z - .9 * Math.abs(s) + c * .3 - .2 * Math.abs(c), x + .9 * Math.abs(c) + s * .5, 13.8, z + .2 * Math.abs(c) + .9 * Math.abs(s) + c * .5); });
    aken(P, cx, 6, 29.1, 0, 1.8, 4.6);
    rida(P, 'l', 9.5, -6, 20, 5, 2.4, 1.5, 4.8); rida(P, 'p', -6.4, -6, 20, 5, 2.4, 1.5, 4.8); rida(P, 'l', 8.1, -16.5, -8, 2, 2.4, 1.3, 4.2); aken(P, 1.45, 2.4, -22.85, PI, 1.6, 4.6);
    for (const [a, b, x] of [[8.1, -20, 7.9], [-4.8, -20, -5.6]]) aken(P, (x + 1.45 * 0) - (x > 0 ? 1.5 : -1.5), 2.4, -20, x > 0 ? 2.1 : -2.1, 1.1, 3.6);
    for (const z of [-7, -1.4, 4.2, 9.8, 15.4, 21]) for (const s of [-1, 1]) { const X = s > 0 ? 9.5 : -6.4; if (s < 0 && z < 0) continue; plokk(P, Math.min(X, X + s * .6), z - .45, Math.max(X, X + s * .6), z + .45, -3, 6.2); P.kast(RAAM, Math.min(X, X + s * .7), 6.2, z - .52, Math.max(X, X + s * .7), 6.6, z + .52); }
    portaal(P, 9.5, 0, 12.6, H2, 1.6, 2.9);
    rist(P, 1.45, 16.4, -6.9, 1.2);
  };
  Koht({
    id: 'keila_kirik', nimi: 'Keila kirik', x: -17520.7, z: 13517.6, a: -1.6143, r: 50, kaugus: 700, etak: [609498], takso: [-17525.7, 13553.2, -1.71],
    valis(K) {
      pildid(K); const P = Pliiats(K), maa = maaks(K); kere(P, 1); seinad(K);
      K.valine = maa;
      // the quiet corner of the old churchyard
      for (const [x, z, l] of [[-13.5, -12, 'rist'], [-16, -9, 'plaat'], [-13.5, -5, 'rist'], [-17, -3, 'rist'], [-14, 2, 'plaat'], [-17, 6, 'plaat'], [-13, 9, 'rist']]) haud(K, P, maa, x, z, l);
      vaata(K, 'evang', 4, 34, 'Loe evangeliste', ['üks, kaks, kolm, neli', 'neli meest tornis', 'Kak jääks viiendaks v'], 30, 'lugesid evangelistid üle', undefined, 2.2);
      vaata(K, 'kalm', -11.6, -4, 'Seisa vaikselt', ['siin ollakse tasa', 'vanad puud, vana rahu', 'las nad puhkavad'], 30, 'pidasid vaikuse hetke', undefined, 2.2);
      K.inimene({ x: 6.8, z: 31, y: maa(6.8, 31), a: -.6, nimi: 'kirikuvaht Ants', pose: 'seisab', jutt: ['torn paistab Tallinna teele', 'neli evangelisti, kõik valves', 'uks on lahti, astu', 'kalmistul räägime tasa'], look: { top: 0x3a4438, hair: 0xc8c8c8, age: 70 } });
      P.lopp(); paevaks(K);
      { const [x, z, a] = [1.45, 29.1, 0], y = maa(x + Math.sin(a), z + Math.cos(a)); const Q = Pliiats(K); portaal(Q, x, Math.min(y, .2) - .05, z, a); Q.lopp(); K.pind(x - 1.2, z - 1.2, x + 1.2, z + 1.2, (X, Z) => Math.max(maa(X, Z), Math.min(y, .2) - .05)); K.uks(x + Math.sin(a) * .35, z + Math.cos(a) * .35, a, { to: 'kirik', label: 'Astu kirikusse', w: 2.4, y: Math.max(y, Math.min(y, .2)) }); }
    },
    kauge(K) { World.ground(-17520.7, 13517.6); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 14, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .55; const P = Pliiats(K), G = () => K.G;
        saal(K, P, { cx: 1.5, w: 6.8, z0: -16, z1: 20, h: 8, v: 4.2, terav: 1, sein: 0xece6d8, serv: 0xbdb3a0, porand: [0x8a8880, 0x7c7a72], vaip: 0x7a2430, kate: 0x6a1e28, pink: 0x6a4a30, orel: 0x5a3a24 });
        altar(P, 1.5, -16, { puit: 0x3a2416, sambad: 0x1c1c20 });
        kantsel(K, P, -3.8, -9.2, 0x4a2c18);
        // coats of arms of families long gone
        for (const [s, z] of [[-1, -4], [-1, 3], [-1, 10], [1, -1], [1, 6], [1, 13]]) { const x = 1.5 + s * 6.74, a = -s * H2; ketas(P, TU, x, 4.6, z, a, .75, .05, 8); ketas(P, KU, x, 4.6, z, a, .55, .11, 8); ketas(P, [0x8a2a24, 0x24507a, 0x2e5a34][(z + 9) % 3], x, 4.55, z, a, .34, .17, 6); kaar(P, TU, null, x, 3.2, z, a, .9, .7, .05, false); }
        kyynlad(K, P, -4.2, -12, ['poiste eest', 'et opel käima läheks', 'Torjale natuke mõistust']);
        const org = K.inimene({ x: -2.6, z: 15.6, a: PI - .3, nimi: 'organist Liisi', pose: 'seisab', jutt: ['orel on üleval, mina all', 'soovilugusid ei mängi', 'istu ette, kostab paremini'], look: { top: 0x2f3a58, hair: 0x8a5a2a, glasses: 1, age: 40, female: 1 } });
        K.inimene({ x: 4.4, z: -9.4, a: -.3, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['altar on 1600ndatest, mina mitte', 'vapid olid kunagi tähtsad inimesed', 'su sõbrad on teretulnud. kingad puhtaks'], look: { top: 0x121214, hair: 0x9a9288, age: 58 } });
        orelinupp(K, -1.4, 15.2, org, ['see oli Bach, mitte Greg', 'torud on terved. kõrvad v', 'veel üks ja ma küsin kohvi']);
        vaata(K, 'altar', 1.5, -10.8, 'Vaata altarit', ['uhke asi, vana asi', 'meie köögis sellist pole', 'kuld ei tule maha, ära proovi'], 40, 'vaatasid altarit lähedalt', undefined, 1.9);
        vaata(K, 'vapid', -4.4, 3, 'Uuri vappe', ['kellel kilp, kellel sarved', 'minu vapil oleks õllekann', 'Kerb tahaks vapile mütsi'], 30, 'uurisid vappe');
        P.lopp();
      } }
    }, tapp: []
  });
}
