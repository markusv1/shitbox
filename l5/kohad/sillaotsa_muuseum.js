// Sillaotsa talumuuseum: an old farm yard: the long log house with the barn end under a tall thatch, the storehouse, the smoke sauna, well, swing and cart; inside the threshing room with its oven where bread is baked. Frame: the middle of the yard, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1, tahke) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); if (y0 > 1.5) nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); if (tahke) K.takista(x0, y0, z0, x1, y1, z1); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // gable roof with the ridge along x ('x') or z; g: the gable triangles
      viil(m, g, x0, z0, x1, z1, y, h, telg = 'x', e = .5) { nel(m, [x0 - e, y, z0 - e], [x1 + e, y, z0 - e], [x1 + e, y, z1 + e], [x0 - e, y, z1 + e]); if (telg == 'x') { const c = (z0 + z1) / 2, t = y + h; nel(m, [x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e, t, c], [x0 - e, t, c]); nel(m, [x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, t, c], [x1 + e, t, c]); kolm(g, [x1, y, z1], [x1, y, z0], [x1, t, c]); kolm(g, [x0, y, z0], [x0, y, z1], [x0, t, c]); } else { const c = (x0 + x1) / 2, t = y + h; nel(m, [x1 + e, y, z1 + e], [x1 + e, y, z0 - e], [c, t, z0 - e], [c, t, z1 + e]); nel(m, [x0 - e, y, z0 - e], [x0 - e, y, z1 + e], [c, t, z1 + e], [c, t, z0 - e]); kolm(g, [x0, y, z1], [x1, y, z1], [c, t, z1]); kolm(g, [x1, y, z0], [x0, y, z0], [c, t, z0]); } },
      // hipped roof, ridge along the longer side; k = how far the ridge ends are drawn in (0..1 of the half width)
      kelp(m, x0, z0, x1, z1, y, h, e = .5, k = 1) { x0 -= e; x1 += e; z0 -= e; z1 += e; const t = y + h; nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); if (x1 - x0 >= z1 - z0) { const c = (z0 + z1) / 2, d = (z1 - z0) / 2 * k, a = [x0 + d, t, c], b = [x1 - d, t, c]; nel(m, [x0, y, z1], [x1, y, z1], b, a); nel(m, [x1, y, z0], [x0, y, z0], a, b); kolm(m, [x1, y, z1], [x1, y, z0], b); kolm(m, [x0, y, z0], [x0, y, z1], a); } else { const c = (x0 + x1) / 2, d = (x1 - x0) / 2 * k, a = [c, t, z0 + d], b = [c, t, z1 - d]; nel(m, [x1, y, z1], [x1, y, z0], a, b); nel(m, [x0, y, z0], [x0, y, z1], b, a); kolm(m, [x0, y, z1], [x1, y, z1], b); kolm(m, [x1, y, z0], [x0, y, z0], a); } },
      // a flat window on a wall looking a, its foot at y
      aken(x, y, z, a, w, h, raam = 0xe8e4d8, klaas = 0x2c3c48, kaar) { const nx = Math.sin(a), nz = Math.cos(a), tx = nz, tz = -nx; const f = (m, u0, u1, v0, v1, o) => nel(m, [x + tx * u0 + nx * o, y + v0, z + tz * u0 + nz * o], [x + tx * u1 + nx * o, y + v0, z + tz * u1 + nz * o], [x + tx * u1 + nx * o, y + v1, z + tz * u1 + nz * o], [x + tx * u0 + nx * o, y + v1, z + tz * u0 + nz * o]); f(raam, -w / 2 - .1, w / 2 + .1, -.1, h + .1, .03); f(klaas, -w / 2, w / 2, 0, h, .05); f(raam, -.04, .04, 0, h, .07); f(raam, -w / 2, w / 2, h * .62, h * .62 + .07, .07); if (kaar) for (const [r, m, o] of [[w / 2 + .1, raam, .03], [w / 2, klaas, .05]]) for (let i = 0; i < 6; i++) { const p = i => { const q = PI - i / 6 * PI; return [x + tx * Math.cos(q) * r + nx * o, y + h + Math.sin(q) * r, z + tz * Math.cos(q) * r + nz * o]; }; kolm(m, [x + nx * o, y + h, z + nz * o], p(i + 1), p(i)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
    return P;
  };
  const maapind = K => (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  const puu = (K, P, x, z, r = 2, y = 0, v = 0x4a6a34) => { P.toru(0x5a4330, x, y - .3, z, .22, .16, r * 1.2 + .3, 6); P.toru(v, x, y + r * .9, z, r * .5, r, r * .7, 7); P.toru(v, x, y + r * 1.6, z, r, 0, r * 1.6, 7); K.ring(x, z, .25, y, y + 3); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  // a button that says the next of its lines
  const jutt = (K, id, x, z, label, l, tee, r = 1.3, y = 0, kes) => K.tegu({ id, x, z, y, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  const PA = 0x6e5236, P2 = 0x5c432c, OL = 0x9a8a58, KI = 0x8f8d86, VA = 0xe6dcc0, TU = 0x33241a, PU = 0x8a6a46;
  // a log block: stripes of two browns, a plinth of stones, a thatched roof
  function hoone(P, x0, z0, x1, z1, h, r, maa) { const n = Math.round(h / .25); for (let i = 0; i < n; i++) { const d = i % 2 ? .04 : 0; P.kast(i % 2 ? P2 : PA, x0 - d, i * h / n, z0 - d, x1 + d, (i + 1) * h / n, z1 + d); } P.kast(KI, x0 - .12, -.8, z0 - .12, x1 + .12, .22, z1 + .12); P.kelp(OL, x0, z0, x1, z1, h, r, .7, .55); }
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    hoone(P, -11, -8, 9, -1, 2.7, 4.6); K.takista(-11, -1, -8, 9, 3.6, -1);
    for (const x of [-9, -6.5, -4]) P.aken(x, 1, -1, 0, .8, .8, VA); for (const x of [-8, -4, 0, 4]) P.aken(x, 1, -8, PI, .8, .8, VA);
    P.kast(TU, -1.1, 0, -.96, .5, 2.2, -.9); P.kast(PU, -.95, 0, -.9, .35, 2.05, -.86);
    P.kast(TU, 3.6, 0, -.96, 7.4, 2.45, -.9); for (let x = 3.75; x < 7.3; x += .45) P.kast(0x7a5c3a, x, 0, -.9, x + .38, 2.35, -.86);
    // storehouse with its posts, the sauna with a stone chimney
    hoone(P, 11, 1, 16, 8, 2.5, 2.6); K.takista(11, -1, 1, 16, 3, 8); P.kast(TU, 10.93, 0, 3.6, 10.98, 1.9, 4.8); for (const z of [1.3, 3, 5.4, 7.7]) P.kast(P2, 9.9, -.2, z - .08, 10.06, 2.5, z + .08), K.takista(9.9, 0, z - .08, 10.06, 2.4, z + .08); P.kast(OL, 9.6, 2.45, .7, 11.2, 2.6, 8.3);
    hoone(P, -17, 1, -11, 6, 2.2, 2.2); K.takista(-17, -1, 1, -11, 2.7, 6); P.kast(TU, -10.98, 0, 2.6, -10.93, 1.7, 3.6); P.aken(-11, .9, 4.8, H2, .5, .5, VA); P.kast(KI, -15.6, 3, 2.4, -14.8, 4.9, 3.2);
    const suits = []; for (let i = 0; i < 4; i++) { const m = K.mesh(new T.SphereGeometry(.25, 7, 5), new T.MeshBasicMaterial({ color: 0xd0d0cc, transparent: true, opacity: .5 }), -15.2, 5, 2.8); K.lahti(m); m.visible = false; suits.push(m); }
    let kuum = 0; K.tick(dt => { if (kuum <= 0) return; kuum -= dt; suits.forEach((m, i) => { const k = (kuum * .35 + i / 4) % 1; m.visible = kuum > 0; m.position.set(-15.2 + (1 - k) * .9, 5 + (1 - k) * 2.6, 2.8); m.scale.setScalar(.6 + (1 - k) * 1.4); }); });
    // the sweep well, village swing, cart, woodpile, fence
    { const j = maa(3, 9); P.toru(KI, 3, j - .2, 9, .7, .7, 1.05, 10); P.toru(0x1c2a34, 3, j + .86, 9, .5, .5, .01, 10); K.ring(3, 9, .75, j - 1, j + 1.2); P.kast(TU, 5, j - .2, 8.9, 5.25, j + 3.2, 9.15); K.takista(5, j, 8.9, 5.25, j + 3, 9.15); const v = K.mesh(new T.BoxGeometry(4.6, .14, .14), K.mat(PU), 4.6, j + 3.3, 9.02); v.rotation.z = -.3; P.kast(0x3a3a3e, 2.95, j + .9, 9, 3, j + 3.95, 9.04); }
    const kiik = new T.Group(), ky = maa(-5, 13); kiik.position.set(-5, ky + 3.2, 13); K.g.add(kiik); K.lahti(kiik);
    for (const [x, y, z, w, h, d] of [[-.9, -1.35, 0, .08, 2.7, .08], [.9, -1.35, 0, .08, 2.7, .08], [0, -2.7, 0, 2, .09, .7]]) kiik.add(K.mesh(new T.BoxGeometry(w, h, d), K.mat(PU), x, y, z));
    for (const x of [-6.4, -3.6]) { P.kast(TU, x - .1, ky - .3, 12.9, x + .1, ky + 3.4, 13.1); K.takista(x - .1, ky, 12.9, x + .1, ky + 3, 13.1); } P.kast(TU, -6.6, ky + 3.2, 12.9, -3.4, ky + 3.4, 13.1); K.takista(-6, ky, 12.6, -4, ky + .7, 13.4);
    let hoog = 0, t0 = 0; K.tick(dt => { if (hoog <= 0) return; hoog = Math.max(0, hoog - dt * .12); t0 += dt; kiik.rotation.x = Math.sin(t0 * 2.6) * hoog * .5; });
    for (let i = 0; i < 4; i++) for (let k = 0; k < 7 - i; k++) { const x = -8 + k * .36 + i * .18, j = maa(-7, 1); P.kast(k % 2 ? 0xc0a070 : 0x9a7a50, x, j + i * .26, -.8, x + .3, j + i * .26 + .24, -.1); } K.takista(-8, -1, -.8, -5.5, 1.1, -.1);
    for (let x = -18; x < 18; x += 1.2) { if (x > -2.5 && x < 2) continue; const j = maa(x, 17); P.kast(P2, x, j - .2, 16.95, x + .12, j + 1.1, 17.05); for (const y of [.45, .85]) P.kast(PU, x, j + y, 16.97, x + 1.2, j + y + .08, 17.03); K.takista(x, j - .5, 16.9, x + 1.2, j + 1.1, 17.1); }
    for (const [x, z, r] of [[-19, 12, 2.6], [19, 14, 2.4], [-18, -10, 2.8], [8, -12, 2]]) puu(K, P, x, z, r, maa(x, z), 0x5a8a3a);
    { const j = maa(3.6, 16), s = K.silt('SILLAOTSA TALUMUUSEUM', 3.4, .5, { bg: '#4a2a1a', fg: '#f0e0b0' }); s.position.set(3.8, j + 1.5, 17.1); for (const x of [2.2, 5.3]) P.kast(TU, x, j, 17, x + .1, j + 1.8, 17.07); }
    { const j = maa(7, 1); P.kast(PU, 1.2, .4, -.8, 3, .48, -.4); for (const x of [1.3, 2.8]) P.kast(TU, x, j, -.75, x + .1, .4, -.45); K.takista(1.2, 0, -.85, 3, .45, -.4); K.iste(2.1, -.6, 0, { h: .48 }); }
    P.lopp();
    K.uks(-.3, -.85, 0, { to: 'sees', label: 'Astu rehetuppa', w: 1.4 });
    const peremees = K.inimene({ x: 2.6, z: 4, y: maa(2.6, 4), a: -.4, nimi: 'peremees Juhan', jutt: ['ahi on kuum, tule tuppa', 'saun on suitsusaun', 'kiik peab kolm meest', 'aidas on vili, ära näpi'], look: { top: 0xd8d0bc, hair: 0xb8a070, age: 60 } });
    const tg = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
    tg('kiik', -5, 14.4, 'Lükka kiikuma', () => { const g = G(); hoog = 1; t0 = 0; heli(K, 'kolks'); g.say(g.P, K.pick(['HUII', 'süda läks pahaks', 'kõrgemale']), 2.2); punkt(K, 'kiik', 40, 'kiikusid talu kiigel'); });
    tg('kaev', 3, 10.4, 'Joo kaevust', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, K.pick(['hambad külmetavad', 'konn vaatas vastu']), 2.4); punkt(K, 'kaev', 30, 'jõid talu kaevust'); });
    tg('saun', -9.8, 3.1, 'Küta sauna', () => { const g = G(); kuum = 25; heli(K, 'kolks'); g.say(g.P, K.pick(['halud sisse', 'silmad suitsu täis', 'leil tuleb']), 2.4); punkt(K, 'saun', 50, 'kütsid suitsusauna'); });
    jutt(K, 'ait', 9, 4.2, 'Kiika aita', ['vili, jahu, hiir', 'vanaema kirst on lukus', 'lõhnab nagu vana leib'], null, 1.3, maa(9, 4.2), peremees);
    jutt(K, 'varav', 5.5, -.4, 'Katsu väravat', ['riiv on ees', 'rehe värav on talveni kinni', 'seest kostis hiir'], null, 1.3, maa(5.5, -.4));
  }
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0x7a5a3a, { emissive: 0x1c140c }), H = 2.8;
    K.pind(-9.5, -7.7, 5, -1.2, 0);
    P.kast(0x7a6a50, -9.7, -.2, -7.9, 5.2, 0, -1); P.kast(TU, -9.7, H, -7.9, 5.2, H + .1, -1); for (let x = -8; x < 5; x += 2.2) P.kast(TU, x, H - .22, -7.7, x + .22, H, -1.2);
    for (const [x0, z0, x1, z1] of [[-9.6, -7.8, 5.1, -7.8], [-9.6, -1.1, 5.1, -1.1], [-9.6, -7.8, -9.6, -1.1], [5.1, -7.8, 5.1, -1.1]]) K.sein(x0, z0, x1, z1, { h: H, t: .24, m: SE });
    for (const x of [-4.5, 0, 3]) P.aken(x, 1, -7.67, 0, .9, .8, VA, 0xa8cbe6); P.aken(-6.5, 1, -1.23, PI, .9, .8, VA, 0xa8cbe6);
    P.kast(PU, -.95, 0, -1.27, .35, 2.05, -1.23); K.uks(-.3, -1.3, PI, { to: null, label: 'Mine õue', w: 1.4 });
    // the big oven with its sleeping shelf
    P.kast(0xd8ceb4, -9.45, 0, -7.65, -6.8, 1.15, -4.6, 1); P.kast(VA, -9.45, 1.15, -7.65, -7.6, 2.8, -5.8); P.kast(0x140c08, -6.82, .35, -6.6, -6.78, .9, -5.6);
    const leegid = []; for (const z of [-6.35, -6.05, -5.8]) { const m = K.mesh(new T.ConeGeometry(.12, .34, 6), new T.MeshBasicMaterial({ color: 0xff8a30 }), -6.76, .55, z); K.lahti(m); leegid.push(m); } K.tick((dt, t) => leegid.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 6 + i * 2) * .15));
    // the kneading trough, table with benches, spinning wheel, cradle
    P.kast(PU, -5.4, .5, -7.6, -4, .85, -6.9, 1); P.kast(0xe0d0a8, -5.3, .85, -7.55, -4.1, .9, -6.95);
    P.kast(PU, -2.6, .72, -5.2, .8, .8, -4.2); for (const x of [-2.4, .5]) P.kast(TU, x, 0, -5, x + .1, .72, -4.4); K.takista(-2.6, 0, -5.2, .8, .8, -4.2);
    for (const [z, a] of [[-5.75, 0], [-3.65, PI]]) { P.kast(PU, -2.4, .4, z - .17, .6, .47, z + .17); for (const x of [-2.2, .3]) P.kast(TU, x, 0, z - .14, x + .1, .4, z + .14); K.takista(-2.4, 0, z - .17, .6, .45, z + .17); for (const x of [-1.6, -.2]) K.iste(x, z, a, { h: .47 }); }
    for (const x of [-2, -.6, .3]) { P.toru(0x9a6a3a, x, .8, -4.7, .11, .13, .09, 8); P.toru(0xe8e0d0, x, .89, -4.7, .1, .1, .01, 8); }
    const leib = new T.Mesh(new T.SphereGeometry(.2, 9, 6), K.mat(0x7a4a20)); leib.scale.set(1.4, .65, 1); leib.position.set(-1.3, .9, -4.7); leib.visible = !!o.leib; K.g.add(leib); K.lahti(leib);
    const w = K.mesh(new T.TorusGeometry(.42, .04, 5, 16), K.mat(TU), 3.6, .75, -6.6); P.kast(TU, 3.55, 0, -6.65, 3.65, .75, -6.55); P.kast(PU, 2.8, .45, -6.75, 3.3, .55, -6.45); P.kast(TU, 3, 0, -6.65, 3.1, .45, -6.55); K.takista(2.8, 0, -7.1, 4.1, 1.2, -6.2);
    P.kast(PU, 3.4, .25, -3, 4.6, .65, -2.2, 1); P.kast(VA, 3.5, .65, -2.92, 4.5, .72, -2.28);
    P.lopp(); for (const [x, p] of [[-5.5, 8], [1, 8]]) K.valgus(x, 2.3, -4.4, 0xffc888, p, 10);
    const eit = K.inimene({ x: -4.6, z: -6, a: PI, pose: 'tootab', nimi: 'perenaine Mari', jutt: ['juuretis on vanem kui sina', 'leib ei salli tõmbetuult', 'risti peale ja ahju', 'lusikas enne ei tõuse, kui peremees'], look: { top: 0x8a3a3a, hair: 0x9a9a9a, age: 57, female: 1 } });
    const tg = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
    tg('leib', -5.9, -4.4, () => o.leib ? 'Söö soe leib' : o.tainas ? 'Pista leib ahju' : 'Sõtku tainast', () => { const g = G(); if (o.leib) { o.leib = 0; leib.visible = false; g.fx?.('gulp'); g.say(g.P, K.pick(['koorik krõmpsub', 'see on õige leib', 'või puudu, muu hea']), 2.6); punkt(K, 'soodud', 60, 'sõid oma küpsetatud leiba'); } else if (o.tainas) { o.tainas = 0; heli(K, 'kolks'); g.say(g.P, 'labidaga ahju', 2); g.hiljem?.(3, () => { o.leib = 1; leib.visible = true; heli(K, 'klirin'); g.say(eit, 'valmis. laua peal', 2.4); }); } else { o.tainas = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['näpud tainas kinni', 'mätsin kõvasti']), 2.4); punkt(K, 'sotkus', 40, 'sõtkusid leivatainast'); } }, 1.5);
    jutt(K, 'vokk', 3.4, -5.4, 'Aja vokki', ['vurr', 'lõng läks sõlme', 'ratas käib, lõnga ei tule'], () => heli(K, 'sammud'), 1.2);
    jutt(K, 'hall', 2.7, -2.6, 'Kiiguta hälli', ['häll on tühi, hea küll', 'kriuks kriuks', 'laulan vaikselt'], null, 1.2);
  }
  Koht({ id: 'sillaotsa_muuseum', nimi: 'Sillaotsa talumuuseum', x: -11846, z: 70242, a: 0, r: 30, kaugus: 250, etak: [121769], takso: [-11879.2, 70212.6, 2.42], valis, sees: { sees: { h: 2.8, tee } }, tapp: [] });
}
