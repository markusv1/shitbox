// Eesti tuletõrjemuuseum in Järva-Jaani: the long pale depot house at Lai 1 with red engine doors and a hose tower, old red fire engines in front; inside a hall of red engines with a siren to press, and the room of helmets, pumps and causes of fire. Frame: the middle of the house, +z out of the doors.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  let PILT;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 8, 6).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    const silt = (i, w, h, x, y, z, a = 0) => {
      PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    // triangles as one geometry
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const SILT = [['EESTI TULETÕRJEMUUSEUM', '#a82a20', '#fff4e0'], ['PRITSIMAJA', '#f0ead0', '#7a1a14'], ['SIREEN. ÄRA VAJUTA', '#f0d030', '#2a1a10'], ['TULEKAHJU 27 PÕHJUST', '#f0ead0', '#7a1a14'], ['1. suits voodis', '#f0ead0', '#2a1a10'], ['2. grill toas', '#f0ead0', '#2a1a10'], ['27. onu Heino', '#f0ead0', '#2a1a10'], ['ÄRA NÄPI. NÄPI IKKA', '#3a2a1c', '#f0dca0']];
  const PU = 0xb8261c, TP = 0x7a1a14, RE = 0x1a1a1c, HA = 0xc8ced2, MS = 0xd8a830, SE = 0xe4d8b8, TU = 0x3a2a1c, VA = 0xf4f0e4, KL = 0x2c3a44;
  // one old engine: v forward (towards a), u across; kind 0 closed cab, 1 open with benches
  const auto = (K, x, z, a, y, liik) => {
    const s = Math.sin(a), c = Math.cos(a), at = (u, v) => [x + u * c + v * s, z - u * s + v * c];
    const k = (col, u, yy, v, w, h, d) => { const [X, Z] = at(u, v), m = K.mesh(new T.BoxGeometry(w, h, d), K.mat(col), X, y + yy + h / 2, Z); m.rotation.y = a; };
    const sil = (col, u, yy, v, r, l, rx, rz, n = 10) => { const [X, Z] = at(u, v), m = K.mesh(new T.CylinderGeometry(r, r, l, n), K.mat(col), X, y + yy, Z); m.rotation.set(rx, a, rz, 'YXZ'); };
    for (const u of [-.95, .95]) for (const v of [-1.4, 1.55]) { sil(RE, u, .48, v, .48, .26, 0, H2); sil(PU, u * 1.16, .48, v, .2, .06, 0, H2, 8); k(TP, u, .98, v, .34, .08, 1.15); }
    k(TU, 0, .45, 0, 1.5, .2, 4.6); k(PU, 0, .65, 1.75, .95, .75, 1.1); k(HA, 0, .68, 2.32, .75, .7, .06); for (let i = -2; i <= 2; i++) k(RE, i * .14, .72, 2.355, .05, .6, .02);
    for (const u of [-.62, .62]) sil(MS, u, 1.05, 2.2, .14, .16, H2, 0, 8); k(HA, 0, .5, 2.45, 1.9, .12, .1);
    if (liik) { k(PU, 0, .65, .75, 1.8, .55, .9); k(TU, 0, 1.2, .5, 1.6, .2, .35); k(TP, 0, 1.4, .34, 1.6, .5, .08); k(KL, 0, 1.45, 1.2, 1.6, .45, .03); sil(RE, -.45, 1.48, .95, .22, .04, -.7, 0); }
    else { k(PU, 0, .65, .75, 1.85, .8, 1.1); for (const u of [-.89, .89]) for (const v of [.24, 1.26]) k(PU, u, 1.45, v, .08, .65, .08); k(KL, 0, 1.5, 1.27, 1.66, .55, .03); k(PU, 0, 2.1, .75, 1.95, .14, 1.2); k(PU, 0, 1.45, .2, 1.75, .65, .05); }
    k(PU, 0, .65, -1.15, 1.8, .7, 2.5); k(MS, 0, 1.02, -1.15, 1.84, .06, 2.52);
    for (const u of [-.55, .55]) k(HA, u, 1.75, -1, .1, .1, 3.2); for (let v = -2.4; v < .5; v += .42) k(HA, 0, 1.77, v, 1.05, .05, .07); for (const u of [-.55, .55]) for (const v of [-2.2, 0]) k(TU, u, 1.35, v, .08, .4, .08);
    sil(0xd8d0b8, 0, .95, -2.55, .38, .7, 0, H2); sil(TP, 0, .95, -2.55, .44, .06, 0, H2);
    sil(MS, .7, 2, .2, .12, .2, 0, 0, 8); k(TU, .7, 1.4, .2, .05, .5, .05);
  };
  const taks = (K, x, z, a, y = 0, hw = 1.15, hd = 2.6) => K.kastR(x, z, a, hw, hd, y - .5, y + 2.2, null);
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, silt, aken, katus, uks2 } = abi(K), H = 7.2;
    box(SE, -25.4, -1.5, -7.2, 25.4, H, 5.6, true); box(0x8a8476, -25.5, -1.5, -7.3, 25.5, .5, 5.7); box(VA, -25.45, 3.9, -7.25, 25.45, 4.1, 5.65); katus(-25.4, -7.2, 25.4, 5.6, H, 3.4, 0x6a4a3c, SE, true, 3);
    box(SE, -2.9, -1.5, 5.6, 1.7, H, 7.3, true); katus(-2.9, 4, 1.7, 7.3, H, 1.9, 0x6a4a3c, SE, false, 0, .3);
    // the engine doors
    for (let i = 0; i < 4; i++) { const x = 6.6 + i * 4.6; box(VA, x - 1.75, 0, 5.6, x + 1.75, 3.55, 5.66); box(PU, x - 1.55, 0, 5.66, x + 1.55, 3.35, 5.7); box(TP, x - .03, 0, 5.7, x + .03, 3.35, 5.72); for (const u of [-.78, .78]) { box(VA, x + u - .52, 2.2, 5.7, x + u + .52, 3.05, 5.72); box(KL, x + u - .44, 2.28, 5.72, x + u + .44, 2.97, 5.74); } for (const y of [.5, 1.6]) box(RE, x - 1.5, y, 5.7, x + 1.5, y + .08, 5.73); }
    for (let x = -23; x < -3; x += 3.3) { aken(x, 2, 5.6, 0, 1.2, 1.6); aken(x, 5.4, 5.6, 0, 1.2, 1.4); } for (let x = 6.6; x < 22; x += 4.6) aken(x, 5.4, 5.6, 0, 1.2, 1.4);
    for (let x = -22; x < 24; x += 4.2) { aken(x, 2, -7.2, PI, 1.2, 1.6); aken(x, 5.4, -7.2, PI, 1.2, 1.4); } for (const z of [-4, 1.5]) for (const y of [2, 5.4]) { aken(25.4, y, z, H2); aken(-25.4, y, z, -H2); }
    // the hose tower
    box(SE, 19.5, 0, -6.6, 23.5, 14, -2.6, true); box(VA, 19.35, 12, -6.75, 23.65, 12.2, -2.45); { for (const [x, z, a] of [[21.5, -2.6, 0], [21.5, -6.6, PI], [23.5, -4.6, H2], [19.5, -4.6, -H2]]) aken(x, 13, z, a, 1.4, 1.1, VA, 0x3a3028); const m = K.mesh(new T.ConeGeometry(3.1, 2.6, 4), K.mat(0x6a4a3c), 21.5, 15.3, -4.6); m.rotation.y = PI / 4; } cyl(TU, 21.5, 16.5, -4.6, .04, .04, 1.2, 5); box(PU, 21.55, 17.2, -4.62, 22.3, 17.65, -4.58);
    uks2(-.6, 7.3, 0, 1.5, 2.5, TP); box(0x8a8476, -2.2, -.5, 7.3, 1, .02, 8.4); K.pind(-2.2, 7.3, 1, 8.4, .02);
    silt(1, 3.4, .55, -.6, 3.25, 7.42); silt(0, 13, 1.1, -13, 3.55, 5.72);
    // two engines standing out, noses to the road
    for (const [x, a, l] of [[7.5, .12, 0], [13, -.08, 1]]) { const y = maa(x, 9.6); auto(K, x, 9.6, a, y, l); taks(K, x, 9.6, a, y); }
    K.tegu({ id: 'kell', x: 9.3, z: 10, y: maa(9.3, 10), r: 1.2, label: 'Löö autokella', fn: () => { heli('kell'); say(K.pick(['TILLL, kõik eest', 'kuskil põleb? ei, lihtsalt tore', 'nüüd teab terve alev'])); punkt('kell', 30, 'lõid pritsiauto kella'); } });
    { const x = 17.6, z = 8.4, y = maa(x, z); cyl(PU, x, y - .2, z, .18, .14, .9, 8); cyl(PU, x, y + .7, z, .2, .05, .14, 8); for (const u of [-.2, .2]) cyl(HA, x + u, y + .46, z, .07, .07, .14, 8, 0, H2); K.ring(x, z, .25, y - .5, y + .9);
      jutt('hydr', x, 9.6, 'Keera hüdranti', ['kuiv. vesi läks sauna', 'see on näitus, mitte dušš', 'krigiseb, aga ei anna'], { y: maa(x, 9.6) }); }
    K.inimene({ x: 2.8, z: 9, y: maa(2.8, 9), a: -.3, nimi: 'pritsimees Arvi', jutt: ['punased on kõik, kiired mitte ükski', 'sireen on sees, mu kõrvad on läinud', 'voolikut ei tohi sõlme ajada', 'kiiver sobib sulle. peaaegu'], look: { top: 0x2a3448, hair: 0x9a9a9a, age: 63 } });
    K.uks(-.6, 7.4, 0, { to: 'garaaz', label: 'Astu muuseumi', w: 1.5 });
  }
  // ---------- inside: the hall of engines, then the room of things
  function garaaz(K) {
    const { G, box, cyl, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-9, -6, 9, 6, 4.2, 0xe8e0cc, 0x7a766e);
    box(PU, -8.9, 0, -5.9, 8.9, 1, -5.86); uks2(0, 5.9, PI, 1.4, 2.5, TP); K.uks(0, 5.85, PI, { to: null, label: 'Mine õue', w: 1.4 });
    for (const x of [-6, -3.2, 3.2, 6]) aken(x, 2.6, 5.9, PI, 1.3, 1.5, VA, 0xa8c8e0);
    for (const [x, l] of [[-5.4, 0], [-1.4, 1], [2.6, 0]]) { auto(K, x, -2.4, 0, 0, l); taks(K, x, -2.4, 0, 0, 1.15, 2.55); }
    // lamps of the engine that answers the siren
    const tuled = [-.45, .45].map(u => { const m = new T.Mesh(new T.SphereGeometry(.13, 8, 6), new T.MeshBasicMaterial({ color: 0x23386a })); m.position.set(2.6 + u, 2.36, -1.65); K.g.add(m); K.lahti(m); return m; });
    let huuab = 0; K.tick((dt, t) => { huuab = Math.max(0, huuab - dt); tuled.forEach((m, i) => m.material.color.setHex(huuab && (t * 1.5 + i * .5) % 1 < .5 ? 0x58a8ff : 0x23386a)); });
    box(0x54545c, 5.6, 0, -1, 6.2, 1.1, -.4, true); cyl(0xf0d030, 5.9, 1.1, -.7, .2, .2, .08, 12); cyl(PU, 5.9, 1.18, -.7, .13, .1, .1, 12); silt(2, 1.5, .24, 5.9, 1.55, -.7);
    const mees = K.inimene({ x: 5.5, z: 2.4, a: -2.4, nimi: 'giid Meelis', jutt: ['sireeni nupp on seal. ma ei näinud', 'vasakpoolne on vanem kui su vanaema', 'kõrvaltoas on kiivrid ja põhjused', 'rooli võib istuda, ära gaasi anna'], look: { top: 0x7a1a14, hair: 0x4a2a14, age: 41 } });
    K.tegu({ id: 'sireen', x: 5.9, z: .5, r: 1.3, label: 'Vajuta sireeni', fn: () => { huuab = 8; heli('sireen', 1); say('UUUUUUUUIIIII'); hoiatus(); punkt('sireen', 80, 'vajutasid sireeni'); } });
    const hoiatus = () => G().hiljem?.(2.2, () => say(K.pick(['mu KÕRVAD', 'kes vajutas. ah sina', 'terve Järva-Jaani on nüüd üleval']), mees, 2.6));
    // the wheel of the open engine
    K.tegu({ id: 'rool', x: -1.4, z: 1.2, r: 1.2, label: 'Istu pritsiauto rooli', fn: () => { const g = G(), q = g.koht?.(K, -1.85, -1.9, 0, 1.4), v = g.koht?.(K, -1.4, 1.2, 0, 0); if (!q || g.P.sc) return; g.P.v.set(0, 0, 0); g.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + .6, .3, 4], out: [v.x, v.y, v.z, v.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.2 + Math.sin(t * 2) * .2, 0, .15); m.armR?.rotation.set(-1.2 - Math.sin(t * 2) * .2, 0, -.15); } }; say('TEE VABAKS'); punkt('rool', 40, 'istusid pritsiauto rooli'); } });
    K.tegu({ id: 'tuut', sc: 1, x: -1.4, z: 1.2, label: 'Tuututa', fn: () => { heli('tuut'); say('TUUUT', null, 1.6); } });
    K.tegu({ id: 'maha', sc: 1, x: -1.4, z: 1.2, label: 'Tule roolist', fn: () => { const g = G(), sc = g.P.sc; if (!sc) return; g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); } });
    // hoses on the wall
    for (let i = 0; i < 5; i++) { const m = K.mesh(new T.TorusGeometry(.34, .09, 6, 14), K.mat(0xd8d0b8), -8.8, 1.7, -3.4 + i * 1.3); m.rotation.y = H2; }
    jutt('voolik', -7.8, 1.2, 'Keri voolikut', ['keerdus nagu eile õhtu', 'kakskümmend meetrit kurbust', 'valesti. uuesti'], { tee: () => punkt('voolik', 20, 'kerisid voolikut') });
    uks2(-8.9, 4, H2, 1.1, 2.3); K.uks(-8.85, 4, H2, { to: 'tuba', label: 'Mine kiivrituppa', w: 1.1 });
    K.valgus(-4, 3.6, 1, 0xfff0d0, 10, 12); K.valgus(4, 3.6, 1, 0xfff0d0, 10, 12);
  }
  function tuba_(K) {
    const { G, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-4.5, -4.5, 4.5, 4.5, 3, 0xd8c8a8, 0x6a4a30);
    uks2(4.4, 2.8, -H2, 1.1, 2.3); K.uks(4.35, 2.8, -H2, { to: 'garaaz', label: 'Mine autode juurde', w: 1.1 });
    aken(-2.4, 1.8, 4.4, PI, 1.2, 1.3, VA, 0xa8c8e0);
    // helmets on shelves
    for (const y of [1.1, 1.75]) { box(TU, -4.2, y, -4.4, -.8, y + .05, -4); for (let i = 0; i < 5; i++) { const x = -3.9 + i * .7, col = [MS, RE, PU, HA, MS][(i + (y > 1.5 ? 2 : 0)) % 5]; kera(col, x, y + .08, -4.2, .19, 1, .85, 1.1); box(col, x - .02, y + .16, -4.36, x + .02, y + .3, -4.06); box(col, x - .2, y + .05, -4.42, x + .2, y + .09, -3.98); } }
    K.takista(-4.3, 0, -4.4, -.7, 1.1, -4);
    K.tegu({ id: 'kiiver', x: -2.5, z: -3.1, r: 1.2, label: 'Proovi kiivrit', fn: () => { const n = K.o.kiiver = (K.o.kiiver || 0) + 1; heli('klirin'); say(['pea mahub, kõrvad ei mahu', 'see haiseb 1936. aasta järele', 'messing, nagu kindral', 'see on ämber'][(n - 1) % 4]); if (n == 4) G().add(50, 'proovisid kõik kiivrid'); } });
    // the hand pump
    box(PU, 1.2, .3, -3.4, 3.4, .95, -2.4, true); for (const x of [1.5, 3.1]) for (const z of [-3.45, -2.35]) { const m = K.mesh(new T.TorusGeometry(.32, .05, 5, 12), K.mat(TU), x, .33, z); } cyl(MS, 2.3, .95, -2.9, .2, .14, .5, 10); box(TU, 2.26, 1.4, -2.94, 2.34, 1.6, -2.86);
    const kang = new T.Mesh(new T.BoxGeometry(2.6, .08, .08), K.mat(TU)); kang.position.set(2.3, 1.6, -2.9); K.g.add(kang); K.lahti(kang); let pump = 0; K.tick((dt, t) => { pump = Math.max(0, pump - dt); kang.rotation.z = pump ? Math.sin(t * 6) * .22 : 0; });
    K.tegu({ id: 'pump', x: 2.3, z: -1.4, r: 1.3, label: 'Pumpa käsipritsi', fn: () => { pump = 3; heli('tilk'); say(K.pick(['üks ja kaks ja üks ja kaks', 'vett tuli teelusikas', 'kaheksa meest tegi seda. sina üksi'])); punkt('pump', 40, 'pumpasid käsipritsi'); } });
    // extinguishers
    for (let i = 0; i < 4; i++) { const z = -1.6 + i * .55; cyl(i % 2 ? PU : MS, -4.15, 0, z, .14, .14, .7, 10); cyl(RE, -4.15, .7, z, .05, .05, .14, 6); } K.takista(-4.4, 0, -1.8, -3.95, .9, .4);
    jutt('kustuti', -3.1, -.6, 'Vaata kustuteid', ['üks on vahuga, üks lootusega', 'aegunud aastal, mil sa sündisid', 'ära keera tagurpidi']);
    // the board of causes
    box(TU, -.3, 1, 4.32, 2.9, 2.75, 4.4); [3, 4, 5, 6].forEach((r, i) => silt(r, 3, .36, 1.3, 2.5 - i * .42, 4.3, PI));
    jutt('pohjus', 1.3, 3.1, 'Loe põhjusi', ['number seitse: sinu moodi inimene', 'saunaahi on kolmandal kohal', 'onu Heino on tuttav', 'küünal ja kass, klassika'], { tee: n => n == 2 && punkt('pohjus', 40, 'õppisid tulekahju põhjusi') });
    // a bench
    box(TU, -.6, .4, -.3, .9, .47, .2); for (const x of [-.55, .75]) box(TU, x, 0, -.25, x + .1, .4, .15); K.takista(-.6, 0, -.3, .9, .45, .2); K.iste(.15, -.05, 0, { h: .47 });
    K.inimene({ x: 1, z: 1.4, a: -.6, nimi: 'kogu hoidja Silvi', jutt: ['igal kiivril oli oma pea', 'ära pumpa nii kõvasti', 'kõige sagedasem põhjus on mees, kes ütles et pole hullu'], look: { top: 0x3a5a4a, hair: 0xa8a0a0, age: 58, female: 1 } });
    K.valgus(0, 2.6, 0, 0xfff0d0, 9, 11);
  }
  Koht({
    id: 'jarva_jaani_tuletorjemuuseum', nimi: 'Eesti tuletõrjemuuseum', x: 66255, z: 41444, a: 1.414, r: 30, kaugus: 450, etak: [520187], takso: [66267.4, 41443.9, -1.56],
    valis, sees: { garaaz: { h: 4.2, tee: garaaz }, tuba: { h: 3, tee: tuba_ } }, tapp: []
  });
}
