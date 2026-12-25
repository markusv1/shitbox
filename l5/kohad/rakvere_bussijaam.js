// Rakvere bussijaam: the long glass station with a flat roof, the platforms under a canopy along the side, a parked bus and one that comes when waited for; inside the waiting hall with a pie kiosk, ticket window, timetable and benches. Frame: the door at the south end, +z out, +x east.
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
  const KLAAS = 0x6a8a9a, POST = 0x3a4046, SEIN = 0xd8d4cc, KAT = 0x4a5056, KOLL = 0xf0c030, PU = 0x8a6238;
  let L;
  const pildid = K => L ||= leht(K, [
    [0, 0, 384, 64, kiri('RAKVERE BUSSIJAAM', '#1f4a7a', '#ffffff', 'bold 34px Arial,sans-serif')],
    [0, 64, 256, 224, (g, w, h) => { g.fillStyle = '#101418'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0c030'; g.font = 'bold 20px Arial,sans-serif'; g.textAlign = 'left'; g.fillText('VÄLJUMINE', 12, 26); g.fillStyle = '#e8e8e8'; g.font = '18px Arial,sans-serif'; [['08:15', 'Tallinn'], ['09:40', 'Tartu'], ['11:05', 'Haljala'], ['12:30', 'Väike-Maarja'], ['15:00', 'Narva'], ['17:45', 'Tallinn'], ['??:??', 'Võru, vist']].forEach(([a, b], i) => { g.fillText(a, 12, 56 + i * 25); g.fillText(b, 90, 56 + i * 25); }); }],
    [256, 64, 256, 64, kiri('KIOSK PIRUKAS', '#a8342a', '#fff4d0', 'bold 30px Arial,sans-serif')],
    [256, 128, 256, 48, kiri('TALLINN', '#101418', '#f0c030', 'bold 32px Arial,sans-serif')],
    [256, 176, 256, 48, kiri('TARTU', '#101418', '#f0c030', 'bold 32px Arial,sans-serif')],
    [0, 288, 512, 56, kiri('PLATVORM  1    2    3', '#e8e8e0', '#1f4a7a', 'bold 32px Arial,sans-serif')]
  ]);
  const ruut = (P, x, y, z, a, w, h) => { lapp(P, POST, x, y - .1, z, a, w + .2, h + .2, .03); lapp(P, a == H2 || a == -H2 ? KLAAS : 0xbcd8ea, x, y, z, a, w, h, .05); lapp(P, POST, x, y, z, a, .07, h, .07); };
  // a long-distance bus, nose towards +z, standing on the middle of its floor
  const buss = (P, x, z, v, silt) => {
    P.kast(v, x - 1.3, .55, z - 5.5, x + 1.3, 1.6, z + 5.5); P.kast(0x22303c, x - 1.28, 1.6, z - 5.45, x + 1.28, 2.75, z + 5.45); P.kast(0xf2f2ee, x - 1.3, 2.75, z - 5.5, x + 1.3, 3.2, z + 5.5);
    for (let i = 0; i < 6; i++) for (const s of [-1.3, 1.3]) P.kast(v, x + s - .02, 1.6, z - 5.5 + i * 2.18, x + s + .02, 2.75, z - 5.35 + i * 2.18);
    for (const s of [-1, 1]) for (const k of [-3.6, 3.4]) { ketas(P, 0x161618, x + s * 1.3, .55, z + k, s * H2, .55, .04); ketas(P, 0xb8bcc0, x + s * 1.3, .55, z + k, s * H2, .25, .07); }
    lapp(P, L.m, x, 2.72, z + 5.5, 0, 1.9, .4, .03, L.u[silt]); for (const s of [-.95, .95]) lapp(P, 0xfff0b0, x + s, .8, z + 5.5, 0, .35, .25, .03); P.kast(0x2c2c30, x - 1.32, .5, z - 5.55, x + 1.32, .7, z + 5.55);
  };
  const kere = (P, lahe) => {
    // the hall of glass with a flat roof, a lower long wing behind it
    plokk(P, KLAAS, -6.4, -1, -18, 6.4, 5.2, 0); P.kast(KAT, -7.2, 5.2, -18.6, 7.2, 5.6, 1.4);
    plokk(P, SEIN, -6.4, -1, -43.8, 6.4, 3.6, -18); P.kast(KAT, -10.6, 3.6, -46, 7, 3.9, -18);
    if (!lahe) return;
    for (let i = 0; i <= 6; i++) { const x = -6.4 + i * 2.133; P.kast(POST, x - .07, 0, -.05, x + .07, 5.2, .1); } for (const y of [.02, 2.9, 5.05]) P.kast(POST, -6.45, y, -.05, 6.45, y + .15, .12);
    for (let i = 0; i <= 8; i++) { const z = -18 + i * 2.25; for (const x of [-6.4, 6.4]) P.kast(POST, x - .09, 0, z - .07, x + .09, 5.2, z + .07); } for (const y of [2.9, 5.05]) for (const x of [-6.4, 6.4]) P.kast(POST, x - .1, y, -18, x + .1, y + .15, 0);
    for (let i = 0; i < 8; i++) { ruut(P, -6.4, .9, -20.5 - i * 2.9, -H2, 1.6, 1.8); ruut(P, 6.4, .9, -20.5 - i * 2.9, H2, 1.6, 1.8); }
    for (const x of [-.75, .75]) { lapp(P, POST, x, 0, .1, 0, 1.45, 2.7, .03); lapp(P, 0x9ac0d0, x, .12, .1, 0, 1.2, 2.45, .06); }
    lapp(P, L.m, 0, 4, .1, 0, 8.4, 1.1, .1, L.u[0]);
    // canopy posts and the platforms along the west side
    for (let z = -20; z >= -44; z -= 6) P.kast(POST, -10.3, -.5, z - .08, -10.14, 3.6, z + .08);
    P.kast(0xb8b4aa, -10.8, -.5, -46, -6.4, .08, -18); lapp(P, L.m, -6.4, 2.85, -31, -H2, 9, .7, .12, L.u[5]);
    for (const z of [-23, -35]) { P.kast(PU, -7.3, .45, z - 1.2, -6.7, .52, z + 1.2); for (const q of [-1, 1]) P.kast(POST, -7.2, .08, z + q - .05, -6.8, .45, z + q + .05); }
    buss(P, -13.2, -38, 0x2a6ab0, 4);
  };

  Koht({
    id: 'rakvere_bussijaam', nimi: 'Rakvere bussijaam', x: 92516.6, z: 6918.4, a: .562, r: 55, kaugus: 350, etak: [285223], takso: [92530, 6925, 1.8],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-6.4, -2, -18, 6.4, 6, -.2); K.takista(-6.4, -2, -43.8, 6.4, 4, -18); K.takista(-14.5, -1, -43.5, -11.9, 3.2, -32.5);
      for (let z = -20; z >= -44; z -= 6) K.ring(-10.22, z, .12, -1, 3.6);
      K.pind(-10.8, -46, -6.4, -18, .08); for (const z of [-23, -35]) K.iste(-7, z, -H2, { h: .44, y: .08 });
      K.uks(0, .3, 0, { to: 'saal', label: 'Astu ootesaali', w: 2.4 });
      // the bus that comes when waited for
      const B = Pliiats(K), g0 = new T.Group(); K.g.add(g0); { const vana = K.g; const enne = vana.children.length; buss(B, 0, 0, KOLL, 3); B.lopp(); for (const c of vana.children.slice(enne)) g0.add(c); } K.lahti(g0); g0.visible = false; g0.position.set(-13.2, 0, -90);
      let t0 = -1; K.tick(dt => { if (t0 < 0) return; t0 += dt; const z = t0 < 6 ? -90 + 68 * (1 - (1 - t0 / 6) ** 2) : t0 < 12 ? -22 : -22 + (t0 - 12) ** 2 * 2.6; g0.position.z = z; if (z > 45 || t0 > 20) { t0 = -1; g0.visible = false; } });
      const juht = K.inimene({ x: -8.4, z: -20, a: -H2, nimi: 'bussijuht Margus', pose: 'seisab', jutt: ['graafik on soovituslik', 'peale ainult piletiga. või hea jutuga', 'Tallinna buss on kollane', 'mootor töötab, mina mitte'], look: { top: 0x2f4a78, hair: 0x6a5a4a, age: 49 } });
      tee(K, 'buss', -8.6, -27, 'Oota bussi', (G, n) => { if (t0 >= 0) return G.say(G.P, 'juba tuleb', 1.6); t0 = 0; g0.visible = true; g0.position.z = -90; G.say(G.P, 'no tule juba', 2); hiljem(K, 6.3, () => { heli(K, 'klirin'); G.say(juht, ['Tallinn! kes tuleb', 'täis. järgmine homme', 'uksed lähevad kinni, mõtle ruttu'][(n - 1) % 3], 2.6); }); hiljem(K, 11, () => G.say(G.P, ['jäin vaatama. läks ära', 'opel on ju olemas', 'ma niisama vaatasin'][(n - 1) % 3], 2.4)); if (n == 1) G.add(60, 'ootasid bussi ja see tuligi'); }, 1.8);
      tee(K, 'sinine', -8.6, -38, 'Koputa bussile', (G, n) => { heli(K, 'sammud'); G.say(G.P, ['juht magab', 'see läheb Tartusse, kunagi', 'keegi vaatas aknast vastu v'][(n - 1) % 3], 2.4); }, 2);
    },
    kauge(K) { World.ground(92516.6, 6918.4); const P = Pliiats(K); plokk(P, KLAAS, -6.4, -1, -18, 6.4, 5.4, 0); plokk(P, SEIN, -6.4, -1, -43.8, 6.4, 3.9, -18); P.lopp(); },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xf4f8ff, maa: 0x7a7468 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, I = K.G.item;
        ruum(K, P, -6.1, -17.6, 6.1, -.3, 4.4, 0xd6dade, 0x8a8a88);
        for (let z = -15.5; z < 0; z += 3.2) for (const [X, a] of [[-6.08, H2], [6.08, -H2]]) { lapp(P, POST, X, 1.1, z, a, 2.4, 2.6, .03); lapp(P, 0xbcd8ea, X, 1.2, z, a, 2.2, 2.4, .05); lapp(P, POST, X, 1.2, z, a, .07, 2.4, .07); }
        for (const x of [-.75, .75]) { lapp(P, POST, x, 0, -.32, PI, 1.45, 2.7, .02); lapp(P, 0x9ac0d0, x, .12, -.32, PI, 1.2, 2.45, .05); }
        K.uks(0, -.55, PI, { to: null, label: 'Mine välja', w: 2.4 });
        // the kiosk in the far corner
        P.kast(0xa8342a, -5.6, 0, -15.6, -.8, 1.05, -14.8); P.kast(0xf2ead8, -5.7, 1.05, -15.7, -.7, 1.13, -14.7); K.takista(-5.7, 0, -15.7, -.7, 1.2, -14.7); for (const x of [-5.6, -.9]) P.kast(0xa8342a, x, 1.13, -14.9, x + .1, 2.7, -14.8); P.kast(0xa8342a, -5.6, 2.7, -15, -.8, 3.4, -14.75); lapp(P, L.m, -3.2, 2.75, -14.75, 0, 3, .65, .02, L.u[2]);
        for (let i = 0; i < 6; i++) { const x = -5.1 + i * .34; P.toru(0xc8903a, x, 1.13, -15.1, .13, .09, .1, 7); } P.kast(0xc8ced2, -2, 1.13, -15.5, -1.2, 1.7, -15);
        for (const y of [1, 1.7]) { P.kast(PU, -5.6, y, -17.6, -.9, y + .06, -17.2); for (let i = 0; i < 11; i++) P.kast([0xd83a3a, 0x3a7a4a, 0xf0c030, 0x3a5a9a][i % 4], -5.4 + i * .4, y + .06, -17.55, -5.18 + i * .4, y + .4, -17.3); }
        const muuja = K.inimene({ x: -3.2, z: -16.3, a: 0, nimi: 'kioskitädi Reet', pose: 'seisab', jutt: ['pirukas on soe. või oli', 'lehte ei ole, ristsõna on', 'peenraha, palun. palun-palun', 'iga bussiga tuleb üks näljane'], look: { top: 0xb04a3a, hair: 0xb89a6a, glasses: 1, age: 57, female: 1 } });
        // ticket window, timetable, benches
        P.kast(0x8a9298, 2.4, 0, -17.6, 5.8, 1.1, -16.4); P.kast(0x8a9298, 2.4, 2.4, -17.6, 5.8, 3, -16.4); for (const x of [2.4, 4, 5.7]) P.kast(POST, x, 1.1, -16.5, x + .1, 2.4, -16.4); K.takista(2.4, 0, -17.6, 5.8, 3, -16.4);
        const kassa = K.inimene({ x: 4.8, z: -16.9, a: 0, nimi: 'piletimüüja Anne', pose: 'seisab', jutt: ['kuhu? ja miks', 'kaardiga saab, südamega ei saa', 'lõunal olen ühest kaheni'], look: { top: 0x3a5a7a, hair: 0x5a3a2a, age: 44, female: 1 } });
        lapp(P, L.m, 6.06, 1.3, -7.6, -H2, 2.2, 1.95, .03, L.u[1]);
        for (const [x, z, a] of [[-4.8, -5, H2], [-4.8, -8.6, H2], [2.4, -10, 0], [-2.4, -10, 0]]) { K.asi('ootetoolid', x, z, a, {}); K.iste(x, z, a, { h: .42 }); }
        K.inimene({ x: -4.8, z: -8.6, a: H2, nimi: 'ootaja Ilmar', pose: 'istub', jutt: ['ootan Tartu bussi. teisipäevast', 'pink on juba minu kujuga', 'ära istu koti peale, seal on muna'], look: { top: 0x5a5a3a, hair: 0x8a8a8a, age: 68 } });
        K.asi('automaat', 5.5, -3.4, -H2, {});
        if (I) I.rakvere_pirukas ||= { n: 'pirukas', sook: 1, make: () => { const g = new T.Group(), q = K.mesh(new T.SphereGeometry(.1, 8, 6), K.mat(0xc8903a), 0, .08, 0, g); q.scale.set(1.5, .6, .9); return g; } };
        tee(K, 'pirukas', -3.6, -13.9, 'Osta pirukas, 2 €', (g, n) => { if (!g.maksa?.(2)) return g.say(muuja, 'ilma rahata ainult lõhn', 2.4); heli(K, 'klirin'); g.take?.('rakvere_pirukas'); g.say(muuja, K.pick(['liha-riisi, ära küsi', 'kapsas. üllatus', 'see oli viimane soe']), 2.4); if (n == 1) g.add(50, 'ostsid jaamapiruka'); }, 1.3);
        K.tegu({ id: 'soo', x: 0, z: -9, r: 12, taga: 2, on: () => G().S.hand == 'rakvere_pirukas', label: 'Söö pirukas', fn: () => { const g = G(); g.setHand?.(null); g.fx?.('gulp'); g.say(g.P, K.pick(['MMM. jaam toidab', 'soe sees, kõht rahul', 'leidsin kapsa']), 2.4); if (!K.o.soodud) { K.o.soodud = 1; g.add(40, 'sõid piruka ära'); } } });
        tee(K, 'graafik', 4.8, -7.6, 'Loe sõiduplaani', (g, n) => { g.say(g.P, ['Tallinn iga natukese aja tagant', 'Võru, vist. vist', 'minu buss läks eile'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'lugesid sõiduplaani läbi'); }, 1.6);
        tee(K, 'pilet', 4, -15.6, 'Küsi piletit', (g, n) => { g.say(g.P, ['üks pilet sinna, kus on õlu', 'kaks täiskasvanut ja Kak', 'tagasi ka. ma kardan'][(n - 1) % 3], 2.4); hiljem(K, 2.5, () => g.say(kassa, ['sinna buss ei käi', 'Kak sõidab pagasiruumis', 'tagasisõit on kallim'][(n - 1) % 3], 2.4)); if (n == 1) g.add(30, 'küsisid kummalist piletit'); }, 1.4);
        tee(K, 'kaalu', 4.2, -2, 'Astu kaalule', (g, n) => { heli(K, 'klirin'); g.say(g.P, ['kaks kilo pirukaid juures', 'kaal ütleb: üks korraga', 'vale kaal'][(n - 1) % 3], 2.4); }, 1.2);
        P.kast(0x54585e, 3.8, 0, -2.4, 4.6, .12, -1.6); P.kast(0x54585e, 4.6, 0, -2.05, 4.72, 1.3, -1.95); ketas(P, 0xf4f0e0, 4.6, 1.45, -2, -H2, .24, .02);
        P.lopp(); K.valgus(0, 3.8, -5, 0xfff4e0, 8, 14); K.valgus(-1, 3.8, -13, 0xffe8c0, 8, 14);
      } }
    }, tapp: []
  });
}
