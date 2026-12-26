// Tolkuse raba and the Rannametsa watch tower: a wooden tower on a pine covered dune, a boardwalk across the bog to the big pool. Frame: the middle of the tower, +z south, the sea far to the west (-x).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x9a7446, TUME = 0x5e4630, LAUD = 0xb08c5c;
  const LAE = 5, R0 = 7, R1 = 22, H = LAE + 18; // the flat top of the dune, its foot, the platform
  const luide = (x, z) => { const d = Math.hypot(x, z); return d <= R0 ? LAE : d >= R1 ? 0 : LAE * (R1 - d) / (R1 - R0); };
  const TEE = [[-13, 9], [-60, 30], [-105, 80], [-160, 100], [-209, 147]]; // the boardwalk, to the edge of the pool
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 8) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const tala = (a, b, r, c) => { const A = new T.Vector3(...a), D = new T.Vector3(...b).sub(A), m = K.mesh(new T.CylinderGeometry(r, r, D.length(), 5), K.mat(c), ...A.addScaledVector(D, .5).toArray()); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize()); };
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y ?? maa(x, z) + luide(x, z), r: o.r || 1.6, label, fn: () => { const G = K.G; if (o.fx) G.fx(o.fx); G.say(G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    return { B, CY, tala, maa, tegu };
  };
  function torn(K) {
    const { B, tala, CY } = abi(K), jalg = (s, t, y) => { const k = 3.4 - 1.2 * (y - LAE) / (H - LAE); return [s * k, y, t * k]; };
    for (const s of [-1, 1]) for (const t of [-1, 1]) tala(jalg(s, t, LAE - .5), jalg(s, t, H + 3.2), .17, TUME);
    for (let i = 0; i < 4; i++) { const y = LAE + i * 4.5, n = y + 4.5; for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) { tala(jalg(...a, y), jalg(...b, n), .06, PUIT); tala(jalg(...b, y), jalg(...a, n), .06, PUIT); tala(jalg(...a, n), jalg(...b, n), .1, TUME); } }
    for (let i = 0; i < 8; i++) { const y = LAE + i * 2.25, s = i % 2 ? -1 : 1; tala([-1.6 * s, y, i % 2 ? .6 : -.6], [1.6 * s, y + 2.25, i % 2 ? .6 : -.6], .13, LAUD); tala([-1.6 * s, y + 1, i % 2 ? 1 : -1], [1.6 * s, y + 3.25, i % 2 ? 1 : -1], .04, TUME); B(1.6 * s - .55, y + 2.15, -1.1, 1.6 * s + .55, y + 2.27, 1.1, LAUD); }
    B(-3, H - .25, -3, 3, H, 3, LAUD);
    for (const [x0, z0, x1, z1] of [[-3, -3, 3, -3], [3, -3, 3, 3], [3, 3, -3, 3], [-3, 3, -3, -3]]) for (const h of [.55, 1.1]) tala([x0, H + h, z0], [x1, H + h, z1], .06, TUME);
    for (let q = -3; q <= 3; q += 1) for (const [x, z] of [[q, -3], [q, 3], [-3, q], [3, q]]) tala([x, H, z], [x, H + 1.1, z], .045, TUME);
    const k = K.mesh(new T.ConeGeometry(4.2, 1.6, 4), K.mat(0x4a3a2e), 0, H + 4, 0); k.rotation.y = PI / 4; CY(0, H + 4.7, 0, .04, .04, 1.3, TUME, 5);
  }
  // the dune with its pines; far pieces of the bog
  function maastik(K) {
    const { B, CY } = abi(K);
    { const n = 28, P = [], p = (r, i, y) => { const a = i / n * PI * 2; return [Math.sin(a) * r, y, Math.cos(a) * r]; }, kolm = (a, b, c) => P.push(...a, ...b, ...c);
      for (let i = 0; i < n; i++) { kolm([0, LAE + .03, 0], p(R0, i, LAE + .03), p(R0, i + 1, LAE + .03)); kolm(p(R0, i, LAE + .03), p(R1, i, -.3), p(R1, i + 1, -.3)); kolm(p(R0, i, LAE + .03), p(R1, i + 1, -.3), p(R0, i + 1, LAE + .03)); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(0xc2ab72)); }
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) { const a = r() * PI * 2, d = 6 + r() * 19, x = Math.sin(a) * d, z = Math.cos(a) * d; if (x < -8 && z > 2 && z < 16 || Math.abs(x) < 2.5 && z > 0 || x < -14 && Math.abs(z) < 8) continue; const y = luide(x, z), h = 4 + r() * 4; CY(x, y - .2, z, .1, .2, h, 0x8a5a38, 5); K.mesh(new T.ConeGeometry(1.1 + r() * .7, 2.2 + r(), 7), K.mat(r() < .5 ? 0x2f4a2a : 0x3b5732), x, y + h + .5, z); K.ring(x, z, .22, y - 1, y + 3); }
  }
  function laudtee(K) {
    const { B, CY, maa } = abi(K);
    for (let i = 0; i < TEE.length - 1; i++) { const [ax, az] = TEE[i], [bx, bz] = TEE[i + 1], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bx - ax, bz - az), n = Math.ceil(L / .9); for (let j = 0; j <= n; j++) { const x = ax + (bx - ax) * j / n, z = az + (bz - az) * j / n, y = maa(x, z) + luide(x, z); const m = K.mesh(new T.BoxGeometry(1.5, .08, .82), K.mat(j % 7 == 3 ? 0x8a6a48 : LAUD), x, y + .08, z); m.rotation.y = a; if (j % 8 == 0) { const p = K.mesh(new T.BoxGeometry(.1, .5, .1), K.mat(TUME), x + Math.cos(a) * .82, y + .1, z - Math.sin(a) * .82); p.rotation.y = a; } } }
    let s = 31; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < TEE.length - 1; i++) for (let j = 0; j < 14; j++) { const [ax, az] = TEE[i], [bx, bz] = TEE[i + 1], t = r(), side = r() < .5 ? -1 : 1, d = 2.5 + r() * 9, a = Math.atan2(bx - ax, bz - az), x = ax + (bx - ax) * t + Math.cos(a) * d * side, z = az + (bz - az) * t - Math.sin(a) * d * side, y = maa(x, z), h = .9 + r() * 1.8; CY(x, y, z, .03, .09, h, 0x6a5a48, 5); K.mesh(new T.ConeGeometry(.3 + r() * .4, h * .8, 6), K.mat(0x52663a), x, y + h, z); const m = K.mesh(new T.SphereGeometry(.5 + r() * .6, 6, 4), K.mat(r() < .5 ? 0xa0603a : 0x8a8a3a), x + 1.4, y - .05, z + .7); m.scale.y = .28; }
    // the viewing deck at the pool
    const [x, z] = TEE[TEE.length - 1], y = maa(x, z); B(x - 3, y - .2, z - 2.5, x + 2, y + .14, z + 2.5, LAUD); for (const q of [-2.4, 2.4]) B(x - 3, y + .1, z + q - .05, x - 2.9, y + 1, z + q + .05, TUME); B(x - 3, y + .9, z - 2.45, x - 2.9, y + 1, z - .8, TUME); B(x - 3, y + .9, z + .8, x - 2.9, y + 1, z + 2.45, TUME); B(x - .2, y + .14, z - 2.3, x + 1.7, y + .55, z - 1.8, PUIT, true); K.iste(x + .8, z - 2.05, 0, { h: .41, y: y + .14 });
  }
  function valis(K) {
    const A = abi(K), { B, CY, tegu, maa } = A;
    maastik(K); torn(K); laudtee(K);
    K.pind(-R1, -R1, R1, R1, (x, z) => Math.hypot(x, z) < R1 ? luide(x, z) : -1e9);
    for (const s of [-1, 1]) for (const t of [-1, 1]) K.takista(s * 3.4 - .25, LAE - 1, t * 3.4 - .25, s * 3.4 + .25, H, t * 3.4 + .25);
    K.uks(-1.6, 1.4, 0, { to: 'tipp', label: 'Roni torni, 18 m', y: LAE, w: 1.2 });
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; B(x - .06, y - 1.6, z - .1, x + .06, y - h / 2, z - .02, TUME); };
    silt('RANNAMETSA VAATETORN\nTOLKUSE RABA 2,2 km', 2.6, .8, 3.4, LAE + 1.6, 5.2, -.2, { bg: '#4a3a2a', fg: '#f0ead8' });
    { const [x, z] = TEE[0], y = maa(x, z) + luide(x + 1.2, z + 1.6); silt('LAUKA PEALE\n250 m', 1.5, .7, x + 1.2, y + 1.6, z + 1.6, H2, { bg: '#2f4a2a', fg: '#f0ead8' }); tegu('silt', x + 1.6, z + .8, 'Loe silti', ['karu eest vastutust ei võeta', 'ära astu kõrvale, raba võtab saapa', 'laudtee on libe, eriti kainelt'], { y: maa(x + 1.6, z + .8) + luide(x + 1.6, z + .8) }); }
    { const [x, z] = TEE[1], y = maa(x, z); tegu('joh', x, z, 'Korja jõhvikaid', ['hapu, nägu läks sõlme', 'peotäis. pool läks taskusse, pool maha', 'see polnud jõhvikas'], { y, fx: 'gulp', p: [20, 'korjasid jõhvikaid'] }); }
    { const [x, z] = TEE[2], y = maa(x, z); CY(x + 1.4, y, z, .5, .6, .3, 0x5a7a3a); K.mesh(new T.SphereGeometry(.18, 8, 6), K.mat(0x6a9a3a), x + 1.4, y + .42, z); for (const s of [-.08, .08]) K.mesh(new T.SphereGeometry(.05, 6, 5), K.mat(0xe8d84a), x + 1.4 + s, y + .57, z - .08); tegu('konn', x, z, 'Räägi konnaga', ['konn ütles krooks ja mõtles seda', 'ta pole prints, küsisin', 'vaatas mind nagu maksuametnik'], { y, p: [10, 'ajasid konnaga juttu'] }); }
    { const [x, z] = TEE[3], y = maa(x, z); tegu('vaikus', x, z, 'Kuula vaikust', ['nii vaikne, et kuulen oma pohmelli', 'üks sääsk, aga väga veendunud', 'keegi mulksatas soos. mitte mina'], { y }); }
    { const [x, z] = TEE[TEE.length - 1], y = maa(x, z) + .14; tegu('lauka', x - 2.3, z, 'Kasta jalg laukasse', ['KÜLM KÜLM KÜLM', 'vesi on pruun nagu kali', 'midagi puudutas varvast'], { y, fx: 'splash', p: [40, 'käisid rabalaukas'] }); tegu('laugas', x - 1.5, z + 1.8, 'Vaata lauka sisse', ['põhja ei paista, hea ongi', 'sealt vaatab keegi habemega, see olen mina'], { y }); }
    K.inimene({ x: 4.5, z: 3, y: LAE, a: -.6, look: { top: 0x3f5a46, pants: 0x4a4238, age: 63, beard: 1, hat: 1 }, nimi: 'matkaja Ülo', jutt: ['üleval näeb merd, kui silmad kaasa võtta', 'käisin laukas, sokk jäi sinna', 'see luide oli enne mere rand', 'trepp on pikk, alla on lühem'] });
  }
  function tipp(K) {
    const A = abi(K), { B, tegu, tala, CY } = A;
    maastik(K); torn(K); laudtee(K);
    K.pind(-3, -3, 3, 3, H);
    for (const [a, b, c, d] of [[-3.3, -3.3, 3.3, -2.9], [-3.3, 2.9, 3.3, 3.3], [-3.3, -3.3, -2.9, 3.3], [2.9, -3.3, 3.3, 3.3]]) K.takista(a, H - 1, b, c, H + 2, d);
    B(-.6, H, -.6, .6, H + .06, .6, TUME); K.uks(0, 0, 0, { to: null, label: 'Mine alla', y: H, w: 1 });
    // the sea on the horizon: further than the map is drawn
    { const m = new T.Mesh(new T.PlaneGeometry(130, 900), new T.MeshBasicMaterial({ color: 0x5f86a6, fog: false })); m.rotation.x = -H2; m.position.set(-430, 1, 0); m.userData.kaugelt = 1; K.g.add(K.lahti(m)); }
    tegu('meri', -2.2, 0, 'Vaata merd', ['seal see on, Pärnu laht, sinine triip', 'meri paistab, Läti mitte', 'üks purjekas v on see vahulaine', 'sealtpoolt tuleb tuul ja kõik halb'], { y: H, p: [60, 'nägid tornist merd'] });
    tegu('raba', 0, 2.2, 'Vaata raba', ['laukad läigivad nagu kiilaspead', 'laudtee lookleb, kes selle tegi oli tubli', 'näen kohta, kuhu mu müts jäi'], { y: H });
    tegu('sylita', 2.2, 0, 'Sülita alla', ['lendas kaua, väga rahuldav', 'tuul tõi tagasi', 'alt karjuti midagi'], { y: H });
    K.iste(0, -2.4, 0, { h: .45, y: H }); B(-1, H + .38, -2.65, 1, H + .45, -2.15, PUIT, true);
  }
  Koht({ id: 'tolkuse_raba', nimi: 'Tolkuse raba vaatetorn', x: -10956, z: 140485, a: 0, r: 260, kaugus: 420, etak: [], jata: true, valis, kauge: torn, sees: { tipp: { valis: true, auk: false, h: 6, tee: tipp } }, tapp: [] });
}
