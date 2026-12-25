// Mahtra talurahvamuuseum, Atla-Eeru kõrts in Juuru: the long low log tavern under a tall half-hipped thatch; inside the tap room with the bread oven, the room of the war of 1858 with the whipping bench, and the vodka kitchen. Frame: the middle of the house, +z to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TU = 0x3a2a1a, PU = 0x7a5836, VA = 0xe4dcc4, KI = 0x8f8d86, VK = 0xb8763a, RD = 0x3a3a3e;
  const L = 11.75, V = 5.5, H = 2.9, HR = 8;
  let MP, MR;
  const pildid = K => {
    if (MP) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MP = K.tex(256, 256, g => { g.fillStyle = '#2e261e'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, v = 104 + r() * 26 | 0, q = g.createLinearGradient(0, y, 0, y + 30); q.addColorStop(0, `rgb(${v + 30},${v + 22},${v + 8})`); q.addColorStop(1, `rgb(${v - 28},${v - 34},${v - 40})`); g.fillStyle = q; g.fillRect(0, y + 1, 256, 29); for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(30,20,10,.3)'; g.fillRect(r() * 256, y + 4 + r() * 22, 20 + r() * 50, 1.4); } } });
    MR = K.tex(256, 256, g => { g.fillStyle = '#86795a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { const v = r(); g.fillStyle = v < .4 ? '#685c40' : v < .75 ? '#a09068' : '#786c50'; g.fillRect(r() * 256, r() * 256, 1.5, 9 + r() * 14); } for (let y = 0; y < 256; y += 42) { g.fillStyle = 'rgba(40,30,15,.35)'; g.fillRect(0, y, 256, 5); } });
    for (const m of [MP, MR]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .1; }
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const poos = (K, x, z, y, a, sek, pose, parast, cam = [.3, 3.4]) => { const g = K.G, P = g.P, q = g.koht?.(K, x, z, a, y); if (!q || P.sc) return false; const sc = P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .9, ...cam], out: [P.p.x, P.p.y, P.p.z, P.face], pose }; hiljem(K, sek, () => { if (P.sc === sc) { P.sc = null; P.p.set(...sc.out.slice(0, 3)); } parast?.(); }); return true; };
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const jutt = (K, id, x, z, label, l, r = 1.3, tee) => K.tegu({ id, x, z, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  // ---------- outside
  function valis(K) {
    pildid(K); const P = Pliiats(K), G = () => K.G;
    const uv = (l, a, b) => [[0, a / 2], [l / 2, a / 2], [l / 2, b / 2], [0, b / 2]];
    for (const [a, b] of [[[-L, V], [L, V]], [[L, -V], [-L, -V]], [[L, V], [L, -V]], [[-L, -V], [-L, V]]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); P.nel(MP, [a[0], -.4, a[1]], [b[0], -.4, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], uv(l, -.4, H)); }
    P.kast(KI, -L - .1, -.4, -V - .1, L + .1, .35, V + .1);
    // thatch, hipped half way
    const e = .7, rl = L - 3.6, ey = H - .2;
    for (const s of [1, -1]) { const a = [-L - e, ey, s * (V + e)], b = [L + e, ey, s * (V + e)], c = [rl, HR, 0], d = [-rl, HR, 0], U = [[0, 0], [8, 0], [7, 2.6], [1, 2.6]]; s > 0 ? P.nel(MR, a, b, c, d, U) : P.nel(MR, b, a, d, c, U);
      const q = [s * (L + e), ey, s * (V + e)], w = [s * (L + e), ey, -s * (V + e)]; P.kolm(MR, q, w, [s * rl, HR, 0], [[0, 0], [4, 0], [2, 2.6]]);
      const o = s > 0 ? b : a, p = s > 0 ? a : b; P.nel(0x4a4030, o, p, [p[0], ey - .28, p[2]], [o[0], ey - .28, o[2]]); P.nel(0x4a4030, w, q, [q[0], ey - .28, q[2]], [w[0], ey - .28, w[2]]); }
    P.kast(0x33261a, -rl - .2, HR - .12, -.18, rl + .2, HR + .14, .18);
    for (let x = -rl + .5; x < rl; x += 1.6) for (const s of [-1, 1]) P.kast(0x6a5a40, x - .05, HR - .35, s * .24 - .05, x + .05, HR + .4, s * .24 + .05);
    P.kast(0x8a5a48, -4.4, 6.2, -.5, -3.5, HR + .7, .5); P.kast(TU, -4.5, HR + .7, -.6, -3.4, HR + .85, .6);
    // windows, door, the gate of the barn end
    const aken = (x, z, s) => { const q = (w, y0, y1, c, o) => P.kast(c, x - w / 2, y0, z + s * o - .02, x + w / 2, y1, z + s * o + .02); q(1.15, .95, 2.05, VA, .02); q(.95, 1.05, 1.95, 0x243038, .05); q(.07, 1.05, 1.95, VA, .08); q(.95, 1.47, 1.54, VA, .08); };
    for (const x of [-9.4, -6.6, -3.4]) aken(x, V, 1); for (const x of [-9, -5, -1, 3.5, 8]) aken(x, -V, -1); aken(2.8, V, 1);
    P.kast(TU, -.82, 0, V, .82, 2.35, V + .05); P.kast(0x5a4128, -.68, 0, V + .05, .68, 2.2, V + .09); P.kast(TU, -.03, 0, V + .09, .03, 2.2, V + .11);
    P.kast(TU, 5.2, 0, V, 9.4, 2.7, V + .05); for (let x = 5.35; x < 9.2; x += .5) P.kast(0x6a4e30, x, 0, V + .05, x + .42, 2.6, V + .09); for (const y of [.5, 2]) P.kast(RD, 5.3, y, V + .09, 9.3, y + .09, V + .11);
    // porch
    for (const x of [-1.5, 1.5]) { P.kast(PU, x - .09, 0, V + 1.3, x + .09, 2.45, V + 1.48); K.takista(x - .1, 0, V + 1.28, x + .1, 2.4, V + 1.5); }
    P.nel(MR, [-1.9, 2.45, V + 1.8], [1.9, 2.45, V + 1.8], [1.9, 3.15, V + .1], [-1.9, 3.15, V + .1], [[0, 0], [2, 0], [2, 1], [0, 1]]); for (const s of [-1, 1]) P.kolm(0x5a4830, [s * 1.9, 2.45, V + (s > 0 ? 1.8 : .1)], [s * 1.9, 2.45, V + (s > 0 ? .1 : 1.8)], [s * 1.9, 3.15, V + .1]);
    K.takista(-L, -.4, -V, L, H + 1, V); K.pind(-L - 1, V, L + 1, V + 4, 0);
    // the yard: hitching rail, cart, sweep well, bench, the sign by the road
    for (const x of [-8.5, -6.5, -4.5]) P.kast(TU, x - .07, 0, 8.3, x + .07, 1, 8.44); P.kast(PU, -8.7, .92, 8.32, -4.3, 1.02, 8.42); K.takista(-8.7, 0, 8.3, -4.3, 1.1, 8.45);
    P.kast(PU, -16.6, .55, .5, -13.6, .75, 2.1); for (const z of [.5, 2]) P.kast(PU, -16.6, .75, z, -13.6, 1.15, z + .1); for (const x of [-16, -14.3]) for (const z of [.35, 2.25]) { const w = new T.Mesh(new T.TorusGeometry(.45, .07, 5, 12), K.mat(TU)); w.position.set(x, .5, z); K.g.add(w); P.kast(TU, x - .04, .08, z - .02, x + .04, .92, z + .02); P.kast(TU, x - .42, .46, z - .02, x + .42, .54, z + .02); }
    P.kast(PU, -13.6, .6, 1.2, -11.9, .7, 1.4); P.toru(0xc8aa58, -15.3, .75, 1.3, .7, .2, .6, 7); K.takista(-16.7, 0, .2, -13.5, 1.2, 2.4);
    P.toru(KI, 15.5, 0, 3, .7, .7, .85, 10); P.toru(0x1c2a34, 15.5, .86, 3, .52, .5, .01, 10); K.ring(15.5, 3, .75, 0, 1.2); P.kast(TU, 17.4, 0, 2.9, 17.65, 3.3, 3.15);
    { const v = new T.Mesh(new T.BoxGeometry(5, .14, .14), K.mat(PU)); v.position.set(17, 3.45, 3.03); v.rotation.z = -.32; K.g.add(v); P.kast(RD, 15.48, .9, 3.0, 15.52, 4.2, 3.04); K.takista(17.3, 0, 2.8, 17.7, 3, 3.2); }
    P.kast(PU, 1.9, .4, V + .15, 4, .48, V + .55); for (const x of [2.1, 3.75]) P.kast(TU, x, 0, V + .2, x + .1, .4, V + .5); K.takista(1.9, 0, V + .1, 4, .45, V + .55); K.iste(2.9, V + .36, 0, { h: .48, y: 0 });
    { const m = K.silt('ATLA-EERU KÕRTS', 2.6, .45, { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(0, 3.35, V + .75); }
    for (const x of [7.1, 10.1]) P.kast(TU, x, 0, 9.4, x + .12, 2, 9.52); { const m = K.silt('MAHTRA TALURAHVA\nMUUSEUM', 3.2, 1, { bg: '#4a2a1a', fg: '#f0e0b0' }); m.position.set(8.66, 1.55, 9.54); } K.takista(7.1, 0, 9.4, 10.25, 2, 9.55);
    P.lopp();
    K.uks(0, V, 0, { to: 'sees', label: 'Astu kõrtsi', w: 1.4 });
    K.tegu({ id: 'kaev', x: 15.5, z: 4.4, r: 1.5, label: 'Joo kaevust', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, K.pick(['külm nagu mõisniku süda', 'hambad valutavad', 'kaine tunne, vastik']), 2.6); punkt(K, 'kaev', 30, 'jõid kõrtsi kaevust'); } });
    jutt(K, 'hobu', -6.5, 9.4, 'Vaata lasipuud', ['hobust pole. vanker on', 'siia seoti hobune, sõber jäi ka', 'parkimine tasuta aastast 1841'], 1.4);
    K.inimene({ x: -2.8, z: 7.2, a: .3, nimi: 'sulane Mart', jutt: ['kõrtsis saab sooja ja sõimata', 'viinakoda on paremas otsas', 'peksupink on keskel, ära iste', 'mina ei joo. täna. veel'], look: { top: 0x8a7a5a, hair: 0xb08a50, age: 34 } });
  }
  // ---------- inside: three rooms in a row
  function tee(K) {
    pildid(K); MP.emissiveIntensity = .22; const P = Pliiats(K), G = () => K.G, o = K.o, u = L - .25, v = V - .25, h = 2.75;
    const sein = (x0, z0, x1, z1, q = {}) => K.sein(x0, z0, x1, z1, { h, t: .24, m: MP, piit: K.mat(TU), ...q });
    const aknad = l => l.map(a => [a, .95, 1.05, 1.95]);
    sein(-u, v, u, v, { aken: aknad([u - 9.4, u - 6.6, u - 3.4, u + 2.8]) }); sein(-u, -v, u, -v, { aken: aknad([u - 9, u - 5, u - 1, u + 3.5, u + 8]) }); sein(-u, -v, -u, v); sein(u, -v, u, v);
    for (const x of [-3.6, 4]) sein(x, -v, x, v, { uks: [[v, 1.5]] });
    const kast = (m, x0, y0, z0, x1, y1, z1, solid) => { P.kast(m, x0, y0, z0, x1, y1, z1); if (solid) K.takista(x0, y0, z0, x1, y1, z1); };
    const toru = (m, x, y, z, r0, r1, hh, n, solid) => { P.toru(m, x, y, z, r0, r1, hh, n); if (solid) K.ring(x, z, Math.max(r0, r1), 0, y + hh); };
    P.nel(0x6e5a42, [-u, .01, v], [u, .01, v], [u, .01, -v], [-u, .01, -v]); P.nel(0x34281c, [-u, h, -v], [u, h, -v], [u, h, v], [-u, h, v]);
    for (let x = -u + 1.2; x < u; x += 2.5) P.kast(TU, x - .1, h - .2, -v, x + .1, h, v);
    K.pind(-L, -V, L, V, 0);
    P.kast(0x5a4128, -.66, 0, v - .16, .66, 2.15, v - .13); P.kast(TU, -.03, 0, v - .19, .03, 2.15, v - .16); K.uks(0, V, PI, { to: null, label: 'Mine õue', w: 1.4 });
    const leegid = []; const leek = (x, y, z) => { const m = new T.Mesh(new T.ConeGeometry(.17, .4, 6), new T.MeshBasicMaterial({ color: 0xff8a30 })); m.position.set(x, y, z); m.scale.z = .4; K.g.add(m); K.lahti(m); leegid.push(m); return m; }; K.tick((dt, t) => { for (const m of leegid) m.scale.y = (m.userData.s || 1) * (1 + Math.sin(t * 6 + m.position.x) * .12); });
    // ---- the tap room: counter, long table, bread oven
    kast(PU, -10.6, 0, -3.5, -6.8, 1.02, -2.9, true); kast(VA, -10.7, 1.02, -3.55, -6.7, 1.08, -2.85);
    for (let y = 1.35; y < 2.3; y += .45) { kast(TU, -10.6, y, -v, -6.8, y + .05, -v + .3); for (let x = -10.4; x < -7; x += .42) toru([0x3f6a3a, 0x8a5a2a, 0xb8c0c0][Math.abs(x * 7 + y * 9 | 0) % 3], x, y + .05, -v + .15, .09, .06, .24, 6); }
    for (let i = 0; i < 4; i++) toru(0x9a6a3a, -9.9 + i * .8, 1.08, -3.2, .09, .1, .2, 8);
    const kortsmik = K.inimene({ x: -8.7, z: -4.3, a: 0, nimi: 'kõrtsmik Eeru', jutt: ['viina on, raha on sul v', 'õlu on oma tehtud, ära küsi millest', 'võlaraamat on juba täis', 'ahjus on leib, ära näpi. või näpi', 'mõisasaks siia ei tule. hea ongi'], look: { top: 0x5a2a20, hair: 0x9a9a9a, age: 58 } });
    for (const [id, x, label, hind, jook, utle] of [['olu', -9.4, 'Võta kapaga õlut, 2 €', 2, 'beer', ['paks nagu puder', 'vaht habemes', 'see käib jalgadesse']], ['viin', -7.8, 'Võta pits viina, 1 €', 1, 'laua', ['uhh, mõisa oma', 'silmad vett täis', 'soojaks läks']]]) K.tegu({ id, x, z: -2.2, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(kortsmik, 'raha enne, sõber', 2.4); g.drink(jook); g.say(kortsmik, K.pick(utle), 2.4); punkt(K, id, 40, id == 'olu' ? 'jõid kõrtsiõlut' : 'jõid kõrtsiviina'); } });
    kast(PU, -9.6, .72, .9, -6.2, .8, 1.9, false); for (const x of [-9.4, -6.5]) kast(TU, x, 0, 1.1, x + .1, .72, 1.7); K.takista(-9.6, 0, .9, -6.2, .8, 1.9);
    for (const z of [.35, 2.45]) { kast(PU, -9.5, .4, z - .18, -6.3, .47, z + .18); for (const x of [-9.3, -6.6]) kast(TU, x, 0, z - .14, x + .1, .4, z + .14); K.takista(-9.5, 0, z - .18, -6.3, .45, z + .18); for (const x of [-8.8, -7]) K.iste(x, z, z < 1 ? 0 : PI, { h: .47, y: 0 }); }
    for (const x of [-9, -7.9, -6.8]) { toru(0x9a6a3a, x, .8, 1.4, .1, .11, .18, 8); toru(0xf0e8d8, x, .98, 1.4, .1, .09, .03, 8); }
    K.inimene({ x: -7.9, z: 2.45, y: 0, a: PI, pose: 'istub', nimi: 'voorimees Jaak', jutt: ['hobune viis mind siia ise', 'Tallinnasse on kaks päeva ja kolm kõrtsi', 'ma ei maga, ma mõtlen', 'eile lubasin viimast. üleeile ka'], look: { top: 0x3a4a3a, hair: 0x6a4a2a, age: 49 } });
    // the oven
    kast(0xd8ceb4, -u + .12, 0, 2.6, -9.9, 1.1, v - .12, true); kast(0xe4dcc4, -u + .12, 1.1, 3.2, -10.4, 1.9, v - .12); kast(0x140c08, -9.9, .35, 3.4, -9.86, .85, 4.3); leek(-9.84, .55, 3.85);
    const leib = new T.Mesh(new T.SphereGeometry(.2, 9, 6), K.mat(0x8a5424)); leib.scale.set(1.3, .6, 1); leib.position.set(-10.4, 1.18, 2.85); leib.visible = false; K.g.add(leib); K.lahti(leib);
    K.tegu({ id: 'leib', x: -9, z: 3.6, r: 1.2, label: () => leib.visible ? 'Söö soe leib' : 'Küpseta leib', fn: () => { const g = G(); if (leib.visible) { leib.visible = false; g.fx?.('gulp'); g.varu?.elu?.ravi?.(10); g.say(g.P, K.pick(['koorik krõmpsub', 'võid ei ole, pole hullu', 'see on parem kui poe oma']), 2.6); punkt(K, 'leib', 60, 'küpsetasid kõrtsis leiba'); } else { heli(K, 'kolks'); g.say(g.P, 'labidaga ahju', 2); hiljem(K, 2.5, () => { leib.visible = true; heli(K, 'klirin'); }); } } });
    // ---- the room of the war: the whipping bench, the rods, the forks, the order from the manor
    kast(0x6a4a2a, -.9, .45, -2.5, 1.1, .58, -1.9); for (const x of [-.8, .9]) for (const z of [-2.45, -2.03]) kast(TU, x, 0, z, x + .1, .45, z + .08); for (const x of [-.55, .75]) kast(RD, x, .58, -2.52, x + .12, .6, -1.88); K.takista(-.9, 0, -2.5, 1.1, .6, -1.9);
    toru(PU, 1.7, 0, -2.2, .22, .26, .55, 9, true); for (let i = 0; i < 9; i++) kast(0x8a7a4a, 1.56 + (i % 3) * .12, .4, -2.34 + (i / 3 | 0) * .12, 1.58 + (i % 3) * .12, 1.35, -2.32 + (i / 3 | 0) * .12);
    jutt(K, 'pink', 0, -1.1, 'Vaata peksupinki', ['kõva puu', 'siin karistati talumehi. päris', 'rihmad on veel alles', 'ma maksan oma võlad ära'], 1.1, () => punkt(K, 'pink', 30, 'vaatasid peksupinki'));
    K.tegu({ id: 'pikali', x: -1.4, z: -2.2, r: 1, label: 'Proovi pikali', fn: () => { const g = G(); poos(K, .9, -2.2, .6, -H2, 3.5, m => { m.body.rotation.x = H2; m.body.position.set(0, .2, -.85); }, () => { g.say(g.P, 'aitab. olen aru saanud', 2.6); punkt(K, 'pikali', 50, 'proovisid peksupinki'); }) && hiljem(K, 1.2, () => g.say(g.P, 'keegi ei löö, eks v', 2)); } });
    // the forks and scythes on the back wall, the painting of the burning manor
    for (const [x, c] of [[-2.9, 0], [-2.4, 1], [2.6, 0], [3.1, 1]]) { kast(PU, x, .3, -v + .13, x + .05, 2.2, -v + .17); if (c) kast(0x8a8e94, x - .4, 2.14, -v + .13, x + .05, 2.22, -v + .17); else for (const d of [-.14, 0, .14]) { kast(0x8a8e94, x + d, 2.2, -v + .13, x + d + .04, 2.55, -v + .17); kast(0x8a8e94, x - .14, 2.2, -v + .13, x + .18, 2.24, -v + .17); } }
    jutt(K, 'hang', -2.7, -4.2, 'Võta hang', ['pane tagasi, muuseum', 'raske. nemad vehkisid päev läbi', 'ma sööks sellega kartulit'], 1.1);
    const w = v - .14; kast(VK, -3.3, .9, w - .02, -1.3, 2.3, w + .02); kast(0x33456a, -3.2, 1.55, w - .03, -1.4, 2.2, w); kast(0x4a5a30, -3.2, 1, w - .03, -1.4, 1.55, w); kast(0xe8e0c8, -2.9, 1.45, w - .04, -2.2, 1.85, w); P.kolm(0x8a3028, [-2.15, 1.85, w - .05], [-2.95, 1.85, w - .05], [-2.55, 2.1, w - .05]); for (const [x, y] of [[-2.5, 2.1], [-2.3, 1.95], [-2.75, 1.9]]) P.kolm(0xff9a30, [x + .12, y, w - .06], [x - .12, y, w - .06], [x, y + .22, w - .06]); for (let i = 0; i < 6; i++) { kast(0x1c140c, -3.05 + i * .28, 1.05, w - .05, -2.95 + i * .28, 1.4, w); kast(0x8a8e94, -2.97 + i * .28, 1.2, w - .06, -2.95 + i * .28, 1.55, w); }
    jutt(K, 'maal', -2.3, 4, 'Vaata maali', ['Mahtra sõda, 1858', 'vikatid püsti, mõis leekides', 'mehed said kõvasti kolki. hiljem'], 1.1, () => punkt(K, 'maal', 20, 'õppisid Mahtra sõda'));
    kast(PU, 2.2, 0, 2.6, 2.9, 1.05, 3.1, true); kast(VA, 2.3, 1.05, 2.68, 2.8, 1.07, 3.02);
    jutt(K, 'kiri', 2.5, 2, 'Loe mõisa käsku', ['teomehed hommikul kell viis', 'kes ei tule, saab vitsu', 'uus seadus: tööd sama palju, nime muutsime', 'allkiri on loetamatu nagu arstil'], 1, () => punkt(K, 'kiri', 20, 'lugesid mõisa käsku'));
    K.inimene({ x: 2.7, z: -.9, a: -H2, nimi: 'giid Liisu', jutt: ['tere tulemast aastasse 1858', 'pink on eksponaat, mitte diivan', 'sõda kestis lühemalt kui teie pidu', 'viinakoda on seal, kõrts teisel pool', 'vikateid palun mitte proovida'], look: { top: 0x2a3a5a, hair: 0x9a5a30, age: 36, female: 1, glasses: 1 } });
    // ---- the vodka kitchen: the copper still on its fire, the cooling barrel, the mash tubs
    kast(0x8a4a38, 8.9, 0, -v + .12, 10.9, .7, -3.2, true); kast(0x140c08, 9.5, .15, -3.21, 10.3, .55, -3.19); const tuli = leek(9.9, .32, -3.16); tuli.userData.s = .5;
    toru(VK, 9.9, .7, -4.2, .7, .75, .7, 12); toru(VK, 9.9, 1.4, -4.2, .75, .25, .4, 12); toru(VK, 9.9, 1.8, -4.2, .12, .12, .3, 8); kast(VK, 7.9, 1.98, -4.25, 10, 2.08, -4.15); kast(VK, 7.9, 1.2, -4.25, 8, 2, -4.15);
    toru(PU, 7.8, 0, -4.2, .55, .6, 1.2, 12, true); for (const y of [.25, .95]) toru(RD, 7.8, y, -4.2, .62, .62, .07, 12); toru(0x9a6a3a, 7.8, .02, -3.3, .18, .2, .34, 10, true);
    for (const x of [9.2, 10.6]) { toru(PU, x, 0, 3.6, .55, .65, .85, 12, true); toru(RD, x, .3, 3.6, .62, .62, .06, 12); toru(0xb8a070, x, .86, 3.6, .55, .55, .01, 12); }
    for (const [x, z] of [[5, 4.3], [5.8, 4.5], [5.2, 3.6]]) { toru(0xa89878, x, 0, z, .34, .28, .55, 8, true); toru(0x8a7858, x, .55, z, .28, .08, .2, 8); }
    for (let i = 0; i < 3; i++) { const x = 5 + i * .85; toru(0x8a6030, x, 0, -4.6, .34, .4, .4, 10); toru(0x8a6030, x, .4, -4.6, .4, .34, .4, 10); toru(RD, x, .38, -4.6, .42, .42, .05, 10); } K.takista(4.6, 0, -v, 7.1, .85, -4.2);
    // pipes on the end wall
    kast(TU, u - .16, 1.35, -.9, u - .12, 1.45, .9); for (let i = 0; i < 6; i++) { kast(PU, u - .2, 1.45, -.75 + i * .3, u - .16, 1.8, -.71 + i * .3); kast(TU, u - .24, 1.4, -.77 + i * .3, u - .14, 1.52, -.67 + i * .3); }
    jutt(K, 'piip', 10.5, 0, 'Proovi piipu', ['khh khh KHH', 'tubakas aastast 1858', 'vanaisa moodi. ta köhis ka'], 1.2, () => punkt(K, 'piip', 20, 'köhisid vana piibuga'));
    const meister = K.inimene({ x: 8.7, z: -1.6, a: .4, pose: 'tootab', nimi: 'viinameister Ants', jutt: ['katla all peab tuli olema', 'esimest tilka ei joo, teist ka mitte', 'mõis luges iga toopi üle', 'see kuulub ajaloole. ja mulle'], look: { top: 0xd8d0bc, hair: 0x5a3a20, age: 44 } });
    K.tegu({ id: 'kyta', x: 10, z: -2.3, r: 1.1, label: 'Küta katelt', fn: () => { const g = G(); tuli.userData.s = 1.6; o.kuum = 1; heli(K, 'kolks'); g.say(g.P, K.pick(['halg alla', 'vask hakkas laulma', 'aur tõuseb']), 2.4); } });
    K.tegu({ id: 'tilk', x: 7.8, z: -2.4, r: 1.1, label: 'Maitse esimest tilka', fn: () => { const g = G(); if (!o.kuum) return g.say(meister, 'küta enne, siis tilgub', 2.4); o.kuum = 0; tuli.userData.s = .5; g.drink('laua'); g.say(meister, 'noh, silmad veel näevad v', 2.6); punkt(K, 'tilk', 80, 'ajasid viina'); } });
    jutt(K, 'mesk', 9.9, 2.4, 'Sega meskit', ['mulksub', 'lõhnab nagu esmaspäev', 'kartul teeb karjääri'], 1.3, () => { heli(K, 'sammud'); punkt(K, 'mesk', 20, 'segasid meskit'); });
    P.lopp(); for (const [x, p] of [[-7.5, 9], [.2, 9], [8, 9]]) K.valgus(x, 2.3, 0, 0xffcf90, p, 11);
  }
  Koht({
    id: 'mahtra_muuseum', nimi: 'Mahtra talurahvamuuseum', x: 13829.6, z: 41106.5, a: -.512, r: 24, kaugus: 400, etak: [26800], takso: [13819.4, 41117.1, 2.38],
    valis, sees: { sees: { h: 2.75, valis: true, tee } }, tapp: []
  });
}
