// Narva town hall (1668-1671): the baroque house that alone rose again from the old town: pale walls with white pilasters, a double stone stair to the carved portal, a tall tiled hip roof, a tower with copper caps and a crane on top; council hall and a restaurant inside. Frame: the middle of the front, +z out to the square (east), +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196522.6, OZ = -1846.2;
  const SE = 0xe8d9ae, VA = 0xf0ece0, KI = 0xa9a294, KA = 0xd3ccbb, VK = 0x5f9280, PR = 0x3a3428, W = 21.6, D = 19, H = 10.6, R = 17.4, Y = 1.8;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = PI / 8) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 160), uks: cell(96, 0, 128, 192), vapp: cell(224, 0, 128, 128), pilt: cell(352, 0, 160, 128), silt: cell(0, 192, 512, 48), menu: cell(0, 240, 128, 160), kaart: cell(128, 240, 224, 160) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }, ring = (x, y, q, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      F('#fff', 0, 0, 512, 512);
      F('#f4f0e6', 0, 0, 96, 160); F('#33424e', 9, 9, 78, 142); for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) F(r() < .3 ? '#62798a' : '#465a6a', 11 + i * 19, 11 + j * 20, 16, 17); F('#f4f0e6', 45, 9, 6, 142); F('#f4f0e6', 9, 52, 78, 5);
      F('#5a3a22', 96, 0, 128, 192); F('#3c2614', 158, 0, 4, 192); for (const x of [106, 168]) for (const y of [14, 74, 134]) { F('#452c18', x, y, 46, 46); F('#70492c', x + 7, y + 7, 32, 32); ring(x + 23, y + 23, 7, '#c9a250'); }
      F('#d3ccbb', 224, 0, 128, 128); g.strokeStyle = '#6d7a4a'; g.lineWidth = 9; for (const q of [-1, 1]) { g.beginPath(); g.arc(288 + q * 12, 66, 44, q > 0 ? -1.2 : PI + .1, q > 0 ? 1.3 : PI + 2.4); g.stroke(); } F('#2c5a8a', 262, 34, 52, 50); g.beginPath(); g.fillStyle = '#2c5a8a'; g.moveTo(262, 84); g.quadraticCurveTo(288, 116, 314, 84); g.fill(); F('#e8e4d8', 270, 52, 36, 9); F('#e8e4d8', 270, 74, 36, 9); ring(288, 67, 6, '#d8b44a'); F('#d8b44a', 268, 16, 40, 14); for (let i = 0; i < 3; i++) ring(272 + i * 16, 14, 5, '#d8b44a');
      F('#c9c2a4', 352, 0, 160, 128); F('#8fb0bc', 352, 0, 160, 50); F('#6f8c99', 352, 96, 160, 32); for (let i = 0; i < 22; i++) { const x = 356 + r() * 120, h = 12 + r() * 30; F('#d9cfae', x, 96 - h, 11, h); F('#8c4a36', x - 1, 96 - h - 6, 13, 7); } F('#b8b0a0', 472, 52, 22, 44); F('#5a4a3a', 478, 34, 10, 20); F('#9a948a', 496, 70, 16, 28); g.strokeStyle = '#5a3a1a'; g.lineWidth = 8; g.strokeRect(354, 2, 156, 124);
      F('#3a2a1c', 0, 192, 512, 48); t(256, 217, 490, 'NARVA RAEKODA  ·  1671', 32, '#f0dca0');
      F('#2c2a28', 0, 240, 128, 160); t(64, 262, 116, 'MENÜÜ', 20, '#f0dca0'); ['seljanka 6', 'kiluleib 3', 'pelmeen 7', 'kali 2', 'õlu 4'].forEach((q, i) => t(64, 292 + i * 22, 116, q, 17, '#f4eede'));
      F('#e6dcc0', 128, 240, 224, 160); F('#8fb0bc', 290, 240, 34, 160); g.strokeStyle = '#8a7a5a'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(132, 250 + i * 28); g.lineTo(288, 244 + i * 28 + r() * 20); g.stroke(); g.beginPath(); g.moveTo(140 + i * 28, 244); g.lineTo(150 + i * 28, 396); g.stroke(); } for (let i = 0; i < 40; i++) F('#a0503a', 134 + r() * 140, 246 + r() * 140, 9, 7); t(230, 388, 190, 'NARVA', 22, '#3a2a1c');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .1;
    MK = K.tex(256, 256, g => { g.fillStyle = '#8c4232'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 16; i++) { const q = r() * 30 - 15; g.fillStyle = `rgb(${162 + q | 0},${80 + q * .6 | 0},${58 + q * .4 | 0})`; g.fillRect(i * 16 + (j % 2) * 8 + 1, j * 16, 14, 13); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const tahv = (Q, u, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a); Q.nel(MA, [x - c * w / 2, y, z + s * w / 2], [x + c * w / 2, y, z - s * w / 2], [x + c * w / 2, y + h, z - s * w / 2], [x - c * w / 2, y + h, z + s * w / 2], u); };
  const aken = (Q, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), kast = (m, hw, y0, y1, d) => Q.nel(m, [x - c * hw + s * d, y0, z + s * hw + c * d], [x + c * hw + s * d, y0, z - s * hw + c * d], [x + c * hw + s * d, y1, z - s * hw + c * d], [x - c * hw + s * d, y1, z + s * hw + c * d]); kast(KA, w / 2 + .22, y - .25, y + h + .2, .03); kast(VA, w / 2 + .4, y + h + .3, y + h + .5, .06); tahv(Q, C.aken, x + s * .08, y, z + c * .08, a, w, h); };
  const kere = (Q, lahe) => {
    const plokk = (m, x0, z0, x1, z1, y0, y1) => Q.kast(m, x0, y0, z0, x1, y1, z1);
    plokk(SE, -W, -D, W, 0, -1.5, H);
    { const e = .7, x = W + e, z0 = -D - e, z1 = e, m = -D / 2, r = W - 7.5, uv = (a, b, c, d) => [[a, c], [b, c], [d, 4], [-d, 4]];
      const k = lahe ? MK : 0x93503c;
      Q.nel(k, [-x, H, z1], [x, H, z1], [r, R, m], [-r, R, m], [[0, 0], [11, 0], [9, 3], [2, 3]]); Q.nel(k, [x, H, z0], [-x, H, z0], [-r, R, m], [r, R, m], [[0, 0], [11, 0], [9, 3], [2, 3]]);
      Q.kolm(k, [x, H, z1], [x, H, z0], [r, R, m], [[0, 0], [5, 0], [2.5, 3]]); Q.kolm(k, [-x, H, z0], [-x, H, z1], [-r, R, m], [[0, 0], [5, 0], [2.5, 3]]); }
    { const z = -D / 2 + 2.6; Q.kast(SE, -2.4, H, z - 2.4, 2.4, 18.6, z + 2.4); Q.kast(VA, -2.65, 18.6, z - 2.65, 2.65, 18.95, z + 2.65); Q.toru(VK, 0, 18.95, z, 2.8, 1.9, .9); Q.toru(SE, 0, 19.85, z, 1.8, 1.8, 3.1); Q.toru(VA, 0, 22.95, z, 2.05, 2.05, .25);
      Q.toru(VK, 0, 23.2, z, 2.1, 1.75, .8); Q.toru(VK, 0, 24, z, 1.75, .6, .9); Q.toru(PR, 0, 24.9, z, .85, .85, 1.3); Q.toru(VK, 0, 26.2, z, 1.15, .7, .6); Q.toru(VK, 0, 26.8, z, .7, .1, 2.4);
      Q.kast(0xd8b44a, -.05, 29.1, z - .05, .05, 30.3, z + .05); Q.kast(0xd8b44a, -.07, 30.3, z - .55, .07, 30.62, z + .25); Q.kast(0xd8b44a, -.05, 30.55, z + .15, .05, 31.15, z + .27); Q.kast(0xd8b44a, -.05, 31.05, z + .2, .05, 31.18, z + .65); Q.kast(0xd8b44a, -.03, 29.95, z - .3, .03, 30.3, z - .24);
      if (lahe) { for (const [a, x, q] of [[0, 0, z + 2.43], [H2, 2.43, z], [-H2, -2.43, z], [PI, 0, z - 2.43]]) { Q.toru(KA, x, 0, q, 0, 0, 0); aken(Q, x, 15.4, q, a, 1.3, 2.3); }
        for (let i = 0; i < 4; i++) aken(Q, Math.sin(i * H2) * 1.68, 20.5, z + Math.cos(i * H2) * 1.68, i * H2, .75, 1.7);
        for (const [a, x, q] of [[0, 0, z + 2.48]]) { Q.toru(VA, x, 0, q, 0, 0, 0); const n = 12; for (let i = 0; i < n; i++) { const t = i / n * PI * 2, u = (i + 1) / n * PI * 2; Q.kolm(VA, [0, 14.3, q], [Math.sin(u) * .75, 14.3 + Math.cos(u) * .75, q], [Math.sin(t) * .75, 14.3 + Math.cos(t) * .75, q]); } Q.kast(0x222222, -.04, 14.3, q, .04, 14.95, q + .04); Q.kast(0x222222, 0, 14.26, q, .45, 14.34, q + .04); } } }
    if (!lahe) return;
    plokk(VA, -W - .45, -D - .45, W + .45, .45, H - .45, H); plokk(KI, -W - .15, -D - .15, W + .15, .15, -1.5, 1.6); plokk(VA, -W - .2, -D - .2, W + .2, .2, 5.6, 5.85);
    const bx = i => (i - 5) * 3.85;
    for (let i = 0; i < 12; i++) { const x = Math.max(-W + .3, Math.min(W - .3, (i - 5.5) * 3.85)); for (const [z, d] of [[0, 1], [-D, -1]]) { Q.kast(VA, x - .3, 1.6, Math.min(z, z + d * .22), x + .3, H - .45, Math.max(z, z + d * .22)); } }
    for (let i = 0; i < 11; i++) { const x = bx(i); if (i != 5) aken(Q, x, 2.4, .02, 0, 1.6, 2.6); aken(Q, x, 6.5, .02, 0, 1.6, 3); aken(Q, x, 2.4, -D - .02, PI, 1.6, 2.6); aken(Q, x, 6.5, -D - .02, PI, 1.6, 3); if (Math.abs(i - 5) > 1) Q.kast(PR, x - .55, .45, .15, x + .55, 1.1, .18); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -2.6 - i * 4.6; aken(Q, s * (W + .02), 2.4, z, s * H2, 1.6, 2.6); aken(Q, s * (W + .02), 6.5, z, s * H2, 1.6, 3); }
    for (const x of [-12, -7, 7, 12]) { Q.kast(SE, x - .65, 11.5, -3.4, x + .65, 12.9, -1.5); Q.kast(0x7a3a2c, x - .85, 12.9, -3.9, x + .85, 13.1, -1.3); Q.kast(PR, x - .4, 11.75, -1.5, x + .4, 12.6, -1.47); }
    tahv(Q, C.uks, 0, Y, .1, 0, 2.2, 3.3); for (const x of [-1.55, 1.55]) { Q.kast(KA, x - .35, Y, 0, x + .35, Y + .5, .6); Q.toru(KA, x, Y + .5, .32, .24, .19, 2.9, 8); Q.kast(KA, x - .35, Y + 3.4, 0, x + .35, Y + 3.65, .6); }
    Q.kast(KA, -2.1, Y + 3.65, 0, 2.1, Y + 4.05, .65); Q.kolm(KA, [-2.1, Y + 4.05, .4], [2.1, Y + 4.05, .4], [0, Y + 5.9, .4]); tahv(Q, C.vapp, 0, Y + 4.1, .43, 0, 1.45, 1.45);
    for (const [x, y] of [[-1.7, 4.55], [1.7, 4.55], [0, 5.9]]) { Q.toru(KA, x, Y + y, .4, .22, .08, .7, 6); Q.toru(KA, x, Y + y + .7, .4, .12, .12, .22, 6); }
    Q.kast(KI, -2.5, -1.5, 0, 2.5, Y - .12, 2.4); Q.kast(KA, -2.6, Y - .12, 0, 2.6, Y, 2.5); Q.kast(PR, -.7, .05, 2.4, .7, 1.15, 2.43);
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const x0 = 2.5 + i * .5, h = Y - (i + 1) * .18, a = Math.min(s * x0, s * (x0 + .5)), b = Math.max(s * x0, s * (x0 + .5)); Q.kast(KI, a, -1.5, 0, b, h, 2.4); Q.kast(KA, a, h, 0, b, h + .07, 2.45); Q.kast(PR, s * (x0 + .25) - .03, h, 2.33, s * (x0 + .25) + .03, h + 1, 2.39); Q.kast(PR, a, h + 1, 2.3, b, h + 1.07, 2.42); }
    for (let x = -2.45; x <= 2.5; x += .49) Q.kast(PR, x - .025, Y, 2.36, x + .025, Y + 1, 2.41); Q.kast(PR, -2.5, Y + 1, 2.32, 2.5, Y + 1.08, 2.44);
    tahv(Q, C.silt, -7.7, 5, .26, 0, 5.2, .5);
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v);
  const tuba = (K, Q, x0, x1, z0, z1, h, sein, porand, pz) => {
    const y1 = Y + h; K.pind(x0, z0, x1, z1, Y);
    for (let i = 0, n = Math.round((x1 - x0) / .9); i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; Q.nel(porand[i % 2], [a, Y, z1], [b, Y, z1], [b, Y, z0], [a, Y, z0]); }
    Q.nel(sein, [x0, Y, z0], [x1, Y, z0], [x1, y1, z0], [x0, y1, z0]); Q.nel(sein, [x1, Y, z1], [x0, Y, z1], [x0, y1, z1], [x1, y1, z1]); Q.nel(sein, [x0, Y, z1], [x0, Y, z0], [x0, y1, z0], [x0, y1, z1]); Q.nel(sein, [x1, Y, z0], [x1, Y, z1], [x1, y1, z1], [x1, y1, z0]);
    Q.nel(0xf2eee2, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]); for (let z = z0 + 2; z < z1 - 1; z += 3.4) Q.kast(0x6a4a30, x0, y1 - .25, z - .14, x1, y1, z + .14);
    K.takista(x0 - .4, Y - 1, z0 - .4, x0, y1, z1 + .4); K.takista(x1, Y - 1, z0 - .4, x1 + .4, y1, z1 + .4); K.takista(x0, Y - 1, z0 - .4, x1, y1, z0); K.takista(x0, Y - 1, z1, x1, y1, z1 + .4);
  };
  Koht({
    id: 'narva_raekoda', nimi: 'Narva raekoda', x: OX, z: OZ, a: H2, r: 36, kaugus: 700, etak: [629822], takso: [196550, -1877, -H2],
    valis(K) {
      pildid(K); const Q = Pliiats(K); kere(Q, 1); Q.lopp();
      K.takista(-W, -2, -D, W, 14, 0);
      K.takista(-2.5, -2, 0, 2.5, 1.2, 2.4); K.takista(-2.5, 0, 2.34, 2.5, Y + 1.1, 2.5); K.pind(-2.5, 0, 2.5, 2.35, Y);
      for (const s of [-1, 1]) { K.pind(Math.min(s * 2.5, s * 7.5), 0, Math.max(s * 2.5, s * 7.5), 2.35, x => Y * (7.5 - Math.abs(x)) / 5); for (let i = 0; i < 10; i++) { const x0 = 2.5 + i * .5, h = Y - (i + 1) * .18; K.takista(s * x0, -2, 2.34, s * (x0 + .5), h + 1.1, 2.5); if (h > .7) K.takista(s * x0, -2, 0, s * (x0 + .5), h - .45, 2.34); } }
      K.uks(0, .15, 0, { to: 'saal', label: 'Mine raekotta', w: 2.2, y: Y });
      for (const x of [-12, 12]) { K.asi('pink', x, 4.5, 0); K.iste(x, 4.5, 0, { h: .45 }); }
      const onu = K.inimene({ x: -9, z: 4.2, a: .3, nimi: 'raemees Arvo', pose: 'seisab', jutt: ['ainuke vana maja, mis tagasi tuli', 'kurg tornis näitab tuult', 'trepp on kahelt poolt, vali', 'rootsi ajal ehitatud, remonditud hiljuti', 'uksel on linna vapp', 'ärge trepil õlut kallake'], look: { top: 0x2a3148, hair: 0xb8b0a4, glasses: 1, age: 64 } });
      K.tegu({ id: 'kurg', x: 3, z: 9, r: 4, label: 'Vaata torni', fn: () => { const g = K.G, n = K.o.kurg = (K.o.kurg || 0) + 1; g.say(g.P, ['kurg on katusel', 'see ei lenda ära v', 'Torja arvas et kana'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'leidsid torni kure'); if (n == 3) g.say(onu, 'see on KURG', 2.2); } });
      K.tick(() => { const d = World.paevas ?? 1; MA.emissiveIntensity = .08 + (1 - d) * .35; });
    },
    kauge(K) { World.ground(OX, OZ); const Q = Pliiats(K); kere(Q, 0); Q.lopp(); },
    sees: {
      saal: { h: 5, valgus: { taevas: 0xfff4e0, maa: 0x7a6a56 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const Q = Pliiats(K), o = K.o;
        tuba(K, Q, -10, 10, -18, -.6, 5, 0xe6d9b8, [0x8a6440, 0x815c3a]);
        for (const x of [-7.4, -3.7, 3.7, 7.4]) aken(Q, x, Y + 1, -.62, PI, 1.6, 3);
        for (const z of [-4, -14]) aken(Q, -9.98, Y + 1, z, H2, 1.6, 3);
        tahv(Q, C.uks, 0, Y, -.62, PI, 2.2, 3.2); K.uks(0, -.9, PI, { to: null, label: 'Mine välja', w: 2.2, y: Y });
        tahv(Q, C.uks, 9.98, Y, -5, -H2, 1.8, 2.8); K.uks(9.9, -5, -H2, { to: 'restoran', label: 'Mine restorani', w: 1.8, y: Y });
        K.silt('RESTORAN', 1.6, .34, { bg: '#5a2a1a', fg: '#f0dca0' }).position.set(9.93, Y + 3.2, -5); K.g.children[K.g.children.length - 1].rotation.y = -H2;
        tahv(Q, C.vapp, 0, Y + 2.6, -17.95, 0, 1.8, 1.8); tahv(Q, C.pilt, -5.4, Y + 1.5, -17.95, 0, 3.2, 2.4); tahv(Q, C.kaart, 5.4, Y + 1.5, -17.95, 0, 3.2, 2.3);
        Q.nel(0x8a2c2a, [-.9, Y + .01, -1], [.9, Y + .01, -1], [.9, Y + .01, -8.5], [-.9, Y + .01, -8.5]);
        Q.kast(0x2f5a46, -3.6, Y + .72, -13.3, 3.6, Y + .8, -11.7); for (const x of [-3.4, 3.4]) Q.kast(0x4a2e1a, x - .1, Y, -13.1, x + .1, Y + .72, -11.9); K.takista(-3.6, Y, -13.3, 3.6, Y + .85, -11.7);
        for (const x of [-2.6, -.9, .9, 2.6]) { K.asi('tool', x, -13.9, 0, { y: Y }); K.iste(x, -13.9, 0, { h: .45, y: Y }); } for (const x of [-1.8, 1.8]) { K.asi('tool', x, -11.1, PI, { y: Y }); K.iste(x, -11.1, PI, { h: .45, y: Y }); }
        Q.kast(0x6a4020, 1.6, Y + .8, -12.6, 1.95, Y + .94, -12.3); Q.kast(0x8a6030, 1.72, Y + .86, -12.3, 1.82, Y + .9, -11.95);
        { const x = -6.6, z = -9; Q.kast(0x5a3a22, x - 1.3, Y, z - .9, x + 1.3, Y + .8, z + .9); Q.kast(0xcfc6a8, x - 1.25, Y + .8, z - .85, x + 1.25, Y + .84, z + .85); Q.kast(0x6f8c99, x + .75, Y + .84, z - .85, x + 1.05, Y + .85, z + .85); for (let i = 0; i < 24; i++) { const a = x - 1.1 + (i % 6) * .29, b = z - .65 + ((i / 6) | 0) * .4, h = .12 + (i * 7 % 5) * .03; Q.kast(0xe0d4ac, a, Y + .84, b, a + .17, Y + .84 + h, b + .24); Q.kast(0x9a4a35, a - .01, Y + .84 + h, b - .01, a + .18, Y + .9 + h, b + .25); } Q.toru(VK, x - .2, Y + .84, z - .1, .07, 0, .55, 6); K.takista(x - 1.3, Y, z - .9, x + 1.3, Y + 1, z + .9); }
        { const x = 6.6, z = -10; Q.kast(0x6a4428, x - .5, Y, z - 1.4, x + .5, Y + 1.05, z + 1.4); Q.kast(KA, x - .6, Y + 1.05, z - 1.5, x + .6, Y + 1.12, z + 1.5); for (let i = 0; i < 4; i++) Q.kast([0x3a6a9a, 0xb8483a, 0x5a8a52, 0xd8b44a][i], x - .4, Y + 1.12, z - 1.1 + i * .55, x - .05, Y + 1.15, z - .8 + i * .55); K.takista(x - .6, Y, z - 1.5, x + .6, Y + 1.2, z + 1.5); }
        const koos = new T.Group(); koos.add(K.mesh(new T.CylinderGeometry(.03, .03, 3.6, 5), K.mat(0xc8b184), 0, 3.2, 0), K.mesh(new T.CylinderGeometry(.08, .08, .45, 8), K.mat(0x8a2c2a), 0, 1.3, 0)); koos.position.set(-8.6, Y, -16.6); K.g.add(koos); K.lahti(koos);
        for (const z of [-5, -12.5]) { Q.kast(0x5a4a20, -.03, Y + 3.9, z - .03, .03, Y + 5, z + .03); Q.toru(0xc9a250, 0, Y + 3.6, z, .1, .35, .35); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; Q.kast(0xfff0c0, Math.sin(a) * .7 - .04, Y + 3.95, z + Math.cos(a) * .7 - .04, Math.sin(a) * .7 + .04, Y + 4.2, z + Math.cos(a) * .7 + .04); Q.kast(0xc9a250, Math.sin(a) * .7 - .09, Y + 3.9, z + Math.cos(a) * .7 - .09, Math.sin(a) * .7 + .09, Y + 3.95, z + Math.cos(a) * .7 + .09); } }
        for (const [x, z] of [[-9.4, -1.4], [9.4, -1.4], [9.4, -17.3]]) K.asi('lill', x, z, 0, { y: Y });
        Q.lopp(); K.valgus(0, Y + 3.8, -5, 0xffe8c0, 9, 14); K.valgus(0, Y + 3.8, -13, 0xffe8c0, 9, 14);
        const info = K.inimene({ x: 7.6, z: -10, y: Y, a: -H2, nimi: 'infoleti Katja', pose: 'seisab', jutt: ['tere, kaart on tasuta', 'linnust näeb jõe äärest', 'restoran on siinsamas kõrval', 'bastion on minna viis minutit', 'torni praegu ei saa'], look: { top: 0x2a5a6a, hair: 0x8a5a2a, age: 31, female: 1 } });
        const pea = K.inimene({ x: 0, z: -14.1, y: Y, a: 0, nimi: 'volikogu Boriss', pose: 'istub', jutt: ['istung kestab, ei lõpe', 'päevakorras on kajakad', 'kes on poolt', 'protokoll läks kaduma', 'kohv sai kell kaks otsa'], look: { top: 0x26262c, hair: 0x6a6258, age: 58 } });
        const t = (id, x, z, label, fn, r = 1.7) => K.tegu({ id, x, z, y: Y, r, label, fn });
        t('haamer', 2.2, -10.8, 'Löö haamriga', () => { const g = K.G, n = o.haamer = (o.haamer || 0) + 1; heli(K, 'raskeuks', .6); g.say(g.P, ['ISTUNG ON AVATUD', 'õlu on nüüd tasuta', 'otsus vastu võetud'][(n - 1) % 3], 2.2); hiljem(K, 2.2, () => g.say(pea, K.pick(['ma olen vastu', 'kes teda sisse lasi', 'pane haamer tagasi']), 2.4)); if (n == 1) g.add(80, 'juhatasid volikogu'); });
        t('makett', -4.6, -9, 'Vaata maketti', () => { const g = K.G; g.say(g.P, K.pick(['nii suur vana linn', 'sõda viis selle ära', 'raekoda on siin keskel']), 2.6); if (!o.makett) { o.makett = 1; g.add(70, 'vaatasid vana Narvat'); } }, 1.5);
        t('kaart', 5.3, -10, 'Küsi linnakaarti', () => { const g = K.G; g.say(info, o.kaart ? 'sul juba on üks' : 'võta, ära kaota', 2.4); if (!o.kaart) { o.kaart = 1; g.add(40, 'said linnakaardi'); } }, 1.5);
        let kiigub = 0; t('kell', -8, -16, 'Tõmba kellaköit', () => { const g = K.G, n = o.kell = (o.kell || 0) + 1; kiigub = 3.4; for (let i = 0; i < 3; i++) hiljem(K, i * 1.1, () => heli(K, 'kell', 1)); g.toast(['PIMM... PAMM...', 'terve plats vaatab', 'kurg ehmatas'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(120, 'helistasid tornikella'); });
        K.tick((dt, tt) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = Y - (kiigub ? Math.abs(Math.sin(tt * 3.4)) * .4 : 0); });
      } },
      restoran: { h: 5, valgus: { taevas: 0xffe8c8, maa: 0x6a4a36 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const Q = Pliiats(K), o = K.o;
        tuba(K, Q, 10, 20.6, -18, -.6, 5, 0xc98e6a, [0x6a4a34, 0x5f422e]);
        for (const x of [11.55, 15.4, 19.25]) aken(Q, x, Y + 1, -.62, PI, 1.6, 3);
        tahv(Q, C.uks, 10.02, Y, -5, H2, 1.8, 2.8); K.uks(10.1, -5, H2, { to: 'saal', label: 'Mine saali', w: 1.8, y: Y });
        tahv(Q, C.menu, 20.56, Y + 1.6, -8, -H2, 1.4, 1.75); tahv(Q, C.pilt, 15.3, Y + 1.6, -17.95, 0, 3.4, 2.5);
        for (const [x, z] of [[13.2, -9.5], [17.6, -9.5], [13.2, -13.6], [17.6, -13.6]]) { K.asi('laud_ymar', x, z, 0, { y: Y }); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2, { y: Y }); K.iste(x + s * .85, z, -s * H2, { h: .45, y: Y }); } Q.toru(0xfff0c0, x, Y + .78, z, .03, .03, .2, 6); }
        K.asi('baarilett', 17.6, -4.2, PI, { y: Y, w: 3.6 }); K.asi('pudeliriiul', 17.6, -1, PI, { y: Y, w: 3.4 }); K.asi('olletapp', 16.8, -4.2, PI, { y: Y + 1.1, n: 3 });
        Q.lopp(); K.valgus(15.3, Y + 3.6, -5, 0xffd49a, 9, 11); K.valgus(15.3, Y + 3.6, -13, 0xffd49a, 9, 12);
        const kokk = K.inimene({ x: 17.6, z: -2.6, y: Y, a: PI, nimi: 'kelner Deniss', pose: 'seisab', jutt: ['täna on seljanka', 'raekojas süüakse viisakalt', 'õlu on külm, maja on vana', 'laud akna all on vaba', 'pelmeene tuleb oodata'], look: { top: 0xe8e4da, hair: 0x2a1a10, age: 27 } });
        K.inimene({ x: 12.35, z: -13.6, y: Y, a: H2, nimi: 'proua Ljuda', pose: 'istub', jutt: ['seljanka on nagu peab', 'käisin siin pulmas', 'istu, koht on vaba', 'su sõbral on näljane nägu'], look: { top: 0x7a2a4a, hair: 0xc8a860, age: 66, female: 1 } });
        const t = (id, x, z, label, fn, r = 1.7) => K.tegu({ id, x, z, y: Y, r, label, fn });
        t('olu', 16.8, -5.2, 'Osta õlu 4€', () => { const g = K.G; if (!g.maksa?.(4)) return g.say(kokk, 'raha enne', 2); heli(K, 'klirin'); g.take('beer'); g.say(kokk, K.pick(['terviseks', 'ära torni vii', 'klaas tagasi']), 2.2); });
        t('supp', 18.6, -5.2, 'Söö seljankat 6€', () => { const g = K.G; if (!g.maksa?.(6)) return g.say(kokk, 'supp ei ole võlgu', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['oi see on hea', 'keel läks ära', 'päästis pohmellist']), 2.4); if (!o.supp) { o.supp = 1; g.add(70, 'sõid raekojas seljankat'); } });
      } }
    }, tapp: []
  });
}
