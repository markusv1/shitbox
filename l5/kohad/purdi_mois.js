// Purdi mõisa peahoone: a long one-storey yellow baroque manor with a tall broken roof, dormers and a middle pediment, a park bench by the path, seen from outside only (it is privately owned and may be lived in). Frame: the middle of the west front, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xe2b552, VA = 0xf4f0e4, KT = 0x7a3b30, TU = 0x4a2e1c, KU = 0xc9a03a, AK = 0x3a4a5c, H = 5.4;
  // triangles gathered by colour, one mesh each at the end
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    const box = (m, x0, y0, z0, x1, y1, z1) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    // a window on a wall from (x0, z0) to (x1, z1), seen from where it runs to the right, u metres along
    const aken = (x0, z0, x1, z1, u, y, w, h, klaas = AK, raam = VA) => { const L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, lapp = (m, v, y, w, h, d) => { const x = x0 + tx * v - tz * d, z = z0 + tz * v + tx * d; sein(m, x - tx * w / 2, z - tz * w / 2, x + tx * w / 2, z + tz * w / 2, y, y + h); }; lapp(raam, u, y - .15, w + .35, h + .3, .03); lapp(klaas, u, y, w, h, .05); lapp(raam, u, y, .08, h, .07); lapp(raam, u, y + h * .68, w, .08, .07); lapp(raam, u, y + h * .34, w, .06, .07); lapp(raam, u, y + h + .25, w + .5, .18, .1); };
    const lopp = K => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); } B.clear(); };
    return { kolm, nel, sein, box, aken, lopp };
  };
  // the outline, clockwise seen from the front
  const R = [[-37.3, -.2], [-16.8, -.2], [-16.8, -1.5], [15.7, -1.5], [15.7, 0], [37.2, 0], [37.2, -12], [14.2, -12], [14.2, -19.5], [4.7, -19.5], [4.7, -25.4], [-5.7, -25.4], [-5.7, -19.4], [-14.8, -19.4], [-14.8, -12.6], [-37.2, -12.6]];
  // a broken roof over a block: steep below, flat on top
  const katus = (P, x0, x1, z0, z1, y, h) => { const a = [[x0 - .4, y, z1 + .4], [x1 + .4, y, z1 + .4], [x1 + .4, y, z0 - .4], [x0 - .4, y, z0 - .4]], i = Math.min(2.6, (z1 - z0) / 4), b = [[x0 + i, y + h * .62, z1 - i], [x1 - i, y + h * .62, z1 - i], [x1 - i, y + h * .62, z0 + i], [x0 + i, y + h * .62, z0 + i]]; for (let k = 0; k < 4; k++) P.nel(KT, a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]); const c = (z0 + z1) / 2, j = (z1 - z0) / 2, u = [x0 + j, y + h, c], v = [x1 - j, y + h, c]; P.nel(0x6a332a, b[0], b[1], v, u); P.nel(0x6a332a, b[2], b[3], u, v); P.kolm(0x6a332a, b[1], b[2], v); P.kolm(0x6a332a, b[3], b[0], u); };
  const kere = (P, lahe) => {
    R.forEach(([x0, z0], i) => {
      const [x1, z1] = R[(i + 1) % R.length], L = Math.hypot(x1 - x0, z1 - z0);
      P.sein(SE, x0, z0, x1, z1, -2, H); if (!lahe) return;
      const tx = (x1 - x0) / L, tz = (z1 - z0) / L, d = (m, y0, y1, o) => P.sein(m, x0 - tz * o, z0 + tx * o, x1 - tz * o, z1 + tx * o, y0, y1); d(0x9a9080, -2, .55, .05); d(VA, H - .35, H, .08);
      for (let k = 0, n = Math.floor(L / 3.4); k < n; k++) { const u = (k + .5) * L / n; if (i == 2 && Math.abs(u - L / 2) < 2) continue; P.aken(x0, z0, x1, z1, u, 1.3, 1.4, 2.7); }
      for (const u of [.15, L - .15]) if (L > 4) d && P.sein(VA, x0 + tx * (u - .22) - tz * .06, z0 + tz * (u - .22) + tx * .06, x0 + tx * (u + .22) - tz * .06, z0 + tz * (u + .22) + tx * .06, .55, H - .35);
    });
    katus(P, -37.3, 37.2, -12.4, -.3, H, 9); katus(P, -14.8, 14.2, -19.5, -1.6, H, 10.2); katus(P, -5.7, 4.7, -25.4, -14, H, 6);
    if (!lahe) return;
    // the middle: a pediment over the door, dormers, chimneys, the steps
    const z = -1.4; P.sein(SE, -6, z + .05, 5, z + .05, H, H + .8); P.kolm(SE, [-6, H + .8, z + .05], [5, H + .8, z + .05], [-.5, H + 3.6, z + .05]); for (const s of [-1, 1]) { const a = [-.5 + s * 5.8, H + .75, z + .15], b = [-.5, H + 3.65, z + .15], c = [-.5, H + 4, z + .15], d = [-.5 + s * 5.8, H + 1.1, z + .15]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
    P.aken(-6, z + .05, 5, z + .05, 5.5, H + .9, 1.2, 1.4);
    for (const x of [-30, -23, -11, 10, 22, 30]) { P.box(SE, x - .7, H + 1, -3, x + .7, H + 2.4, -1.4); P.aken(x - .7, -1.4, x + .7, -1.4, .7, H + 1.3, .8, .8); P.box(KT, x - .9, H + 2.4, -3.2, x + .9, H + 2.65, -1.25); }
    for (const x of [-26, -8, 8, 26]) P.box(VA, x, H + 7, -7, x + 1.1, H + 10, -5.9);
    P.sein(VA, -2, -1.42, 1, -1.42, 0, 3.9); P.sein(0x5a3a24, -1.7, -1.4, .7, -1.4, 0, 3.4); P.sein(TU, -.52, -1.38, -.48, -1.38, 0, 3.4); P.sein(KU, -.35, -1.36, -.25, -1.36, 1.2, 1.3);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const teo = (K, id, x, z, y, label, fn, p, tegi) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });
  let PILT;
  const maalid = K => { PILT = K.tex(512, 256, g => {
    // four portraits of nobody in particular, and the sky of the ceiling
    for (let i = 0; i < 4; i++) { const x = i * 128; g.fillStyle = '#c9a03a'; g.fillRect(x, 0, 128, 160); g.fillStyle = ['#2a2a3a', '#3a2a22', '#22322a', '#3a222a'][i]; g.fillRect(x + 10, 10, 108, 140); g.fillStyle = '#e7c7a4'; g.beginPath(); g.ellipse(x + 64, 68, 22, 28, 0, 0, 7); g.fill(); g.fillStyle = ['#e8e4dc', '#5a3a1a', '#1a1410', '#8a8a8a'][i]; g.beginPath(); g.arc(x + 64, 52, 26, PI, 0); g.fill(); g.fillStyle = ['#7a2a30', '#2c4a6e', '#c9b98c', '#2e5a34'][i]; g.beginPath(); g.moveTo(x + 64, 92); g.lineTo(x + 24, 150); g.lineTo(x + 104, 150); g.fill(); g.fillStyle = '#1a1410'; g.fillRect(x + 54, 64, 5, 4); g.fillRect(x + 70, 64, 5, 4); g.fillRect(x + 56, 84, 16, 3); }
    g.fillStyle = '#8ab0d8'; g.fillRect(0, 160, 512, 96); g.fillStyle = '#f4ece0'; for (const [x, y, r] of [[60, 190, 30], [100, 200, 22], [250, 225, 34], [290, 215, 24], [420, 185, 28], [455, 196, 20]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#e7b890'; for (const x of [170, 360]) { g.beginPath(); g.arc(x, 200, 12, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, 222, 13, 17, 0, 0, 7); g.fill(); g.fillStyle = '#e7b890'; }
  }); PILT.emissive = new T.Color(0xffffff); PILT.emissiveMap = PILT.map; PILT.emissiveIntensity = .3; };
  // a piece of the picture, seen facing a (or the ceiling, looking up)
  const pilt = (K, u0, v0, uw, vh, w, h, x, y, z, a) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (u0 + uv.getX(k) * uw) / 512, 1 - (v0 + (1 - uv.getY(k)) * vh) / 256); const m = K.mesh(q, PILT, x, y, z); if (a == null) m.rotation.x = H2; else m.rotation.y = a; return m; };
  // a room: floor, walls, ceiling, collisions; windows only on the west wall (z1)
  const tuba = (K, P, x0, x1, z0, z1, h, sein) => {
    const S = K.mat(sein, { emissive: 0x2a2620 });
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, n = Math.round((x1 - x0) / .9); i < n; i++) { const a = x0 + i * (x1 - x0) / n, b = x0 + (i + 1) * (x1 - x0) / n; P.nel(i % 2 ? 0x9a7048 : 0x8a6240, [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    const F = (ax, az, bx, bz) => { P.nel(S, [ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az]); };
    F(x1, z1, x0, z1); F(x0, z0, x1, z0); F(x0, z1, x0, z0); F(x1, z0, x1, z1);
    P.nel(0xf4f0e6, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (const [ax, az, bx, bz] of [[x1, z1, x0, z1], [x0, z0, x1, z0], [x0, z1, x0, z0], [x1, z0, x1, z1]]) { const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L; for (const [y, t, o] of [[0, .9, .02], [h - .22, .22, .03]]) P.sein(VA, ax - tz * o, az + tx * o, bx - tz * o, bz + tx * o, y, y + t); }
    K.takista(x0 - .5, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .5, h, z1); K.takista(x0, -1, z0 - .5, x1, h, z0); K.takista(x0, -1, z1, x1, h, z1 + .5);
  };
  const lyhter = (K, P, x, z, h) => { P.box(TU, x - .02, h - 1, z - .02, x + .02, h, z + .02); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + Math.sin(a) * .7, Z = z + Math.cos(a) * .7; P.box(KU, Math.min(x, X) - .02, h - 1.05, Math.min(z, Z) - .02, Math.max(x, X) + .02, h - 1.01, Math.max(z, Z) + .02); P.box(0xfff2c8, X - .03, h - 1, Z - .03, X + .03, h - .75, Z + .03); P.box(0xffd060, X - .02, h - .75, Z - .02, X + .02, h - .65, Z + .02); } };
  const uksetaust = (P, x, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), F = (m, w, h, d) => P.sein(m, x - c * w / 2 + s * d, z + s * w / 2 + c * d, x + c * w / 2 + s * d, z - s * w / 2 + c * d, 0, h); F(KU, w + .25, h + .12, .03); F(0xf0ead8, w, h, .05); F(KU, .04, h, .07); };

  Koht({
    id: 'purdi_mois', nimi: 'Purdi mõis', x: 51135.9, z: 47357.4, a: 4.622, r: 55, kaugus: 450, etak: [49633], takso: [51090, 47384, 0.43],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      // the gravel way to the door, two clipped bushes, a bench and a sundial
      for (let i = 0; i < 12; i++) { const a = -1.4 + i, b = a + 1, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xbcae8c, h(-2.2, b), h(1.2, b), h(1.2, a), h(-2.2, a)); }
      for (const x of [-4, 3]) { const y = maa(x, 1); K.mesh(new T.SphereGeometry(.65, 8, 6), K.mat(0x35502e), x, y + .55, 1); K.ring(x, 1, .65, y - .5, y + 1.2); }
      { const x = 7, z = 8, y = maa(x, z); P.box(0x8a6a48, x - 1.2, y + .4, z - .25, x + 1.2, y + .48, z + .2); P.box(0x8a6a48, x - 1.2, y + .55, z + .25, x + 1.2, y + .95, z + .33); for (const q of [-1.1, 1]) P.box(0x3a3a3c, x + q, y - .3, z - .2, x + q + .1, y + .4, z + .2); K.takista(x - 1.2, y - .3, z - .25, x + 1.2, y + .45, z + .33); K.iste(x, z, PI, { h: .48, y }); }
      { const x = -8, z = 8, y = maa(x, z); P.box(0x9a9484, x - .25, y - .3, z - .25, x + .25, y + 1, z + .25); P.box(0x6a6a5a, x - .4, y + 1, z - .4, x + .4, y + 1.08, z + .4); P.box(0x3a3a2a, x - .03, y + 1.08, z - .25, x + .03, y + 1.4, z + .1); K.takista(x - .4, y - .5, z - .4, x + .4, y + 1.1, z + .4);
        teo(K, 'kell', x, z + 1, y, 'Vaata päikesekella', (n, g) => g.say(g.P, ['vari näitab lõunat', 'pilves. kell seisab', 'telefon on täpsem'][(n - 1) % 3], 2.4), 30, 'lugesid varjust aega'); }
      P.lopp(K);
      K.takista(-37.3, -3, -12.5, 37.2, H, -1.5); K.takista(-37.3, -3, -1.5, -16.8, H, -.2); K.takista(15.7, -3, -1.5, 37.2, H, 0); K.takista(-14.8, -3, -19.5, 14.2, H, -12.5); K.takista(-5.7, -3, -25.4, 4.7, H, -19.5);
      K.pind(-2, -1.5, 1, .5, (x, z) => Math.max(maa(x, z), z < -.6 ? .04 : -9));
      teo(K, 'uks', -.5, .2, Math.max(0, maa(-.5, 0)), 'Koputa uksele', (n, g) => g.say(g.P, ['keegi ei ava', 'vist elatakse siin', 'lähme vaikselt minema'][(n - 1) % 3], 2.4), 10, 'koputasid mõisa uksele');
    },
    kauge(K) { World.ground(51135.9, 47357.4); const P = Pliiats(K); kere(P, 0); P.lopp(K); }, tapp: []
  });
}
