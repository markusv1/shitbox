// Helme ordulinnus ja Põrgu koopad: broken fieldstone walls with high window holes on the castle hill, the doctor's spring, and north of it the red sandstone caves (koobas, porgu). Frame: the middle of the castle yard, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TU = 0x4a3420, VA = 0xe8e0cc;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c, u) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, u = [[0, a[1] / 2.4], [L / 2.4, b[1] / 2.4], [L / 2.4, c[1] / 2.4], [0, d[1] / 2.4]]; kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const jupp = (m, a, b, t, ya, yb, Ya, Yb, mt = m) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * t / 2, nz = (b[0] - a[0]) / L * t / 2, p = (q, s, y) => [q[0] + nx * s, y, q[1] + nz * s]; nel(m, p(a, 1, ya), p(b, 1, yb), p(b, 1, Yb), p(a, 1, Ya)); nel(m, p(b, -1, yb), p(a, -1, ya), p(a, -1, Ya), p(b, -1, Yb)); nel(mt, p(a, 1, Ya), p(b, 1, Yb), p(b, -1, Yb), p(a, -1, Ya)); nel(m, p(b, 1, yb), p(b, -1, yb), p(b, -1, Yb), p(b, 1, Yb)); nel(m, p(a, -1, ya), p(a, 1, ya), p(a, 1, Ya), p(a, -1, Ya)); nel(mt, p(a, -1, ya), p(b, -1, yb), p(b, 1, yb), p(a, 1, ya)); };
    return { nel, jupp, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m); } } };
  };
  let KV, LV;
  const pildid = K => {
    if (KV) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const muster = (taust, f) => { const m = K.tex(256, 256, g => { g.fillStyle = taust; g.fillRect(0, 0, 256, 256); f(g); }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    KV = muster('#8d857a', g => { for (let j = 0; j < 9; j++) for (let x = -r() * 30; x < 256;) { const w = 22 + r() * 34, v = 100 + r() * 70 | 0; g.fillStyle = r() < .05 ? '#9a5a42' : `rgb(${v + 14},${v + 6},${v - 6})`; g.beginPath(); g.roundRect(x + 2, j * 28.4 + 2, w - 3, 25, 9); g.fill(); x += w; } });
    LV = muster('#a8572f', g => { for (let y = 0; y < 256;) { const h = 4 + r() * 14; g.fillStyle = ['#b86838', '#9a4a2a', '#c27a44', '#8a3e24', '#b25c34'][r() * 5 | 0]; g.fillRect(0, y, 256, h); y += h; } g.globalAlpha = .35; for (let i = 0; i < 500; i++) { g.fillStyle = r() < .5 ? '#6a2e1a' : '#e0a060'; g.fillRect(r() * 256, r() * 256, 2 + r() * 8, 2 + r() * 4); } });
  };
  const linnaM = K => { const W = K.G?.W; return (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  const MYYR = [[-34, 20], [-22.5, 2], [-22, -8], [-24, -34], [-2, -46.5], [3, -49], [9.5, -46.5], [14.5, -34.5], [17.5, -26], [18, -22], [19.5, -6], [24.5, 17], [26, 29.5], [24.5, 33], [14.5, 38.5]];
  const KORG = [1.2, 3, 9, 8, 2, 6.5, 1.4, 2.6, 7.5, 1.2, 8.5, 3, 1.5, 1];

  const mur = (K, P, maa, a, b, H, t, seeme) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.3)); let s = seeme; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const pt = i => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], top = []; for (let i = 0; i <= n; i++) top.push(H * (.7 + .3 * Math.abs(Math.sin(i * .6 + seeme))) - r() * Math.min(1.1, H * .3));
    for (let i = 0; i < n; i++) {
      const p = pt(i), q = pt(i + 1), g = maa(...p), h = maa(...q), aken = H > 6 && i % 4 == 2;
      if (aken) { for (const [y0, y1] of [[null, 3.2], [5.4, null]]) P.jupp(KV, p, q, t, y0 == null ? g - 1.5 : g + y0, y0 == null ? h - 1.5 : h + y0, y1 == null ? g + Math.max(6.1, top[i]) : g + y1, y1 == null ? h + Math.max(6.1, top[i + 1]) : h + y1, y1 == null ? 0x6a6258 : KV);
        const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ym = (g + h) / 2; P.jupp(KV, p, m, t, g + 5, ym + 5.4, g + 5.4, ym + 5.4); P.jupp(KV, m, q, t, ym + 5.4, h + 5, ym + 5.4, h + 5.4); }
      else P.jupp(KV, p, q, t, g - 1.5, h - 1.5, g + top[i], h + top[i + 1], 0x6a6258);
    }
    for (let i = 0; i < n; i += 2) { const p = pt(i), q = pt(Math.min(n, i + 2)), g = maa(...p), h = maa(...q), c = Math.hypot(q[0] - p[0], q[1] - p[1]); K.kastR((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), c / 2, t / 2, Math.min(g, h) - 1.5, Math.max(g, h) + Math.min(H, 2.5), null, true); }
  };

  Koht({
    id: 'helme_linnus', nimi: 'Helme ordulinnus', x: 69085, z: 155808, a: 0, r: 165, kaugus: 700, etak: [507050, 503087, 540779], takso: [69015.0, 155868.0, 1.57],
    valis(K) {
      pildid(K); const P = Pliiats(K), maa = linnaM(K), o = K.o, G = () => K.G;
      for (let i = 0; i < MYYR.length - 1; i++) mur(K, P, maa, MYYR[i], MYYR[i + 1], KORG[i], 1.6, 11 + i * 7);
      for (const [pts, hh, sd] of [[[[-22, -7.7], [-11.7, -7.4], [-12, 2.7], [-22.4, 2.3]], [3, 1.2, 0, 1.6], 3], [[[7.4, -21.5], [18, -22.4], [19.4, -5.8], [8.8, -5]], [1.4, 7, 2.2, 0], 9], [[[1.5, 60], [-4.6, 48.8], [14.4, 38.6], [20.5, 50]], [2.4, 1, 0, 1.3], 17]]) for (let i = 0; i < 4; i++) if (hh[i]) mur(K, P, maa, pts[i], pts[(i + 1) % 4], hh[i], 1, sd + i);
      for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 6 + i * 13 % 14, x = Math.sin(a) * d * .9 - 2, z = Math.cos(a) * d * 1.6 - 10, q = .3 + i % 4 * .15; K.kastR(x, z, a, q, q * .7, maa(x, z) - .3, maa(x, z) + q * .7, K.mat(i % 3 ? 0x8d857a : 0x9a5a42)); }
      const silt = (x, z, ry, t, w = 2.2) => { const y = maa(x, z); for (const q of [-1, 1]) K.box(x + Math.cos(ry) * q * w / 2 * .8 - .06, y - .3, z - Math.sin(ry) * q * w / 2 * .8 - .06, x + Math.cos(ry) * q * w / 2 * .8 + .06, y + 1.1, z - Math.sin(ry) * q * w / 2 * .8 + .06, K.mat(TU), false); const s = K.silt(t, w, .9, { bg: '#e8dcc0', fg: '#4a2a18' }); s.position.set(x, y + 1.45, z); s.rotation.y = ry; return y; };
      { const y = silt(-6, 22, 0, 'HELME ORDULINNUS\n14. sajand'); K.tegu({ id: 'silt', x: -6, z: 23.3, y, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['ordu ehitas, rootslased lõhkusid', 'aknaaugud veel püsti', 'allpool on koopad. põhja poole']), 2.6); } }); }
      { const y = maa(3, 14); K.box(1.8, y + .4, 13.8, 4.2, y + .48, 14.3, K.mat(0x8a6038), false); for (const x of [2, 3.9]) K.box(x, y - .2, 13.85, x + .1, y + .4, 14.25, K.mat(TU), false); K.takista(1.8, y, 13.8, 4.2, y + .45, 14.3); K.iste(3, 14.05, 0, { h: .48, y }); }
      const gy = maa(-2, 18), giid = K.inimene({ x: -2, z: 18, y: gy, a: .2, nimi: 'giid Piret', pose: 'seisab', jutt: ['müür on vana, ära nõjatu', 'rahvajutt: neiu müüriti sisse. tasa', 'koopad on seal all põhja pool', 'allikas ravivat seitset häda', 'aknad on alles, klaasid läinud'], look: { top: 0x3a6a5a, hair: 0x7a3a1a, age: 35, female: 1 } });
      K.tegu({ id: 'myyr', x: -20, z: -18, y: maa(-20, -18), r: 2.5, label: 'Kuula müüri', fn: () => { const g = G(), n = o.myyr = (o.myyr || 0) + 1; g.say(g.P, ['...vaikus', 'tuul ulub aknas', 'keegi nagu küsis: kelle käes võtmed'][(n - 1) % 3], 2.8); if (n == 3) { g.hiljem?.(2.9, () => g.say(giid, 'see on see vana lugu. ära vasta', 2.8)); g.add(60, 'kuulasid Helme müüri'); } } });
      K.tegu({ id: 'kaja', x: 0, z: -40, y: maa(0, -40), r: 3, label: 'Hõika üle oru', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['ORDUMEISTER, ÕLLE', 'KUS MU VÕTMED ON', 'ROOTSLASED TULEVAD']), 2.2); g.hiljem?.(2.4, () => g.toast('...ed on... ed on...')); if (!o.hyyd) { o.hyyd = 1; g.add(40, 'hõikasid linnamäelt'); } } });
      K.tegu({ id: 'aare', x: 10, z: -13, y: maa(10, -13), r: 2, label: 'Tuhni varemetes', fn: () => { const g = G(), n = o.aare = (o.aare || 0) + 1; g.say(g.P, ['kivi', 'veel üks kivi', 'pudelikork aastast teadmata', 'ROOSTES NAEL. ajalugu'][Math.min(3, n - 1)], 2.2); if (n == 4) g.add(80, 'leidsid ordurüütli naela'); } });
      { const x = -12, z = -60, y = maa(x, z); K.mesh(new T.CylinderGeometry(.9, 1, .5, 12), K.mat(0x8d857a), x, y + .15, z); K.mesh(new T.CylinderGeometry(.7, .7, .04, 12), K.mat(0x5a8aa8, { emissive: 0x102a38 }), x, y + .41, z); K.ring(x, z, 1, y - .5, y + .6); silt(x + 2, z, 0, 'ARSTIALLIKAS\n7 häda vastu', 1.6);
        K.tegu({ id: 'allikas', x, z: z + 1.8, y: maa(x, z + 1.8), r: 1.5, label: 'Joo arstiallikast', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.varu?.elu?.ravi?.(10); g.say(g.P, K.pick(['seitsmest hädast kaks läks', 'külm nagu eksnaine', 'pohmell taganeb']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(70, 'jõid Helme arstiallikast'); } } }); }
      {
        const cx = -19, cz = -140, y = maa(cx + 1.5, cz), top = Math.max(5, maa(cx - 8, cz) - y + .8);
        for (let k = -7; k < 7; k++) { const z0 = cz + k * 1.6, z1 = z0 + 1.6, h = top * (1 - (k + .5) ** 2 / 75), d = Math.sin(k * 2.3) * .5, uks = k == -1 || k == 0, lo = uks ? y + 2.5 + (k ? 0 : .15) : Math.min(maa(cx + d, z0), maa(cx + d, z1)) - 1.5; P.jupp(LV, [cx + d - 1.5, z0], [cx + d - 1.5, z1], 3, lo, lo, y + h, y + h * (.92 + .08 * Math.sin(k)), 0x5a6a34); if (!uks) K.takista(cx + d - 3, y - 2, z0, cx + d, y + h, z1); }
        K.box(cx - 3.2, y - .5, cz - 1.7, cx - 2.6, y + 2.8, cz + 1.7, K.mat(0x1a0e0a)); P.jupp(LV, [cx - .6, cz - 2.2], [cx - .6, cz - 1.5], 1.6, y - 1, y - 1, y + 2.6, y + 2.8); P.jupp(LV, [cx - .6, cz + 1.5], [cx - .6, cz + 2.2], 1.6, y - 1, y - 1, y + 2.8, y + 2.6);
        K.uks(cx - 1, cz, H2, { to: 'koobas', label: 'Astu koopasse', w: 2.2, y });
        const sy = silt(cx + 3, cz + 4.5, H2, 'PÕRGU KOOPAD'); K.tegu({ id: 'koopasilt', x: cx + 4.2, z: cz + 4.5, y: sy, label: 'Loe koopa silti', fn: () => { const g = G(); g.say(g.P, K.pick(['liivakivi, ära kraabi', 'vesi uuristas, inimesed süvendasid', 'põrgu on siit vasakul']), 2.6); } });
      }
      P.lopp();
    },
    kauge(K) { const h = (x, z) => World.ground(69085 + x, 155808 + z) - K.g.position.y; for (const i of [2, 5, 8, 10]) { const [ax, az] = MYYR[i], [bx, bz] = MYYR[i + 1], y = h((ax + bx) / 2, (az + bz) / 2), m = K.mesh(new T.BoxGeometry(Math.hypot(bx - ax, bz - az), KORG[i] * .8 + 1, 1.6), K.mat(0x8d857a), (ax + bx) / 2, y + KORG[i] * .4 - .5, (az + bz) / 2); m.rotation.y = Math.atan2(az - bz, bx - ax); } },
    sees: {
      koobas: { h: 3.4, auk: false, valgus: { taevas: 0xffc890, maa: 0x3a1a10 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        koobas(K, P, [[-20, -143.2], [-20, -136.8], [-25, -135.6], [-31, -136.4], [-33, -139], [-33, -141], [-32, -144.6], [-27, -145.2], [-23, -143.8]]);
        P.lopp();
        K.uks(-20.1, -140, -H2, { to: null, label: 'Mine õue', w: 1.6 }); K.uks(-32.9, -140, H2, { to: 'porgu', label: 'Mine sügavamale', w: 1.4 });
        const kyynal = (x, z, y) => { K.mesh(K.cyl(.035, .035, .18, 6), K.mat(VA), x, y + .09, z); K.mesh(new T.ConeGeometry(.03, .1, 5), K.mat(0xffc860, { emissive: 0xd08020 }), x, y + .24, z); };
        K.box(-28.6, 0, -144.9, -26.4, .45, -143.9, K.mat(0x9a5a34)); K.iste(-27.5, -144.3, 0, { h: .46 }); kyynal(-28.3, -144.4, .45); kyynal(-24, -136.3, 0); kyynal(-30, -136.7, 0);
        for (let i = 0; i < 7; i++) { const x = -30 + i * 1.3, z = -141 + (i * 5 % 7 - 3) * .8; if (Math.abs(z + 140) > 1) K.mesh(new T.ConeGeometry(.12, .4 + i % 3 * .2, 5), K.mat(0xa8603a), x, 3.2 - i % 3 * .1, z).rotation.x = PI; }
        K.valgus(-24, 2.2, -140, 0xffb060, 7, 9); K.valgus(-30, 2.2, -140, 0xff9050, 6, 8);
        const matkaja = K.inimene({ x: -25.6, z: -136.8, a: 2.6, nimi: 'matkaja Tõnu', pose: 'seisab', jutt: ['siin on aasta läbi jahe', 'lambi patarei sai läbi', 'liivakivi pudeneb krae vahele', 'sügavamal keegi naerab', 'ma ootan naist. kolmandat päeva'], look: { top: 0x4a6a2a, hair: 0x5a4a3a, age: 44 } });
        K.tegu({ id: 'nimi', x: -30, z: -143, r: 1.8, label: 'Kraabi seina nime', fn: () => { const g = G(), n = o.nimi = (o.nimi || 0) + 1; g.say(g.P, ['K... A... K... ei', 'sein ütleb: ära', 'olgu, ei kraabi'][Math.min(2, n - 1)], 2.2); if (n == 3) g.add(50, 'jätsid liivakivi rahule'); g.hiljem?.(2.3, () => g.say(matkaja, 'koobas mäletab niigi', 2.2)); } });
        K.tegu({ id: 'kaja', x: -26, z: -140, r: 2, label: 'Proovi kaja', fn: () => { const g = G(); g.say(g.P, 'HALLOO', 1.4); g.hiljem?.(1.5, () => g.toast(K.pick(['halloo... loo... oo', 'halloo... MIS V', 'halloo... mine koju']))); if (!o.kaja) { o.kaja = 1; g.add(30, 'proovisid koopa kaja'); } } });
      } },
      porgu: { h: 3.8, auk: false, valgus: { taevas: 0xff7040, maa: 0x2a0a08 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        koobas(K, P, [[-33, -141], [-33, -139], [-35, -135], [-40, -133.5], [-45, -135], [-46.5, -140], [-44, -145.5], [-38, -146], [-34.5, -143]]);
        P.lopp();
        K.uks(-33.1, -140, -H2, { to: 'koobas', label: 'Mine tagasi', w: 1.4 });
        for (let i = 0; i < 6; i++) { const a = i * PI / 3; K.mesh(new T.ConeGeometry(.14, .5 + i % 2 * .3, 5), K.mat(i % 2 ? 0xffa030 : 0xff5010, { emissive: 0xc03808 }), -42 + Math.sin(a) * .35, .25, -140 + Math.cos(a) * .35); }
        K.mesh(K.sph(.6, 12, 8), K.mat(0x1c1a1c), -42, 1, -140); K.mesh(new T.TorusGeometry(.5, .07, 6, 14), K.mat(0x2a282a), -42, 1.45, -140).rotation.x = H2; K.ring(-42, -140, .75, 0, 1.6);
        K.asi('tynn', -38, -144.6, 0); K.box(-44.5, 0, -137, -43.5, .45, -135.8, K.mat(0x7a3a24)); K.iste(-44, -136.4, H2 + .5, { h: .46 });
        K.valgus(-42, 1.2, -140, 0xff6020, 9, 9); K.valgus(-36, 2.6, -138, 0xff9050, 4, 7);
        const sarv = K.inimene({ x: -40.6, z: -137.6, a: 2.2, nimi: 'sarvedega mees', pose: 'seisab', jutt: ['tere tulemast. siin on soe', 'ma olen ainult sesoonne töötaja', 'hinge ei võta, võtan sularaha', 'kes katlasse tahab', 'ülemus on puhkusel'], look: { top: 0x8a1a12, hair: 0x14100e, age: 50 } });
        for (const q of [-.14, .14]) { const s = K.mesh(new T.ConeGeometry(.05, .24, 6), K.mat(VA), -40.6 + q, 1.86, -137.6); s.rotation.z = -q * 3; }
        K.tegu({ id: 'katel', x: -41.6, z: -141.6, r: 1.6, label: 'Sega katelt', fn: () => { const g = G(), n = o.katel = (o.katel || 0) + 1; g.say(g.P, K.pick(['hernesupp. põrgus', 'midagi mulksus vastu', 'lõhnab nagu Kaki sokid']), 2.4); if (n == 1) g.add(60, 'segasid põrgukatelt'); } });
        K.tegu({ id: 'olu', x: -38, z: -143.4, r: 1.5, label: 'Joo põrgu õlut', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.say(g.P, K.pick(['soe õlu. see ongi põrgu', 'kurat, tegelt hea', 'kirvendab']), 2.4); if (!o.olu) { o.olu = 1; g.add(66, 'jõid põrgus õlut'); } } });
        K.tegu({ id: 'diil', x: -39.6, z: -138.4, r: 1.5, label: 'Paku hinge', fn: () => { const g = G(), n = o.diil = (o.diil || 0) + 1; g.say(g.P, 'mis hinge eest saab', 2); g.hiljem?.(2.1, () => g.say(sarv, ['kaks õlut', 'sinu omale pool õlut', 'ei, see on juba kasutatud'][(n - 1) % 3], 2.6)); if (n == 3) g.add(77, 'kauplesid vanapaganaga'); } });
      } }
    }, tapp: []
  });
  function koobas(K, P, pts) {
    const xs = pts.map(q => q[0]), zs = pts.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, H = 3.4;
    K.box(x0, -.2, z0, x1, 0, z1, K.mat(0x8a5a3a), false); K.pind(x0, z0, x1, z1); K.box(x0, H, z0, x1, H + .2, z1, K.mat(0x6a3220), false);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 1.6), at = k => { const t = k / n, w = k % n ? (k % 2 ? .18 : -.12) : 0; let nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; return [a[0] + (b[0] - a[0]) * t + nx * w, a[1] + (b[1] - a[1]) * t + nz * w]; };
      for (let k = 0; k < n; k++) { const p = at(k), q = at(k + 1); P.nel(LV, [p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], H, q[1]], [p[0], H, p[1]]); P.nel(LV, [q[0], 0, q[1]], [p[0], 0, p[1]], [p[0], H, p[1]], [q[0], H, q[1]]); K.kastR((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, .2, 0, H, null, true); }
    }
  }
}
