// Vana Anatoomikum (1805) on the south side of Toomemägi: the pale half ring of wings round a courtyard with the domed rotunda in the middle; inside a cabinet of odd things and the round anatomy theatre with its wooden patient. Frame: the middle of the half ring, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xe9e0c6, VA = 0xf6f3ea, KA = 0x6a6e70, KU = 0x7d9086, KL = 0x34465a, PU = 0x5a3a22, KV = 0xb7b0a0, MU = 0x222428;
  const OUT = [[-9.5, -24], [-12.2, -8.5], [-19.2, -9.7], [-19.7, -6.2], [-18.7, -.5], [-16.7, 6], [-12.7, 10.8], [-7.2, 14.8], [-6.7, 11.8], [-2.2, 12.5], [-2, 11.3], [2.5, 12], [2.3, 13.5], [6.5, 14.3], [6, 17.3], [9, 17.3], [12.8, 16.5], [16, 13.5], [18.5, 12], [22, 8.8], [21.8, 7.3], [25.5, 0], [26, -1.5], [19.3, -2.7], [22, -17.7], [39.3, -14.5], [36.5, .5], [32.5, 9.3], [25.8, 16.8], [21.3, 20.3], [15.5, 23], [13.8, 22.3], [14.8, 25.8], [8, 28.8], [4, 28], [-.5, 28], [-5.2, 25.8], [-11.5, 25.5], [-14, 24], [-19, 19.3], [-17, 16.5], [-18.7, 16.8], [-23, 11.8], [-30.7, 15.3], [-36, 3], [-28.7, 0], [-29.7, -11.5], [-26.7, -27]];
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    return {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(c, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(c, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      plaat(c, x, y, z, a, w, h, d = .05) { const C = Math.cos(a), S = Math.sin(a), p = (i, j) => [x + i * C + d * S, y + j, z - i * S + d * C]; nel(c, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } }
    };
  };
  const aken = (P, x, y, z, a, w, h, d = 0) => { P.plaat(VA, x, y - .18, z, a, w + .36, h + .34, d + .03); P.plaat(KL, x, y, z, a, w, h, d + .06); P.plaat(VA, x, y, z, a, .08, h, d + .08); P.plaat(VA, x, y + h * .66, z, a, w, .08, d + .08); };
  const maja = (P, maa, lahe) => {
    const H = 8.8, pk = OUT.map(([x, z]) => new T.Vector2(x, z));
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(pk, [])) { const p = n => [OUT[n][0], H, OUT[n][1]], u = OUT[i], v = OUT[j], w = OUT[k]; (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]) < 0 ? P.kolm(KA, p(i), p(j), p(k)) : P.kolm(KA, p(i), p(k), p(j)); }
    let pind = 0; for (let i = 0; i < OUT.length; i++) { const a = OUT[i], b = OUT[(i + 1) % OUT.length]; pind += a[0] * b[1] - b[0] * a[1]; }
    for (let i = 0; i < OUT.length; i++) {
      let a = OUT[i], b = OUT[(i + 1) % OUT.length]; if (pind > 0) [a, b] = [b, a];
      const q = (p, y) => [p[0], y, p[1]];
      P.nel(SE, q(a, -5), q(b, -5), q(b, H), q(a, H));
      if (!lahe) continue;
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx), nx = Math.sin(an) * .2, nz = Math.cos(an) * .2;
      for (const [y0, y1] of [[H - .5, H + .15], [4.1, 4.35]]) { P.nel(VA, [a[0] + nx, y0, a[1] + nz], [b[0] + nx, y0, b[1] + nz], [b[0] + nx, y1, b[1] + nz], [a[0] + nx, y1, a[1] + nz]); P.nel(VA, [a[0] + nx, y1, a[1] + nz], [b[0] + nx, y1, b[1] + nz], q(b, y1), q(a, y1)); }
      const n = Math.floor(L / 3); if (L < 2.6) continue;
      for (let j = 0; j < Math.max(1, n); j++) {
        const k = (j + .5) / Math.max(1, n), x = a[0] + dx * k, z = a[1] + dz * k, g = maa(x + nx * 5, z + nz * 5), uks = Math.hypot(x - .2, z - 11.6) < 3.4;
        if (!uks && g + 1 < 2.3) aken(P, x, Math.max(1.3, g + 1), z, an, 1.15, Math.min(2.3, 3.8 - Math.max(1.3, g + 1)));
        if (!uks) aken(P, x, 5.2, z, an, 1.15, 2.2);
      }
    }
    const X = 3.2, Z = 20;
    P.toru(SE, X, H - .2, Z, 8.3, 8.3, 4, 20); P.toru(VA, X, 12.6, Z, 8.7, 8.7, .45, 20);
    for (let i = 0, r = 8.2, y = 13.05; i < 4; i++) { const r1 = [7.4, 6, 3.8, 1.3][i], h = [1.2, 1.1, .9, .5][i]; P.toru(KU, X, y, Z, r, r1, h, 20); r = r1; y += h; }
    P.toru(VA, X, 16.6, Z, 1.3, 1.3, 1.1, 10); P.toru(KU, X, 17.7, Z, 1.5, 0, 1.1, 10);
    if (lahe) for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; aken(P, X + Math.sin(a) * 8.22, 9.8, Z + Math.cos(a) * 8.22, a, 1.3, 2.1); }
  };
  let SILT;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  Koht({
    id: 'tartu_anatoomikum', nimi: 'Vana Anatoomikum', x: 116944, z: 113920, a: 0, r: 48, kaugus: 450, etak: [724865], takso: [116949, 113892, -.1],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      maja(P, maa, 1);
      const D = maa(.2, 10.4), z = 11.3;
      P.kast(KV, -2.9, D - 1.5, 9.4, 3.3, D + .02, 11.6);
      for (const x of [-2.3, -1.3, 1.7, 2.7]) { P.toru(VA, x, D, 9.9, .28, .22, 4.4, 10); P.toru(VA, x, D, 9.9, .38, .38, .2, 8); P.kast(VA, x - .35, D + 4.4, 9.55, x + .35, D + 4.6, 10.25); K.ring(x, 9.9, .32, D - 1, D + 4); }
      P.kast(SE, -2.9, D + 4.6, 9.45, 3.3, D + 5.3, 11.7);
      P.kolm(VA, [3.4, D + 5.3, 9.4], [-3, D + 5.3, 9.4], [.2, D + 6.7, 9.4]); P.nel(KA, [-3, D + 5.3, 9.4], [-3, D + 5.3, 11.7], [.2, D + 6.7, 11.7], [.2, D + 6.7, 9.4]); P.nel(KA, [3.4, D + 5.3, 11.7], [3.4, D + 5.3, 9.4], [.2, D + 6.7, 9.4], [.2, D + 6.7, 11.7]);
      P.plaat(VA, .2, D - .1, z, PI, 2, 3.4, .02); P.plaat(PU, .2, D, z, PI, 1.6, 3, .05); P.plaat(VA, .2, D, z, PI, .06, 3, .07);
      P.lopp();
      SILT ||= K.tex(512, 64, g => { g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#4a3a22'; g.font = 'bold 36px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VANA ANATOOMIKUM', 256, 34, 496); });
      const s = K.mesh(new T.PlaneGeometry(5, .62), SILT, .2, D + 4.95, 9.42); s.rotation.y = PI;
      for (let i = 0; i < OUT.length; i++) { const a = OUT[i], b = OUT[(i + 1) % OUT.length], dx = b[0] - a[0], dz = b[1] - a[1]; K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), Math.hypot(dx, dz) / 2, .2, -5, 8.8, null); }
      K.pind(-2.9, 9.4, 3.3, 11.6, D + .02);
      K.uks(.2, 11.1, PI, { to: 'kabinet', label: 'Astu anatoomikumi', w: 1.8, y: D });
      const Q = Pliiats(K); for (const x of [-7, 8]) { const y = maa(x, -2); Q.kast(0x9a7248, x - 1, y + .4, -2.28, x + 1, y + .48, -1.72); Q.kast(0x9a7248, x - 1, y + .65, -2.34, x + 1, y + 1, -2.26); for (const d of [-.9, .9]) Q.kast(0x2e3034, x + d - .05, y - .4, -2.26, x + d + .05, y + .4, -1.74); K.takista(x - 1, y - .5, -2.34, x + 1, y + .48, -1.72); K.iste(x, -2, 0, { h: .48, y }); } Q.lopp();
      const o = K.o, G = () => K.G;
      K.tegu({ id: 'kuppel', x: 4, z: 0, y: maa(4, 0), r: 2, label: 'Vaata kuplit', fn: () => G().say(G().P, K.pick(['pool sõõri maja', 'ümmargune, nagu minu pea homme', 'seal üleval vist mõeldakse']), 2.4) });
      K.inimene({ x: 5, z: 3, y: maa(5, 3), a: PI, nimi: 'tudeng Grete', pose: 'seisab', jutt: ['mine sisse, seal on purgid', 'eksamil küsiti kõiki luid', 'kaks sada kuus luud, mina tean nelja', 'ära söö enne sisse minekut liiga palju'], look: { female: 1, age: 20 } });
    },
    kauge(K) { World.ground(116944, 113920); const P = Pliiats(K); maja(P, () => -2, 0); P.lopp(); },
    sees: {
      kabinet: { h: 4.4, valgus: { taevas: 0xfff2dc, maa: 0x6a5a4a }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn }), SS = 0xd8d2bc;
        K.pind(-7, 11.4, 7, 20.4, 0);
        for (let i = 0; i < 14; i++) P.nel(i % 2 ? 0x8a6a48 : 0x7e6040, [-7 + i, 0, 20.4], [-6 + i, 0, 20.4], [-6 + i, 0, 11.4], [-7 + i, 0, 11.4]);
        for (const [a, b] of [[[7, 11.4], [-7, 11.4]], [[-7, 20.4], [7, 20.4]], [[-7, 11.4], [-7, 20.4]], [[7, 20.4], [7, 11.4]]]) P.nel(SS, [b[0], 0, b[1]], [a[0], 0, a[1]], [a[0], 4.4, a[1]], [b[0], 4.4, b[1]]), P.nel(SS, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 4.4, b[1]], [a[0], 4.4, a[1]]);
        P.nel(0xefeadc, [-7, 4.4, 11.4], [7, 4.4, 11.4], [7, 4.4, 20.4], [-7, 4.4, 20.4]);
        tk(-7.4, 11, 7.4, 11.4, 5); tk(-7.4, 20.4, 7.4, 20.8, 5); tk(-7.4, 11, -7, 20.8, 5); tk(7, 11, 7.4, 20.8, 5);
        for (const x of [-5, -2.6, 2.6, 5]) aken(P, x, 1.1, 11.4, 0, 1.2, 2.4);
        P.plaat(PU, 0, 0, 11.4, 0, 1.8, 3, .05); K.uks(0, 11.5, 0, { to: null, label: 'Mine välja', w: 1.8 });
        P.plaat(PU, 0, 0, 20.4, PI, 2, 3.1, .05); P.plaat(VA, 0, 3.2, 20.4, PI, 3, .5, .05); K.uks(0, 20.3, PI, { to: 'teater', label: 'Mine lõikussaali', w: 2 });
        for (const x of [-4.6, 4.6]) { P.kast(PU, x - 1.9, 0, 19.7, x + 1.9, .9, 20.4); for (const y of [1.6, 2.4]) P.kast(PU, x - 1.9, y - .08, 19.85, x + 1.9, y, 20.4); P.kast(PU, x - 1.95, 0, 20.3, x + 1.95, 3.2, 20.4); tk(x - 1.95, 19.6, x + 1.95, 20.4, 3);
          let i = 0; for (const y of [.9, 1.6, 2.4]) for (let j = 0; j < 6; j++, i++) { const X = x - 1.55 + j * .62; P.toru(0x8fb0a0, X, y, 20.05, .17, .17, .42, 8); P.toru(PU, X, y + .42, 20.05, .18, .18, .07, 8); P.toru([0x5a8a3a, 0xd9822f, 0xc86a7a, 0xd8c8a0, 0x7a4a8a][i % 5], X, y + .08, 19.88, .05 + (i % 3) * .02, .02, .26, 5); } }
        tegu('purgid', -4.6, 18.6, 'Vaata purke', () => { o.purk = (o.purk || 0) + 1; G().say(G().P, ['kahe sabaga porgand', 'kurk aastast 1812, ikka krõbe', 'purk kirjaga: professori lõunasöök', 'see konn naeratab', 'kartul, mis näeb välja nagu dekaan'][(o.purk - 1) % 5], 2.6); if (o.purk == 1) G().add(30, 'uurisid veidraid purke'); }, 1.8);
        { const x = -5.6, z = 15, B = 0xeee6cc; P.toru(0x333333, x, 0, z, .3, .3, .08, 8); P.kast(B, x - .03, .08, z - .03, x + .03, 1.5, z + .03); for (const s of [-1, 1]) { P.kast(B, x - .03, .1, z + s * .14 - .035, x + .03, .95, z + s * .14 + .035); P.kast(B, x - .03, .85, z + s * .28 - .03, x + .03, 1.45, z + s * .28 + .03); } for (let i = 0; i < 4; i++) P.kast(B, x - .08, 1.12 + i * .1, z - .22, x + .08, 1.17 + i * .1, z + .22); P.kast(B, x - .07, .92, z - .15, x + .07, 1.02, z + .15); P.toru(B, x, 1.55, z, .1, .14, .2, 8); P.toru(B, x, 1.75, z, .14, .05, .08, 8); K.ring(x, z, .4, 0, 2);
          tegu('luukere', x + 1.1, z, 'Suru kätt', () => { G().say(G().P, 'tere, pole ammu näinud', 2); G().hiljem(2, () => G().toast('krõks. käsi jäi sulle')); G().hiljem(4, () => G().say(G().P, 'panen tagasi, keegi ei näinud', 2.2)); if (!o.kasi) { o.kasi = 1; G().add(40, 'tervitasid luukeret'); } }, 1.4); }
        { const x = 5.2, z = 14.6; P.kast(PU, x - .5, 0, z - .8, x + .5, .85, z + .8); tk(x - .5, z - .8, x + .5, z + .8, 1.6); P.toru(0x222428, x, .85, z, .2, .15, .08, 8); P.toru(0xc9a03a, x, .93, z, .05, .05, .4, 6); P.toru(0x222428, x - .08, 1.3, z, .07, .1, .22, 8);
          tegu('mikro', x - 1.3, z, 'Vaata mikroskoopi', () => G().say(G().P, K.pick(['midagi liigutab', 'see on õllepärm, sugulane', 'ripsmed. oma ripsmed', 'väike tegelane lehvitas']), 2.6), 1.4); }
        { const x = 3, z = 16.8; P.toru(0xeee6dc, x, 0, z, .45, .4, .9, 8); P.toru(0xe0a890, x, .9, z, .42, .08, .95, 4); for (const s of [-1, 1]) P.toru(0x6a3a30, x + s * .16, .92, z - .3, .09, .06, .12, 6); K.ring(x, z, .5, 0, 2);
          tegu('nina', x, z - 1.2, 'Nuusuta suurt nina', () => G().say(G().P, K.pick(['nina nuusutab vastu', 'õppevahend, suurus XXL', 'Torja oma on suurem']), 2.4), 1.4); }
        for (const s of [-1, 1]) for (const [i, z] of [13, 16, 18.4].entries()) { const x = s * 6.98, an = -s * H2; P.plaat(PU, x, 1.3, z, an, 1.3, 1.8, .01); P.plaat(0xe8dcb8, x, 1.4, z, an, 1.14, 1.6, .02); if ((i + (s > 0 ? 1 : 0)) % 2) { P.plaat(0xb8605a, x, 1.75, z, an, .34, .65, .03); P.plaat(0xc89078, x, 2.45, z, an, .28, .32, .03); for (const d of [-.11, .11]) P.plaat(0xc89078, x, 1.45, z + d, an, .1, .3, .03); for (const d of [-.3, .3]) P.plaat(0xc89078, x, 1.9, z + d, an, .09, .5, .03); } else { P.plaat(VA, x, 2.05, z, an, .8, .44, .03); P.plaat(0x4a7a9a, x, 2.1, z, an, .34, .34, .04); P.plaat(MU, x, 2.2, z, an, .13, .13, .05); for (let j = 0; j < 4; j++) P.plaat(0x8a7a5a, x, 1.5 + j * .11, z, an, .8 - j % 2 * .2, .04, .03); } }
        P.lopp(); K.valgus(0, 3.8, 15, 0xfff0d4, 9, 16); K.valgus(0, 3, 18.8, 0xffdca8, 4, 8);
        K.inimene({ x: -2.6, z: 17.6, a: PI - .3, nimi: 'kuraator Aili', pose: 'seisab', jutt: ['purke ei raputa', 'kõik on õppevahendid, ausalt', 'luukere nimi on Juhan, tema ei pahanda', 'lõikussaal on tagaukse taga'], look: { female: 1, age: 52, glasses: 1 } });
      } },
      teater: { h: 7, valgus: { taevas: 0xffffff, maa: 0xd0c0a8, jou: 1.3 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn }), CZ = 23.8, R = 8.2;
        K.pind(-8.2, 20.4, 8.2, 32, 0); K.pind(-.9, 26.2, .9, 32, (x, z) => Math.min(1.5, Math.max(0, (z - 26.2) * .36)));
        for (let i = 0; i < 9; i++) { const z0 = 26.2 + i * .52, z1 = i < 8 ? z0 + .52 : 31.9, h = Math.min(1.5, (i + 1) * .1875); P.kast(0x8a5c36, -.9, 0, z0, .9, h, z1); if (i > 1) for (const s of [-1, 1]) { P.kast(PU, s * .94 - .04, 0, z0, s * .94 + .04, h + .5, z1); tk(s * .94 - .04, z0, s * .94 + .04, z1, h + .5); } }
        const nurk = (i, r) => { const a = -H2 + i / 12 * PI; return [Math.sin(a) * r, CZ + Math.cos(a) * r]; }, piir = [[-R, 20.4], ...Array.from({ length: 13 }, (_, i) => nurk(i, R)), [R, 20.4]];
        for (let i = 0; i < piir.length - 1; i++) { const [ax, az] = piir[i], [bx, bz] = piir[i + 1]; P.nel(0xe4dcc4, [bx, 0, bz], [ax, 0, az], [ax, 6, az], [bx, 6, bz]); P.nel(0x6a4a30, [bx * .995, 0, bz - .02], [ax * .995, 0, az - .02], [ax * .995, 1.1, az - .02], [bx * .995, 1.1, bz - .02]); P.kolm(i % 2 ? 0x8d6b46 : 0x977450, [0, 0, CZ], [ax, 0, az], [bx, 0, bz]); P.kolm(0xf0ece0, [0, 7, CZ], [bx, 6, bz], [ax, 6, az]); K.kastR((ax + bx) / 2 * 1.025, CZ + ((az + bz) / 2 - CZ) * 1.025, Math.atan2(-(bz - az), bx - ax), Math.hypot(bx - ax, bz - az) / 2, .2, 0, 6, null); }
        P.nel(0xe4dcc4, [-R, 0, 20.4], [R, 0, 20.4], [R, 6, 20.4], [-R, 6, 20.4]); P.kolm(0x8d6b46, [0, 0, CZ], [R, 0, 20.4], [-R, 0, 20.4]); P.kolm(0xf0ece0, [0, 7, CZ], [-R, 6, 20.4], [R, 6, 20.4]);
        tk(-8.6, 20, 8.6, 20.4, 6);
        P.plaat(PU, 0, 0, 20.4, 0, 2, 3.1, .05); K.uks(0, 20.5, 0, { to: 'kabinet', label: 'Mine tagasi', w: 2 });
        for (const i of [2, 4, 8, 10]) { const [x, z] = nurk(i, R - .02); aken(P, x, 3.2, z, Math.atan2(-x, CZ - z), 1.3, 2.4); }
        for (const [r, h, y] of [[3.5, .5, 0], [4.9, .95, .45], [6.4, 1.4, .9]]) for (let i = 1; i < 11; i++) {
          const a = -H2 + (i + .5) / 12 * PI; if (i == 5 || i == 6) { if (r > 4) continue; }
          const x = Math.sin(a) * r, z = CZ + Math.cos(a) * r, w = r * PI / 12 / 2 - .02; if (Math.abs(x) - w * Math.abs(Math.cos(a)) < .9 && z > 26) continue;
          K.kastR(x, z, a, w, .28, 0, y, K.mat(PU)); K.kastR(x, z, a, w, .24, y + .4, y + h, K.mat(0x8a5c36));
        }
        for (const s of [-1, 1]) K.iste(s * 2.45, CZ + 2.5, PI + s * .78, { h: .5 });
        K.iste(0, 30.4, PI, { h: .45, y: 1.5 }); P.kast(PU, -.5, 0, 30.2, .5, 1.92, 30.7);
        P.kast(0x8a8e92, -.3, 0, CZ - .2, .3, .85, CZ + .2); P.kast(0xd8d8d4, -1.1, .85, CZ - .45, 1.1, .95, CZ + .45); tk(-1.15, CZ - .5, 1.15, CZ + .5, 1.3);
        P.kast(0xc89a62, -.45, .95, CZ - .22, .3, 1.2, CZ + .22); P.toru(0xc89a62, .62, .95, CZ, .2, .12, .34, 8); for (const s of [-1, 1]) { P.kast(0xb8895c, -.98, .95, CZ + s * .11 - .07, -.45, 1.08, CZ + s * .11 + .07); P.kast(0xb8895c, -.5, .95, CZ + s * .34 - .06, .25, 1.06, CZ + s * .34 + .06); }
        P.kast(0xa85a48, -.25, 1.2, CZ - .14, .12, 1.23, CZ + .14); P.kast(0x222222, .74, 1.12, CZ - .1, .78, 1.2, CZ - .04); P.kast(0x222222, .74, 1.12, CZ + .04, .78, 1.2, CZ + .1);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * .7, 4.6, CZ + Math.cos(a) * .7, .05, .02, .3, 5); } P.toru(0xc9a03a, 0, 4.5, CZ, .8, .8, .1, 10); P.toru(0x333333, 0, 4.6, CZ, .03, .03, 2.4, 4);
        P.lopp(); K.valgus(0, 4.4, CZ, 0xfff6e4, 12, 22); K.valgus(0, 5, 29, 0xffe6bc, 12, 18);
        const prof = K.inimene({ x: -1.9, z: CZ - .2, a: H2, nimi: 'professor Puust', pose: 'seisab', jutt: ['patsient on puust, ei kurda', 'täna õpime, kus on maks', 'esimeses reas ei minestata', 'kes hilines, see loeb luud üle', 'see organ käib siia, vist'], look: { top: 0x1c1c20, hair: 0xd8d8d8, glasses: 1, age: 66 } });
        K.inimene({ x: 4.2, z: CZ - 1.6, a: -1.9, nimi: 'tudeng Oskar', pose: 'seisab', jutt: ['ma natuke vaatan lakke', 'puupatsient, ja ikka kõhe', 'kirjutan kõik üles, midagi ei saa aru'], look: { age: 21 } });
        tegu('op', 0, CZ - 1.4, 'Opereeri puumeest', () => { const g = G(); o.op = (o.op || 0) + 1; heli(K, 'klirin'); g.say(g.P, ['seest tuli villane sokk', 'leidsin professori võtmed', 'puidust maks, tagasi ei mahu', 'siin on vorst, ma ei küsi'][(o.op - 1) % 4], 2.6); if (o.op == 1) { g.add(70, 'tegid esimese lõikuse'); g.hiljem(2.8, () => g.say(prof, 'väga hea, aga see ei olnud pimesool', 2.8)); } }, 1.5);
        tegu('loeng', 2.2, CZ - 1.8, 'Pea loeng', () => { const g = G(); g.say(g.P, 'kallid kuulajad, inimene koosneb õllest', 2.6); g.hiljem(2.8, () => g.toast(K.pick(['saal plaksutab viisakalt', 'keegi tagareas norskab', 'professor kirjutab midagi üles']))); if (!o.loeng) { o.loeng = 1; g.add(40, 'pidasid loengu'); } }, 1.5);
      } }
    }, tapp: []
  });
}
