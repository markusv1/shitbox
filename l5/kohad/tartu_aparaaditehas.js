// Aparaadivabrik in Tartu: the old instrument factory turned creative quarter, pale brick blocks around a yard with painted stripes, murals, light strings, a bar, a workshop and a shop. Frame: the middle of the factory, +x Kastani tänav, +z north-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const A = { nimi: [0, 0, 512, 80], baar: [0, 80, 256, 64], koda: [256, 80, 256, 64], pood: [0, 144, 256, 64], hoov: [256, 144, 256, 64], silm: [0, 208, 160, 192], kass: [160, 208, 176, 192], sona: [336, 208, 176, 192], plakat: [0, 400, 112, 112], menu: [112, 400, 160, 112] };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  const atlas = K => K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    F('#1f2226', 0, 0, 512, 80); S('APARAADIVABRIK', 256, 42, 58, '#f4f0e6', 490);
    for (const [n, t, b, c] of [['baar', 'BAAR', '#b0372b', '#fff1d0'], ['koda', 'TÖÖKODA', '#23645f', '#f4f0e6'], ['pood', 'ASJADE POOD', '#d8a12c', '#241b12'], ['hoov', 'HOOVI →', '#f4f0e6', '#1f2226']]) { const [x, y, w, h] = A[n]; F(b, x, y, w, h); S(t, x + w / 2, y + h / 2 + 2, 40, c, w - 20); }
    F('#2b5c8a', 0, 208, 160, 192); O('#f4f0e6', 80, 290, 66); O('#e8661a', 80, 290, 36); O('#111', 80, 290, 18); O('#fff', 90, 280, 6); S('MA NÄEN', 80, 384, 26, '#ffd23a', 150);
    F('#e9b23a', 160, 208, 176, 192); O('#2a2420', 248, 320, 60); for (const s of [-1, 1]) { g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(248 + s * 58, 300); g.lineTo(248 + s * 44, 228); g.lineTo(248 + s * 12, 268); g.fill(); O('#b8e04a', 248 + s * 24, 306, 13); O('#111', 248 + s * 24, 306, 5); } S('MJÄU', 248, 384, 28, '#8a2a20');
    F('#c8452f', 336, 208, 176, 192); ['TEE', 'OMA', 'ASI'].forEach((t, i) => S(t, 424, 244 + i * 58, 52, ['#fff', '#ffd23a', '#9fe0d0'][i], 160));
    F('#efe6d2', 0, 400, 112, 112); S('REEDEL', 56, 424, 24, '#1f2226', 104); S('PEOD', 56, 458, 34, '#b0372b', 104); S('hoovis', 56, 490, 20, '#1f2226', 104);
    F('#24282c', 112, 400, 160, 112); ['õlu ......... 4', 'kohv ....... 2', 'supp ....... 5', 'nõu ..... tasuta'].forEach((t, i) => S(t, 192, 418 + i * 26, 18, '#f4f0e6', 150));
  });
  const sein = K => { const m = K.tex(256, 256, g => { let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#d8d3c8'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { const v = r() * 22 | 0; g.fillStyle = `rgb(${190 + v},${185 + v},${172 + v})`; g.fillRect(i * 32 + j % 2 * 16 + 1, j * 8 + 1, 30, 6.5); } g.fillStyle = '#9a978f'; g.fillRect(34, 54, 188, 150); g.fillStyle = '#2f4350'; g.fillRect(42, 62, 172, 134); g.fillStyle = '#56717f'; g.fillRect(42, 62, 172, 40); g.fillStyle = '#c9ccc8'; for (const x of [42, 85, 128, 171, 211]) g.fillRect(x, 62, 3, 134); g.fillRect(42, 102, 172, 3); g.fillRect(34, 200, 188, 7); }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  const BL = [[-38.2, -45.5, 4.4, -34, 17], [-38.3, -34, -23.6, 41, 17], [-38.6, 41, 16, 60.8, 17], [-1.6, 5.6, 18, 41, 17], [5.8, -34, 18, -14, 14], [5.8, -9, 18, 5.6, 14], [7.2, -44.2, 27.3, -33.9, 10.5]];
  const kest = (K, M) => {
    const kyljed = (x0, z0, x1, z1, y0, y1) => { for (const [a, b, c, d] of [[x0, z1, x1, z1], [x1, z0, x0, z0], [x1, z1, x1, z0], [x0, z0, x0, z1]]) { const l = Math.hypot(c - a, d - b), u = Math.max(1, Math.round(l / 3.1)); K.mesh(tyk([[[a, y0, b], [c, y0, d], [c, y1, d], [a, y1, b]]], [[[0, y0 / 3.4], [u, y0 / 3.4], [u, y1 / 3.4], [0, y1 / 3.4]]]), M, 0, 0, 0); } };
    for (const [x0, z0, x1, z1, h] of BL) { kyljed(x0, z0, x1, z1, 0, h); K.box(x0 - .2, h, z0 - .2, x1 + .2, h + .5, z1 + .2, K.mat(0x55585c), false); K.box(x0 - .03, -1.2, z0 - .03, x1 + .03, .45, z1 + .03, K.mat(0x6d6a64), false); }
    kyljed(5.8, -14, 18, -9, 4.2, 14); K.box(5.6, 14, -14.2, 18.2, 14.5, -8.8, K.mat(0x55585c), false); K.box(5.8, 4, -14, 18, 4.2, -9, K.mat(0x3a3d42), false);
  };
  const laud = (K, x, z, a = 0) => { const c = K.mat, k = (dx, y, dz, w, h, d, col) => K.box(x + dx - w / 2, y, z + dz - d / 2, x + dx + w / 2, y + h, z + dz + d / 2, c(col), false); k(0, .72, 0, 1.8, .07, .8, 0x9a6a3a); for (const s of [-1, 1]) { k(0, .42, s * .72, 1.8, .06, .3, 0x9a6a3a); for (const e of [-.75, .75]) k(e, 0, s * .55, .08, .44, .5, 0x3a3d42); k(s * .75, 0, 0, .08, .72, .5, 0x3a3d42); } K.takista(x - .9, 0, z - .42, x + .9, .8, z + .42); K.iste(x - .4, z + .72, PI, { h: .48 }); K.iste(x + .4, z - .72, 0, { h: .48 }); };
  const vali = (K, l) => K.pick(l), utle = (K, kes, t, s = 2.6) => K.G.say(kes, t, s), mina = (K, t) => K.G.say(K.G.P, t, 2.6), kord = (K, k, p, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(p, t); } };
  const jook = K => { const g = K.G; if (!g.maksa(4)) return g.toast('raha on otsas', 'bad'); g.take(g.who == 'habe' ? 'laua' : 'beer'); mina(K, g.who == 'habe' ? 'mulle pits, mitte vaht' : 'külm ja käsitsi tehtud'); kord(K, 'olu', 20, 'proovisid vabriku toodangut'); };

  Koht({
    id: 'tartu_aparaaditehas', nimi: 'Aparaadivabrik', x: 116889, z: 114790.6, a: 3.857, r: 75, kaugus: 450, etak: [716835], takso: [116870.6, 114818.4, 3.857], tapp: [],
    kauge(K) { for (const [x0, z0, x1, z1, h] of BL) K.box(x0, 0, z0, x1, h, z1, K.mat(0xc4bfb2), false); K.box(-36.5, 17, -43, -34, 29, -40.5, K.mat(0x9a5a44), false); },
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), M = sein(K), P = atlas(K);
      kest(K, M);
      for (const [x0, z0, x1, z1, h] of BL) K.takista(x0, -2, z0, x1, h, z1);
      B(-36.5, 17, -43, -34, 29, -40.5, 0x9a5a44); B(-36.7, 29, -43.2, -33.8, 29.5, -40.3, 0x3a3d42); B(-12, 17, 47, -6, 20, 55, 0xc4bfb2); B(8, 17, 20, 13, 19.4, 26, 0x8b9096);
      const VARV = [0xe8661a, 0x23807a, 0xe9b23a, 0xb0372b];
      [-30, -28.6, -27.2, -25.8].forEach((z, i) => B(18, .45, z, 18.05, 14, z + 1.1, VARV[i]));
      [22, 23.4, 24.8, 26.2].forEach((z, i) => B(18, .45, z, 18.05, 17, z + 1.1, VARV[3 - i]));
      pilt(K, P, 'nimi', 18.12, 11.9, 4, 26, 4, H2); pilt(K, P, 'nimi', 27.42, 8.3, -39, 9.4, 1.5, H2);
      for (const z of [-14, -9]) { B(17.9, 0, z - .3, 18.2, 4.2, z + .3, 0x23807a); B(5.6, 0, z - .3, 5.9, 4.2, z + .3, 0x23807a); }
      B(17.9, 4.2, -14.3, 18.2, 4.8, -8.7, 0x23807a); pilt(K, P, 'hoov', 18.26, 4.5, -11.5, 2.4, .6, H2);
      B(6, .005, -13.7, 31, .02, -9.3, 0x8d8a84);
      B(-23.5, .005, -33.8, 5.7, .015, 5.5, 0x8d8a84); B(-23.5, .005, 5.5, -1.7, .015, 40.8, 0x8d8a84); B(-21, .015, -28, -6, .06, -14, 0x8a6236);
      for (let x = -21; x < -6; x += .5) B(x, .06, -28, x + .03, .064, -14, 0x5a3c20);
      pilt(K, P, 'silm', -23.52, 6.4, -20, 8, 9.6, H2); pilt(K, P, 'kass', -10, 6, 40.92, 8.8, 9.6, PI); pilt(K, P, 'sona', 5.72, 6, -23, 7.5, 8.4, -H2); pilt(K, P, 'plakat', -23.52, 1.6, -8, 1.2, 1.2, H2); pilt(K, P, 'plakat', -1.68, 1.6, 34, 1.2, 1.2, -H2);
      [-4, -3, -2, -1].forEach((z, i) => B(-23.6, 0, 26 + i * 1.2, -23.55, 13, 26.9 + i * 1.2, VARV[i]));
      const uks = (x, z, s, n, col) => { B(x - .06, 0, z - 1.1, x + .06, 2.9, z + 1.1, col); B(x + s * .06 - .02, .1, z - .8, x + s * .06 + .02, 2.5, z + .8, 0x2b2e32); B(x + s * .08 - .02, .9, z - .65, x + s * .08 + .02, 2.3, z + .65, 0x9fc8d8); pilt(K, P, n, x + s * .14, 3.35, z, 3, .75, s * H2); B(Math.min(x, x + s * 1.2), 2.95, z - 1.6, Math.max(x, x + s * 1.2), 3, z + 1.6, col); };
      uks(5.75, -3, -1, 'baar', 0xb0372b); uks(-23.55, 8, 1, 'koda', 0x23645f); uks(-1.65, 24, -1, 'pood', 0xd8a12c);
      K.uks(5.6, -3, -H2, { to: 'baar', label: 'Mine baari', w: 1.8 }); K.uks(-23.4, 8, H2, { to: 'tookoda', label: 'Mine töökotta', w: 1.8 }); K.uks(-1.8, 24, -H2, { to: 'pood', label: 'Mine poodi', w: 1.8 });
      const lamp = c(0xffe7a0, { emissive: 0xffd060 });
      for (const [z, x1] of [[-26, 5.7], [-16, 5.7], [-5, 5.7], [8, -1.7], [19, -1.7], [31, -1.7]]) for (let i = 0, n = 14; i <= n; i++) { const x = -23.5 + (x1 + 23.5) * i / n, y = 5 - Math.sin(i / n * PI) * .8; B(x - .09, y - .09, z - .09, x + .09, y + .09, z + .09, lamp); if (i < n) B(x, y + .08, z - .015, x + (x1 + 23.5) / n, y + .1, z + .015, 0x222222); }
      for (const [x, z] of [[-17, -23], [-10, -23], [-17, -18], [-10, -18], [-12, 14], [-12, 21]]) laud(K, x, z);
      for (const [x, z] of [[-21.5, -31], [2.5, -31], [-21.5, 1], [-4, 37], [-21, 37], [3.5, 3]]) { B(x - .7, 0, z - .7, x + .7, .7, z + .7, 0x8a5a2e, true); for (const [dx, dz, h] of [[0, 0, 1.5], [-.35, .3, 1], [.3, -.3, 1.1]]) K.mesh(new T.ConeGeometry(.4, h, 6), c(0x3f7a3a), x + dx, .7 + h / 2, z + dz); }
      B(-14, 0, -33.6, -4, .4, -30.2, 0x3a2c22, true); K.pind(-14, -33.6, -4, -30.2, .4); for (const x of [-13.6, -4.4]) B(x - .4, .4, -33.4, x + .4, 1.7, -32.7, 0x17181a, true);
      B(-9.05, .4, -32, -8.95, 1.8, -31.9, 0x8b9096);
      B(-22.8, .55, 30, -20.4, 3, 34.4, 0xe8661a); B(-22.8, .55, 34.4, -20.6, 2.3, 35.8, 0xf4f0e6); B(-20.42, 1.5, 30.6, -20.36, 2.5, 33.4, 0x2b2e32); B(-20.4, 1.38, 30.5, -20, 1.48, 33.5, 0x8b9096); for (const z of [30.8, 35]) for (const x of [-22.6, -20.6]) K.mesh(new T.CylinderGeometry(.42, .42, .3, 10), c(0x1b1c1e), x, .42, z).rotation.z = H2; K.takista(-22.9, 0, 30, -20, 3, 35.9);
      for (const x of [20.4, 21.5]) K.mesh(new T.TorusGeometry(.34, .04, 5, 12), c(0x1b1c1e), x, .38, -7.6); B(20.4, .5, -7.63, 21.5, .56, -7.57, 0xb0372b); B(20.8, .5, -7.63, 20.86, .9, -7.57, 0xb0372b); B(20.7, .9, -7.7, 21, .96, -7.5, 0x1b1c1e);
      const dj = K.inimene({ x: -9, z: -32.4, y: .4, a: 0, pose: 'tantsib', nimi: 'DJ Mõmm', look: { age: 27, hair: 0x2a1c14, top: 0x7a2a8a, glasses: 1 }, jutt: ['bass on vabriku oma', 'soovilugusid ei võta', 'kõrvad on eraldi piletiga'] });
      const kokk = K.inimene({ x: -19.4, z: 32, a: -H2 + PI, pose: 'seisab', nimi: 'burgerikokk Raul', look: { age: 34, beard: true, top: 0x23807a }, jutt: ['buss on vanem kui mina', 'sibul tuleb ise kaasa', 'järjekord algab siit'] });
      const tulija = K.inimene({ x: -16.6, z: -23.72, a: 0, y: 0, pose: 'istub', nimi: 'Mari', look: { age: 25, woman: true, hair: 0xd8702a, top: 0x2f5a8a }, jutt: ['ma tulin üheks tunniks, eile', 'siin kõik teevad midagi', 'vaata seda kassi seinal'] });
      K.tegu({ id: 'laval', x: -9, z: -30.9, y: .4, r: 1.5, label: 'Laula mikrisse', fn() { K.G.fx('choir'); mina(K, vali(K, ['SEE ON MINU HOOV', 'ÜKS KAKS, ÜKS KAKS', 'SHITBOX, MU ARM'])); K.G.hiljem(1.6, () => utle(K, dj, vali(K, ['palun anna tagasi', 'julge, aga vale', 'keegi plaksutas, vist']))); kord(K, 'laul', 40, 'esinesid Aparaadivabrikus'); } });
      K.tegu({ id: 'burks', x: -19.4, z: 31.2, r: 1.4, label: 'Osta burger 5 €', fn() { const g = K.G; if (!g.maksa(5)) return utle(K, kokk, 'ilma rahata saad lõhna'); g.fx('gulp'); mina(K, vali(K, ['kaste on küünarnukil', 'parim asi täna', 'kahe käega ei mahu'])); } });
      K.tegu({ id: 'silm', x: -21.5, z: -20, r: 1.8, label: 'Vaata seinamaali', fn() { mina(K, vali(K, ['see silm käib järele', 'kunst, ma saan aru', 'minu maja ka selline'])); kord(K, 'kunst', 15, 'vaatasid kunsti kaks sekundit'); } });
      K.tegu({ id: 'kysi', x: -15.5, z: -23, r: 1.3, label: 'Küsi, mis siin on', fn() { utle(K, tulija, vali(K, ['baar, koda, pood, vali', 'vanasti tehti siin aparaate', 'nüüd tehakse siin plaane'])); } });
    },
    sees: {
      baar: {
        h: 3.6, tee(K) {
          const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K);
          const X0 = 6.2, X1 = 17.6, Z0 = -8.6, Z1 = 5.2;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x4a3426); for (let z = Z0; z < Z1; z += .5) B(X0, 0, z, X1, .006, z + .02, 0x2e2018); B(X0, 3.6, Z0, X1, 3.75, Z1, 0x2b2e32);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.6, z1, 0x9a5a44, true);
          for (let y = .4; y < 3.6; y += .4) { B(X1 - .012, y, Z0, X1, y + .02, Z1, 0x6a3c2c); B(X0, y, Z0, X1, y + .02, Z0 + .012, 0x6a3c2c); }
          for (const z of [-6, -2, 2.4]) { B(X0, 3.35, z, X1, 3.45, z + .18, 0x8b9096); for (const x of [9, 12, 15]) B(x - .15, 2.95, z - .06, x + .15, 3.1, z + .24, c(0xffd890, { emissive: 0xffb040 })); }
          K.valgus(11, 2.9, -4, 0xffc880, 7, 10); K.valgus(13, 2.9, 2, 0xffd8a0, 6, 10);
          K.uks(X0 + .1, -3, H2, { to: null, label: 'Mine hoovi', w: 1.8 });
          K.asi('baarilett', 15.4, -2, -H2, { w: 5 }); K.asi('pudeliriiul', 17.3, -2, -H2, { w: 4 }); K.asi('olletapp', 15.4, -3.2, -H2, { n: 4, y: 1.1 });
          for (const z of [-3.6, -2.2, -.8]) { K.asi('baaripukk', 14.4, z, 0); K.iste(14.4, z, H2, { h: .72 }); }
          const bm = K.inimene({ x: 16.4, z: -2, a: -H2, pose: 'tootab', nimi: 'baarmen Siim', look: { age: 31, beard: true, top: 0x23645f, hair: 0x6a4220 }, jutt: ['kraanid on vanast tsehhist, naljaga', 'meil on kümme sorti ja üks arvamus', 'laua peal tantsida ei tohi, all võib', 'jootraha läheb kassile'] });
          K.tegu({ id: 'olu', x: 13.7, z: -2, r: 1.4, label: 'Võta käsitööõlu 4 €', fn: () => jook(K) });
          for (const [x, z] of [[8.6, -6.6], [11.6, -6.6], [8.6, 3]]) { K.asi('laud_baar', x, z, 0); K.asi('tool', x, z - .8, 0); K.asi('tool', x, z + .8, PI); K.iste(x, z + .8, PI, { h: .46 }); }
          const kylaline = K.inimene({ x: 8.6, z: -7.4, a: 0, pose: 'istub', nimi: 'Kaarel', look: { age: 29, top: 0xe06a1c, glasses: 1 }, jutt: ['ma kirjutan siin raamatut, lehekülg üks', 'see toit on mõtlemiseks', 'istu, ma ei tööta niikuinii'] });
          K.asi('jukebox', 9.5, 4.7, PI); K.tegu({ id: 'muusika', x: 9.5, z: 4, r: 1.2, label: 'Pane lugu', fn() { K.G.fx('choir'); utle(K, bm, vali(K, ['jälle see lugu', 'hea valik, kahjuks', 'keera vaiksemaks'])); } });
          K.asi('noolelaud', 13, Z1 - .08, PI, { y: 1.2 }); K.tegu({ id: 'nooled', x: 13, z: 3, r: 1.3, label: 'Viska noolt', fn() { K.G.fx('clank'); const n = vali(K, [3, 20, 50, 0, 1]); mina(K, n == 50 ? 'KÜMNESSE, NÄGITE V' : n ? n + ' punkti, pole paha' : 'sein sai pihta'); if (n == 50) kord(K, 'nool', 50, 'tabasid keskele'); } });
          K.tegu({ id: 'jutt', x: 9.4, z: -6.6, r: 1.1, label: 'Kiika raamatusse', fn() { utle(K, kylaline, vali(K, ['seal on ainult pealkiri', 'ära loe, see pole valmis', 'peategelane on opel'])); } });
          pilt(K, P, 'menu', 12, 2.3, Z0 + .03, 2, 1.4, 0); pilt(K, P, 'plakat', X0 + .03, 1.9, 1.5, 1.1, 1.1, H2);
        }
      },
      tookoda: {
        h: 4.2, tee(K) {
          const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K);
          const X0 = -37.6, X1 = -24.2, Z0 = -1, Z1 = 17;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x7a7a74); B(X0, 4.2, Z0, X1, 4.35, Z1, 0xe4e0d6);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 4.2, z1, 0xd8d3c8, true);
          for (let z = 1; z < Z1 - 1; z += 3.2) { B(X0, 1.2, z, X0 + .04, 3.4, z + 2.2, c(0xcfe6f0, { emissive: 0x6a8a9a })); B(X0, 2.28, z, X0 + .06, 2.34, z + 2.2, 0x55585c); B(X0, 1.2, z + 1.07, X0 + .06, 3.4, z + 1.13, 0x55585c); }
          for (const z of [3, 9, 14]) B(-34, 4.1, z, -28, 4.2, z + .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(-31, 3.6, 4, 0xfff4e0, 8, 13); K.valgus(-31, 3.6, 13, 0xfff4e0, 8, 13);
          K.uks(X1 - .1, 8, -H2, { to: null, label: 'Mine hoovi', w: 1.8 });
          K.asi('tookoda_pink', -35.5, .1, 0); K.asi('tooriistakapp', -32.8, -.4, 0); K.asi('tookoda_pink', -30, .1, 0);
          B(-35.6, 0, 6.8, -32.6, .9, 9.2, 0x9a7248, true); B(-35.2, .9, 7.2, -33, .93, 8.8, 0x2b2e32); B(-34.6, .93, 7.5, -33.6, .95, 8.5, 0xf4f0e6); B(-34.4, .952, 7.7, -33.8, .958, 8.3, 0xb0372b);
          B(-36.5, 2.6, 13.5, -28.5, 2.63, 13.53, 0x222222); [0xf4f0e6, 0x23807a, 0xe9b23a, 0xf4f0e6, 0xb0372b].forEach((col, i) => { const x = -35.6 + i * 1.6; B(x - .3, 1.7, 13.48, x + .3, 2.6, 13.52, col); B(x - .55, 2.3, 13.48, x + .55, 2.6, 13.52, col); });
          B(-27.3, 0, 1.6, -26.3, .55, 2.6, 0x55585c, true); const ketas = K.mesh(new T.CylinderGeometry(.34, .34, .06, 10), c(0x8b9096), -26.8, .6, 2.1); K.lahti(ketas); const pott = K.mesh(new T.CylinderGeometry(.11, .16, .28, 7), c(0xa0603a), -26.8, .76, 2.1); K.lahti(pott);
          let poorle = 0; K.tick(dt => { if (poorle > 0) { poorle -= dt; ketas.rotation.y += dt * 8; pott.rotation.y += dt * 8; pott.scale.y = 1 + Math.sin(poorle * 3) * .3; } });
          for (const y of [1.3, 2]) { B(-26.5, y, Z0, X1, y + .05, Z0 + .35, 0x8a5a2e); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.12, .09, .2 + i % 3 * .08, 7), c([0xa0603a, 0x23807a, 0xd8cba6][i % 3]), -26.3 + i * .45, y + .15, Z0 + .18); }
          const meister = K.inimene({ x: -34, z: 10, a: PI, pose: 'tootab', nimi: 'trükkal Liina', look: { age: 38, woman: true, hair: 0x2a1c14, top: 0x2b2e32 }, jutt: ['värv kuivab, sina oota', 'ma trükin särke ja arveid', 'kolmas särk on alati parim', 'ära nõjatu lauale'] });
          const savi = K.inimene({ x: -28.2, z: 2.4, a: H2, pose: 'istub', nimi: 'pottsepp Ott', look: { age: 55, beard: true, hair: 0xc8c8c8, top: 0x6a5236 }, jutt: ['see pidi olema vaas', 'savi teab ise', 'kõik kõverad on meelega'] });
          K.tegu({ id: 'sark', x: -34, z: 6, r: 1.4, label: 'Trüki särk', fn() { K.G.fx('clank'); const n = K.o.sark = (K.o.sark || 0) + 1; mina(K, vali(K, ['SHITBOX tagurpidi, äge', 'värv läks käe peale', 'see on nüüd limiteeritud'])); if (n == 1) K.G.add(60, 'trükkisid oma särgi'); if (n == 3) utle(K, meister, 'sa maksad värvi kinni', 2.8); } });
          K.tegu({ id: 'savi', x: -27.4, z: 3.4, r: 1.3, label: 'Keeruta savi', fn() { poorle = 4; K.G.fx('splash'); mina(K, vali(K, ['see on tuhatoos, ausalt', 'vajus kokku, nagu reede', 'ma olen kunstnik'])); K.G.hiljem(2.5, () => utle(K, savi, vali(K, ['pane see tagasi karpi', 'ilus. mis see on', 'ema võtab vastu']))); kord(K, 'savi', 40, 'tegid midagi savist'); } });
          K.tegu({ id: 'haamer', x: -30, z: 1.1, r: 1.2, label: 'Löö haamriga', fn() { K.G.fx('hit'); mina(K, vali(K, ['AI, SÕRM', 'nael läks viltu', 'nüüd on aparaat valmis'])); } });
          pilt(K, P, 'sona', -28, 2.5, Z1 - .03, 2.6, 2.8, PI);
        }
      },
      pood: {
        h: 3.6, tee(K) {
          const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K);
          const X0 = -.8, X1 = 12, Z0 = 17, Z1 = 31.5;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x9a7248); for (let x = X0; x < X1; x += .6) B(x, 0, Z0, x + .02, .006, Z1, 0x6a4a28); B(X0, 3.6, Z0, X1, 3.75, Z1, 0xf0ecdf);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.6, z1, 0x8fb8a8, true);
          for (const z of [20, 25, 29.5]) B(2, 3.5, z, 9, 3.6, z + .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(4, 3, 21, 0xfff0d8, 7, 11); K.valgus(7, 3, 28, 0xfff0d8, 7, 11);
          K.uks(X0 + .1, 24, H2, { to: null, label: 'Mine hoovi', w: 1.8 });
          K.asi('letid', 9.6, 20, -H2); K.asi('kassa', 9.6, 20, -H2, { y: 1 });
          const myyja = K.inimene({ x: 10.8, z: 20, a: -H2, pose: 'seisab', nimi: 'poepidaja Kertu', look: { age: 33, woman: true, hair: 0xd8b060, top: 0xd8a12c, glasses: 1 }, jutt: ['kõik on kellegi vanaema oma', 'kaks asja saab, kolm on juba kollektsioon', 'see lamp töötab, vahel'] });
          K.asi('riidestange', 2.5, 30.6, 0); K.asi('riidestange', 5, 30.6, 0); K.asi('mannekeen', 7.2, 30.6, PI); K.asi('riiul', 11.6, 26, -H2); K.asi('riiul', 11.6, 28, -H2); K.asi('peegel', 9, Z1 - .1, PI); K.asi('vaip', 4, 24, 0);
          B(2.4, 0, 19, 4.6, .8, 20.4, 0x8a5a2e, true); for (let i = 0; i < 9; i++) B(2.55 + i * .22, .8, 19.2, 2.6 + i * .22, 1.14, 20.2, [0x1b1c1e, 0xb0372b, 0x23807a, 0xe9b23a][i % 4]);
          K.tegu({ id: 'plaadid', x: 3.5, z: 21.2, r: 1.3, label: 'Tuhni plaate', fn() { mina(K, vali(K, ['vene estraad, kuld', 'pulmabänd 1987', 'kaanel on mu onu moodi mees'])); } });
          K.tegu({ id: 'myts', x: 3.6, z: 29.4, r: 1.3, label: 'Proovi mütsi', fn() { mina(K, vali(K, ['olen nüüd kunstnik', 'lõhnab nagu pööning', 'peegel naerab'])); K.G.hiljem(1.6, () => utle(K, myyja, vali(K, ['sulle sobib, teistele mitte', 'võta kaks', 'see on teekann, mitte müts']))); kord(K, 'myts', 30, 'leidsid oma stiili'); } });
          K.tegu({ id: 'ost', x: 8.6, z: 20, r: 1.3, label: 'Osta vana asi 3 €', fn() { if (!K.G.maksa(3)) return utle(K, myyja, 'tule, kui raha on'); K.G.fx('clank'); const s = vali(K, ['rauast siili', 'katkise äratuskella', 'pooliku malekomplekti', 'klaasist kala']); K.G.toast('ostsid ' + s); utle(K, myyja, 'tagasi ei võta'); kord(K, 'ost', 25, 'toetasid vana kraami'); } });
          pilt(K, P, 'silm', 6, 2.2, Z0 + .03, 1.5, 1.8, 0); pilt(K, P, 'kass', 3.5, 2.2, Z0 + .03, 1.6, 1.8, 0);
        }
      }
    }
  });
}
