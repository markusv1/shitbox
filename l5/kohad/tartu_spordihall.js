// A. Le Kukk sports hall in Annelinn on Ihaste tee: a long grey metal box with a red band, a curved roof over the court and a glass entrance; inside a foyer with a buffet and the basketball hall where the town shouts. Frame: the middle of the house, +z the front with the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1, u) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lagi(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      porand(m, x0, z0, x1, z1, y, u) { nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], u); },
      silt(m, x, y, z, w, h, a, u) { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; sein(m, x - c, z - s, x + c, z + s, y, y + h, u); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const atlas = (K, joon) => { const m = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }; F('#fff', 0, 0, 512, 512); joon(g, F, t); }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), heli = (K, n) => K.G.fx?.(n), hiljem = (K, s, f) => K.G.hiljem(s, f);
  const tuba = (K, P, x0, z0, x1, z1, y, h, sm, pm, lm) => {
    K.pind(x0, z0, x1, z1, y); P.porand(pm, x0, z0, x1, z1, y); if (lm != null) P.lagi(lm, x0, z0, x1, z1, y + h);
    P.sein(sm, x0, z0, x1, z0, y, y + h); P.sein(sm, x1, z1, x0, z1, y, y + h); P.sein(sm, x0, z1, x0, z0, y, y + h); P.sein(sm, x1, z0, x1, z1, y, y + h);
    K.takista(x0 - .4, y - 1, z0 - .4, x1 + .4, y + h, z0); K.takista(x0 - .4, y - 1, z1, x1 + .4, y + h, z1 + .4); K.takista(x0 - .4, y - 1, z0, x0, y + h, z1); K.takista(x1, y - 1, z0, x1 + .4, y + h, z1);
  };
  const hulknurk = (K, P, J, y0, y1, sein, seinad = true) => {
    let A = 0; for (let i = 0; i < J.length; i++) { const [x0, z0] = J[i], [x1, z1] = J[(i + 1) % J.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < J.length; i++) { let a = J[i], b = J[(i + 1) % J.length]; if (A > 0) [a, b] = [b, a]; sein(a, b, Math.hypot(b[0] - a[0], b[1] - a[1]), i); if (seinad) K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, .2, y0, y1, null); }
  };
  const katus = (P, J, y, m) => { for (const t of T.ShapeUtils.triangulateShape(J.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [J[i][0], y, J[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const maapind = (K, x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
  const J = [[41.7, -24.4], [41.5, -10.8], [47.7, -10.9], [47.6, 12.2], [42.2, 12.3], [42, 21.2], [-43.5, 21.1], [-43.5, 12.4], [-61.5, 12.4], [-61.7, -10.1], [-25.9, -10.1], [-25.9, -24.4]];
  let MT;
  const pildid = K => MT ||= atlas(K, (g, F, t) => {
    F('#c4cbd0', 0, 0, 256, 256); for (let x = 0; x < 256; x += 16) { F('#adb6bd', x, 0, 5, 256); F('#dde2e5', x + 5, 0, 3, 256); } F('#8f99a1', 0, 126, 256, 4);
    F('#2b4354', 256, 0, 256, 256); for (let i = 0; i < 4; i++) { F('rgba(200,230,255,.28)', 262 + i * 64, 6, 20, 244); F('#e4e8ea', 256 + i * 64, 0, 6, 256); } F('#e4e8ea', 256, 0, 256, 8); F('#e4e8ea', 256, 120, 256, 7);
    F('#b3222c', 0, 256, 512, 64); t(256, 290, 490, 'A. LE KUKK SPORDIMAJA', 40, '#fff6e0');
    F('#1c2430', 0, 320, 256, 64); t(128, 340, 240, 'TARTU 71  KÜLALISED 68', 20, '#ffb030'); t(128, 367, 240, 'veerand 4   0:12', 20, '#ff6040');
    F('#f4f0e6', 256, 320, 128, 96); t(320, 344, 120, 'PUHVET', 28, '#b3222c'); t(320, 372, 120, 'viiner 3 €', 18, '#222'); t(320, 396, 120, 'õlu 4 €', 18, '#222');
    F('#20364a', 384, 320, 128, 96); t(448, 352, 120, 'PILETID', 28, '#fff'); t(448, 388, 120, '8 €', 28, '#ffd040');
    F('#b3222c', 0, 384, 256, 64); t(128, 418, 240, 'TAR-TU! TAR-TU!', 34, '#fff');
    F('#1e3a5a', 256, 432, 256, 64); t(384, 466, 240, 'SAAL', 36, '#fff');
  });
  const U = { plekk: uv(2, 2, 252, 252), klaas: uv(258, 2, 252, 252), silt: uv(0, 256, 512, 64), tablo: uv(0, 320, 256, 64), puhvet: uv(256, 320, 128, 96), pilet: uv(384, 320, 128, 96), tartu: uv(0, 384, 256, 64), saal: uv(256, 432, 256, 64) };
  const kere = (K, P, lahe) => {
    hulknurk(K, P, J, -3, 14, (a, b, L) => {
      const n = Math.max(1, Math.round(L / (lahe ? 7 : 40))), h = a[0] < -26 && b[0] < -26 || a[0] < -40 && b[0] < -40 ? 9 : 14, f = t => [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n];
      for (let k = 0; k < n; k++) { const p = f(k), q = f(k + 1), ees = p[1] > 21 && q[1] > 21 && Math.abs((p[0] + q[0]) / 2) < 22; P.sein(0x5a646c, ...p, ...q, -3, .6); P.sein(MT, ...p, ...q, .6, ees ? 6.4 : h - 2.2, ees ? U.klaas : U.plekk); if (ees) P.sein(MT, ...p, ...q, 6.4, h - 2.2, U.plekk); P.sein(0xb3222c, ...p, ...q, h - 2.2, h - 1.2); P.sein(0xd8dde0, ...p, ...q, h - 1.2, h); }
    }, lahe);
    katus(P, [J[0], J[1], J[2], J[3], J[4], J[5], J[6], J[7], [-25.9, 12.4], J[10], J[11]], 13.6, 0x6e767c);
    katus(P, [[-25.9, 12.4], J[8], J[9], J[10]], 8.8, 0x6e767c);
    for (const x of [-25.9]) P.sein(0x9aa4ac, x, -10.1, x, 12.4, 8.8, 14);
    const n = lahe ? 10 : 5, p = (i, x) => [x, 13.6 + Math.sin(i / n * PI) * 3.4, 2 - Math.cos(i / n * PI) * 19];
    for (let i = 0; i < n; i++) { P.nel(0xaab4bc, p(i + 1, -24), p(i + 1, 40), p(i, 40), p(i, -24)); P.kolm(0xc4cbd0, [40, 13.6, 2], p(i + 1, 40), p(i, 40)); P.kolm(0xc4cbd0, [-24, 13.6, 2], p(i, -24), p(i + 1, -24)); }
    P.silt(MT, 0, 7.4, 21.35, 30, 3.75, 0, U.silt); P.silt(MT, -61.9, 5, 1, 18, 2.25, -H2, U.silt);
  };
  const Kv = 0x8a1c24;
  Koht({
    id: 'tartu_spordihall', nimi: 'A. Le Kukk spordimaja', x: 118992, z: 114600, a: 2.2515, r: 70, kaugus: 450, etak: [5691437], takso: [119027, 114585, -1.85],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(K, P, 1);
      const u = maapind(K, 0, 23);
      P.silt(MT, -2.2, u, 21.3, 2.1, 3, 0, U.klaas); P.silt(MT, 2.2, u, 21.3, 2.1, 3, 0, U.klaas); P.silt(MT, 0, u, 21.32, 2.2, 3.2, 0, U.klaas);
      P.kast(0xb3222c, -6, u + 3.6, 21.2, 6, u + 4, 24.5); for (const x of [-5.6, 5.6]) { P.toru(0xc4ccd2, x, u - .4, 24.2, .1, .1, 4.1, 6); K.ring(x, 24.2, .14, u - 1, u + 3); }
      P.silt(MT, -9, u + 1.2, 21.3, 2.4, 1.8, 0, U.pilet);
      for (const x of [11, 14, 17]) { P.toru(0xd8dde0, x, u - .3, 24, .05, .05, 8, 5); P.kast(x == 14 ? 0x2a5ab0 : 0xb3222c, x + .05, u + 5.6, 23.98, x + 1.5, u + 7.4, 24.02); K.ring(x, 24, .1, u - 1, u + 3); }
      const bx = -15, bz = 27, bu = maapind(K, bx, bz); P.toru(0x3a3f46, bx, bu - .3, bz, .1, .1, 3.6, 6); P.kast(0xf4f4f0, bx - .8, bu + 2.9, bz + .02, bx + .8, bu + 3.9, bz + .1); P.toru(0xe86020, bx, bu + 3, bz + .35, .24, .24, .04, 10); K.ring(bx, bz, .15, bu - 1, bu + 3);
      P.lopp();
      K.tegu({ id: 'tanavakorv', x: bx, z: bz + 2.4, y: bu, r: 1.6, label: 'Viska õues korvi', fn: () => { heli(K, 'hit'); const ok = K.rnd() < .4; mine(K, ok ? 'puhas võrk!' : K.pick(['rõngas ütles ei', 'tuul viis ära', 'pall läks parklasse'])); if (ok) punkt(K, 25, 'tabasid õues korvi'); } });
      K.uks(0, 21.4, 0, { to: 'fuajee', label: 'Mine sisse', y: u, w: 3 });
      K.inimene({ x: 8, z: 25, y: maapind(K, 8, 25), a: -.4, nimi: 'salliga fänn', pose: 'seisab', jutt: ['täna võidame, ma tunnen', 'hääl on juba läinud', 'sall on pesemata, toob õnne', 'piletit mul pole veel'], look: { top: 0xb3222c, age: 34 } });
    },
    kauge(K) { pildid(K); const P = Pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 4.5, valgus: { taevas: 0xffffff, maa: 0x8a8a90 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o;
        tuba(K, P, -16, 9, 16, 21, 0, 4.5, 0xd8d4cc, 0x8a8e94, 0xf0f0ee);
        P.kast(0xb3222c, -16, 3.6, 9.02, 16, 4.1, 9.1);
        for (const x of [-1.6, 0, 1.5]) P.kast(0xc4ccd2, x, 0, 20.97, x + .1, x ? 2.8 : .02, 21); P.kast(0xc4ccd2, -1.6, 2.8, 20.97, 1.6, 2.95, 21); K.uks(0, 21, PI, { to: null, label: 'Mine välja', w: 3 });
        P.silt(MT, 0, 0, 9.005, 3.4, 3, 0, U.klaas); P.silt(MT, 0, 3.05, 9.06, 3, .75, 0, U.saal); K.uks(0, 9, 0, { to: 'saal', label: 'Mine saali', w: 2.6 });
        P.kast(0x6a4222, -14.2, 0, 12, -13.4, 1.05, 17); P.kast(0xd8d0c0, -13.5, 1.05, 11.9, -13.3, 1.12, 17.1); K.takista(-16, 0, 12, -13.3, 1.3, 17);
        P.silt(MT, -15.95, 2, 14.5, 3, 2.25, H2, U.puhvet);
        for (let i = 0; i < 5; i++) { P.toru(0xc87048, -14.1, 1.12, 12.5 + i * .35, .05, .05, .3, 6); P.toru(0xf0b030, -13.7, 1.12, 14.5 + i * .4, .07, .06, .18, 7); }
        K.inimene({ x: -14.65, z: 15, a: H2, nimi: 'puhvetitädi', pose: 'seisab', jutt: ['viiner on kuum, ettevaatust', 'vaheajal on järjekord kilomeeter', 'sinep on otsas, ketšupit on', 'kaotuse järel müüb õlu paremini'], look: { woman: 1, age: 55, top: 0xf4f0e6 } });
        K.tegu({ id: 'viiner', x: -12.4, z: 13, label: 'Osta viiner, 3 €', fn: () => { if (!K.G.maksa(3)) return mine(K, 'raha pole, nuusutan niisama'); heli(K, 'cash'); heli(K, 'gulp'); punkt(K, 20, 'sõid spordihalli viineri'); mine(K, 'maitses nagu võit'); } });
        K.tegu({ id: 'olu', x: -12.4, z: 16, label: 'Osta õlu, 4 €', fn: () => { if (!K.G.maksa(4)) return mine(K, 'õlu jääb unistuseks'); K.G.take('beer'); heli(K, 'cash'); } });
        P.kast(0x20364a, 12, 0, 12, 14, 1.1, 14.4); K.takista(12, 0, 12, 14, 1.4, 14.4); P.silt(MT, 11.98, 2.2, 13.2, 2.2, 1.65, -H2, U.pilet);
        K.inimene({ x: 15, z: 13.2, a: -H2, nimi: 'piletimüüja', pose: 'seisab', jutt: ['istekoht või seisukoht', 'sõbrahinda meil pole', 'käepaela ära söö'], look: { age: 27, top: 0x20364a } });
        K.tegu({ id: 'pilet', x: 10.8, z: 13.2, label: () => o.pilet ? 'Näita piletit' : 'Osta pilet, 8 €', fn: () => { if (o.pilet) return mine(K, 'siin, natuke kortsus'); if (!K.G.maksa(8)) return mine(K, 'piilun ukse vahelt'); o.pilet = 1; heli(K, 'cash'); punkt(K, 50, 'ostsid korvpallipileti'); } });
        P.kast(0x8a5a2a, 8, 0, 20, 12, 2.2, 20.9); K.takista(8, 0, 20, 12, 2.2, 21); for (let i = 0; i < 6; i++) P.toru(i % 2 ? 0xd8a030 : 0xc4ccd2, 8.4 + i * .65, 2.2, 20.4, .1, .22, .5, 8);
        K.tegu({ id: 'karikad', x: 10, z: 18.8, label: 'Vaata karikaid', fn: () => { mine(K, K.pick(['see üks on vist vaas', 'kuld on tuhmiks läinud', 'mul oli ka kord diplom'])); if (!o.karikad) { o.karikad = 1; punkt(K, 15, 'uurisid karikakappi'); } } });
        for (const x of [-8, -5]) { K.asi('pink', x, 20.3, PI); K.iste(x, 20.3, PI, { h: .45 }); }
        P.lopp(); K.valgus(-8, 4, 15, 0xfff4e0, 10, 14); K.valgus(8, 4, 15, 0xfff4e0, 10, 14);
      } },
      saal: { h: 11, valgus: { taevas: 0xffffff, maa: 0x9a8a7a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, cx = 2, cz = -5;
        tuba(K, P, -22, -23, 28, 9, 0, 11, 0xb8bcc2, 0x7a7e86, 0x3a4048);
        for (let x = -18; x < 28; x += 8) P.kast(0x8a949c, x, 10.3, -23, x + .4, 10.9, 9);
        for (let x = -16; x < 26; x += 8) for (const z of [-12, 1]) P.lagi(new T.MeshBasicMaterial({ color: 0xfff8e8 }), x, z, x + 2.4, z + .6, 10.98);
        const laud = (c, x0, z0, x1, z1, y = .01) => P.porand(c, x0, z0, x1, z1, y);
        laud(0xc88a48, cx - 15, cz - 8.5, cx + 15, cz + 8.5);
        const joon = (x0, z0, x1, z1) => laud(0xf8f4ec, x0, z0, x1, z1, .02);
        for (const s of [-1, 1]) { joon(cx - 14, cz + s * 7.5 - .04, cx + 14, cz + s * 7.5 + .04); joon(cx + s * 14 - .04, cz - 7.5, cx + s * 14 + .04, cz + 7.5); laud(0xb3222c, s < 0 ? cx - 14 : cx + 8.2, cz - 2.45, s < 0 ? cx - 8.2 : cx + 14, cz + 2.45, .015); }
        joon(cx - .04, cz - 7.5, cx + .04, cz + 7.5);
        for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, b = (i + 1) / 20 * TAU, q = (r, t) => [cx + Math.sin(t) * r, .025, cz + Math.cos(t) * r]; P.nel(0xf8f4ec, q(1.7, a), q(1.8, a), q(1.8, b), q(1.7, b)); }
        for (const s of [-1, 1]) { const x = cx + s * 13.4; P.toru(0x3a3f46, cx + s * 15.2, 0, cz, .15, .15, 3.4, 8); K.ring(cx + s * 15.2, cz, .25, 0, 3.4); P.kast(0x3a3f46, Math.min(x, cx + s * 15.2), 3.2, cz - .08, Math.max(x, cx + s * 15.2), 3.36, cz + .08); P.kast(0xf4f8fa, x - .05, 2.95, cz - .9, x + .05, 4, cz + .9); P.kast(0xb3222c, x - s * .07 - .01, 3.05, cz - .3, x - s * .07 + .01, 3.5, cz + .3); const rx = x - s * .4; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; P.kast(0xe86020, rx + Math.cos(a) * .25 - .05, 3.05, cz + Math.sin(a) * .25 - .05, rx + Math.cos(a) * .25 + .05, 3.09, cz + Math.sin(a) * .25 + .05); } P.toru(0xe8e8e8, rx, 2.65, cz, .14, .23, .4, 8); }
        let r = 3; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, VARV = [0xb3222c, 0xb3222c, 0x2a5ab0, 0xf4f4f0, 0x3a3f46, 0xd8a030, 0x3a7a4a];
        for (let k = 0; k < 4; k++) { const z = -17.2 - k * 1.3, y = .45 + k * .7; P.kast(0x6a7078, -20, 0, z - 1.3, 26, y, z); for (let x = -19; x < 25.5; x += 1.15) if (rnd() > .18 && !(k < 1 && Math.abs(x - 2) < 2.5)) { const c = VARV[rnd() * VARV.length | 0], xx = x + rnd() * .3; P.kast(c, xx - .25, y, z - .9, xx + .25, y + .75, z - .55); P.toru(0xe0b090, xx, y + .75, z - .72, .17, .14, .34, 6); if (rnd() > .7) P.kast(c, xx - .45, y + .5, z - .8, xx - .3, y + 1.3, z - .65); } }
        K.takista(-20, 0, -23, 26, 3.5, -17.2);
        P.silt(MT, cx - 10, 4.6, -22.95, 9, 2.25, 0, U.tartu); P.silt(MT, cx + 12, 4.6, -22.95, 9, 2.25, 0, U.tartu); P.silt(MT, cx, 7, -22.95, 10, 2.5, 0, U.tablo);
        P.silt(MT, -21.95, 4, -5, 8, 2, H2, U.tablo);
        for (const x of [-1.4, 1.3]) P.kast(0xc4ccd2, cx + x, 0, 8.97, cx + x + .1, 2.8, 9); P.kast(0xc4ccd2, cx - 1.4, 2.8, 8.97, cx + 1.4, 2.95, 9); P.silt(MT, cx - 2, 3.05, 8.95, 3, .75, PI, U.saal); K.uks(cx, 9, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.6 });
        for (const x of [-12, -8, 12, 16]) { K.asi('pink', x, 5.4, PI); }
        K.iste(-8, 5.4, PI, { h: .45 }); K.iste(12, 5.4, PI, { h: .45 });
        const pall = new T.Mesh(new T.SphereGeometry(.13, 10, 8), K.mat(0xe07020)); K.g.add(pall); K.lahti(pall); pall.position.set(cx + 8, .13, cz);
        let lend = null, kara = 0;
        const karje = (tekst) => { kara = 2.5; heli(K, 'cheer'); K.G.toast(tekst); };
        K.tick((dt, t) => {
          if (lend) { lend.t += dt; const k = Math.min(1, lend.t / 1.2); pall.position.set(lend.x + (lend.tx - lend.x) * k, lend.y + (lend.ty - lend.y) * k + Math.sin(k * PI) * 1.8, lend.z + (lend.tz - lend.z) * k); if (k >= 1) { const q = lend; lend = null; pall.position.set(q.tx - 1, .13, cz + 1); q.done(); } }
          kara -= dt; if (kara < -14) karje(K.pick(['TAR-TU! TAR-TU!', 'KAITSE! KAITSE!', 'KOHTUNIK, PRILLID!', 'VEEL ÜKS!']));
        });
        K.tegu({ id: 'vise', x: cx + 8, z: cz, r: 2.2, on: () => !lend, label: 'Viska vabavise', fn: () => { const ok = K.rnd() < .55, c = K.G.P.p; heli(K, 'hit'); lend = { t: 0, x: cx + 8, y: 2, z: cz, tx: cx + 13 + (ok ? 0 : .35), ty: 3.1, tz: cz, done: () => { if (ok) { o.korve = (o.korve || 0) + 1; punkt(K, 40, 'viskasid korvi'); karje('KORV!'); if (o.korve == 3) { punkt(K, 100, 'kolm korvi, linn hullub'); mine(K, 'mind võetakse meeskonda'); } } else { heli(K, 'clank'); mine(K, K.pick(['rõngast välja', 'õhupall, häbi', 'kõik vaatasid, super'])); } } }; } });
        K.tegu({ id: 'karju', x: cx, z: -15, r: 3, label: 'Karju kaasa', fn: () => { mine(K, K.pick(['TARTUUUU', 'LASE NÜÜD', 'MIS SA TEED'])); karje('TAR-TU! TAR-TU!'); if (!o.karje) { o.karje = 1; punkt(K, 30, 'karjusid hääle ära'); } } });
        K.tegu({ id: 'trumm', x: -17.6, z: -14, r: 2.2, label: 'Löö trummi', fn: () => { heli(K, 'hit'); karje('BUM BUM TAR-TU'); mine(K, 'rütm on minu teha'); } });
        P.toru(0xf4f4f0, -18, .3, -15.4, .55, .55, .6, 12); P.toru(0xb3222c, -18, .4, -15.4, .58, .58, .4, 12); K.ring(-18, -15.4, .6, 0, 1.1);
        K.inimene({ x: -16.5, z: -15.5, a: .4, nimi: 'trummimees', pose: 'seisab', jutt: ['kolmas veerand on minu', 'käed on villis', 'naabrid tunnevad mind'], look: { top: 0xb3222c, age: 40, belly: 1.3 } });
        K.inimene({ x: cx, z: cz + 9.6, a: PI, nimi: 'treener', pose: 'seisab', jutt: ['KAITSESSE TAGASI', 'võta aeg maha', 'ma olen rahulik. TÄIESTI'], look: { top: 0x22262c, age: 52 } });
        const mang = [[0xb3222c, -5, -2], [0x2a5ab0, -2, -8], [0xb3222c, 6, -9], [0x2a5ab0, 9, -1]].map(([c, x, z], i) => { const m = K.inimene({ x: cx + x, z: z, a: 0, nimi: 'mängija ' + (i + 4), pose: 'seisab', jutt: [K.pick(['söötu küsi', 'ära jää ette', 'põlv annab tunda', 'vaheaeg, palun'])], look: { top: c, age: 24 } }); return { m, x: cx + x, z, i }; });
        K.tick((dt, t) => { for (const q of mang) { const g = q.m.g, x = q.x + Math.sin(t * .6 + q.i * 2) * 2.5, z = q.z + Math.cos(t * .45 + q.i) * 2; g.rotation.y = Math.atan2(x - g.position.x, z - g.position.z) || 0; g.position.set(x, Math.abs(Math.sin(t * 6 + q.i)) * .05, z); const w = K.g.localToWorld(new T.Vector3(x, 0, z)); q.m.p.set(w.x, w.y, w.z); } });
        P.lopp(); K.valgus(cx - 10, 9, cz, 0xfff4e0, 14, 30); K.valgus(cx + 10, 9, cz, 0xfff4e0, 14, 30);
      } }
    }, tapp: []
  });
}
