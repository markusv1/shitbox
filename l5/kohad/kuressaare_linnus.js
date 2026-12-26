// Kuressaare piiskopilinnus: the square dolomite convent house with its red roof, gate passage and open courtyard (lion well), Pikk Hermann and Sturvolt towers, cannons on the bastions; inside a museum hall, the lion pit and the top of Pikk Hermann. Frame: the middle of the house, +z the gate side (south-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, H = 17, KIVI = 0xd9d5c6, ORV = 0xbdb8a6, KATUS = 0xa9452f, KATUS2 = 0x93382a, PUU = 0x5a3c24, TUME = 0x26282c, RAUD = 0x3c3e44, KULD = 0xd8b050;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 160), pilu: cell(64, 0, 32, 160), ruut: cell(96, 0, 64, 64), uks: cell(160, 0, 128, 160), vapp: cell(288, 0, 112, 128), silt: cell(0, 160, 384, 64), tahvel: cell(0, 224, 256, 96) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#e8e3d4', 0, 0, 64, 160); g.fillStyle = '#20303a'; g.beginPath(); g.moveTo(8, 156); g.lineTo(8, 50); g.quadraticCurveTo(10, 18, 32, 4); g.quadraticCurveTo(54, 18, 56, 50); g.lineTo(56, 156); g.fill(); F('#cfc8b4', 30, 40, 4, 116); for (const y of [56, 92, 126]) F('#cfc8b4', 8, y, 48, 3);
      F('#d9d5c6', 64, 0, 32, 160); F('#17181a', 74, 8, 12, 144);
      F('#e8e3d4', 96, 0, 64, 64); F('#22323c', 104, 8, 48, 48); F('#d9d2bd', 126, 8, 4, 48); F('#d9d2bd', 104, 30, 48, 4);
      F('#6a4628', 160, 0, 128, 160); for (let x = 172; x < 288; x += 18) F('#3e2714', x, 0, 2, 160); for (const y of [30, 110]) { F('#2c2e32', 160, y, 128, 9); for (let x = 168; x < 288; x += 20) F('#888', x, y + 3, 3, 3); }
      F('#d9d5c6', 288, 0, 112, 128); g.fillStyle = '#a0332a'; g.beginPath(); g.moveTo(300, 12); g.lineTo(388, 12); g.lineTo(388, 66); g.quadraticCurveTo(380, 104, 344, 118); g.quadraticCurveTo(308, 104, 300, 66); g.fill(); F('#d8b050', 338, 22, 12, 80); F('#d8b050', 312, 44, 64, 12); t(344, 80, 60, '☩', 30, '#fff');
      F('#3a2a1c', 0, 160, 384, 64); t(192, 193, 370, 'KURESSAARE LINNUS', 34, '#f0dca0');
      F('#efe7d2', 0, 224, 256, 96); ['muuseum', 'kiiver pähe: tasuta', 'lõvi toitmine omal vastutusel'].forEach((q, i) => t(128, 244 + i * 28, 244, q, i ? 18 : 26, '#2b2018'));
    });
    MK = K.tex(256, 256, g => { g.fillStyle = '#b4af9e'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 30; while (x < 256) { const w = 20 + r() * 40, v = r(), c = v < .15 ? [190, 184, 166] : v < .5 ? [212, 208, 194] : [226, 222, 208], q = r() * 16 - 8; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 16 + 1, w - 1.6, 14.4); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1, w - 1.6, 14.4); x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const sein = (P, x0, z0, x1, z1, y0, y1, m = MK) => { const w = Math.hypot(x1 - x0, z1 - z0) / 5; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 5], [w, y0 / 5], [w, y1 / 5], [0, y1 / 5]]); };
  const plokk = (P, x0, y0, z0, x1, y1, z1) => { sein(P, x0, z1, x1, z1, y0, y1); sein(P, x1, z0, x0, z0, y0, y1); sein(P, x1, z1, x1, z0, y0, y1); sein(P, x0, z0, x0, z1, y0, y1); P.nel(ORV, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  // flat picture on a wall that looks at a, bottom middle at x y z
  const pilt = (P, u, x, y, z, a, w, h, d = .06) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const kaar = (P, m, x, y, z, a, w, h, d) => { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w * .6]]; for (let i = 1; i < 4; i++) l.push([w / 2 * (1 - i / 4) , h - w * .6 + w * .6 * Math.sin(i / 4 * H2)]); l.push([0, h]); for (let i = 3; i > 0; i--) l.push([-w / 2 * (1 - i / 4), h - w * .6 + w * .6 * Math.sin(i / 4 * H2)]); l.push([-w / 2, h - w * .6]); const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h / 2]), p(l[i]), p(l[(i + 1) % l.length])); };
  // a row of n things along a wall from (x0,z0) to (x1,z1), seen from where it runs to the right
  const rida = (x0, z0, x1, z1, n, f) => { const a = Math.atan2(z0 - z1, x1 - x0); for (let i = 0; i < n; i++) { const t = (i + .5) / n; f(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, a); } };
  const katusetipp = (P, x, z, y, r, h) => { P.toru(KATUS, x, y, z, r * Math.SQRT2, 0, h, 4, PI / 4); P.toru(KULD, x, y + h - .2, z, .09, .09, 1.4, 5); P.kast(KULD, x - .3, y + h + .8, z - .03, x + .3, y + h + 1.05, z + .03); };
  // the whole castle; lahe: with all the trimmings, else the far shape
  const kere = (P, lahe) => {
    if (!lahe) { for (const [x0, z0, x1, z1] of [[-21, -21, 21, -7], [-21, 7, 21, 21], [-21, -7, -7, 7], [7, -7, 21, 7]]) { P.kast(KIVI, x0, 0, z0, x1, H, z1); } for (const [a, b, c, d] of [[[-21.6, H, 21.6], [21.6, H, 21.6], [14, H + 6, 14], [-14, H + 6, 14]], [[21.6, H, -21.6], [-21.6, H, -21.6], [-14, H + 6, -14], [14, H + 6, -14]], [[21.6, H, 21.6], [21.6, H, -21.6], [14, H + 6, -14], [14, H + 6, 14]], [[-21.6, H, -21.6], [-21.6, H, 21.6], [-14, H + 6, 14], [-14, H + 6, -14]]]) P.nel(KATUS, a, b, c, d); P.kast(KIVI, -23, 0, -23, -12, 24, -12); katusetipp(P, -17.5, -17.5, 24, 5.8, 8); P.kast(KIVI, 20.5, 0, -29.5, 29.5, 34, -20.5); katusetipp(P, 25, -25, 34, 4.8, 8); return; }
    // outer walls, the front one split by the gate
    sein(P, -21, 21, -2, 21, -3, H); sein(P, 2, 21, 21, 21, -3, H); sein(P, -2, 21, 2, 21, 5, H); sein(P, 21, -21, -21, -21, -3, H); sein(P, 21, 21, 21, -21, -3, H); sein(P, -21, -21, -21, 21, -3, H);
    // courtyard walls, the passage
    sein(P, 7, 7, 2, 7, -2, H); sein(P, -2, 7, -7, 7, -2, H); sein(P, 2, 7, -2, 7, 4.6, H); sein(P, -7, -7, 7, -7, -2, H); sein(P, -7, 7, -7, -7, -2, H); sein(P, 7, -7, 7, 7, -2, H);
    sein(P, -2, 21, -2, 7, -2, 5); sein(P, 2, 7, 2, 21, -2, 5); P.nel(PUU, [-2, 4.6, 7], [2, 4.6, 7], [2, 4.6, 21], [-2, 4.6, 21]); for (let z = 8.5; z < 21; z += 2.5) P.kast(TUME, -2, 4.35, z - .15, 2, 4.6, z + .15);
    // gate frame, the raised portcullis, sign and arms
    for (const s of [-1, 1]) { P.kast(ORV, s * 2.3 - .35, -1, 20.9, s * 2.3 + .35, 5, 21.35); } P.kast(ORV, -2.7, 4.9, 20.9, 2.7, 5.5, 21.35);
    for (let x = -1.8; x <= 1.81; x += .6) P.kast(RAUD, x - .05, 3.9, 21.05, x + .05, 4.9, 21.15); P.kast(RAUD, -2, 4.3, 21.06, 2, 4.4, 21.14);
    pilt(P, C.silt, 0, 5.6, 21, 0, 5.4, .9); pilt(P, C.vapp, 0, 6.8, 21, 0, 2, 2.3); pilt(P, C.tahvel, 3.9, 1.4, 21, 0, 2, .75);
    // windows, outside and in the yard
    for (const [x0, z0, x1, z1] of [[-21, 21, 21, 21], [21, 21, 21, -21], [21, -21, -21, -21], [-21, -21, -21, 21]]) {
      rida(x0, z0, x1, z1, 7, (x, z, a) => { if (!(z == 21 && Math.abs(x) < 5)) pilt(P, C.aken, x, 7.6, z, a, 1.3, 3.6); pilt(P, C.ruut, x, 12.6, z, a, .9, 1); });
      rida(x0, z0, x1, z1, 5, (x, z, a) => { if (!(z == 21 && Math.abs(x) < 6)) pilt(P, C.pilu, x, 2.4, z, a, .45, 1.7); });
      rida(x0, z0, x1, z1, 16, (x, z, a) => pilt(P, C.pilu, x, 15.1, z, a, .55, 1.1));
      rida(x0, z0, x1, z1, 1, (x, z, a) => { const L = 21; P.kast(ORV, x - Math.abs(Math.cos(a)) * L - .25, H - .35, z - Math.abs(Math.sin(a)) * L - .25, x + Math.abs(Math.cos(a)) * L + .25, H, z + Math.abs(Math.sin(a)) * L + .25); });
    }
    for (const [x0, z0, x1, z1, n] of [[-7, -7, 7, -7, 4], [7, -7, 7, 7, 3], [-7, 7, -7, -7, 3], [7, 7, -7, 7, 3]]) rida(x0, z0, x1, z1, n, (x, z, a) => { pilt(P, C.aken, x, 7.4, z, a, 1.6, 4); pilt(P, C.ruut, x, 13, z, a, 1, 1.1); });
    for (const [x, z, a] of [[-7, 0, H2], [7, 1, -H2]]) { kaar(P, ORV, x, 0, z, a, 2.2, 3.5, .04); kaar(P, PUU, x, 0, z, a, 1.7, 3.1, .08); }
    for (let x = -5.4; x <= 5.5; x += 2.7) kaar(P, 0x6a675c, x, 0, -7, 0, 1.9, 3.6, .05);
    // the roof: outer and inner slopes to one ridge, ribs of tiles
    const nelik = [[1, 0], [0, -1], [-1, 0], [0, 1]], p = (i, u, r, y) => { const [c, s] = nelik[i]; return [u * c + r * s, y, -u * s + r * c]; };
    for (let i = 0; i < 4; i++) {
      for (let k = 0; k < 9; k++) { const t0 = -1 + k * 2 / 9, t1 = t0 + 2 / 9, m = k % 2 ? KATUS : KATUS2; P.nel(m, p(i, t0 * 21.6, 21.6, H), p(i, t1 * 21.6, 21.6, H), p(i, t1 * 14, 14, H + 6), p(i, t0 * 14, 14, H + 6)); P.nel(m, p(i, t1 * 6.6, 6.6, H), p(i, t0 * 6.6, 6.6, H), p(i, t0 * 14, 14, H + 6), p(i, t1 * 14, 14, H + 6)); }
      for (const u of [-8, 8]) { const a = p(i, u - .9, 18.5, H + 2.4), b = p(i, u + .9, 18.5, H + 2.4), c = p(i, u, 18.5, H + 3.8), d = p(i, u, 16.6, H + 4); P.kolm(KIVI, a, b, c); P.nel(KATUS2, a, c, d, d); P.nel(KATUS2, c, b, d, d); }
    }
    for (const x of [-10, 6]) P.kast(ORV, x, H + 4, -15, x + 1, H + 8, -14);
    // Sturvolt in the north corner, its battlements
    plokk(P, -23, -3, -23, -12, 24, -12); for (const [x0, z0, x1, z1] of [[-23, -12, -12, -12], [-12, -12, -12, -23], [-12, -23, -23, -23], [-23, -23, -23, -12]]) { rida(x0, z0, x1, z1, 3, (x, z, a) => pilt(P, C.pilu, x, 20.4, z, a, .6, 1.8)); rida(x0, z0, x1, z1, 2, (x, z, a) => { pilt(P, C.ruut, x, 12.5, z, a, 1, 1.1); pilt(P, C.pilu, x, 6, z, a, .45, 1.6); }); }
    P.kast(ORV, -23.35, 23.6, -23.35, -11.65, 24, -11.65); katusetipp(P, -17.5, -17.5, 24, 5.8, 8);
    // Pikk Hermann at the east corner: open gallery on top, wooden bridge to the house
    plokk(P, 20.5, -3, -29.5, 29.5, 29.8, -20.5); for (const [x0, z0, x1, z1] of [[20.5, -20.5, 29.5, -20.5], [29.5, -20.5, 29.5, -29.5], [29.5, -29.5, 20.5, -29.5], [20.5, -29.5, 20.5, -20.5]]) { rida(x0, z0, x1, z1, 2, (x, z, a) => { pilt(P, C.pilu, x, 24, z, a, .55, 1.8); pilt(P, C.pilu, x, 13, z, a, .45, 1.6); }); pilt(P, C.ruut, (x0 + x1) / 2, 6.5, (z0 + z1) / 2, Math.atan2(z0 - z1, x1 - x0), 1, 1.1); }
    for (const x of [20.75, 29.25]) for (const z of [-29.25, -20.75]) P.kast(KIVI, x - .25, 29.8, z - .25, x + .25, 34, z + .25);
    for (const [a, b, c, d] of [[20.5, -29.5, 29.5, -29], [20.5, -21, 29.5, -20.5], [20.5, -29, 21, -21], [29, -29, 29.5, -21]]) { P.kast(KIVI, a, 29.8, b, c, 30.9, d); P.kast(PUU, a, 33.6, b, c, 34, d); }
    katusetipp(P, 25, -25, 34, 4.9, 7);
    P.kast(PUU, 18.5, H - .3, -23.2, 21, H, -21); for (const z of [-23.2, -21.1]) P.kast(PUU, 18.5, H, z, 21, H + 1.1, z + .1);
    pilt(P, C.uks, 20.5, H, -22, -H2, 1.6, 2.4);
  };
  const asjad = K => { const I = K.G.item; if (!I) return; I.kuressaare_modu ||= { n: 'mõdusarv', joob: 9, make: () => { const g = new T.Group(); const q = new T.Mesh(new T.ConeGeometry(.055, .22, 8), K.mat(0xd8c49a)); q.rotation.x = PI; q.position.y = .09; g.add(q); const r = new T.Mesh(new T.CylinderGeometry(.06, .06, .02, 8), K.mat(KULD)); r.position.y = .2; g.add(r); return g; } }; };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  // a cartoon lion of boxes, head towards +z
  const lovi = (K, x, y, z, a) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; const b = (w, h, d, c, px, py, pz, q = g) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(c), px, py, pz, q); b(.62, .55, 1.25, 0xc9923a, 0, .62, -.15); for (const i of [-.2, .2]) for (const k of [-.65, .35]) b(.17, .42, .2, 0xb7812e, i, .21, k); b(.09, .09, .7, 0xb7812e, 0, .8, -1.05); b(.18, .18, .18, 0x7a4a1c, 0, .82, -1.42);
    const pea = new T.Group(); pea.position.set(0, 1, .55); g.add(pea); b(.85, .85, .34, 0x8a5420, 0, 0, -.05, pea); b(.52, .52, .4, 0xd9a54a, 0, -.02, .16, pea); for (const i of [-.13, .13]) b(.09, .09, .02, 0x14100c, i, .07, .37, pea); b(.2, .11, .08, 0x4a2a1c, 0, -.08, .39, pea); const suu = b(.26, .07, .06, 0x6a1a14, 0, -.21, .35, pea); b(.06, .09, .02, 0xffffff, -.08, -.2, .39, pea); b(.06, .09, .02, 0xffffff, .08, -.2, .39, pea);
    K.g.add(g); K.lahti(g); return { g, pea, suu }; };
  const pauk = (K, x, y, z, c = 0xcccccc, n = 30) => { const [X, Z] = K.linna(x, z), f = K.G.koht?.(K, x, z, 0, y); K.G.puff?.(new T.Vector3(X, (f?.y ?? y) , Z), n, c, { sp: 2.5, up: 2.5, g: .5, s: .25, life: 1.6, grow: 1.5 }); };

  function valis(K) {
    pildid(K); asjad(K); const P = Pliiats(K), W = World, G = () => K.G, o = K.o;
    kere(P, 1);
    // the ground of this place under a point of its frame
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - W.ground(-131292.4, 130753.7); };
    let top = .04; for (let x = -7; x <= 7; x += 2) for (let z = -7; z <= 21; z += 2) if (z <= 7 || Math.abs(x) <= 2) top = Math.max(top, maa(x, z) + .05);
    const lopp = Math.max(maa(0, 24), maa(-2, 24), maa(2, 24)) + .02, ramp = (x, z) => z < 19 ? top : top + (lopp - top) * Math.min(1, (z - 19) / 5);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const x = -7 + i * 2, z = -7 + j * 2; P.nel((i + j) % 2 ? 0x8f8b80 : 0x9a968a, [x, top, z + 2], [x + 2, top, z + 2], [x + 2, top, z], [x, top, z]); }
    P.nel(0x8a867a, [-2, top, 19], [2, top, 19], [2, top, 7], [-2, top, 7]); P.nel(0x8a867a, [-2, lopp, 24], [2, lopp, 24], [2, top, 19], [-2, top, 19]);
    K.pind(-7, -7, 7, 7, top); K.pind(-2, 7, 2, 19, top); K.pind(-2, 19, 2, 24, ramp);
    // walls one cannot walk through
    K.takista(-21, -3, -21, 21, H, -7); K.takista(-21, -3, -7, -7, H, 21); K.takista(7, -3, -7, 21, H, 21); K.takista(-7, -3, 7, -2, H, 21); K.takista(2, -3, 7, 7, H, 21); K.takista(-2, top + 4.6, 7, 2, H, 21);
    K.takista(-23, -3, -23, -12, 24, -12); K.takista(20.5, -3, -29.5, 29.5, 30, -20.5);
    // lion well in the middle of the yard, with its grate
    const kz = -3; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; P.toru(i % 2 ? ORV : KIVI, Math.sin(a) * 1.05, top, kz + Math.cos(a) * 1.05, .34, .3, .85, 6); }
    P.toru(0x101010, 0, top + .02, kz, .95, .95, .03, 10); for (let x = -.8; x <= .81; x += .4) P.kast(RAUD, x - .03, top + .86, kz - 1, x + .03, top + .92, kz + 1); for (const x of [-1.25, 1.25]) P.kast(PUU, x - .08, top, kz - .08, x + .08, top + 2.4, kz + .08); P.kast(PUU, -1.4, top + 2.25, kz - .1, 1.4, top + 2.45, kz + .1);
    K.ring(0, kz, 1.35, -1, top + 1.3);
    // mead barrel and a bench, torches by the doors
    P.toru(PUU, -5.6, top, 5.4, .55, .65, .5, 10); P.toru(PUU, -5.6, top + .5, 5.4, .65, .55, .5, 10); for (const y of [.15, .8]) P.toru(RAUD, -5.6, top + y, 5.4, .66, .66, .08, 10); K.ring(-5.6, 5.4, .7, 0, top + 1.2);
    for (const [x, z] of [[-6.85, 1.6], [-6.85, -1.6], [6.85, 2.6], [6.85, -.6]]) { P.kast(RAUD, x - .1, top + 2.1, z - .05, x + .1, top + 2.6, z + .05); P.toru(0xffb040, x, top + 2.6, z, .09, 0, .35, 5); }
    for (const x of [-4, 3]) { P.kast(PUU, x - .9, top + .4, -6.75, x + .9, top + .48, -6.25); for (const i of [-.75, .75]) P.kast(PUU, x + i - .06, top, -6.7, x + i + .06, top + .4, -6.3); K.takista(x - .9, 0, -6.75, x + .9, top + .45, -6.3); K.iste(x, -6.5, 0, { h: .48, y: top }); }
    // cannons on the two bastions
    const kahur = (X, Z, a) => { const [x, z] = kohal(X, Z), y = maa(x, z), dx = Math.sin(a), dz = Math.cos(a), px = Math.cos(a), pz = -Math.sin(a);
      const toru = K.mesh(new T.CylinderGeometry(.17, .27, 2.3, 10), K.mat(0x23252a), x + dx * .2, y + .95, z + dz * .2); toru.rotation.order = 'YXZ'; toru.rotation.set(H2 - .1, a, 0);
      for (const s of [-1, 1]) { const r = K.mesh(new T.CylinderGeometry(.48, .48, .16, 12), K.mat(PUU), x + px * s * .52, y + .48, z + pz * s * .52); r.rotation.order = 'YXZ'; r.rotation.set(0, a, H2); }
      P.kast(PUU, x - .45, y + .5, z - .45, x + .45, y + .75, z + .45); K.ring(x, z, .9, y - .5, y + 1.3);
      K.tegu({ id: 'kahur' + Math.round(X), x, z, y, r: 2.2, label: 'Tulista kahurit', fn: () => { const g = G(); pauk(K, x + dx * 2, y + 1.2, z + dz * 2); g.fx?.('smash'); g.toast(kord(K, 'kahur', ['KÕMM', 'PAUK! kajakad lahkusid', 'KÕMM, Muhu kuulis ka']), 'huge'); if (!o.kahur) { o.kahur = 1; g.add(100, 'tulistasid bastionilt'); } else g.say(g.P, kord(K, 'korvad', ['mu kõrvad', 'kuulid on otsas, õhk ka', 'vaenlast pole, aga kindluse mõttes']), 2.2); } }); };
    const kohal = (X, Z) => { const dx = X + 131292.4, dz = Z - 130753.7, c = Math.cos(-.579), s = Math.sin(-.579); return [dx * c - dz * s, dx * s + dz * c]; };
    kahur(-131357, 130788, -1.3); kahur(-131287, 130872, .1);
    P.lopp();
    K.uks(-6.9, 0, H2, { to: 'muuseum', label: 'Astu muuseumi', w: 1.7, y: top });
    K.uks(6.9, 1, -H2, { to: 'torn', label: 'Roni Pika Hermanni torni', w: 1.7, y: top });
    K.uks(0, kz + 1.6, 0, { to: 'kaev', label: 'Roni lõvikaevu', w: 1.1, y: top });
    // lion's roar from below
    const giid = K.inimene({ x: 4.6, z: 4.4, y: top, a: -2.3, nimi: 'giid Liisu', pose: 'seisab', jutt: ['siin elas piiskop. üksi, nii suures majas', 'lõvikaevu visati need, kes piletit ei ostnud', 'vallikraavi ei uju, seal on pardid', 'Pikk Hermann on see peenike torn', 'ainus keskaegne linnus, mis pole katki'], look: { woman: true, top: 0x7a2a34, hair: 0xb98a4a, age: 27 } });
    K.tegu({ id: 'kaevu', x: 1.6, z: kz, y: top, r: 1.3, label: 'Vaata kaevu', fn: () => { const g = G(); g.fx?.('kroox'); g.say({ p: new T.Vector3(...[K.linna(0, kz)[0], g.P.p.y, K.linna(0, kz)[1]]) }, kord(K, 'kaevu', ['RRRÄUH', '...kas sul vorsti on v', 'RÄUH. tule lähemale']), 2.4); g.hiljem?.(1.6, () => g.say(giid, kord(K, 'giid', ['see on vaid legend. vist', 'tal on lõuna hiljaks jäänud', 'ära küünarnukke sisse pane']), 2.4)); if (!o.kaevu) { o.kaevu = 1; g.add(60, 'vaatasid lõvikaevu'); } } });
    K.tegu({ id: 'modu', x: -4.6, z: 5, y: top, r: 1.4, label: 'Võta mõdu, 3 €', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(giid, 'piiskop võlgu ei valanud', 2.2); g.take?.('kuressaare_modu'); g.say(g.P, kord(K, 'modu', ['magus nagu vanaema moos', 'piiskopi oma retsept', 'mesilased olid purjus']), 2.2); if (!o.modu) { o.modu = 1; g.add(30, 'jõid linnuses mõdu'); } } });
  }
  // ---------- the museum hall in the north-west wing
  function muuseum(K) {
    pildid(K); asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -19.5, x1 = -7.6, z0 = -10, z1 = 10, h = 4.2, mx = (x0 + x1) / 2;
    K.pind(x0, z0, x1, z1, 0); for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) P.nel((i + j) % 2 ? 0x8d8a80 : 0x767368, [x0 + i * (x1 - x0) / 6, 0, z0 + (j + 1) * 2], [x0 + (i + 1) * (x1 - x0) / 6, 0, z0 + (j + 1) * 2], [x0 + (i + 1) * (x1 - x0) / 6, 0, z0 + j * 2], [x0 + i * (x1 - x0) / 6, 0, z0 + j * 2]);
    const VALGE = K.mat(0xeae5d6, { emissive: 0x26241e }), sn = (ax, az, bx, bz) => P.nel(VALGE, [bx, 0, bz], [ax, 0, az], [ax, h + 1.6, az], [bx, h + 1.6, bz]);
    sn(x0, z0, x0, z1); sn(x1, z1, x1, z0); sn(x1, z0, x0, z0); sn(x0, z1, x1, z1);
    K.takista(x0 - .3, 0, z0 - .3, x0, 6, z1 + .3); K.takista(x1, 0, z0 - .3, x1 + .3, 6, z1 + .3); K.takista(x0, 0, z0 - .3, x1, 6, z0); K.takista(x0, 0, z1, x1, 6, z1 + .3);
    // star vault: pointed bays with red ribs
    for (let b = 0; b < 4; b++) { const a = z0 + b * 5, c = a + 5, top = h + 1.5, m = [mx, top, a + 2.5]; for (const [p, q] of [[[x0, h, a], [x1, h, a]], [[x1, h, a], [x1, h, c]], [[x1, h, c], [x0, h, c]], [[x0, h, c], [x0, h, a]]]) { P.kolm(VALGE, p, q, m); const d = [(m[0] - p[0]), m[1] - p[1], m[2] - p[2]]; { const l = Math.hypot(d[0], d[2]) || 1, i = -d[2] / l * .09, k = d[0] / l * .09, A = [p[0] - i, p[1] - .03, p[2] - k], B = [p[0] + i, p[1] - .03, p[2] + k], Cc = [m[0] + i, m[1] - .03, m[2] + k], D = [m[0] - i, m[1] - .03, m[2] - k]; P.nel(0x9a4a36, A, B, Cc, D); P.nel(0x9a4a36, B, A, D, Cc); } } P.toru(KULD, mx, top - .2, a + 2.5, .05, .25, .18, 8); }
    for (const z of [-5, 0, 5]) { P.toru(ORV, mx, 0, z, .42, .34, .3, 8); P.toru(KIVI, mx, .3, z, .24, .24, h - .6, 8); P.toru(ORV, mx, h - .3, z, .26, .55, .35, 8); K.ring(mx, z, .4, 0, h); }
    for (const z of [-7.5, -2.5, 2.5, 7.5]) pilt(P, C.aken, x0, 1.3, z, H2, 1.2, 2.8, .05);
    pilt(P, C.uks, x1, 0, 0, -H2, 1.7, 2.8, .05); pilt(P, C.vapp, x1, 1.6, -5, -H2, 1.4, 1.6, .05); pilt(P, C.tahvel, x1, 1.3, 3, -H2, 2.4, .9, .05);
    // model of the castle on a table
    { const x = -16.2, z = 5.5; P.kast(PUU, x - 1, .75, z - 1, x + 1, .85, z + 1); for (const [i, k] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) P.kast(PUU, x + i - .05, 0, z + k - .05, x + i + .05, .75, z + k + .05); P.toru(0x4a7a8a, x, .85, z, .95, .95, .02, 8); P.toru(0x6a8a4a, x, .86, z, .7, .7, .06, 8); P.kast(KIVI, x - .35, .92, z - .35, x + .35, 1.12, z + .35); P.toru(KATUS, x, 1.12, z, .5, .1, .16, 4, PI / 4); P.kast(KIVI, x + .3, .92, z - .45, x + .45, 1.38, z - .3); P.toru(KATUS, x + .375, 1.38, z - .375, .12, 0, .2, 4, PI / 4); K.takista(x - 1, 0, z - 1, x + 1, 1.4, z + 1); }
    // a suit of armour, the bishop's chair, swords, a chest
    { const x = -18.6, z = -6; for (const s of [-.17, .17]) P.kast(0x9aa2a8, x - .1, 0, z + s - .1, x + .1, .85, z + s + .1); P.toru(0xb4bcc2, x, .85, z, .24, .34, .65, 8); P.toru(0x9aa2a8, x, 1.55, z, .18, .18, .34, 8); P.toru(0xb4bcc2, x, 1.89, z, .2, 0, .2, 8); P.kast(TUME, x + .15, 1.7, z - .12, x + .2, 1.76, z + .12); P.kast(0xc4ccd2, x + .35, 0, z - .42, x + .4, 2.1, z - .36); for (const s of [-1, 1]) P.kast(0x9aa2a8, x - .08, .95, z + s * .42 - .08, x + .08, 1.5, z + s * .42 + .08); K.ring(x, z, .55, 0, 2.2); }
    { const x = -13.5, z = -9.2; P.kast(PUU, x - .55, .0, z - .5, x + .55, .45, z + .4); P.kast(0x7a1f2c, x - .45, .45, z - .4, x + .45, .52, z + .38); P.kast(PUU, x - .55, .45, z - .6, x + .55, 2.2, z - .42); for (const s of [-1, 1]) { P.kast(PUU, x + s * .55 - .07, .45, z - .5, x + s * .55 + .07, .85, z + .4); P.toru(KULD, x + s * .5, 2.2, z - .51, .1, 0, .3, 6); } P.kast(KULD, x - .1, 1.6, z - .42, x + .1, 2, z - .4); K.takista(x - .65, 0, z - .65, x + .65, .45, z - .1); K.iste(x, z, 0, { h: .5 }); }
    for (const [x, c] of [[-10.5, 0x5a3c24], [-17, 0x4a3a2a]]) { P.kast(c, x - .7, 0, -9.95, x + .7, .7, -9.3); P.kast(RAUD, x - .72, .5, -9.97, x + .72, .58, -9.28); K.takista(x - .7, 0, -10, x + .7, .7, -9.3); }
    for (const z of [-8.6, -7.8]) P.kast(0xc4ccd2, x0 + .03, 1.2, z - .03, x0 + .08, 2.8, z + .03);
    // vitrines and a mead table
    K.asi('vitriin', -10, 7.4, -H2); K.asi('vitriin', -10, -6.6, -H2);
    P.kast(PUU, -11.2, .72, 8.4, -9, .82, 9.5); for (const x of [-11.1, -9.1]) P.kast(PUU, x - .06, 0, 8.55, x + .06, .72, 9.35); K.takista(-11.2, 0, 8.4, -9, .85, 9.5); for (let i = 0; i < 4; i++) P.toru(0xd8c49a, -10.8 + i * .45, .82, 8.9, .05, .08, .18, 7);
    for (const x of [-10.8, -9.4]) { P.toru(PUU, x, .0, 7.9, .24, .2, .45, 8); K.iste(x, 7.9, 0, { h: .46 }); }
    P.lopp(); K.valgus(mx, 3.6, -5, 0xffe2b0, 9, 13); K.valgus(mx, 3.6, 5, 0xffe2b0, 9, 13); K.valgus(-9, 2.6, 0, 0xffc880, 4, 8);
    K.uks(x1 - .1, 0, -H2, { to: null, label: 'Mine õue', w: 1.7 });
    const hoidja = K.inimene({ x: -15.5, z: -2, a: H2, nimi: 'muuseumitädi Õie', pose: 'seisab', jutt: ['näpud vitriinist eemale', 'see toru on 600 aastat vana', 'piiskop magas istudes. kujuta ette', 'kiivrit võib proovida, pead mitte', 'makett on täpne, pardid puudu'], look: { woman: true, top: 0x3a4a66, hair: 0xd8d8d8, glasses: 1, age: 66 } });
    const teg = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
    teg('kiiver', -17.4, -6, 'Proovi kiivrit', () => { const g = G(); g.fx?.('boing'); g.say(g.P, kord(K, 'kiiver', ['KONG. kitsas', 'ma näen ainult seestpoolt', 'haiseb keskaja järele']), 2.4); g.hiljem?.(1.8, () => g.say(hoidja, 'pane tagasi, rüütel ootab', 2.2)); if (!o.kiiver) { o.kiiver = 1; g.add(60, 'olid hetke rüütel'); } });
    teg('makett', -16.2, 3.8, 'Vaata maketti', () => { const g = G(); g.say(g.P, kord(K, 'makett', ['ma oleksin selles majas kadunud', 'kus siin WC on', 'see väike torn on minu']), 2.4); if (!o.makett) { o.makett = 1; g.add(30, 'uurisid linnuse maketti'); } });
    teg('sarv', -10.1, 7.2, 'Võta mõdu, 3 €', () => { const g = G(); if (!g.maksa?.(3)) return g.say(hoidja, 'raha enne, sarv pärast', 2.2); g.take?.('kuressaare_modu'); g.say(g.P, 'terviseks, härra piiskop', 2.2); });
    teg('kirst', -10.5, -8.6, 'Ava kirst', () => { const g = G(); g.fx?.('boing'); g.toast(kord(K, 'kirst', ['seest leidsid vana soki', 'kirst on lukus. kirst kaebab', 'kaane all oli ainult koi'])); });
  }
  // ---------- the lion pit under the yard
  function kaev(K) {
    pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, cz = -3, y = -6, R = 4.6, N = 12, KV = K.mat(0x8a867a, { emissive: 0x14130f });
    const q = i => { const a = (i + .5) / N * PI * 2; return [Math.sin(a) * R, cz + Math.cos(a) * R]; };
    for (let i = 0; i < N; i++) { const [ax, az] = q(i), [bx, bz] = q(i + 1); P.nel(KV, [bx, y, bz], [ax, y, az], [ax, y + 5.2, az], [bx, y + 5.2, bz]); P.kolm(0x4a463c, [0, y, cz], [ax, y, az], [bx, y, bz]); P.kolm(0x2c2a26, [bx, y + 5.2, bz], [ax, y + 5.2, az], [0, y + 5.6, cz]); for (let k = 1; k < 7; k++) P.nel(0x6a665c, [bx * .995, y + k * .75, cz + (bz - cz) * .995], [ax * .995, y + k * .75, cz + (az - cz) * .995], [ax * .995, y + k * .75 + .05, cz + (az - cz) * .995], [bx * .995, y + k * .75 + .05, cz + (bz - cz) * .995]); for (let j = 0; j < 3; j++) { const m = (i + j / 3) / N * PI * 2; K.takista(Math.sin(m) * 5 - .55, y, cz + Math.cos(m) * 5 - .55, Math.sin(m) * 5 + .55, y + 5, cz + Math.cos(m) * 5 + .55); } }
    K.pind(-4.3, cz - 4.3, 4.3, cz + 4.3, y);
    P.toru(0xbfd8e8, 0, y + 5.5, cz, .9, .9, .05, 10); for (let x = -.6; x <= .61; x += .4) P.kast(RAUD, x - .03, y + 5.3, cz - .9, x + .03, y + 5.5, cz + .9);
    for (const x of [1, 1.7]) P.kast(PUU, x - .04, y, .95, x + .04, y + 5, 1.03); for (let i = 1; i < 12; i++) P.kast(PUU, 1, y + i * .4, .96, 1.7, y + i * .4 + .05, 1.01);
    for (let i = 0; i < 14; i++) { const x = -3 + (i * 1.7) % 6, z = cz - 1 + (i * 2.3) % 4; P.kast(0xe8e0c8, x, y, z, x + (i % 2 ? .5 : .08), y + .08, z + (i % 2 ? .08 : .45)); }
    P.toru(0xe8e0c8, -3, y, cz + 1.4, .2, .18, .28, 7); for (const i of [-.08, .08]) P.kast(TUME, -3 + i - .04, y + .14, cz + 1.58, -3 + i + .04, y + .22, cz + 1.62);
    const L = lovi(K, 0, y, cz - 2.4, 0); K.ring(0, cz - 2.4, 1, y, y + 1.6);
    let raev = 0, syob = 0; K.tick((dt, t) => { raev = Math.max(0, raev - dt); syob = Math.max(0, syob - dt); L.pea.rotation.x = raev ? -.35 : syob ? .35 + Math.sin(t * 9) * .1 : Math.sin(t * .8) * .06; L.pea.rotation.y = raev || syob ? 0 : Math.sin(t * .5) * .35; L.suu.scale.y = raev ? 3 : 1; });
    P.lopp(); K.valgus(0, y + 3.6, cz, 0xffd9a0, 9, 12); K.valgus(-2.5, y + 2, cz - 1, 0xff9a40, 3, 6);
    K.uks(0, .4, PI, { to: null, label: 'Roni üles', w: 1, y });
    const loom = () => { const [X, Z] = K.linna(0, cz - 1.8), f = G().koht?.(K, 0, cz - 1.8, 0, y); return { p: new T.Vector3(X, (f?.y ?? y) + .2, Z) }; };
    K.tegu({ id: 'silita', x: 0, z: cz - 1.2, y, r: 1.3, label: 'Silita lõvi', fn: () => { const g = G(), n = o.silita = (o.silita || 0) + 1; raev = 1.4; g.fx?.('kroox'); g.say(loom(), ['RRRÄUH', 'hmm. veel', 'nurr. ära teistele räägi'][Math.min(2, n - 1)], 2.4); if (n == 1) g.add(150, 'silitasid piiskopi lõvi'); } });
    K.tegu({ id: 'vorst', x: 1.3, z: cz - .8, y, r: 1.5, label: 'Viska vorst, 2 €', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(loom(), 'tühjade kätega v. julge', 2.4); syob = 3; g.fx?.('gulp'); g.say(loom(), kord(K, 'vorst', ['mnjäm. Saaremaa vorst', 'sinepit pole v', 'sa võid minna. täna']), 2.6); if (!o.soot) { o.soot = 1; g.add(90, 'toitsid lõvi, mitte endaga'); } } });
    K.iste(-2.6, cz + 2, 2.3, { h: .45, y }); K.box(-2.95, y, cz + 1.65, -2.25, y + .45, cz + 2.35, K.mat(0x6a665c), false);
  }
  // ---------- the open top of Pikk Hermann; the city stays, so the castle is drawn again
  function torn(K) {
    pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, y = 30;
    kere(P, 1); for (let i = 0; i < 8; i++) P.kast(i % 2 ? 0x7a5a38 : 0x6c4e30, 21 + i, y - .15, -29, 22 + i, y, -21);
    P.toru(RAUD, 28, y, -28, .08, .08, 1.2, 6); P.kast(KULD, 27.7, y + 1.2, -28.35, 28.3, y + 1.45, -27.75);
    P.kast(PUU, 22, y + .4, -28.8, 24.5, y + .48, -28.3);
    P.lopp();
    K.pind(21, -29, 29, -21, y); K.takista(20.5, y, -29.5, 29.5, y + 1.3, -29); K.takista(20.5, y, -21, 29.5, y + 1.3, -20.5); K.takista(20.5, y, -29, 21, y + 1.3, -21); K.takista(29, y, -29, 29.5, y + 1.3, -21);
    K.takista(22, y, -28.8, 24.5, y + .45, -28.3); K.iste(23.2, -28.5, 0, { h: .48, y });
    K.uks(25, -21.3, PI, { to: null, label: 'Mine alla', w: 1.4, y });
    const vaht = K.inimene({ x: 27.4, z: -23, y, a: -2.2, nimi: 'tornivaht Juhan', pose: 'seisab', jutt: ['siit näeb merd ja naabri pesu', 'vaenlast pole 300 aastat näinud', 'trepp oli pikk. Hermann pikem', 'ära sülita, all on turistid'], look: { top: 0x4a5a3a, hair: 0x8a6a4a, age: 45 } });
    K.tegu({ id: 'pikksilm', x: 27.4, z: -27.3, y, r: 1.4, label: 'Vaata pikksilma', fn: () => { const g = G(); g.say(g.P, kord(K, 'silm', ['näen Sõrve säärt. vist', 'meie opel seisab valesti', 'üks lammas vaatab vastu', 'Muhu pool sajab']), 2.4); if (!o.silm) { o.silm = 1; g.add(70, 'vaatasid Pika Hermanni tipust'); } } });
    K.tegu({ id: 'hyya', x: 23, z: -23, y, r: 1.6, label: 'Hüüa alla', fn: () => { const g = G(); g.say(g.P, kord(K, 'hyya', ['MA OLEN PIISKOP', 'TOOGE ÕLUT', 'KUULEB MIND KEEGI']), 2.4); g.hiljem?.(1.8, () => g.say(vaht, kord(K, 'vastus', ['ei kuule keegi', 'alt hüüti: ise too', 'kajakas kuulis']), 2.2)); } });
  }
  Koht({
    id: 'kuressaare_linnus', nimi: 'Kuressaare piiskopilinnus', x: -131292.4, z: 130753.7, a: -.579, r: 60, kaugus: 700, etak: [181243], takso: [-131352, 130823, 2.3], tapp: [],
    valis, kauge(K) { World.ground(-131292.4, 130753.7); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { muuseum: { h: 6, valgus: { taevas: 0xfff2dc, maa: 0x7a6a58 }, tee: muuseum }, kaev: { h: 6, auk: false, valgus: { taevas: 0xc8b8a0, maa: 0x3a342c }, tee: kaev }, torn: { h: 4, valis: true, auk: false, tee: torn } }
  });
}
