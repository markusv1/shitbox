// Põlva Maarja kirik: the white church above the lake, red tile roof, west tower with its tall deep niche, spire and rooster; inside a mirror vault, galleries, organ, old pulpit and pews from the court house. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf1efe6, KR = 0xe4e0d2, TE = 0xa8452f, SP = 0x5d7268, PU = 0x5a3822, TU = 0x3a2416, KU = 0xc9a03a, HA = 0xb9b6ac;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return {
      kolm, nel, kast,
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      katus(m, x0, z0, x1, z1, y, h, i, gm) {
        const A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0], g = i ? m : gm;
        if (x1 - x0 > z1 - z0) { const z = (z0 + z1) / 2, R = [x0 + i, y + h, z], S = [x1 - i, y + h, z]; nel(m, A, B, S, R); nel(m, C, D, R, S); kolm(g, B, C, S); kolm(g, D, A, R); }
        else { const x = (x0 + x1) / 2, R = [x, y + h, z1 - i], S = [x, y + h, z0 + i]; nel(m, B, C, S, R); nel(m, D, A, R, S); kolm(g, C, D, S); kolm(g, A, B, R); }
      },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 160), uks: cell(64, 0, 96, 160), altar: cell(160, 0, 112, 160), ohtu: cell(272, 0, 240, 160), tahvlid: cell(0, 160, 384, 80), silt: cell(0, 240, 384, 72), laud: cell(384, 160, 128, 128, 3) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#d8d4c6', 0, 0, 64, 160); for (let i = 0; i < 3; i++) for (let j = 0; j < 12; j++) F(['#42586a', '#536b7e', '#64808f'][(i + j) % 3], 6 + i * 18, 6 + j * 12.6, 16, 11);
      F('#6a4228', 64, 0, 96, 160); F('#3a2214', 111, 0, 2, 160); for (const x of [72, 120]) for (const y of [12, 62, 112]) { F('#54321e', x, y, 32, 38); F('#7a5032', x + 4, y + 4, 24, 30); } F('#d8b050', 103, 82, 5, 5); F('#d8b050', 116, 82, 5, 5);
      { const q = g.createLinearGradient(0, 0, 0, 160); q.addColorStop(0, '#242a48'); q.addColorStop(.6, '#8a5a48'); q.addColorStop(1, '#2a2018'); F(q, 160, 0, 112, 160); F('#3a2418', 212, 20, 8, 124); F('#3a2418', 188, 46, 56, 8); F('#e7c7a4', 211, 54, 10, 46); F('#e7c7a4', 192, 50, 48, 4); O('#e7c7a4', 218, 44, 6); F('#f2ece0', 208, 90, 16, 14); g.fillStyle = '#2c4a6e'; g.beginPath(); g.moveTo(186, 112); g.lineTo(172, 150); g.lineTo(204, 150); g.fill(); }
      { F('#3a2a1c', 272, 0, 240, 160); F('#5a3a22', 280, 8, 224, 144); for (let i = 0; i < 13; i++) { const x = 296 + i * 16, m = i == 6; F(['#7a2a30', '#2c4a6e', '#4a5a30', '#8a6a30', '#5a3a5a'][i % 5], x - 9, m ? 56 : 64 + (i % 2) * 5, 18, 40); O('#d8b08a', x, m ? 46 : 56 + (i % 2) * 5, 7); if (m) { g.strokeStyle = '#e8c860'; g.lineWidth = 3; g.beginPath(); g.arc(x, 46, 12, 0, 7); g.stroke(); } } F('#e8e2d2', 284, 96, 216, 20); for (let i = 0; i < 9; i++) { O('#c89a50', 298 + i * 23, 100, 4); F('#8a1c20', 306 + i * 23, 92, 4, 8); } t(392, 138, 200, 'ANNO 1650', 14, '#d8b870'); }
      F('#2a1a10', 0, 160, 384, 80); for (let i = 0; i < 5; i++) { const x = 6 + i * 76; F(['#3d5a4a', '#6a2e2a', '#2e4468', '#6a5428', '#4a3458'][i], x, 166, 64, 68); O('#d8b08a', x + 32, 186, 8); F(['#8a2a24', '#c8b070', '#7a2a30', '#2c4a6e', '#4a5a30'][i], x + 20, 195, 24, 34); g.strokeStyle = '#d8b050'; g.lineWidth = 3; g.strokeRect(x, 166, 64, 68); }
      F('#f1ebda', 0, 240, 384, 72); g.strokeStyle = '#5a3822'; g.lineWidth = 4; g.strokeRect(3, 243, 378, 66); t(192, 262, 360, 'LEGEND: müür ei seisnud püsti,', 19, '#2a1a10'); t(192, 290, 360, 'kuni neiu Maarja jäi põlvili. Põlva', 19, '#2a1a10');
      F('#e2d8bc', 384, 160, 128, 128); for (let i = 0; i < 8; i++) { F('#c2b494', 384 + i * 16, 160, 1.5, 128); for (let k = 0; k < 3; k++) F('rgba(120,90,40,.08)', 386 + i * 16, 160 + r() * 100, 11, 28); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const rist = (P, x, y, z, h, m) => { P.kast(m, x - .08, y, z - .08, x + .08, y + h, z + .08); P.kast(m, x - h * .3, y + h * .62, z - .07, x + h * .3, y + h * .76, z + .07); };
  const kukk = (P, x, y, z) => { P.toru(KU, x, y, z, .06, .06, .9, 5); P.toru(KU, x, y + .9, z, .28, .22, .45, 6); P.kast(KU, x - .55, y + 1.1, z - .04, x - .2, y + 1.7, z + .04); P.kast(KU, x + .15, y + 1.2, z - .04, x + .4, y + 1.75, z + .04); P.kast(0xc03a2a, x + .2, y + 1.75, z - .04, x + .36, y + 1.92, z + .04); P.kast(KU, x + .4, y + 1.55, z - .03, x + .6, y + 1.63, z + .03); };
  const kere = (P, lahe) => {
    const aken = (x, y, z, a, w, h) => { kaar(P, KR, null, x, y - .15, z, a, w + .4, h + .35, .04); kaar(P, MA || 0x42586a, MA ? C.aken : null, x, y, z, a, w, h, .09); };
    P.kast(VA, -14.3, -1.5, -27.4, 14.3, 9, -10.8); P.katus(TE, -14.9, -28, 14.9, -10.2, 8.9, 7.4, 6, VA);
    P.kast(VA, -7.8, -1.5, -11, 7.8, 8, -.6); P.katus(TE, -8.3, -11, 8.3, -.2, 7.9, 4.6, 3.4, VA);
    P.kast(VA, -4.6, -1.5, -30.7, 5, 6.4, -27.4); P.katus(TE, -5, -31.1, 5.4, -27.4, 6.3, 3, 2.2, VA);
    P.kast(VA, -4.1, -1.5, -8.4, 4.1, 19.5, 0); P.kast(VA, -3.6, 19.5, -7.9, 3.6, 23.4, -.5);
    for (const [y, o, w] of [[19.4, .3, 4.1], [23.3, .35, 3.6]]) P.kast(KR, -w - o, y, -4.2 - w - o, w + o, y + .35, -4.2 + w + o);
    P.toru(SP, 0, 23.65, -4.2, 5.1, 2.7, 1.9, 4, PI / 4); P.toru(SP, 0, 25.55, -4.2, 2.5, 1.7, 2.3, 8, PI / 8); P.toru(SP, 0, 27.85, -4.2, 1.9, .12, 8.2, 8, PI / 8); P.toru(KU, 0, 35.9, -4.2, .12, .28, .25, 6); P.toru(KU, 0, 36.15, -4.2, .28, .03, .25, 6); kukk(P, 0, 36.3, -4.2);
    for (const [a, X, Z] of [[0, 0, -.5], [H2, 3.6, -4.2], [-H2, -3.6, -4.2], [PI, 0, -7.9]]) { const c = Math.cos(a), q = Math.sin(a); for (const i of [-.85, .85]) { kaar(P, KR, null, X + i * c, 20, Z - i * q, a, 1.4, 2.9, .04); kaar(P, 0x2c3230, null, X + i * c, 20.1, Z - i * q, a, 1.1, 2.6, .08); } }
    if (!lahe) { kaar(P, HA, null, 0, 0, 0, 0, 4.2, 15, .06); return; }
    for (const [w, h, d, m] of [[4.6, 15.4, .06, KR], [3.8, 14.8, .09, HA], [3.1, 14.3, .12, 0x9c998f]]) kaar(P, m, null, 0, 0, 0, 0, w, h, d);
    for (const s of [-1, 1]) { P.kast(VA, s * 2.3 - .35, -1, 0, s * 2.3 + .35, 13.2, .55); P.kast(KR, s * 2.3 - .42, 13.2, 0, s * 2.3 + .42, 13.55, .62); }
    P.nel(MA, [-1.25, 0, .16], [1.25, 0, .16], [1.25, 3.4, .16], [-1.25, 3.4, .16], C.uks); kaar(P, MA, C.aken, 0, 5.2, 0, 0, 1.3, 5.4, .16); P.kast(KR, -1.45, 3.4, .1, 1.45, 3.65, .3); rist(P, 0, 11.6, .2, 1.8, KU);
    P.kast(HA, -1.9, -.3, 0, 1.9, .1, 1.3);
    for (const s of [-1, 1]) {
      aken(s * 6, 2, -.6, 0, 1.2, 3.6); rist(P, s * 6, 6.3, -.52, 1, HA); aken(s * 2.6, 15.2, 0, 0, .8, 2); aken(s * 7.8, 2, -5.6, s * H2, 1.2, 3.6);
      for (let i = 0; i < 3; i++) aken(s * 14.3, 2, -13.6 - i * 5.4, s * H2, 1.6, 5);
      for (const x of [s * 9.3, s * 12.4]) aken(x, 2, -10.8, 0, 1.4, 4.6);
      for (const x of [s * 7.8, s * 11.5]) aken(x, 2, -27.4, PI, 1.4, 4.6);
      for (const [x, z] of [[14.3, -27.4], [14.3, -10.8], [7.8, -.6]]) { P.kast(VA, s * x - .45, -1, z - .45, s * x + .45, 6.4, z + .45); P.kast(TE, s * x - .52, 6.4, z - .52, s * x + .52, 6.7, z + .52); }
      for (const [x, z0, z1, y] of [[14.45, -27.4, -10.8, 8.6], [7.9, -10.8, -.6, 7.6]]) P.kast(KR, s * x - .2, y, z0, s * x + .2, y + .3, z1);
    }
    aken(.2, 1.8, -30.7, PI, 1.2, 3.2); rist(P, .2, 9.2, -30.9, 1.2, TU);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'polva_kirik', nimi: 'Põlva kirik', x: 138446.6, z: 149034.8, a: -1.287, r: 40, kaugus: 600, etak: [678641], takso: [138424, 149062, 0.0],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.nel(0xa8a090, [-1.3, .05, 9], [1.3, .05, 9], [1.3, .05, 1.2], [-1.3, .05, 1.2]); P.lopp();
      K.takista(-14.3, -2, -27.4, 14.3, 9, -10.8); K.takista(-7.8, -2, -11, 7.8, 8, -.6); K.takista(-4.6, -2, -30.7, 5, 6.4, -27.4); K.takista(-4.1, -2, -.7, 4.1, 12, 0);
      for (const s of [-1, 1]) K.takista(s * 2.3 - .35, -1, 0, s * 2.3 + .35, 6, .55);
      K.pind(-1.9, -.2, 1.9, 1.3, .1);
      K.uks(0, .2, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.4 });
      const vaht = K.inimene({ x: 4.6, z: 3.4, a: -.5, nimi: 'kirikuvaht Arvi', pose: 'seisab', jutt: ['kukk on tipus, ära lehvita', 'järv on seal all, kirik siin üleval', 'valge sein, ära toetu poriselt', 'torn on kolmkümmend kuus ja pool meetrit', 'uks on lahti, astu sisse'], look: { top: 0x42503a, hair: 0xbcbcbc, age: 66 } });
      K.tegu({ id: 'kukk', x: -5.5, z: 5, r: 2, label: 'Vaata kukke', fn: () => { const g = K.G, n = K.o.kukk = (K.o.kukk || 0) + 1; g.say(g.P, ['kukk vaatab vastu', 'ta ei kire. vist puhkepäev', 'kael jäi kangeks'][(n - 1) % 3], 2.2); if (n == 3) { g.say(vaht, 'kukel on parem vaade kui sul', 2.4); g.add(30, 'jõllitasid tornikukke'); } } });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .7; } });
    },
    kauge(K) { World.ground(138446.6, 149034.8); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      saal: { h: 12, valgus: { taevas: 0xfff8ea, maa: 0x8a8070 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .55; const P = Pliiats(K), o = K.o, G = () => K.G, Y = 3.9, SE = K.mat(0xf3f0e6, { emissive: 0x2c2b25 });
        const nel = (m, a, b, c, d, u) => P.nel(m, a, b, c, d, u), tk = (x0, z0, x1, z1, y0 = 0, y1 = 6) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.6, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const sein = (x0, z0, x1, z1, h = 10, t = 1) => { nel(SE, [x1, 0, z1], [x0, 0, z0], [x0, h, z0], [x1, h, z1]); if (t) tk(Math.min(x0, x1) - .15, Math.min(z0, z1) - .15, Math.max(x0, x1) + .15, Math.max(z0, z1) + .15, 0, h); };
        const O = [[4, -.6], [4, -3.2], [7.2, -3.2], [7.2, -11.2], [13.7, -11.2], [13.7, -26.8], [4.2, -26.8], [4.2, -30.1], [-3.8, -30.1], [-3.8, -26.8], [-13.7, -26.8], [-13.7, -11.2], [-7.2, -11.2], [-7.2, -3.2], [-4, -3.2], [-4, -.6], [4, -.6]];
        for (let i = 0; i < O.length - 1; i++) sein(...O[i], ...O[i + 1]);
        K.pind(-7, -11.3, 7, -.8, 0); K.pind(-13.5, -26.6, 13.5, -11, 0); K.pind(-3.7, -30, 4.1, -26.4, (x, z) => z < -27.1 ? .32 : .16);
        for (let i = 0; i < 16; i++) { const x = -13.7 + i * 27.4 / 16; nel(i % 2 ? 0x8a6844 : 0x82603e, [x, 0, -11.2], [x + 27.4 / 16, 0, -11.2], [x + 27.4 / 16, 0, -26.8], [x, 0, -26.8]); }
        nel(0x86623f, [-7.2, 0, -.6], [7.2, 0, -.6], [7.2, 0, -11.2], [-7.2, 0, -11.2]); nel(0x8f2e2c, [-.9, .012, -1], [.9, .012, -1], [.9, .012, -26.4], [-.9, .012, -26.4]);
        for (const [z, y] of [[-26.4, .16], [-27.1, .32]]) { nel(0xc9c2b2, [-3.8, y, z], [4.2, y, z], [4.2, y, y > .2 ? -30.1 : -27.1], [-3.8, y, y > .2 ? -30.1 : -27.1]); nel(0xa8a293, [-3.8, y - .16, z], [4.2, y - .16, z], [4.2, y, z], [-3.8, y, z]); }
        { const A = [[-13.7, 8, -11.2], [13.7, 8, -11.2], [13.7, 8, -26.8], [-13.7, 8, -26.8]], B = [[-10.2, 10.6, -14.2], [10.2, 10.6, -14.2], [10.2, 10.6, -23.8], [-10.2, 10.6, -23.8]];
          for (let i = 0; i < 4; i++) nel(SE, A[(i + 1) % 4], A[i], B[i], B[(i + 1) % 4]); for (let i = 0; i < 6; i++) nel(MA, [-10.2 + i * 3.4, 10.6, -23.8], [-6.8 + i * 3.4, 10.6, -23.8], [-6.8 + i * 3.4, 10.6, -14.2], [-10.2 + i * 3.4, 10.6, -14.2], C.laud);
          for (let i = 0; i < 4; i++) { const a = B[i], b = B[(i + 1) % 4]; P.kast(KR, Math.min(a[0], b[0]) - .15, 10.45, Math.min(a[2], b[2]) - .15, Math.max(a[0], b[0]) + .15, 10.62, Math.max(a[2], b[2]) + .15); } }
        nel(SE, [-7.2, 8, -11.2], [7.2, 8, -11.2], [7.2, 8, -.6], [-7.2, 8, -.6]); nel(SE, [-13.7, 8, -11.2], [13.7, 8, -11.2], [13.7, 10, -11.2], [-13.7, 10, -11.2]);
        nel(SE, [4.2, 8, -26.8], [-3.8, 8, -26.8], [-3.8, 10, -26.8], [4.2, 10, -26.8]); nel(SE, [-3.8, 8, -30.1], [4.2, 8, -30.1], [4.2, 8, -26.8], [-3.8, 8, -26.8]); kaar(P, KR, null, .2, 7.4, -26.78, 0, 8, 2.2, .02);
        P.toru(KU, 0, 10.2, -19, .2, .6, .3, 8);
        for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const z = -13.6 - i * 5.4; kaar(P, KR, null, s * 13.68, 1.9, z, -s * H2, 1.9, 5.3, .02); kaar(P, MA, C.aken, s * 13.68, 2, z, -s * H2, 1.6, 5, .05); }
        for (const x of [-9, 9.4]) { kaar(P, KR, null, x, 1.9, -26.78, 0, 1.8, 5, .02); kaar(P, MA, C.aken, x, 2, -26.78, 0, 1.5, 4.7, .05); }
        const rinn = (x0, z0, x1, z1) => { P.kast(SE, x0, Y - .35, z0, x1, Y, z1); P.kast(KR, x0, Y, z0, x1, Y + .9, z1); P.kast(PU, x0 - .05, Y + .9, z0 - .05, x1 + .05, Y + 1.02, z1 + .05); tk(x0, z0, x1, z1, Y - .2, Y + 1.5); };
        for (const s of [-1, 1]) { const x0 = s < 0 ? -13.7 : 10.4, x1 = s < 0 ? -10.4 : 13.7; P.kast(0x96754f, x0, Y - .3, -26.6, x1, Y, -11.2); rinn(s * 10.3 - .1, -26.6, s * 10.3 + .1, -11.3); K.pind(x0, -26.5, x1, -11.2, Y);
          for (let j = 0; j < 4; j++) { const z = -11.8 - j * 4.8; P.toru(SE, s * 10.3, 0, z, .2, .17, Y - .3, 8); K.ring(s * 10.3, z, .25, 0, Y - .4); } }
        P.kast(0x96754f, -10.4, Y - .3, -13.6, 10.4, Y, -11.2); P.kast(0x96754f, -7.2, Y - .3, -11.2, 7.2, Y, -.6); rinn(-10.4, -13.75, 10.4, -13.6); K.pind(-10.4, -13.6, 10.4, -11.1, Y); K.pind(-7, -11.2, 7, -.8, Y);
        for (const x of [-6, -2.4, 2.4, 6]) { P.toru(SE, x, 0, -13.5, .2, .17, Y - .3, 8); K.ring(x, -13.5, .25, 0, Y - .4); }
        { P.kast(0xe8e2d0, -4.2, Y, -2.2, 4.2, Y + 1.5, -.65); P.kast(KU, -4.3, Y + 1.5, -2.25, 4.3, Y + 1.62, -.65); tk(-4.2, -2.3, 4.2, -.6, Y, Y + 2);
          for (const [cx, w, h, n] of [[0, 2.4, 2.4, 9], [-2.9, 2, 1.9, 7], [2.9, 2, 1.9, 7]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5, x = cx + q * (w - .25); P.toru(0xc4ccd2, x, Y + 1.62, -1.5, .1, .1, h * (1 - Math.abs(q) * .5), 6); } for (const x of [cx - w / 2, cx + w / 2]) P.kast(0xe8e2d0, x - .08, Y + 1.6, -1.45, x + .08, Y + 1.8 + h, -1.15); P.kast(KU, cx - w / 2 - .15, Y + 1.8 + h, -1.75, cx + w / 2 + .15, Y + 2 + h, -1.05); }
          P.kast(PU, -.8, Y, -3, .8, Y + 1, -2.4); P.kast(0xf4eede, -.6, Y + .78, -3.14, .6, Y + .84, -3); P.kast(PU, -.5, Y, -4, .5, Y + .5, -3.65); tk(-.85, -3.1, .85, -2.35, Y, Y + 1.2); }
        P.kast(0xf4f1e8, -1.1, .32, -29.4, 1.5, 1.35, -28.6); P.kast(KU, .14, .55, -28.58, .26, 1.25, -28.56); P.kast(KU, -.1, .98, -28.58, .5, 1.1, -28.56); tk(-1.2, -29.5, 1.6, -28.5, 0, 2);
        P.kast(TU, -1.7, 1.4, -30.08, 2.1, 6, -29.9); P.nel(MA, [-1.15, 1.9, -29.88], [1.55, 1.9, -29.88], [1.55, 5.6, -29.88], [-1.15, 5.6, -29.88], C.altar);
        for (const x of [-2.1, 2.5]) { P.toru(0xe8e2d0, x, .32, -29.8, .18, .15, 5.6, 8); P.toru(KU, x, 5.9, -29.8, .2, .32, .35, 8); } P.kast(KU, -2.5, 6.25, -30.05, 2.9, 6.55, -29.7); P.kolm(KU, [-1.6, 6.55, -29.85], [2, 6.55, -29.85], [.2, 7.6, -29.85]); rist(P, .2, 7.5, -29.85, .9, KU);
        for (const x of [-.7, 1.1]) { P.toru(KU, x, 1.35, -29, .09, .04, .3, 6); P.toru(0xffe9a0, x, 1.66, -29, .05, 0, .16, 5); }
        for (let i = 0; i < 12; i++) { const x = -3.6 + i * .67; if (Math.abs(x - .2) < 1.2) continue; P.toru(0xe8e2d0, x, .16, -26.9, .07, .05, .75, 6); } for (const [x0, x1] of [[-3.7, -1], [1.4, 4.1]]) { P.kast(PU, x0, .91, -27, x1, 1.02, -26.8); tk(x0, -27, x1, -26.8, 0, 1.2); }
        P.kast(TU, 7.3, 1.2, -26.79, 11.7, 4.3, -26.74); P.nel(MA, [7.45, 1.35, -26.72], [11.55, 1.35, -26.72], [11.55, 4.15, -26.72], [7.45, 4.15, -26.72], C.ohtu);
        P.nel(MA, [-7.18, 1.4, -5.4], [-7.18, 1.4, -8.4], [-7.18, 2, -8.4], [-7.18, 2, -5.4], C.silt);
        { const x = -5.4, z = -25; P.toru(TU, x, 0, z, .3, .24, 1.6, 7); P.toru(KU, x, 1.35, z, .3, 1.05, .5, 8, PI / 8); P.toru(PU, x, 1.85, z, 1.05, 1.05, 1.1, 8, PI / 8); P.toru(KU, x, 2.95, z, 1.15, 1.15, .1, 8, PI / 8);
          for (let i = 0; i < 4; i++) { const a = (i - 1) * PI / 4 - PI / 4 + PI / 4, c = Math.cos(a), q = Math.sin(a), X = x + q * .99, Z = z + c * .99, u = C.tahvlid, w = (u[1][0] - u[0][0]) / 5, U = u[0][0] + w * i; nel(MA, [X - c * .33, 1.98, Z + q * .33], [X + c * .33, 1.98, Z - q * .33], [X + c * .33, 2.84, Z - q * .33], [X - c * .33, 2.84, Z + q * .33], [[U, u[0][1]], [U + w, u[0][1]], [U + w, u[2][1]], [U, u[2][1]]]); }
          P.kast(PU, x - .2, 3, z - 1.1, x + .2, 4.8, z - .95); P.toru(PU, x, 4.8, z, 1.2, 1.2, .22, 8, PI / 8); P.toru(KU, x, 5.02, z, .9, .08, .7, 8, PI / 8); K.ring(x, z, 1.1, 0, 5); for (let i = 0; i < 5; i++) P.kast(TU, x - 2.3 + i * .28, 0, z - .5, x - 2.02 + i * .28, .35 * (i + 1), z + .2); tk(x - 2.35, z - .55, x - .9, z + .25, 0, 2); }
        { const x = 4.4, z = -25.2; P.toru(0xd8d0c0, x, 0, z, .42, .16, .75, 8); P.toru(0xd8d0c0, x, .75, z, .16, .55, .4, 8); P.toru(0x6a8aa0, x, 1.16, z, .46, .46, .01, 8); K.ring(x, z, .55, 0, 1.4); }
        P.kast(0x2c2c30, -6.55, 0, -9.95, -6.45, 1, -9.85); P.kast(0x2c2c30, -6.95, 1, -10.3, -6.05, 1.06, -9.5); tk(-7, -10.35, -6, -9.45, 0, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, -6.8 + (i % 3) * .28, 1.06, -10.15 + (i / 3 | 0) * .28, .03, .03, .13 + (i % 3) * .04, 5);
        P.kast(PU, 2.2, 0, -3.1, 2.65, 1.05, -2.7); P.kast(KU, 2.3, 1.05, -2.98, 2.55, 1.07, -2.82); tk(2.2, -3.1, 2.65, -2.7, 0, 1.2);
        for (const z of [-17, -22]) { P.toru(0x8a6a2a, 0, 7.6, z, .03, .03, 3, 4); P.toru(KU, 0, 6.6, z, .08, .3, .6, 8); P.toru(KU, 0, 7.2, z, .3, .07, .5, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = Math.sin(a), Z = z + Math.cos(a); P.toru(KU, X / 2, 7.05, (Z + z) / 2, .04, .04, .05, 4); P.toru(KU, X, 7, Z, .04, .12, .1, 6); P.toru(0xfff2c8, X, 7.1, Z, .04, .02, .32, 5); } }
        P.nel(MA, [-4.05, 0, -1.2], [-4.05, 0, -2.7], [-4.05, 2.7, -2.7], [-4.05, 2.7, -1.2], C.uks); P.nel(MA, [1.2, 0, -.62], [-1.2, 0, -.62], [-1.2, 3.2, -.62], [1.2, 3.2, -.62], C.uks);
        K.uks(0, -.9, PI, { to: null, label: 'Mine välja', w: 2.2 });
        const pk = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) pk.push([s * 3.5, -15.4 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 4, col: 0x8a6440 });
        for (const s of [-1, 1]) { K.kobar('kirikupink', [0, 1, 2, 3].map(i => [s * 8, -14.6 - i * 2.7, PI]), { w: 2.6, col: 0x8a6440 }); K.kobar('kirikupink', [0, 1, 2].map(i => [s * 12, -14 - i * 5.4, -s * H2]), { w: 3.4, y: Y, col: 0x8a6440 }); }
        P.kast(TU, -12.6, .42, -12.6, -9, .52, -12); P.kast(TU, -12.6, .52, -12.1, -9, 1.3, -11.95); for (const x of [-12.55, -10.8, -9.1]) P.kast(TU, x, 0, -12.55, x + .1, .42, -12); tk(-12.6, -12.6, -9, -11.95, 0, 1.3);
        for (const [x, z] of [[1.9, -15.4], [-1.9, -19.2], [2, -21.1]]) K.iste(x, z, PI, { h: .45 }); K.iste(-10.8, -12.35, PI, { h: .52 }); K.iste(12, -14, -H2, { h: .45, y: Y });
        P.lopp(); K.valgus(0, 7.4, -19, 0xfff0d4, 16, 32); K.valgus(.2, 6, -28.4, 0xffe6bc, 6, 12); K.valgus(0, 3, -6, 0xffdca8, 5, 12);
        const koos = new T.Group(), osa = (geo, m, y) => koos.add(K.mesh(geo, m, 0, y, 0)); osa(new T.CylinderGeometry(.035, .035, 2.4, 5), K.mat(0xc8b184), 2.45); osa(new T.CylinderGeometry(.08, .08, .5, 8), K.mat(0x8f2e2c), 1.35); koos.position.set(5.6, 0, -5); K.g.add(koos); K.lahti(koos);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-6.52, 1.3, -10.15); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? Math.abs(Math.sin(t * 3.4)) * -.45 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        const opet = K.inimene({ x: 3, z: -24.6, a: -.25, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['astu edasi, põrand kannab', 'kantsli pildid on vanemad kui su vanaisa', 'järv on all, patud jäta sinna', 'pingid toodi kohtumajast. istu julgelt', 'su sõbrad võivad ka tulla. vaikselt'], look: { top: 0x121214, hair: 0x8a8278, age: 51, glasses: 1 } });
        K.inimene({ x: -2.6, z: -17.2, a: PI, nimi: 'memm Vaike', pose: 'istub', jutt: ['istu, ruumi on küll', 'mind siin ristiti, rohkem ei ütle', 'Torja, müts peast', 'põlv valutab. õige linn ka'], look: { top: 0x4a3a5a, hair: 0xe4e4e4, age: 84, female: 1 } });
        const org = K.inimene({ x: 2.2, z: -3.8, y: Y, a: PI - .9, nimi: 'organist Kadri', pose: 'seisab', jutt: ['orel on aastast 1833', 'mõni vile ärkab hiljem', 'kui mängid, siis mitte rusikaga', 'siin kõlab iga köhatus'], look: { top: 0x2f4a48, hair: 0x6a3a22, age: 39, female: 1 } });
        const c2 = (x, y, z, a) => { const g = G(), c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
        tegu('yles', -3.2, -2, 'Mine rõdule', () => c2(-5.2, Y, -3.4, PI), 1.4); tegu('alla', -5.2, -2.2, 'Mine alla', () => c2(-3, 0, -2.4, PI), 1.6, Y);
        tegu('kell', 5.6, -5, 'Tõmba kellaköit', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 4; for (let i = 0; i < 4; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.toast(['BIMM... BAMM...', 'pardid lendasid järvelt üles', 'kogu Põlva küsib, mis kell on'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(150, 'helistasid Põlva ärkvele'); if (n == 3) hiljem(K, 2, () => g.say(g.P, 'käed on nüüd pikemad', 2.4)); }, 1.6);
        tegu('orel', 0, -4.3, 'Mängi orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1, c = g.koht?.(K, 0, -3.85, 0, Y); if (c && !g.P.sc) { const q = g.P.sc = { x: c.x, y: c.y + .52, z: c.z, face: c.face, cam: [c.face + PI - .7, .2, 3.4], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.35 + Math.sin(t * 8) * .25, 0, .35); m.armR?.rotation.set(-1.35 - Math.sin(t * 7) * .25, 0, -.35); } }; hiljem(K, 6, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); } }); }
          for (const s of [0, 1.4, 2.8]) hiljem(K, s, () => heli(K, 'orel')); hiljem(K, 3.4, () => g.say(org, n > 1 ? 'jälle see üks sõrm' : 'peaaegu koraal', 2.4)); if (n == 1) g.add(120, 'mängisid orelit ühe sõrmega'); }, 1.5, Y);
        tegu('kuunal', -6.5, -9, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'et põlved kannaks', 'emale. ta teab küll']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g.add(50, 'süütasid küünla'); } }, 1.5);
        tegu('karp', 2.4, -2.2, 'Pane euro karpi', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['katuse jaoks', 'võta, ära küsi', 'see oli õlleraha']), 2); if (!o.euro) { o.euro = 1; g.add(80, 'toetasid katust'); } }, 1.3);
        tegu('pilt', 9.6, -25.2, 'Vaata vana pilti', () => { const g = G(), n = o.pilt = (o.pilt || 0) + 1; g.say(g.P, ['kolmteist meest ja üks leib', 'keegi ei joo veel liiga palju', 'see vasakpoolne on nagu Kerb'][(n - 1) % 3], 2.6); if (n == 1) g.add(40, 'uurisid 1650. aasta pilti'); }, 1.8);
        tegu('legend', -6, -7, 'Loe legendi', () => { const g = G(); g.say(g.P, 'sellest siis Põlva. põlved', 2.8); hiljem(K, 3, () => g.say(opet, 'vaikselt. see on vana lugu', 2.4)); if (!o.leg) { o.leg = 1; g.add(60, 'said teada, kust Põlva tuli'); } }, 1.6);
        tegu('laul', 0, -22.6, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAAA', 2.2); hiljem(K, 2.3, () => g.say(opet, K.pick(['valesti, aga südamest', 'natuke vaiksemalt, lae pärast', 'jätka, pink talub']), 2.4)); }, 1.6);
        tegu('onn', .2, -26, 'Küsi õnnistust', () => { const g = G(); g.say(opet, K.pick(['mine rahuga ja sõida vaikselt', 'olgu su pohmell lühike', 'hoia oma sõpru']), 2.8); if (!o.onn) { o.onn = 1; g.add(70, 'said õnnistuse kaasa'); } }, 1.6, .16);
      } }
    }, tapp: []
  });
}
