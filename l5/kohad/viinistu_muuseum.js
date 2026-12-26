// Viinistu kunstimuuseum: the old fish factory by the sea, white with a dark red roof, on the real outline with its courtyard; inside an entrance hall, a big picture hall and a fish restaurant with windows on the sea, beside it the barrel galleries in old water tanks. Frame: +z the front with the door, -z the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6e2d8, SOKL = 0x8a867c, KAT = 0x6e3a30, PUNA = 0x9a3428, KL = 0x2a3c50, PUU = 0x8a6a48, TUME = 0x3c2c20, MU = 0x222226;
  const O = [[3.9, 16.9], [8, 16.9], [7.8, 18.7], [15, 18.6], [14.8, 16.9], [23.3, 17.2], [23.4, 19.9], [29.2, 19.9], [29.5, -8.7], [14.2, -8.7], [13.8, 15.6], [9, 15.5], [9, 10.7], [-10.9, 10.6], [-11.1, 14.8], [-24.7, 14.8], [-24.6, -14.7], [-30.2, -15.2], [-30, -17.2], [-32.1, -18], [-32.9, -20], [-31.2, -22.9], [-29.2, -23], [-26.8, -20.4], [-24.6, -20.2], [-24.5, -22.3], [-7.9, -22.1], [-8, -9], [-5.9, -8.9], [-5.9, -17.8], [35.5, -17.4], [35.4, .9], [37.5, 1], [37.4, 9.6], [39.5, 9.7], [39.5, 25.1], [23.2, 24.9], [23.3, 28.2], [3.6, 28.1]];
  const sees = (x, z) => { let c = false; for (let i = 0, j = O.length - 1; i < O.length; j = i++) if ((O[i][1] > z) != (O[j][1] > z) && x < (O[j][0] - O[i][0]) * (z - O[i][1]) / (O[j][1] - O[i][1]) + O[i][0]) c = !c; return c; };
  // our own paintings, sixteen of them on one canvas
  let MA;
  const maalid = K => {
    if (MA) return; let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, a, b = a) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, P = (c, l) => { g.fillStyle = c; g.beginPath(); l.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
      for (let n = 0; n < 16; n++) {
        const X = n % 4 * 128, Y = (n / 4 | 0) * 128; g.save(); g.beginPath(); g.rect(X, Y, 128, 128); g.clip(); g.translate(X, Y);
        if (n % 4 == 0) { F(['#8ab4d0', '#e0a060', '#6a7080', '#d8c8e0'][n / 4], 0, 0, 128, 70); F(['#2a5a7a', '#5a4a6a', '#3a4a52', '#4a7a8a'][n / 4], 0, 70, 128, 58); for (let i = 0; i < 26; i++) F('rgba(255,255,255,.4)', r() * 120, 74 + r() * 50, 6 + r() * 14, 2); P('#5a2a20', [[30, 82], [80, 82], [70, 96], [40, 96]]); P('#f0ead8', [[55, 30], [55, 80], [82, 74]]); O('#f8e070', 100, 26, 10); }
        else if (n == 1) { F('#c8b890', 0, 0, 128, 128); F('#2a3a5a', 30, 60, 68, 68); O('#d8a880', 64, 42, 22, 26); F('#e8c840', 36, 12, 56, 12); P('#e8c840', [[46, 24], [82, 24], [64, 2]]); O('#c8c8c8', 64, 60, 18, 12); F('#222', 54, 36, 5, 4); F('#222', 70, 36, 5, 4); }
        else if (n == 5) { F('#7aa84a', 0, 60, 128, 68); F('#bcd8e8', 0, 0, 128, 60); F('#f0ece0', 28, 46, 70, 38); O('#222', 50, 58, 13, 10); O('#222', 82, 72, 10, 8); F('#f0ece0', 92, 36, 24, 24); F('#e8a0a0', 104, 52, 16, 10); for (const x of [32, 46, 76, 90]) F('#e0dcd0', x, 82, 7, 22); }
        else if (n == 9) { F('#1c2430', 0, 0, 128, 128); O('#f4f0d0', 92, 32, 18); F('#0c0e12', 20, 50, 16, 78); P('#c83a2a', [[20, 50], [36, 50], [28, 30]]); O('#f8e878', 28, 45, 4); F('rgba(248,232,120,.25)', 30, 40, 98, 8); F('#2a3a50', 36, 100, 92, 28); }
        else if (n == 13) { F('#e8e0d0', 0, 0, 128, 128); for (let i = 0; i < 7; i++) { g.save(); g.translate(20 + i % 4 * 30, 30 + i * 13); g.rotate(r()); O(['#c8a040', '#8a9aa8', '#b85a40'][i % 3], 0, 0, 20, 7); P('#4a5a68', [[18, 0], [30, -8], [30, 8]]); O('#111', -12, -2, 2); g.restore(); } }
        else if (n % 2) { F(['#c83a2a', '#d8b040', '#2a5a9a', '#2a6a4a'][r() * 4 | 0], 0, 0, 128, 128); for (let i = 0; i < 9; i++) { const c = ['#111', '#f0ead8', '#c83a2a', '#e8b030', '#2a5a9a'][r() * 5 | 0]; if (r() < .4) O(c, r() * 128, r() * 128, 8 + r() * 26); else F(c, r() * 110, r() * 110, 6 + r() * 60, 6 + r() * 30); } }
        else { F('#cfd8e0', 0, 0, 128, 60); F('#6a7a42', 0, 60, 128, 68); for (let i = 0; i < 8; i++) { const x = r() * 128, y = 50 + r() * 20; P('#2c4a32', [[x - 10, y + 20], [x, y - 24], [x + 10, y + 20]]); } F('#8a3a2a', 50, 78, 36, 26); P('#4a2a1a', [[44, 80], [68, 58], [92, 80]]); F('#f0d870', 62, 86, 10, 10); }
        g.restore();
      }
    });
  };
  // a framed painting n, its middle at x, y, z, looking towards a
  const maal = (K, n, x, y, z, a, w = 1.4, h = 1.1) => {
    const f = K.mesh(new T.BoxGeometry(w + .14, h + .14, .06), K.mat(n % 3 ? 0x6a5030 : 0xb89040), x, y, z); f.rotation.y = a;
    const g = new T.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (n % 4 + u.getX(i)) / 4, 1 - ((n / 4 | 0) + 1 - u.getY(i)) / 4);
    const q = K.mesh(g, MA, x + Math.sin(a) * .045, y, z + Math.cos(a) * .045); q.rotation.y = a;
  };
  const tank = (K, x, z, r, y0, y1) => { K.mesh(new T.CylinderGeometry(r, r, y1 - y0, 20, 1, true), K.mat(VA), x, (y0 + y1) / 2, z); for (const y of [y1 - .5, y1 - 2.4]) K.mesh(new T.CylinderGeometry(r + .04, r + .04, .3, 20, 1, true), K.mat(PUNA), x, y, z); K.mesh(new T.ConeGeometry(r + .25, 1.2, 20), K.mat(KAT), x, y1 + .6, z); };
  // the outer walls: one-sided, so that from inside the sea is seen through
  const kest = (K, F, lahe, maa) => {
    const P = { [VA]: [], [SOKL]: [], [KL]: [], [KAT]: [] };
    const nel = (m, x0, z0, x1, z1, y0, y1) => P[m].push(x0, y0, z0, x1, y0, z1, x1, y1, z1, x0, y0, z0, x1, y1, z1, x0, y1, z0);
    const H = F + 6.6, PZ = [3.6, 6.8], PY = maa(33.5, 5.2) + 3.2;
    for (let i = 0; i < O.length; i++) {
      let [ax, az] = O[i], [bx, bz] = O[(i + 1) % O.length]; const L = Math.hypot(bx - ax, bz - az);
      let nx = (bz - az) / L, nz = -(bx - ax) / L; if (sees((ax + bx) / 2 + nx * .1, (az + bz) / 2 + nz * .1)) { [ax, az, bx, bz] = [bx, bz, ax, az]; nx = -nx; nz = -nz; }
      // from a to b seen from outside runs left to right
      if ((bx - ax) * nz - (bz - az) * nx < 0) { [ax, az, bx, bz] = [bx, bz, ax, az]; }
      const dx = (bx - ax) / L, dz = (bz - az) / L, at = (u, o = 0) => [ax + dx * u + nx * o, az + dz * u + nz * o];
      // the arch into the courtyard cuts the two walls of the east wing
      let tykid = [[0, L]], ava = null;
      if (Math.abs(nx) > .9 && ax > 29 && ax < 38 && Math.min(az, bz) < PZ[0] && Math.max(az, bz) > PZ[1]) { const u = (PZ[0] - az) / dz, v = (PZ[1] - az) / dz; ava = [Math.min(u, v), Math.max(u, v)]; tykid = [[0, ava[0]], [ava[1], L]]; }
      const riba = (m, u0, u1, y0, y1, o = 0) => nel(m, ...at(u0, o), ...at(u1, o), y0, y1);
      for (const [u0, u1] of tykid) { riba(SOKL, u0, u1, -4, F + .1); riba(VA, u0, u1, F + .1, H); if (lahe) { const n = Math.ceil((u1 - u0) / 3); for (let k = 0; k < n; k++) { const [x, z] = at(u0 + (u1 - u0) * (k + .5) / n, -.2); K.kastR(x, z, Math.atan2(nx, nz), (u1 - u0) / n / 2, .2, -4, H, null); } } }
      if (ava) riba(VA, ava[0], ava[1], PY, H);
      riba(KAT, 0, L, H, H + .55, .12);
      if (!lahe) continue;
      const n = Math.floor((L - 1) / 3.2); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 3.2, [x, z] = at(u); if (ava && u > ava[0] - 1 && u < ava[1] + 1) continue; for (const [y0, y1] of [[F + .9, F + 2.5], [F + 3.9, F + 5.5]]) { if (y0 < F + 2 && Math.hypot(x + 18, z - 14.8) < 3.4) continue; riba(VA, u - .8, u + .8, y0 - .12, y1 + .12, .03); riba(KL, u - .68, u + .68, y0, y1, .05); riba(VA, u - .03, u + .03, y0, y1, .07); } }
    }
    for (const t of T.ShapeUtils.triangulateShape(O.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, c] = t.map(i => O[i]), yles = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const [x, z] of yles ? [a, b, c] : [a, c, b]) P[KAT].push(x, H + .02, z); }
    for (const m in P) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P[m], 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(P[m].length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(+m)); }
    for (const x of [30, 37]) for (const z of PZ) K.box(x - 1, -3, z - .12, x + .6, PY, z + .12, K.mat(VA), false);
    K.box(29.5, PY, PZ[0], 37.4, PY + .12, PZ[1], K.mat(SOKL), false);
  };
  Koht({
    id: 'viinistu_muuseum', nimi: 'Viinistu kunstimuuseum', x: 56925, z: -25355, a: -.7505, r: 48, kaugus: 500, etak: [57708], takso: [56884, -25347, 0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, M = c => K.mat(c);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, F = maa(-18, 15.6) + .08;
      maalid(K); kest(K, F, 1, maa);
      // the door, its canopy and the sign
      K.box(-19.1, F - .1, 14.8, -16.9, F + .06, 16.8, M(SOKL), false); K.pind(-19.1, 14.8, -16.9, 16.8, F);
      K.box(-18.8, F, 14.8, -17.2, F + 2.3, 14.86, M(PUNA), false); K.box(-18.02, F, 14.86, -17.98, F + 2.3, 14.88, M(MU), false); for (const x of [-18.25, -17.75]) K.box(x - .04, F + 1, 14.86, x + .04, F + 1.25, 14.92, M(0xd8b040), false);
      K.box(-19.4, F + 2.5, 14.8, -16.6, F + 2.66, 16.2, M(KAT), false);
      { const s = K.silt('VIINISTU KUNSTIMUUSEUM', 8.4, .85, { bg: '#f0ece2', fg: '#8a2a20' }); s.position.set(-17.9, F + 3.25, 14.93); K.g.add(s); }
      K.uks(-18, 15, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.8, y: F });
      // the barrel galleries: two old water tanks
      tank(K, -31, 5, 4.6, -3, F + 4.6); K.ring(-31, 5, 4.6, -3, F + 5); tank(K, -31.2, -6.4, 4.2, -3, F + 5.6); K.ring(-31.2, -6.4, 4.2, -3, F + 6);
      { const y = maa(-31, 10); K.box(-31.9, y - .2, 9.45, -30.1, y + 2.4, 9.62, M(PUNA), false); const s = K.silt('TÜNNIGALERII', 3, .5, { bg: '#8a2a20', fg: '#f4ecd6' }); s.position.set(-31, y + 2.9, 9.68); K.g.add(s); K.uks(-31, 9.8, 0, { to: 'tynn', label: 'Mine tünni', w: 1.6, y }); }
      // the yard: a pile of suitcases, a great iron fish, a man smoking fish
      { const x0 = -9, z0 = 22, y = maa(x0, z0); for (let i = 0; i < 26; i++) { const k = i % 9, l = i / 9 | 0, q = K.mesh(new T.BoxGeometry(.8 - l * .08, .3, .55), M([0x6a3a28, 0x3a4a5a, 0x8a6a3a, 0x4a5a3a, 0x7a2a2a][i % 5]), x0 + (k % 3 - 1) * (.85 - l * .2), y + .15 + l * .31, z0 + ((k / 3 | 0) - 1) * (.6 - l * .15)); q.rotation.y = (i * 37 % 11 - 5) * .05; }
        K.takista(x0 - 1.3, y - 1, z0 - .9, x0 + 1.3, y + 1, z0 + .9);
        K.tegu({ id: 'kohvrid', x: x0, z: z0 + 1.7, y, r: 1.4, label: 'Loe kohvreid', fn: () => { const g = G(), n = o.kohvrid = (o.kohvrid || 0) + 1; g.say(g.P, ['kakskümmend kuus. vist sada', 'ühes on kindlasti kilu', 'keegi ei tulnud järgi'][(n - 1) % 3], 2.4); if (n == 1) g.add(25, 'lugesid kohvreid'); } }); }
      { const x = 21, z = 4, y = maa(x, z), S = (geo, c, u, v, w) => K.mesh(geo, M(c), u, v, w); K.box(x - .2, y - .5, z - .2, x + .2, y + 1.5, z + .2, M(MU)); S(new T.SphereGeometry(.9, 10, 7).scale(2.2, .8, .45), 0x8a9aa0, x, y + 2.1, z); S(new T.ConeGeometry(.75, 1.1, 4).rotateZ(-H2).scale(1, 1, .25), 0x6a7a82, x + 2.4, y + 2.1, z); S(new T.SphereGeometry(.13, 6, 4), 0x111114, x - 1.35, y + 2.3, z + .34);
        K.tegu({ id: 'kala', x, z: z + 1.4, y, r: 1.6, label: 'Kummarda raudkala', fn: () => { const g = G(); g.say(g.P, K.pick(['oo suur räim', 'kalur nutaks', 'see on kunst v', 'kala ei vasta']), 2.4); if (!o.kummardas) { o.kummardas = 1; g.add(40, 'kummardasid raudkala ees'); } } }); }
      for (const [x, z] of [[17, -3], [25, 13]]) { const y = maa(x, z); K.box(x - 1, y + .4, z - .25, x + 1, y + .48, z + .25, M(PUU), false); for (const q of [-.85, .75]) K.box(x + q, y - .3, z - .2, x + q + .1, y + .4, z + .2, M(TUME), false); K.takista(x - 1, y - .3, z - .25, x + 1, y + .48, z + .25); K.iste(x, z, 0, { h: .48, y }); }
      { const x = -3, z = 24.5, y = maa(x, z), m = K.inimene({ x, z: z - .8, y: maa(x, z - .8), a: 0, nimi: 'suitsutaja Kalle', pose: 'seisab', jutt: ['räim suitseb, muuseum ootab', 'kala on ka kunst', 'maja sees tehti enne kala. nüüd vaadatakse pilte', 'meri on teisel pool maja'], look: { top: 0x35502a, hair: 0x8a8a8a, age: 61 } });
        K.box(x - .5, y - .3, z, x + .5, y + 1.2, z + .7, M(0x3a3430)); K.box(x - .55, y + 1.2, z - .05, x + .55, y + 1.3, z + .75, M(MU), false); const suits = [0, 1, 2, 3].map(() => K.lahti(K.mesh(new T.SphereGeometry(.18, 6, 4), K.mat(0xc8c8c8, { transparent: true, opacity: .45 }), x, y + 1.5, z + .35))); K.tick((dt, t) => suits.forEach((s, i) => { const k = (t * .35 + i / 4) % 1; s.position.set(x + k * .5, y + 1.4 + k * 1.8, z + .35); s.scale.setScalar(.5 + k * 1.5); }));
        K.tegu({ id: 'raim', x: x + 1.3, z, y, r: 1.4, label: 'Söö suitsuräime (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'raha enne, räim pärast', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['näpud läigivad', 'pea ka v', 'meri suus']), 2.2); if (!o.raim) { o.raim = 1; g.add(45, 'sõid Viinistu suitsuräime'); } } }); }
    },
    kauge(K) { World.ground(56925, -25355); maalid(K); const y = (World.ground(...K.linna(-18, 15.6)) - K.g.position.y) || 0; for (const [x0, z0, x1, z1] of [[-24.6, -15, -11, 14.8], [-11, -9, 14, 10.6], [-6, -17.6, 35.4, -8.8], [29.4, -9, 39.5, 25], [3.6, 17, 29.4, 28]]) { K.box(x0, -3, z0, x1, y + 6.6, z1, K.mat(VA), false); K.box(x0, y + 6.6, z0, x1, y + 7.1, z1, K.mat(KAT), false); } K.mesh(new T.CylinderGeometry(4.6, 4.6, 8, 10), K.mat(VA), -31, y + 1, 5); },
    sees: (() => {
      const alus = K => { maalid(K); const W = K.G?.W, F = W.ground(...K.linna(-18, 15.6)) - K.g.position.y + .08; return F; };
      // a room: floor, ceiling and walls with holes [from, to, y0, y1] measured along the wall
      const tuba = (K, F, x0, z0, x1, z1, augud = {}, porand = 0x9a8a72, h = 4.6) => {
        K.pind(x0, z0, x1, z1, F);
        K.box(x0, F - .1, z0, x1, F, z1, K.mat(porand), false);
        K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(H2), K.mat(0xd8d4ca), (x0 + x1) / 2, F + h, (z0 + z1) / 2);
        for (const [k, X, Z, dx, dz, L] of [['n', x0, z0, 1, 0, x1 - x0], ['s', x0, z1, 1, 0, x1 - x0], ['w', x0, z0, 0, 1, z1 - z0], ['e', x1, z0, 0, 1, z1 - z0]]) {
          const t = k == 'n' || k == 'w' ? -.1 : .1, riba = (u0, u1, y0, y1) => { if (u1 - u0 > .01 && y1 - y0 > .01) K.box(X + dx * u0 + (dz ? Math.min(0, t * 2) : 0), F + y0, Z + dz * u0 + (dx ? Math.min(0, t * 2) : 0), X + dx * u1 + (dz ? Math.max(0, t * 2) : 0), F + y1, Z + dz * u1 + (dx ? Math.max(0, t * 2) : 0), K.mat(0xf0ece4), false); };
          let u = 0; for (const [a, b, y0, y1] of (augud[k] || [])) { riba(u, a, 0, h); riba(a, b, 0, y0); riba(a, b, y1, h); u = b; } riba(u, L, 0, h);
        }
        K.takista(x0 - .2, F - 1, z0 - .2, x1 + .2, F + h, z0); K.takista(x0 - .2, F - 1, z1, x1 + .2, F + h, z1 + .2); K.takista(x0 - .2, F - 1, z0, x0, F + h, z1); K.takista(x1, F - 1, z0, x1 + .2, F + h, z1);
      };
      const uksplaat = (K, F, x, z, a, silt) => { const q = K.mesh(new T.BoxGeometry(1.3, 2.3, .06), K.mat(PUU), x, F + 1.15, z); q.rotation.y = a; const s = K.silt(silt, 1.5, .34, { bg: '#2a2420', fg: '#f4ecd6' }); s.position.set(x + Math.sin(a) * .06, F + 2.55, z + Math.cos(a) * .06); s.rotation.y = a; K.g.add(s); };
      const pink = (K, F, x, z, a = 0) => { K.kastR(x, z, a, 1.1, .28, F + .36, F + .46, K.mat(TUME), false); for (const q of [-.95, .95]) K.kastR(x + Math.cos(a) * q, z - Math.sin(a) * q, a, .07, .24, F, F + .36, K.mat(MU), false); K.kastR(x, z, a, 1.1, .28, F, F + .46, null); K.iste(x, z, a, { h: .46, y: F }); };
      const valgus = { taevas: 0xfffaf0, maa: 0x9a9080 };
      // look at a picture: a button before it
      const vaata = (K, F, id, x, z, utle, nimi = 'Vaata maali') => K.tegu({ id, x, z, y: F, r: 1.25, label: nimi, fn: () => { const g = K.G, o = K.o, n = o[id] = (o[id] || 0) + 1; g.say(g.P, utle[(n - 1) % utle.length], 2.6); if (n == 1) { o.nahtud = (o.nahtud || 0) + 1; g.add(15, 'vaatasid maali'); if (o.nahtud == 8) g.add(150, 'said kunstiinimeseks'); } } });
      return {
        saal: { h: 4.6, valgus, tee(K) {
          const F = alus(K), G = () => K.G, o = K.o, x0 = -23.8, x1 = -11.6, z0 = -6, z1 = 14.5;
          tuba(K, F, x0, z0, x1, z1);
          K.uks(-18, z1 - .15, PI, { to: null, y: F, w: 1.5 }); uksplaat(K, F, -18, z1 - .05, PI, 'VÄLJA');
          K.uks(x1 - .2, 2, -H2, { to: 'galerii', label: 'Mine suurde saali', y: F }); uksplaat(K, F, x1 - .05, 2, -H2, 'SUUR SAAL');
          // the ticket desk
          K.box(-23.4, F, 9.2, -21, F + 1.0, 10, K.mat(PUU)); K.box(-23.5, F + 1.0, 9.1, -20.9, F + 1.08, 10.1, K.mat(TUME), false); K.box(-22.6, F + 1.08, 9.3, -22.2, F + 1.36, 9.7, K.mat(MU), false);
          const tadi = K.inimene({ x: -22.2, z: 11, y: F, a: PI, nimi: 'piletitädi Ilme', pose: 'seisab', jutt: ['kala lõhna enam pole. peaaegu', 'maale on üle neljasaja', 'jalad pühi ära', 'pilte ei näpita', 'meri on akna taga, restoranis'], look: { top: 0x5a3a6a, hair: 0xc8c0b8, age: 62, female: 1, glasses: 1 } });
          K.tegu({ id: 'pilet', x: -21.8, z: 8.3, y: F, r: 1.4, label: () => o.pilet ? 'Näita piletit' : 'Osta pilet (5 €)', fn: () => { if (o.pilet) return G().say(tadi, K.pick(['sama pilet, sama mees', 'kehtib küll']), 2.2); if (!G().maksa?.(5)) return G().say(tadi, 'kunst ei ole tasuta', 2.2); o.pilet = 1; G().say(tadi, 'head vaatamist', 2.2); G().add(30, 'ostsid muuseumipileti'); } });
          maal(K, 0, -23.66, F + 1.9, -2, H2, 2.4, 1.6); maal(K, 2, -23.66, F + 1.9, 2.5, H2, 1.8, 1.4); maal(K, 5, -21, F + 1.9, z0 + .14, 0, 2.2, 1.6); maal(K, 6, -15, F + 1.9, z0 + .14, 0, 1.6, 1.2); maal(K, 9, x1 - .14, F + 1.9, -2.6, -H2, 1.6, 1.6); maal(K, 11, x1 - .14, F + 1.9, 8, -H2, 2.0, 1.4);
          vaata(K, F, 'meri', -22.4, -2, ['meri. nagu aknast', 'paat on viltu', 'ma oskaks ka. ei oska']); vaata(K, F, 'lehm', -21, -4.7, ['lehm vaatab vastu', 'see lehm on rikkam kui mina', 'muu']); vaata(K, F, 'majakas', -13, -2.6, ['öö, majakas, kuu', 'keegi ei maga', 'natuke kurb']);
          pink(K, F, -17.6, 1, H2); pink(K, F, -17.6, 6, H2);
          K.asi('nagi', -12.3, 12.6, -H2, { y: F });
          K.valgus(-17.7, F + 3.8, 0, 0xfff0d8, 8, 12); K.valgus(-17.7, F + 3.8, 9, 0xfff0d8, 8, 12);
        } },
        galerii: { h: 4.6, valgus, tee(K) {
          const F = alus(K), G = () => K.G, o = K.o, x0 = -10.4, x1 = 13.2, z0 = -8.5, z1 = 10.2;
          tuba(K, F, x0, z0, x1, z1, {}, 0x6e6258);
          K.uks(x0 + .2, 2, H2, { to: 'saal', label: 'Mine fuajeesse', y: F }); uksplaat(K, F, x0 + .05, 2, H2, 'FUAJEE');
          K.uks(2, z0 + .2, 0, { to: 'resto', label: 'Mine restorani', y: F }); uksplaat(K, F, 2, z0 + .05, 0, 'RESTORAN');
          for (const [n, x, z, a] of [[4, -7, z0 + .14, 0], [13, -3, z0 + .14, 0], [8, 6.5, z0 + .14, 0], [1, 10.4, z0 + .14, 0], [3, x1 - .14, -4, -H2], [7, x1 - .14, 1, -H2], [12, x1 - .14, 6, -H2], [10, 9, z1 - .14, PI], [14, 3, z1 - .14, PI], [15, -3, z1 - .14, PI], [2, -7.5, z1 - .14, PI]]) maal(K, n, x, F + 1.9, z, a, n == 13 ? 2.4 : 1.8, n % 2 ? 1.8 : 1.3);
          vaata(K, F, 'kilud', -3, -7.2, ['kilud lendavad', 'isa püüdis neid siin', 'kõht läks tühjaks']); vaata(K, F, 'mees', 10.4, -7.2, ['kalur kübaraga', 'nagu mu onu', 'habe on hästi tehtud']); vaata(K, F, 'ruut', 11.8, 1, ['punane ruut. sügav', 'tagurpidi ta on', 'see maksab rohkem kui opel']); vaata(K, F, 'mets', -7.5, 8.9, ['metsatalu', 'sauna ei paista', 'koduigatsus']); vaata(K, F, 'ring', 3, 8.9, ['ringid räägivad', 'ei räägi midagi', 'kuraator nutaks']);
          // a partition in the middle with a painting on both faces
          K.box(.8, F, -1.6, 1.1, F + 3, 3.6, K.mat(0x7a2e28)); maal(K, 6, .72, F + 1.7, 1, -H2, 2.6, 1.8); maal(K, 9, 1.18, F + 1.7, 1, H2, 2.6, 1.8);
          // the statue, modestly under a mosaic
          { const x = -4.5, z = 1.5, S = (geo, c, y, dx = 0, dz = 0) => K.mesh(geo, K.mat(c), x + dx, F + y, z + dz); K.box(x - .45, F, z - .45, x + .45, F + .8, z + .45, K.mat(0x4a4642)); for (const q of [-.14, .14]) S(new T.CylinderGeometry(.11, .09, .9, 7), 0xd8d4cc, 1.25, q); S(new T.CylinderGeometry(.26, .2, .75, 9), 0xd8d4cc, 2.05); S(new T.SphereGeometry(.19, 9, 7), 0xd8d4cc, 2.65); for (let i = 0; i < 24; i++) S(new T.BoxGeometry(.11, .11, .11), [0xd8a080, 0xc89070, 0xe8c0a0, 0xb88060][i * 7 % 4], 1.56 + (i / 8 | 0) * .11, (i % 4 - 1.5) * .11, (i / 4 & 1) ? .2 : -.2);
            vaata(K, F, 'kuju', x, z + 1.4, ['kunst. täitsa paljas', 'udune koht', 'ema ei tohi näha'], 'Uuri kuju'); }
          const valvur = K.inimene({ x: 9.5, z: 6.5, y: F, a: -2.3, nimi: 'saalitädi Õie', pose: 'seisab', jutt: ['vaata silmadega', 'see seal on originaal. kõik on', 'kalatehasest kunstitempliks', 'vaiksemalt, pildid magavad'], look: { top: 0x2a3a5a, hair: 0x9a9a9a, age: 66, female: 1 } });
          K.tegu({ id: 'nupi', x: 10.9, z: 5.6, y: F, r: 1.4, label: 'Katsu maali', fn: () => { const g = G(); g.fx?.('beep'); g.say(valvur, K.pick(['KÄPAD EEMALE', 'see pole sinu õlu', 'järgmine kord viskan välja']), 2.4); if (!o.katsus) { o.katsus = 1; g.add(20, 'katsusid kunsti'); } } });
          pink(K, F, 5.5, 1, H2); pink(K, F, -2, 5, 0);
          K.valgus(-4, F + 3.8, 1, 0xfff0d8, 8, 13); K.valgus(7, F + 3.8, 1, 0xfff0d8, 8, 13);
        } },
        resto: { h: 3.8, valis: true, valgus, tee(K) {
          const F = alus(K), G = () => K.G, o = K.o, x0 = -5.4, x1 = 22, z0 = -17.2, z1 = -9.2, L = x1 - x0;
          tuba(K, F, x0, z0, x1, z1, { n: [1, 5.6, 9.6, 14.2, 18.2, 22.8].reduce((l, a) => (l.push([a, a + 3.6, .7, 2.9]), l), []) }, 0x7a5a3c, 3.8);
          for (const a of [1, 5.6, 9.6, 14.2, 18.2, 22.8]) { K.box(x0 + a + 1.77, F + .7, z0 - .08, x0 + a + 1.83, F + 2.9, z0, K.mat(TUME), false); K.box(x0 + a, F + .66, z0 - .06, x0 + a + 3.6, F + .74, z0 + .16, K.mat(PUU), false); }
          K.uks(2, z1 - .2, PI, { to: 'galerii', label: 'Mine saali', y: F }); uksplaat(K, F, 2, z1 - .05, PI, 'SUUR SAAL');
          // the bar at the east end
          K.box(18.4, F, -15.4, 19.2, F + 1.05, -11.2, K.mat(0x35607a)); K.box(18.3, F + 1.05, -15.5, 19.3, F + 1.12, -11.1, K.mat(TUME), false); K.box(21.4, F, -15.2, 21.9, F + 2.2, -11.4, K.mat(TUME));
          for (let i = 0; i < 14; i++) K.mesh(new T.CylinderGeometry(.05, .06, .3, 6), K.mat([0x2a6a3a, 0x8a5a1a, 0x3a5a8a, 0xc8c8c8][i % 4]), 21.3, F + (i % 2 ? 2.35 : 1.45), -14.9 + i * .25);
          const mees = K.inimene({ x: 20.2, z: -13.3, y: F, a: -H2, nimi: 'kelner Janek', pose: 'seisab', jutt: ['täna on kala. eile oli kala', 'aken on tasuta', 'räim tuli hommikul', 'Soome on seal. kusagil', 'supp on kuum, kelner mitte'], look: { top: 0xf0ece0, hair: 0x4a3018, age: 33 } });
          const roog = (id, z, label, hind, p, tegi, utle) => K.tegu({ id, x: 17.6, z, y: F, r: .9, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(mees, 'raha enne, kala pärast', 2.2); g.fx?.('gulp'); if (id == 'olu' && g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, K.pick(utle), 2.4); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
          roog('supp', -14.6, 'Söö kalasuppi (6 €)', 6, 60, 'sõid Viinistu kalasuppi', ['supp nagu vanaemal', 'silm vaatas lusikast', 'kuum raisk']); roog('ahven', -13.1, 'Söö praeahvenat (9 €)', 9, 80, 'sõid praeahvenat', ['luu kurgus', 'krõbe nahk', 'meri taldrikul']); roog('olu', -11.6, 'Joo õlu (3 €)', 3, 25, 'jõid mere ääres õlut', ['meri läks ilusamaks', 'vaht vuntsides', 'kala tahab ujuda']);
          // tables along the windows
          for (const x of [-2.4, 2.8, 8, 13]) {
            K.box(x - .6, F + .72, -15.8, x + .6, F + .78, -14.6, K.mat(0xc89a60), false); K.box(x - .06, F, -15.26, x + .06, F + .72, -15.14, K.mat(MU), false); K.takista(x - .6, F, -15.8, x + .6, F + .78, -14.6);
            for (const s of [-1, 1]) { const cx = x + s * 1.0; K.box(cx - .24, F + .4, -15.44, cx + .24, F + .46, -14.96, K.mat(TUME), false); K.box(cx + s * .2, F + .46, -15.44, cx + s * .26, F + 1.0, -14.96, K.mat(TUME), false); K.box(cx - .04, F, -15.24, cx + .04, F + .4, -15.16, K.mat(MU), false); K.iste(cx, -15.2, -s * H2, { h: .46, y: F }); }
            K.mesh(new T.CylinderGeometry(.22, .22, .02, 10), K.mat(0xf4f0e8), x - .25, F + .79, -15.2); K.mesh(new T.SphereGeometry(.07, 7, 5).scale(2.4, .4, 1), K.mat(0xb8862e), x - .25, F + .82, -15.2); K.mesh(new T.CylinderGeometry(.05, .04, .15, 7), K.mat(0xd8a830), x + .3, F + .86, -15.0);
          }
          K.tegu({ id: 'aken', x: 5.4, z: -16.4, y: F, r: 1.2, label: 'Vaata merd', fn: () => { const g = G(); g.say(g.P, K.pick(['meri. suur ja märg', 'kajakas vahib mu kala', 'sinna tahaks sõita', 'lained ei maksa piletit']), 2.6); if (!o.meri2) { o.meri2 = 1; g.add(30, 'vaatasid aknast merd'); } } });
          maal(K, 13, 8, F + 1.8, z1 - .14, PI, 2.4, 1.6); maal(K, 8, 14, F + 1.8, z1 - .14, PI, 1.8, 1.3);
          K.valgus(2, F + 3, -12, 0xffd8a0, 7, 11); K.valgus(14, F + 3, -12, 0xffd8a0, 7, 11);
        } },
        tynn: { h: 4.2, valgus: { taevas: 0xd8e0f0, maa: 0x605850 }, tee(K) {
          maalid(K); const G = () => K.G, o = K.o, W = K.G.W, F = W.ground(...K.linna(-31, 10)) - K.g.position.y, cx = -31, cz = 5, R = 4.4;
          K.pind(cx - R, cz - R, cx + R, cz + R, F);
          K.mesh(new T.CircleGeometry(R + .1, 16).rotateX(-H2), K.mat(0x4a4440), cx, F + .01, cz); K.mesh(new T.CircleGeometry(R + .1, 16).rotateX(H2), K.mat(0x2a2622), cx, F + 4.2, cz);
          for (let i = 0; i < 16; i++) { const t = (i + .5) / 16 * PI * 2, x = cx + Math.sin(t) * (R + .1), z = cz + Math.cos(t) * (R + .1); K.kastR(x, z, t, R * Math.tan(PI / 16) + .03, .1, F, F + 4.2, K.mat(i % 2 ? 0x8a4a30 : 0x7c4028)); }
          K.uks(cx, cz + R - .2, PI, { to: null, y: F, w: 1.4 }); uksplaat(K, F, cx, cz + R - .08, PI, 'VÄLJA');
          for (const [n, t] of [[12, 1.9], [3, 2.75], [7, 3.55], [15, 4.4]]) maal(K, n, cx + Math.sin(t) * (R - .1), F + 1.8, cz + Math.cos(t) * (R - .1), t + PI, 1.3, 1.1);
          // the great fish turning under the ceiling
          const kala = K.lahti(new T.Group()); kala.position.set(cx, F + 3.1, cz); K.g.add(kala);
          K.mesh(new T.SphereGeometry(.45, 10, 7).scale(2.6, .9, .7), K.mat(0xc8a040), 0, 0, 0, kala); K.mesh(new T.ConeGeometry(.45, .7, 4).rotateZ(-H2).scale(1, 1, .2), K.mat(0xa87828), 1.45, 0, 0, kala); for (const s of [-1, 1]) K.mesh(new T.SphereGeometry(.08, 6, 4), K.mat(MU), -.85, .1, s * .26, kala);
          let kiirus = .3; K.tick(dt => { kala.rotation.y += dt * kiirus; kiirus = Math.max(.3, kiirus - dt * .8); });
          K.tegu({ id: 'lykka', x: cx, z: cz, y: F, r: 1.3, label: 'Puhu kala pöörlema', fn: () => { kiirus = 3.5; G().say(G().P, K.pick(['kala sai hoo sisse', 'installatsioon liigub', 'kunstnik ei näinud']), 2.2); if (!o.puhus) { o.puhus = 1; G().add(30, 'osalesid kunstis'); } } });
          K.tegu({ id: 'kaja', x: cx - 2.4, z: cz + 1, y: F, r: 1.4, label: 'Hüüa tünnis', fn: () => { const g = G(), s = K.pick(['KILU', 'ÕLUT', 'HALLOO']); g.say(g.P, s, 1.2); g.hiljem?.(1.3, () => g.say(g.P, s.toLowerCase() + ' ' + s.toLowerCase() + '...', 1.8)); if (!o.kajas) { o.kajas = 1; g.add(20, 'kontrollisid tünni kaja'); } } });
          K.valgus(cx, F + 2.6, cz, 0xffe0b0, 9, 9);
        } }
      };
    })(), tapp: []
  });
}
