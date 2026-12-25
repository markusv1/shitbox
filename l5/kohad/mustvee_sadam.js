// Mustvee sadam Peipsi ääres: the round glass harbour house with smoked fish downstairs and a lookout on top, a fish stall with a smoke oven, nets, fishing boats at the north quay (one can be boarded) and the light at the end of the pier. Frame: the north quay, +x out to the lake, +z the harbour basin.
{
  const T = THREE, PI = Math.PI, X = 128270, Z = 61160;
  const TX = -76.6, TZ = -8.1, R = 6.4, YL = 7.2, UA = -1.36; // the round house and the way its door looks
  const VA = 0xe8eaea, KL = 0x5a8a9c, TUME = 0x2e363c, PUU = 0x8a6440, HELE = 0xc09460, KIVI = 0x9a968c, PUN = 0xb83a30, KALA = 0xc08a30;
  const vahend = K => {
    const M = c => K.mat(c), G = () => K.G;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const toru = (x, z, y0, y1, r0, r1, c, n = 16) => pane(new T.CylinderGeometry(r1, r0, y1 - y0, n), c, x, (y0 + y1) / 2, z);
    const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
    const veetase = (x, z) => { const w = K.G?.W?.vesi?.(...K.linna(x, z)); return w == null ? maa(x, z) + 1.4 : w - K.g.position.y; };
    const kala = (x, y, z, s, ry = 0, rz = 0) => { pane(new T.SphereGeometry(.09 * s, 7, 5).scale(.5, 3, 1), KALA, x, y, z, 0, ry, rz); pane(new T.ConeGeometry(.09 * s, .14 * s, 4).scale(.4, 1, 1), 0x8a5a1e, x + Math.sin(rz) * .33 * s * Math.cos(ry), y - Math.cos(rz) * .33 * s, z, 0, ry, rz); };
    const toll = (id, x, z, y, label, lines, p, tegi, r = 1.3, fx) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = G(), n = K.o[id] = (K.o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const ost = (id, x, z, y, label, hind, m, utle, p, tegi, suu = 1) => K.tegu({ id, x, z, y, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(m, 'raha enne, kala pärast', 2.4); if (suu) g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!K.o[id]) { K.o[id] = 1; g.add(p, tegi); } } });
    return { M, G, box, pane, toru, maa, veetase, kala, toll, ost };
  };
  const maja = (K, V, h0, lahti) => {
    const { box, pane, toru } = V, x = TX, z = TZ;
    toru(x, z, h0 - 1.6, h0 + .25, R + .15, R + .15, KIVI, 20);
    toru(x, z, h0 + .25, h0 + YL - .25, R, R, KL, 20);
    for (const y of [3.55, YL - .25]) toru(x, z, h0 + y, h0 + y + .35, R + .2, R + .2, VA, 20);
    if (!lahti) toru(x, z, h0 + YL, h0 + 10.2, R, R, KL, 20);
    toru(x, z, h0 + 10.2, h0 + 10.6, R + .45, R + .45, VA, 20); toru(x, z, h0 + 10.6, h0 + 11, R * .5, .4, TUME, 12);
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, px = x + Math.sin(a) * (R + .02), pz = z + Math.cos(a) * (R + .02); box(px - .08, h0 + .25, pz - .08, px + .08, h0 + 10.2, pz + .08, VA); }
    toru(x, z, h0 + 1.9, h0 + 1.98, R + .03, R + .03, VA, 20);
  };
  let SILT;
  const sildid = K => SILT ||= K.tex(512, 192, g => { const rida = (y, t, bg, fg) => { g.fillStyle = bg; g.fillRect(0, y, 512, 96); g.fillStyle = fg; g.font = 'bold 56px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 50, 490); }; rida(0, 'MUSTVEE SADAM', '#1f4a66', '#f4f0e0'); rida(96, 'SUITSUKALA', '#e8d8a8', '#5a2a10'); });
  const silt = (K, i, w, h, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * .5 + (i ? 0 : .5)); const m = K.mesh(q, sildid(K), x, y, z); m.rotation.y = ry; };
  const paat = (V, K, x, z, a, c, nimi) => {
    const { box, pane, veetase } = V, y = veetase(x, z), s = new T.Shape([[-1.3, -3.2], [1.3, -3.2], [1.5, .8], [0, 3.6], [-1.5, .8]].map(p => new T.Vector2(...p)));
    const kere = (sk, d, y0, col) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.scale(sk, sk, 1); g.rotateX(PI / 2); pane(g, col, x, y + y0 + d, z, 0, a); };
    kere(1, .75, -.35, c); kere(1.04, .1, .4, VA); kere(.86, .02, .5, 0x7a6248);
    const cs = Math.cos(a), sn = Math.sin(a), at = (u, v) => [x + u * cs + v * sn, z - u * sn + v * cs], k = (u, v, yy, w, h, d, col) => { const [px, pz] = at(u, v); pane(new T.BoxGeometry(w, h, d), col, px, y + yy, pz, 0, a); };
    k(0, -2.1, 1.25, 1.5, 1.45, 1.4, VA); k(0, -2.1, 2.05, 1.7, .14, 1.6, c); k(0, -1.38, 1.5, 1.2, .45, .05, TUME);
    k(0, -.6, 2, .08, 2.9, .08, TUME); k(0, -.6, 3.3, 1.6, .06, .06, TUME); k(.3, -.6, 3.05, .55, .35, .03, PUN);
    for (let i = 0; i < 3; i++) k(-.75, .1 + i * .55, .66, .5, .3, .45, [0x2a6a9a, 0xd87a2a, 0x2a6a9a][i]);
    return { y, at };
  };

  Koht({
    id: 'mustvee_sadam', nimi: 'Mustvee sadam', x: X, z: Z, a: 0, r: 110, kaugus: 420, etak: [7339626], takso: [128179, 61132, 0.0],
    valis(K) {
      const V = vahend(K), { G, box, pane, toru, maa, veetase, kala, toll, ost } = V, o = K.o, h0 = maa(TX, TZ);
      maja(K, V, h0); K.ring(TX, TZ, R + .15, h0 - 2, h0 + 12);
      const s = Math.sin(UA), c = Math.cos(UA), uks = d => [TX + s * d, TZ + c * d];
      { const [x, z] = uks(R + .08); K.kastR(x, z, UA, .9, .1, h0 + .1, h0 + 2.5, V.M(VA), false); K.kastR(...uks(R + .16), UA, .7, .06, h0 + .1, h0 + 2.35, V.M(TUME), false); silt(K, 0, 4.4, .8, ...[uks(R + .5)[0], h0 + 3, uks(R + .5)[1]], UA);
        K.kastR(...uks(R + .9), UA, 1.1, .8, h0 - .6, h0 + .12, V.M(KIVI), false); K.pind(...[uks(R + .9)].flatMap(([x, z]) => [x - 1.2, z - 1.2, x + 1.2, z + 1.2]), h0 + .12);
        K.uks(...uks(R + .6), UA, { to: 'kala', label: 'Mine sadamamajja', w: 1.5, y: h0 + .12 }); }
      { const x = -38, z = -6, h = maa(x, z);
        box(x - 2, h + .9, z - .1, x + 2, h + .98, z + .8, HELE); box(x - 2, h - .3, z, x + 2, h + .9, z + .7, PUU, true);
        for (const q of [-2, 2]) for (const v of [-1.2, .75]) box(x + q - .07, h - .3, z + v - .07, x + q + .07, h + 2.5, z + v + .07, TUME);
        pane(new T.BoxGeometry(4.6, .1, 2.6), PUN, x, h + 2.6, z - .2, .12); silt(K, 1, 3.4, .55, x, h + 2.25, z + .95);
        for (let i = 0; i < 9; i++) kala(x - 1.6 + i * .4, h + 1.04, z + .35, .9, 0, PI / 2 * (i % 2 ? 1 : -1));
        box(x - 1.9, h + 1.95, z - .5, x + 1.9, h + 2, z - .44, TUME); for (let i = 0; i < 8; i++) kala(x - 1.5 + i * .43, h + 1.55, z - .47, 1.1);
        const m = K.inimene({ x, z: z - .7, y: h, a: 0, nimi: 'Klavdia', pose: 'seisab', look: { top: 0x3a6a8a, hair: 0xc8c0b0, age: 63, female: 1 }, jutt: ['latikas on soe veel', 'eile ujus, täna suitseb', 'sibul käib juurde, küsimata', 'rääbis sai otsa, kurda järvele', 'võta kaks, üks jääb nagunii autosse'] });
        ost('latikas', x - 1, z + 1.6, h, 'Osta suitsulatikas (5 €)', 5, m, 'näpud rasvased, hing rahul', 90, 'sõid suitsulatika');
        ost('ahven', x + 1, z + 1.6, h, 'Osta suitsuahven (3 €)', 3, m, 'luu kurgus. tore', 60, 'sõid suitsuahvena');
        const ax = x + 4.2; box(ax - .6, h - .3, z - .6, ax + .6, h + 1.5, z + .4, 0x6a4a34, true); box(ax - .7, h + 1.5, z - .7, ax + .7, h + 1.62, z + .5, TUME); toru(ax, z - .1, h + 1.6, h + 2.4, .14, .14, TUME, 8); box(ax - .35, h + .3, z + .4, ax + .35, h + 1.1, z + .45, TUME);
        for (let i = 0; i < 6; i++) toru(ax + 1.1 + (i % 3) * .2, z - .4 + (i / 3 | 0) * .25, h, h + .18, .09, .09, HELE, 6);
        const suits = [...Array(5)].map(() => K.lahti(K.mesh(new T.SphereGeometry(.22, 6, 5), new T.MeshBasicMaterial({ color: 0xc8c8c4, transparent: true, opacity: .4, depthWrite: false }), ax, h + 2.5, z - .1)));
        K.tick((dt, t) => suits.forEach((q, i) => { const u = (t * .22 + i / 5) % 1; q.position.set(ax + u * u * 1.2, h + 2.45 + u * 2.4, z - .1); q.scale.setScalar(.5 + u * 1.4); }));
        toll('ahi', ax, z + 1.3, h, 'Nuusuta suitsuahju', ['lepp ja latikas', 'riided haisevad nädala', 'see on parem kui parfüüm'], 30, 'nuusutasid suitsuahju');
      }
      { const h = maa(-8, -3);
        for (const x of [-12, -8, -4]) box(x - .05, h - .6, -3.05, x + .05, h + 2, -2.95, PUU, true);
        for (let i = 0; i <= 26; i++) box(-12 + i * .308, h + .5 + (i % 4) * .06, -3.01, -11.985 + i * .308, h + 1.9, -2.99, 0x5a7a6a); for (let j = 0; j < 4; j++) box(-12, h + .7 + j * .36, -3.01, -4, h + .715 + j * .36, -2.99, 0x5a7a6a);
        for (let i = 0; i < 6; i++) pane(new T.SphereGeometry(.11, 7, 5), 0xd86a2a, -11.4 + i * 1.45, h + 1.95, -3);
        toll('vork', -8, -1.8, h, 'Katsu võrku', ['nööp jäi kinni', 'haiseb nagu peab', 'üks soomus näpu küljes'], 20, 'katsusid kalavõrku');
        for (const [x, z, n] of [[2, -3.4, 3], [3.2, -3.2, 2], [15, -1, 2]]) { const q = maa(x, z); for (let i = 0; i < n; i++) box(x - .45, q + i * .32, z - .3, x + .45, q + i * .32 + .3, z + .3, i % 2 ? 0xd87a2a : 0x2a6a9a); K.takista(x - .45, q - .3, z - .3, x + .45, q + n * .32, z + .3); }
        const p = maa(-22, 3); box(-23.2, p + .4, 2.6, -20.8, p + .48, 3.1, PUU); box(-23.2, p + .6, 2.55, -20.8, p + 1, 2.62, PUU); for (const x of [-23, -21.1]) box(x, p - .3, 2.65, x + .1, p + .4, 3.05, TUME); K.takista(-23.2, p, 2.55, -20.8, p + .45, 3.1); K.iste(-22, 2.85, 0, { h: .48, y: p });
      }
      const kallas = (x, a = 9) => { const W = G()?.W; for (let z = 0; W?.mask && z < 30; z += .25) if (W.mask(...K.linna(x, z)) == 2) return z; return a; };
      for (let x = -48; x <= 80; x += 8) { if (Math.abs(x + 20) < 3) continue; const z = kallas(x, 11) - .6, q = maa(x, z); toru(x, z, q - .3, q + .45, .16, .13, TUME, 8); toru(x, z, q + .45, q + .53, .2, .2, TUME, 8); K.ring(x, z, .18, q - 1, q + .5); }
      const E = Math.min(kallas(-21), kallas(-20), kallas(-19)), zp = Math.max(kallas(-23), kallas(-20), kallas(-17)) + 2.6;
      const P1 = paat(V, K, -20, zp, PI / 2 + .04, 0x2a5a8a), y1 = P1.y + .52;
      paat(V, K, 1, Math.max(kallas(-2, 13), kallas(4, 13)) + 2.8, PI / 2 + .1, 0x9a3a2a); paat(V, K, 24, Math.max(kallas(21, 15), kallas(27, 15)) + 2.8, -PI / 2 + .06, 0x3a6a4a);
      { const zk = E - 2.6, hk = maa(-20, zk), z1 = zp - 1, yz = z => hk + .04 + (y1 - hk - .04) * Math.max(0, Math.min(1, (z - zk) / (E - .2 - zk)));
        for (let i = 0; zk + i * .36 < z1; i++) { const z = zk + i * .36 + .18, y = yz(z); box(-20.7, y - .08, z - .19, -19.3, y, z + .17, i % 2 ? HELE : PUU); }
        for (const x of [-20.6, -19.5]) for (const z of [E + .4, z1 - .5]) box(x, y1 - 2.4, z, x + .12, y1 - .08, z + .12, TUME);
        K.pind(-20.7, zk - .4, -19.3, z1 + .3, (x, z) => yz(z));
        K.pind(-22.6, zp - 1, -18.2, zp + 1.1, y1);
        const kalur = K.inimene({ x: -18.6, z: zp + .1, y: y1, a: -PI / 2, nimi: 'kalur Feodor', pose: 'seisab', look: { top: 0xd8a82a, hair: 0x8a8a8a, age: 59 }, jutt: ['järv annab, järv võtab, kütus maksab', 'see paat on vanem kui sina', 'tindihooajal lõhnab terve linn kurgi järele', 'teisel pool on teine riik, ära aeruta'] });
        K.tegu({ id: 'ong', x: -21.4, z: zp, y: y1, r: 1.4, label: 'Viska õng vette', fn: () => { const g = G(), n = o.ong = (o.ong || 0) + 1; g.say(g.P, 'näkka nüüd', 1.6); g.hiljem?.(2.5, () => { g.say(g.P, ['AHVEN!', 'vana saabas', 'kiisk. väike ja kuri', 'tühi. kala teab mind', 'latikas! läks tagasi'][(n - 1) % 5], 2.4); if (n == 1) g.add(100, 'püüdsid Peipsist kala'); }); } });
        K.tegu({ id: 'kalur', x: -19.4, z: zp, y: y1, r: 1, label: 'Küsi kalapitsi', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(kalur, 'külma vastu. suvel ka', 2.4); if (!o.pits) { o.pits = 1; g.add(50, 'jõid kaluriga pitsi'); } } });
      }
      { const h = maa(-52, 0); for (const q of [-1.9, 1.9]) box(-52 + q - .06, h - .3, -.06, -52 + q + .06, h + 2.6, .06, TUME, true); silt(K, 0, 4.2, .8, -52, h + 2.2, .08); silt(K, 0, 4.2, .8, -52, h + 2.2, -.08, PI); toll('silt', -52, 1.3, h, 'Loe silti', ['Peipsi: neljas järv Euroopas', 'ujumine sadamas keelatud', 'paadi parkimine tasuta, kui paati pole'], 20, 'lugesid sadama silti'); }
      { const x = 122, z = 13, h = maa(x, z); toru(x, z, h - 1.5, h + .5, .9, .8, KIVI); toru(x, z, h + .5, h + 3.6, .45, .35, VA); toru(x, z, h + 1.6, h + 2.4, .43, .4, PUN); toru(x, z, h + 3.6, h + 3.75, .7, .7, TUME); toru(x, z, h + 4.35, h + 4.7, .5, .05, PUN);
        const tuli = new T.MeshBasicMaterial({ color: 0x5aff8a }); const l = K.lahti(K.mesh(new T.CylinderGeometry(.26, .26, .6, 8), tuli, x, h + 4.05, z)); K.tick((dt, t) => tuli.color.setHex(t % 3 < 1.5 ? 0x5aff8a : 0x2a6a40)); K.ring(x, z, .85, h - 1, h + 4);
        toll('muul', x - 2, z, h, 'Vaata järvele', ['teist kallast ei paistagi', 'see on meri, mis ei taha tunnistada', 'laine tuleb jalgadele', 'keegi aerutab kuskile. julge'], 60, 'käisid muuli tipus', 2); }
    },
    kauge(K) { const V = vahend(K); V.toru(TX, TZ, 0, YL, R, R, KL, 10); V.toru(TX, TZ, YL, 10.2, R, R, KL, 10); V.toru(TX, TZ, 10.2, 10.8, R + .4, R + .4, VA, 10); },
    sees: {
      kala: { tee(K) {
        const V = vahend(K), { G, box, pane, toru, maa, kala, toll, ost } = V, o = K.o, h0 = maa(TX, TZ) + .25, r = R - .25, s = Math.sin(UA), c = Math.cos(UA), at = (u, v) => [TX + u * c + v * s, TZ - u * s + v * c];
        K.pind(TX - r, TZ - r, TX + r, TZ + r, h0);
        toru(TX, TZ, h0 - .2, h0, r + .1, r + .1, 0x9a8a74, 20); toru(TX, TZ, h0 + 3.2, h0 + 3.4, r + .1, r + .1, VA, 20);
        for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * PI * 2 + UA, w = r * Math.sin(PI / 20) + .03, px = TX + Math.sin(a) * r, pz = TZ + Math.cos(a) * r, k = (y0, y1, col, s) => K.kastR(px, pz, a, w, .1, h0 + y0, h0 + y1, V.M(col), s); k(0, .9, 0xd8d2c4, true); k(.9, 2.6, i % 20 == 19 || i == 0 ? TUME : 0xbfdcea); k(2.6, 3.2, 0xd8d2c4); K.kastR(TX + Math.sin(a + PI / 20) * r, TZ + Math.cos(a + PI / 20) * r, a + PI / 20, .06, .14, h0, h0 + 3.2, V.M(VA), false); K.takista(px - .2, h0 + .9, pz - .2, px + .2, h0 + 2, pz + .2); }
        K.uks(...at(0, r - .55), UA + PI, { to: null, label: 'Mine välja', w: 1.4, y: h0 });
        K.uks(...at(-r + .9, 0), UA + PI / 2, { to: 'torn', label: 'Mine üles', w: 1.2, y: h0 });
        { const [x, z] = at(-r + .35, 0); K.kastR(x, z, UA + PI / 2, .65, .06, h0, h0 + 2.3, V.M(PUU), false); }
        const kast = (u, v, w, d, y0, y1, col, s = true) => K.kastR(...at(u, v), UA, w, d, h0 + y0, h0 + y1, V.M(col), s);
        kast(0, -3.4, 2, .4, 0, 1, PUU); kast(0, -3.4, 2.1, .5, 1, 1.07, HELE, false);
        for (let i = 0; i < 7; i++) { const [x, z] = at(-1.5 + i * .5, -3.3); kala(x, h0 + 1.13, z, .8, UA, PI / 2); }
        { const [x, z] = at(1.7, -3.5); toru(x, z, h0 + 1.07, h0 + 1.55, .18, .18, 0xc8ced2, 10); }
        const [mx, mz] = at(0, -4.4); const m = K.inimene({ x: mx, z: mz, y: h0, a: UA, nimi: 'Sveta', pose: 'seisab', look: { top: 0xa83a4a, hair: 0x3a2a1a, age: 34, female: 1 }, jutt: ['uhhaa on täna paks', 'sibulapirukas on siit kandist parim', 'tee tuleb samovarist, mitte kotist', 'üleval näeb järve, all näeb arvet'] });
        ost('uhhaa', ...at(-1.2, -2.3), h0, 'Söö uhhaad (4 €)', 4, m, 'kuum! kala vaatas vastu', 70, 'sõid Mustvees uhhaad');
        ost('pirukas', ...at(0, -2.3), h0, 'Söö sibulapirukat (2 €)', 2, m, 'silm jookseb, maitse jääb', 40, 'sõid sibulapirukat');
        ost('tee', ...at(1.3, -2.3), h0, 'Joo samovariteed (1 €)', 1, m, 'kuum nagu saun', 30, 'jõid samovariteed');
        for (const [u, v] of [[2.8, -.2], [-1.6, .6], [2, 2.6]]) { const [x, z] = at(u, v); toru(x, z, h0 + .72, h0 + .78, .6, .6, HELE, 12); toru(x, z, h0, h0 + .72, .12, .08, TUME, 8); K.ring(x, z, .6, h0, h0 + .8); toru(x, z, h0 + .78, h0 + .92, .06, .07, VA, 8); for (const q of [-.95, .95]) { const [px, pz] = at(u + q, v); toru(px, pz, h0, h0 + .46, .2, .22, PUU, 9); K.iste(px, pz, UA - Math.sign(q) * PI / 2, { h: .46, y: h0 }); } }
        { const [x, z] = at(3.4, -3.3); kast(3.4, -3.3, .5, .3, 0, .8, TUME); kast(3.4, -3.3, .48, .28, .8, 1.35, 0x6ab4c8, false); kala(x, h0 + 1.1, z, .45, UA, PI / 2); toll('akva', ...at(3.2, -2.4), h0, 'Koputa akvaariumi', ['ta ei vaata. solvunud', 'see kala on siin boss', 'ära näita talle suitsuahju'], 20, 'tülitasid akvaariumikala', 1.1); }
        K.valgus(TX, h0 + 2.8, TZ, 0xfff0d0, 9, 12);
      } },
      torn: { valis: true, auk: false, tee(K) {
        const V = vahend(K), { G, box, pane, toru, maa, toll } = V, o = K.o, h0 = maa(TX, TZ), y = h0 + YL + .14, r = R - .2;
        maja(K, V, h0, 1);
        K.pind(TX - r, TZ - r, TX + r, TZ + r, y); toru(TX, TZ, y - .1, y, r + .1, r + .1, PUU, 20);
        for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * PI * 2, w = r * Math.sin(PI / 20) + .03, px = TX + Math.sin(a) * r, pz = TZ + Math.cos(a) * r; K.kastR(px, pz, a, w, .04, y + 1, y + 1.08, V.M(TUME), false); K.kastR(px, pz, a, w, .2, y, y + 2, null); K.kastR(TX + Math.sin(a + PI / 20) * r, TZ + Math.cos(a + PI / 20) * r, a + PI / 20, .03, .03, y, y + 1, V.M(TUME), false); }
        toru(TX, TZ, y, y + 3, 1, 1, VA, 14); K.ring(TX, TZ, 1.05, y - 1, y + 3);
        const uks = [TX - Math.cos(UA) * 1.08, TZ + Math.sin(UA) * 1.08];
        K.kastR(TX - Math.cos(UA), TZ + Math.sin(UA), UA - PI / 2, .5, .06, y, y + 2.2, V.M(PUU), false);
        K.uks(TX - Math.cos(UA) * 1.6, TZ + Math.sin(UA) * 1.6, UA - PI / 2, { to: 'kala', label: 'Mine alla', w: 1.1, y });
        toll('kiiker', TX + r - 1, TZ, y, 'Vaata kiikriga järvele', ['vesi, vesi, veel vett', 'kalur magab paadis', 'teine kallas. vist. või pilv', 'näen oma Opelit. ikka katki'], 60, 'vaatasid tornist Peipsit', 1.5);
        toll('sadamat', TX, TZ + r - 1, y, 'Vaata sadamat', ['kolm paati, neljas on põhjas', 'suits tuleb. kala on valmis', 'muuli otsas vilgub roheline'], 30, 'vaatasid sadamat ülevalt', 1.5);
        toll('hyy', TX, TZ - r + 1, y, 'Hüüa linnale', ['TERE MUSTVEE', 'KES KALA TAHAB', 'ma olen kõrgel!'], 30, 'hüüdsid sadamatornist', 1.5, g => g.cheer?.(g.P));
        const vaht = K.inimene({ x: TX + 1.6, z: TZ - 3, y, a: .6, nimi: 'sadamakapten Arvo', pose: 'seisab', look: { top: 0x1f2a44, hair: 0xe0e0e0, age: 70 }, jutt: ['laevu ei ole, aga ma valvan', 'ümar maja, nurka ei saa keegi saata', 'tuul on idast, see on nende süü kala pool', 'jää peale minnakse jaanuaris, lollid detsembris'] });
      } }
    }, tapp: []
  });
}
