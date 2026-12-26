// SÄÄSESAARE PUHKEKÜLA (invented): the gang's rented camping bungalow on the empty shore 23 km south of Pärnu. Frame: +z the sea (world a = -1.823), +x roughly south, y 0 the ground at the origin (-15213, 139270).
// FIXED CITY SPOTS (x, z, facing of the one who uses it):   yard centre -15214.2,139270.7,-1.82 | parking (the Opel, nose to the sea) -15200.9,139279.3,-1.82 | grill (stand) -15213.2,139272.0,1.32
//   terrace table (middle) -15211.0,139264.3,-1.82 | chopping block (stand) -15208.0,139275.4,1.32 | sauna door (outside, facing it) -15209.9,139267.2,1.32 | bungalow door (outside) -15208.8,139262.8,1.32
//   jetty end (on the deck) -15260.4,139257.8,-1.82 | water, where a boat floats -15259.2,139261.0,-1.82 | road for a taxi -15193,139282
// ROOMS (metres of the place; G.sisse('parnu_bungalo', 'tuba' | 'saun'), floor y .35): five beds, lying, head to -z (face 0): [-11.4,-7.8] [-9.8,-7.8] [-8.2,-7.8] [-6.6,-7.8] [-11.4,-4.5], top y .85; fridge -5.35,-6.1 (stand -6.1,-6.1 facing +x)
// G.varu.bungalo, once built: { a, y, F, p(x, z) -> [X, Z] city, y0 ground of the origin, hoov, parkla, grill, laud, pakk, saunauks, uks, sild, vesi: { x, z, a, y }, voodid: [{ x, z, y, face, linn: {x, y, z, face} }], kylmik, keris }
{
  const T = THREE, PI = Math.PI, { sin, cos, min, max, abs, hypot } = Math, rnd = (a, b) => a + Math.random() * (b - a);
  const O = [-15213, 139270], A = -1.823, C = cos(A), S = sin(A), P2 = (x, z) => [+(O[0] + x * C + z * S).toFixed(1), +(O[1] - x * S + z * C).toFixed(1)];
  const F = .35, VOODID = [[-11.4, -7.8], [-9.8, -7.8], [-8.2, -7.8], [-6.6, -7.8], [-11.4, -4.5]];
  const q = l => { let v = l[Math.random() * l.length | 0]; if (v === q.viim && l.length > 1) v = l[(l.indexOf(v) + 1) % l.length]; return q.viim = v; };

  const vaba = G => G.S.lugu?.id != 'parnu_ohtu'; // the first evening has buttons of its own at these spots
  const asjad = G => { // the two things of this place one can carry
    const mesh = (g, c, p) => { const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: c })); p.add(m); return m; };
    G.item.parnu_vorst ||= { n: 'grillvorst', joob: 0, sook: 1, make: () => { const g = new T.Group(); mesh(new T.CylinderGeometry(.028, .028, .18, 7), 0x8a3a1e, g).position.y = .14; mesh(new T.CylinderGeometry(.005, .005, .2, 4), 0xc9a46a, g).position.y = .02; return g; } };
    G.item.parnu_halg ||= { n: 'sületäis halge', two: 1, make: () => { const g = new T.Group(); for (const [x, y] of [[-.1, 0], [.02, 0], [.14, 0], [-.04, .1], [.08, .1]]) mesh(new T.CylinderGeometry(.06, .06, .42, 6).rotateX(PI / 2), 0xc79b63, g).position.set(x, y, 0); return g; } };
  };

  // ---------- outside
  function valis(K) {
    const G = K.G, W = G.W, M = K.M, o = K.o, say = (t, s = 2.4) => G.say(G.P, t, s), [X0, Z0] = K.linna(0, 0), y0 = W.ground(X0, Z0), gy = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - y0; };
    const meri = -y0, DY = meri + .55; asjad(G);
    const puit = K.mat(0xb98d5a), tume = K.mat(0x6d4a2e), kast = K.mat(0x8c3b2a), valge = K.mat(0xece6d6), katus = K.mat(0x3d464d), klaas = K.mat(0x7fa9bd), kivi = K.mat(0x7d7a74), roh = K.mat(0x2f5b34), liiv = K.mat(0xb7a377), must = K.mat(0x26282b), metall = K.mat(0xaab2b6), punane = K.mat(0xc22f2f), kollane = K.mat(0xe2b33a), sinine = K.mat(0x2a5d8f);
    const box = K.box, puu = (x0, y, z0, x1, y1, z1, m, s) => box(x0, y, z0, x1, y1, z1, m, s);
    const lahti = (geo, m, x, y, z) => { const k = K.mesh(geo, m, x, y, z); K.lahti(k); return k; };
    const posti = (x, z, h, r = .07, m = tume, solid = true) => { const g = gy(x, z); K.mesh(K.cyl(r, r, h + .4, 6), m, x, g + h / 2 - .2, z); if (solid) K.ring(x, z, r + .03, g - .2, g + h); };
    const viil = (x0, x1, z0, z1, y, h, m) => { // a gable roof over a house, the ridge along x
      const d = (z1 - z0) / 2 + .35, l = hypot(d, h), a = Math.atan2(h, d), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(x1 - x0 + .6, .1, l), m, cx, y + h / 2, cz + s * d / 2).rotation.x = s * a;
      for (const x of [x0 + .02, x1 - .02]) { const g = new T.BufferGeometry(), p = [x, y, z0, x, y, z1, x, y + h, cz]; g.setAttribute('position', new T.Float32BufferAttribute([...p, p[0], p[1], p[2], p[6], p[7], p[8], p[3], p[4], p[5]], 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(12).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, puit, 0, 0, 0); }
    };
    const aken = (x, y, z, w = 1, h = .9) => { box(x - w / 2 - .06, y - .06, z - .03, x + w / 2 + .06, y + h + .06, z + .03, valge, false); box(x - w / 2, y, z - .045, x + w / 2, y + h, z + .045, klaas, false); box(x - .02, y, z - .05, x + .02, y + h, z + .05, valge, false); };
    const ukseke = (x, y, z, m = tume) => { box(x - .55, y, z - .02, x + .55, y + 2.08, z + .05, valge, false); box(x - .47, y, z, x + .47, y + 2, z + .08, m, false); box(x + .28, y + .95, z + .08, x + .36, y + 1.02, z + .13, metall, false); };
    const maja = (x0, x1, z0, z1, y, h, m, rm) => { const g = min(gy(x0, z0), gy(x1, z0), gy(x0, z1), gy(x1, z1)); box(x0, g - .3, z0, x1, y + h, z1, m); for (let v = y + .45; v < y + h - .1; v += .45) box(x0 - .012, v, z0 - .012, x1 + .012, v + .025, z1 + .012, tume, false); for (const x of [x0, x1]) for (const z of [z0, z1]) box(x - .07, g - .3, z - .07, x + .07, y + h, z + .07, valge, false); viil(x0, x1, z0, z1, y + h, 1.25, rm); };

    // the bungalow, two doors on the sea side: the room and the sauna
    maja(-12, -2, -9, -3, F, 2.45, kast, katus); box(-11.99, gy(-12, -9) - .3, -8.99, -2.01, F - .02, -3.01, kivi, false);
    ukseke(-8, F, -3); ukseke(-3.5, F, -3, puit); aken(-10.4, F + .95, -3); aken(-6.1, F + .95, -3); aken(-2.55, F + 1.35, -3, .4, .4); aken(-9, F + .95, -9, 1.2); aken(-5, F + .95, -9, 1.2);
    box(-3.1, F + 2.8, -8.2, -2.6, F + 4.3, -7.7, must, false); box(-3.17, F + 4.3, -8.27, -2.53, F + 4.38, -7.63, metall, false);
    K.uks(-8, -3, 0, { to: 'tuba', y: F, label: 'Mine tuppa' }); K.uks(-3.5, -3, 0, { to: 'saun', y: F, label: 'Mine sauna' });
    const nimesilt = K.silt('MAJA 13\nÄRA KOPUTA', 1, .5, { bg: '#f3e6c4', fg: '#5a2b1a' }); nimesilt.position.set(-6.95, F + 1.85, -2.94);

    // terrace with table and seats
    box(-12, -.5, -3, -2, F, 1.5, puit, false); K.pind(-12, -3, -2, 1.5, F); for (let z = -2.6; z < 1.5; z += .45) box(-12, F, z, -2, F + .006, z + .025, tume, false);
    for (const x of [-11.9, -2.1]) for (const z of [-1.4, 1.4]) { box(x - .05, F, z - .05, x + .05, F + 1, z + .05, tume); } box(-11.95, F + .95, -1.45, -11.85, F + 1.02, 1.45, puit, false); box(-2.15, F + .95, -1.45, -2.05, F + 1.02, 1.45, puit, false);
    box(-6.9, F + .7, -.95, -5.1, F + .77, -.05, puit, false); for (const x of [-6.7, -5.3]) box(x - .05, F, -.6, x + .05, F + .7, -.4, tume, false); K.takista(-6.9, F, -.95, -5.1, F + .77, -.05);
    for (const z of [-1.5, .5]) { box(-6.9, F + .4, z - .16, -5.1, F + .46, z + .16, puit, false); for (const x of [-6.7, -5.3]) box(x - .05, F, z - .08, x + .05, F + .4, z + .08, tume, false); for (const x of [-6.45, -5.55]) K.iste(x, z, z < -.5 ? 0 : PI, { h: .46, y: F }); }
    for (const [x, z, m] of [[-6.6, -.7, sinine], [-6.35, -.3, sinine], [-5.5, -.55, kollane], [-5.25, -.75, sinine]]) K.mesh(K.cyl(.033, .033, .12, 8), m, x, F + .83, z); box(-6.1, F + .77, -.75, -5.75, F + .8, -.4, valge, false);

    // grill
    { const y = gy(2, -1); for (const [u, v] of [[-.3, -.2], [.3, -.2], [-.3, .2], [.3, .2]]) box(2 + u - .025, y - .2, -1 + v - .025, 2 + u + .025, y + .68, -1 + v + .025, must, false); box(1.6, y + .68, -1.3, 2.4, y + .86, -.7, must); box(1.65, y + .86, -1.25, 2.35, y + .875, -.75, metall, false); box(1.6, y + .86, -1.4, 2.4, y + 1.3, -1.32, must, false); }
    const vorstid = [-.18, 0, .18].map(u => { const k = lahti(new T.CylinderGeometry(.035, .035, .24, 7).rotateX(PI / 2), K.mat(0xd98c7a, { emissive: 0 }).clone(), 2 + u, gy(2, -1) + .91, -1); k.visible = false; return k; });
    let kyps = -1, suitsT = 0;
    const puhu = (x, y, z, n, c, o2) => { const [X, Z] = K.linna(x, z); G.puff(new T.Vector3(X, y0 + y, Z), n, c, o2); };
    const gq = K.tegu({ id: 'grill', on: () => vaba(G), x: 2, z: -.3, r: 1.3, label: () => kyps < 0 ? 'Pane vorstid grillile' : kyps < 7 ? 'Keera vorsti' : 'Võta vorst', fn: () => { if (kyps < 0) { kyps = 0; vorstid.forEach(k => { k.visible = true; k.material.color.setHex(0xd98c7a); }); G.fx('pour'); say(q(['saiad tulele', 'keegi vaatab seda, mitte mina', 'need on kahtlaselt roosad', 'vorst, sinu aeg on käes'])); } else if (kyps < 7) { kyps += 1; G.fx('pick'); say(q(['keerasin. olen kokk', 'see veeres söe sisse, nüüd on maitsestatud', 'ära torgi, ta tunneb', 'veel toores, nagu minu plaanid'])); } else { const must_ = kyps > 25; const k = vorstid.find(v => v.visible); if (k) k.visible = false; G.take('parnu_vorst'); if (!vorstid.some(v => v.visible)) kyps = -1; G.add(5, must_ ? 'süsi vorsti kujul' : 'vorst on valmis, keegi ei surnud'); if (must_) say(q(['krõbe. läbi ja lõhki', 'see oli kunagi loom'])); } } });

    // chopping block, woodpile, axe
    const PX = 4, PZ = -7, py = gy(PX, PZ); K.mesh(K.cyl(.28, .32, .75, 10), tume, PX, py + .2, PZ); K.mesh(K.cyl(.27, .27, .03, 10), puit, PX, py + .58, PZ); K.ring(PX, PZ, .34, py - .2, py + .58);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r; i++) { const z = -8.9 + i * .22 + r * .11; const k = K.mesh(K.cyl(.11, .11, .9, 7), i % 2 ? puit : tume, 6.2, gy(6.2, -8) + .1 + r * .19, z); k.rotation.z = PI / 2; const e = K.mesh(K.cyl(.09, .09, .92, 7), kollane, 6.2, gy(6.2, -8) + .1 + r * .19, z); e.rotation.z = PI / 2; } K.takista(5.7, gy(6, -8) - .2, -9, 6.7, gy(6, -8) + .8, -6.9);
    const kirves = new T.Group(); K.g.add(kirves); K.lahti(kirves); kirves.position.set(PX, py + .59, PZ + .05); { const v = new T.Mesh(K.cyl(.022, .025, .7, 6), M.wood); v.position.y = .33; const t = new T.Mesh(new T.BoxGeometry(.05, .14, .22), M.grey); t.position.set(0, .02, .07); kirves.add(v, t); } kirves.rotation.x = .5;
    const halud = [-1, 1].map(s => { const k = lahti(new T.CylinderGeometry(.11, .11, .4, 8, 1, false, 0, PI), M.wood, PX, py + .8, PZ); k.visible = false; k.userData.s = s; return k; });
    let loik = 9, kirvT = 9;
    K.tegu({ id: 'puud', on: () => vaba(G), x: PX, z: PZ + .85, r: 1.1, label: 'Lõhu puid', fn: () => { if (kirvT < .7) return; kirvT = 0; loik = 9; } });

    // hammock between two posts
    const HX = 8, HZ = 2.5, hy = gy(HX, HZ); posti(HX - 1.6, HZ, 1.5, .09); posti(HX + 1.6, HZ, 1.5, .09);
    const kiik = new T.Group(); kiik.position.set(HX, hy + 1.25, HZ); K.g.add(kiik); K.lahti(kiik); { const add = (g, m, x, y, z, rz = 0) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); k.rotation.z = rz; kiik.add(k); }, m = new T.MeshLambertMaterial({ color: 0x3f7a7a }), n = new T.MeshLambertMaterial({ color: 0xd9a441 }); for (let i = -4; i <= 4; i++) add(new T.BoxGeometry(.25, .04, .7), i % 2 ? m : n, i * .24, -.75 + i * i * .022, 0, i * .09); for (const s of [-1, 1]) add(new T.CylinderGeometry(.012, .012, .66, 4), M.white, s * 1.33, -.17, 0, s * .9); }
    K.tegu({ id: 'kiik', x: HX, z: HZ - .9, r: 1.3, label: 'Viska võrkkiike', fn: () => { const [X, Z] = K.linna(HX, HZ), out = [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face], sc = G.P.sc = { kiik: 1, t: 0, x: X, y: y0 + hy + .55, z: Z, face: A + PI / 2, eye: 1, out, pose: (m, t) => { G.sit(m, t, 1); m.body.rotation.x = -1.3; m.body.position.set(0, .16, .7); for (const a of [m.armL, m.armR]) { a.rotation.x = -2.8; } m.legL.rotation.x = .1; m.legR.rotation.x = -.15; } }; G.fx('boing'); say(q(['siia ma suren', 'äratage mind septembris', 'ma olen nüüd vorst', 'kõigutage mind, tasuta'])); } });
    K.tegu({ id: 'kiikv', sc: 1, x: HX, z: HZ, r: 3, on: () => !!G.P.sc?.kiik, label: 'Roni välja', fn: () => G.pysti() });

    // outhouse with a door that shuts
    const KX = 10, KZ = -7, ky = gy(KX, KZ); box(KX - .8, ky - .3, KZ - .85, KX - .7, ky + 2.2, KZ + .75, puit); box(KX + .7, ky - .3, KZ - .85, KX + .8, ky + 2.2, KZ + .75, puit); box(KX - .8, ky - .3, KZ - .95, KX + .8, ky + 2.2, KZ - .85, puit); K.mesh(new T.BoxGeometry(1.9, .1, 2.1), katus, KX, ky + 2.32, KZ - .05).rotation.x = .12; box(KX - .7, ky - .2, KZ - .85, KX + .7, ky + .45, KZ - .25, tume);
    const kuks = new T.Group(); kuks.position.set(KX - .68, ky, KZ + .72); K.g.add(kuks); K.lahti(kuks); { const d = new T.Mesh(new T.BoxGeometry(1.36, 2.05, .07), M.wood); d.position.set(.68, 1.08, 0); const s = new T.Mesh(new T.CircleGeometry(.13, 8), M.dark); s.position.set(.68, 1.7, .045); kuks.add(d, s); } kuks.rotation.y = -1.9; let kemmuT = 0;
    K.tegu({ id: 'kemps', x: KX, z: KZ + 1.3, r: 1.2, label: 'Mine kemmergusse', fn: () => { const [X, Z] = K.linna(KX, KZ - .45), [U, V] = K.linna(KX, KZ + 1.4); G.P.sc = { kemps: 1, x: X, y: y0 + ky + .42, z: Z, face: A, eye: 1, cam: [A + PI, .25, 5], out: [U, y0 + gy(KX, KZ + 1.4), V, A], pose: (m, t) => G.sit(m, t, 0) }; kemmuT = 2.5; G.fx('hit'); say(q(['uks kinni, maailm kinni', 'siin on ämblik, me lepime kokku', 'paberit pole, on vana programmleht', 'keegi ärgu koputagu'])); } });
    K.tegu({ id: 'kempsv', sc: 1, x: KX, z: KZ, r: 3, on: () => !!G.P.sc?.kemps, label: 'Tule välja', fn: () => { G.pysti(); G.add(3, q(['käisid kemmergus. rohkem ei küsi', 'kergem mees', 'ämblik jäi alles'])); } });

    // water barrel and bucket shower
    const DX = -14, DZ = -1, dy = gy(DX, DZ); posti(DX - .7, DZ, 2.6); box(DX - .72, dy + 2.45, DZ - .04, DX + .05, dy + 2.55, DZ + .04, tume, false); box(DX - .6, dy - .15, DZ - .6, DX + .6, dy + .06, DZ + .6, puit, false);
    const amber = new T.Group(); amber.position.set(DX, dy + 2.3, DZ); K.g.add(amber); K.lahti(amber); { const b = new T.Mesh(K.cyl(.23, .18, .35, 10), M.grey); amber.add(b); const n = new T.Mesh(new T.CylinderGeometry(.008, .008, .9, 4), M.white); n.position.set(.22, -.55, 0); amber.add(n); }
    K.mesh(K.cyl(.42, .4, 1, 12), tume, DX - .8, gy(DX - .8, DZ - 1.2) + .4, DZ - 1.2); K.mesh(K.cyl(.37, .37, .02, 12), sinine, DX - .8, gy(DX - .8, DZ - 1.2) + .9, DZ - 1.2); K.ring(DX - .8, DZ - 1.2, .45, dy - .2, dy + .9);
    let amberT = 9;
    const kained = n => { if (G.S) G.S.drunk = max(0, (G.S.drunk || 0) - n); };
    K.tegu({ id: 'dush', x: DX, z: DZ, r: 1, label: 'Tõmba ämbrinööri', fn: () => { if (amberT < 2.5) return; amberT = 0; G.fx('splash'); puhu(DX, dy + 2, DZ, 40, 0xbfe4f2, { sp: 1.2, up: -.5, g: 9, s: .07, life: .7 }); G.P.v.y = 3; kained(9); say(q(['AI KRT KÜLM', 'süda jäi seisma, siis mõtles ümber', 'nüüd ma näen läbi aja', 'munad kolisid kõhtu'])); } });
    K.tegu({ id: 'tynn', x: DX - .8, z: DZ - .45, r: .9, label: 'Pista pea tünni', fn: () => { G.fx('splash'); puhu(DX - .8, gy(DX - .8, DZ - 1.2) + 1, DZ - 1.2, 16, 0xbfe4f2, { sp: 1.6, up: 2, g: 9, s: .06 }); kained(6); say(q(['seal all on konn', 'mõtlesin seal natuke elu üle', 'vesi on aastast kaks tuhat kaheksa', 'kuulsin merd. või kõrva'])); } });

    // flag pole with the mosquito flag of the village
    const LX = -.5, LZ = 4.5, ly = gy(LX, LZ); posti(LX, LZ, 5, .06, valge); const lipp = new T.Group(); K.g.add(lipp); K.lahti(lipp); { const t = K.tex(128, 80, c => { c.fillStyle = '#e2b33a'; c.fillRect(0, 0, 128, 80); c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); for (const [a, b, d, e] of [[64, 40, 30, 20], [64, 40, 98, 20], [64, 46, 36, 66], [64, 46, 92, 66], [64, 26, 64, 8]]) { c.moveTo(a, b); c.lineTo(d, e); } c.stroke(); c.fillStyle = '#222'; c.beginPath(); c.ellipse(64, 44, 8, 19, 0, 0, 7); c.fill(); c.fillStyle = '#c22f2f'; c.beginPath(); c.ellipse(64, 58, 7, 9, 0, 0, 7); c.fill(); }); const m = new T.Mesh(new T.PlaneGeometry(1.2, .75), t); m.material.side = T.DoubleSide; m.position.x = .62; lipp.add(m); }
    lipp.position.set(LX, ly + (o.lipp ? 4.5 : 1.2), LZ);
    K.tegu({ id: 'lipp', x: LX, z: LZ - .7, r: 1, label: () => o.lipp ? 'Langeta lipp' : 'Heiska lipp', fn: () => { o.lipp = o.lipp ? 0 : 1; G.fx('swing'); say(o.lipp ? q(['SÄÄSK ELAGU', 'nüüd on riik', 'lipp üleval, püksid all']) : q(['puhkeküla on suletud', 'sääsk puhkab'])); } });

    // football on the lawn
    const pall = lahti(new T.SphereGeometry(.17, 10, 8), valge, 3, gy(3, 5) + .17, 5); { for (const a of [0, 1.6, 3.2, 4.7]) { const p = new T.Mesh(new T.CircleGeometry(.055, 5), M.dark); p.position.set(sin(a) * .172, .02, cos(a) * .172); p.rotation.y = a; pall.add(p); } }
    const B = { x: 3, y: gy(3, 5) + .17, z: 5, u: 0, v: 0, w: 0, seis: 0 };
    const pq = K.tegu({ id: 'pall', x: 3, z: 5, r: 1.3, label: 'Löö palli', fn: () => { const [px, pz] = W.kohalik(W.kohtS.get('parnu_bungalo').f, G.P.p.x, G.P.p.z); let u = B.x - px, v = B.z - pz; const l = hypot(u, v) || 1, j = rnd(7, 11); B.u = u / l * j + rnd(-1.5, 1.5); B.v = v / l * j + rnd(-1.5, 1.5); B.w = rnd(2, 6); B.seis = 0; G.fx('hit'); if (Math.random() < .35) say(q(['GOOOL', 'ma mängisin kunagi. ühe korra', 'jalg läks enne palli', 'see oli sööt, keegi ei võtnud', 'VAR ütleb et ei'])); } });

    // a sandcastle on the beach (skipping stones and the like the sea has of its own): three loads of sand, then one kick
    const LiX = -5, LiZ = 20, liy = gy(LiX, LiZ); for (let i = 0; i < 30; i++) { const x = LiX + rnd(-4, 9), z = LiZ + rnd(-3, 4); K.mesh(new T.SphereGeometry(rnd(.04, .11), 5, 3), kivi, x, gy(x, z) + .01, z).scale.y = .5; }
    const loss = [[.42, .55, .26, 0, 0, .13], [.26, .33, .26, 0, 0, .39], [.09, .12, .4, -.28, .12, .36], [.09, .12, .4, .28, -.1, .36], [.001, .12, .2, 0, 0, .62]].map(([a, b, h, dx, dz, y], i) => { const k = lahti(new T.CylinderGeometry(a, b, h, 8), liiv, LiX + dx, liy + y, LiZ + dz); k.userData.s = i < 1 ? 1 : i < 2 ? 2 : 3; k.visible = false; return k; });
    let ehit = 0;
    K.tegu({ id: 'loss', x: LiX, z: LiZ - .9, y: liy, r: 1.2, label: () => ehit < 3 ? 'Ehita liivalossi' : 'Löö loss laiali', fn: () => { if (ehit < 3) { ehit++; G.fx('pick'); say(ehit < 3 ? q(['liiva on. plaani pole', 'see torn on viltu, nagu mina', 'kruntimisluba on olemas', 'ma olen arhitekt, ära küsi']) : q(['VALMIS. keegi ei tohi puutuda', 'ilusam kui minu korter'])); if (ehit == 3) G.add(6, 'ehitasid lossi, pangalaenuta'); } else { ehit = 0; G.fx('hit'); puhu(LiX, liy + .4, LiZ, 26, 0xd9c58c, { sp: 2.2, up: 2.6, g: 9, s: .07 }); say(q(['KUNINGAS ON SURNUD', 'ise ehitasin, ise lammutasin', 'see oli ebaseaduslik ehitis'])); } loss.forEach(k => k.visible = k.userData.s <= ehit); } });

    // the jetty into the sea: deck .55 above the water, 30 m, deep at the end
    const sild0 = 19.5, sild1 = 49.5; K.sild(-1.2, sild0, 1.2, sild1); K.pind(-.95, sild0, .95, sild1, DY); K.pind(-1.8, sild1 - 3, 1.8, sild1, DY);
    for (let z = sild0; z < sild1; z += .62) box(-.95, DY - .09, z, .95, DY, min(sild1, z + .55), z % 3 < 1 ? tume : puit, false); box(-1.8, DY - .09, sild1 - 3, -.95, DY, sild1, puit, false); box(.95, DY - .09, sild1 - 3, 1.8, DY, sild1, puit, false);
    for (let z = sild0 + 1; z <= sild1; z += 3.6) for (const x of [-.85, .85]) K.mesh(K.cyl(.09, .09, 3, 7), tume, x, DY - 1.4, z); for (const x of [-1.65, 1.65]) { K.mesh(K.cyl(.11, .11, 3.4, 7), tume, x, DY - 1.2, sild1 - .15); }
    for (const x of [-.9, -.55]) box(x - .02, DY - 1.4, sild1, x + .02, DY + .55, sild1 + .05, metall, false); for (let y = DY - 1.1; y < DY; y += .3) box(-.9, y, sild1 + .01, -.55, y + .04, sild1 + .05, metall, false);
    K.mesh(new T.TorusGeometry(.26, .08, 6, 14), punane, 1.72, DY + .55, sild1 - .15).rotation.y = PI / 2;
    K.tegu({ id: 'hype', on: () => vaba(G), x: 0, z: sild1 - .6, y: DY, r: 1.5, label: 'Hüppa vette', fn: () => { if (G.P.p.y < y0 + DY - .4) return; const [X, Z] = K.linna(0, sild1 + 1.6); G.P.p.set(X, y0 + DY + .5, Z); G.P.v.set(0, 5.5, 0); G.P.face = A; G.fx('swing'); say(q(['BOMBIIII', 'vaadake, ma lendan', 'telefon jäi taskusse, ARMASTAN', 'ma ei oska ujuda, meenus just'])); G.add(5, 'hüppasid sillalt'); pahanda(); } });

    // parking, the sand track from the road, stones round the yard
    const riba = (x0, z0, x1, z1, w) => { const l = hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 1.6), a = Math.atan2(x1 - x0, z1 - z0); for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, z = z0 + (z1 - z0) * (i + .5) / n, h = gy(x, z); K.kastR(x, z, a, w / 2, l / n / 2 + .06, h - .05, h + .035 + i % 2 * .004, liiv, false); } };
    riba(6, -23.5, 6, -16, 3); riba(6, -16, 6, -12, 4.4); riba(3.5, -12, -3, -10.5, 1.4); riba(3, -9.5, 0, 2, 1); riba(0, 2, 0, 19.6, 1.3);
    for (let z = -16.5; z <= -11.5; z += 1) K.mesh(new T.SphereGeometry(.16, 6, 4), kivi, 8.6, gy(8.6, z) + .08, z);
    const psilt = K.silt('AUTO SIIA\nMITTE MERRE', 1.3, .65, { bg: '#2a5d8f' }); posti(8.6, -10.8, 1.3, .05, tume, false); psilt.position.set(8.6, gy(8.6, -10.8) + 1.35, -10.86); psilt.rotation.y = PI;
    const ksilt = K.silt('SÄÄSESAARE\nPUHKEKÜLA', 2.6, 1.1, { bg: '#e2b33a', fg: '#222222' }); for (const x of [8.8, 11]) posti(x, -20.5, 1.9, .08); ksilt.position.set(9.9, gy(9.9, -20.5) + 1.45, -20.42); ksilt.rotation.y = PI; { const b = ksilt.clone(); b.rotation.y = 0; b.position.z = -20.4; ksilt.position.z = -20.52; K.g.add(b); }

    // three neighbour huts, one with the grumpy man and his gnome
    for (const [x, z, m, rm] of [[-24, -5, sinine, katus], [-38, -3, kollane, tume], [23, -5, roh, kast]]) { const g = gy(x, z) + .25; maja(x - 3, x + 3, z - 2.5, z + 2.5, g, 2.3, m, rm); ukseke(x - 1, g, z + 2.5); aken(x + 1.3, g + .9, z + 2.5); aken(x - 1.5, g + .9, z - 2.5); box(x - 3, g - .5, z + 2.5, x + 3, g, z + 4.3, puit, false); K.pind(x - 3, z + 2.5, x + 3, z + 4.3, g); box(x - 2.4, gy(x, z + 6), z + 6, x - .6, gy(x, z + 6) + .05, z + 6.4, valge, false); }
    { const y = gy(24, 0) + .25; box(23.7, y, -1.7, 24.5, y + .45, -1.1, tume, false); box(23.7, y + .45, -1.75, 24.5, y + 1.1, -1.65, tume, false); }
    const RUUDI = ['siin on puhkeküla. PUHKE', 'teie auto haiseb õlle järele, väljast', 'ma olen siin käinud kakskümmend suve ja vihkan igaühte', 'koer ei hauku, koer on pettunud', 'sauna juures ei lauldud 1987. aastast', 'mul on päevik. te olete leheküljel kolm', 'ma ei maga. ma ootan et te teeks midagi', 'see mutt on minu oma, ärge õpetage talle halba'];
    const ruudi = K.inimene({ x: 24.1, z: -1.4, y: gy(24, 0) + .25, a: -.5, look: { shirt: 0x6b6f55, pants: 0x3a3a3c, hair: 0xb8b8b8 }, pose: 'istub', nimi: 'Vana Ruudi', jutt: RUUDI });
    let pahaT = -20, aeg = 0;
    function pahanda(k) { if (aeg - pahaT < 12) return; pahaT = aeg; G.hiljem(.9, () => G.say(ruudi, q(k || ['KAS TE OLETE TÄIESTI SEGASED', 'ma kirjutan selle üles', 'VAIKUS, ma üritan olla õnnetu', 'ma helistan perenaisele. tal pole telefoni, aga ma helistan']), 2.8)); }
    const pakk = new T.Group(); pakk.position.set(20.6, gy(20.6, 2), 2); K.g.add(pakk); K.lahti(pakk); { const add = (g, c, y) => { const k = new T.Mesh(g, new T.MeshLambertMaterial({ color: c })); k.position.y = y; pakk.add(k); }; add(new T.CylinderGeometry(.14, .2, .38, 8), 0x2a5d8f, .19); add(new T.SphereGeometry(.13, 8, 6), 0xe0a98a, .5); add(new T.SphereGeometry(.1, 6, 5), 0xf0ede4, .41); add(new T.ConeGeometry(.15, .36, 8), 0xc22f2f, .74); }
    let pv = null;
    K.tegu({ id: 'pakk', x: 20.6, z: 2, r: 1.2, label: 'Löö aiapäkapikku', fn: () => { if (pv) return; pv = { t: 0 }; G.fx('boing'); G.add(4, 'päkapikk lendas, au talle'); o.pakk = (o.pakk || 0) + 1; pahanda(['MINU KALLE', 'see oli abielus päkapikk', 'JÄLLE. see on ' + o.pakk + '. kord', 'ta ei teinud teile midagi, ta on savist']); } });
    K.tegu({ id: 'saask', x: -9.5, z: .2, y: F, r: 1.4, label: 'Löö sääske', fn: () => { G.fx('slap'); o.saask = (o.saask || 0) + 1; say(Math.random() < .6 ? q(['SAIN', 'see oli pereisa', 'minu veri, tagasi', 'üks vähem, neli miljonit veel']) : q(['mööda, lõin iseennast', 'ta naerab mu üle', 'põsk valus, sääsk terve'])); if (o.saask % 10 == 0) G.add(10, o.saask + ' sääske. sind otsitakse'); } });

    // pines behind and beside
    for (const [x, z, h] of [[-17, -12, 7], [-14, -15, 6], [-7, -14, 8], [1, -17, 6.5], [13, -10, 7.5], [15, -3, 6], [13, 6, 5], [-19, 3, 6], [-31, -11, 7], [-31, 2, 5.5], [-46, -9, 7], [30, -9, 7], [16, -19, 6], [-24, -16, 6.5], [31, 4, 5]]) { const g = gy(x, z); posti(x, z, h * .6, .16); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(h * (.22 - i * .045), h * .3, 7), roh, x, g + h * (.52 + i * .16), z); }

    // what the missions may use
    const paik = (x, z, a = 0, y) => { const [X, Z] = P2(x, z); return { x: X, z: Z, a: +(A + a).toFixed(2), y: +(y0 + (y ?? gy(x, z))).toFixed(2) }; };
    
    G.varu.bungalo = { a: A, y: y0, y0, F, DY, p: P2, hoov: paik(1, 1), parkla: paik(6, -14), grill: paik(2, -.3, PI), laud: paik(-6, -.5, 0, F), pakk: paik(PX, PZ + .85, PI), saunauks: paik(-3.5, -2.3, PI, F), uks: paik(-8, -2.3, PI, F), sild: paik(0, sild1 - .6, 0, DY), vesi: paik(2.8, 47, 0, meri), voodid: VOODID.map(([x, z]) => ({ x, z, y: F + .5, face: 0, linn: paik(x, z, 0, F + .5) })), kylmik: { x: -5.35, z: -6.1 }, keris: { x: -2.6, z: -8.35 } };

    K.tick((dt, t) => {
      aeg = t;
      if (kyps >= 0) { kyps += dt; const c = kyps < 7 ? 0xd98c7a : kyps < 25 ? 0x8a3a1e : 0x221712; vorstid.forEach(k => k.material.color.setHex(c)); if ((suitsT -= dt) < 0) { suitsT = kyps > 25 ? .12 : .4; puhu(2, gy(2, -1) + 1, -1, 1, kyps > 25 ? 0x333333 : 0xd8d8d8, { sp: .2, up: .9, g: -.3, s: .09, life: 1.4, grow: 2 }); } }
      if (kirvT < 9) { const e = kirvT; kirvT += dt; kirves.rotation.x = kirvT < .25 ? .5 - kirvT * 9 : kirvT < .4 ? -1.75 + (kirvT - .25) * 15 : .5; if (e < .4 && kirvT >= .4) { G.fx('hit'); loik = 0; halud.forEach(k => { k.visible = true; }); puhu(PX, py + .7, PZ, 8, 0xd8b884, { sp: 1.5, up: 2, g: 8, s: .03 }); o.halge = (o.halge || 0) + 1; if (o.halge % 3 == 0) { G.take('parnu_halg'); say(q(['sületäis. vii sauna', 'mu selg ütles midagi ropku', 'ma olen nüüd mets'])); } else if (Math.random() < .5) say(q(['KHÄH', 'pooleks. nagu minu pere', 'puu ei teinud mulle midagi', 'mööda poleks ka lõbus olnud', 'isa oleks ühe käega teinud'])); } }
      if (loik < 1) { loik += dt; halud.forEach(k => { const s = k.userData.s; k.position.set(PX + s * min(.6, loik * 1.3), max(py + .12, py + .8 + loik * 1.4 - loik * loik * 6), PZ); k.rotation.set(0, s > 0 ? 0 : PI, s * min(PI / 2, loik * 4)); }); if (loik >= 1) halud.forEach(k => k.visible = false); }
      const kk = G.P.sc?.kiik ? G.P.sc : null; kiik.rotation.x = sin(t * (kk ? 1.6 : .8)) * (kk ? .14 : .03); if (kk) { kk.t += dt; if (kk.t > 14 && !kk.alla) { kk.alla = 1; G.pysti(); G.P.komist = .9; G.fx('ow'); say(q(['võrkkiik viskas mu välja', 'maa tuli vastu', 'ma ei maganud, ma kukkusin'])); } }
      const ks = !!G.P.sc?.kemps; kuks.rotation.y += ((ks ? 0 : -1.9) - kuks.rotation.y) * min(1, dt * 6); if (ks && (kemmuT -= dt) < 0) { kemmuT = rnd(5, 9); G.say(G.P, q(['...', 'PRAKSUS', 'ämblik, vaata mujale', 'siin võiks raadio olla', 'kes seal kõnnib', 'mõtlen elu üle']), 2); }
      if (amberT < 9) { amberT += dt; amber.rotation.z = amberT < .3 ? amberT * 7 : amberT < 1.2 ? 2.1 : max(0, 2.1 - (amberT - 1.2) * 2.5); }
      const ly1 = ly + (o.lipp ? 4.5 : 1.2); lipp.position.y += clamp(ly1 - lipp.position.y, -dt * 1.6, dt * 1.6); lipp.rotation.y = sin(t * .9) * .5 - .6; lipp.scale.y = 1 + sin(t * 2.3) * .04;
      // the ball
      const sp = hypot(B.u, B.v); if (sp > .05 || B.w) { B.w -= 9.8 * dt; let x = B.x + B.u * dt, z = B.z + B.v * dt, y = B.y + B.w * dt; const [X, Z] = K.linna(x, z); if (W.hits(X, y0 + y - .1, Z, .17, .3)) { B.u *= -.6; B.v *= -.6; x = B.x; z = B.z; G.fx('boing'); } const g = gy(x, z), vees = g < meri - .1, pohi = (vees ? meri : g) + .17; if (y <= pohi) { y = pohi; B.w = B.w < -1.5 ? -B.w * .55 : 0; const f = Math.exp(-dt * (vees ? 3 : 1.4)); B.u *= f; B.v *= f; } B.x = x; B.y = y; B.z = z; if (vees) B.seis += dt; if (hypot(B.x - 24, B.z + 2) < 6 && sp > 2) pahanda(['PALL EI OLE KÜLALINE', 'see lendab veel korra siia ja ma söön selle ära']); if (hypot(B.u, B.v) < .1 && !B.w) B.u = B.v = 0; } else if (gy(B.x, B.z) < meri - .1) B.seis += dt;
      if (B.seis > 6 || hypot(B.x - 3, B.z - 5) > 28) { Object.assign(B, { x: 3, y: gy(3, 5) + .17, z: 5, u: 0, v: 0, w: 0, seis: 0 }); G.toast('meri andis palli tagasi'); }
      pall.position.set(B.x, B.y, B.z); pall.rotation.x += B.v * dt * 4; pall.rotation.z -= B.u * dt * 4; pq.x = B.x; pq.z = B.z; pq.y = B.y - .17;
      if (pv) { pv.t += dt; const u = pv.t; pakk.position.set(20.6 - min(u, 1.4) * 3, gy(20.6, 2) + max(0, u * 6 - u * u * 4.5), 2 + min(u, 1.4)); pakk.rotation.z = min(u, 1.33) * 9.45; if (u > 7) { pv = null; pakk.position.set(20.6, gy(20.6, 2), 2); pakk.rotation.z = 0; } }
    });
  }
  const clamp = (v, a, b) => max(a, min(b, v));

  // ---------- inside
  const seinad = (K, x0, x1, uks) => { // floor, walls, ceiling of one room x0..x1, z -9..-3; holes: [wall, at, w, y0, y1]
    const m = K.mat(0xc79f6c), v = K.mat(0x8a6238);
    K.box(x0, F - .2, -9, x1, F, -3, v, false); K.pind(x0, -9, x1, -3, F); for (let x = x0 + .4; x < x1; x += .4) K.box(x, F, -9, x + .02, F + .004, -3, K.mat(0x6d4a2e), false);
    K.sein(x0, -9, x1, -9, { m, h: 2.45, y: F }); K.sein(x0, -3, x1, -3, { m, h: 2.45, y: F, uks: uks }); K.sein(x0, -9, x0, -3, { m, h: 2.45, y: F }); K.sein(x1, -9, x1, -3, { m, h: 2.45, y: F });
    for (let y = F + .4; y < F + 2.4; y += .4) { K.box(x0 + .06, y, -8.94, x1 - .06, y + .015, -8.93, v, false); K.box(x0 + .06, y, -9, x0 + .07, y + .015, -3, v, false); K.box(x1 - .07, y, -9, x1 - .06, y + .015, -3, v, false); }
  };
  const ukseplaat = (K, x, z, a) => { const w = K.mat(0x5a3a24); const c = cos(a), s = sin(a); K.kastR(x + s * .07, z + c * .07, a, .46, .02, F, F + 2, w, false); K.kastR(x + s * .1 + c * .3, z + c * .1 - s * .3, a, .04, .02, F + .95, F + 1.02, K.M.grey, false); };

  function tuba(K) {
    const G = K.G, o = K.o, say = t => G.say(G.P, t, 2.4), y = F; asjad(G);
    const y0 = G.W.ground(...K.linna(0, 0)), puit = K.mat(0xa77a4a), tume = K.mat(0x5a3a24), valge = K.mat(0xe9e6de), sinine = K.mat(0x2a5d8f), punane = K.mat(0x8e2f3a), roheline = K.mat(0x4d6a55), kollane = K.mat(0xd9a441), must = K.mat(0x26282b), pruun = K.mat(0x7a5420), papp = K.mat(0xb98d56);
    K.piirid = { x0: -12, x1: -5, z0: -9, z1: -3, y: F, h: F + 2.45 }; seinad(K, -12, -5, [[4, 1.05]]); ukseplaat(K, -8, -3, PI);
    K.uks(-8, -3, PI, { to: null, y }); K.uks(-5, -4, -PI / 2, { to: 'saun', y, label: 'Mine sauna' }); ukseplaat(K, -5, -4, -PI / 2);
    // five beds
    const tekid = [sinine, punane, roheline, kollane, sinine];
    VOODID.forEach(([x, z], i) => {
      const z0 = z - 1.1, z1 = z + .9; K.box(x - .45, y, z0, x + .45, y + .34, z1, puit, false); K.box(x - .42, y + .34, z0 + .04, x + .42, y + .48, z1 - .03, valge, false); K.box(x - .44, y + .48, z0 + .55, x + .44, y + .53, z1 - .02 - (i % 3) * .25, tekid[i], false); K.box(x - .28, y + .48, z0 + .1, x + .28, y + .57, z0 + .45, valge, false); K.box(x - .46, y, z0 - .06, x + .46, y + .8, z0, tume, false); K.takista(x - .45, y, z0, x + .45, y + .6, z1);
      const fx = x < -11 ? x + .9 : x, fz = x < -11 && z > -6 ? z : z1 + .35;
      K.tegu({ id: 'voodi' + i, on: () => vaba(G), x: fx, z: fz, y, r: .9, label: 'Viska pikali', fn: () => { const [X, Z] = K.linna(x, z), sc = G.P.sc = { lama: 1, t: 2, x: X, y: y0 + y + .5, z: Z, face: A, eye: .5, out: [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face], pose: (m, t) => { G.sit(m, t, 0); m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); for (const l of [m.legL, m.legR]) { l.rotation.set(0, 0, 0); l.userData.k.rotation.x = 0; } for (const a of [m.armL, m.armR]) { a.rotation.set(0, 0, 0); a.userData.k.rotation.x = 0; } } }; G.fx('boing'); say(q(['see voodi on kellegi oma olnud', 'madrats mäletab kõiki', 'vedru on mul neerus', 'broneeritud', 'viis minutit. või kolmapäevani'])); } });
    });
    K.tegu({ id: 'tous', sc: 1, x: -8, z: -6, y, r: 9, on: () => !!G.P.sc?.lama, label: 'Tõuse üles', fn: () => G.pysti() });
    // fridge
    K.box(-5.68, y, -6.45, -5.08, y + 1.55, -5.75, valge); K.box(-5.71, y + 1.02, -6.45, -5.68, y + 1.04, -5.75, K.M.grey, false); K.box(-5.73, y + 1.1, -5.88, -5.69, y + 1.4, -5.84, K.M.grey, false); K.box(-5.73, y + .55, -5.88, -5.69, y + .9, -5.84, K.M.grey, false);
    const silt = K.silt('KES SÕI\nMU VORSTI', .42, .32, { bg: '#f7e06a', fg: '#1c2a55', helk: .3 }); silt.position.set(-5.72, y + 1.25, -6.2); silt.rotation.y = -PI / 2;
    K.tegu({ id: 'kylm', x: -6.15, z: -6.1, y, r: .9, label: 'Ava külmkapp', fn: () => { G.fx('open'); G.vali('Külmkapp', [{ label: 'Võta õlu', fn: () => G.take('beer') }, { label: 'Võta Laudur', fn: () => G.take('laua') }, { label: 'Võta longero', fn: () => G.take('longero') }, { label: 'Nuusuta juustu', fn: () => { G.fx('ow'); say(q(['see juust on elus', 'see pole juust, see on sokk', 'uhh. panen tagasi'])); } }]); } });
    // table with clutter and two stools
    K.box(-10.2, y + .68, -5.3, -9.2, y + .74, -4.5, puit, false); for (const [a, b] of [[-10.1, -5.2], [-9.3, -5.2], [-10.1, -4.6], [-9.3, -4.6]]) K.box(a - .03, y, b - .03, a + .03, y + .68, b + .03, tume, false); K.takista(-10.2, y, -5.3, -9.2, y + .74, -4.5);
    for (const [a, b, m] of [[-10, -5.1, pruun], [-9.85, -4.7, pruun], [-9.4, -5.15, sinine]]) K.mesh(K.cyl(.035, .035, .2, 8), m, a, y + .84, b); K.box(-9.75, y + .74, -5.1, -9.35, y + .79, -4.72, papp, false); K.box(-9.7, y + .79, -5.05, -9.4, y + .8, -4.76, kollane, false); K.mesh(K.cyl(.08, .06, .07, 9), must, -10.05, y + .775, -4.65);
    for (const [a, b, f] of [[-10.55, -4.9, PI / 2], [-8.85, -4.9, -PI / 2]]) { K.mesh(K.cyl(.19, .19, .06, 10), tume, a, y + .43, b); K.mesh(K.cyl(.05, .07, .42, 6), tume, a, y + .2, b); K.iste(a, b, f, { h: .46, y }); }
    // floor mess: empties, socks, a bag
    for (const [a, b, r] of [[-7.3, -5.9, 0], [-7.15, -5.75, 1], [-9, -6.2, 1], [-10.6, -5.9, 0], [-5.4, -8.6, 1], [-5.5, -8.4, 0], [-8.95, -3.3, 0]]) { const k = K.mesh(K.cyl(.033, .033, .17, 8), r ? sinine : pruun, a, y + (r ? .04 : .09), b); if (r) k.rotation.z = PI / 2; }
    K.box(-7.9, y, -6.35, -7.65, y + .03, -6.25, valge, false); K.box(-10.9, y, -3.55, -10.7, y + .03, -3.4, punane, false); K.box(-11.8, y, -3.6, -11.2, y + .4, -3.2, roheline, false); K.box(-8.55, y + .001, -3.7, -7.45, y + .015, -3.15, tume, false);
    const s2 = K.silt('REEGLID\n1 ÄRA PÕLETA\n2 ÄRA UPU\n3 RUUDI ON KURI', 1, .8, { bg: '#f3efe6', fg: '#222222' }); s2.position.set(-6.3, y + 1.6, -3.09); s2.rotation.y = PI;
    const lamp = K.mesh(new T.SphereGeometry(.11, 8, 6), K.mat(0xfff0c0, { emissive: 0xffd27a }), -8.5, y + 2.25, -6); K.valgus(-8.5, y + 2.1, -6, 0xffdca8, 7, 8);
    K.tegu({ id: 'kott', x: -11.1, z: -3.4, y, r: .9, label: 'Sorteeri kotti', fn: () => { G.fx('pick'); o.kott = (o.kott || 0) + 1; say(q(['kolm sokki, üks paariline', 'leidsin eilse võileiva', 'ujumispüksid on kodus. selge', 'siin on kellegi teise hambahari', 'laadija, vale ots'])); if (o.kott == 5) G.add(10, 'leidsid kotist kümme eurot ja häbi'); } });
  }

  function saun(K) {
    const G = K.G, o = K.o, say = t => G.say(G.P, t, 2.4), y = F; asjad(G);
    const puit = K.mat(0xd2a970), tume = K.mat(0x7a5430), must = K.mat(0x26282b), kivi = K.mat(0x6c6a68), metall = K.mat(0xaab2b6), punane = K.mat(0xc22f2f);
    K.piirid = { x0: -5, x1: -2, z0: -9, z1: -3, y: F, h: F + 2.45 }; K.kitsas = [[-5, -9, -2, -3]]; seinad(K, -5, -2, [[1.5, 1.05]]); ukseplaat(K, -3.5, -3, PI); ukseplaat(K, -5, -4, PI / 2);
    K.uks(-3.5, -3, PI, { to: null, y }); K.uks(-5, -4, PI / 2, { to: 'tuba', y, label: 'Mine tuppa' });
    // benches: two steps along the back, one along the side
    K.box(-4.94, y + .36, -8.94, -3.2, y + .45, -8.3, puit, false); K.box(-4.94, y, -8.94, -3.2, y + .36, -8.35, tume, false); K.takista(-4.94, y, -8.94, -3.2, y + .45, -8.3);
    K.box(-4.94, y + .36, -8.3, -4.35, y + .45, -5.6, puit, false); for (const b of [-7.9, -6.8, -5.7]) K.box(-4.8, y, b - .05, -4.5, y + .36, b + .05, tume, false); K.takista(-4.94, y, -8.3, -4.35, y + .45, -5.6);
    for (const [a, b, f] of [[-4.55, -8.6, 0], [-3.6, -8.6, 0], [-4.65, -7.4, PI / 2], [-4.65, -6.2, PI / 2]]) K.iste(a, b, f, { h: .45, y });
    // stove with stones, bucket and ladle
    K.box(-2.95, y, -8.75, -2.15, y + .8, -7.95, must); for (let i = 0; i < 22; i++) K.mesh(new T.DodecahedronGeometry(.1), i % 3 ? kivi : must, -2.85 + i % 5 * .15, y + .84 + (i % 2) * .05, -8.65 + (i / 5 | 0) * .15);
    K.box(-2.75, y + .15, -7.96, -2.35, y + .5, -7.94, metall, false); const tuli = K.mesh(new T.PlaneGeometry(.3, .24), new T.MeshBasicMaterial({ color: 0xff7a18 }), -2.55, y + .32, -7.93); K.lahti(tuli);
    for (const b of [-7.85, -7.75]) K.box(-3.05, y, b, -2.1, y + .95, b + .04, tume, false);
    K.mesh(K.cyl(.19, .15, .34, 10), tume, -2.45, y + .17, -7.25); K.mesh(K.cyl(.17, .17, .02, 10), K.mat(0x2a5d8f), -2.45, y + .33, -7.25); K.mesh(new T.CylinderGeometry(.018, .018, .6, 6), puit, -2.4, y + .5, -7.2).rotation.set(.5, 0, .4); K.ring(-2.45, -7.25, .2, y, y + .4);
    const s = K.silt('LEILI VISKAB\nAINULT KAINE', .9, .45, { bg: '#d6342c', helk: .3 }); s.position.set(-2.07, y + 1.7, -6.6); s.rotation.y = -PI / 2;
    for (let i = 0; i < 6; i++) K.mesh(new T.ConeGeometry(.07, .2, 6), K.mat(0x3f7a3a), -2.14, y + 1.25 - (i % 2) * .08, -5.3 + i * .09).rotation.x = PI; K.box(-2.12, y + 1.34, -5.36, -2.09, y + 1.38, -4.75, tume, false);
    K.valgus(-3.6, y + 2, -6.5, 0xffa860, 6, 7); K.mesh(new T.SphereGeometry(.09, 8, 6), K.mat(0xffc070, { emissive: 0xff9a40 }), -3.5, y + 2.3, -6);
    let aur = 0, pT = 0;
    const [X, Z] = K.linna(-2.55, -8.3), y0 = G.W.ground(...K.linna(0, 0));
    K.tegu({ id: 'leil', on: () => vaba(G), x: -3.1, z: -7.5, y, r: 1.2, label: 'Viska leili', fn: () => { if (aur > 2.5) return; aur = 4; G.fx('pour'); G.hiljem(.25, () => G.fx('piss')); o.leil = (o.leil || 0) + 1; if (G.S) G.S.drunk = max(0, (G.S.drunk || 0) - 5); say(o.leil % 5 == 0 ? q(['KÕRVAD KÕRVAD KÕRVAD', 'ma näen vanaisa', 'nahk tuleb maha nagu vorstil']) : q(['HEA LEIL', 'veel', 'mis te virisete', 'see oli õlu. eksisin', 'nüüd läks kuumaks sealt kust ei tohi'])); if (o.leil % 5 == 0) G.add(10, 'pidasid vastu, ' + o.leil + ' kulpi'); } });
    K.tegu({ id: 'halg', x: -2.9, z: -7.3, y, r: 1.2, on: () => G.S.hand == 'parnu_halg', label: 'Pane halud ahju', fn: () => { G.setHand(null); o.ahi = (o.ahi || 0) + 1; aur = 1; G.fx('hit'); G.add(8, q(['ahi sai süüa', 'kerise vaim on rahul', 'keegi teine poleks viitsinud'])); } });
    K.tegu({ id: 'viht', x: -2.7, z: -5.1, y, r: 1, label: 'Vihtle ennast', fn: () => { G.fx('slap'); G.P.v.y = 1.5; say(q(['AI. veel', 'see oli kuusk, mitte kask', 'ma teen seda terviseks', 'lehed läksid vahele'])); } });
    K.tick((dt, t) => { tuli.scale.set(1 + sin(t * 5) * .06, 1 + sin(t * 3.7) * .15, 1); if (aur > 0) { aur -= dt; if ((pT -= dt) < 0) { pT = .09; G.puff(new T.Vector3(X + rnd(-.25, .25), y0 + y + 1, Z + rnd(-.25, .25)), 2, 0xf2f2ee, { sp: .5, up: 1.1, g: -.3, s: .13, life: 1.5, grow: 1.8 }); } } });
  }

  Koht({ id: 'parnu_bungalo', nimi: 'Sääsesaare puhkeküla', x: O[0], z: O[1], a: A, r: 75, kaugus: 420, etak: [], jata: false, valis,
    kauge(K) { const m = K.mat(0x8c3b2a), k = K.mat(0x3d464d); for (const [x0, x1] of [[-12, -2], [-27, -21], [20, 26]]) { K.box(x0, 0, -8, x1, 2.8, -3, m, false); K.box(x0 - .3, 2.8, -8.3, x1 + .3, 3.5, -2.7, k, false); } },
    sees: { tuba: { valis: false, h: 2.8, valgus: { taevas: 0xfff0d8, maa: 0x7a5a38, jou: .95 }, tee: tuba }, saun: { valis: false, h: 2.8, valgus: { taevas: 0xffd9a8, maa: 0x6a4428, jou: .8 }, tee: saun } },
    takso: [-15193, 139282, -.3] });
}
