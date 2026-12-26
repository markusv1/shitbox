// Rakvere Pikk tänav: a stretch of the old street with wooden town houses in mustard, green and ochre boards, white window frames, a café and a craft shop to step into, a pocket square with benches, deck chairs and a drawing of the street in 1865, flower boxes, lamps and a street musician. Frame: by the house fronts, +z east to the street, +x north.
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
  const VA = 0xf6f2e6, KIVI = 0x9a948a, TU = 0x4a2e1c, PU = 0x8a6238, AKEN = 0x3a5468;
  let L;
  const pildid = K => L ||= leht(K, [
    [0, 0, 384, 56, kiri('KOHVIK PIKK LONKS', '#3a2418', '#f0d890')],
    [0, 56, 384, 56, kiri('KÄSITÖÖAIT', '#20444a', '#f4ecd0')],
    [0, 112, 320, 160, (g, w, h) => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a2a1c'; g.textAlign = 'center'; g.font = 'bold 40px Georgia,serif'; g.fillText('PIKK TÄNAV', w / 2, 44); g.font = '26px Georgia,serif'; g.fillText('aastal 1865', w / 2, 76); for (let i = 0; i < 6; i++) { const x = 20 + i * 48, y = 98 + (i % 2) * 8; g.fillRect(x, y, 40, 154 - y); g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 20, y - 18); g.lineTo(x + 44, y); g.fill(); g.fillStyle = '#e8c860'; g.fillRect(x + 8, y + 12, 8, 12); g.fillRect(x + 24, y + 12, 8, 12); g.fillStyle = '#3a2a1c'; } }],
    [320, 112, 192, 160, (g, w, h) => { g.fillStyle = '#24261f'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8e4d0'; g.font = 'bold 26px Georgia,serif'; g.textAlign = 'center'; ['TÄNA', 'kohv 2 €', 'kringel 3 €', 'seljanka 5 €', 'jutt tasuta'].forEach((q, i) => g.fillText(q, w / 2, 30 + i * 29)); }],
    [0, 272, 512, 56, kiri('KINDAD  SOKID  PUULUSIKAD', '#f4ecd0', '#5a2a20', 'bold 30px Georgia,serif')]
  ]);
  // a wooden town house front to back: boards, white window frames, a steep roof along the street
  const maja = (P, x0, x1, z0, z1, h, v, katus, aknad, uksX, lahe) => {
    plokk(P, v, x0, -1.5, z0, x1, h, z1);
    const c = (z0 + z1) / 2, r = h + Math.min(4, (z1 - z0) * .32), o = .4;
    P.nel(katus, [x0 - .3, h - .1, z1 + o], [x1 + .3, h - .1, z1 + o], [x1 + .3, r, c], [x0 - .3, r, c]); P.nel(katus, [x1 + .3, h - .1, z0 - o], [x0 - .3, h - .1, z0 - o], [x0 - .3, r, c], [x1 + .3, r, c]);
    P.kolm(v, [x1, h, z1], [x1, h, z0], [x1, r - .05, c]); P.kolm(v, [x0, h, z0], [x0, h, z1], [x0, r - .05, c]);
    if (!lahe) return;
    P.kast(KIVI, x0 - .04, -1.5, z1 - .1, x1 + .04, .45, z1 + .05); P.kast(VA, x0 - .08, h - .25, z1 - .05, x1 + .08, h, z1 + .1); for (const x of [x0, x1]) P.kast(VA, x - .12, .45, z1 - .1, x + .12, h - .25, z1 + .08);
    for (let x = x0 + .45; x < x1 - .2; x += .45) P.kast(v - 0x141414, x, .45, z1, x + .04, h - .25, z1 + .015);
    if (h > 5) P.kast(VA, x0, 3.3, z1 - .05, x1, 3.48, z1 + .09);
    const aken1 = (x, y, w, q) => { lapp(P, VA, x, y - .14, z1, 0, w + .34, q + .34, .04); P.kolm(VA, [x - w / 2 - .25, y + q + .2, z1 + .08], [x + w / 2 + .25, y + q + .2, z1 + .08], [x, y + q + .48, z1 + .08]); lapp(P, AKEN, x, y, z1, 0, w, q, .06); lapp(P, VA, x, y, z1, 0, .07, q, .08); lapp(P, VA, x, y + q * .66, z1, 0, w, .06, .085); P.kast(VA, x - w / 2 - .22, y - .2, z1, x + w / 2 + .22, y - .12, z1 + .16); };
    for (const x of aknad) { if (Math.abs(x - uksX) > 1.6) aken1(x, 1.15, 1.15, 1.6); if (h > 5) aken1(x, 4.2, 1.05, 1.5); }
    lapp(P, VA, uksX, 0, z1, 0, 1.9, 3, .05); lapp(P, 0x6a3a24, uksX, 0, z1, 0, 1.5, 2.55, .08); lapp(P, 0x4a2414, uksX, 0, z1, 0, .06, 2.55, .1); lapp(P, AKEN, uksX, 2.62, z1, 0, 1.5, .3, .08); P.kast(KIVI, uksX - 1, -.6, z1, uksX + 1, .08, z1 + .5);
  };
  const kere = (P, lahe) => {
    maja(P, -.3, 17.4, -13.5, 0, 7, 0xd8b056, 0x8e3f30, [1.6, 4.4, 11.4, 14.2, 8], 8, lahe);
    maja(P, -20, -6.5, -9.4, .9, 4.2, 0x8fae92, 0x4a4e52, [-18, -15.6, -10.4, -8.2], -13, lahe);
    maja(P, -35.8, -20.05, -9.4, 1.1, 3.9, 0xb4604a, 0x7a3a30, [-33, -30, -26, -23], -28, lahe);
    plokk(P, 0xc8b890, -35.8, -1.5, -16, -26.5, 3.2, -9.4); plokk(P, 0xa89878, -15.8, -1.5, -15.7, -8, 3.2, -9.4); P.toru(0x4a4e52, -31.15, 3.2, -12.7, 6, .1, 1.8, 4, PI / 4); P.toru(0x4a4e52, -11.9, 3.2, -12.5, 5, .1, 1.6, 4, PI / 4);
  };

  Koht({
    id: 'rakvere_pikk_tanav', nimi: 'Rakvere Pikk tänav', x: 91984, z: 6860, a: H2, r: 40, kaugus: 350, etak: [279525, 284683], takso: [91988, 6857, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      K.takista(-.3, -2, -13.5, 17.4, 9, 0); K.takista(-35.8, -2, -9.4, -20, 6, 1.1); K.takista(-20, -2, -9.4, -6.5, 6, .9); K.takista(-35.8, -2, -16, -26.5, 4, -9.4); K.takista(-15.8, -2, -15.7, -8, 4, -9.4);
      lapp(P, L.m, 8, 3.35, 0, 0, 5.6, .8, .12, L.u[0]); lapp(P, L.m, 10, .7, 0, 0, 1.2, 1.1, .12, L.u[3]); lapp(P, L.m, -13, 3.15, .9, 0, 3.8, .55, .12, L.u[1]); lapp(P, L.m, -9.3, .5, .9, 0, 3, .4, .14, L.u[4]);
      // the pocket square between the houses: paving, concrete benches, deck chairs, the old street drawn on a board
      for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) { const x = -6.4 + i, z = -10 + j * 1.4, q = (x, z) => [x, maa(x, z) + .05, z]; P.nel((i + j) % 2 ? 0xb8b0a0 : 0xa8a090, q(x, z + 1.4), q(x + 1, z + 1.4), q(x + 1, z), q(x, z)); }
      { const h = maa(-3.4, -9.6); for (const x of [-5.6, -1.4]) P.kast(0x5a5a5e, x, h, -9.75, x + .15, h + 2.6, -9.55); P.kast(TU, -5.6, h + .9, -9.72, -1.25, h + 2.75, -9.6); lapp(P, L.m, -3.42, h + 1, -9.6, 0, 3.9, 1.65, .03, L.u[2]); K.takista(-5.7, h - 1, -9.8, -1.2, h + 3, -9.5); }
      for (const [x, z] of [[-5.3, -6], [-1.5, -6]]) { const h = maa(x, z); P.kast(0xb4b0a8, x - .4, h - .3, z - 1, x + .4, h + .46, z + 1); P.kast(PU, x - .42, h + .46, z - 1.02, x + .42, h + .52, z + 1.02); K.takista(x - .42, h - .3, z - 1, x + .42, h + .52, z + 1); K.iste(x + (x < -3 ? .1 : -.1), z, x < -3 ? H2 : -H2, { h: .52, y: h }); }
      for (const x of [-4.2, -2.6]) { const h = maa(x, -2.6); P.nel(x < -3 ? 0xd85a3a : 0x3a7ab0, [x - .35, h + .28, -2.2], [x + .35, h + .28, -2.2], [x + .35, h + .34, -3], [x - .35, h + .34, -3]); P.nel(x < -3 ? 0xd85a3a : 0x3a7ab0, [x - .35, h + .34, -3], [x + .35, h + .34, -3], [x + .35, h + 1.05, -3.5], [x - .35, h + 1.05, -3.5]); for (const s of [-.4, .36]) { P.kast(PU, x + s, h, -2.25, x + s + .05, h + .34, -2.18); P.kast(PU, x + s, h, -3.2, x + s + .05, h + .55, -3.1); } }
      // flower boxes and the new lamps along the fronts
      const kast = (x, z) => { const h = maa(x, z); P.kast(0x5a4632, x - .55, h - .2, z - .25, x + .55, h + .45, z + .25); for (let i = 0; i < 5; i++) { P.toru(0x3f6a34, x - .4 + i * .2, h + .45, z, .12, .02, .25, 5); P.toru([0xd83a4a, 0xf0c030, 0xe8e0f0][i % 3], x - .4 + i * .2, h + .66, z, .07, .02, .1, 5); } K.takista(x - .55, h - .2, z - .25, x + .55, h + .5, z + .25); };
      for (const [x, z] of [[2.9, .27], [13, .27], [-17, 1.35], [-24.5, 1.55]]) kast(x, z);
      for (const x of [-32, -19.8, -.9, 17.9]) { const z = x < -5 ? 1.55 : .5, h = maa(x, z); P.toru(0x2c2e32, x, h - .2, z, .08, .06, 4.4, 6); P.kast(0x2c2e32, x - .3, h + 4.2, z - .08, x + .3, h + 4.34, z + .08); P.kast(K.mat(0xfff2c0, { emissive: 0x806830 }), x - .24, h + 4.12, z - .06, x + .24, h + 4.2, z + .06); K.ring(x, z, .12, h - .2, h + 4); }
      P.lopp();
      K.uks(8, .3, 0, { to: 'kohvik', label: 'Astu kohvikusse', w: 2 }); K.uks(-13, 1.2, 0, { to: 'pood', label: 'Astu käsitööpoodi', w: 2 });
      const taat = K.inimene({ x: -2.6, z: -7.6, a: .3, nimi: 'härra Voldemar', pose: 'seisab', jutt: ['siin tänaval oli enne kuus kõrtsi', 'mina olen siin jalutanud ajast, mil hobused', 'pikk tänav on pikk. nimi ei valeta', 'kohvikus on kringel, ära ütle mu naisele'], look: { top: 0x4a3a2a, hair: 0xd8d8d8, age: 74 } });
      K.inimene({ x: 14.8, z: .8, a: -1.3, nimi: 'tänavamuusik Robi', pose: 'seisab', jutt: ['üks lugu, kolm akordi', 'müts on maas põhjusega', 'soovilugu maksab euro'], look: { top: 0x2a5a4a, hair: 0x6a4a2a, age: 27 } });
      tee(K, 'vana', -3.4, -8.3, 'Vaata vana tänavat', (G, n) => { G.say(G.P, ['1865. ilma ühegi opelita', 'majad on samad, katused uued', 'keegi joonistas iga akna'][(n - 1) % 3], 2.6); if (n == 1) { G.add(40, 'käisid korraks aastas 1865'); hiljem(K, 2.7, () => G.say(taat, 'ma mäletan. nali, ei mäleta', 2.6)); } }, 1.4, maa(-3.4, -8.3));
      tee(K, 'lill', 2.9, 1.3, 'Nuusuta lilli', (G, n) => { G.say(G.P, ['mmm. kevad', 'mesilane vaatab mind kurjalt', 'aevastasin'][(n - 1) % 3], 2.2); G.varu.elu?.lahe?.(4); if (n == 1) G.add(20, 'nuusutasid linna lilli'); }, 1.2);
      tee(K, 'muusik', 13.4, 1.6, 'Viska euro mütsi', (G, n) => { if (!G.maksa?.(1)) return G.say(G.P, 'taskus on ainult nööp', 2.2); heli(K, 'klirin'); G.fx?.('choir'); G.say(G.P, ['mängi midagi kurba', 'veel üks', 'see oli mu viimane'][(n - 1) % 3], 2.2); if (n == 1) G.add(50, 'toetasid tänavakultuuri'); }, 1.3);
    },
    kauge(K) { World.ground(91984, 6860); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kohvik: { h: 4, valgus: { taevas: 0xfff0d8, maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K); ruum(K, P, 1, -12, 16, -.4, 3.2, 0xe8d4a8, 0x7a5a3a);
        for (const [x0, x1, z0, z1] of [[1, 16, -12, -11.94], [1, 1.06, -12, -.4], [15.94, 16, -12, -.4]]) P.kast(0x8a6a48, x0, 0, z0, x1, 1.1, z1);
        for (const x of [3.5, 12.5]) aken(P, x, 1.1, -.42, PI, 1.6, 1.6, 0, VA, 0xbcd8ea); lapp(P, VA, 8, 0, -.42, PI, 1.9, 2.8, .03); lapp(P, 0x6a3a24, 8, 0, -.42, PI, 1.5, 2.5, .06);
        K.uks(8, -.6, PI, { to: null, label: 'Mine välja', w: 2 });
        // counter, coffee machine, cakes and the board
        P.kast(TU, 2.5, 0, -10, 8.5, 1.05, -9.2); P.kast(VA, 2.4, 1.05, -10.1, 8.6, 1.13, -9.1); K.takista(2.4, 0, -10.1, 8.6, 1.2, -9.1);
        P.kast(0xc8ced2, 3, 1.13, -9.9, 3.9, 1.7, -9.3); P.kast(0x1c1c20, 3.15, 1.2, -9.3, 3.75, 1.35, -9.2); for (let i = 0; i < 4; i++) P.toru(VA, 4.3 + i * .25, 1.13, -9.4, .06, .07, .12, 7);
        for (let i = 0; i < 4; i++) { const x = 5.8 + i * .65; P.toru(VA, x, 1.13, -9.65, .28, .28, .03, 10); P.toru(0xc8903a, x, 1.16, -9.65, .2, .17, .12, 8); if (i % 2) P.toru(0xd83a4a, x, 1.28, -9.65, .05, .02, .07, 5); }
        for (const y of [1.4, 1.9]) { P.kast(PU, 2.5, y, -11.94, 8.5, y + .06, -11.6); for (let i = 0; i < 12; i++) P.toru([0x3a6a3a, 0x8a2a24, 0xc8a23a, 0x3a4a7a][i % 4], 2.8 + i * .48, y + .06, -11.76, .09, .09, .3, 7); }
        lapp(P, L.m, 11, 1.3, -11.96, 0, 1.8, 1.5, .03, L.u[3]);
        const myyja = K.inimene({ x: 5.5, z: -10.8, a: 0, nimi: 'kohvikuproua Helve', pose: 'seisab', jutt: ['kringel tuli just ahjust', 'kohv on kange, nagu peab', 'laud akna all on parim', 'tualett on remondis. aastast 2003'], look: { top: 0xb84a4a, hair: 0xc8a060, age: 52, female: 1 } });
        for (const [x, z] of [[11.8, -3.4], [12.6, -7.8], [4, -4]]) { K.asi('laud_ymar', x, z, 0, {}); for (const s of [-1, 1]) { K.asi('tool', x + s * .8, z, s < 0 ? H2 : -H2, {}); K.iste(x + s * .8, z, s < 0 ? H2 : -H2, { h: .47 }); } }
        K.inimene({ x: 13.4, z: -7.8, a: -H2, nimi: 'vanapoiss Endel', pose: 'istub', jutt: ['loen eilset lehte, rahulikum', 'kolmas kohv. käed juba elavad omaette', 'istu, aga ära küsi ristsõna'], look: { top: 0x3a4a3a, hair: 0x9a9a9a, glasses: 1, age: 67 } });
        const ost = (id, x, label, hind, utle, p, tegi) => tee(K, id, x, -8.4, `${label}, ${hind} €`, (G, n) => { if (!G.maksa?.(hind)) return G.say(myyja, 'raha enne, siis amps', 2.4); heli(K, 'klirin'); G.fx?.('gulp'); G.say(G.P, utle, 2.4); if (n == 1) G.add(p, tegi); }, .9);
        ost('kohv', 3.6, 'Joo kohvi', 2, 'nüüd ma näen värve', 30, 'jõid Pika tänava kohvi'); ost('kringel', 5.8, 'Söö kringlit', 3, 'rosinad on alles. ime', 50, 'sõid kringli ära'); ost('seljanka', 7.8, 'Söö seljankat', 5, 'ELUS. täiesti elus', 70, 'sõid seljanka');
        P.lopp(); K.valgus(5, 2.8, -7, 0xffe0b0, 7, 12); K.valgus(12, 2.8, -4, 0xffe8c8, 6, 10);
      } },
      pood: { h: 4, valgus: { taevas: 0xfff4e4, maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K); ruum(K, P, -19, -8.8, -7.5, .5, 3, 0xd8dcc8, 0x9a7a52);
        aken(P, -16.5, 1, .48, PI, 1.4, 1.5, 0, VA, 0xbcd8ea); aken(P, -9.7, 1, .48, PI, 1.4, 1.5, 0, VA, 0xbcd8ea); lapp(P, VA, -13, 0, .48, PI, 1.9, 2.75, .03); lapp(P, 0x6a3a24, -13, 0, .48, PI, 1.5, 2.5, .06);
        K.uks(-13, .35, PI, { to: null, label: 'Mine välja', w: 2 });
        lapp(P, L.m, -13, 2.3, -8.78, 0, 5, .55, .02, L.u[4]);
        // shelves with socks, mittens and spoons
        for (const x of [-17, -13.6]) { for (const y of [.5, 1.2, 1.9]) { P.kast(PU, x - 1.4, y, -8.8, x + 1.4, y + .06, -8.2); for (let i = 0; i < 6; i++) { const c = [0xb03a3a, 0x3a5a8a, 0xe0d8c8, 0x4a6a3a, 0x2c2c34, 0xc08a2a][(i + Math.round(y * 3)) % 6], X = x - 1.15 + i * .46; if (y > 1.8) { P.kast(0xc89a5a, X - .03, y + .06, -8.55, X + .03, y + .42, -8.5); P.toru(0xc89a5a, X, y + .38, -8.525, .08, .06, .06, 7); } else { P.kast(c, X - .14, y + .06, -8.65, X + .14, y + .34, -8.45); P.kast(VA, X - .145, y + .22, -8.655, X + .145, y + .26, -8.445); } } } K.takista(x - 1.4, 0, -8.8, x + 1.4, 2.2, -8.2); }
        // the loom
        for (const x of [-18.6, -16.8]) for (const z of [-5, -3.4]) P.kast(PU, x, 0, z, x + .1, 1.5, z + .1); for (const [y, z] of [[1.45, -5], [1.45, -3.4], [.7, -5], [.7, -3.4]]) P.kast(PU, -18.6, y, z, -16.7, y + .1, z + .1); for (let i = 0; i < 9; i++) P.kast([0xb03a3a, 0xe0d8c8, 0x3a5a8a][i % 3], -18.5 + i * .19, .8, -4.9, -18.36 + i * .19, .83, -3.4); K.takista(-18.7, 0, -5.1, -16.6, 1.5, -3.3);
        P.kast(TU, -10.4, 0, -5.6, -8.2, 1, -4.8); K.takista(-10.4, 0, -5.6, -8.2, 1.05, -4.8); P.kast(0x2c2c30, -9.2, 1, -5.4, -8.7, 1.22, -5);
        const m = K.inimene({ x: -9.3, z: -6.3, a: 0, nimi: 'käsitöömeister Tiiu', pose: 'seisab', jutt: ['iga lusikas on ise voolitud', 'sokid on soojemad kui su plaanid', 'telgedel saab ise proovida', 'Tallinna turistid ostavad kolm korraga'], look: { top: 0x3a6a5a, hair: 0x8a6a4a, glasses: 1, age: 48, female: 1 } });
        tee(K, 'kangas', -15.9, -4.2, 'Koo kangast', (G, n) => { heli(K, 'sammud'); G.say(G.P, ['klõps. üks triip', 'kaks triipu, olen meister', 'sassis. täiesti sassis'][(n - 1) % 3], 2.2); hiljem(K, 2.3, () => G.say(m, ['hea algus', 'veel sada tuhat ja on vaip', 'harutan ise üles'][(n - 1) % 3], 2.4)); if (n == 1) G.add(60, 'kudusid triibu'); }, 1.3);
        const ost = (id, x, label, hind, utle, p, tegi) => tee(K, id, x, -7.4, `${label}, ${hind} €`, (G, n) => { if (!G.maksa?.(hind)) return G.say(m, 'järgmine kord siis', 2.2); heli(K, 'klirin'); G.say(G.P, utle, 2.4); if (n == 1) G.add(p, tegi); }, 1);
        ost('sokid', -17, 'Osta sokid', 8, 'varbad tänavad', 60, 'ostsid villased sokid'); ost('lusikas', -13.6, 'Osta puulusikas', 3, 'supp saab nüüd au sisse', 40, 'ostsid puulusika');
        P.lopp(); K.valgus(-13, 2.6, -4, 0xffe8c8, 8, 12);
      } }
    }, tapp: []
  });
}
