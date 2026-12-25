// Põltsamaa Niguliste kirik inside the castle walls: white tower with a baroque helmet and a cock, the round choir in the old cannon tower; inside the altar wall with two paintings, wooden balconies and the organ. Frame: as the castle, +x to the choir.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xece8da, HL = 0xc9c3b2, KT = 0x7a3a2c, TU = 0x2e3438, KU = 0xd2a83c, PU = 0x7a5434, TP = 0x4a3020, SE = 0xeee8d8, RD = 0x8a2a2c;
  let AT;
  const pildid = K => {
    if (AT) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, kaar = (c, x, y, w, h) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, PI, 0); g.lineTo(x + w, y + h); g.fill(); }, ring = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      F('#ece8da', 0, 0, 512, 256);
      kaar('#b6ae9a', 4, 4, 72, 184); kaar('#34424e', 12, 12, 56, 170); F('#e6e0d0', 38, 20, 4, 162); for (let j = 1; j < 6; j++) F('#e6e0d0', 12, 24 + j * 27, 56, 3);
      kaar('#b6ae9a', 84, 4, 72, 184); g.save(); g.beginPath(); g.moveTo(92, 182); g.lineTo(92, 40); g.arc(120, 40, 28, PI, 0); g.lineTo(148, 182); g.clip(); for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) F(['#d9a53a', '#3f74a8', '#b8483a', '#5a8a52', '#e8dcb4', '#7a5a96'][r() * 6 | 0], 93 + i * 14, 12 + j * 12.4, 12, 11); F('#f0e6c8', 117, 50, 7, 90); F('#f0e6c8', 102, 70, 37, 7); g.restore();
      kaar('#b6ae9a', 164, 4, 108, 188); kaar('#4a2a18', 174, 14, 88, 178); F('#2e1a0e', 217, 24, 3, 168); for (const x of [184, 228]) for (const y of [66, 128]) F('#63391f', x, y, 24, 48); F('#d8b050', 206, 122, 6, 6); F('#d8b050', 226, 122, 6, 6);
      F('#1c2226', 280, 4, 72, 72); ring('#f0ead8', 316, 40, 30); g.strokeStyle = '#c8a040'; g.lineWidth = 4; g.beginPath(); g.arc(316, 40, 31, 0, 7); g.stroke(); F('#1c1c1c', 314, 18, 4, 24); F('#1c1c1c', 314, 38, 18, 4); for (let i = 0; i < 12; i++) ring('#1c1c1c', 316 + Math.sin(i / 6 * PI) * 25, 40 - Math.cos(i / 6 * PI) * 25, 2);
      { const q = g.createLinearGradient(0, 80, 0, 256); q.addColorStop(0, '#f4e2a0'); q.addColorStop(1, '#4a5a86'); F(q, 284, 80, 100, 172); ring('#fff4c0', 334, 124, 30); ring('#e7c7a4', 334, 116, 9); g.fillStyle = '#f6f2e6'; g.beginPath(); g.moveTo(334, 124); g.lineTo(354, 196); g.lineTo(314, 196); g.fill(); F('#f6f2e6', 308, 132, 52, 7); F('#6a5a4a', 292, 214, 84, 30); F('#7a2a30', 298, 196, 16, 22); F('#2c4a6e', 356, 200, 16, 20); }
      { const q = g.createLinearGradient(0, 80, 0, 256); q.addColorStop(0, '#20263e'); q.addColorStop(.65, '#9a6248'); q.addColorStop(1, '#2e2218'); F(q, 392, 80, 100, 172); F('#3a2418', 438, 102, 8, 144); F('#3a2418', 410, 130, 64, 8); F('#e7c7a4', 437, 140, 10, 50); F('#e7c7a4', 418, 134, 48, 4); ring('#e7c7a4', 443, 126, 7); F('#f2ece0', 434, 178, 16, 13); g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(420, 200); g.lineTo(406, 246); g.lineTo(436, 246); g.fill(); }
      F('#f4f0e4', 4, 196, 270, 52); g.fillStyle = '#6a4a18'; g.font = '28px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NIGULISTE KIRIK', 139, 222, 260);
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .07;
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(4, 4, 72, 184), vit: cell(84, 4, 72, 184), uks: cell(164, 4, 108, 188), kell: cell(280, 4, 72, 72), m0: cell(284, 80, 100, 172), m1: cell(392, 80, 100, 172), silt: cell(4, 196, 270, 52) };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    const plokk = (m, x0, y0, z0, x1, y1, z1, kaas = m) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); if (kaas !== null) nel(kaas, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const lapp = (u, x, y, z, a, w, h, d = .05, m = AT) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = PI / n) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const viil = (m, x0, z0, x1, z1, y, h, ots, e = .4) => { const c = (z0 + z1) / 2; nel(m, [x0, y, z1 + e], [x1, y, z1 + e], [x1, y + h, c], [x0, y + h, c]); nel(m, [x1, y, z0 - e], [x0, y, z0 - e], [x0, y + h, c], [x1, y + h, c]); kolm(ots, [x0, y, z0], [x0, y, z1], [x0, y + h, c]); kolm(ots, [x1, y, z1], [x1, y, z0], [x1, y + h, c]); };
    return { kolm, nel, sein, plokk, lapp, toru, viil, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const RX = 10.2, RZ = -1.9, RR = 8.8;
  const kere = (P, lahe) => {
    const tx = -18.6, tz = .25;
    P.plokk(VA, -21.7, -2, -3.3, -15.5, 17, 3.8); P.plokk(HL, -21.95, 17, -3.55, -15.25, 17.45, 4.05); P.plokk(HL, -21.85, 10.6, -3.45, -15.35, 10.9, 3.95);
    P.toru(TU, tx, 17.45, tz, 4.3, 3.2, 1.3, 8); P.toru(TU, tx, 18.75, tz, 3.2, 3.1, 1.3); P.toru(TU, tx, 20.05, tz, 3.1, 1.5, 1.4); P.toru(VA, tx, 21.45, tz, 1.3, 1.3, 2.2);
    P.toru(TU, tx, 23.65, tz, 1.75, 1.2, .7); P.toru(TU, tx, 24.35, tz, 1.2, .25, 1.4); P.toru(TU, tx, 25.75, tz, .25, .07, 2.4);
    P.toru(KU, tx, 27.9, tz, .4, .4, .4, 6); P.plokk(KU, tx - .06, 28.3, tz - .06, tx + .06, 29.2, tz + .06); P.plokk(KU, tx - .55, 29.2, tz - .05, tx + .4, 29.65, tz + .05); P.plokk(KU, tx + .25, 29.55, tz - .04, tx + .5, 29.95, tz + .04); P.plokk(RD, tx + .3, 29.95, tz - .03, tx + .46, 30.1, tz + .03);
    P.plokk(VA, -15.5, -2, -6.6, 6, 8.5, 7.8, null); P.viil(KT, -15.5, -6.6, 6, 7.8, 8.5, 6.2, VA);
    P.plokk(VA, -20.4, -2, -6.2, -15.5, 6.2, -3.3, KT); P.plokk(VA, -20.4, -2, 3.8, -15.5, 6.2, 7.8, KT);
    P.plokk(VA, -15.4, -2, 7.8, -7.4, 5.6, 19, null); { const y = 5.6, h = 3.2; P.nel(KT, [-7.1, y, 19.3], [-7.1, y, 7.8], [-11.4, y + h, 7.8], [-11.4, y + h, 19.3]); P.nel(KT, [-15.7, y, 7.8], [-15.7, y, 19.3], [-11.4, y + h, 19.3], [-11.4, y + h, 7.8]); P.kolm(VA, [-15.4, y, 19], [-7.4, y, 19], [-11.4, y + h, 19]); }
    P.plokk(VA, 17.5, -2, -6.6, 26.4, 4.4, 2.3, null); P.viil(KT, 17.5, -6.6, 26.4, 2.3, 4.4, 3, VA);
    const n = lahe ? 20 : 10;
    P.toru(VA, RX, -2, RZ, RR, RR, 12, n); P.toru(HL, RX, 9.6, RZ, RR + .25, RR + .25, .45, n); P.toru(TU, RX, 10, RZ, RR + .5, 6.6, 2.6, n); P.toru(TU, RX, 12.6, RZ, 6.6, 2.4, 2.2, n); P.toru(TU, RX, 14.8, RZ, 2.4, 1, .5, n); P.toru(VA, RX, 15.3, RZ, 1, 1, 1.2, 8); P.toru(TU, RX, 16.5, RZ, 1.35, 0, 1.8, 8);
    P.plokk(KU, RX - .06, 18.2, RZ - .06, RX + .06, 19.4, RZ + .06); P.plokk(KU, RX - .4, 18.8, RZ - .05, RX + .4, 18.94, RZ + .05);
    if (!lahe) return;
    P.toru(HL, RX, -2, RZ, RR + .3, RR + .15, 3, n);
    for (let i = 0; i < 20; i += 2) { const a = PI / 20 + (i + .5) / 20 * PI * 2, q = RR * Math.cos(PI / 20), x = RX + Math.sin(a) * q, z = RZ + Math.cos(a) * q; if (x > 6.5 && !(x > 17 && z < 3 && z > -7)) P.lapp(C.aken, x, 3, z, a, 1.7, 4.4, .08); }
    for (const x of [-12.5, -7, -1.5, 3.5]) { P.lapp(C.aken, x, 2.2, -6.6, PI, 1.8, 4.8); if (x > -7) P.lapp(C.aken, x, 2.2, 7.8, 0, 1.8, 4.8); }
    for (const z of [10.5, 16]) { P.lapp(C.aken, -15.4, 1.2, z, -H2, 1.2, 2.9); P.lapp(C.aken, -7.4, 1.2, z, H2, 1.2, 2.9); }
    for (const [a, x, z] of [[-H2, -21.7, tz], [0, tx, 3.8], [PI, tx, -3.3]]) { P.lapp(C.kell, x, 11.5, z, a, 1.9, 1.9); for (const u of [-.9, .9]) P.lapp(C.aken, x + Math.cos(a) * u, 13.8, z - Math.sin(a) * u, a, 1.1, 2.8, .07); }
    P.lapp(C.aken, -21.7, 5.4, tz, -H2, 1.6, 4); P.lapp(C.silt, -21.7, 3.9, tz, -H2, 3.6, .7, .08);
  };

  Koht({
    id: 'poltsamaa_kirik', nimi: 'Põltsamaa kirik', x: 72254.7, z: 84724.6, a: -.675, r: 34, kaugus: 700, etak: [229568], takso: [72232.4, 84791.9, -1.37],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      const y = maa(-23, .25); P.lapp(C.uks, -21.7, y, .25, -H2, 2.4, 3.6, .07);
      P.lopp();
      const tk = (x0, z0, x1, z1, h = 9) => K.takista(x0, -3, z0, x1, h, z1);
      tk(-21.7, -3.3, -15.5, 3.8, 17); tk(-15.5, -6.6, 6, 7.8); tk(-20.4, -6.2, -15.5, -3.3, 6); tk(-20.4, 3.8, -15.5, 7.8, 6); tk(-15.4, 7.8, -7.4, 19, 6); tk(17.5, -6.6, 26.4, 2.3, 5);
      tk(6, RZ - 7.6, 14.4, RZ + 7.6, 12); tk(14.4, RZ - 6, 17, RZ + 6, 12); tk(17, -.9, 18.5, RZ + 4, 12); tk(6, RZ + 7.6, 12, RZ + 8.6, 12); tk(6, RZ - 8.6, 14, RZ - 7.6, 12);
      K.uks(-21.7, .25, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.4, y });
      const vaht = K.inimene({ x: -23.2, z: 4.6, a: -2, y: maa(-23.2, 4.6), nimi: 'kellamees Ants', pose: 'seisab', jutt: ['torn on valge, hing ka', 'kukk näitab tuult, mitte ilma', 'vanasti käidi siit suurtükiga, nüüd lauluraamatuga', 'uks käib raskelt. usk aitab'], look: { top: 0x3a4438, hair: 0xc8c8c8, age: 70 } });
      K.tegu({ id: 'kukk', x: -26, z: -2, y: maa(-26, -2), r: 2, label: 'Vaata tornikukke', fn: () => { const g = G(), n = o.kukk = (o.kukk || 0) + 1; g.say(g.P, ['kukk vaatab vastu', 'keeras selja. solvus', 'ta on seal 1751. aastast. austus'][(n - 1) % 3], 2.6); if (n == 3) { g.say(vaht, 'pikk kael v', 2); g.add(40, 'vahtisid tornikukke'); } } });
    },
    kauge(K) { World.ground(72254.7, 84724.6); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, X0 = -15.2, AX = 6, AZ = .6, R = 6.6, Z0 = AZ - R, Z1 = AZ + R, H = 8.2, RY = 3.6;
        const tk = (x0, z0, x1, z1, y0 = -1, y1 = 10) => K.takista(x0, y0, z0, x1, y1, z1);
        K.pind(X0, Z0, AX, Z1, 0); K.pind(AX, Z0, AX + R, Z1, 0);
        for (let i = 0; i < 12; i++) { const z = Z0 + i * R / 6; P.nel(i % 2 ? 0x8d6b48 : 0x84643f, [X0, 0, z + R / 6], [AX, 0, z + R / 6], [AX, 0, z], [X0, 0, z]); }
        P.nel(RD, [X0, .012, AZ + .8], [7.6, .012, AZ + .8], [7.6, .012, AZ - .8], [X0, .012, AZ - .8]);
        P.sein(SE, X0, Z0, AX, Z0, 0, H); P.sein(SE, AX, Z1, X0, Z1, 0, H); P.sein(SE, X0, Z1, X0, Z0, 0, H); P.nel(0xe4dcc8, [X0, H, Z0], [AX, H, Z0], [AX, H, Z1], [X0, H, Z1]);
        for (const x of [-10, -5, 0, 5]) P.plokk(PU, x - .14, H - .25, Z0, x + .14, H - .01, Z1);
        const ap = i => { const q = i / 10 * PI; return [AX + Math.sin(q) * R, AZ - Math.cos(q) * R]; };
        for (let i = 0; i < 10; i++) {
          const [ax, az] = ap(i), [bx, bz] = ap(i + 1), fi = Math.atan2(az - bz, bx - ax);
          P.sein(SE, ax, az, bx, bz, 0, H); P.kolm(0xd8d4c4, [ax, H, az], [bx, H, bz], [AX, H + 1.7, AZ]); P.nel(0x9a9080, [ax, 0, az], [AX, .006, AZ], [AX, .006, AZ], [bx, 0, bz]);
          if (i == 2 || i == 7 || i == 1 || i == 8) P.lapp(C.vit, (ax + bx) / 2, 2.2, (az + bz) / 2, Math.atan2(AX - (ax + bx) / 2, AZ - (az + bz) / 2), 1.3, 4.4, .06);
        }
        for (let i = 0; i < 10; i++) { const [ax, az] = ap(i), [bx, bz] = ap(i + 1), x = (ax + bx) / 2, z = (az + bz) / 2, d = Math.hypot(x - AX, z - AZ); K.kastR(x + (x - AX) / d * .2, z + (z - AZ) / d * .2, Math.atan2(az - bz, bx - ax), Math.hypot(bx - ax, bz - az) / 2 + .1, .2, -1, 9, null); }
        tk(X0 - .4, Z0, X0, Z1); tk(X0, Z0 - .4, AX, Z0); tk(X0, Z1, AX, Z1 + .4);
        for (const x of [-9, -3.5, 2]) { P.lapp(C.aken, x, 1.4, Z0, 0, 1.6, 4.2); P.lapp(C.aken, x, 1.4, Z1, PI, 1.6, 4.2); }
        P.lapp(C.uks, X0, 0, .25, H2, 2.4, 3.2);
        for (const [z, d] of [[Z0, 1], [Z1, -1]]) for (const y of [3, 5.6]) {
          const a = z, b = z + d * 1.9, x0 = d < 0 ? -7 : -11.6;
          P.plokk(PU, x0, y - .18, Math.min(a, b), AX - .4, y, Math.max(a, b)); P.plokk(SE, x0, y, Math.min(b, b - d * .12), AX - .4, y + .85, Math.max(b, b - d * .12)); P.plokk(TP, x0, y + .85, Math.min(b, b - d * .2), AX - .4, y + .97, Math.max(b, b - d * .2));
          for (let x = x0 + .6; x < AX - .8; x += 1.5) P.plokk(TP, x, y + .12, b - d * .12 - .02, x + .1, y + .75, b - d * .12 + .02, null);
          if (y == 3) for (const x of [x0 + .2, -3, 1.2, AX - .7]) { P.toru(SE, x, 0, b - d * .2, .15, .13, 5.45, 8); K.ring(x, b - d * .2, .18, -1, 3); }
        }
        const lx = -12.2;
        P.plokk(PU, X0, RY - .25, Z0, lx, RY, Z1); K.pind(X0, Z0, lx, Z1 - .02, RY);
        const trepp = x => Math.max(0, Math.min(RY, (-6 - x) / (-6 - lx) * RY));
        K.pind(lx - .1, Z1 - 1.5, -6, Z1, x => trepp(x)); for (let i = 0; i < 14; i++) { const x = -6 - (i + 1) * (-6 - lx) / 14; P.plokk(i % 2 ? PU : TP, x, 0, Z1 - 1.5, x + (-6 - lx) / 14, (i + 1) * RY / 14 - .04, Z1); if (i > 2) tk(x, Z1 - 1.5, x + (-6 - lx) / 14, Z1, -1, i * RY / 14 - .1); }
        for (let i = 0; i < 6; i++) { const x = -6.6 - i; tk(x - .55, Z1 - 1.66, x + .55, Z1 - 1.52, trepp(x) - .3, trepp(x) + 1); P.plokk(TP, x - .05, trepp(x), Z1 - 1.62, x + .05, trepp(x) + 1, Z1 - 1.54); }
        P.plokk(SE, lx - .12, RY, Z0, lx, RY + .9, Z1 - 1.55); P.plokk(TP, lx - .2, RY + .9, Z0, lx + .06, RY + 1.02, Z1 - 1.55); tk(lx - .12, Z0, lx, Z1 - 1.55, RY - .2, RY + 1.3);
        for (const z of [Z0 + 1.6, AZ - 2, AZ + 2]) { P.toru(SE, lx - .3, 0, z, .15, .13, RY - .25, 8); K.ring(lx - .3, z, .18, -1, 3); }
        P.plokk(SE, X0, RY, AZ - 3.2, X0 + .9, RY + 1.3, AZ + 3.2); P.plokk(KU, X0, RY + 1.3, AZ - 3.3, X0 + 1, RY + 1.42, AZ + 3.3); tk(X0, AZ - 3.2, X0 + .9, AZ + 3.2, RY - .1, RY + 2);
        for (const [cz, w, h, n] of [[0, 1.8, 2.8, 7], [-2.2, 1.6, 2.2, 6], [2.2, 1.6, 2.2, 6]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, X0 + .5, RY + 1.42, AZ + cz + q * (w - .25), .1, .1, h * (1 - Math.abs(q) * .5), 6); } P.plokk(SE, X0, RY + 1.42 + h, AZ + cz - w / 2, X0 + .8, RY + 1.62 + h, AZ + cz + w / 2); P.plokk(KU, X0, RY + 1.62 + h, AZ + cz - .25, X0 + .7, RY + 1.9 + h, AZ + cz + .25); }
        for (const s of [-1, 1]) { const z = AZ + s * 3.55; P.toru(KU, X0 + .5, RY + 1.3, z, .26, .12, .8, 8); P.toru(0xe6c8a0, X0 + .5, RY + 2.1, z, .14, .14, .28, 8); }
        const AL = 10.9;
        P.plokk(0xc9c2b2, 9.2, 0, AZ - 3, 11.6, .18, AZ + 3); K.pind(9.2, AZ - 3, 11.2, AZ + 3, .18);
        P.plokk(SE, AL, .18, AZ - 2.9, AL + .5, 4.4, AZ + 2.9); for (const z of [-1.55, -1.2, 1.2, 1.55]) { P.toru(SE, AL - .2, 1.2, AZ + z, .14, .12, 3.1, 8); P.toru(KU, AL - .2, 4.3, AZ + z, .2, .2, .2, 8); P.toru(KU, AL - .2, 1.05, AZ + z, .2, .2, .15, 8); }
        P.plokk(SE, AL - .45, 4.5, AZ - 1.8, AL + .5, 4.9, AZ + 1.8); P.plokk(KU, AL - .5, 4.9, AZ - 1.9, AL + .5, 5.02, AZ + 1.9); P.kolm(SE, [AL - .2, 5.02, AZ - 1.8], [AL - .2, 5.02, AZ + 1.8], [AL - .2, 6.1, AZ]); P.plokk(KU, AL - .3, 6, AZ - .05, AL - .22, 6.9, AZ + .05); P.plokk(KU, AL - .3, 6.5, AZ - .3, AL - .22, 6.6, AZ + .3);
        for (const s of [-1, 1]) { const z = AZ + s * 2.25; P.toru(HL, AL - .2, 1.2, z, .34, .18, 1.5, 8); P.toru(HL, AL - .2, 2.7, z, .18, .18, .4, 8); P.plokk(s < 0 ? HL : 0x9a9488, AL - .55, 1.9, z - .12, AL - .45, 2.4, z + .12); }
        P.plokk(VA, AL - .9, .18, AZ - 1.3, AL - .1, 1.15, AZ + 1.3); P.nel(RD, [AL - .91, .6, AZ - .6], [AL - .91, .6, AZ + .6], [AL - .91, 1.14, AZ + .6], [AL - .91, 1.14, AZ - .6]); tk(AL - .95, AZ - 3, AL + .6, AZ + 3);
        for (const s of [-1, 1]) for (const k of [.55, .85]) { P.toru(KU, AL - .5, 1.15, AZ + s * k, .05, .03, .35, 6); K.mesh(new T.SphereGeometry(.04, 6, 4).scale(1, 2, 1), K.mat(0xffd070, { emissive: 0xffa030 }), AL - .5, 1.57, AZ + s * k); }
        const maal = [0, 1].map(i => { const q = new T.PlaneGeometry(1.9, 2.9), uv = q.attributes.uv, c = i ? C.m1 : C.m0; for (let k = 0; k < 4; k++) uv.setXY(k, ...c[[3, 2, 0, 1][k]]); const m = K.lahti(K.mesh(q, AT, AL - .06, 2.75, AZ)); m.rotation.y = -H2; m.visible = (o.maal || 0) % 2 == i; return m; });
        P.toru(KU, AL - 2, H + .4, AZ, .9, .9, .08, 12);
        P.toru(PU, 5.2, 0, Z0 + 2.4, .2, .2, 1.6, 8); P.toru(SE, 5.2, 1.6, Z0 + 2.4, .45, .95, .4, 8); P.toru(SE, 5.2, 2, Z0 + 2.4, .95, .95, .9, 8); P.toru(KU, 5.2, 2.9, Z0 + 2.4, 1, 1, .1, 8); P.toru(KU, 5.2, 4.8, Z0 + 2.4, 1.1, .1, .5, 8); K.ring(5.2, Z0 + 2.4, 1, -1, 4);
        for (const x of [-6, 1]) { P.plokk(KU, x - .02, 5.8, AZ - .02, x + .02, H, AZ + .02, null); P.toru(KU, x, 5.5, AZ, .12, .28, .3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, dx = Math.cos(a) * .7, dz = Math.sin(a) * .7; P.plokk(KU, x + Math.min(0, dx), 5.52, AZ + Math.min(0, dz), x + Math.max(.03, dx), 5.56, AZ + Math.max(.03, dz)); K.mesh(new T.SphereGeometry(.05, 6, 4).scale(1, 2, 1), K.mat(0xffe0a0, { emissive: 0xffb040 }), x + dx, 5.7, AZ + dz); } K.valgus(x, 5.3, AZ, 0xffd9a0, 8, 14); }
        K.valgus(9, 5, AZ, 0xfff0d0, 6, 11);
        for (let i = 0; i < 6; i++) { const x = -7.4 + i * 1.7; for (const z of [AZ - 3.2, AZ + 2.7]) if (!(i == 0 && z > AZ)) { P.plokk(PU, x - .22, .42, z - 1.6, x + .22, .48, z + 1.6); P.plokk(PU, x - .34, 0, z - 1.6, x - .26, 1.05, z + 1.6, TP); for (const s of [-1.6, 1.55]) P.plokk(TP, x - .3, 0, z + s, x + .25, .75, z + s + .05); tk(x - .36, z - 1.6, x + .2, z + 1.6, -1, .95); K.iste(x + .05, z + (z < AZ ? .9 : -.9), H2, { h: .48 }); } }
        const tegu = (id, x, z, label, fn, r = 1.3, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const oppetaja = K.inimene({ x: 8, z: AZ + 2.6, a: -H2 - .5, nimi: 'köster Liisu', pose: 'seisab', jutt: ['altar tuli Tartu ülikooli kirikust', 'pilte on kaks, käivad kordamööda', 'ümar ots oli vanasti suurtükitorn', 'istu julgelt, pink kannatab'], look: { top: 0x2a2a34, hair: 0xb8b0a0, age: 59, female: 1 } });
        const org = K.inimene({ x: X0 + 1.7, z: AZ - 2.3, a: H2, y: RY, nimi: 'organist Priit', pose: 'seisab', jutt: ['orel tuli Viljandist. ei küsinud tagasi', 'viled on puhtad, mina vähem', 'pühapäeval üksteist. ära maga sisse'], look: { top: 0x4a3a2a, hair: 0x3a2a1a, age: 40 } });
        tegu('maal', 8.6, AZ, 'Vaheta altarimaali', () => { const g = G(), n = o.maal = (o.maal || 0) + 1; maal.forEach((m, i) => m.visible = n % 2 == i); g.fx?.('crank'); g.say(oppetaja, n % 2 ? 'nüüd on rist. vaikselt' : 'ülestõusmine. läks ilusaks', 2.6); if (n == 2) g.add(60, 'vahetasid altarimaali edasi-tagasi'); });
        tegu('kyynal', 8.6, AZ - 2.4, 'Süüta küünal (1 €)', () => { const g = G(); if (!g.maksa(1)) return g.say(oppetaja, 'pole hullu, mõtle niisama', 2.4); const n = o.kyynal = (o.kyynal || 0) + 1; g.fx?.('pick'); P2(9.4, AZ - 2.2 - (n % 5) * .14); g.say(g.P, K.pick(['poiste terviseks', 'et Opel vastu peaks', 'vanaemale', 'et Torja habet ei ajaks']), 2.6); if (n == 1) g.add(40, 'süütasid küünla'); });
        const P2 = (x, z) => { K.mesh(new T.CylinderGeometry(.025, .025, .14, 6), K.mat(0xf0e8d0), x, 1, z); K.mesh(new T.SphereGeometry(.03, 6, 4).scale(1, 2, 1), K.mat(0xffd070, { emissive: 0xffa030 }), x, 1.13, z); };
        P.plokk(TP, 9.25, .18, AZ - 3, 9.6, .93, AZ - 2.1); tk(9.2, AZ - 3, 9.65, AZ - 2.1, -1, 1.2);
        tegu('kantsel', 4.4, Z0 + 3.9, 'Vaata kantslit', () => { const g = G(); g.say(oppetaja, K.pick(['sinna saab ainult jutuga', 'trepp on kitsas, jutt pikk', 'kuju kuju kõrval, kõik tõsised']), 2.6); if (!o.kantsel) { o.kantsel = 1; g.add(20, 'uurisid kantslit'); } });
        tegu('orel', X0 + 1.9, AZ, 'Puuduta orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1; g.fx?.('choir'); g.say(org, ['PÕÕÕM. see oli bass', 'ilus. ära rohkem', 'kassid linnas ärkasid', 'sul on peaaegu viis'][(n - 1) % 4], 2.8); if (n == 1) g.add(70, 'mängisid orelit ühe noodi'); }, 1.3, RY);
        tegu('annetus', -10.5, AZ - 3, 'Pane annetus (2 €)', () => { const g = G(); if (!g.maksa(2)) return g.say(g.P, 'taskus ainult pudelikork', 2.4); g.fx?.('cash'); g.say(oppetaja, 'aitäh. katus tänab', 2.4); g.add(o.annetus ? 10 : 50, 'toetasid kirikut'); o.annetus = 1; });
        P.plokk(TP, -10.9, 0, Z0 + .1, -10.2, 1, Z0 + .7); tk(-10.9, Z0, -10.2, Z0 + .7, -1, 1.2);
        P.lopp(); K.uks(X0, .25, H2, { to: null, label: 'Mine õue', w: 2.4 });
      } }
    }
  });
}
