// The small country churches of Lääne county: walls with arched windows, roofs, the hall inside with vault, pews, altar, pulpit, organ and candles. Uses the pen of laas_kirikud.js.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TU = 0x3c2a1c, PUU = 0x7a5432, KU = 0xc9a03a, KL = 0x3a5068, SE = 0xf0ece0, KIVI = 0xcfc8b6;
  // a block of the church with its collision; m: texture of the walls
  const plokk = (K, P, m, x0, z0, x1, z1, h) => {
    const uv = (w, a, b) => [[0, a / 4], [w / 4, a / 4], [w / 4, b / 4], [0, b / 4]], X = x1 - x0, Z = z1 - z0;
    P.nel(m, [x0, -.8, z1], [x1, -.8, z1], [x1, h, z1], [x0, h, z1], [0, 0, 1], uv(X, -.8, h)); P.nel(m, [x1, -.8, z0], [x0, -.8, z0], [x0, h, z0], [x1, h, z0], [0, 0, -1], uv(X, -.8, h));
    P.nel(m, [x1, -.8, z1], [x1, -.8, z0], [x1, h, z0], [x1, h, z1], [1, 0, 0], uv(Z, -.8, h)); P.nel(m, [x0, -.8, z0], [x0, -.8, z1], [x0, h, z1], [x0, h, z0], [-1, 0, 0], uv(Z, -.8, h));
    P.nel(KIVI, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1], [0, 1, 0]); K.takista(x0, -2, z0, x1, h, z1);
  };
  // windows in a row on a wall: along x at z (a 0 or PI) or along z at x (a +-H2)
  const aknad = (P, a, k, list, y, w, h) => { for (const u of list) Math.abs(Math.sin(a)) < .5 ? LAAS_K.aken(P, u, y, k, a, w, h) : LAAS_K.aken(P, k, y, u, a, w, h); };
  const uks = (P, x, z, a, w = 1.8, h = 3) => { LAAS_K.kaar(P, KIVI, x, -.1, z, a, w + .6, h + .5, .03); LAAS_K.kaar(P, TU, x, 0, z, a, w, h, .06); LAAS_K.kaar(P, PUU, x, 0, z, a, w - .3, h - .2, .09); const c = Math.cos(a), s = Math.sin(a); P.kast(TU, x + .11 * s - .04, 0, z + .11 * c - .04, x + .11 * s + .04, h - .5, z + .11 * c + .04); };
  const rist = (P, x, y, z, h, m = 0x2a2c30) => { P.kast(m, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(m, x - .07, y + h * .62, z - h * .28, x + .07, y + h * .74, z + h * .28); };
  // churchyard: a few old crosses of stone, quiet
  Asi({ laas_kivirist: { w: .25, d: .85, h: 1.1, teeb(o, A) { const g = 0x9a968a; A.mesh(new T.BoxGeometry(.14, 1.4, .26), A.mat(g), 0, .4, 0); A.mesh(new T.BoxGeometry(.15, .25, .84), A.mat(g), 0, .78, 0); } } });
  const ristid = (K, list) => { for (const [x, z, s = 1] of list) K.asi('laas_kivirist', x, z, 0, { y: -.15, w: .25 * s, d: .85 * s }); };
  // the atlas of the inside: altar painting, herringbone and stars of the old choir painting, arms of a family
  const atlas = K => K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    { const q = g.createLinearGradient(0, 0, 0, 320); q.addColorStop(0, '#26304e'); q.addColorStop(.62, '#c08250'); q.addColorStop(1, '#33261e'); F(q, 0, 0, 224, 320); F('#3a2418', 104, 40, 16, 250); F('#3a2418', 56, 92, 112, 15); F('#e8c8a6', 101, 112, 22, 96); F('#e8c8a6', 62, 101, 100, 9); g.fillStyle = '#e8c8a6'; g.beginPath(); g.arc(116, 92, 13, 0, 7); g.fill(); F('#f4eee0', 95, 186, 34, 28); for (const [x, c] of [[58, '#7a2a30'], [168, '#2c4a6e']]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, 214); g.lineTo(x - 30, 306); g.lineTo(x + 30, 306); g.fill(); g.fillStyle = '#e8c8a6'; g.beginPath(); g.arc(x, 204, 11, 0, 7); g.fill(); } }
    // herringbone in red, black and grey on white
    F('#efe8da', 256, 0, 256, 256); for (let i = 0; i < 4; i++) { const X = 288 + i * 64; g.strokeStyle = ['#9a3426', '#28241f', '#8a857a', '#9a3426'][i]; g.lineWidth = 6; for (let y = -10; y < 270; y += 18) { g.beginPath(); g.moveTo(X - 18, y + 16); g.lineTo(X, y); g.lineTo(X + 18, y + 16); g.stroke(); } }
    // stars drawn with a compass
    F('#efe8da', 256, 256, 256, 256); for (const [x, y, r] of [[320, 320, 44], [448, 340, 34], [352, 448, 34], [462, 458, 40]]) { g.fillStyle = '#9a3426'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, q = i % 2 ? r * .36 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); g.strokeStyle = '#28241f'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * 1.12, 0, 7); g.stroke(); }
    // arms
    F('#d8cdb0', 0, 320, 256, 192); for (const [X, c] of [[64, '#8a2a24'], [192, '#24507a']]) { g.fillStyle = '#c9a03a'; g.beginPath(); g.arc(X, 376, 46, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(X - 34, 370); g.lineTo(X + 34, 370); g.lineTo(X + 34, 420); g.quadraticCurveTo(X + 26, 462, X, 480); g.quadraticCurveTo(X - 26, 462, X - 34, 420); g.fill(); F('#f0e6c8', X - 8, 382, 16, 82); F('#f0e6c8', X - 26, 400, 52, 14); }
  });
  const cell = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]];
  const MAAL = cell(0, 0, 224, 320), KALA = cell(256, 0, 256, 256), TAHT = cell(256, 256, 256, 256), VAPP = [cell(0, 320, 128, 192), cell(128, 320, 128, 192)];
  // the hall: x from -L (the west end) to L (the altar), z from -W to W. o: h wall, v vault, maal: the painted choir, uks: 'lann' | 'pohi', vahe: rood screen
  const saal = (K, { L, W, h = 6, v = 2.6, maal = false, uks: U = 'lann', vahe = false, vapid = false, lagi = 0x8a6a48 }) => {
    const P = LAAS_K.pliiats(K), A = atlas(K); A.emissive = new T.Color(0xffffff); A.emissiveMap = A.map; A.emissiveIntensity = .1;
    const sein = K.mat(SE, { emissive: 0x2a2823 }), tk = (x0, z0, x1, z1, y0 = 0, y1 = 5) => K.takista(x0, y0, z0, x1, y1, z1);
    const pilt = (c, p0, p1, p2, p3, n) => P.nel(A, p0, p1, p2, p3, n, c);
    K.pind(-L, -W, L - 3.4, W, 0); K.pind(L - 3.4, -W, L, W, (x, z) => x > L - 2.8 ? .34 : .17);
    for (let i = 0; i < 12; i++) { const a = -L + i * 2 * L / 12, b = a + 2 * L / 12; P.nel(i % 2 ? 0x8d6b48 : 0x84643f, [a, 0, -W], [b, 0, -W], [b, 0, W], [a, 0, W], [0, 1, 0]); }
    P.nel(0x8f2e2c, [-L + .4, .012, -.7], [L - 3.4, .012, -.7], [L - 3.4, .012, .7], [-L + .4, .012, .7], [0, 1, 0]);
    P.kast(0xbdb5a4, L - 3.4, 0, -W, L - 2.8, .17, W); P.kast(0xbdb5a4, L - 2.8, 0, -W, L, .34, W);
    for (const s of [-1, 1]) P.nel(sein, [-L, 0, s * W], [L, 0, s * W], [L, h, s * W], [-L, h, s * W], [0, 0, -s]);
    tk(-L - .5, -W - .5, L + .5, -W); tk(-L - .5, W, L + .5, W + .5); tk(-L - .5, -W, -L, W); tk(L, -W, L + .5, W);
    // end walls up to the vault, the boards of the vault
    const N = 8, V = i => { const q = PI - i / N * PI; return [Math.cos(q) * W, h + Math.pow(Math.sin(q), .8) * v]; };
    for (const [x, s] of [[-L, 1], [L, -1]]) { P.nel(sein, [x, 0, -W], [x, 0, W], [x, h, W], [x, h, -W], [s, 0, 0]); for (let i = 0; i < N; i++) { const [az, ay] = V(i), [bz, by] = V(i + 1); P.kolm(sein, [x, h, 0], [x, ay, az], [x, by, bz], [s, 0, 0]); } }
    for (let i = 0; i < N; i++) { const [az, ay] = V(i), [bz, by] = V(i + 1), n = [0, -1, -(az + bz) / W], x1 = maal ? L - 5 : L; P.nel(i % 2 ? lagi : lagi + 0x0a0806, [-L, ay, az], [x1, ay, az], [x1, by, bz], [-L, by, bz], n); if (maal) { pilt(i % 3 == 1 ? TAHT : KALA, [x1, ay, az], [L, ay, az], [L, by, bz], [x1, by, bz], n); } }
    for (let x = -L + 2.5; x < L - 1; x += 3.6) for (let i = 0; i < N; i++) { const [az, ay] = V(i), [bz, by] = V(i + 1); P.nel(TU, [x - .1, ay - .08, az * .99], [x + .1, ay - .08, az * .99], [x + .1, by - .08, bz * .99], [x - .1, by - .08, bz * .99], [0, -1, -(az + bz) / W]); }
    // tall windows with the sun in them
    for (const s of [-1, 1]) for (let x = -L + 3; x < L - 2; x += 4) { LAAS_K.kaar(P, KIVI, x, 1.5, s * W, s > 0 ? PI : 0, 1.5, h - 2, .02); LAAS_K.kaar(P, K.mat(0x8ab0cc, { emissive: 0x33485a }), x, 1.65, s * W, s > 0 ? PI : 0, 1.15, h - 2.35, .05); P.kast(SE, x - .03, 1.65, s * (W - .09) - .01, x + .03, h - 1.1, s * (W - .09) + .01); P.kast(SE, x - .55, 2.9, s * (W - .09) - .01, x + .55, 2.96, s * (W - .09) + .01); }
    // altar table, cross candles, the painting over it in a gilt frame
    P.kast(0xf4f1e8, L - 1.3, .34, -1.3, L - .55, 1.3, 1.3); P.kast(0x8a2430, L - 1.33, .55, -.4, L - 1.3, 1.3, .4); tk(L - 1.4, -1.4, L, 1.4, 0, 2);
    P.kast(TU, L - .3, 1.4, -1.35, L - .05, 4.5, 1.35); pilt(MAAL, [L - .33, 1.7, -1], [L - .33, 1.7, 1], [L - .33, 4.3, 1], [L - .33, 4.3, -1], [-1, 0, 0]);
    for (const s of [-1, 1]) { P.toru(KU, L - .35, 1.4, s * 1.5, .14, .12, 3.2, 8); P.toru(KU, L - .9, 1.3, s * 1, .09, .05, .4, 6); P.toru(0xffe9a0, L - .9, 1.7, s * 1, .05, 0, .17, 5); } P.kast(KU, L - .4, 4.5, -1.7, L - .05, 4.75, 1.7); P.kolm(KU, [L - .2, 4.75, -.9], [L - .2, 4.75, .9], [L - .2, 5.5, 0], [-1, 0, 0]); rist(P, L - .2, 5.45, 0, .7, KU);
    // altar rail
    for (let z = -W + 1.3; z <= W - 1.3; z += .55) if (Math.abs(z) > 1) P.toru(0xe8e2d0, L - 2.4, .34, z, .07, .05, .7, 6);
    for (const s of [-1, 1]) { P.kast(TU, L - 2.5, 1.04, s < 0 ? -W + 1.1 : 1, L - 2.3, 1.16, s < 0 ? -1 : W - 1.1); tk(L - 2.5, s < 0 ? -W + 1.1 : 1, L - 2.3, s < 0 ? -1 : W - 1.1, 0, 1.5); }
    // the pulpit with its sounding board, on the north side by the choir
    { const x = L - 4.4, z = -W + .9; P.toru(TU, x, 0, z, .3, .24, 1.6, 7); P.toru(KU, x, 1.4, z, .3, .75, .4, 8, PI / 8); P.toru(TU, x, 1.8, z, .75, .75, 1, 8, PI / 8); P.toru(KU, x, 2.8, z, .82, .82, .1, 8, PI / 8); P.kast(TU, x - .5, 2.8, -W + .02, x + .5, 4.3, -W + .14); P.toru(KU, x, 4.3, z, .95, .1, .6, 8, PI / 8); K.ring(x, z, .8, 0, 5); }
    // wooden screen between the people and the choir
    if (vahe) { for (const s of [-1, 1]) { for (let z = 1.3; z < W - .1; z += .34) P.kast(PUU, L - 3.9, 1, s * z - .03, L - 3.82, 2.5, s * z + .03); P.kast(PUU, L - 3.95, 0, s < 0 ? -W : 1.2, L - 3.77, 1, s < 0 ? -1.2 : W); P.kast(KU, L - 3.95, 2.5, s < 0 ? -W : 1.2, L - 3.77, 2.66, s < 0 ? -1.2 : W); P.kast(PUU, L - 3.95, 0, s * 1.2 - .08, L - 3.77, 3.3, s * 1.2 + .08); tk(L - 3.95, s < 0 ? -W : 1.2, L - 3.77, s < 0 ? -1.2 : W, 0, 2.7); } P.kast(PUU, L - 3.95, 3.3, -1.3, L - 3.77, 3.5, 1.3); rist(P, L - 3.86, 3.5, 0, .9, KU); }
    if (vapid) { pilt(VAPP[0], [-2, 2, W - .02], [-3.1, 2, W - .02], [-3.1, 3.65, W - .02], [-2, 3.65, W - .02], [0, 0, -1]); pilt(VAPP[1], [2, 2, -W + .02], [3.1, 2, -W + .02], [3.1, 3.65, -W + .02], [2, 3.65, -W + .02], [0, 0, 1]); }
    // the organ on its loft at the west end
    { const y = 3.5; P.kast(PUU, -L, y - .3, -W, -L + 1.3, y, W); P.kast(SE, -L + 1.22, y, -W, -L + 1.3, y + .8, W); P.kast(0xe8e2d0, -L + .1, y, -1.8, -L + .8, y + 1, 1.8); for (let i = 0; i < 13; i++) { const q = i / 12 - .5; P.toru(0xc4ccd2, -L + .45, y + 1, q * 3.2, .09, .09, 1.1 + Math.abs(Math.cos(q * 9)) * .9, 6); } P.kast(KU, -L + .2, y + 3.05, -1.85, -L + .7, y + 3.2, 1.85); }
    // pews in two blocks
    const pk = [], xs = []; for (let x = -L + 3.6; x < L - (vahe ? 5.6 : 5); x += 1.45) xs.push(x); const pw = Math.min(3.6, W - 2.1); for (const x of xs) for (const s of [-1, 1]) pk.push([x, s * (.95 + pw / 2), H2]); K.kobar('kirikupink', pk, { w: pw, col: 0x9a7248 });
    // chandeliers, candle stand, collection box
    for (const x of [-L * .35, L * .3]) { P.toru(0x8a6a2a, x, h - .4, 0, .03, .03, v + .3, 4); P.toru(KU, x, h - 1, 0, .08, .25, .6, 8); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, X = x + Math.sin(a) * .7, Z = Math.cos(a) * .7; P.toru(KU, X, h - .75, Z, .03, .1, .08, 6); P.toru(0xfff2c8, X, h - .67, Z, .04, .02, .3, 5); P.kast(KU, Math.min(x, X) - .02, h - .75, Math.min(0, Z) - .02, Math.max(x, X) + .02, h - .72, Math.min(0, Z) + .02); } }
    const sx = -L + 1.9, sz = W - .8; P.kast(0x2c2c30, sx - .06, 0, sz - .06, sx + .06, 1, sz + .06); P.kast(0x2c2c30, sx - .55, 1, sz - .25, sx + .55, 1.06, sz + .25); tk(sx - .6, sz - .3, sx + .6, sz + .3, 0, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, sx - .4 + (i % 4) * .26, 1.06, sz - .12 + (i >> 2) * .24, .03, .03, .14 + (i % 3) * .04, 5);
    const bz = -W + .6; P.kast(TU, sx - .22, 0, bz - .2, sx + .22, 1.05, bz + .2); P.kast(KU, sx - .12, 1.05, bz - .08, sx + .12, 1.07, bz + .08); tk(sx - .25, bz - .25, sx + .25, bz + .25, 0, 1.2);
    // the door one came in by
    if (U == 'lann') { uks(P, -L, 0, H2, 1.7, 2.8); K.uks(-L + .15, 0, H2, { to: null, label: 'Mine välja', w: 1.8 }); }
    else { const x = -L + 6; uks(P, x, -W, 0, 1.6, 2.8); K.uks(x, -W + .15, 0, { to: null, label: 'Mine välja', w: 1.7 }); }
    // the candle of this church
    const leek = new T.Mesh(new T.ConeGeometry(.045, .15, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(sx + .5, 1.3, sz); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
    const G = () => K.G, heli = n => G().varu?.helid?.mangi(n, G().P.p.x, G().P.p.z, .8), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
    tegu('kuunal', sx, sz - 1, 'Süüta küünal', () => { const g = G(); leek.visible = true; heli('sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'et homme pea ei valutaks', 'vanaema eest']), 2.4); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid küünla'); } });
    tegu('korjandus', sx, bz + .9, 'Pane euro karpi', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'tasku on tühi', 2); heli('klirin'); g.say(g.P, K.pick(['katuse jaoks', 'võta, ära küsi', 'see oli õlleraha']), 2); if (!K.o.euro) { K.o.euro = 1; g.add(80, 'toetasid kirikut'); } });
    // sit on the front pew and look up
    let q = null; const vx = xs[xs.length - 1], vz = 1.5; tegu('vaata', vx + .9, .3, maal ? 'Vaata maalinguid' : 'Istu ja vaata', () => { q = LAAS_K.vaata(K, vx, vz, H2, { h: .45, yles: maal ? .55 : .5 }); if (!q) return; G().say(G().P, maal ? 'keegi joonistas selle käsitsi' : 'siin on hea vaikne', 2.6); });
    K.tegu({ id: 'vaata_pysti', x: vx, z: vz, sc: 1, label: 'Tõuse püsti', on: () => !!q && K.G.P.sc === q, fn: () => q.lopp() });
    P.lopp(); K.valgus(-L * .4, h - .5, 0, 0xfff0d4, 11, 24); K.valgus(L - 3, h - .8, 0, 0xffe6bc, 9, 14);
    return { P, heli, tegu };
  };
  window.LAAS_M = { plokk, aknad, uks, rist, ristid, saal };
}
