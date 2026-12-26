// Haapsalu railway station: the carved wooden terminal, the stone pavilion with the tsar's waiting room and clock tower, the very long covered platform, a standing steam engine and the railway museum. Frame: +z the tracks, +x south along them.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xd9b56a, VALGE = 0xf3ecda, PUNA = 0x8c3b2c, KATUS = 0x74382e, KATUS2 = 0x82443a, KLAAS = 0x33495a, KIVI = 0xe6dcc0, TUME = 0x25201c, MUST = 0x1d1f22, ROHI = 0x2f5a3c;
  // flat four- and three-cornered pieces, seen from where the corners run counter-clockwise; two: from both sides
  const tahk = (K, q, col, two) => { const p = [], add = l => { for (let i = 1; i < l.length - 1; i++) p.push(...l[0], ...l[i], ...l[i + 1]); }; add(q); if (two) add([...q].reverse()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
  const kelp = (K, x0, z0, x1, z1, y, h, col, col2, e = .6) => { x0 -= e; z0 -= e; x1 += e; z1 += e; const d = Math.min(x1 - x0, z1 - z0) / 2, X = x1 - x0 > z1 - z0, a = X ? [x0 + d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z0 + d], b = X ? [x1 - d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z1 - d], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (X) { tahk(K, [A, B, b, a], col); tahk(K, [C, D, a, b], col); tahk(K, [B, C, b], col2); tahk(K, [D, A, a], col2); } else { tahk(K, [B, C, a, b], col); tahk(K, [D, A, b, a], col); tahk(K, [A, B, b], col2); tahk(K, [C, D, a], col2); } tahk(K, [A, D, C, B], TUME); };
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const korda = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };

  Koht({
    id: 'haapsalu_raudteejaam', nimi: 'Haapsalu raudteejaam ja raudteemuuseum', x: -68930, z: 54668, a: -1.144, r: 140, kaugus: 600, etak: [202021], takso: [-68884, 54640, -1.144], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(210, .5, 9), K.mat(KATUS), 0, 4, 13); K.mesh(new T.BoxGeometry(100, 4, 11), K.mat(SEIN), -2, 2, 0); K.mesh(new T.BoxGeometry(4.4, 14, 4.4), K.mat(KIVI), 29, 7, -9.5); K.mesh(new T.ConeGeometry(3.6, 5, 4), K.mat(KATUS), 29, 16.5, -9.5).rotation.y = PI / 4; },
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-68930, 54668) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      // the three bodies of the house
      const maja = (x0, z0, x1, z1, h, col, rh, lauad = 1) => {
        B(x0, -1, z0, x1, h, z1, col, true); B(x0 - .06, -1, z0 - .06, x1 + .06, .55, z1 + .06, 0x77726a); B(x0 - .08, h - .28, z0 - .08, x1 + .08, h, z1 + .08, VALGE);
        if (lauad) for (const [z, s] of [[z0, -1], [z1, 1]]) { for (let x = x0 + .5; x < x1 - .2; x += .9) B(x, .55, z + s * .0, x + .06, h - .28, z + s * .035, 0xc59f55); B(x0, 1.05, z - .06, x1, 1.17, z + .06, VALGE); }
        for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .14, -.2, z - .14, x + .14, h, z + .14, VALGE);
        kelp(K, x0, z0, x1, z1, h, rh, KATUS, KATUS2);
        for (const [z, s] of [[z0 - .62, -1], [z1 + .62, 1]]) for (let x = x0 - .5; x < x1; x += .62) tahk(K, [[x, h, z], [x + .31, h - .4, z], [x + .62, h, z]], VALGE, 1);
      };
      maja(-47, -3, 3.6, 7, 4, SEIN, 2.4); maja(3.6, -8, 20, 7.2, 4.2, SEIN, 3); maja(38, -8, 49.6, 7.2, 4.2, SEIN, 2.8); maja(-52.2, -4, -43.5, 8, 5.2, SEIN, 2.6);
      const aken = (x, z, s, y = 1.3, h = 1.9, w = 1.1) => { const k = (a, b, c0, d0, e, f, col) => B(a, b, Math.min(z + s * e, z + s * f), c0, d0, Math.max(z + s * e, z + s * f), col);
        k(x - w / 2 - .14, y - .12, x + w / 2 + .14, y + h + .12, 0, .06, VALGE); k(x - w / 2, y, x + w / 2, y + h, .06, .08, KLAAS); k(x - .03, y, x + .03, y + h, .08, .1, VALGE); k(x - w / 2, y + h * .68, x + w / 2, y + h * .74, .08, .1, VALGE);
        tahk(K, s > 0 ? [[x - w / 2 - .24, y + h + .1, z + .08], [x + w / 2 + .24, y + h + .1, z + .08], [x, y + h + .55, z + .08]] : [[x + w / 2 + .24, y + h + .1, z - .08], [x - w / 2 - .24, y + h + .1, z - .08], [x, y + h + .55, z - .08]], VALGE); };
      const uks = (x, z, s) => { const k = (a, b, c0, d0, e, f, col) => B(a, b, Math.min(z + s * e, z + s * f), c0, d0, Math.max(z + s * e, z + s * f), col); k(x - .95, 0, x + .95, 2.95, 0, .09, VALGE); k(x - .75, 0, x + .75, 2.75, .09, .11, PUNA); for (const e of [-.62, .1]) k(x + e, 1.3, x + e + .52, 2.4, .11, .12, KLAAS); k(x - .03, 0, x + .03, 2.75, .11, .125, TUME); };
      for (let x = -41; x < 2; x += 3.5) { if (Math.abs(x + 20) > 2.6) { aken(x, 7, 1); aken(x, -3, -1); } } uks(-20, 7, 1); uks(-20, -3, -1);
      for (const x of [6, 9.5, 13, 16.5, 41, 44, 47]) { aken(x, 7.2, 1); aken(x, -8, -1); }
      for (const x of [-49.8, -46]) { aken(x, 8, 1, 1.4, 2.4, 1); aken(x, -4, -1, 1.4, 2.4, 1); }
      // gables with lace over the doors
      for (const [x, z, s] of [[-20, 7, 1], [-20, -3, -1], [11.5, -8, -1]]) { const Z = z + s * .75, q = [[x - 3, 4, Z], [x + 3, 4, Z], [x, 6.4, Z]]; tahk(K, q, SEIN, 1); for (const k of [-1, 1]) { tahk(K, [[x + k * 3.4, 3.85, Z + s * .15], [x, 6.6, Z + s * .15], [x, 6.6, z - s * 1.5], [x + k * 3.4, 3.85, z - s * 1.5]], KATUS, 1); tahk(K, [[x + k * 3.4, 3.55, Z + s * .2], [x, 6.3, Z + s * .2], [x, 6.6, Z + s * .2], [x + k * 3.4, 3.85, Z + s * .2]], VALGE, 1); } for (let i = -3; i <= 3; i++) B(x + i * .5 - .04, 4.1, Z + s * .03 - .02, x + i * .5 + .04, 4.1 + 2 * (1 - Math.abs(i) / 3.6), Z + s * .03 + .02, VALGE); }
      // the stone pavilion with the tsar's rooms, two floors
      B(20, -1, -9.7, 38, 8, 7.4, KIVI, true); B(19.9, -1, -9.8, 38.1, .8, 7.5, 0x8a857a); for (const y of [3.9, 7.6]) B(19.8, y, -9.9, 38.2, y + .3, 7.6, VALGE); for (const x of [20, 24, 34, 38]) for (const z of [-9.7, 7.4]) B(x - .22, 0, z - .14, x + .22, 7.6, z + .14, VALGE);
      kelp(K, 20, -9.7, 38, 7.4, 8, 4, KATUS, KATUS2);
      for (const x of [22, 25.8, 32.2, 36]) { aken(x, 7.4, 1, 1.2, 2.2, 1.2); aken(x, 7.4, 1, 4.9, 1.9, 1.2); aken(x, -9.7, -1, 1.2, 2.2, 1.2); aken(x, -9.7, -1, 4.9, 1.9, 1.2); }
      uks(29, 7.4, 1); aken(29, 7.4, 1, 4.9, 2, 1.6);
      // the clock tower on the street side
      B(26.8, -1, -11.6, 31.2, 11.6, -7.6, KIVI, true); for (const y of [3.9, 7.6, 11.5]) B(26.6, y, -11.8, 31.4, y + .3, -7.4, VALGE);
      for (let i = 0; i < 4; i++) { const a = i * H2, s = Math.sin(a), q = Math.cos(a), x = 29 + s * 2.23, z = -9.6 + q * (i % 2 ? 2.23 : 2.03); K.mesh(new T.CylinderGeometry(.85, .85, .08, 16), c(VALGE), x, 10.2, z).rotation.set(H2, -a, 0, 'YXZ'); B(x - .05 + s * .06, 10.2, z - .05 + q * .06, x + .05 + s * .06, 10.85, z + .05 + q * .06, TUME); B(x - (i % 2 ? .02 : .45) + s * .06, 10.15, z - (i % 2 ? .45 : .02) + q * .06, x + (i % 2 ? .02 : .05) + s * .06, 10.25, z + (i % 2 ? .05 : .02) + q * .06, TUME); }
      K.mesh(new T.ConeGeometry(3.3, 4.6, 4), c(KATUS), 29, 14.1, -9.6).rotation.y = PI / 4; B(28.95, 16.2, -9.65, 29.05, 18, -9.55, TUME); B(29, 17.4, -9.62, 29.8, 17.9, -9.58, PUNA);
      uks(29, -11.6, -1);
      teksti(K, 'HAAPSALU', 29, 3.4, -11.68, PI, 3.2, .6, { bg: '#f3ecda', fg: '#3a241a' });
      // the long platform roof
      const L0 = -105, L1 = 105;
      for (let x = L0; x < L1; x += 10) { const x1 = Math.min(L1, x + 10); tahk(K, [[x, 3.75, 17.4], [x1, 3.75, 17.4], [x1, 4.55, 12.6], [x, 4.55, 12.6]], KATUS); tahk(K, [[x, 4.55, 12.6], [x1, 4.55, 12.6], [x1, 3.9, 8.2], [x, 3.9, 8.2]], KATUS2); tahk(K, [[x, 3.6, 17.4], [x, 4.4, 12.6], [x1, 4.4, 12.6], [x1, 3.6, 17.4]], VALGE); tahk(K, [[x, 4.4, 12.6], [x, 3.75, 8.2], [x1, 3.75, 8.2], [x1, 4.4, 12.6]], VALGE); B(x, 3.55, 17.3, x1, 3.75, 17.45, PUNA); B(x, 3.7, 8.2, x1, 3.9, 8.35, PUNA);
        const y = maa(x + 5, 13); B(x, y - .3, 8.6, x1, y + .07, 19.6, 0x9d9688); B(x, y + .07, 19.2, x1, y + .085, 19.6, 0xe8e4d8); }
      for (let x = L0; x < L1; x += .9) tahk(K, [[x, 3.55, 17.45], [x + .45, 3.08, 17.45], [x + .9, 3.55, 17.45]], VALGE, 1);
      for (let x = L0 + .5; x <= L1; x += 5.22) { const rida = x < -54 || x > 51 ? [9.6, 15.6] : [15.6]; for (const z of rida) { B(x - .11, -1, z - .11, x + .11, 4.1, z + .11, PUNA); K.takista(x - .12, -1, z - .12, x + .12, 3.4, z + .12); B(x - .17, -.2, z - .17, x + .17, .5, z + .17, VALGE);
          for (const s of [-1, 1]) { tahk(K, [[x + s * .11, 2.55, z], [x + s * 1.05, 3.6, z], [x + s * .8, 3.6, z], [x + s * .11, 2.85, z]], VALGE, 1); } } B(x - .07, 3.55, 9, x + .07, 3.72, 16.8, PUNA); }
      for (const x of [L0, L1]) tahk(K, [[x, 3.6, 17.4], [x, 4.55, 12.6], [x, 3.75, 8.2]], VALGE, 1);
      // benches, the station bell, signs
      const pink = (x, z, a) => { const s = Math.sin(a), q = Math.cos(a), k = (d, y, w, h, t) => { const m = K.mesh(new T.BoxGeometry(w, h, t), c(ROHI), x + d * s, y, z + d * q); m.rotation.y = a; }; k(0, .43, 1.8, .07, .45); k(-.23, .78, 1.8, .34, .06); K.mesh(new T.BoxGeometry(1.6, .4, .08), c(MUST), x, .2, z).rotation.y = a; K.iste(x, z, a, { h: .46 }); };
      for (const x of [-33, -12, 8, 44, 68, -68]) pink(x, 8.95, 0);
      for (const x of [-36, 0, 36, 72, -72]) teksti(K, 'HAAPSALU', x, 3.25, 15.73, 0, 2.2, .42, { bg: '#f3ecda', fg: '#3a241a' });
      B(-15.1, 2.3, 7.05, -15, 2.75, 7.6, TUME); K.mesh(new T.CylinderGeometry(.12, .28, .36, 10), c(0xc99a3a), -15.05, 2.15, 7.55);
      // the steam engine on the near track, with its tender and one old carriage
      const Z = 23.7, E = maa(-24, Z) + .12, ring = (x, r, col, z = .95) => { for (const s of [-1, 1]) { K.mesh(new T.CylinderGeometry(r, r, .14, 14), c(col), x, E + r, Z + s * z).rotation.x = H2; K.mesh(new T.CylinderGeometry(r * .28, r * .28, .2, 8), c(MUST), x, E + r, Z + s * z).rotation.x = H2; B(x - r * .8, E + r - .04, Z + s * z - .09, x + r * .8, E + r + .04, Z + s * z + .09, MUST); B(x - .04, E + r * .2, Z + s * z - .09, x + .04, E + r * 1.8, Z + s * z + .09, MUST); } };
      for (const x of [-30.6, -28.6]) ring(x, .5, PUNA); for (const x of [-26.8, -25, -23.2]) ring(x, .8, PUNA);
      for (const s of [-1, 1]) B(-27.3, E + .72, Z + s * 1.1 - .04, -22.9, E + .86, Z + s * 1.1 + .04, 0xb8bcc0);
      B(-32, E + .95, Z - 1.1, -18.4, E + 1.25, Z + 1.1, MUST);
      K.mesh(new T.CylinderGeometry(1.05, 1.05, 8.8, 14), c(0x2b2e33), -26.4, E + 2.25, Z).rotation.z = H2; K.mesh(new T.CylinderGeometry(1.12, 1.12, .5, 14), c(MUST), -30.9, E + 2.25, Z).rotation.z = H2; K.mesh(new T.CylinderGeometry(.6, .6, .1, 14), c(0x55585e), -31.2, E + 2.25, Z).rotation.z = H2;
      for (const x of [-29, -26.5, -24]) K.mesh(new T.CylinderGeometry(1.09, 1.09, .12, 14), c(0xc99a3a), x, E + 2.25, Z).rotation.z = H2;
      K.mesh(new T.CylinderGeometry(.42, .3, 1.3, 10), c(MUST), -30, E + 3.8, Z); K.mesh(new T.CylinderGeometry(.5, .5, .8, 10), c(MUST), -27.2, E + 3.4, Z); K.mesh(new T.SphereGeometry(.45, 10, 6), c(0xc99a3a), -25, E + 3.35, Z);
      B(-31.5, E + 3.05, Z - .2, -31.2, E + 3.45, Z + .2, 0xfff0b0);
      for (let i = 0; i < 4; i++) tahk(K, [[-33.2 + i * .12, E + .25, Z - 1.1 + i * .55], [-32, E + .95, Z - 1.1 + i * .55], [-32, E + .95, Z - .9 + i * .55], [-33.2 + i * .12, E + .25, Z - .9 + i * .55]], PUNA, 1);
      // the cab: open to the platform, wooden steps up
      const KY = E + 1.25;
      for (const [x, z] of [[-22, Z - 1.25], [-18.6, Z - 1.25], [-22, Z + 1.25], [-18.6, Z + 1.25]]) B(x - .1, KY, z - .1, x + .1, KY + 2.3, z + .1, ROHI);
      B(-22.3, KY + 2.3, Z - 1.5, -18.2, KY + 2.5, Z + 1.5, MUST); B(-22.1, KY, Z + 1.15, -18.5, KY + 1.1, Z + 1.3, ROHI); B(-22.15, KY, Z - 1.2, -21.95, KY + 2.3, Z + 1.2, ROHI); for (const s of [-.6, .6]) B(-21.96, KY + 1.4, Z + s - .25, -21.93, KY + 1.9, Z + s + .25, 0xc99a3a);
      B(-21.95, KY, Z - .4, -21.6, KY + .9, Z + .4, MUST); B(-21.6, KY + .2, Z - .18, -21.57, KY + .55, Z + .18, 0xff7a20); B(-22, KY - .06, Z - 1.3, -18.5, KY + .01, Z + 1.2, 0x6a4a30);
      K.takista(-32.2, -1, Z - 1.15, -22, E + 3.6, Z + 1.15); K.takista(-22.2, -1, Z + 1.15, -18.4, KY + 1.1, Z + 1.35); K.takista(-22.2, -1, Z - 1.2, -21.95, KY + 2.3, Z + 1.2);
      K.pind(-22, Z - 1.3, -18.4, Z + 1.2, KY); K.pind(-21, 20, -19.2, Z - 1.3, (x, z) => Math.max(maa(x, z), maa(x, z) + (KY - maa(x, z)) * Math.min(1, (z - 20) / (Z - 1.3 - 20))));
      for (let i = 0; i < 6; i++) { const z = 20 + i * .4; B(-21, E - .2, z, -19.2, E + (i + 1) * 1.25 / 6, z + .4, 0x7a5a38); } for (const x of [-21.1, -19.1]) K.takista(x - .06, -.5, 20.6, x + .06, KY + .9, Z - 1.3);
      // tender and carriage
      for (const x of [-17.4, -15.9, -13.8, -12.3]) ring(x, .5, MUST); B(-18.3, E + .9, Z - 1.2, -11.4, E + 2.6, Z + 1.2, MUST, true); B(-18.1, E + 2.6, Z - 1, -11.6, E + 2.95, Z + 1, 0x111214); K.takista(-18.4, -1, Z - 1.25, -11.3, E + 2.6, Z + 1.25);
      for (const x of [-9.2, -7.7, .7, 2.2]) ring(x, .45, MUST); B(-10.4, E + .9, Z - 1.35, 3.4, E + 3.5, Z + 1.35, 0x6e2f28, true); B(-10.6, E + 3.5, Z - 1.45, 3.6, E + 3.75, Z + 1.45, 0x4a4c50); for (let x = -9.4; x < 3; x += 1.35) for (const s of [-1.37, 1.37]) B(x, E + 1.9, Z + s - .02, x + .9, E + 3.05, Z + s + .02, 0xd8c890);
      K.takista(-10.6, -1, Z - 1.4, 3.6, E + 3.5, Z + 1.4);
      teksti(K, 'MUUSEUMI VEDUR\nei sõida kuhugi', -8, .95, 18.4, PI, 2.2, .8, { bg: '#2f5a3c', fg: '#f3ecda' }); B(-8.04, -.2, 18.42, -7.96, .6, 18.48, TUME);
      // doors and people
      K.uks(-20, 7.15, 0, { to: 'muuseum', label: 'Mine muuseumisse', w: 1.6 }); K.uks(-20, -3.15, PI, { to: 'muuseum', label: 'Mine muuseumisse', w: 1.6 });
      K.uks(29, 7.55, 0, { to: 'keiser', label: 'Mine keisri ootesaali', w: 1.6 }); K.uks(29, -11.75, PI, { to: 'keiser', label: 'Mine keisri ootesaali', w: 1.6 });
      const vaht = K.inimene({ x: -16.6, z: 17.8, a: -.5, nimi: 'vedurivaht Arvo', pose: 'seisab', jutt: ['rongi täna pole. eile ka mitte', 'see vedur seisab väga hästi', 'perroon on üle 200 meetri, käi läbi', 'katus tehti, et proua märjaks ei saaks', 'trepist saab kabiini, pea ära löö'], look: { top: 0x1f2a44, hair: 0xb0b0b0, age: 66 } });
      K.inimene({ x: 9.3, z: 9.05, a: 0, nimi: 'proua Leida', pose: 'istub', jutt: ['ootan rongi. rahulikult', 'võileib on juba otsas', 'ta lubas tulla 2004'], look: { top: 0x6a3a5a, hair: 0xe0e0e0, glasses: 1, age: 79, female: 1 } });
      K.tegu({ id: 'vile', x: -20.2, z: Z - .4, y: KY, r: 1.6, label: 'Tõmba vilet', fn() { const g = G(), [n, s] = korda(K, 'vile', ['TUUUU TUUUUU', 'terve linn ehmus', 'kajakad läksid ära']); g.varu.helid?.mangi('vile', g.P.p.x, g.P.p.z, .9); g.fx('horn'); g.say(g.P, s, 2.4); if (n == 1) g.add(120, 'vilistasid muuseumi veduriga'); if (n == 3) g.say(vaht, 'aitab küll, ta ei tule lahti', 2.6); } });
      K.tegu({ id: 'susi', x: -21.2, z: Z, y: KY, r: 1.1, label: 'Viska kühvliga sütt', fn() { const g = G(), [n, s] = korda(K, 'susi', ['ahi on külm. ikka viskan', 'nagu töötaks', 'selg ütles aitäh ei']); g.fx('clank'); g.say(g.P, s, 2.4); if (n == 5) g.add(80, 'kütsid seisvat vedurit'); } });
      K.tegu({ id: 'jooks', x: 100, z: 14, r: 4, label: 'Vaata perrooni pikkust', fn() { const g = G(), [n, s] = korda(K, 'pikk', ['teist otsa ei paista', 'kes selle nii pikaks tegi', 'tagasi ma ei jõua']); g.say(g.P, s, 2.4); if (n == 1) g.add(100, 'kõndisid perrooni lõppu'); } });
      K.tegu({ id: 'kell', x: -15, z: 8.6, r: 1.3, label: 'Löö jaamakella', fn() { const g = G(), [n, s] = korda(K, 'kell', ['rong väljub! mitte kuhugi', 'Arvo vaatab kurjalt', 'proua tõusis püsti']); g.varu.helid?.mangi('kilin', g.P.p.x, g.P.p.z, .9); g.fx('ring'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'andsid rongile loa minna'); } });
    },
    sees: {
      // the tsar's waiting room: stucco ceiling, red carpet, the gilt chair and the samovar
      keiser: {
        h: 4.4, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = 23.5, X1 = 34.5, Z0 = -4.5, Z1 = 7, KULD = 0xd2a840;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x8a6a48); for (let x = X0; x < X1; x += .55) for (let z = Z0; z < Z1; z += .55) if (((x - X0) / .55 + (z - Z0) / .55 + .1 | 0) % 2) B(x, 0, z, Math.min(X1, x + .55), .004, Math.min(Z1, z + .55), 0xa8855a);
          B(X0, 4.4, Z0, X1, 4.55, Z1, 0xf6f1e4); for (const d of [.5, .8]) { for (const z of [Z0 + d, Z1 - d - .08]) B(X0 + d, 4.34, z, X1 - d, 4.4, z + .08, 0xe4d8b8); for (const x of [X0 + d, X1 - d - .08]) B(x, 4.34, Z0 + d, x + .08, 4.4, Z1 - d, 0xe4d8b8); }
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 4.4, z1, 0x9fb8a8, true);
          for (const x of [X0, X1 - .05]) { B(x, 0, Z0, x + .05, 1.05, Z1, 0xf3ecda); B(x - .01, 1.05, Z0, x + .06, 1.13, Z1, KULD); }
          B(27.4, .004, Z0 + 1.6, 30.6, .012, Z1, 0x8e2430); for (const x of [27.55, 30.35]) B(x, .012, Z0 + 1.6, x + .1, .014, Z1, KULD);
          // windows with red curtains, sea pictures on the walls
          for (const z of [-1.5, 3.5]) for (const [x, s] of [[X0 + .02, 1], [X1 - .02, -1]]) { if (s > 0) { B(x, 1.2, z - .7, x + .04, 3.3, z + .7, 0xa8c8da); B(x + .04, 1.2, z - .03, x + .06, 3.3, z + .03, 0xf3ecda); for (const e of [-.95, .7]) B(x, .1, z + e, x + .16, 3.6, z + e + .25, 0x8e2430); B(x, 3.45, z - 1, x + .2, 3.65, z + 1, KULD); }
            else { B(x - .08, 1.5, z - 1.15, x, 3.1, z + 1.15, KULD); B(x - .09, 1.62, z - 1.02, x - .08, 2.3, z + 1.02, 0x3f6a8a); B(x - .09, 2.3, z - 1.02, x - .08, 2.98, z + 1.02, 0xd8b890); B(x - .095, 2.2, z - .2, x - .09, 2.6, z + .1, 0xf3ecda); } }
          // the chair on its step
          B(27.8, 0, Z0 + .3, 30.2, .14, Z0 + 1.6, 0x6a1a26); K.pind(27.8, Z0 + .3, 30.2, Z0 + 1.6, .14);
          B(28.55, .14, Z0 + .5, 29.45, .62, Z0 + 1.15, 0x9a2a36); B(28.5, .14, Z0 + .35, 29.5, 1.85, Z0 + .55, KULD); B(28.62, .7, Z0 + .55, 29.38, 1.65, Z0 + .57, 0x9a2a36); for (const x of [28.45, 29.45]) B(x, .14, Z0 + .5, x + .1, .85, Z0 + 1.15, KULD); K.mesh(new T.SphereGeometry(.14, 8, 6), c(KULD), 29, 1.98, Z0 + .45); K.takista(28.45, .15, Z0 + .3, 29.55, 1.9, Z0 + .9);
          K.iste(29, Z0 + .9, 0, { h: .62 });
          for (const x of [27.2, 30.8]) { B(x - .04, 0, Z0 + 2.3, x + .04, .95, Z0 + 2.34, KULD); K.mesh(new T.SphereGeometry(.07, 8, 6), c(KULD), x, 1, Z0 + 2.32); }
          // side table with the samovar, soft chairs
          B(32.6, .72, 1.4, 34.2, .8, 2.8, 0x4a2a1c, true); for (const x of [32.7, 34.05]) for (const z of [1.5, 2.65]) B(x, 0, z, x + .09, .72, z + .09, 0x4a2a1c);
          K.mesh(new T.CylinderGeometry(.2, .24, .5, 12), c(KULD), 33.4, 1.1, 2.1); K.mesh(new T.CylinderGeometry(.07, .16, .14, 10), c(KULD), 33.4, 1.42, 2.1); K.mesh(new T.SphereGeometry(.09, 8, 6), c(0xf3ecda), 33.4, 1.55, 2.1); B(33.05, 1, 2.08, 33.2, 1.06, 2.12, KULD); for (const z of [1.65, 2.55]) K.mesh(new T.CylinderGeometry(.06, .05, .1, 8), c(0xf3ecda), 32.9, .86, z);
          for (const [x, z, a] of [[25, .5, H2], [25, 2.6, H2], [33.4, -1, -H2]]) K.asi('tugitool', x, z, a, { col: 0x8e2430 });
          // the chandelier
          B(28.98, 3.5, 1.18, 29.02, 4.4, 1.22, KULD); K.mesh(new T.TorusGeometry(.6, .04, 6, 16), c(KULD), 29, 3.45, 1.2).rotation.x = H2; for (let i = 0; i < 8; i++) { const a = i * PI / 4, x = 29 + Math.sin(a) * .6, z = 1.2 + Math.cos(a) * .6; B(x - .03, 3.45, z - .03, x + .03, 3.68, z + .03, 0xf3ecda); K.mesh(new T.SphereGeometry(.06, 6, 4), c(0xffe9a0, { emissive: 0xffd060 }), x, 3.73, z); }
          K.valgus(29, 3.2, 1.2, 0xffe6bc, 9, 12); K.valgus(29, 2.6, -3, 0xfff0d8, 4, 7);
          teksti(K, 'KEISRI OOTESAAL\nsaapad puhtaks', 29, 3.2, Z0 + .03, 0, 2.8, .8, { bg: '#f3ecda', fg: '#6a1a26' });
          K.uks(29, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 });
          const giid = K.inimene({ x: 31.6, z: -2.2, a: -.6, nimi: 'giid Maimu', pose: 'seisab', jutt: ['siin ootas keiser. mitte kaua', 'lae stukk on vana, ära hüppa', 'toolile võib istuda, ma ei näinud', 'samovar on veel soe, imelik küll', 'seinal on meri, aknast ka peaaegu'], look: { top: 0x3a4a3a, hair: 0x8a5a2a, age: 58, female: 1 } });
          K.tegu({ id: 'tee', x: 32.3, z: 2.1, r: 1.3, label: 'Joo samovarist teed', fn() { const g = G(), [n, s] = korda(K, 'tee', ['keisri tee. kange', 'keel läks ära', 'oleks viina pannud']); g.fx('gulp'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'jõid keisri moodi teed'); } });
          K.tegu({ id: 'kummarda', x: 29, z: -2, r: 1.2, label: 'Kummarda toolile', fn() { const g = G(), [n, s] = korda(K, 'kumm', ['tool ei vastanud', 'püksid rebenesid peaaegu', 'Maimu plaksutas']); g.say(g.P, s, 2.4); if (n == 3) g.say(giid, 'nüüd oled õukonnas', 2.4); if (n == 1) g.add(30, 'kummardasid ilusti'); } });
        }
      },
      // the railway and communications museum
      muuseum: {
        h: 3.6, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -28, X1 = -12, Z0 = -2.6, Z1 = 6.6, PUIT = 0x7a5230;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x8a6a48); for (let z = Z0 + .3; z < Z1; z += .3) B(X0, 0, z, X1, .003, z + .015, 0x6a4c30); B(X0, 3.6, Z0, X1, 3.75, Z1, 0xefe6d0);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.6, z1, 0xd9c494, true);
          for (const [x0, z0, x1, z1] of [[X0, Z0, X0 + .04, Z1], [X1 - .04, Z0, X1, Z1], [X0, Z0, X1, Z0 + .04], [X0, Z1 - .04, X1, Z1]]) B(x0, 0, z0, x1, 1, z1, PUIT);
          for (const x of [-26, -23, -17, -14]) for (const [z, s] of [[Z0, 1], [Z1, -1]]) { B(x - .65, 1.25, Math.min(z + s * .02, z + s * .07), x + .65, 2.9, Math.max(z + s * .02, z + s * .07), 0xf3ecda); B(x - .55, 1.35, Math.min(z + s * .07, z + s * .085), x + .55, 2.8, Math.max(z + s * .07, z + s * .085), 0x9fc4d8); }
          // the model railway on its table
          B(-24.6, .7, .6, -21.4, .8, 3.4, 0x4a6a3a, true); for (const x of [-24.5, -21.6]) for (const z of [.7, 3.2]) B(x, 0, z, x + .1, .7, z + .1, PUIT);
          for (const r of [.82, 1]) { const q = K.mesh(new T.TorusGeometry(r, .015, 4, 32), c(0x2a2a2e), -23, .81, 2); q.rotation.x = H2; }
          B(-23.3, .8, 1.8, -22.7, 1.1, 2.2, 0xd9b56a); K.mesh(new T.ConeGeometry(.45, .22, 4), c(KATUS), -23, 1.21, 2).rotation.y = PI / 4; for (const [x, z] of [[-24.2, .9], [-21.8, 3], [-21.8, 1]]) K.mesh(new T.ConeGeometry(.14, .45, 6), c(ROHI), x, 1.02, z);
          const rong = new T.Group(); [0x1d1f22, 0x6e2f28, 0x2f5a3c].forEach((col, i) => { const a = -i * .36, m = new T.Mesh(new T.BoxGeometry(.27, .13, .1), c(col)); m.position.set(Math.sin(a) * .91, .9, Math.cos(a) * .91); m.rotation.y = a; rong.add(m); }); rong.position.set(-23, 0, 2); K.g.add(rong); K.lahti(rong);
          let soit = 0; K.tick(dt => { if (soit > 0) { soit -= dt; rong.rotation.y += dt * 1.6; } });
          // telegraph desk, ticket press, signal lamps, caps, old telephones
          B(-18.6, .78, -2.55, -16.4, .86, -1.6, PUIT, true); for (const x of [-18.5, -16.55]) B(x, 0, -2.45, x + .08, .78, -1.7, PUIT); B(-18, .86, -2.2, -17.6, .94, -1.9, MUST); B(-17.85, .96, -2.12, -17.55, 1, -2.06, 0xc99a3a); K.mesh(new T.CylinderGeometry(.14, .14, .1, 12), c(0xc99a3a), -17, 1.05, -2.1).rotation.x = H2;
          for (let i = 0; i < 3; i++) { const x = -21.5 + i * .8; B(x, 1.5, Z0, x + .5, 2.2, Z0 + .22, PUIT); K.mesh(new T.CylinderGeometry(.1, .12, .08, 10), c(MUST), x + .25, 2, Z0 + .28).rotation.x = H2; B(x + .2, 1.6, Z0 + .22, x + .3, 1.82, Z0 + .34, MUST); }
          B(-13.6, 0, .4, -12.4, 1.1, 1.2, 0x8c3b2c, true); B(-13.3, 1.1, .6, -12.7, 1.35, 1, MUST); B(-13.05, 1.35, .7, -12.95, 1.6, .9, 0xc99a3a);
          for (let i = 0; i < 4; i++) { const z = 2.2 + i * .9; B(X1 - .5, 1.3, z - .3, X1, 1.36, z + .3, PUIT); K.mesh(new T.CylinderGeometry(.16, .16, .14, 12), c([0x1f2a44, 0x8c3b2c, 0x1d1f22, 0x2f5a3c][i]), X1 - .25, 1.45, z); B(X1 - .5, 1.37, z - .14, X1 - .34, 1.4, z + .14, MUST); }
          for (const [z, col] of [[4.4, 0xd83a2a], [5.3, 0x3aa85a]]) { B(X0 + .1, 0, z - .06, X0 + .22, 1.5, z + .06, MUST); B(X0 + .05, 1.5, z - .2, X0 + .4, 1.95, z + .2, MUST); K.mesh(new T.SphereGeometry(.11, 8, 6), c(col, { emissive: col }), X0 + .42, 1.72, z); K.takista(X0, 0, z - .2, X0 + .4, 1.9, z + .2); }
          K.asi('pink', -26, 5.8, PI);
          for (const x of [-24, -16]) { B(x - .3, 3.5, 1.7, x + .3, 3.6, 2.3, 0xfff6e0); K.valgus(x, 3.1, 2, 0xfff0d8, 6, 10); }
          teksti(K, 'RAUDTEE JA SIDE\nnäpud eemale (ära kuula)', -20, 2.75, Z0 + .09, 0, 3, .75, { bg: '#2f5a3c', fg: '#f3ecda' });
          K.uks(-20, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(-13.6, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.4 });
          const onu = K.inimene({ x: -17.3, z: -.8, a: 0, nimi: 'kassaonu Heino', pose: 'seisab', jutt: ['telegraaf töötab, vastuseid ei tule', 'mudelrong on ainus, mis sõidab', 'mütsi võib proovida, pead mitte', 'see telefon helises aastal 1987', 'pilet muuseumi on juba sinu näos'], look: { top: 0x4a3a2a, hair: 0xd0d0d0, glasses: 1, age: 71 } });
          K.tegu({ id: 'mudel', x: -23, z: 3.9, r: 1.4, label: 'Käivita mudelrong', fn() { const g = G(), [n, s] = korda(K, 'mudel', ['tšuh tšuh', 'lõpuks mingi rong sõidab', 'ta sõidab paremini kui opel']); soit = 9; g.fx('crank'); g.say(g.P, s, 2.4); if (n == 1) g.add(60, 'panid väikese rongi käima'); } });
          K.tegu({ id: 'telegraaf', x: -17.5, z: -1.1, r: 1.2, label: 'Koputa telegraafi', fn() { const g = G(), [n, s] = korda(K, 'tele', ['piip piip. saada õlut', 'vastus: ei', 'keegi Tapal sai vihaseks']); g.varu.helid?.mangi('piiks', g.P.p.x, g.P.p.z, .8); g.fx('click'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'saatsid telegrammi'); if (n == 3) g.say(onu, 'aitab, traat läheb kuumaks', 2.4); } });
          K.tegu({ id: 'muts', x: -13, z: 3.5, r: 1.3, label: 'Proovi jaamaülema mütsi', fn() { const g = G(), [n, s] = korda(K, 'muts', ['nüüd olen ülemus', 'haiseb vana mehe järele', 'kõrvad jäid välja']); g.fx('pick'); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'olid minuti jaamaülem'); } });
          K.tegu({ id: 'komposter', x: -13, z: 1.9, r: 1.1, label: 'Komposteeri pilet', fn() { const g = G(), [, s] = korda(K, 'komp', ['KLÕKS', 'pilet on nüüd augus', 'sõrm ka peaaegu']); g.fx('clank'); g.say(g.P, s, 2); } });
        }
      }
    }
  });
}
