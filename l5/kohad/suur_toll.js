// Suure Tõllu ja Pireti kuju on the Kuressaare shore: the bronze giant and his wife carry a boat full of fish on their shoulders. Frame: between the two, +z their front.
{
  const T = THREE, PI = Math.PI, PRONKS = 0x5a4a34, TUMEP = 0x43382a, HELE = 0x6e5c40, KALA = 0x8a8a72, KIVI = 0x8a8880;
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  const lugu = ['Tõll on Saaremaa oma hiiglane', 'Piret keetis talle kapsasuppi', 'seekord oli hea kalasaak', 'paat koos kaladega õlale ja koju'];

  function valis(K) {
    const G = () => K.G, o = K.o, f = K.g.position, maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - f.y; };
    const y = Math.max(maa(0, 0), maa(-2, 0), maa(2, 0)) + .25, pr = c => K.mat(c, { emissive: 0x0e0b07 });
    const osa = (geo, c, x, yy, z) => K.mesh(geo, pr(c), x, yy, z), pall = (r, c, x, yy, z, sx = 1, sy = 1, sz = 1) => { const m = osa(new T.SphereGeometry(r, 9, 7), c, x, yy, z); m.scale.set(sx, sy, sz); return m; };
    // a limb from one point to another
    const jupp = (a, b, r0, r1, c = PRONKS) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), m = osa(new T.CylinderGeometry(r1, r0, d.length(), 8), c, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
    // the boulders they stand on
    for (const [x, z, r] of [[-1.35, 0, 1.25], [1.35, 0, 1.15], [0, -.5, 1], [-2.5, .5, .6], [2.4, -.3, .7], [.2, .9, .55]]) pall(r, KIVI, x, maa(x, z) + .05, z, 1.1, .5, 1);
    const mees = (x, s, naine) => {
      const yy = v => y + v * s, p = (dx, v, dz) => [x + dx * s, yy(v), dz * s], out = Math.sign(x);
      for (const k of [-1, 1]) { jupp(p(k * .36, 0, k * out * .18), p(k * .24, 1.55, 0), .17 * s, .27 * s); pall(.2 * s, TUMEP, x + k * .36 * s, yy(.06), (k * out * .18 + .12) * s, 1, .55, 1.6); }
      if (naine) jupp(p(0, .7, 0), p(0, 1.95, 0), .72 * s, .3 * s, HELE); else jupp(p(0, 1.25, 0), p(0, 1.9, 0), .52 * s, .4 * s, TUMEP);
      jupp(p(0, 1.75, 0), p(0, 2.85, 0), .34 * s, .55 * s); pall(.55 * s, PRONKS, x, yy(2.85), 0, 1.05, .6, .7);
      if (naine) for (const k of [-.22, .22]) pall(.2 * s, PRONKS, x + k * s, yy(2.62), .3 * s);
      jupp(p(0, 2.9, .02), p(-out * .12, 3.3, .1), .17 * s, .15 * s); pall(.34 * s, PRONKS, x - out * .14 * s, yy(3.48), .14 * s, .95, 1.05, 1);
      const px = x - out * .14 * s; pall(.06 * s, TUMEP, px, yy(3.46), .48 * s); for (const k of [-.12, .12]) pall(.04 * s, TUMEP, px + k * s, yy(3.56), .44 * s);
      if (naine) { pall(.38 * s, TUMEP, px, yy(3.6), .04 * s, 1, .95, 1); jupp([px, yy(3.6), -.22 * s], p(out * .2, 2.3, -.45), .2 * s, .08 * s, TUMEP); }
      else { jupp([px, yy(3.32), .36 * s], [px, yy(2.7), .5 * s], .28 * s, .03 * s, TUMEP); pall(.37 * s, TUMEP, px, yy(3.62), .05 * s, 1, .75, 1); }
      // one hand steadies the boat, the other holds a fish
      jupp(p(out * .5, 2.95, 0), p(out * 1.0, 2.9, .2), .2 * s, .14 * s); jupp(p(out * 1.0, 2.9, .2), p(out * .62, 3.85, .25), .14 * s, .1 * s); pall(.14 * s, PRONKS, x + out * .62 * s, yy(3.9), .25 * s);
      jupp(p(-out * .5, 2.9, .05), p(-out * .72, 2.15, .3), .18 * s, .13 * s); jupp(p(-out * .72, 2.15, .3), p(-out * .35, 1.95, .62), .13 * s, .09 * s);
      kala(x - out * .35 * s, yy(1.65), .66 * s, 0, PI / 2 + .1, .9 * s);
    };
    const kala = (x, yy, z, ry, rz, s = 1) => { const g = new T.Group(); g.position.set(x, yy, z); g.rotation.set(0, ry, rz); const k = K.mesh(new T.SphereGeometry(.3 * s, 8, 6), pr(KALA), 0, 0, 0, g); k.scale.set(1.35, .5, .4); const s2 = K.mesh(new T.ConeGeometry(.15 * s, .26 * s, 4), pr(KALA), -.47 * s, 0, 0, g); s2.rotation.z = -PI / 2; s2.scale.z = .25; K.g.add(g); };
    mees(-1.45, 1.22, 0); mees(1.35, 1.12, 1);
    // the boat across their shoulders, heaped with fish
    const by = y + 4.55;
    { const m = osa(new T.CylinderGeometry(.55, .55, 3.4, 8, 1, false, -PI / 2, PI), HELE, -.05, by, 0); m.rotation.z = PI / 2; m.material = pr(HELE); m.material.side = T.DoubleSide;
      for (const s of [-1, 1]) { const nina = osa(new T.ConeGeometry(.55, 1.1, 8, 1, false, -PI / 2, PI), HELE, -.05 + s * 2.25, by, 0); nina.rotation.set(s < 0 ? PI : 0, 0, -s * PI / 2); }
      for (const z of [-.55, .55]) osa(new T.BoxGeometry(3.5, .09, .09), TUMEP, -.05, by + .01, z); }
    for (let i = 0; i < 22; i++) kala(-1.6 + (i % 8) * .44 + (i > 15 ? .2 : 0), by - .02 + (i / 8 | 0) * .14 + Math.sin(i * 3) * .05, Math.sin(i * 2.3) * .3, Math.sin(i * 5) * .9, Math.cos(i * 7) * .4, .95);
    // nothing to see here
    for (const [x, s, v] of [[-1.45, 1.22, 1.5], [1.35, 1.12, 1.6]]) for (let i = -2; i <= 2; i++) for (let j = 0; j < 3; j++) K.box(x + i * .13 - .065, y + v * s + j * .13 - .2, .46 * s, x + i * .13 + .065, y + v * s + j * .13 - .07, .46 * s + .08 + ((i + j) & 1) * .03, K.mat([0xe0b090, 0xb08868, 0x8a6a4a, 0x6e5c40][((i + 2) * 3 + j * 5) % 4]), false);
    K.takista(-2.7, y - 2, -.9, 2.6, y + 3.5, .85);
    // the board and a bench to look from
    { const x = 3.6, z = 2.2, v = maa(x, z), m = K.tex(256, 128, g => { g.fillStyle = '#2c2a26'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#e8d8a8'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['SUUR TÕLL JA PIRET', 'hea kalasaak', 'palun mitte kalu näppida'].forEach((q, i) => { g.font = `bold ${[24, 20, 16][i]}px Georgia,serif`; g.fillText(q, 128, 28 + i * 36, 244); }); });
      K.box(x - .05, v - .3, z - .05, x + .05, v + .9, z + .05, K.mat(0x3a342c), false); K.mesh(new T.PlaneGeometry(1.2, .6), m, x, v + 1.15, z + .06); K.box(x - .62, v + .83, z, x + .62, v + 1.47, z + .05, K.mat(0x3a342c), false); K.ring(x, z, .25, v - .5, v + 1.4);
      K.tegu({ id: 'silt', x, z: z + .9, y: v, r: 1, label: 'Loe silti', on: () => !G().P.sc, fn: () => { const g = G(), n = (o.rida || 0) % lugu.length; o.rida = n + 1; g.say(g.P, lugu[n], 3); if (n == lugu.length - 1 && !o.luges) { o.luges = 1; g.add(40, 'lugesid Tõllu sildi läbi'); } } }); }
    { const x = -4.6, z = 4, v = maa(x, z); K.box(x - .9, v + .42, z - .22, x + .9, v + .48, z + .22, K.mat(0x8a6a46), false); for (const i of [-.75, .75]) K.box(x + i - .06, v - .3, z - .18, x + i + .06, v + .42, z + .18, K.mat(0x3a342c), false); K.takista(x - .9, v - .3, z - .24, x + .9, v + .45, z + .24); K.iste(x, z, PI, { h: .48, y: v }); }
    let pilt = null;
    const aitab = () => { const g = G(); if (g.P.sc === pilt) g.pysti(); pilt = null; };
    K.tegu({ id: 'pilt', x: 0, z: 3, y: maa(0, 3), r: 2.6, label: 'Tee kujuga pilti', on: () => !G().P.sc, fn: () => { const g = G(), v = maa(.3, 2.2), q = g.koht(K, .3, 2.2, 0, 0), [sx, sz] = K.linna(.3, 2.2);
      const sc = pilt = g.P.sc = { x: q.x, y: f.y + v, z: q.z, face: q.face, pose: (m, t, P) => g.cheer(m, t, P), out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], vaade: (cam) => { const d = cam.aspect < 1 ? 15 : 11.5, [X, Z] = K.linna(.8, d), [lx, lz] = K.linna(0, 0); cam.position.set(X, f.y + v + 1.8, Z); cam.lookAt(lx, f.y + y + 3, lz); } };
      g.fx?.('pick'); g.toast('KLÕPS'); g.hiljem?.(1.2, () => g.say(g.P, kord(K, 'klops', ['kalad jäid ka peale', 'mina olen see väike all', 'Tõll pilgutas', 'saadan emale']), 2.2)); g.hiljem?.(3.6, () => { if (g.P.sc === sc) aitab(); }); if (!o.pilt) { o.pilt = 1; g.add(100, 'tegid Suure Tõlluga pildi'); } } });
    K.tegu({ id: 'aitab', x: 0, z: 3, sc: 1, r: 9, label: 'Aitab pildistamisest', on: () => pilt && G().P.sc === pilt, fn: aitab });
    const turist = K.inimene({ x: -3.4, z: 2.4, y: maa(-3.4, 2.4), a: 2.2, nimi: 'kalamees Toivo', pose: 'seisab', jutt: ['mina sain eile ühe ahvena', 'nii suur haug ei mahu pildile', 'Piret kannab rohkem, vaata järele', 'need kalad ei haise. proovisin'], look: { top: 0x4a5a3a, hair: 0x9a8a7a, age: 58 } });
    K.tegu({ id: 'kala', x: -1.6, z: 1.6, y: maa(-1.6, 1.6), r: 1.2, label: 'Näpi pronkskala', on: () => !G().P.sc, fn: () => { const g = G(); g.fx?.('boing'); g.say(g.P, kord(K, 'napi', ['külm ja libe nagu päris', 'see on läikima näpitud', 'hammustada ei soovita']), 2.2); g.hiljem?.(1.6, () => g.say(turist, 'silt ütleb mitte näppida', 2.2)); if (!o.napi) { o.napi = 1; g.add(30, 'näppisid Tõllu kala'); } } });
  }
  Koht({
    id: 'suur_toll', nimi: 'Suure Tõllu ja Pireti kuju', x: -131654.6, z: 130717.8, a: 3.7, r: 14, kaugus: 350, etak: [], takso: [-131700, 130629, 2.15], tapp: [],
    valis, kauge(K) { const y = 0; for (const x of [-1.45, 1.35]) K.mesh(new T.CylinderGeometry(.5, .6, 4.5, 6), K.mat(PRONKS), x, y + 2.4, 0); K.mesh(new T.BoxGeometry(5, .9, 1.1), K.mat(HELE), 0, y + 5, 0); }
  });
}
