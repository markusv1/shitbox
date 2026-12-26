// Seidla tuuleveski: the old Dutch-type manor windmill, a round tapering stone body, a turning wooden cap with four lattice sails and a tail pole; inside millstones, the grain floor and the big wheel under the cap. Frame: the middle of the tower, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KI = 0xb9b2a0, KI2 = 0x8f897a, PU = 0x8a6440, TU = 0x4a3222, VA = 0xe8e2d0, KA = 0x4c4438, JA = 0xd8ccb0;
  const S = .95, HK = 5.2, HY = 10.6, HR = 8.2; // the way the sails look, how far out the hub is, its height, arm length
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    return { G, maa, box, cyl, say, punkt, jutt, heli };
  };
  // many boxes of one colour as one geometry: a thing that turns stays one draw call
  const liida = (K, col, l) => { const p = [], n = [], u = []; for (const [w, h, d, x, y, z, rz = 0] of l) { const g = new T.BoxGeometry(w, h, d).rotateZ(rz).translate(x, y, z).toNonIndexed(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); g.dispose(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); return new T.Mesh(g, K.mat(col)); };

  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli } = abi(K), o = K.o;
    // the body in rings of stone, the cap, the door and the windows
    cyl(KI2, 0, -2.5, 0, 5.3, 5.15, 3, 12);
    cyl(KI, 0, .5, 0, 5.1, 3.75, 9.1, 12);
    for (const y of [2.6, 5.2, 7.4]) { const r = 5.1 - (y - .5) / 9.1 * 1.35; cyl(KI2, 0, y, 0, r + .05, r + .02, .14, 12); }
    cyl(TU, 0, 9.55, 0, 4.15, 4.15, .35, 12); cyl(KA, 0, 9.9, 0, 4, 3.5, 1.7, 8); cyl(0x3c362c, 0, 11.6, 0, 3.5, .15, 2.3, 8); cyl(TU, 0, 13.8, 0, .12, .12, .6, 6);
    K.ring(0, 0, 5.12, -2, 9.5);
    box(VA, -.95, 0, 4.6, .95, 2.6, 5.12); box(TU, -.72, 0, 5.12, .72, 2.35, 5.16); box(PU, -.66, 0, 5.16, -.02, 2.3, 5.19); box(PU, .02, 0, 5.16, .66, 2.3, 5.19); box(KA, .12, 1.05, 5.19, .22, 1.2, 5.22);
    box(KI2, -1.2, -.6, 5.1, 1.2, .02, 6.1); K.pind(-1.2, 5, 1.2, 6.1, .02);
    for (const [a, y] of [[H2 + .2, 3.4], [-H2 - .2, 3.4], [PI, 3.4], [.55, 6.2], [-H2 + .6, 6.2], [2.4, 6.2]]) { const r = 5.1 - (y - .5) / 9.1 * 1.35 - .08, x = Math.sin(a) * r, z = Math.cos(a) * r; const w = (c, wd, hh, d, out) => { const m = K.mesh(new T.BoxGeometry(wd, hh, d), K.mat(c), x + Math.sin(a) * out, y + .5, z + Math.cos(a) * out); m.rotation.y = a; }; w(VA, .9, 1.15, .14, .05); w(0x243038, .66, .9, .1, .12); w(VA, .07, .9, .06, .17); w(VA, .66, .07, .06, .17); }
    // the tail pole that turns the cap, down to the ground behind the sails
    { const bx = -Math.sin(S), bz = -Math.cos(S), l = 9.2, x = bx * 8.6, z = bz * 8.6, y0 = maa(x, z) + .1, dx = x - bx * 3.2, dz = z - bz * 3.2, len = Math.hypot(dx, dz, 9.7 - y0);
      for (const q of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.16, .16, len), K.mat(PU), (x + bx * 3.2) / 2 + bz * q * .25, (y0 + 9.7) / 2, (z + bz * 3.2) / 2 - bx * q * .25); m.lookAt(x + bz * q * .25, y0, z - bx * q * .25); }
      cyl(TU, x, y0 - .4, z, .14, .14, 1.4, 6); K.ring(x, z, .35, y0 - 1, y0 + 1.6); }
    // the hub and the four sails
    const hx = Math.sin(S) * HK, hz = Math.cos(S) * HK;
    { const m = K.mesh(new T.CylinderGeometry(.34, .34, 2.4, 8), K.mat(TU), Math.sin(S) * (HK - 1.1), HY, Math.cos(S) * (HK - 1.1)); m.rotation.set(H2, S, 0, 'YXZ'); }
    const pool = new T.Group(), ratas = new T.Group(); pool.position.set(hx, HY, hz); pool.rotation.y = S; pool.add(ratas); K.g.add(pool); K.lahti(pool);
    { const puit = [], riie = []; for (let k = 0; k < 4; k++) { const a = k * H2 + PI / 4, c = Math.cos(a), s = Math.sin(a), at = (u, v, w, h) => [w, h, .08, u * c - v * s, u * s + v * c, .1, a];
          puit.push([HR, .2, .16, c * HR / 2, s * HR / 2, .1, a]); for (let u = 1.8; u <= HR; u += .78) puit.push(at(u, .72, .08, 1.45)); puit.push(at((HR + 1.8) / 2, 1.42, HR - 1.8, .08), at((HR + 1.8) / 2, .72, HR - 1.8, .06)); riie.push([HR - 3.6, .66, .03, c * (HR - .2 + 1.8 + 1.6) / 2 - s * .42, s * (HR + 3.2) / 2 + c * .42, .13, a]); }
      puit.push([.8, .8, .4, 0, 0, .12]); ratas.add(liida(K, PU, puit), liida(K, JA, riie)); }
    // turning, and riding round on a sail
    let nurk = o.nurk || 0, kiirus = o.tiivad ? .45 : 0, soit = null;
    K.tick(dt => {
      const t = K.o.tiivad ? .45 : 0; kiirus += Math.max(-dt * .25, Math.min(dt * .25, t - kiirus)); if (soit) kiirus = .75; nurk += kiirus * dt; ratas.rotation.z = -nurk;
      if (!soit) return; const g = G(), sc = g.P.sc; if (sc !== soit.sc) { soit = null; return; }
      soit.u += .75 * dt; const u = Math.min(soit.u, PI * 2), r = HR - 1.3, vx = -Math.sin(u) * r, q = g.koht?.(K, hx + Math.cos(S) * vx + Math.sin(S) * .9, hz - Math.sin(S) * vx + Math.cos(S) * .9, S, HY - Math.cos(u) * r - 1.6);
      if (q) { sc.x = q.x; sc.y = q.y; sc.z = q.z; }
      if (soit.u > PI && !soit.ohh) { soit.ohh = 1; say(K.pick(['ma näen Paidet', 'EMA ma lendan', 'jalad ripuvad, süda ka'])); }
      if (soit.u >= PI * 2) { const s = soit; soit = null; g.P.sc = null; g.P.p.set(...s.sc.out.slice(0, 3)); say('üks ring tehtud, pea käib veel'); punkt('soit', 150, 'sõitsid veski tiival ringi'); }
    });
    const ax = hx + Math.sin(S) * 1.1, az = hz + Math.cos(S) * 1.1;
    K.tegu({ id: 'haara', x: ax, z: az, y: maa(ax, az), r: 1.6, label: 'Haara tiivast', fn: () => { const g = G(), q = g.koht?.(K, ax, az, S + PI, maa(ax, az)); if (!q || g.P.sc) return; if (!K.o.tiivad) return say('tiivad seisavad. pane enne käima'); heli('kolks'); const sc = g.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .7, .1, 7], out: [q.x, q.y, q.z, q.face], pose: m => { m.armL?.rotation.set(-3, 0, .1); m.armR?.rotation.set(-3, 0, -.1); } }; soit = { sc, u: 0 }; say('hoia kinni'); } });
    const px = 3.2, pz = 7;
    box(TU, px - .08, maa(px, pz) - .3, pz - .08, px + .08, maa(px, pz) + 1.1, pz + .08); box(0xa8382c, px - .3, maa(px, pz) + 1.1, pz - .1, px + .3, maa(px, pz) + 1.4, pz + .1); K.ring(px, pz, .2, maa(px, pz) - 1, maa(px, pz) + 1.4);
    K.tegu({ id: 'pidur', x: px, z: pz + .6, y: maa(px, pz + .6), r: 1.3, label: () => K.o.tiivad ? 'Pane tiivad seisma' : 'Vabasta pidur', fn: () => { K.o.tiivad = K.o.tiivad ? 0 : 1; heli('kolks'); say(K.o.tiivad ? 'kriiiks, läks käima' : 'pidur peale, puhkab'); if (K.o.tiivad) punkt('tiivad', 60, 'panid veski käima'); } });
    { const m = K.silt('SEIDLA TUULIK', 2, .42, { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(0, 2.95, 5.14); }
    for (let i = 0; i < 3; i++) { const x = -3.6 - i * .2, z = 5.4 + i * .9, y = maa(x, z); cyl(KI2, x, y - .2, z, .75 - i * .1, .72 - i * .1, .45, 12); cyl(TU, x, y + .25, z, .13, .13, .02, 6); }
    K.ring(-3.8, 6.3, 1, -1, .6);
    jutt('kivi', -2.6, 6.6, 'Vaata vana veskikivi', ['raske nagu esmaspäev', 'see jahvatas sada aastat', 'auto rehviks ei sobi'], { y: maa(-2.6, 6.6) });
    K.inimene({ x: 2, z: 7.8, y: maa(2, 7.8), a: -.3, nimi: 'veskivaht Juhan', jutt: ['tuul on, aga vilja pole', 'uks on lahti, ära uksega löö', 'tiiva külge ei riputa midagi. eriti ennast', 'hollandi tüüpi, mina olen kohalik'], look: { top: 0x6a5a3a, hair: 0xc8c8c8, age: 66 } });
    K.uks(0, 5.2, 0, { to: 'all', label: 'Astu veskisse', w: 1.4 });
  }
  const kauge = K => { const c = (col, y, r0, r1, h, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(col), 0, y + h / 2, 0); c(KI, 0, 5.1, 3.75, 9.6); c(KA, 9.6, 4, 3.5, 2); c(0x3c362c, 11.6, 3.5, .1, 2.3); for (const q of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.5, HR * 2, .15), K.mat(PU), Math.sin(S) * HK, HY, Math.cos(S) * HK); m.rotation.set(0, S, q * PI / 4, 'YXZ'); } };
  // ---------- inside: three round floors, one over another
  const tuba = (K, R, h, porand) => {
    const { box, cyl } = abi(K), v = i => [Math.sin(i * PI / 4 + PI / 8) * R, Math.cos(i * PI / 4 + PI / 8) * R];
    for (let i = 0; i < 8; i++) { const [x0, z0] = v(i), [x1, z1] = v(i + 1); K.sein(x0, z0, x1, z1, { h, t: .3, m: K.mat(i % 2 ? 0xbdb4a0 : 0xc8c0ac) }); const mx = (x0 + x1) / 2 * .955, mz = (z0 + z1) / 2 * .955, a = Math.atan2(mx, mz); for (let j = 0; j < 4; j++) { const q = K.mesh(new T.BoxGeometry(.5 + (i * j) % 3 * .1, .22, .05), K.mat(j % 2 ? KI2 : 0xa8a08c), mx + Math.cos(a) * ((i + j * 2) % 3 - 1) * .7, .35 + j * h / 4.3, mz - Math.sin(a) * ((i + j * 2) % 3 - 1) * .7); q.rotation.y = a; } }
    cyl(porand, 0, -.12, 0, R + .1, R + .1, .12, 8).rotation.y = PI / 8; cyl(TU, 0, h, 0, R + .1, R + .1, .1, 8).rotation.y = PI / 8;
    for (let x = -R + .8; x < R; x += 1.5) { const w = Math.sqrt(R * R - x * x) * .9; box(PU, x - .1, h - .22, -w, x + .1, h, w); }
    K.pind(-R, -R, R, R, 0); K.valgus(0, h - .5, 0, 0xffd8a0, 9, 10);
  };
  const aknake = (K, R, a, y) => { const d = R * Math.cos(PI / 8) - .17, w = (c, wd, hh, out) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(c), Math.sin(a) * (d - out), y, Math.cos(a) * (d - out)); m.rotation.y = a; }; w(VA, .8, .9, 0); w(0xa8c8e0, .64, .74, .03); w(VA, .06, .74, .05); };
  const redel = (K, x, z, a, h) => { const c = Math.cos(a), s = Math.sin(a); for (const q of [-.3, .3]) { const m = K.mesh(new T.BoxGeometry(.08, h, .08), K.mat(PU), x + c * q, h / 2, z - s * q); m.rotation.y = a; } for (let y = .3; y < h; y += .3) { const m = K.mesh(new T.BoxGeometry(.6, .05, .06), K.mat(PU), x, y, z); m.rotation.y = a; } };
  const kott = (K, x, z) => { const { cyl } = abi(K); cyl(0xc8b48a, x, 0, z, .34, .28, .6, 8); cyl(0xa89468, x, .6, z, .28, .08, .2, 8); K.ring(x, z, .34, 0, .8); };

  function all(K) {
    const { G, box, cyl, say, punkt, jutt, heli } = abi(K), R = 4.6;
    tuba(K, R, 3.4, 0x8a7458);
    box(TU, -.6, 0, 4.0, .6, 2.2, 4.06); box(PU, -.52, 0, 3.98, .52, 2.12, 4.02); K.uks(0, 4.05, PI, { to: null, label: 'Mine õue', w: 1.2 });
    for (const a of [H2, -H2]) aknake(K, R, a, 1.7);
    // the flour bin and the spout
    box(PU, -3.4, 0, -1.6, -2.2, 1, -.2, true); box(0xf4f0e4, -3.3, 1, -1.5, -2.3, 1.04, -.3); box(TU, -2.9, 1.6, -1.1, -2.7, 3.4, -.9); box(TU, -2.95, 1.45, -1.15, -2.65, 1.6, -.7);
    K.tegu({ id: 'jahu', x: -1.5, z: -.9, r: 1.3, label: 'Pista käsi jahusse', fn: () => { heli('sammud'); say(K.pick(['pehme nagu pilv', 'nüüd oled valge mees', 'aevastus tuleb. AATSIH'])); punkt('jahu', 20, 'said jahuseks'); } });
    for (const [x, z] of [[2.9, -1.4], [3.2, -.4], [2.5, -2.3]]) kott(K, x, z);
    K.tegu({ id: 'kott', x: 1.9, z: -1.2, r: 1.2, label: 'Tõsta jahukotti', fn: () => { const g = G(); heli('kolks'); say(K.pick(['AI selg', 'viiskümmend kilo kahetsust', 'panen tagasi, ta tahab siia jääda'])); g.varu?.elu?.viga?.(2, 'jahukott'); punkt('kott', 30, 'tõstsid jahukotti'); } });
    // table with bread
    box(PU, -1, .74, -3.3, 1, .82, -2.3); for (const x of [-.9, .8]) box(TU, x, 0, -3.2, x + .1, .74, -2.4); K.takista(-1, 0, -3.3, 1, .82, -2.3);
    cyl(0x8a5424, -.3, .82, -2.8, .3, .2, .18, 10); cyl(VA, .5, .82, -2.7, .12, .1, .16, 8);
    const mees = K.inimene({ x: 1.9, z: -3, a: -.5, nimi: 'mölder Kustas', jutt: ['kes ees, see jahvatab', 'redel viib üles, kivid on seal all ja peal', 'karask on värske. eilne värske', 'tuulega ei vaidle'], look: { top: 0xd8d0bc, hair: 0x8a6a3a, age: 52 } });
    K.tegu({ id: 'karask', x: -.3, z: -1.7, r: 1.2, label: 'Söö karaskit (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return say('raha enne, siis odrakakk', mees); g.fx?.('gulp'); say(K.pick(['soe ja hea', 'või oleks ka tahtnud', 'see täidab terve päeva'])); punkt('karask', 40, 'sõid veskis karaskit'); } });
    redel(K, -2.4, 3.1, -PI * .75, 3.4); K.uks(-2.25, 2.95, PI * .75, { to: 'yles', label: 'Roni üles' });
  }
  function yles(K) {
    const { G, box, cyl, say, punkt, jutt, heli } = abi(K), R = 4.1;
    tuba(K, R, 3.2, 0x7a6248);
    for (const a of [H2, -H2, PI]) aknake(K, R, a, 1.7);
    // the millstones in their wooden case, the hopper over them
    cyl(PU, 0, 0, -.8, 1.15, 1.15, .7, 12); K.ring(0, -.8, 1.18, 0, 1.1); cyl(KI2, 0, .7, -.8, .9, .9, .18, 14);
    const kivi = new T.Group(); kivi.position.set(0, .97, -.8); K.g.add(kivi); K.lahti(kivi); kivi.add(new T.Mesh(new T.CylinderGeometry(.82, .85, .2, 14), K.mat(0xb0aa9a))); for (const a of [0, H2]) { const m = new T.Mesh(new T.BoxGeometry(1.5, .04, .12), K.mat(TU)); m.position.y = .12; m.rotation.y = a; kivi.add(m); }
    { const m = K.mesh(new T.CylinderGeometry(.6, .15, .7, 4), K.mat(PU), 0, 1.9, -.8); m.rotation.y = PI / 4; } cyl(TU, 0, 2.2, -.8, .09, .09, 1, 8);
    for (const x of [-.55, .55]) box(TU, x - .05, 0, -1.9, x + .05, 2.25, -1.8);
    let kiire = 0; K.tick(dt => { kiire = Math.max(0, kiire - dt); kivi.rotation.y += dt * (kiire ? 2.2 : .3); });
    K.tegu({ id: 'vili', x: 0, z: 1, r: 1.3, label: 'Kalla vilja lehtrisse', fn: () => { kiire = 6; heli('romu', .5); say(K.pick(['kivid krõbisevad', 'nüüd tuleb jahu', 'sinu sõrmed hoia eemal'])); punkt('vili', 60, 'jahvatasid vilja'); } });
    for (const [x, z] of [[2.6, -1.2], [2.3, -2.2], [-2.7, -1], [-2.4, -2.1]]) kott(K, x, z);
    jutt('kass', 2, -.4, 'Silita veskikassi', ['nurr', 'ta on jahune ja uhke', 'hiired on puhkusel', 'kass vaatab läbi sinu'], { r: 1.1, tee: () => punkt('kass', 20, 'silitasid veskikassi') });
    { const x = 2.1, z = -.9; box(0x6a6a70, x - .2, 0, z - .14, x + .2, .28, z + .14); box(0x6a6a70, x - .14, .22, z + .06, x + .14, .46, z + .24); for (const q of [-.09, .09]) box(0x6a6a70, x + q - .04, .45, z + .1, x + q + .04, .55, z + .18); box(0xd8d0c0, x - .08, .05, z + .14, x + .08, .2, z + .16); for (const q of [-.07, .07]) box(0xc8c040, x + q - .02, .35, z + .24, x + q + .02, .38, z + .25); box(0x6a6a70, x + .2, 0, z - .1, x + .5, .07, z - .02); }
    redel(K, -2.1, 2.7, -PI * .75, 3.2); K.uks(-1.95, 2.55, PI * .75, { to: 'kork', label: 'Roni üles' });
    redel(K, 2.1, 2.7, PI * .75, 1); K.uks(1.95, 2.55, -PI * .75, { to: 'all', label: 'Roni alla' });
  }
  function kork(K) {
    const { G, box, cyl, say, punkt, jutt, heli } = abi(K), R = 3.6;
    tuba(K, R, 2.9, 0x6a5440);
    for (const a of [H2, -H2, PI]) aknake(K, R, a, 1.5);
    // the shaft through the room and the great wheel with its wooden teeth
    const voll = new T.Group(); voll.position.set(0, 1.9, -1.5); K.g.add(voll); K.lahti(voll);
    { const m = new T.Mesh(new T.CylinderGeometry(.22, .22, 3.6, 8), K.mat(TU)); m.rotation.x = H2; voll.add(m); const l = [], h = []; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; l.push([.34, .12, .2, Math.cos(a) * .92, Math.sin(a) * .92, 0, a + H2]); h.push([.1, .1, .34, Math.cos(a) * .95, Math.sin(a) * .95, .1]); } l.push([1.8, .14, .14, 0, 0, 0], [.14, 1.8, .14, 0, 0, 0]); voll.add(liida(K, PU, l), liida(K, JA, h)); }
    for (const x of [-1.3, 1.3]) box(TU, x - .1, 0, -3, x + .1, 2, -2.8); K.takista(-1.3, 0, -3.1, 1.3, 2.9, -1);
    let poore = 0; K.tick(dt => { poore = Math.max(0, poore - dt); voll.rotation.z += dt * (poore ? .9 : .05); });
    K.tegu({ id: 'ratas', x: 0, z: .1, r: 1.4, label: 'Keera hammasratast', fn: () => { poore = 5; heli('kolks'); say(K.pick(['naks naks naks', 'insener oleks uhke', 'midagi pöördus. vist õigesti'])); punkt('ratas', 40, 'keerasid suurt ratast'); } });
    jutt('luuk', 2.3, -.3, 'Vaata luugist välja', ['all on põllud ja põllud', 'kõrge. ära sülita', 'Järvamaa on lame, see on hea']);
    box(TU, -3, 0, -.5, -2.2, .4, .5, true); box(PU, -2.95, .4, -.45, -2.25, .46, .45); K.iste(-2.45, 0, H2, { h: .46 });
    jutt('tuvi', -1.9, 1.6, 'Räägi tuviga', ['ruu ruu', 'ta elab siin üürita', 'tuvi ei usu sind'], { r: 1.1 });
    { box(0x8a909a, -2.3, 2.1, 2, -1.95, 2.3, 2.2); box(0x8a909a, -2.05, 2.28, 2.05, -1.9, 2.45, 2.18); box(TU, -2.6, 2.04, 1.85, -1.6, 2.1, 2.35); }
    redel(K, 1.8, 2.4, PI * .75, 1); K.uks(1.65, 2.25, -PI * .75, { to: 'yles', label: 'Roni alla' });
  }
  Koht({
    id: 'seidla_tuulik', nimi: 'Seidla tuuleveski', x: 54878.5, z: 35972.2, a: 2.27, r: 24, kaugus: 450, etak: [5744974], takso: [54891, 35969.6, -1.37],
    valis, kauge, sees: { all: { h: 3.4, tee: all }, yles: { h: 3.2, tee: yles }, kork: { h: 2.9, tee: kork } }, tapp: []
  });
}
