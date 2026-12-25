// Purdi mõisa peahoone: a long one-storey yellow baroque manor with a tall broken roof, dormers and a middle pediment, a park bench by the path; inside the ballroom (dancing, a piano, a painted ceiling) and a small salon with a stove and old portraits. Frame: the middle of the west front, +z out.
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
      K.uks(-.5, -1.35, 0, { to: 'saal', label: 'Astu mõisa', w: 2.4, y: Math.max(0, maa(-.5, 0)) });
    },
    kauge(K) { World.ground(51135.9, 47357.4); const P = Pliiats(K); kere(P, 0); P.lopp(K); },
    sees: {
      saal: { h: 5, valgus: { taevas: 0xfff2dc, maa: 0x8a7258 }, tee(K) {
        maalid(K); const P = Pliiats(K), G = () => K.G;
        tuba(K, P, -9, 8, -15, -2, 5, 0xe8d29a);
        for (const x of [-7.2, -4.6, 3.6, 6.2]) P.aken(8, -2, -9, -2, 8 - x, 1, 1.3, 2.8, 0xbcd4e4);
        uksetaust(P, -.5, -2, PI, 2.4, 3.4); K.uks(-.5, -2.12, PI, { to: null, label: 'Mine välja', w: 2.2 });
        uksetaust(P, -9, -8, H2, 1.8, 3); K.uks(-8.9, -8, H2, { to: 'salong', label: 'Mine salongi', w: 1.6 });
        pilt(K, 0, 160, 512, 96, 9, 5, -.5, 4.98, -8.5, null);
        for (const [i, z] of [[0, -5], [1, -11.5]]) pilt(K, i * 128, 0, 128, 160, 1.2, 1.5, 7.95, 2.6, z, -H2);
        lyhter(K, P, -4, -8.5, 5); lyhter(K, P, 3, -8.5, 5);
        // the piano on the far side, chairs along the walls, a table with a cake
        P.box(0x16141a, 3.4, .7, -14, 6, 1.05, -12.6); P.box(0x16141a, 3.4, 1.05, -14, 6, 1.45, -13.6); P.box(0xf4eede, 3.6, .9, -12.6, 5.8, .96, -12.35); for (let i = 0; i < 7; i++) P.box(0x1a1a1a, 3.8 + i * .28, .96, -12.6, 3.9 + i * .28, .99, -12.45); for (const x of [3.5, 5.8]) P.box(0x16141a, x, 0, -13.9, x + .1, .7, -13.8); P.box(0x16141a, 4.6, 0, -12.8, 4.7, .7, -12.7); P.box(0x8a2430, 4.2, .4, -12, 5.2, .5, -11.5); P.box(TU, 4.3, 0, -11.9, 4.4, .4, -11.8); P.box(TU, 5, 0, -11.7, 5.1, .4, -11.6); K.takista(3.4, -1, -14.1, 6, 1.5, -12.3);
        for (const z of [-4.5, -11, -13]) { P.box(0x8a2430, -8.8, .42, z - .3, -8.2, .5, z + .3); P.box(TU, -8.9, .5, z - .3, -8.8, 1.2, z + .3); for (const [a, b] of [[-8.75, -.25], [-8.75, .2], [-8.3, -.25], [-8.3, .2]]) P.box(KU, a, 0, z + b, a + .05, .42, z + b + .05); K.iste(-8.5, z, H2, { h: .48 }); }
        P.box(0xf4f0e6, -5, .75, -14.2, -2.6, .82, -13.2); for (const x of [-4.9, -2.8]) P.box(TU, x, 0, -13.8, x + .1, .75, -13.7); P.box(0xd8a860, -4.2, .82, -13.95, -3.5, 1.05, -13.45); P.box(0x8a2430, -4.2, 1.05, -13.95, -3.5, 1.1, -13.45); K.takista(-5, -1, -14.3, -2.6, .9, -13.1);
        P.lopp(K); K.valgus(-4, 3.6, -8.5, 0xffe2b0, 9, 16); K.valgus(3, 3.6, -8.5, 0xffe2b0, 9, 16);
        const aino = K.inimene({ x: -2.2, z: -12.2, a: .3, nimi: 'majahoidja Aino', pose: 'seisab', jutt: ['parkett on uuem kui mina', 'maja oli vahepeal kool', 'nüüd tehakse siin pidusid', 'ära kingadega keeruta', 'kook on näituseks. peaaegu'], look: { top: 0x4a5a3a, hair: 0x9a8a78, female: 1, age: 63 } });
        teo(K, 'tants', -.5, -8, 0, 'Tantsi valssi', (n, g) => {
          const c = g.koht?.(K, -.5, -8, 0); if (c && !g.P.sc) { const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .35, 4], out: [c.x, c.y, c.z, c.face], t: 0, pose: (m, t) => { q.face = c.face + t * 2.4; m.g.rotation.y = q.face; m.armL?.rotation.set(-1.3, 0, .5); m.armR?.rotation.set(-1.3, 0, -.5); } }; g.hiljem?.(5, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(c.x, c.y, c.z); } }); }
          for (const s of [0, 1.6, 3.2]) g.hiljem?.(s, () => heli(K, 'orel')); g.say(n > 1 ? aino : g.P, ['üks kaks kolm', 'see oli rohkem tammumine'][Math.min(1, n - 1)], 2.4); }, 100, 'keerutasid mõisasaalis');
        K.tegu({ id: 'tantsstop', x: -.5, z: -8, r: 3, sc: 1, label: 'Jää seisma', fn: () => { const g = G(), q = g.P.sc; if (!q?.out) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); } });
        teo(K, 'klaver', 4.7, -10.8, 0, 'Mängi klaverit', (n, g) => { for (const s of [0, .9]) g.hiljem?.(s, () => heli(K, 'orel')); g.say(g.P, ['kirbuvalss, mis muu', 'must klahv jäi kinni', 'Alx mängiks sama halvasti'][(n - 1) % 3], 2.4); }, 50, 'mängisid mõisas klaverit');
        teo(K, 'kook', -3.8, -12.4, 0, 'Näpista kooki', (n, g) => { if (n > 2) return g.say(aino, 'KÄED EEMALE', 2.4); g.fx?.('gulp'); g.say(g.P, 'keegi ei näinud', 2); }, 30, 'näppasid kooki');
        teo(K, 'lagi', 1.5, -6, 0, 'Uuri laemaali', (n, g) => g.say(g.P, ['inglitel on külm', 'pilved nagu vatt', 'kael jäi kangeks'][(n - 1) % 3], 2.4), 30, 'uurisid laemaali');
      } },
      salong: { h: 4.4, valgus: { taevas: 0xffe8cc, maa: 0x7a5a48 }, tee(K) {
        maalid(K); const P = Pliiats(K), o = K.o;
        tuba(K, P, -18, -10, -11, -2, 4.4, 0x9a4a44);
        for (const x of [-16, -12.5]) P.aken(-10, -2, -18, -2, -10 - x, 1, 1.3, 2.6, 0xbcd4e4);
        uksetaust(P, -10, -6.5, -H2, 1.8, 3); K.uks(-10.1, -6.5, -H2, { to: 'saal', label: 'Tagasi saali', w: 1.6 });
        // the white tiled stove, a sofa, a table with the teapot, the portraits
        P.box(0xe8e8e0, -17.9, 0, -10.9, -16.6, 3.2, -9.6); for (const y of [.9, 2.2, 3.2]) P.box(0x8ab0c0, -17.95, y, -10.95, -16.55, y + .12, -9.55); P.box(0x2a1a10, -17.3, .25, -9.62, -16.8, .75, -9.58); K.takista(-17.9, -1, -10.9, -16.55, 3.3, -9.55);
        P.box(0x2e5a48, -15.3, .25, -10.9, -12.7, .48, -10.1); P.box(0x2e5a48, -15.3, .48, -11, -12.7, 1.15, -10.75); for (const x of [-15.5, -12.7]) P.box(0x2e5a48, x, .25, -11, x + .2, .75, -10.1); for (const x of [-15.3, -12.8]) P.box(KU, x, 0, -10.3, x + .08, .25, -10.2); K.takista(-15.5, -1, -11, -12.5, .5, -10.1); K.iste(-14.6, -10.35, 0, { h: .48 }); K.iste(-13.4, -10.35, 0, { h: .48 });
        P.box(TU, -14.6, .62, -8.8, -13.4, .68, -8); P.box(TU, -14.05, 0, -8.45, -13.95, .62, -8.35); P.box(0xf0ead8, -14.3, .68, -8.55, -14, .92, -8.25); for (const x of [-13.8, -13.6]) P.box(0xf0ead8, x, .68, -8.4, x + .1, .77, -8.3); K.takista(-14.6, -1, -8.8, -13.4, .7, -8);
        for (let i = 0; i < 4; i++) pilt(K, i * 128, 0, 128, 160, 1, 1.25, i < 2 ? -17.95 : -15.6 + (i - 2) * 3.2, 2.4, i < 2 ? -7.5 + i * 2.4 : -10.95, i < 2 ? H2 : 0);
        const tuli = new T.Mesh(new T.ConeGeometry(.14, .35, 6), new T.MeshBasicMaterial({ color: 0xff9030 })); tuli.position.set(-17.05, .45, -9.55); tuli.visible = !!o.tuli; K.g.add(tuli); K.lahti(tuli); K.tick((dt, t) => { if (tuli.visible) tuli.scale.y = 1 + Math.sin(t * 4) * .2; });
        lyhter(K, P, -14, -6.5, 4.4); P.lopp(K); K.valgus(-14, 3, -6.5, 0xffdca8, 8, 14);
        const onu = K.inimene({ x: -15.8, z: -4.6, a: 2.2, nimi: 'härra Ruudi', pose: 'seisab', jutt: ['mina pole krahv', 'krahvi vest on laenatud', 'tee on naudinguks', 'need maalid on kellegi tädid', 'ahi soojendab, kui viitsid'], look: { top: 0x4a2a3a, hair: 0xe0e0e0, glasses: 1, age: 72 } });
        teo(K, 'ahi', -16.6, -8.8, 0, 'Küta ahju', (n, g) => { tuli.visible = true; o.tuli = 1; heli(K, 'sammud'); g.say(g.P, ['soe hakkab', 'veel üks halg', 'juba saun'][(n - 1) % 3], 2.4); }, 40, 'kütsid mõisa ahju');
        teo(K, 'tee', -14, -7.3, 0, 'Joo teed', (n, g) => { g.fx?.('gulp'); g.say(g.P, ['väike sõrm püsti', 'peen nagu krahv', 'kus suhkur on'][(n - 1) % 3], 2.4); }, 40, 'jõid salongis teed');
        teo(K, 'maal', -16.8, -6.3, 0, 'Vaata portreed', (n, g) => g.say(n > 2 ? onu : g.P, ['see on Torja nina', 'silmad käivad järele', 'jah, kellegi tädi'][(n - 1) % 3], 2.6), 30, 'vaatasid esivanemaid');
      } }
    }, tapp: []
  });
}
