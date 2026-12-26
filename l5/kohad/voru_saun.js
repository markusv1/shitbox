// Võru saun: the sauna of level 3 again, on the shore of the small lake Albri near Võru: log house (tuba, ees, saun), terrace, dock, the wooden fish, the neighbour and the big dog. Frame: the middle of the house, +z the lake (west), +x south.
{
  const T = THREE, PI = Math.PI, VAR = 2.9;
  const NIIS = ['siin on soe', 'kelle diivan see on', 'juua on v', 'kes siin peeretas'], LAUL = ['oo Võru saun, oo Võru saun', 'lund on palju, viina vähe', 'naaber, tule välja', 'meil on külm ja hea', 'OOOOOOOOO'];
  const LEIL = [['mõnus', 'viska veel', 'ma ei tunne veel midagi'], ['oi oi oi', 'mu kõrvad', 'kes ukse kinni pani'], ['KURAT KUUM', 'MA KÜPSEN', 'VÄLJA']];
  const PAI = [['oi kui karvane', 'nagu diivan', 'palju selline maksab'], ['kõht ka v', 'nii pehme', 'ta on minust suurem'], ['APPI', 'hahaha ta lakub', 'ta on ka märg']];
  const AKEN = [['ees', -5, 1.6, 1.2, 1], ['ees', -3.5, 1.6, .9, 1], ['ees', 6.2, 1.7, .7, .6], ['louna', 2.3, 1.6, 1.2, 1], ['louna', -2.6, 1.8, .8, .5], ['pohi', 0, 1.6, 1.2, 1], ['taga', -3, 1.6, 1.2, 1], ['taga', 1, 1.6, 1.2, 1]];
  const maa = (K, x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  const porand = (K, x0, z0, x1, z1) => { let y = -9; for (let x = x0; x <= x1 + .1; x += (x1 - x0) / 6) for (let z = z0; z <= z1 + .1; z += (z1 - z0) / 6) y = Math.max(y, maa(K, x, z)); return Math.max(.3, y + .06); };
  const veeY = K => { const w = K.G?.W?.vesi?.(...K.linna(4.5, 25)); return w == null ? maa(K, 4.5, 25) + .65 : w - K.g.position.y; };
  const korrus = K => porand(K, -7.2, -4.6, 7.2, 4.6), dokk = (K, F, z) => z < 10 ? F - .05 + (dokk(K, F, 10) - F + .05) * Math.max(0, z - 7.4) / 2.6 : Math.max(maa(K, 4.5, z) + .1, veeY(K) + .35);
  const liim = (K, l, p, x = 0, y = 0, z = 0) => { const P = [], N = [], C = [], c = new T.Color(); for (const [g, col] of l) { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); c.set(col); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(c.r, c.g, c.b); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return K.mesh(o, K.mat(0xffffff, { vertexColors: true }), x, y, z, p); };
  const BX = (w, h, d, x = 0, y = 0, z = 0) => new T.BoxGeometry(w, h, d).translate(x, y, z), ICO = (r, x, y, z, s, d = 1) => { const g = new T.IcosahedronGeometry(r, d); if (s) g.scale(...s); return g.translate(x, y, z); };
  let PT;
  function puit(K) {
    PT ||= K.tex(256, 256, g => { g.fillStyle = '#c9c0b4'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) { const y = i * 64; g.fillStyle = i % 2 ? 'rgba(255,240,215,.18)' : 'rgba(60,30,0,.1)'; g.fillRect(0, y, 256, 64); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, y + 7, 256, 7); g.fillStyle = '#5a4230'; g.fillRect(0, y, 256, 6); g.fillStyle = 'rgba(60,30,0,.2)'; for (let k = 0; k < 4; k++) g.fillRect((k * 71 + i * 43) % 220, y + 24 + (k * 13) % 30, 26 + k * 9, 3); } });
    PT.map.wrapS = PT.map.wrapT = T.RepeatWrapping; PT.emissiveIntensity = .08;
    const v = c => { const m = PT.clone(); m.color.set(c); return m; }; return { palk: v(0xbd7a45), sise: v(0xffdcae), laud: v(0xcf9c6a), terr: v(0xb89a80), lava: v(0xfff0c8), katus: v(0x7d7894) };
  }
  const tekst = (K, kes, t, s = 2.4) => K.G.say(kes, t, s), mina = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), heli = (K, n) => K.G.fx?.(n), suits = (K, x, y, z, n, c, o) => { const [X, Z] = K.linna(x, z); K.G.puff?.(new T.Vector3(X, K.g.position.y + y, Z), n, c, o); };
  const poisid = K => (K.G.crew || []).filter(g => !g.own && g.p.distanceTo(K.G.P.p) < 8);

  function aed(K, F, M) {
    const c = col => K.mat(col), maaY = (x, z) => maa(K, x, z), sile = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, m, s);
    sile(-7, F - .2, 4.6, 7, F - .05, 7.4, M.terr); K.pind(-7, 4.5, 7, 7.45, F - .05); for (const x of [-6.9, -3.5, -.9, 3, 6.9]) sile(x - .08, F - 2, 7.22, x + .08, F - .2, 7.38, c(0x5a432b));
    for (const [a, b, d, e] of [[-7.06, 4.6, -6.94, 7.4], [6.94, 4.6, 7.06, 6], [-7, 7.34, -1, 7.44], [6, 7.34, 7, 7.44]]) K.takista(a, F - 2, b, d, F - .12, e);
    { const z0 = 7.4, z1 = 9.8, y1 = maaY(1, z1); K.pind(-1, z0, 3, z1, (x, z) => F - .05 + (y1 - F + .05) * Math.min(1, Math.max(0, (z - z0) / (z1 - z0)))); for (let i = 0; i < 6; i++) { const y = F - .05 + (y1 - F + .05) * (i + 1) / 6; sile(-1, y - .5, z0 + i * .4, 2.95, y, z0 + i * .4 + .42, M.terr); } }
    { const y1 = maaY(9.2, 6.7); K.pind(7, 6, 9.2, 7.4, x => F - .05 + (y1 - F + .05) * Math.min(1, Math.max(0, (x - 7) / 2.2))); for (let i = 0; i < 5; i++) { const y = F - .05 + (y1 - F + .05) * (i + 1) / 5; sile(7 + i * .44, y - .5, 6, 7.46 + i * .44, y, 7.4, M.terr); } }
    K.pind(3, 7.4, 6, 26, (x, z) => dokk(K, F, z));
    for (let z = 7.4; z < 25.9; z += .62) { const y = dokk(K, F, z + .31); sile(3.05, y - .14, z, 5.95, y, z + .57, M.terr); }
    for (let z = 10; z < 26.1; z += 2.65) for (const x of [3.08, 5.92]) sile(x - .09, -3, z - .09, x + .09, dokk(K, F, z) + (z > 19 ? .4 : -.02), z + .09, c(0x4a3522), z > 19);
    for (let z = 7.4; z < 18; z += 1) for (const x of [2.99, 6.01]) K.takista(x - .04, -3, z, x + .04, dokk(K, F, z + 1) - .2, z + 1);
    const G = porand(K, -42, -3, -32, 5), seina = c(0xc9a24a), valge = c(0xf3f1ea);
    K.box(-42, G - 2.5, -3, -32, G + 3.2, 5, seina); sile(-42.05, G - 2.5, -3.05, -31.95, G + .02, 5.05, c(0x77736c));
    { const s = new T.Shape(); s.moveTo(-4.7, 0); s.lineTo(4.7, 0); s.lineTo(0, 2.9); K.mesh(new T.ExtrudeGeometry(s, { depth: 11, bevelEnabled: false }).translate(0, 0, -5.5).rotateY(PI / 2), c(0x8a3f34), -37, G + 3.2, 1); }
    sile(-36, G + 4.2, -1.4, -35.3, G + 6.6, -.7, c(0x9c4a35));
    sile(-32.02, G, .3, -31.97, G + 2.15, 1.6, c(0x1c1611)); sile(-32, G - .5, -.2, -30.2, G, 2.3, M.terr); K.pind(-32, -.2, -30.2, 2.3, G); sile(-32, G + 2.5, -.4, -30, G + 2.62, 2.5, c(0x8a5a2f)); for (const z of [-.3, 2.4]) sile(-30.15, G - 1, z - .05, -30.05, G + 2.5, z + .05, c(0x8a5a2f), true);
    sile(-31.99, G + 1.2, 1.7, -31.95, G + 1.36, 1.8, valge); sile(-31.95, G + 1.26, 1.73, -31.92, G + 1.3, 1.77, c(0xd6342c));
    for (const [a, b] of [[-16, -.8], [2.8, 14]]) { const n = Math.round((b - a) / 1.2); for (let i = 0; i <= n; i++) { const z = a + (b - a) * i / n, y = maaY(-24, z); sile(-24.06, y - .3, z - .06, -23.94, y + 1.1, z + .06, c(0x8a5a2f)); if (i < n) { const z2 = a + (b - a) * (i + 1) / n, y2 = maaY(-24, z2); for (const h of [.4, .85]) K.mesh(BX(.06, .08, Math.hypot(z2 - z, y2 - y)), c(0x8a5a2f), -24, (y + y2) / 2 + h, (z + z2) / 2).rotation.x = -Math.atan2(y2 - y, z2 - z); K.takista(-24.06, Math.min(y, y2) - .5, z, -23.94, Math.max(y, y2) + .95, z2); } } }
    { const y = maaY(-27.5, -5.5); K.box(-28.2, y - .5, -6.4, -26.8, y + .95, -5, c(0xa8503a)); sile(-28.35, y + .95, -6.55, -26.65, y + 1.1, -4.85, c(0x54302a)); sile(-27.85, y, -5.02, -27.15, y + .72, -4.97, c(0x151517)); }
    { const y = Math.min(maaY(-7.7, -3), maaY(-7.7, 2.4)); K.takista(-8.2, y - 1, -3, -7.1, y + 1.6, 2.4); for (let i = 0; i < 48; i++) K.mesh(K.cyl(.13, .13, .95, 6).rotateZ(PI / 2), c(i % 3 ? 0x8a5a2f : 0xb07c48), -7.66, maaY(-7.7, -2.8 + (i / 6 | 0) * .68) + .13 + (i % 6) * .24, -2.8 + (i / 6 | 0) * .68 + (i % 2) * .1); }
    const tina = c(0xaab4bd), y9 = maaY(7.45, 4.9); sile(-7.7, F + 2.72, 5.72, 7.7, F + 2.85, 5.88, tina); K.mesh(K.cyl(.075, .075, F + 2.4 - y9 - .35, 8), tina, 7.35, (F + 2.4 + y9 + .35) / 2, 4.8); K.mesh(BX(.15, .15, 1.1), tina, 7.4, F + 2.55, 5.3).rotation.x = -.55; K.mesh(BX(.6, .15, .15), tina, 7.55, y9 + .35, 4.8);
    { const x = 8.35, z = 5.4, y = maaY(x, z); K.mesh(K.cyl(.4, .34, 1.1, 12), c(0x8a5a2f), x, y + .4, z); for (const h of [.2, .75]) K.mesh(K.cyl(.41, .39, .05, 12), c(0x2b2a2e), x, y + h, z); K.mesh(K.cyl(.36, .36, .02, 12), c(0x4f7f95), x, y + .955, z); K.ring(x, z, .42, y - 1, y + 1); }
    { const vee = maaY(0, 45) + 1.5, l = []; for (let x = -26; x < 27; x += .95) for (let z = 11; z < 27; z += .85) { const X = x + (K.rnd() - .5) * .8, Z = z + (K.rnd() - .5) * .8, y = maaY(X, Z); if (X > 1.6 && X < 7.6 || y > vee + .22 || y < vee - .3 || K.rnd() < .45) continue; for (let i = 0; i < 3; i++) { const h = .7 + K.rnd() * .8; l.push([new T.ConeGeometry(.035, h, 3).translate(0, h / 2, 0).rotateZ((i - 1) * .14).translate(X + i * .09 - .09, Math.min(y, vee) - .05, Z + (i % 2) * .08), i == 1 ? 0xb9a55c : 0x6f8a3e]); } } if (l.length) liim(K, l); }
    return G;
  }

  function kala(K, p) { // cut out of a board, a bit burnt at the edges
    const s = new T.Shape(); s.moveTo(-.62, .02); s.quadraticCurveTo(-.4, .3, .02, .27); s.quadraticCurveTo(.26, .24, .42, .07); s.lineTo(.66, .27); s.lineTo(.6, 0); s.lineTo(.68, -.24); s.lineTo(.42, -.06); s.quadraticCurveTo(.2, -.24, -.06, -.25); s.quadraticCurveTo(-.42, -.24, -.62, -.04); s.lineTo(-.5, -.02); s.lineTo(-.62, .02);
    const dk = 0x4a2a14, l = [[new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }), dk], [new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: false }).scale(.93, .9, 1).translate(-.005, .002, .035), 0xe0ac68], [new T.SphereGeometry(.045, 8, 6).scale(1, 1, .5).translate(-.42, .08, .07), 0xf3f1ea], [new T.SphereGeometry(.024, 6, 5).scale(1, 1, .5).translate(-.425, .08, .092), 0x151517]], j = (x, y, w, r) => l.push([BX(w, .018, .012).rotateZ(r).translate(x, y, .068), dk]);
    j(-.28, .02, .3, 1.35); for (let i = 0; i < 3; i++) for (let k = 0; k < 3 - i % 2; k++) j(-.12 + i * .14, .12 - k * .11 - (i % 2) * .05, .09, .9 * (k % 2 ? -1 : 1)); for (const a of [-.2, 0, .2]) j(.54, a * .6, .16, a * 2.4); l.push([new T.ConeGeometry(.09, .26, 3).rotateZ(-1.1).scale(1, 1, .3).translate(.02, .3, .02), dk]); return liim(K, l, p);
  }
  function valis(K) {
    asjad(K); const M = puit(K), c = col => K.mat(col), o = () => K.o, F = korrus(K), sile = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, m, s), G = aed(K, F, M), maaY = (x, z) => maa(K, x, z), H = F + 3.25, lage = y => F + y;
    const katusY = z => F + 5.2 - Math.abs(z) * .42;
    for (const [a, b, d, e] of [[-7.1, -4.6, 7.1, -4.4], [-7.1, -4.4, -6.9, 4.6], [6.9, -4.4, 7.1, 4.6], [-6.9, 4.4, 6.9, 4.6]]) { K.box(a, F, b, d, H, e, M.palk); K.box(a - .03, F - 2, b - .03, d + .03, F, e + .03, c(0x77736c)); }
    for (const x of [-7.12, 7.12]) for (const z of [-4.62, 4.62]) sile(x - .12, F, z - .12, x + .12, H, z + .12, c(0x6a3f20));
    for (const s of [-1, 1]) { const len = 5.75 * Math.hypot(1, .42); K.mesh(new T.BoxGeometry(15.6, .14, len), M.katus, 0, katusY(2.87) - .05, s * 2.87).rotation.x = s * Math.atan(.42); const sh = new T.Shape(); sh.moveTo(-4.6, 0); sh.lineTo(4.6, 0); sh.lineTo(0, 1.95); const m = M.palk.clone(); m.side = T.DoubleSide; K.mesh(new T.ShapeGeometry(sh), m, s * 7, F + 3.22, 0).rotation.y = PI / 2; }
    sile(-7.85, katusY(0) - .05, -.14, 7.85, katusY(0) + .12, .14, c(0x34303f)); sile(6.2, F + 3.3, -1.15, 6.8, F + 5.7, -.55, c(0x9c4a35)); sile(6.14, F + 5.7, -1.21, 6.86, F + 5.82, -.49, c(0x34303f));
    const klaas = K.mat(0xffd58a, { emissive: 0xc08a3a }), pane = (x, y, z, w, h, rot) => { const b = (bw, bh, d, m) => K.mesh(new T.BoxGeometry(bw, bh, d), m, x, y, z).rotation.y = rot; b(w + .2, h + .2, .06, c(0x8a5a2f)); b(w, h, .09, klaas); b(.06, h, .11, c(0xf3f1ea)); b(w, .06, .11, c(0xf3f1ea)); };
    for (const [s, u, yc, w, h] of AKEN) if (s == 'ees') pane(u, lage(yc), 4.62, w, h, 0); else if (s == 'taga') pane(u, lage(yc), -4.62, w, h, 0); else pane(s == 'louna' ? 7.12 : -7.12, lage(yc), u, w, h, PI / 2);
    for (const x of [-1.9, 4.7]) { sile(x - .78, F, 4.6, x + .78, F + 2.35, 4.64, c(0xf3f1ea)); sile(x - .68, F, 4.62, x + .68, F + 2.26, 4.68, c(0x6a3a22)); for (const d of [-.33, 0, .33]) sile(x + d - .012, F + .05, 4.68, x + d + .012, F + 2.2, 4.692, c(0x432412)); sile(x + .42, F + 1.02, 4.69, x + .54, F + 1.1, 4.76, c(0xd9b354)); }
    K.uks(-1.9, 4.62, 0, { to: 'tuba', label: 'Mine tuppa', y: F - .05, w: 1.3 }); K.uks(4.7, 4.62, 0, { to: 'ees', label: 'Mine sauna eesruumi', y: F - .05, w: 1.3 });
    for (const s of [0, 1]) K.mesh(BX(.1, 2, .03), c(s ? 0x1f6fc4 : 0xd6342c), -6.5 + s * .22, F + .95, 4.72).rotation.z = (s - .5) * -.1; K.mesh(K.cyl(.02, .02, 1.4, 6), c(0x8a5a2f), 6.45, F + .7, 4.74); sile(6.25, F - .04, 4.7, 6.65, F + .4, 4.76, c(0xd6342c));
    sile(-.92, F + 2.3, 6.6, -.88, F + 2.8, 6.62, c(0x2b2a2e)); K.mesh(BX(.2, .26, .2), K.mat(0xffdf9a, { emissive: 0xaa8840 }), -.9, F + 2.2, 6.61);
    for (let i = 0; i < 24; i++) { const col = [0xffd86a, 0xff8a5a, 0x9fe08a, 0x8ac0ff][i % 4]; K.mesh(new T.OctahedronGeometry(.055), K.mat(col, { emissive: col }), -7.4 + i * .643, F + 2.66 - Math.abs(Math.sin(i * 1.05)) * .1, 5.86); }
    const sein = new T.Group(); sein.position.set(1.4, F + 1.85, 4.65); K.g.add(K.lahti(sein)); kala(K, sein).scale.setScalar(1.15);
    const silt = K.silt('VÕRU SAUN', 1.5, .32, { bg: '#6b4423', fg: '#f0d9a8' }); silt.position.set(1.4, F + 2.47, 4.64);
    { const x = 13.4, z = -32, y = maaY(x, z); for (const s of [-1.64, 1.64]) K.box(x + s - .09, y - .6, z - .09, x + s + .09, y + 2.1, z + .09, c(0x6a3f20)); sile(x - 1.55, y + 1.15, z - .06, x + 1.55, y + 2.05, z + .06, c(0x8a5a2f)); for (const s of [-1, 1]) { const q = K.mesh(new T.PlaneGeometry(2.9, .72), silt.material, x, y + 1.6, z + s * .11); q.rotation.y = s < 0 ? PI : 0; } }
    { const P = [], U = []; for (let z = -36.5; z < -4; z += 1.5) { const q = [[8.8, z], [12, z], [12, z + 1.5], [8.8, z + 1.5]].map(([x, w]) => [x, maaY(x, w) + .05, w]); P.push(...q[0], ...q[2], ...q[1], ...q[0], ...q[3], ...q[2]); U.push(0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(0x9a8a6a, { side: T.DoubleSide }), 0, 0, 0); }

    const kord = (k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)]; let wob = 0;
    K.tegu({ id: 'vaata', x: 1.4, z: 5.6, y: F, r: 1.2, label: 'Vaata kala seina peal', fn: () => mina(K, kord('vaata', ['puust kala', 'ta vaatab kurjalt', 'miks tal nimi on'])) });
    K.tegu({ id: 'tiri', x: 1.4, z: 5.3, y: F, r: 1.1, label: 'Tiri kala', fn: () => { const n = o().tiri = (o().tiri || 0) + 1, q = (n - 1) % 4; wob = .8; heli(K, q == 3 ? 'clank' : 'crank'); if (q == 0) mina(K, 'ta hoiab kõvasti kinni'); else if (q == 1) mina(K, 'ta on naeltega kinni'); else if (q == 2) { tuled(2); tekst(K, mees, 'KES SEAL ON', 2.6); K.G.hiljem(1.5, () => mina(K, 'MITTE KEEGI')); K.G.hiljem(5, () => R || tuled(0)); } else mina(K, 'maja kõigub'); if (n == 3) K.G.add(100, 'tirisid kala, naaber ärkas'); } });
    const sokk = new T.Group(); sokk.position.set(8, maaY(8, 4.8) + .06, 4.75); K.g.add(K.lahti(sokk)); liim(K, [[BX(.14, .09, .36), 0xd8d8d8], [BX(.14, .09, .16, .1, 0, .16), 0xd8d8d8], [BX(.15, .1, .06, 0, 0, -.14), 0xd6342c]], sokk); sokk.visible = false;
    let rap = 0;
    K.tegu({ id: 'toru', x: 9, z: 4.6, r: 1.2, y: maaY(9, 4.6), label: () => rap ? 'Raputa veel' : 'Raputa toru', fn: () => { rap++; heli(K, 'clank'); suits(K, 7.6, maaY(7.6, 4.8) + .35, 4.8, 8, 0xbfe0ff, { sp: 1, up: 1.5, s: .05 }); if (rap == 1) mina(K, 'viin, tule välja'); else if (rap == 2) { sokk.visible = true; mina(K, 'kelle sokk see on'); } else { rap = 0; sokk.visible = false; if (!o().toru) { o().toru = 1; heli(K, 'boing'); K.G.take?.('laua'); mina(K, 'ta elab'); K.G.add(150, 'viin tuli torust välja'); } else mina(K, 'ma juba unustasin kuhu', 2.6); } } });

    const tume = K.mat(0x1c2636), hele = K.mat(0xffd58a, { emissive: 0xc08a3a }), aknad = [];
    for (const [x, z, w, rot, i] of [[-31.98, -1.4, 1.2, PI / 2, 0], [-31.98, 3.9, 1, PI / 2, 1], [-35, 5.02, 1.2, 0, 0], [-39, 5.02, 1.2, 0, 1]]) { K.mesh(new T.BoxGeometry(w + .2, 1.3, .03), c(0x8a5a2f), x, G + 1.7, z).rotation.y = rot; const m = K.lahti(K.mesh(new T.BoxGeometry(w, 1.1, .08), tume, x, G + 1.7, z)); m.rotation.y = rot; aknad.push([m, i]); K.mesh(new T.BoxGeometry(.06, 1.1, .1), c(0xf3f1ea), x, G + 1.7, z).rotation.y = rot; }
    function tuled(n) { for (const [m, i] of aknad) m.material = n > i ? hele : tume; }
    const uks = new T.Group(); uks.position.set(-31.93, G, .4); K.g.add(K.lahti(uks)); liim(K, [[BX(.07, 2.1, 1.1, 0, 1.05, .55), 0x7a2f2a], [ICO(.05, .07, 1.05, .95), 0xf3c22b]], uks);
    const inime = (nimi, look) => { const q = K.inimene({ x: -33, z: 1, y: G, a: PI / 2, nimi, look, pose: 'seisab' }); q.g.visible = false; const [X, Z] = K.linna(-30.9, 1); return { q, p: new T.Vector3(X, K.g.position.y + G, Z), to: null, home: 0 }; };
    const mees = inime('naabrimees', { hair: 0xb9b4ab, hairStyle: 'bald', belly: 1, stache: true, top: 0x6e2a3a, bottom: 0x3a2a30, age: 61 }), naine = inime('naabrinaine', { woman: true, hair: 0x9a5a34, hairStyle: 'bun', top: 0x3f7f86, bottom: 0xf3d9e0, age: 58 });
    const tule = (w, x, z) => { if (!w.q.g.visible) w.q.g.position.set(-32.1, G, .95); w.q.g.visible = true; w.to = [x, z]; w.home = 0; }, kodu = w => { w.to = [-32.2, .95]; w.home = 1; };
    let R = null, lahti = 0, laul = 0; const ava = () => { lahti = 1; heli(K, 'open'); }, kinni = () => { lahti = 0; heli(K, 'hit'); }, M1 = t => tekst(K, mees, t, 2.6), N1 = t => tekst(K, naine, t, 2.6);
    const RE = [
      [[.8, () => tuled(1)], [2, () => { ava(); tule(mees, -30.9, .95); }], [3, () => M1('kes seal on')], [5, () => M1('mis te tahate')], [7.5, () => M1('tuul vist')], [9, () => kodu(mees)], [10.5, kinni], [11.5, () => tuled(0)]],
      [[.6, () => tuled(2)], [1.4, () => { ava(); tule(mees, -30.6, .6); }], [2.4, () => M1('need on jälle SAUNAMEHED')], [3.4, () => { tule(naine, -31, 1.6); tekst(K, koer, 'AUH AUH', 2); }], [4.8, () => N1('mis lärm see on')], [6.6, () => M1('MA NÄEN SIND')], [8.8, () => N1('tule tuppa, supp jahtub')], [10.6, () => { kodu(mees); kodu(naine); }], [12.4, kinni], [13.4, () => tuled(0)]],
      [[.4, () => tuled(2)], [1.2, () => { ava(); tule(naine, -30.6, 1.6); }], [2.2, () => { N1('OI KUI ILUS'); tekst(K, koer, 'AUH AUH', 2); }], [4, () => tule(mees, -30.8, .4)], [5.2, () => M1('HAHAHAHA')], [7.5, () => N1('tulge homme jälle')], [9, () => mina(K, 'homme samal ajal', 2.2)], [10, () => { kodu(mees); kodu(naine); }], [11.8, kinni], [12.8, () => tuled(0)]]
    ];
    const reageeri = n => { R = { n, t: 0, i: 0 }; };
    K.tegu({ id: 'kell', x: -31.2, z: 1.75, y: G, r: 1.3, label: 'Helista naabri kella', on: () => !R && !laul, fn: () => { const n = o().kell = (o().kell || 0) + 1; heli(K, 'ring'); reageeri((n - 1) % 2); if (n == 1) K.G.add(100, 'helistasid naabri kella'); } });
    K.tegu({ id: 'laul', x: -28.6, z: 1, y: maaY(-28.6, 1), r: 1.6, label: 'Laula naabrile laulu', on: () => !R && !laul, fn: () => { laul = 8; heli(K, 'accordion'); mina(K, LAUL[0]); } });

    const koerG = new T.Group(), kere = new T.Group(), pea = new T.Group(), saba = new T.Group(), ky = maaY(-27.3, -3.9); koerG.position.set(-27.3, ky, -3.9); koerG.rotation.y = 1; K.g.add(K.lahti(koerG)); koerG.add(kere);
    const br = 0xa9662f, lt = 0xf3e9d8, dk = 0x4a2e1c, must = 0x151517;
    { const l = [[ICO(.34, 0, .66, -.08, [.95, .92, 1.35]), br], [ICO(.31, 0, .74, .26, [1.08, 1.05, .95]), br], [ICO(.25, 0, .62, .42, [.95, 1.15, .8]), lt]]; for (let i = 0; i < 16; i++) { const a = i * 2.4; l.push([ICO(.13, Math.cos(a) * .27, .68 + Math.sin(a) * .2, -.45 + i * .055, 0, 0), i % 5 ? br : lt]); } for (const [x, z] of [[-.17, .3], [.17, .3], [-.17, -.36], [.17, -.36]]) l.push([K.cyl(.09, .07, .42, 7).translate(x, .3, z), br], [ICO(.095, x, .08, z + .03, [1, .7, 1.25], 0), lt]); liim(K, l, kere); }
    pea.position.set(0, .98, .5); kere.add(pea); liim(K, [[ICO(.21, 0, .06, .02, [1.05, 1, 1]), br], [ICO(.13, 0, -.02, .19, [.95, .8, 1.2]), lt], [ICO(.045, 0, .03, .34), must], [ICO(.028, -.09, .11, .2), must], [ICO(.028, .09, .11, .2), must], [ICO(.1, -.2, .03, -.02, [.5, 1.35, .9]), dk], [ICO(.1, .2, .03, -.02, [.5, 1.35, .9]), dk], [BX(.07, .015, .13, 0, -.11, .28), 0xe06a78]], pea);
    saba.position.set(0, .82, -.48); kere.add(saba); { const l = []; for (let i = 0; i < 5; i++) l.push([ICO(.11 - Math.abs(i - 2) * .012, 0, .05 + i * .1, -.05 - Math.sin(i * .6) * .12), i > 3 ? lt : br]); liim(K, l, saba); }
    const [kX, kZ] = K.linna(-27.3, -3.9), koer = { p: new T.Vector3(kX, K.g.position.y + ky - .7, kZ) }; let rull = 0, wag = 0, haukub = 4;
    K.tegu({ id: 'pai', x: -27.3, z: -3.9, y: ky, r: 1.7, label: () => ['Tee koerale pai', 'Süga koera kõhtu', 'Tee veel pai'][Math.min(2, o().pai || 0)], fn: () => { const n = o().pai = (o().pai || 0) + 1, i = Math.min(2, n - 1), b = poisid(K)[0]; heli(K, 'pick'); suits(K, -27.3, ky + 1, -3.9, 8, 0xe8d8c0, { sp: .8, up: 1.2, g: 1.5, s: .035, life: 1.4 }); mina(K, n > 3 ? ['tubli poiss', 'mis su nimi on', 'kes siin hea on'][n % 3] : PAI[i][0], 2.2); if (b && n <= 3) K.G.hiljem(1.6, () => tekst(K, b, PAI[i][1 + n % 2], 2.2)); if (n >= 2) rull = 3.4; if (n == 1) K.G.add(100, 'tegid koerale pai'); if (n == 2) K.G.add(200, 'sügasid koera kõhtu'); if (n == 3) K.G.toast?.('KOER ARMASTAB SIND', 'huge'); } });
    K.tegu({ id: 'sooda', x: -26.2, z: -3.2, y: ky, r: 1.3, label: 'Anna koerale vorsti', fn: () => { const n = o().sooda = (o().sooda || 0) + 1; heli(K, 'gulp'); wag += 2; tekst(K, koer, n % 3 == 0 ? 'hähh hähh hähh' : 'AUH AUH', 2); mina(K, ['üks amps ja läinud', 'ta sööb paremini kui mina', 'nüüd vaatab veel'][(n - 1) % 3]); if (n == 1) K.G.add(100, 'söötsid suurt koera'); } });

    const tuli = new T.Group(), lx = -12, lz = 10, ly = maaY(lx, lz); tuli.position.set(lx, ly, lz); K.g.add(K.lahti(tuli)); tuli.visible = false;
    { const l = []; for (let i = 0; i < 6; i++) l.push([new T.ConeGeometry(.2 - i * .015, .8, 6).translate(i ? Math.cos(i * 1.26) * .2 : 0, .5, i ? Math.sin(i * 1.26) * .2 : 0), [0xff7a1a, 0xffb02a, 0xff5a10, 0xffd860, 0xff8a20, 0xffc040][i]]); liim(K, l, tuli).material = K.mat(0xff9a2a, { emissive: 0xd06010 }); }
    for (let i = 0; i < 8; i++) K.mesh(new T.IcosahedronGeometry(.16, 0), c(0x8a8d90), lx + Math.cos(i * .785) * .62, ly + .08, lz + Math.sin(i * .785) * .62); for (let i = 0; i < 4; i++) K.mesh(K.cyl(.07, .08, .9, 6).rotateZ(PI / 2 - .25), c(i % 2 ? 0x8a5a2f : 0x5a3a22), lx, ly + .14, lz).rotation.y = i * .8; K.ring(lx, lz, .7, ly - .5, ly + .6);
    { const y = maaY(lx + 1.75, lz); K.mesh(K.cyl(.2, .2, 1.5, 9).rotateX(PI / 2), M.palk, lx + 1.75, y + .2, lz); K.takista(lx + 1.55, y - .5, lz - .75, lx + 1.95, y + .38, lz + .75); K.iste(lx + 1.72, lz, -PI / 2, { h: .4, y, on: () => mina(K, 'ma puhkan ainult silmi', 2.6) }); }
    let pold = 0, suuta = 0;
    K.tegu({ id: 'suuta', x: lx - 1.1, z: lz, y: ly, r: 1.3, label: 'Pane tuli põlema', on: () => !pold && !suuta, fn: () => { suuta = 1.6; heli(K, 'open'); mina(K, 'oot oot', 1.6); suits(K, lx, ly + .4, lz, 6, 0x77777c, { sp: .3, up: 1, g: -.4, life: 1.4 }); } });
    { const x = -5, z = 10.4, y = maaY(x, z); for (const [a, b] of [[-.3, -.2], [.3, -.2], [0, .28]]) K.mesh(K.cyl(.025, .025, .75, 5), c(0x2b2a2e), x + a, y + .37, z + b); K.mesh(K.cyl(.42, .3, .22, 12), c(0x2b2a2e), x, y + .82, z); for (const d of [-.16, 0, .16]) K.mesh(K.cyl(.04, .04, .36, 7).rotateZ(PI / 2), c(0x8e3a2e), x, y + .97, z + d); K.ring(x, z, .45, y - .5, y + 1);
      let kyps = 0; K.tick((dt) => { if (kyps > 0) { kyps -= dt; if (K.rnd() < dt * 5) suits(K, x, y + 1.05, z, 1, 0xd8d8d8, { sp: .1, up: .5, g: -.3, s: .05, life: 1.6, grow: 2 }); if (kyps <= 0) { K.G.take?.('voru_vorst'); mina(K, 'vorst krõmpsus, huvitav miks'); } } }); K.tegu({ id: 'grill', x, z: z + 1, y, r: 1.3, label: 'Grilli vorsti', on: () => kyps <= 0 && K.G.S.hand != 'voru_vorst', fn: () => { kyps = 2.6; heli(K, 'sizzle'); mina(K, 'kohe kohe'); } }); }

    K.iste(4.5, 25.55, 0, { h: .06, y: dokk(K, F, 25.55), low: 1, on: () => mina(K, 'vaata, tähed', 2.4) });

    K.tick((dt, t) => {
      if (wob > 0) { wob -= dt; sein.rotation.z = Math.sin(t * 34) * .1 * Math.max(0, wob); }
      uks.rotation.y += ((lahti ? 1.75 : 0) - uks.rotation.y) * Math.min(1, dt * 7);
      if (R) { R.t += dt; const l = RE[R.n]; while (R && R.i < l.length && R.t >= l[R.i][0]) { l[R.i++][1](); if (R.i >= l.length) R = null; } }
      if (laul > 0) { const a = laul; laul -= dt; [6.2, 4.4, 2.6, 1].forEach((v, i) => { if (a > v && laul <= v) { const b = poisid(K); tekst(K, i % 2 ? K.G.P : b[i % b.length] || K.G.P, LAUL[i + 1], 2.2); if (i == 1) heli(K, 'accordion'); } }); if (laul <= 0) { laul = 0; if (!o().laul) { o().laul = 1; K.G.add(200, 'laulsid naabrile'); } reageeri(2); } }
      for (const w of [mees, naine]) { if (!w.q.g.visible || !w.to) continue; const p = w.q.g.position, dx = w.to[0] - p.x, dz = w.to[1] - p.z, d = Math.hypot(dx, dz); if (d > .06) { const k = Math.min(d, 1.8 * dt); p.x += dx / d * k; p.z += dz / d * k; w.q.g.rotation.y = Math.atan2(dx, dz); } else if (w.home) { w.q.g.visible = false; w.to = null; } else w.q.g.rotation.y = PI / 2; }
      wag += dt * (rull > 0 ? 16 : 7); saba.rotation.set(-.25, 0, Math.sin(wag) * (rull > 0 ? .8 : .45)); pea.rotation.set(Math.sin(t * 1.3) * .1, Math.sin(t * .9) * .25, 0);
      const r = rull > 0 ? Math.min(1, (3.4 - rull) * 3) * Math.min(1, rull * 3) : 0; if (rull > 0) rull -= dt; kere.rotation.z = PI * r; kere.position.y = 1.02 * r;
      if ((haukub -= dt) < 0) { haukub = 9; const [X, Z] = K.linna(-27.3, -3.9); if (Math.hypot(K.G.P.p.x - X, K.G.P.p.z - Z) < 9 && !R) tekst(K, koer, ['AUH', 'hähh hähh hähh', 'viuu'][K.rnd() * 3 | 0], 1.8); }
      if (suuta > 0) { suuta -= dt; if (suuta <= 0) { pold = 1; tuli.visible = true; heli(K, 'thunder'); mina(K, 'NÄE PÕLEB', 2.6); suits(K, lx, ly + .6, lz, 24, 0xffa030, { sp: 1.6, up: 5, g: -1, s: .09, life: 1.1 }); if (!o().loke) { o().loke = 1; K.G.add(200, 'tegid järve äärde lõkke'); } } }
      if (pold) { const k = 1 + Math.sin(t * 7) * .15 + Math.sin(t * 11) * .08; tuli.scale.set(1, k, 1); if (K.rnd() < dt * 4) suits(K, lx, ly + 1, lz, 1, K.rnd() < .4 ? 0xffb050 : 0x59606e, { sp: .3, up: 1.6, g: -.6, s: .06, life: 2, grow: 1.6 }); }
    });
  }
  function asjad(K) { const I = K.G?.item; if (I) I.voru_vorst ||= { n: 'grillvorst', sook: 1, make: () => { const g = new T.Group(), v = new T.Mesh(new T.CylinderGeometry(.035, .035, .3, 8), K.mat(0x8e3a2e)); v.position.y = .12; v.rotation.z = .5; g.add(v); return g; } }; }

  const SEINAD = { // from, to, which windows, door openings [place along the wall, width]
    tuba: [[-7, -4.5, -7, 4.5, 'pohi'], [-7, 4.5, 2.5, 4.5, 'ees', [-1.9, 1.3]], [-7, -4.5, 2.5, -4.5, 'taga'], [2.5, -4.5, 2.5, 4.5, 0, [2.1, 1.4]]],
    ees: [[2.5, 4.5, 7, 4.5, 'ees', [4.7, 1.3]], [7, 0, 7, 4.5, 'louna'], [2.5, 0, 7, 0, 0, [4.6, 1.2]], [2.5, 0, 2.5, 4.5, 0, [2.1, 1.4]]],
    saun: [[2.5, -4.5, 7, -4.5, 'taga'], [7, -4.5, 7, 0, 'louna'], [2.5, 0, 7, 0, 0, [4.6, 1.2]], [2.5, -4.5, 2.5, 0]]
  };
  function tuba(K, nimi) {
    asjad(K); const M = puit(K), c = col => K.mat(col), F = korrus(K), sile = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, F + y0, z0, x1, F + y1, z1, m, s); aed(K, F, M);
    const [x0, x1, z0, z1] = nimi == 'tuba' ? [-6.9, 2.42, -4.4, 4.4] : nimi == 'ees' ? [2.58, 6.9, .08, 4.4] : [2.58, 6.9, -4.4, -.08];
    K.pind(x0 - .1, z0 - .1, x1 + .1, z1 + .1, F); sile(x0 - .1, -.12, z0 - .1, x1 + .1, 0, z1 + .1, M.laud); sile(x0 - .1, VAR, z0 - .1, x1 + .1, VAR + .1, z1 + .1, M.sise);
    for (const [ax, az, bx, bz, s, uks] of SEINAD[nimi]) {
      const piki = az == bz, a = piki ? ax : az, aken = AKEN.filter(q => q[0] === s && q[1] > a && q[1] < (piki ? bx : bz)).map(([, u, y, w, h]) => [u - a, w, y - h / 2, y + h / 2]);
      K.sein(ax, az, bx, bz, { h: VAR, y: F, t: .2, m: M.sise, aken, uks: uks ? [[uks[0] - a, uks[1], 2.2]] : [] });
      if (uks && s !== 'ees') { const q = (u, v, t, y0, y1, col) => piki ? sile(u, y0, az - t, v, y1, az + t, c(col), true) : sile(ax - t, y0, u, ax + t, y1, v, c(col), true), [m, w] = uks; q(m - w / 2 + .05, m + w / 2 - .05, .04, 0, 2.15, 0x8a5a2f); for (const d of [-.25, .25]) q(m + d - .012, m + d + .012, .048, .05, 2.1, 0x5a3a22); q(m + w / 2 - .25, m + w / 2 - .15, .09, 1, 1.08, 0xd9b354); }
    }
    const valja = x => { sile(x - .65, 0, 4.42, x + .65, 2.2, 4.52, c(0x6a3a22), true); sile(x + .38, 1, 4.36, x + .52, 1.08, 4.42, c(0xd9b354)); K.uks(x, 4.4, PI, { to: null, label: 'Mine õue', y: F, w: 1.2 }); };
    const kord = (k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)], teg = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, y: F, r, label, fn }), iste = (x, z, a, h, t) => K.iste(x, z, a, { h, y: F, on: () => t && mina(K, typeof t == 'function' ? t() : t) });
    if (nimi == 'tuba') {
      valja(-1.9); K.uks(2.42, 2.1, -PI / 2, { to: 'ees', label: 'Mine eesruumi', y: F, w: 1.3 });
      K.box(-6.9, F, -1.4, -5.95, F + .42, 1.4, c(0x1f6fc4)); sile(-6.9, .42, -1.4, -6.6, .98, 1.4, c(0x1f6fc4)); for (const z of [-1.4, 1.22]) sile(-6.9, .42, z, -5.95, .62, z + .18, c(0x17568f)); for (const z of [-.75, 0, .75]) iste(-6.25, z, PI / 2, .42, () => kord('diivan', NIIS));
      sile(-4.9, .66, -.8, -3.4, .76, .8, c(0x8a5a2f), false); K.takista(-4.9, F, -.8, -3.4, F + .76, .8); for (const x of [-4.8, -3.5]) for (const z of [-.7, .7]) sile(x - .04, 0, z - .04, x + .04, .66, z + .04, c(0x8a5a2f));
      K.box(-1.4, F, -4.4, 2.2, F + .92, -3.7, c(0xf3f1ea)); sile(-1.45, .92, -4.4, 2.25, 1, -3.65, c(0x8a5a2f));
      K.box(-2.45, F, -4.4, -1.55, F + 1.7, -3.75, c(0xeef0f2)); sile(-1.75, .9, -3.76, -1.72, 1.4, -3.72, c(0x8a8d90));
      sile(1.64, 1, -4.15, 2.16, 1.28, -3.95, c(0xd6342c)); for (const x of [1.76, 2.04]) K.mesh(K.cyl(.085, .085, .02, 12).rotateX(PI / 2), c(0x2b2a2e), x, F + 1.14, -3.94); K.mesh(K.cyl(.008, .008, .4, 4), c(0x8a8d90), 2.1, F + 1.44, -4.05).rotation.z = -.4;
      const I = K.G.item; if (I?.beer) for (let i = 0; i < 7; i++) { const q = I.beer.make(); q.position.set(.02 + i % 4 * .16, F + 1, -4.15 + (i / 4 | 0) * .16); q.rotation.y = i; K.g.add(q); }
      K.mesh(new T.CircleGeometry(1.7, 20).rotateX(-PI / 2), c(0x8e2f36), -3.6, F + .012, .2); K.mesh(new T.RingGeometry(1.25, 1.42, 20).rotateX(-PI / 2), c(0xe8d8b0), -3.6, F + .02, .2);
      sile(-3.012, 2.3, .59, -2.988, 2.9, .61, c(0x2b2a2e)); K.mesh(new T.ConeGeometry(.3, .24, 12, 1, true), K.mat(0xb8323c, { side: T.DoubleSide }), -3, F + 2.22, .6); K.mesh(K.sph(.1, 8, 6), K.mat(0xffdf9a, { emissive: 0xaa8840 }), -3, F + 2.12, .6);
      sile(2.34, 1.34, -2.16, 2.4, 2.06, -1.04, c(0x8a5a2f)); sile(2.32, 1.39, -2.1, 2.34, 2.01, -1.1, c(0x7fb2d8)); sile(2.31, 1.39, -2.1, 2.33, 1.63, -1.1, c(0x3f8f45)); sile(2.3, 1.5, -1.82, 2.32, 1.73, -1.38, c(0x6b4423)); K.mesh(new T.ConeGeometry(.32, .2, 3).scale(.05, 1, 1), c(0xa3271f), 2.3, F + 1.83, -1.6); K.mesh(K.sph(.07), c(0xf3c22b), 2.31, F + 1.86, -1.3).scale.x = .2;
      teg('olu', .4, -3.1, 'Võta õlu', () => { if (K.G.who == 'habe') return mina(K, 'teeme parem shotte'); K.G.take?.('beer'); mina(K, 'juua on v', 2); });
      teg('viin', -2, -3.1, 'Võta külmkapist viin', () => { K.G.take?.('laua'); heli(K, 'open'); mina(K, kord('viin', ['see on külm', 'ta elab'])); }, .9);
      teg('muss', 1.9, -3.1, 'Pane muss käima', () => { heli(K, 'accordion'); mina(K, 'pane muss käima', 2); const b = poisid(K)[0]; if (b) K.G.hiljem(1.5, () => tekst(K, b, LAUL[0], 2.6)); if (!K.o.muss) { K.o.muss = 1; K.G.add(50, 'panid raadio käima'); } });
      teg('pilt', 1.7, -1.6, 'Vaata pilti', () => mina(K, kord('pilt', ['see on see maja', 'ilus mets', 'katus on viltu'])), 1);
      K.valgus(-3, F + 2.05, .6, 0xffc987, 9, 11); K.valgus(.8, F + 2.3, -2.4, 0xffd8a0, 4, 7);
    } else if (nimi == 'ees') {
      valja(4.7); K.uks(2.58, 2.1, PI / 2, { to: 'tuba', label: 'Mine tuppa', y: F, w: 1.3 }); K.uks(4.6, .08, 0, { to: 'saun', label: 'Mine leiliruumi', y: F, w: 1.2 });
      K.box(6.35, F, .5, 6.9, F + .42, 4, M.lava); for (const z of [1.2, 2.3, 3.4]) iste(6.6, z, -PI / 2, .42, () => kord('pink', ['kas saun juba köeb', 'krt kui külm', 'siin on soe']));
      for (const [z, col] of [[1.1, 0xf3f1ea], [1.9, 0x3f7f86], [3.5, 0xd6342c]]) { sile(6.84, .95, z - .21, 6.9, 1.65, z + .21, c(col)); sile(6.8, 1.66, z - .03, 6.9, 1.71, z + .03, c(0x8a5a2f)); }
      for (const [z, col] of [[.6, 0x6a5a48], [1, 0x2b2623], [3.9, 0x55585e]]) sile(2.62, 0, z, 2.9, .12, z + .26, c(col));
      teg('ratik', 6, 2.9, 'Võta rätik', () => { heli(K, 'pick'); mina(K, kord('ratik', ['see on märg', 'kelle oma see on', 'lõhnab nagu Boge'])); });
      K.valgus(4.6, F + 2.3, 2.2, 0xffd0a0, 6, 8);
    } else {
      K.uks(4.6, -.08, PI, { to: 'ees', label: 'Mine eesruumi', y: F, w: 1.2 });
      K.box(2.58, F, -4.4, 6.9, F + .95, -3.5, M.lava); K.box(2.58, F, -3.5, 6.9, F + .45, -2.7, M.lava);
      for (const x of [3.3, 4.5, 5.7]) iste(x, -3.75, 0, .95, () => kord('lava', LEIL[0])); iste(2.95, -3, 0, .45, 'siin on soe');
      K.box(6.05, F, -1.35, 6.8, F + .85, -.5, c(0x2b2a2e)); sile(6.02, .2, -1.15, 6.05, .5, -.7, K.mat(0xff7a1a, { emissive: 0xc05008 })); for (let i = 0; i < 16; i++) K.mesh(new T.IcosahedronGeometry(.1 + K.rnd() * .06, 0), c(0x8a8d90), 6.15 + K.rnd() * .55, F + .9 + K.rnd() * .12, -1.25 + K.rnd() * .65); K.mesh(K.cyl(.09, .09, 2), c(0x2b2a2e), 6.6, F + 1.9, -.75);
      K.mesh(K.cyl(.19, .15, .32), c(0x8a5a2f), 5.6, F + .16, -.55); K.mesh(K.cyl(.17, .17, .02, 10), c(0x4f7f95), 5.6, F + .31, -.55); K.mesh(BX(.5, .03, .04), c(0xb07c48), 5.35, F + .34, -.55).rotation.z = .25; K.ring(5.6, -.55, .2, F, F + .4);
      for (let i = 0; i < 7; i++) K.mesh(ICO(.09, 0, 0, 0, [.7, 1.3, .7], 0), c(i % 2 ? 0x3f8f45 : 0x5aa050), 2.68, F + 1.55 - (i % 3) * .1, -1.6 + i * .05);
      let leil = 0, aur = 0, puhas = 0;
      K.tegu({ id: 'leili', x: 5.3, z: -1.2, y: F, r: 1.3, label: () => leil ? 'Viska veel leili' : 'Viska leili', on: () => aur <= 1, fn: () => { const n = leil, g = K.G; aur = 3.5; heli(K, 'sizzle'); heli(K, 'splash'); if (!(K.o.leil > n)) { K.o.leil = n + 1; g.add(100 * (n + 1), ['viskasid leili', 'viskasid rohkem leili', 'viskasid liiga palju leili'][n]); } const b = poisid(K); LEIL[n].forEach((t, i) => (b[i] || i == 0) && g.hiljem(.5 + i * .7, () => tekst(K, b[i] || g.P, t, 2.2))); leil = (leil + 1) % 3; } });
      teg('viht', 3.2, -1.8, 'Vihtle ennast', () => { heli(K, 'slap'); mina(K, kord('viht', ['oi oi oi', 'mu selg', 'veel'])); if (!puhas++) K.G.add(30, 'vihtlesid ennast'); });
      K.tick(dt => { if (aur > 0) aur -= dt; if (aur > 0 && K.rnd() < dt * 9 || K.rnd() < dt) suits(K, 6.4, F + 1.05, -.92, 1, 0xf2f6fa, { sp: .25, up: .6, g: -.15, s: aur > 0 ? .1 : .05, life: 2.2, grow: 1.8 }); });
      K.valgus(4.6, F + 2.1, -1.4, 0xff9a4a, 7, 9);
    }
  }
  Koht({
    id: 'voru_saun', nimi: 'Võru saun', x: 134602, z: 169712, a: -PI / 2, r: 45, kaugus: 300, etak: [], jata: false, takso: [134638.5, 169722, 0.24], tapp: [],
    sees: { tuba: { tee: K => tuba(K, 'tuba'), valis: true, h: VAR }, ees: { tee: K => tuba(K, 'ees'), valis: true, h: VAR }, saun: { tee: K => tuba(K, 'saun'), valis: true, h: VAR } }, valis
  });
}
