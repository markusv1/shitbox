// Rakvere teater: the old manor house made into a theatre, ochre yellow with white pilasters, a pediment with masks, a hipped dark roof; inside the foyer with cloakroom and buffet, and the red hall with a stage, curtain and seats. Frame: the middle of the front, +z out, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  // the pen: flat triangles gathered by material
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  // flat shapes on a wall that looks at a, d out of it: round or pointed arch, circle, rectangle
  const kuju = (P, m, x, y, z, a, d, l, o, u) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), u ? [u(o), u(A), u(B)] : undefined); } };
  const kaar = (P, m, x, y, z, a, w, h, d = .03, terav) => { const l = [[-w / 2, 0], [w / 2, 0]]; if (terav) l.push([w / 2, h - w * .75], [w * .3, h - w * .28], [0, h], [-w * .3, h - w * .28], [-w / 2, h - w * .75]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } kuju(P, m, x, y, z, a, d, l, [0, h * .45]); };
  const ketas = (P, m, x, y, z, a, r, d = .05) => kuju(P, m, x, y, z, a, d, Array.from({ length: 12 }, (_, i) => [Math.cos(i / 6 * PI) * r, Math.sin(i / 6 * PI) * r]), [0, 0]);
  const lapp = (P, m, x, y, z, a, w, h, d = .05, u) => kuju(P, m, x, y, z, a, d, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], [0, h / 2], u && (([i, j]) => [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h]));
  const aken = (P, x, y, z, a, w, h, terav, trim = 0xf2efe6, klaas = 0x34485a) => { kaar(P, trim, x, y - .15, z, a, w + .34, h + .3, .03, terav); kaar(P, klaas, x, y, z, a, w, h, .05, terav); lapp(P, trim, x, y, z, a, .07, h - .15, .07); for (const k of [.3, .58]) lapp(P, trim, x, y + h * k, z, a, w, .06, .075); };
  // gable roof, ridge along z, with both gable walls
  const viil = (P, m, g, x0, x1, z0, z1, y0, y1, o = .45) => { const c = (x0 + x1) / 2, k = (y1 - y0) / (c - x0) * o; P.nel(m, [x0 - o, y0 - k, z1 + .3], [c, y1, z1 + .3], [c, y1, z0 - .3], [x0 - o, y0 - k, z0 - .3]); P.nel(m, [c, y1, z1 + .3], [x1 + o, y0 - k, z1 + .3], [x1 + o, y0 - k, z0 - .3], [c, y1, z0 - .3]); P.kolm(g, [x0, y0, z1], [x1, y0, z1], [c, y1 - .05, z1]); P.kolm(g, [x1, y0, z0], [x0, y0, z0], [c, y1 - .05, z0]); };
  // four walls of a block seen from outside, without top
  const plokk = (P, m, x0, y0, z0, x1, y1, z1) => { P.nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); P.nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); P.nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); P.nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); };
  // a room seen from inside: boards on the floor, four walls, a flat ceiling, the collisions
  const ruum = (K, P, x0, z0, x1, z1, h, sein, porand = 0x8d6b48, lagi = 0xf0ede4) => {
    const n = Math.max(2, Math.round((x1 - x0) / 1.4)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) P.nel(porand - (i % 2) * 0x080604, [x0 + i * w, 0, z1], [x0 + (i + 1) * w, 0, z1], [x0 + (i + 1) * w, 0, z0], [x0 + i * w, 0, z0]);
    P.nel(sein, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(sein, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); P.nel(sein, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(sein, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .5, -1, z0 - .5, x0, h, z1 + .5); K.takista(x1, -1, z0 - .5, x1 + .5, h, z1 + .5); K.takista(x0, -1, z0 - .5, x1, h, z0); K.takista(x0, -1, z1, x1, h, z1 + .5); K.pind(x0, z0, x1, z1, 0);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // an action that counts how often it has been done
  const tee = (K, id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn: () => fn(K.G, K.o[id] = (K.o[id] || 0) + 1) });
  // one picture sheet: cells are drawn by name and put on walls
  const leht = (K, w) => { const u = (x, y, a, b) => [[(x + 1) / 512, 1 - (y + b - 1) / 512], [(x + a - 1) / 512, 1 - (y + b - 1) / 512], [(x + a - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]]; const m = K.tex(512, 512, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); for (const [x, y, a, b, f] of w) { g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, a, b); g.clip(); f(g, a, b); g.restore(); } }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .25; return { m, u: w.map(([x, y, a, b]) => u(x, y, a, b)) }; };
  const kiri = (q, bg = '#f2ecd8', fg = '#2a1e14', f = 'bold 44px Georgia,serif') => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = fg; g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, w / 2, h / 2 + 2, w - 24); };
  const SEIN = 0xe6bc68, VA = 0xf6f1e2, KIVI = 0x9a948a, KATUS = 0x5a4a44, TU = 0x4a2a1a, PUN = 0x8e1f2a, KU = 0xc9a03a;
  let L;
  const pildid = K => L ||= leht(K, [
    [0, 0, 448, 72, kiri('RAKVERE TEATER', '#f6f1e2', '#4a2a1a', 'bold 46px Georgia,serif')],
    // two masks
    [0, 72, 128, 128, (g, w, h) => { g.fillStyle = '#7a1c26'; g.fillRect(0, 0, w, h); for (const [x, y, c, m] of [[44, 58, '#f4e8c8', 1], [84, 74, '#c9a03a', -1]]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 30, 40, m * -.2, 0, 7); g.fill(); g.fillStyle = '#2a1410'; for (const d of [-11, 11]) { g.beginPath(); g.ellipse(x + d, y - 10, 7, 5, 0, 0, 7); g.fill(); } g.lineWidth = 6; g.strokeStyle = '#2a1410'; g.beginPath(); g.arc(x, y + (m > 0 ? 6 : 30), 15, m > 0 ? .2 : 3.4, m > 0 ? 2.9 : 6.1); g.stroke(); } }],
    // posters
    [128, 72, 128, 176, (g, w, h) => { g.fillStyle = '#1f3a5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0e0a0'; g.textAlign = 'center'; g.font = 'bold 22px Georgia,serif'; g.fillText('OPEL', 64, 36); g.fillText('JA MEHED', 64, 66); g.fillStyle = '#c83a2a'; g.fillRect(24, 100, 80, 26); g.fillRect(40, 84, 44, 20); g.fillStyle = '#111'; for (const x of [42, 88]) { g.beginPath(); g.arc(x, 128, 12, 0, 7); g.fill(); } g.fillStyle = '#f0e0a0'; g.font = '13px Georgia,serif'; g.fillText('tragöödia 3 vaatuses', 64, 162); }],
    [256, 72, 128, 176, (g, w, h) => { g.fillStyle = '#e8d8b0'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a1c22'; g.textAlign = 'center'; g.font = 'bold 18px Georgia,serif'; g.fillText('KUHU KADUS', 64, 36); g.fillText('KERBI MÜTS', 64, 66); g.beginPath(); g.ellipse(64, 122, 44, 10, 0, 0, 7); g.fill(); g.fillRect(40, 88, 48, 34); g.font = '16px Georgia,serif'; g.fillText('krimilugu', 64, 162); }],
    // the backdrop: a yard under the moon
    [0, 256, 512, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#141a3c'); q.addColorStop(1, '#4a4a6a'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#f4ecc0'; g.beginPath(); g.arc(400, 60, 30, 0, 7); g.fill(); g.fillStyle = '#20242c'; g.fillRect(0, 190, w, 66); for (const [x, b, hh] of [[30, 110, 80], [190, 150, 60], [380, 100, 90]]) { g.fillStyle = '#2a2030'; g.fillRect(x, 190 - hh, b, hh); g.beginPath(); g.moveTo(x - 10, 190 - hh); g.lineTo(x + b / 2, 150 - hh); g.lineTo(x + b + 10, 190 - hh); g.fill(); g.fillStyle = '#e8c060'; g.fillRect(x + 16, 208 - hh, 16, 18); } }]
  ]);
  const kere = (P, lahe) => {
    plokk(P, SEIN, -20.7, -5, -21.6, 22.1, 9, 0); plokk(P, SEIN, -9, -5, -.1, 9.5, 9.6, .8);
    // hipped roof
    { const a = [-21.2, 8.9, .5], b = [22.6, 8.9, .5], c = [22.6, 8.9, -22.1], d = [-21.2, 8.9, -22.1], e = [-12, 14, -10.8], f = [13.4, 14, -10.8]; P.nel(KATUS, a, b, f, e); P.nel(KATUS, c, d, e, f); P.kolm(KATUS, b, c, f); P.kolm(KATUS, d, a, e); }
    // the pediment over the middle
    P.kolm(VA, [-9.3, 9.6, .86], [9.8, 9.6, .86], [.25, 13, .86]); P.kolm(SEIN, [-7.9, 9.95, .9], [8.4, 9.95, .9], [.25, 12.6, .9]); P.nel(KATUS, [-9.6, 9.6, 1.1], [.25, 13.15, 1.1], [.25, 13.15, -5], [-9.6, 9.6, -5]); P.nel(KATUS, [.25, 13.15, 1.1], [10.1, 9.6, 1.1], [10.1, 9.6, -5], [.25, 13.15, -5]);
    if (!lahe) return;
    for (const [x0, x1, z] of [[-20.7, -9, 0], [9.5, 22.1, 0], [-9, 9.5, .8]]) { P.kast(KIVI, x0, -5, z - .1, x1, .5, z + .06); P.kast(VA, x0, 4.4, z - .1, x1, 4.7, z + .14); P.kast(VA, x0 - .1, 8.6, z - .1, x1 + .1, 9, z + .3); }
    for (const x of [-8.6, -4.9, -2.1, 2.6, 5.4, 9.1]) { P.kast(VA, x - .28, .5, .8, x + .28, 8.6, .98); P.kast(VA, x - .42, 8.1, .8, x + .42, 8.6, 1.04); }
    for (const x of [-6.8, 7.2]) { aken(P, x, 1.2, .8, 0, 1.5, 2.5, 0, VA); aken(P, x, 5.3, .8, 0, 1.5, 2.6, 0, VA); }
    for (const x of [-3.5, .25, 4]) aken(P, x, 5.3, .8, 0, 1.6, 2.8, 0, VA);
    for (const x of [-18.6, -15, -11.4, 12, 15.8, 19.6]) { aken(P, x, 1.2, 0, 0, 1.3, 2.3, 0, VA); aken(P, x, 5.3, 0, 0, 1.3, 2.4, 0, VA); }
    for (const [X, a] of [[-20.7, -H2], [22.1, H2]]) for (let i = 0; i < 4; i++) { aken(P, X, 1.2, -3 - i * 5, a, 1.3, 2.3, 0, VA); aken(P, X, 5.3, -3 - i * 5, a, 1.3, 2.4, 0, VA); }
    for (let i = 0; i < 9; i++) { const x = -17 + i * 4.3; aken(P, x, 1.2, -21.6, PI, 1.3, 2.3, 0, VA); aken(P, x, 5.3, -21.6, PI, 1.3, 2.4, 0, VA); }
    // the doors in the middle, the name and the masks
    for (const x of [-1.6, 1.6]) { lapp(P, VA, x * .7, 0, .8, 0, 1.6, 3.3, .2); lapp(P, TU, x * .7, 0, .8, 0, 1.3, 3, .23); }
    lapp(P, KU, -.12, 1.3, .8, 0, .08, .5, .26); lapp(P, KU, .12, 1.3, .8, 0, .08, .5, .26);
    lapp(P, L.m, .25, 3.55, .8, 0, 6.2, 1, .3, L.u[0]); ketas(P, KU, .25, 10.8, .92, 0, .9, .02); lapp(P, L.m, .25, 10.2, .92, 0, 1.2, 1.2, .06, L.u[1]);
    for (const [x, i] of [[-13.2, 2], [13.9, 3]]) lapp(P, L.m, x, 1.1, 0, 0, 1.5, 2.1, .2, L.u[i]);
  };

  Koht({
    id: 'rakvere_teater', nimi: 'Rakvere teater', x: 91684.5, z: 6523, a: .31, r: 48, kaugus: 500, etak: [6130518], takso: [91695, 6549, 1.9],
    valis(K) {
      pildid(K); const P = Pliiats(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1); for (let i = 0; i < 6; i++) { const z0 = .85 + i * 1.3, z1 = z0 + 1.3, q = (x, z) => [x, maa(x, z) + .05, z]; P.nel(i % 2 ? 0xb4ac9c : 0xa8a090, q(-2.4, z1), q(2.4, z1), q(2.4, z0), q(-2.4, z0)); }
      P.lopp();
      K.takista(-20.7, -5, -21.6, -9, 9, 0); K.takista(9.5, -5, -21.6, 22.1, 9, 0); K.takista(-9, -5, -21.6, 9.5, 9, .5); K.takista(-9, -5, .5, -1.3, 9, .85); K.takista(1.3, -5, .5, 9.5, 9, .85);
      K.pind(-2, .4, 2, 1.4, .02);
      K.uks(0, .95, 0, { to: 'fuajee', label: 'Astu teatrisse', w: 2.4 });
      const taat = K.inimene({ x: 4, z: 3.6, a: -.4, nimi: 'uksehoidja Aksel', pose: 'seisab', jutt: ['etendus algab, kui näitleja ärkab', 'vana mõis, uued draamad', 'telefon hääletuks, õlu välja', 'täna on vaba koht. üks'], look: { top: 0x2a2430, hair: 0x9a9a9a, age: 62 } });
      tee(K, 'sammas', -5, 3.2, 'Deklameeri trepil', (G, n) => { G.say(G.P, ['OLLA VÕI MITTE OLLA', 'KUS ON MINU ÕLU', 'MA OLEN KUNINGAS'][(n - 1) % 3], 2.4); hiljem(K, 2.4, () => G.say(taat, ['proov on sees, mine saali', 'valjemini, Tallinn ei kuulnud', 'palka ei maksa'][(n - 1) % 3], 2.4)); if (n == 1) G.add(30, 'esinesid teatri ees'); }, 1.6);
    },
    kauge(K) { World.ground(91684.5, 6523); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 5, valgus: { taevas: 0xfff0d8, maa: 0x7a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K); ruum(K, P, -9, -7.6, 9, -.2, 4.2, 0xecd8a8, 0x7a4a32);
        P.nel(PUN, [-1.3, .012, -.3], [1.3, .012, -.3], [1.3, .012, -7.5], [-1.3, .012, -7.5]);
        for (const x of [-.95, .95]) { lapp(P, VA, x, 0, -.22, PI, 1.7, 3.2, .02); lapp(P, TU, x, 0, -.22, PI, 1.45, 3, .05); }
        lapp(P, VA, 0, 0, -7.58, 0, 3.2, 3.2, .03); lapp(P, TU, 0, 0, -7.58, 0, 2.7, 2.9, .06); lapp(P, L.m, 0, 3.35, -7.58, 0, .8, .75, .05, L.u[1]);
        K.uks(0, -.45, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(0, -7.45, 0, { to: 'saal', label: 'Mine saali', w: 2.4 });
        for (const [x, i] of [[-3.6, 2], [3.6, 3]]) { lapp(P, KU, x, 1.15, -7.58, 0, 1.5, 2.1, .02); lapp(P, L.m, x, 1.2, -7.58, 0, 1.4, 1.95, .04, L.u[i]); }
        // cloakroom by one wall, buffet by the other
        P.kast(TU, 5.4, 0, -6.2, 6, 1.05, -2); P.kast(VA, 5.35, 1.05, -6.25, 6.05, 1.12, -1.95); K.takista(5.35, 0, -6.25, 6.05, 1.15, -1.95);
        P.kast(KU, 8.3, 1.9, -6.6, 8.4, 1.96, -1.6); for (let i = 0; i < 7; i++) { const z = -6.2 + i * .72; P.kast([0x3a4a6a, 0x5a3a2a, 0x2a2a2e, 0x6a6a4a, 0x8a2a2a, 0x3a5a3a, 0x5a5a62][i], 8.15, .8, z - .24, 8.55, 1.85, z + .24); }
        const garder = K.inimene({ x: 7, z: -4.6, a: -H2, nimi: 'garderoobitädi Ere', pose: 'seisab', jutt: ['number kuus, ära kaota', 'jope saad pärast teist vaatust', 'siia on jäetud hullemaid asju'], look: { top: 0x4a3a5a, hair: 0xd0d0d0, glasses: 1, age: 70, female: 1 } });
        P.kast(TU, -7.4, 0, -6.2, -6.6, 1.05, -2); P.kast(VA, -7.45, 1.05, -6.25, -6.55, 1.12, -1.95); K.takista(-7.45, 0, -6.25, -6.55, 1.15, -1.95);
        for (let i = 0; i < 5; i++) { P.toru(0xd8e8f0, -7, 1.12, -5.6 + i * .5, .07, .09, .18, 7); P.toru(0xc8903a, -7, 1.12, -3 + i * .22, .08, .06, .07, 7); }
        const puhvet = K.inimene({ x: -8.2, z: -4, a: H2, nimi: 'puhvetipoiss Sander', pose: 'seisab', jutt: ['vaheajal on järjekord', 'kihisev vesi, nagu kuulsustel', 'pirukas on rekvisiit. nali'], look: { top: 0xf0ece0, hair: 0x6a3a1a, age: 22 } });
        K.asi('pink', -4, -1, PI, {}); K.iste(-4, -1, PI, { h: .45 }); K.asi('peegel', 4, -.35, PI, {});
        tee(K, 'jope', 4.6, -3, 'Anna jope ära', (G, n) => { G.say(garder, ['number kuus', 'sul polnud jopet. võtsin särgi', 'number on ikka kuus'][(n - 1) % 3], 2.4); heli(K, 'klirin'); if (n == 1) G.add(30, 'jätsid jope garderoobi'); }, 1.3);
        tee(K, 'limps', -5.8, -4, 'Osta limonaad, 2 €', (G, n) => { if (!G.maksa?.(2)) return G.say(puhvet, 'vesi on kraanist', 2.2); heli(K, 'klirin'); G.fx?.('gulp'); G.say(G.P, 'kultuurne krõks', 2.2); if (n == 1) G.add(40, 'jõid teatripuhveti limonaadi'); }, 1.3);
        P.lopp(); K.valgus(0, 3.6, -4, 0xffe8c0, 9, 14);
      } },
      saal: { h: 7, valgus: { taevas: 0xd8c0b0, maa: 0x5a3a34, jou: .8 }, tee(K) {
        pildid(K); const P = Pliiats(K); ruum(K, P, -9, -21.4, 9, -8.2, 6.4, 0x7a2c30, 0x5a3a2a, 0x3a2a30);
        lapp(P, TU, 0, 0, -8.22, PI, 2.6, 3, .03); K.uks(0, -8.4, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.4 });
        // the stage, its steps, backdrop and golden frame
        P.kast(0x8a6238, -7, 0, -21.4, 7, .78, -16.6); for (let i = 0; i < 9; i++) P.kast(0x74502e, -7 + i * 1.55, .78, -21.4, -6.96 + i * 1.55, .795, -16.6);
        for (const [z, h] of [[-16.6, .52], [-16.15, .26]]) P.kast(0x6a4a2e, -1.2, 0, z, 1.2, h, z + .45);
        K.pind(-7, -21.3, 7, -16.6, .8); K.pind(-1.2, -16.6, 1.2, -15.7, (x, z) => z < -16.15 ? .52 : .26);
        K.takista(-9, 0, -21.4, -7, 5, -16.6); K.takista(7, 0, -21.4, 9, 5, -16.6); K.takista(-7, -.5, -16.8, -1.2, .7, -16.6); K.takista(1.2, -.5, -16.8, 7, .7, -16.6);
        for (const s of [-1, 1]) { P.kast(VA, Math.min(s * 7, s * 9), 0, -17, Math.max(s * 7, s * 9), 6.4, -16.6); P.kast(KU, s * 7 - .15, 0, -16.62, s * 7 + .15, 5.3, -16.52); }
        P.kast(VA, -7, 5.3, -17, 7, 6.4, -16.6); P.kast(KU, -7.15, 5.15, -16.62, 7.15, 5.35, -16.52); lapp(P, L.m, 0, 5.45, -16.6, 0, .9, .85, .03, L.u[1]);
        lapp(P, L.m, 0, .8, -21.38, 0, 12, 4.6, .02, L.u[4]);
        // the curtain in two halves, drawn to the sides
        const riie = [-1, 1].map(s => { const g = new T.Group(); for (let i = 0; i < 10; i++) { const q = K.mesh(new T.CylinderGeometry(.36, .4, 4.4, 6), K.mat(i % 2 ? PUN : 0x7a1824), s * (i * .7 + .35), 3, -17.2); q.scale.z = .5; g.add(q); } K.g.add(g); K.lahti(g); return g; });
        let kinni = !!K.o.kinni, k = kinni ? 0 : 1; const sea = () => riie.forEach((g, i) => { const s = i ? 1 : -1; g.scale.x = 1 - k * .72; g.position.x = s * 7 * k * .72; }); sea(); K.tick(dt => { const v = kinni ? 0 : 1; if (Math.abs(k - v) > .001) { k += Math.sign(v - k) * Math.min(Math.abs(v - k), dt * .5); sea(); } });
        const pk = []; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) pk.push([s * 3.6, -14.4 + i * 1.3, PI]); K.kobar('ootetoolid', pk, { n: 6, w: 3.4, col: PUN });
        for (const [x, z] of [[2.6, -14.4], [-2.6, -13.1], [3.7, -11.8], [-4.2, -10.5]]) K.iste(x, z, PI, { h: .42 });
        const naitleja = K.inimene({ x: -3, z: -19.2, y: .8, a: .3, nimi: 'näitleja Ingrid', pose: 'seisab', jutt: ['astu lavale, ära karda', 'mul on täna kolm surma', 'tekst on peas. kusagil', 'aplaus on parem kui palk'], look: { top: 0x2a5a6a, hair: 0x3a1a10, age: 31, female: 1 } });
        K.inimene({ x: -2.6, z: -11.8, a: PI, nimi: 'kriitik Harald', pose: 'istub', jutt: ['ma magan silmad lahti', 'esimene vaatus oli pikk', 'lavale on vaja julgust. või õlut'], look: { top: 0x1c1c20, hair: 0xb0b0b0, glasses: 1, age: 69 } });
        tee(K, 'kummarda', 0, -17.6, 'Kummarda publikule', (G, n) => { if (kinni) return G.say(G.P, 'eesriie on ees', 2); G.toast('PLAKS PLAKS PLAKS', n == 1 ? 'huge' : ''); G.cheer?.(G.P); heli(K, 'klirin'); hiljem(K, 2, () => G.say(naitleja, ['täitsa loomulik', 'kummardad nagu pensionär', 'veel kord ja ma olen kade'][(n - 1) % 3], 2.4)); if (n == 1) G.add(100, 'seisid Rakvere teatri laval'); }, 1.5, .8);
        tee(K, 'monoloog', 3, -18.6, 'Loe monoloogi', (G, n) => { const t = [['oh opel, miks sa ei käivitu', 'ma andsin sulle kõik', 'isegi õli'], ['olla kaine või mitte', 'see on küsimus', 'vist mitte'], ['Kerb, kus on su müts', 'ilma selleta pole sa sina', 'müts, tule koju']][(n - 1) % 3]; t.forEach((q, i) => hiljem(K, i * 2.3, () => G.say(G.P, q, 2.2))); hiljem(K, 7, () => G.toast('keegi saalis nuuksub')); if (n == 1) G.add(80, 'lugesid monoloogi'); }, 1.5, .8);
        tee(K, 'eesriie', -5.6, -15.7, 'Tõmba eesriiet', (G, n) => { kinni = !kinni; K.o.kinni = kinni ? 1 : 0; heli(K, 'sammud'); G.say(G.P, kinni ? 'etendus läbi' : 'uus vaatus', 2); if (n == 1) G.add(30, 'vedasid eesriiet'); }, 1.4);
        P.lopp(); K.valgus(0, 5, -19, 0xfff0d0, 9, 14); K.valgus(0, 5, -12, 0xffd8b0, 6, 14);
      } }
    }, tapp: []
  });
}
