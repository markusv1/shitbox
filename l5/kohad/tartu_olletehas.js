// The old red brick brewery of Tartu, here "A. Le Kukk": the round malt tower of 1898 with the beer museum and the long brewhouse; inside the kettle hall, the malt floor and the tasting cellar. Frame: the malt house, +z out of the museum door (south-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LINNAS = [[10.4, 1.5], [10.3, 23.7], [-6.3, 23.6], [-6.5, 1.3], [-2.9, 1.2], [-2.9, -10.8], [10.9, -11.1], [10.9, 1.3]];
  const PRUUL = [[3.7, -111], [3.7, -65.1], [7.6, -65.1], [7.5, -59.8], [10.2, -59.7], [10.2, -45.4], [6.6, -45.3], [6.7, -13.7], [-7.7, -13.8], [-7.7, -45.3], [-14.3, -45.4], [-14.3, -59.8], [-11.8, -59.9], [-11.9, -73.6], [-14.5, -73.6], [-14.4, -110.9]];
  const TX = -1, TZ = -5, TR = 6.6;
  const Pen = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      silt(m, u, x, y, z, a, w, h) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c, y + j, z - i * s]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { nimi: cell(0, 0, 512, 80), muus: cell(0, 80, 384, 48), aken: cell(384, 80, 96, 192), uks: cell(0, 128, 128, 176), sildid: [0, 1, 2].map(i => cell(128, 128 + i * 56, 224, 56)), maal: cell(0, 304, 512, 208) };
  let MA, MS;
  const pildid = K => {
    if (MA) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(256, 256, g => {
      g.fillStyle = '#c9b4a0'; g.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 24; j++) for (let i = -1; i < 9; i++) { const q = r() * 30 - 15 | 0; g.fillStyle = `rgb(${158 + q},${62 + q / 2 | 0},${44 + q / 3 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 10.67 + 1, 30, 9); }
    });
    MA.map.wrapS = MA.map.wrapT = T.RepeatWrapping;
    MS = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#1e3a2a', 0, 0, 512, 80); t('A. LE KUKK · 1898', 256, 42, 490, 54, '#f0d890'); F('#3a2418', 0, 80, 384, 48); t('ÕLLEMUUSEUM', 192, 105, 370, 34, '#f4e6c0');
      F('#9e3e2c', 384, 80, 96, 192); g.fillStyle = '#e4d3b4'; g.beginPath(); g.arc(432, 126, 44, PI, 0); g.rect(388, 126, 88, 140); g.fill(); g.fillStyle = '#2c3c46'; g.beginPath(); g.arc(432, 126, 34, PI, 0); g.rect(398, 126, 68, 128); g.fill(); F('#e4d3b4', 430, 92, 4, 162); for (const y of [126, 170, 212]) F('#e4d3b4', 398, y, 68, 4);
      F('#4a2c18', 0, 128, 128, 176); for (let x = 8; x < 128; x += 20) F('#35200f', x, 128, 2, 176); F('#222', 62, 128, 4, 176); F('#c9a24a', 50, 218, 8, 8); F('#c9a24a', 70, 218, 8, 8);
      [['HUMAL', '#2a5a30'], ['LINNASED', '#8a5a1a'], ['KELDER', '#5a1a1a']].forEach(([q, c], i) => { F(c, 128, 128 + i * 56, 224, 56); t(q, 240, 157 + i * 56, 210, 32, '#fff0d0'); });
      F('#d8c49a', 0, 304, 512, 208); for (let i = 0; i < 40; i++) { const x = r() * 500, y = 430 + r() * 70; F('#c8a040', x, y, 3, 30); F('#e0bc50', x - 3, y - 8, 9, 10); }
      F('#8a3a26', 60, 370, 90, 90); g.fillStyle = '#8a3a26'; g.fillRect(150, 340, 46, 120); g.beginPath(); g.moveTo(146, 340); g.lineTo(173, 312); g.lineTo(200, 340); g.fill(); t('siin keedetakse õnne', 356, 360, 290, 30, '#5a2a14');
      F('#e8b030', 300, 390, 80, 90); F('#fff8e8', 296, 380, 88, 22); g.strokeStyle = '#e8b030'; g.lineWidth = 12; g.beginPath(); g.arc(386, 434, 24, -H2, H2); g.stroke();
    });
    MS.emissive = new T.Color(0xffffff); MS.emissiveMap = MS.map; MS.emissiveIntensity = .12;
  };
  const uv = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const katus = (P, pts, y, m) => { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const seinad = (K, P, pts, h, read, muu) => pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), nx = dz / L, nz = -dx / L, a = Math.atan2(nx, nz), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
    P.nel(MA, [q[0], -3, q[1]], [p[0], -3, p[1]], [p[0], h, p[1]], [q[0], h, q[1]], uv(0, -3 / 4, L / 4, h / 4));
    if (K) K.kastR(mx - nx * .3, mz - nz * .3, Math.atan2(-dz, dx), L / 2, .3, -4, h, null);
    if (L < 2.5) return;
    for (const y of [h - .5, muu || h * .5]) P.nel(0xd8c4a4, [q[0] + nx * .08, y, q[1] + nz * .08], [p[0] + nx * .08, y, p[1] + nz * .08], [p[0] + nx * .08, y + .35, p[1] + nz * .08], [q[0] + nx * .08, y + .35, q[1] + nz * .08]);
    const n = Math.floor(L / 3.6); for (let j = 0; j < n; j++) { const t = (j + .5) / n; for (const y of read) if (!(y < 3 && Math.abs(p[1] + dz * t - 23.6) < .5 && Math.abs(p[0] + dx * t - 2) < 4)) P.silt(MS, C.aken, p[0] + dx * t + nx * .06, y, p[1] + dz * t + nz * .06, a, 1.4, 2.6); }
  });
  const torn = (P, lahe) => {
    const n = lahe ? 20 : 10, ring = (r, y, t) => [TX + Math.sin(t) * r, y, TZ + Math.cos(t) * r], vöö = (m, r0, r1, y0, y1, uvs) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, u = TR * PI * 2 / 4 / n; P.nel(m, ring(r0, y0, a), ring(r0, y0, b), ring(r1, y1, b), ring(r1, y1, a), uvs && uv(i * u, y0 / 4, (i + 1) * u, y1 / 4)); } };
    vöö(MA, TR, TR - .4, -3, 29, 1); vöö(0xd8c4a4, TR + .15, TR + .15, 23.5, 24); vöö(MA, TR + .2, TR + .2, 29, 30.5, 1); vöö(0xd8c4a4, TR + .5, TR + .5, 30.5, 31); vöö(0x3a4a42, TR + .6, 1.3, 31, 34.4); vöö(0xd8c4a4, 1.1, 1.1, 34.4, 36.2); vöö(0x3a4a42, 1.6, 0, 36.2, 38);
    if (!lahe) return;
    vöö(0xb89c84, TR + .3, TR + .3, 28.6, 29);
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, c = ring(TR + .3, 31, a); P.kast(0x8a3a28, c[0] - .25, 31, c[2] - .25, c[0] + .25, 31.8, c[2] + .25); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + .2; for (const y of [5, 11, 17, 25]) { const r = TR - .4 * (y + 3) / 32 + .12, [x, , z] = ring(r, 0, a); P.silt(MS, C.aken, x, y, z, a, 1.3, 2.8); } }
  };
  const tuba = (K, P, x0, x1, z0, z1, h, sm, pm, lm) => {
    const u = (w, v) => uv(0, 0, w / 4, v / 4);
    P.nel(pm, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    P.nel(sm, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0], u(x1 - x0, h)); P.nel(sm, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1], u(x1 - x0, h)); P.nel(sm, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1], u(z1 - z0, h)); P.nel(sm, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0], u(z1 - z0, h));
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .5, 0, z0 - .5, x1 + .5, h, z0); K.takista(x0 - .5, 0, z1, x1 + .5, h, z1 + .5); K.takista(x0 - .5, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .5, h, z1);
  };
  const uks = (P, x, z, a) => P.silt(MS, C.uks, x, 0, z, a, 2.2, 3);
  const G = K => ({ say: (o, t, s = 2.4) => K.G.say(o, t, s), mina: (t, s = 2.4) => K.G.say(K.G.P, t, s), punkt: (n, t) => K.G.add(n, t), heli: n => K.G.fx?.(n), hiljem: (s, f) => K.G.hiljem(s, f), kord: (k, l) => { const i = K.o[k] = ((K.o[k] ?? -1) + 1) % l.length; return l[i]; }, suu: (x, y, z) => ({ p: K.g.localToWorld(new T.Vector3(x, y, z)) }) });

  Koht({
    id: 'tartu_olletehas', nimi: 'A. Le Kukk', x: 116297, z: 113112, a: .873, r: 115, kaugus: 420, etak: [5693323, 6979203], takso: [116343, 113166, -2.27],
    valis(K) {
      pildid(K); const P = Pen(K), g = G(K), maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      seinad(K, P, LINNAS, 21, [1.4, 6, 11.5, 16]); seinad(K, P, PRUUL, 17, [1.4, 6, 11.5]);
      katus(P, LINNAS, 21, 0x55585c); katus(P, PRUUL, 17, 0x55585c);
      torn(P, 1); K.ring(TX, TZ, TR, -4, 38);
      P.toru(MA, -2, 16, -88, 1.8, 1.2, 24, 10); P.toru(0x3a3430, -2, 40, -88, 1.35, 1.35, .8, 10);
      const y = maa(2, 24.5);
      P.silt(MS, C.uks, 2, y, 23.75, 0, 2.6, 3.4); P.silt(MS, C.muus, 2, y + 3.7, 23.8, 0, 6, .75); P.silt(MS, C.nimi, 2, 9.4, 23.85, 0, 13, 2);
      P.silt(MS, C.nimi, 6.85, 13.5, -30, H2, 20, 3.1);
      for (const x of [.4, 3.6]) { P.kast(0x2c2c30, x - .06, y + 2.6, 23.7, x + .06, y + 2.9, 24.2); P.toru(0xffd880, x, y + 2.25, 24.2, .16, .16, .35, 6); }
      for (const [x, z] of [[-4.6, 25], [-5.6, 26.2], [-4.4, 26.6]]) { const h = maa(x, z); P.toru(0x7a5230, x, h, z, .45, .55, .55, 9); P.toru(0x7a5230, x, h + .55, z, .55, .45, .55, 9); P.toru(0x34302c, x, h + .5, z, .57, .57, .1, 9); K.ring(x, z, .55, h - .5, h + 1.1); }
      P.lopp();
      K.uks(2, 23.8, 0, { to: 'muuseum', label: 'Astu õllemuuseumisse', w: 2.6, y });
      const v = K.inimene({ x: 7, y: maa(7, 26), z: 26, a: -.3, nimi: 'õuemees Priit', pose: 'seisab', look: { top: 0x1e4a2a, hair: 0x777777, age: 58 }, jutt: ['torn pidi olema kandiline, tuli ümar', 'tünne ei veereta, need on meie omad', 'sees on kuus korrust juttu', 'haise on linnased, mitte mina', 'muuseumis antakse lõpus maitsta'] });
      K.tegu({ id: 'torn', x: -7.6, z: 24, y: maa(-7.6, 24), r: 2.2, label: 'Nuusuta õhku', fn: () => { g.mina(g.kord('nina', ['täna keedetakse', 'linnased ja natuke Emajõge', 'ainult lõhnast saab promilli'])); g.punkt(20, 'nuusutasid tehast'); if (K.o.nina == 1) g.say(v, 'see on tasuta osa', 2.2); } });
    },
    kauge(K) { pildid(K); const P = Pen(K); seinad(null, P, LINNAS, 21, []); katus(P, LINNAS, 21, 0x55585c); seinad(null, P, [[6.7, -111], [6.7, -13.7], [-14.3, -13.7], [-14.3, -111]], 17, []); katus(P, [[6.7, -111], [6.7, -13.7], [-14.3, -13.7], [-14.3, -111]], 17, 0x55585c); torn(P, 0); P.lopp(); },
    sees: {
      muuseum: { h: 6, valgus: { taevas: 0xffeccc, maa: 0x7a5a40 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K), VASK = K.mat(0xc0723a, { emissive: 0x3a1a08 });
        tuba(K, P, -6, 10, 3, 23, 6, MA, 0x7a6658, 0x3a2a1e);
        uks(P, 2, 22.95, PI); K.uks(2, 22.4, PI, { to: null, label: 'Mine välja', w: 2.2 });
        uks(P, -5.95, 14, H2); P.silt(MS, C.sildid[1], -5.9, 3.2, 14, H2, 2.6, .65); K.uks(-5.4, 14, H2, { to: 'linnas', label: 'Mine linnaste põrandale', w: 2 });
        uks(P, 9.95, 14, -H2); P.silt(MS, C.sildid[2], 9.9, 3.2, 14, -H2, 2.6, .65); K.uks(9.4, 14, -H2, { to: 'kelder', label: 'Mine maitsmiskeldrisse', w: 2 });
        P.silt(MS, C.maal, 2, 2, 3.05, 0, 10, 4);
        for (const x of [-2.6, 6.6]) { P.toru(0x8a7a6a, x, 0, 7, 1.9, 1.9, .4, 12); P.toru(VASK, x, .4, 7, 1.7, 1.7, 2.2, 14); P.toru(VASK, x, 2.6, 7, 1.7, .4, 1.2, 14); P.toru(VASK, x, 3.8, 7, .28, .28, 2.2, 8); P.toru(0xe0b040, x, 1.9, 7, 1.73, 1.73, .12, 14); P.silt(0x2a2420, undefined, x, 1, 8.72, 0, .8, .8); K.ring(x, 7, 1.95, 0, 4); }
        K.tegu({ id: 'katel', x: -2.6, z: 10, r: 1.7, label: 'Piilu katlasse', fn: () => { g.heli('open'); K.G.puff?.(g.suu(-2.6, 2.6, 8.8).p, 12, 0xf0ead8, { sp: .7, up: 1.2, g: -.3, s: .15 }); g.mina(g.kord('katel', ['vaht tuli näkku', 'sinna mahuks terve seltskond', 'keegi on sinna sõle kaotanud'])); g.punkt(30, 'uurisid virret'); } });
        K.tegu({ id: 'koputa', x: 6.6, z: 10, r: 1.7, label: 'Koputa katlale', fn: () => { g.heli('clank'); g.say(g.suu(6.6, 3, 8), g.kord('kop', ['KÕMM', 'kes seal on', 'kinni, lõuna'])); g.punkt(15, 'kõlistasid vaske'); } });
        P.kast(0x3a2418, -5.9, 0, 17, -5.2, .9, 21.6); P.kast(0x3a2418, -5.9, 1.7, 17, -5.5, 1.78, 21.6); for (let i = 0; i < 9; i++) for (const [y, x] of [[.9, -5.55], [1.78, -5.7]]) { const z = 17.3 + i * .5, c = [0x3a6a2a, 0x6a3a12, 0xc8d8c0][(i + (y > 1 ? 1 : 0)) % 3]; P.toru(c, x, y, z, .1, .1, .32 + (i % 3) * .05, 7); P.toru(c, x, y + .32 + (i % 3) * .05, z, .1, .035, .1, 7); P.toru(c, x, y + .42 + (i % 3) * .05, z, .035, .035, .14, 6); } K.takista(-6, 0, 17, -5.2, 1.8, 21.6);
        K.tegu({ id: 'pudelid', x: -4.2, z: 19.3, r: 1.6, label: 'Uuri vanu pudeleid', fn: () => { g.mina(g.kord('pud', ['see etikett on vanaisa ajast', 'kõik tühjad, kurb näitus', 'korgiga pudel, keegi nuttis'])); g.punkt(20, 'uurisid pudelikogu'); } });
        const giid = K.inimene({ x: 4.6, z: 18, a: -1, nimi: 'giid Kärt', pose: 'seisab', look: { top: 0x1e4a2a, skirt: 1, hair: 0x6a4020 }, jutt: ['torn valmis 1898', 'linnaseid kuivatati ülemistel korrustel', 'need katlad on vasest, mitte kullast', 'kuus korrust, lifti ei luba', 'maitsmine on all paremal'] });
        K.tegu({ id: 'lugu', x: 4, z: 19.5, r: 1.4, label: 'Küsi torni lugu', fn: () => { g.say(giid, g.kord('lugu', ['proua ei tahtnud kandilist torni', 'mees lammutas ja ehitas ümmarguse', 'kas see on tõsi, ei tea, aga hea jutt']), 3.2); g.punkt(20, 'kuulsid torni legendi'); } });
        K.valgus(2, 5, 14, 0xffd8a0, 12, 24); K.valgus(2, 3.5, 8, 0xffc080, 9, 14); P.lopp();
      } },
      linnas: { h: 4.2, valgus: { taevas: 0xffe0b0, maa: 0x8a5a30 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, -8, 8, -13, 3, 4.2, MA, 0x6a4c30, 0x4a3420);
        uks(P, 0, 2.95, PI); K.uks(0, 2.4, PI, { to: 'muuseum', label: 'Mine alla tagasi', w: 2 });
        for (const x of [-4, 4]) for (const z of [-9, -2]) { P.kast(0x3a2416, x - .2, 0, z - .2, x + .2, 4.2, z + .2); K.takista(x - .2, 0, z - .2, x + .2, 4.2, z + .2); }
        for (let z = -12; z < 3; z += 3) P.kast(0x3a2416, -8, 3.85, z, 8, 4.15, z + .25);
        P.kast(0xb89a48, -7.6, 0, -12.6, -2, .06, -5); P.toru(0xc8a850, -5.6, 0, -10.4, 2, 0, 1.3, 10); K.ring(-5.6, -10.4, 1.3, 0, 1.3);
        for (let i = 0; i < 40; i++) P.kast(0x8aa040, -7.4 + (i * 37 % 52) / 10, .06, -8.4 + (i * 53 % 32) / 10, -7.28 + (i * 37 % 52) / 10, .1, -8.3 + (i * 53 % 32) / 10);
        K.tegu({ id: 'kuhvel', x: -3.4, z: -7, r: 2, label: 'Kühvelda linnaseid', fn: () => { const n = K.o.kuhv = (K.o.kuhv || 0) + 1; g.heli('hit'); K.G.puff?.(g.suu(-4.6, .5, -8).p, 10, 0xc8a850, { sp: 1.6, up: 1.4, g: 6, s: .07 }); g.mina(['higi jookseb', 'selg ütleb ei', 'terve põrand keeratud'][(n - 1) % 3]); if (n % 3 == 0) g.punkt(80, 'kühveldasid linnaseid'); } });
        for (const [x, z] of [[5.6, -11], [6.5, -9.8], [5.8, -8.6], [6.4, -11.4]]) { P.toru(0xb8a070, x, 0, z, .55, .45, .9, 8); P.toru(0x8a7048, x, .9, z, .45, .14, .3, 8); K.ring(x, z, .6, 0, 1.2); }
        K.tegu({ id: 'kott', x: 4.4, z: -9.6, r: 1.6, label: 'Näri linnast', fn: () => { g.heli('gulp'); g.mina(g.kord('kott', ['magus, nagu leib', 'kleepus hamba külge', 'see oli hiire oma'])); g.punkt(20, 'maitsesid linnast'); } });
        P.kast(0x2a2422, 5.4, 0, -1.8, 7.8, 2.2, 1); P.silt(0xff8020, undefined, 5.38, .4, -.4, -H2, 1.2, .9); P.silt(0xffd060, undefined, 5.37, .5, -.4, -H2, .7, .5); K.takista(5.4, 0, -1.8, 7.8, 2.2, 1);
        K.tegu({ id: 'ahi', x: 4.2, z: -.4, r: 1.5, label: 'Viska küttepuu ahju', fn: () => { g.heli('crank'); K.G.puff?.(g.suu(5.2, 1, -.4).p, 8, 0xff9030, { sp: 1, up: 1.5, g: -.2, s: .08 }); g.mina(g.kord('ahi', ['nüüd on soe', 'kulmud läksid', 'linnased tänavad'])); g.punkt(25, 'kütsid linnaseahju'); } });
        for (const x of [-1.5, 1.5]) { P.kast(0x7a5a38, x - 1, 0, -12.6, x + 1, .45, -11.9); K.takista(x - 1, 0, -12.6, x + 1, .45, -11.9); K.iste(x, -12.25, 0); }
        K.inimene({ x: -1.6, z: -6, a: -1.8, nimi: 'linnasemeister Ants', pose: 'seisab', look: { top: 0xd8d0c0, hair: 0x888888, age: 64 }, jutt: ['viiskümmend kraadi, mitte rohkem', 'keeran iga nelja tunni tagant', 'särk on märg 1987. aastast', 'kühvel on seina ääres, abi kulub'] });
        K.valgus(0, 3.4, -5, 0xffd8a0, 12, 20); K.valgus(4.8, 1.2, -.4, 0xff8020, 7, 9); P.lopp();
      } },
      kelder: { h: 3.4, valgus: { taevas: 0xffdca8, maa: 0x6a4028 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, 12, 26, 7, 21, 3.4, MA, 0x4a3628, 0x2a1c14);
        uks(P, 12.05, 14, H2); K.uks(12.6, 14, H2, { to: 'muuseum', label: 'Mine üles tagasi', w: 2 });
        P.silt(MS, C.nimi, 19, 2.3, 7.05, 0, 6.4, 1);
        K.asi('baarilett', 19, 9.4, 0, { w: 6 }); K.asi('olletapp', 19, 9.3, 0, { y: 1.05, n: 4 });
        const baarman = K.inimene({ x: 19, z: 8.2, a: 0, nimi: 'kraanimees', pose: 'seisab', look: { top: 0x2a2a2e, hair: 0x3a2a1a }, jutt: ['hele, tume või kali', 'vaht kaks sõrme, mitte rohkem', 'nii värske, et kurat', 'torn on üleval, õlu all', 'klaas tagasi letile'] });
        const item = (id, n, joob) => { if (!K.G.item) return; K.G.item[id] ||= { n, joob, make: () => { const m = new T.Group(), a = new T.Mesh(new T.CylinderGeometry(.06, .055, .17, 8), K.mat(id == 'kali' ? 0x4a2410 : 0x5a2a0a)), b = new T.Mesh(new T.CylinderGeometry(.063, .063, .04, 8), K.mat(0xf6f0dc)); b.position.y = .1; m.add(a, b); return m; } }; K.G.take(id); };
        const osta = (e, fn) => { if (!K.G.maksa(e)) return g.say(baarman, 'ilma rahata ainult lõhn'); g.heli('cash'); fn(); };
        K.tegu({ id: 'olu', x: 17.4, z: 10.9, r: 1.3, label: 'Võta õlu, 3 €', fn: () => osta(3, () => { K.G.take?.('beer'); g.say(baarman, g.kord('olu', ['otse torni alt', 'ära kuhugi vii, joo siin', 'hea valik'])); }) });
        K.tegu({ id: 'tume', x: 20.6, z: 10.9, r: 1.3, label: 'Võta tume õlu, 4 €', fn: () => osta(4, () => { item('tume', 'tume õlu', 10); g.say(baarman, 'see on nagu leib klaasis'); }) });
        K.tegu({ id: 'kali', x: 23.4, z: 10.4, r: 1.2, label: 'Võta kali, 1 €', fn: () => osta(1, () => { item('kali', 'kali', 0); g.say(baarman, 'autojuhile'); }) });
        for (const [x, z] of [[14, 19], [15.4, 19.6], [24.6, 19], [24.4, 16.8]]) { P.toru(0x7a5230, x, 0, z, .6, .75, .6, 9); P.toru(0x7a5230, x, .6, z, .75, .6, .6, 9); P.toru(0x34302c, x, .55, z, .77, .77, .1, 9); K.ring(x, z, .75, 0, 1.2); }
        for (const [x, z] of [[16.5, 15.5], [21.5, 15.5]]) { K.asi('laud_ymar', x, z); for (const s of [-1, 1]) { K.asi('taburet', x + s * .95, z, -s * H2); K.iste(x + s * .95, z, -s * H2); } }
        K.inimene({ x: 22.45, z: 15.5, a: -H2, nimi: 'maitsja', pose: 'istub', look: { top: 0x6a3a2a }, jutt: ['see on kuues proov', 'ma olen teaduse nimel siin', 'terviseks'] });
        K.tegu({ id: 'laul', x: 19, z: 18.4, r: 1.8, label: 'Tõsta toost', fn: () => { g.heli('choir'); g.mina(g.kord('toost', ['terviseks, torn', 'et vaht ei lõpeks', 'sõprade terviseks'])); g.punkt(30, 'ütlesid keldris toosti'); } });
        K.valgus(19, 3, 11, 0xffc878, 10, 16); K.valgus(19, 3, 17, 0xffb860, 8, 14); P.lopp();
      } }
    }
  });
}
