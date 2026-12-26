// Kreutzwaldi memoriaalmuuseum in Võru: the low wooden house of 1793 with a high red roof; inside the kitchen, the study with the writing desk and the doctor's room, behind it the garden with onion beds, a well and an arbour. Frame: the middle of the street front, +z to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LA = 0xd9c790, VA = 0xf1ede0, RK = 0x9a4a34, SK = 0x86827a, TU = 0x54361f, PU = 0x9a6a3c, SE = 0xe6dcc2, RO = 0x4f8a3a, MU = 0x4a3424;
  const pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  let MA;
  const pildid = K => MA ||= K.tex(512, 256, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, s, z, c, w) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, w); };
    F('#f1ede0', 0, 0, 128, 160); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { F('#44596a', 9 + i * 58, 9 + j * 49, 52, 43); F('#6b8697', 9 + i * 58, 9 + j * 49, 52, 14); }
    F('#f1ede0', 128, 0, 96, 160); F('#5a3a22', 134, 6, 84, 154); for (const [x, y] of [[142, 14], [180, 14], [142, 86], [180, 86]]) { F('#3e2614', x, y, 30, 62); F('#6e4a2c', x + 4, y + 4, 22, 54); } F('#d8b050', 166, 80, 7, 8);
    F('#efe6cc', 224, 0, 288, 64); t(368, 22, 'Dr. Fr. R. KREUTZWALD', 26, '#3a2a18', 270); t(368, 48, 'arst ja lauluisa · 1833–1877', 18, '#6a4a2a', 260);
    F('#7a5a38', 224, 64, 96, 96); F('#c8b48a', 232, 72, 80, 80); F('#6a8a9a', 236, 76, 72, 40); F('#5a6a3a', 236, 116, 72, 32); F('#3a4a2a', 248, 96, 8, 30); g.fillStyle = '#3a4a2a'; g.beginPath(); g.arc(252, 94, 14, 0, 7); g.fill();
    F('#e8dfc4', 320, 64, 96, 96); ['KALEVIPOEG', 'eestlaste', 'ennemuistne jutt', '1862'].forEach((s, i) => t(368, 80 + i * 22, s, i ? 14 : 16, '#3a2a18', 90));
  });
  const uv = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const U = { aken: uv(0, 0, 128, 160), uks: uv(128, 0, 96, 160), silt: uv(224, 0, 288, 64), maal: uv(224, 64, 96, 96), raamat: uv(320, 64, 96, 96) };
  const pilt = (P, u, x, y, z, a, w, h) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; P.nel(MA, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); };
  const aken = (P, x, y, z, a, w = 1.1, h = 1.45) => pilt(P, U.aken, x, y, z, a, w, h);
  const kere = P => {
    P.kast(LA, -9.5, -.6, -12, 9.5, 3.2, 0); P.kast(SK, -9.56, -.8, -12.06, 9.56, .45, .06); P.kast(VA, -9.65, 3.05, -12.15, 9.65, 3.3, .15);
    for (let i = 1; i < 12; i++) { const y = .45 + i * .22; P.kast(0xc4b27c, -9.51, y, -12.01, 9.51, y + .02, .01); }
    for (const x of [-9.5, 9.5, -3.3, 3.3]) for (const z of [-12, 0]) P.kast(VA, x - .14, .45, z - .06, x + .14, 3.1, z + .06);
    const a = [-10, 3.2, .5], b = [10, 3.2, .5], c = [10, 3.2, -12.5], d = [-10, 3.2, -12.5], e = [-5.5, 7, -6], f = [5.5, 7, -6];
    P.nel(RK, a, b, f, e); P.nel(RK, c, d, e, f); P.kolm(RK, b, c, f); P.kolm(RK, d, a, e);
    for (const x of [-3.5, 3]) { P.kast(0xb8b0a0, x - .4, 5.6, -6.4, x + .4, 7.9, -5.6); P.kast(TU, x - .5, 7.9, -6.5, x + .5, 8.05, -5.5); }
    for (const x of [-7.8, -5.6, -3.0, 3.0, 5.6, 7.8]) { P.kast(VA, x - .72, .95, 0, x + .72, 2.75, .05); aken(P, x, 1.05, .07, 0); P.kast(VA, x - .8, 2.75, 0, x + .8, 2.92, .14); }
    for (const x of [-6.6, -2.4, 2.4, 6.6]) aken(P, x, 1.05, -12.04, PI);
    for (const s of [-1, 1]) for (const z of [-8.6, -3.4]) aken(P, s * 9.54, 1.05, z, s * H2);
    pilt(P, U.uks, 0, .1, .08, 0, 1.45, 2.5); P.kast(VA, -.9, 2.6, 0, .9, 2.75, .35); pilt(P, U.silt, -1.9, 1.75, .09, 0, 1.6, .36); P.kast(SK, -1.2, -.5, 0, 1.2, .1, .8);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'voru_kreutzwald', nimi: 'Kreutzwaldi muuseum', x: 135963.65, z: 172688.55, a: -.715, r: 45, kaugus: 350, etak: [73057], takso: [135959.1, 172693.8, -0.71],
    valis(K) {
      pildid(K); const P = pliiats(K), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P); K.takista(-9.55, -2, -12.05, 9.55, 5, 0); K.pind(-1.2, -.1, 1.2, .8, .1);
      K.uks(0, .12, 0, { to: 'maja', label: 'Astu muuseumi', w: 1.4 });
      const tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      const kast = (m, x, y, z, w, h, d) => P.kast(m, x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2);
      for (const [x0, z0, x1, z1] of [[9.8, 1, 11.4, -15.5], [-1, -13.8, 9.8, -15.4]]) { const n = 8; for (let i = 0; i < n; i++) { const along = Math.abs(z1 - z0) > Math.abs(x1 - x0), za = along ? z0 + (z1 - z0) * i / n : z0, zb = along ? z0 + (z1 - z0) * (i + 1) / n : z1, xa = along ? x0 : x0 + (x1 - x0) * i / n, xb = along ? x1 : x0 + (x1 - x0) * (i + 1) / n, Z0 = Math.max(za, zb), Z1 = Math.min(za, zb), v = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xb0a48c, v(xa, Z0), v(xb, Z0), v(xb, Z1), v(xa, Z1)); } }
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = -6.4 + i * 3.2, z = -19 - j * 3.4, y = maa(x, z); kast(PU, x, y - .2, z, 2.6, .4, 1.6); kast(MU, x, y + .2, z, 2.4, .04, 1.4);
        for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) { const u = x - 1 + a * .4, q = z - .45 + b * .45; const bulb = K.mesh(new T.SphereGeometry(.09, 6, 4), K.mat(j ? 0xc8862e : 0xa84a6a), u, y + .27, q); bulb.scale.y = .9; for (const s of [-1, 1]) { const l = K.mesh(new T.ConeGeometry(.025, .42, 4), K.mat(RO), u + s * .05, y + .5, q); l.rotation.z = -s * .3; } }
        K.takista(x - 1.3, y - .5, z - .8, x + 1.3, y + .5, z + .8); }
      const sy = maa(-3.2, -17); kast(TU, -3.2, sy, -17.2, .08, .8, .08); const sl = K.silt('SIBULAD. MITTE TALLATA', 1.5, .3, { bg: '#efe6cc', fg: '#3a2a18' }); sl.position.set(-3.2, sy + .95, -17.15);
      { const x = 5.5, z = -23, y = maa(x, z); K.mesh(K.cyl(.75, .8, 1, 10), K.mat(0x8a8478), x, y + .35, z); K.mesh(K.cyl(.6, .6, .04, 10), K.mat(0x223038), x, y + .86, z); for (const s of [-1, 1]) kast(TU, x + s * .8, y - .2, z, .12, 2.4, .12); kast(TU, x, y + 1.9, z, 1.6, .1, .1); for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(2, .06, .75), K.mat(RK), x, y + 2.4, z + s * .3); m.rotation.x = s * .55; } K.mesh(K.cyl(.16, .13, .25, 8), K.mat(PU), x, y + 1.35, z); kast(0x222222, x, y + 1.47, z, .02, .45, .02); K.ring(x, z, .85, y - .5, y + 1.1);
        tegu('kaev', x, z + 1.3, 'Tõmba kaevust vett', () => { const g = G(), n = o.kaev = (o.kaev || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['külm ja puhas. kahtlane', 'maitseb nagu 1793', 'pohmell lahkub vaikselt'][(n - 1) % 3], 2.6); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); if (n == 1) g.add(40, 'jõid lauluisa kaevust'); }); }
      { const x = 3.5, z = -30, y = maa(x, z); K.mesh(K.cyl(2, 2.05, .4, 8), K.mat(PU), x, y - .12, z); K.pind(x - 1.8, z - 1.8, x + 1.8, z + 1.8, y + .08);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, u = x + Math.sin(a) * 1.85, q = z + Math.cos(a) * 1.85; kast(VA, u, y, q, .12, 2.4, .12); K.ring(u, q, .1, y, y + 2); }
        K.mesh(new T.ConeGeometry(2.5, 1.2, 8), K.mat(RK), x, y + 3, z); K.mesh(new T.SphereGeometry(.14, 6, 4), K.mat(VA), x, y + 3.66, z);
        kast(PU, x, y + .46, z - 1.3, 2, .08, .45); kast(TU, x, y + .08, z - 1.3, 1.8, .38, .1); K.iste(x - .45, z - 1.28, 0, { h: .46, y: y + .08 }); K.iste(x + .45, z - 1.28, 0, { h: .46, y: y + .08 });
        K.tegu({ id: 'lehtla', x, z: z + .2, y, r: 1.2, label: 'Kuula linde', fn: () => { const g = G(); g.say(g.P, K.pick(['lind laulab. lauluisa tööd', 'üks vares. ta on kriitik', 'vaikus. isegi Boge oleks vait']), 2.6); if (!o.linnud) { o.linnud = 1; g.add(30, 'istusid lauluisa lehtlas'); } } }); }
      for (const [x, z] of [[-9, -16], [-10, -27], [-8, -33], [9.5, -31]]) { const y = maa(x, z); for (let k = 0; k < 5; k++) K.mesh(new T.SphereGeometry(.55, 6, 4), K.mat(k % 2 ? 0x5a8a44 : 0x46783a), x + Math.sin(k * 2.5) * .5, y + .5 + k * .2, z + Math.cos(k * 2.5) * .5); K.mesh(new T.SphereGeometry(.2, 5, 3), K.mat(0xa07ac0), x + .3, y + 1.7, z + .3); K.ring(x, z, .8, y, y + 1.5); }
      for (let x = -11; x <= 11; x += .45) { const y = maa(x, -36); kast(PU, x, y - .2, -36, .12, 1.3, .06); } for (let x = -11; x < 11; x += 2.2) { const y = maa(x + 1.1, -36); kast(TU, x + 1.1, y + .75, -36.06, 2.2, .1, .06); K.takista(x, y - .5, -36.1, x + 2.2, y + 1.2, -35.95); }
      const ay = maa(-1.5, -16.8), aednik = K.inimene({ x: -.2, z: -17, y: ay, a: -.9, nimi: 'aednik Õie', pose: 'seisab', jutt: ['sibul on eepose alus', 'ühte peenart valvan, teist ka', 'arst käskis sibulat süüa. kuulame', 'ära talla, ma näen', 'nutad sibula pärast v opeli pärast'], look: { top: 0x5a7a4a, hair: 0xd8d8d8, glasses: 1, age: 70, female: 1 } });
      tegu('sibul', -.2, -19, 'Kitku sibul', () => { const g = G(), n = o.sibul = (o.sibul || 0) + 1; if (n > 3) return g.say(aednik, 'AITAB. jäta lauluisale ka', 2.4); g.fx?.('gulp'); g.say(g.P, ['nutan, aga hea', 'veel üks. keegi ei suudle mind täna', 'hingeõhk tapab nüüd kärbse'][n - 1], 2.6); if (n == 1) g.add(60, 'sõid muuseumi sibula'); });
      const giid = K.inimene({ x: 2.6, z: 2.4, a: -.4, nimi: 'giid Helgi', pose: 'seisab', jutt: ['maja on 1793. aastast', 'tohter elas siin üle neljakümne aasta', 'päeval ravis, öösel kirjutas', 'sibulaaed on maja taga. paremalt', 'jalad puhtaks, põrand mäletab'], look: { top: 0x6a2f3a, hair: 0x7a5a3a, age: 52, female: 1 } });
      tegu('silt', -2, 1.6, 'Loe silti', () => { const g = G(); g.say(g.P, 'arst ja lauluisa. kaks töökohta, üks palk', 2.8); if (!o.silt) { o.silt = 1; g.add(30, 'lugesid maja silti'); g.say(giid, 'kolm, kui perepea ka lugeda', 2.4); } });
      P.lopp();
    },
    sees: {
      maja: { h: 3, valgus: { taevas: 0xfff0d8, maa: 0x8a7660 }, tee(K) {
        pildid(K); const P = pliiats(K), o = K.o, G = () => K.G, H = 2.9, tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, r, label, fn }), tk = (x0, z0, x1, z1, h = 1) => K.takista(x0, 0, z0, x1, h, z1);
        const sm = K.mat(SE, { emissive: 0x28241c }), nel = (m, a, b, c, d) => P.nel(m, a, b, c, d);
        K.pind(-9.2, -11.7, 9.2, -.3, 0); for (let i = 0; i < 23; i++) nel(i % 2 ? 0x94714c : 0x8a6844, [-9.2 + i * .8, 0, -.3], [-8.4 + i * .8, 0, -.3], [-8.4 + i * .8, 0, -11.7], [-9.2 + i * .8, 0, -11.7]);
        nel(sm, [-9.2, 0, -11.7], [9.2, 0, -11.7], [9.2, H, -11.7], [-9.2, H, -11.7]); nel(sm, [9.2, 0, -.3], [-9.2, 0, -.3], [-9.2, H, -.3], [9.2, H, -.3]);
        nel(sm, [-9.2, 0, -.3], [-9.2, 0, -11.7], [-9.2, H, -11.7], [-9.2, H, -.3]); nel(sm, [9.2, 0, -11.7], [9.2, 0, -.3], [9.2, H, -.3], [9.2, H, -11.7]);
        nel(0xd8cdb0, [-9.2, H, -11.7], [9.2, H, -11.7], [9.2, H, -.3], [-9.2, H, -.3]); for (let i = -4; i <= 4; i++) P.kast(TU, i * 2.1 - .09, H - .16, -11.7, i * 2.1 + .09, H, -.3);
        tk(-9.6, -12, -9.2, 0, 3); tk(9.2, -12, 9.6, 0, 3); tk(-9.6, -12, 9.6, -11.7, 3); tk(-9.6, -.3, 9.6, 0, 3);
        for (const x of [-7.8, -5.6, -3.0, 3.0, 5.6, 7.8]) aken(P, x, .95, -.32, PI); for (const x of [-6.6, -2.4, 2.4, 6.6]) aken(P, x, .95, -11.68, 0); for (const s of [-1, 1]) for (const z of [-8.6, -3.4]) aken(P, s * 9.18, .95, z, -s * H2);
        for (const x of [-3.2, 3.2]) K.sein(x, -.3, x, -11.7, { h: H, t: .14, m: K.mat(0xddd0b0), uks: [[5.2, 1.5]] });
        P.kast(0xf0eadc, -1.6, 0, -11.7, 1.6, .9, -10.2); P.kast(0x2a2a2c, -1.2, .9, -11.4, 1.2, .94, -10.4); P.kast(0xf0eadc, -1.9, 1.9, -11.7, 1.9, 2.2, -9.9); P.kast(0xf0eadc, -1, 2.2, -11.7, 1, H, -10.6); P.kast(0x1a1210, -.7, .15, -10.21, .7, .6, -10.18); tk(-1.6, -11.7, 1.6, -10.2);
        const tuli = K.mesh(new T.ConeGeometry(.22, .4, 6), new T.MeshBasicMaterial({ color: 0xff9030 }), 0, .35, -10.2); K.lahti(tuli); K.tick((dt, t) => { tuli.scale.y = 1 + Math.sin(t * 7) * .12; });
        K.mesh(K.cyl(.28, .22, .34, 10), K.mat(0x34363a), -.6, 1.1, -10.9);
        K.asi('laud', 1.6, -4.4, 0, { w: 1.4, d: .85 }); K.asi('taburet', 1.6, -3.55, PI); K.asi('taburet', 1.6, -5.25, 0); K.asi('kummut', -2.65, -8.4, H2);
        K.mesh(K.cyl(.14, .12, .18, 10), K.mat(0xc08a3a), 1.3, .88, -4.4); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.07, 6, 4), K.mat(i % 2 ? 0xc8862e : 0xa84a6a), 1.8 + (i % 2) * .15, .83, -4.55 + i * .1);
        for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.09, 6, 4), K.mat(0xc8862e), -2.8 + i * .05, 2.3 - i * .17, -11.5);
        K.iste(1.6, -3.55, PI, { h: .46 });
        P.kast(0x5a3a22, -7.4, .74, -11.2, -5.6, .8, -10.3); P.kast(0x2e5a40, -7.1, .8, -11, -5.9, .805, -10.45); for (const x of [-7.35, -5.73]) for (const z of [-11.15, -10.43]) P.kast(0x4a2e1a, x, 0, z, x + .08, .74, z + .08); P.kast(0x5a3a22, -7.4, .8, -11.2, -5.6, 1.05, -11.1); tk(-7.4, -11.2, -5.6, -10.3);
        P.kast(0xf4eedc, -6.8, .806, -10.9, -6.35, .815, -10.55); P.kast(0x20242c, -6.2, .8, -10.85, -6.08, .9, -10.73); const sulg = K.mesh(new T.ConeGeometry(.045, .42, 4), K.mat(0xf6f4ee), -6.1, 1.07, -10.8); sulg.rotation.z = -.35;
        K.mesh(K.cyl(.02, .09, .3, 8), K.mat(0xb8902e), -7.15, .95, -10.8); K.mesh(K.cyl(.03, .03, .2, 6), K.mat(0xf6f0da), -7.15, 1.2, -10.8); K.mesh(new T.SphereGeometry(.035, 5, 4).scale(1, 1.8, 1), new T.MeshBasicMaterial({ color: 0xffc050 }), -7.15, 1.36, -10.8); K.valgus(-7, 1.5, -10.5, 0xffc870, 4, 5);
        K.asi('tool', -6.5, -9.75, PI); K.iste(-6.5, -9.75, PI, { h: .48 });
        K.asi('raamaturiiul', -8.95, -6.2, H2); K.asi('raamaturiiul', -8.95, -10.4, H2); K.asi('tugitool', -8.4, -2, PI * .75);
        pilt(P, U.maal, -3.28, 1.3, -9.5, -H2, 1, 1); pilt(P, U.raamat, -4.4, 1.2, -11.68, 0, .9, .9);
        P.kast(TU, -4.8, 0, -3.6, -4.2, .95, -3); P.kast(0x7a2a24, -4.72, .95, -3.5, -4.28, 1.07, -3.1); tk(-4.8, -3.6, -4.2, -3);
        K.asi('voodi', 8.45, -9.6, 0, { w: 1.1, d: 2 }); K.asi('kirjutuslaud', 6, -3, PI, { w: 1.3, d: .7 }); K.asi('tool', 6, -3.9, 0); K.asi('taburet', 6, -2.1, PI);
        P.kast(VA, 4, 0, -11.7, 5.6, 1.9, -11.25); tk(4, -11.7, 5.6, -11.25, 2); for (let y = .55; y < 1.8; y += .45) { P.kast(TU, 4.05, y, -11.3, 5.55, y + .04, -11.18); for (let i = 0; i < 8; i++) K.mesh(K.cyl(.06, .06, .14 + (i % 3) * .05, 6), K.mat([0x7a4a2a, 0x2f6a5a, 0x4a5a8a, 0xb8862e][(i + Math.round(y * 3)) % 4]), 4.2 + i * .17, y + .13, -11.2); }
        K.iste(6, -2.1, PI, { h: .46 });
        const giid = K.inimene({ x: 1.9, z: -2.2, a: -2.3, nimi: 'giid Helgi', pose: 'seisab', jutt: ['köök. siit algas iga hommik', 'vasakul kirjutas, paremal ravis', 'asju ära puutu. peaaegu kõik', 'eepos on paks. kokkuvõtet ei ole'], look: { top: 0x6a2f3a, hair: 0x7a5a3a, age: 52, female: 1 } });
        const haige = K.inimene({ x: 8.3, z: -6.6, a: -H2, nimi: 'ootav haige', pose: 'seisab', jutt: ['mul on selg ja mure', 'ootan 1877. aastast', 'sa näed hullem välja, mine ette'], look: { top: 0x7a6a4a, hair: 0x4a3a2a, age: 47 } });
        const SALM = ['laena mulle, sõber, õlut, küll ma homme kätte maksan', 'sõitis Opel üle soo, vanker vajus, rehv läks katki', 'Torja tõstis suure kivi, pani tagasi, sest raske', 'Alx aga arveid luges, kuni kukk juba laulis', 'kus on minu teine sokk, küsis mees ja nuttis kibedalt'];
        tegu('salm', -5.7, -9.6, 'Kirjuta salm', () => { const g = G(), n = o.salm = (o.salm || 0) + 1; heli(K, 'sammud'); g.say(g.P, SALM[(n - 1) % 5], 3.4); if (n == 1) g.add(80, 'kirjutasid lauluisa laua taga salmi'); if (n == 5) g.add(120, 'peaaegu eepos valmis'); });
        tegu('raamat', -4.5, -2.4, 'Sirvi eepost', () => { const g = G(); g.say(g.P, K.pick(['nii palju ridu. pilte vähe', 'kangelane magas ka palju. minu mees', 'lugesin kaks lehte. olen haritud']), 2.6); if (!o.raamat) { o.raamat = 1; g.add(50, 'sirvisid Kalevipoega'); } });
        tegu('pliit', 0, -9.4, 'Nuusuta patta', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['sibulasupp. jälle', 'kapsas. aus kapsas', 'põhja on kõrbenud. parim osa']), 2.4); if (!o.supp) { o.supp = 1; g.add(30, 'maitsesid vana köögi suppi'); } });
        tegu('pulss', 6, -5, 'Lase pulssi katsuda', () => { const g = G(), n = o.pulss = (o.pulss || 0) + 1; heli(K, 'klirin'); g.say(haige, ['elus. kahjuks arve ka', 'sul on lihtsalt janu', 'retsept: sibul ja uni'][(n - 1) % 3], 2.6); if (n == 1) g.add(40, 'käisid tohtri juures'); });
        tegu('rohi', 4.8, -10.5, 'Võta tilku', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['mõru nagu maksuamet', 'see oli palderjan. vist', 'nüüd on kõik ükskõik']), 2.4); if (!o.rohi) { o.rohi = 1; g.add(30, 'võtsid vana apteegi tilku'); g.say(giid, 'see oli eksponaat', 2.4); } });
        P.lopp(); K.uks(0, -.3, PI, { to: null, label: 'Mine välja', w: 1.4 });
      } }
    }, tapp: []
  });
}
