// The stations of Rail Baltic (l5/osad/railbaltic.js lays the line and runs the trains): a long platform beside the right-hand track with a shelter, a clock and a sign; at Ülemiste the big bridge-like terminal whose roof one can walk and drive over.
// Rows from tools/l5/andmed/railbaltic.py: id | name | metres along the line, x, z, a. Frame: x along the line, +z to the side of the platform.
{
  const T = THREE, PI = Math.PI, READ = `
ylemiste|Ülemiste|336 3716.0 457.6 0.0005
assaku|Assaku|12815 6795.5 6342.5 -2.8355
luige|Luige|23487 -98.8 12903.7 -2.4260
saku|Saku|28536 -2557.2 17080.1 -1.5629
kurtna|Kurtna|34250 -410.1 22310.9 -1.1368
kohila|Kohila|40828 2322.2 28294.5 -1.1470
rapla|Rapla|58913 926.2 45382.6 -1.5552
jarvakandi|Järvakandi|86656 3845.3 72512.7 -1.6417
kaisma|Kaisma|94894 3951.0 80732.8 -1.3528
tootsi|Tootsi|110300 5121.9 95660.4 -1.5669
urge|Urge|118539 1319.2 102416.7 -2.4318
parnu|Pärnu|136744 -9427.3 116829.8 -1.7610
surju|Surju|151535 -3816.0 129558.2 -1.5167
haademeeste|Häädemeeste|173583 -3791.7 149092.9 -2.0792`;
  const P0 = 4.1, P1 = 10, PK = .78; // the platform: from the track to the back, its height over the rails
  function perroon(K, s0, nimi) {
    const RB = window.RB, g0 = World.ground(K.x0_, K.z0_), c = Math.cos(K.a_), s = Math.sin(K.a_), oma = (e, o) => { const q = RB.kus(s0 + e, o), dx = q.x - K.x0_, dz = q.z - K.z0_; return { x: dx * c - dz * s, z: dx * s + dz * c, y: q.y - g0, a: q.a - K.a_ - PI / 2 }; };
    const BET = K.mat(0xb8b4aa), KOL = K.mat(0xf0c020), SIN = K.mat(0x1f3a78), KLA = K.mat(0xa8c8d8, { transparent: true, opacity: .4 }), kast = (e, o, l, w, y0, y1, m, kova = true) => { const q = oma(e, o); K.kastR(q.x, q.z, q.a, l / 2, w / 2, q.y + y0, q.y + y1, m, kova); return q; };
    for (let e = -55; e <= 55; e += 10) { kast(e, (P0 + P1) / 2, 10.1, P1 - P0, -3.5, PK, BET, false); kast(e, P0 + .5, 10.1, .3, PK, PK + .015, KOL, false); }
    // the floor and a ramp at both ends
    const X = 78; K.pind(-X, -6, X, 26, (x, z) => { const X_ = K.x0_ + x * c + z * s, Z_ = K.z0_ - x * s + z * c, q = RB.kus(s0 + x), dx = X_ - q.x, dz = Z_ - q.z, o = dx * -Math.cos(q.a) + dz * Math.sin(q.a), e = x; if (o < P0 - .2 || o > P1 + .2 || Math.abs(e) > 74) return -1e9; const y = q.y - g0 + PK, m = World.ground(X_, Z_) - g0; return Math.abs(e) <= 60 ? y : y + (m - y) * (Math.abs(e) - 60) / 14; });
    for (const d of [-1, 1]) { const A = oma(d * 60, 7), B = oma(d * 74, 7), yb = World.ground(K.x0_ + B.x * c + B.z * s, K.z0_ - B.x * s + B.z * c) - g0, l = Math.hypot(B.x - A.x, B.z - A.z), m = K.mesh(new T.BoxGeometry(l + .2, .25, P1 - P0), BET, (A.x + B.x) / 2, (A.y + PK + yb) / 2 - .12, (A.z + B.z) / 2); m.rotation.order = 'YXZ'; m.rotation.y = -Math.atan2(B.z - A.z, B.x - A.x); m.rotation.z = Math.atan2(yb - A.y - PK, l); }
    const siltH = (e, o, y, w, h, t, bg = '#1f3a78', a = 0) => { const q = oma(e, o); for (const d of [0, PI]) { const m = K.silt(t, w, h, { bg }); m.position.set(q.x + Math.sin(q.a + a + d) * .06, q.y + y, q.z + Math.cos(q.a + a + d) * .06); m.rotation.y = q.a + a + d; K.g.add(m); } };
    for (const e of [-30, 30]) { for (const d of [-2, 2]) kast(e + d, P1 - .6, .12, .12, PK, PK + 3, SIN); siltH(e, P1 - .6, PK + 2.5, 5, 1, nimi.toUpperCase()); }
    return { oma, kast, siltH, BET, SIN, KLA, KOL };
  }
  function varjualune(K, h) { for (const e of [-6, 6]) { for (const d of [-4, 4]) h.kast(e + d, P1 - .7, .14, .14, PK, PK + 2.7, h.SIN); h.kast(e, P1 - 1.3, 10, 2.6, PK + 2.7, PK + 2.85, h.SIN, false); h.kast(e, P1 - .5, 8, .06, PK + .3, PK + 2.4, h.KLA, false); const q = h.oma(e, P1 - 1.2); K.asi('pink', q.x, q.z, q.a + PI, { y: q.y + PK }); } }
  // the terminal: a white wavy ribbon from the northern square over the tracks and the highway to the southern one, copper steps along it, three thin roofs over the platforms
  function terminal(K, h) {
    const Y0 = World.ground(K.x0_, K.z0_), VAL = K.mat(0xe6edf4, { side: T.DoubleSide }), VASK = K.mat(0xb5714f, { side: T.DoubleSide }), KLAAS = K.mat(0xffdca0, { side: T.DoubleSide }), HALL = K.mat(0x8f9aa6, { side: T.DoubleSide }), L0 = -122, L1 = 138, sm = u => (u = Math.max(0, Math.min(1, u))) * u * (3 - 2 * u), korg = z => .15 + 15.5 * sm(z < 0 ? (z - L0) / 72 : (L1 - z) / 82), lai = z => 9 + 6.5 * sm(z < 0 ? (z - L0) / 80 : (L1 - z) / 90), kesk = z => 7 * Math.sin((z - 8) / 60);
    const kork = (x, z) => { const m = lai(z), u = (x - kesk(z)) / m; if (Math.abs(u) > 1 || z < L0 || z > L1) return -1e9; return korg(z) + 1.4 * sm(korg(z) / 15) * (1 - u * u); }, RIBA = [[-1, -.86, VASK], [-.86, -.3, VAL], [-.3, -.16, VASK], [-.16, .34, VAL], [.34, .5, VASK], [.5, .86, VAL], [.86, 1, VASK]], NZ = 44;
    const lint = (m, l) => { const g = new T.BufferGeometry(), p = [], ix = []; l.forEach(([a, b], i) => { p.push(...a, ...b); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k, k - 1, k + 1); } }); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.setIndex(ix); const q = g.toNonIndexed(); q.computeVertexNormals(); K.mesh(q, m, 0, 0, 0); };
    const zs = Array.from({ length: NZ + 1 }, (_, i) => L0 + (L1 - L0) * i / NZ), pt = (u, z, y) => [kesk(z) + lai(z) * u, y ?? kork(kesk(z) + lai(z) * u * .999, z), z], paks = z => Math.min(4.6, Math.max(0, korg(z) - .1));
    for (const [a, b, m] of RIBA) lint(m, zs.map(z => [pt(a, z), pt(b, z)])); for (const u of [-1, 1]) { lint(VASK, zs.map(z => { const y = kork(kesk(z) + lai(z) * u * .999, z); return [pt(u, z, y), pt(u, z, y - Math.min(.9, paks(z)))]; })); lint(KLAAS, zs.map(z => { const y = kork(kesk(z) + lai(z) * u * .999, z); return [pt(u * .97, z, y - Math.min(.9, paks(z))), pt(u * .93, z, y - paks(z))]; })); } lint(HALL, zs.map(z => [pt(-.93, z, korg(z) - paks(z)), pt(.93, z, korg(z) - paks(z))]));
    K.pind(-24, L0, 24, L1, kork);
    // glass halls under both feet of the bridge and slanted legs beside the tracks
    for (const [z0, z1] of [[L0 + 22, -66], [50, L1 - 26]]) { const l = zs.filter(z => z >= z0 && z <= z1); for (const u of [-1, 1]) lint(KLAAS, l.map(z => [pt(u * .8, z, korg(z) - paks(z) + .1), pt(u * .72, z, -1)])); }
    const jalg = (x, z, w = 1.1) => { const y = korg(z) - paks(z); K.box(x - w, -1, z - w, x + w, y + .2, z + w, HALL); }; for (const z of [-63, 47]) for (const d of [-1, 1]) jalg(kesk(z) + d * 7, z);
    // the thin roofs along the platforms
    for (const [z, l, r] of [[h.oma(0, 7.2).z, 62, 3.4], [-15.5, 74, 2.6], [-38, 74, 2.6]]) for (const d of [-1, 1]) { const n = 12, q = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, x = d * (9 + u * l), y = 6.6 + 5.4 * (1 - sm(u * 2.6)) - 2.4 * sm((u - .86) / .14); return [[x, y, z - r], [x, y + .25, z + r]]; }); lint(VAL, q); lint(VASK, q.map(([a, b]) => [[a[0], a[1] - .4, a[2]], a])); lint(VASK, q.map(([a, b]) => [b, [b[0], b[1] - .4, b[2]]])); }
    for (let e = -52; e <= 52; e += 13) if (Math.abs(e) > 8) h.kast(e, P1 - .5, .22, .22, PK, 6.4, h.SIN);
    const m = K.silt('ÜLEMISTE TERMINAL', 22, 2.2, { bg: '#1f3a78' }); m.position.set(kesk(20) + lai(20) + .35, korg(20) - 2.2, 14); m.rotation.y = PI / 2; K.g.add(m); const n = K.silt('ÜLEMISTE TERMINAL', 22, 2.2, { bg: '#1f3a78' }); n.position.set(kesk(20) - lai(20) - .35, korg(20) - 2.2, 14); n.rotation.y = -PI / 2; K.g.add(n);
  }
  const INIM = { ylemiste: ['turist Siim', ['kas see on lennujaam', 'arhitekt oli purjus ja geenius', 'katuse peal saab uisutada. ära küsi']], parnu: ['ootaja Elmari vend', ['Elmar ootab teises kohas. ta ei usu mind', 'rong tuli. nüüd pole mul midagi teha', 'Riiga ei lähe, Lätit pole']], haademeeste: ['Läti ootaja Janis', ['Latvija vēl nav gatava', 'siit edasi pole midagi, kohver on ikka kaasas', 'ma ootan Lätit']] }, MUU = [['ootaja Aime', ['tuli täpselt. kahtlane', 'enne sõitis siit ainult põder']], ['raudteelane Rein', ['kruvisin ise selle rööpa kinni', 'ära liigu üle kollase joone, tõmbab püksid jalast']], ['ootaja Kalju', ['pilet on kallim kui Opel', 'kolmsada kaheksakümmend tunnis ja kohvi ei loksu']]];
  READ.trim().split('\n').forEach((r, nr) => { const [id, nimi, n] = r.split('|'), [s0, x, z, a] = n.split(' ').map(Number), yl = id == 'ylemiste';
    Koht({ id: 'rb_' + id, nimi: 'Rail Baltic, ' + nimi, x, z, a, r: yl ? 150 : 80, kaugus: yl ? 800 : 420, jata: true, valis(K) {
      if (!window.RB?.n) return; K.x0_ = x; K.z0_ = z; K.a_ = a; const h = perroon(K, s0, nimi); yl ? terminal(K, h) : varjualune(K, h); const [kes, jutt] = INIM[id] || MUU[nr % 3], q = h.oma(18, 7.6); K.inimene({ x: q.x, z: q.z, y: q.y + PK, a: q.a + PI, nimi: kes, pose: 'seisab', jutt, look: { top: [0x5a5048, 0x3a5a8a, 0x8a3a3a][nr % 3], hair: 0xc9c4bc, age: 58 } });
    } });
  });
}
