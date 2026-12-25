// NART kunstiresidentsuur (Joala tn 18): punasest tellisest uusgooti villa vana vabriku direktorile, sees ateljee; hoovis sein, mida tohib maalida. Raam: x itta, z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196399, OZ = 176;
  const TE = 0x93402f, VA = 0xd9d2c4, KT = 0x474a50, KL = 0x1e2630, PU = 0x5a3424;
  const OUT = [[11.5, -17.2], [11.3, -10.5], [12.3, -10.5], [11.5, 17.3], [1.5, 17], [1.8, 14], [-2, 13.8], [-2, 12.5], [-11.2, 12.3], [-10.7, -7.2], [2.3, -6.7], [2.3, -11], [3.3, -11], [3.3, -17.5]];
  const kolm = (K, col, pts) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pts.flatMap(() => [0, 0]), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(col, { side: T.DoubleSide })); };
  const katus = (K, x0, z0, x1, z1, y, h, piki) => {
    const m = piki ? (x0 + x1) / 2 : (z0 + z1) / 2, a = piki ? [[x0, y, z0], [x0, y, z1], [m, y + h, z1], [m, y + h, z0]] : [[x0, y, z0], [x1, y, z0], [x1, y + h, m], [x0, y + h, m]], b = piki ? [[x1, y, z0], [x1, y, z1], [m, y + h, z1], [m, y + h, z0]] : [[x0, y, z1], [x1, y, z1], [x1, y + h, m], [x0, y + h, m]];
    for (const q of [a, b]) kolm(K, KT, [q[0], q[1], q[2], q[0], q[2], q[3]]);
    for (const e of piki ? [[[x0, y, z0], [x1, y, z0], [m, y + h, z0]], [[x0, y, z1], [x1, y, z1], [m, y + h, z1]]] : [[[x0, y, z0], [x0, y, z1], [x0, y + h, m]], [[x1, y, z0], [x1, y, z1], [x1, y + h, m]]]) kolm(K, TE, e);
  };
  const MOTIIVID = [
    ['päike üle jõe', (g, r) => { g.fillStyle = '#f6c23c'; g.beginPath(); g.arc(120, 70, 46, 0, 7); g.fill(); g.fillStyle = '#3a78b8'; g.fillRect(0, 150, 512, 60); }],
    ['kass, vist kass', g => { g.fillStyle = '#222'; g.beginPath(); g.arc(330, 130, 55, 0, 7); g.fill(); g.beginPath(); g.moveTo(285, 110); g.lineTo(290, 50); g.lineTo(325, 80); g.moveTo(375, 110); g.lineTo(370, 50); g.lineTo(335, 80); g.fill(); g.fillStyle = '#e8d030'; g.fillRect(305, 115, 14, 8); g.fillRect(345, 115, 14, 8); }],
    ['suur roheline kala', g => { g.fillStyle = '#3c9a5a'; g.beginPath(); g.ellipse(200, 185, 90, 34, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(285, 185); g.lineTo(340, 150); g.lineTo(340, 220); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(150, 175, 9, 0, 7); g.fill(); }],
    ['kirjas TERE NARVA', g => { g.fillStyle = '#d0407a'; g.font = '64px "Lilita One",sans-serif'; g.textAlign = 'center'; g.fillText('TERE NARVA', 256, 62); g.fillStyle = '#2a50b0'; g.fillText('ПРИВЕТ', 390, 240); }],
    ['täpid igale poole', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `hsl(${i * 47 % 360},70%,55%)`; g.beginPath(); g.arc((i * 97) % 500 + 6, (i * 61) % 240 + 8, 5 + i % 7, 0, 7); g.fill(); } }]
  ];
  const puhas = g => { g.fillStyle = '#e6e1d6'; g.fillRect(0, 0, 512, 256); g.fillStyle = 'rgba(0,0,0,.05)'; for (let y = 16; y < 256; y += 24) g.fillRect(0, y, 512, 2); };
  const G = K => K.G;
  Koht({
    id: 'narva_nart', nimi: 'NART residentuur', x: OX, z: OZ, a: 0, r: 30, kaugus: 350, etak: [630457], takso: [196392, 194, H2],
    valis(K) {
      const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), o = K.o;
      const s = Math.sign(OUT.reduce((t, [x, z], j) => { const q = OUT[(j + 1) % OUT.length]; return t + x * q[1] - q[0] * z; }, 0));
      OUT.forEach(([x0, z0], i) => {
        const [x1, z1] = OUT[(i + 1) % OUT.length], L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), nx = s * (z1 - z0) / L, nz = -s * (x1 - x0) / L;
        K.sein(x0, z0, x1, z1, { h: 7.6, t: .35, m: M(TE) });
        for (const [y, h, c, t] of [[0, .9, 0x8a8478, .46], [3.9, .22, VA, .48], [7.35, .3, VA, .6]]) K.mesh(new T.BoxGeometry(L + .1, h, t), M(c), (x0 + x1) / 2, y + h / 2, (z0 + z1) / 2).rotation.y = a;
        const n = Math.floor((L - .8) / 2.8); for (let k = 0; k < n; k++) { const q = (L / 2 + (k - (n - 1) / 2) * 2.8) / L, x = x0 + (x1 - x0) * q + nx * .2, z = z0 + (z1 - z0) * q + nz * .2; if (Math.abs(x + 6.6) < 1.6 && z > 12) continue; for (const y of [1.3, 4.6]) { K.mesh(new T.BoxGeometry(1.2, 1.9, .06), M(VA), x - nx * .01, y + .95, z - nz * .01).rotation.y = a; K.mesh(new T.BoxGeometry(.96, 1.7, .12), M(KL), x, y + .9, z).rotation.y = a; K.mesh(new T.BoxGeometry(.08, 1.7, .14), M(VA), x, y + .9, z).rotation.y = a; const c = K.mesh(new T.CylinderGeometry(0, .75, .5, 3), M(VA), x, y + 2.1, z); c.scale.z = .15; c.rotation.y = a; } }
      });
      katus(K, 1.8, -11, 12.3, 17.3, 7.6, 4, true); katus(K, -11.2, -7.2, 1.8, 12.3, 7.6, 3.4, false); katus(K, 2.6, -17.6, 11.6, -11, 7.6, 2.8, true);
      B(-10.6, 7.5, -6.8, 2, 7.62, 12, KT);
      for (const [x, z] of [[11.6, 17.3], [1.6, 17], [-11.2, 12.3], [3.3, -17.5]]) { B(x - .35, 0, z - .35, x + .35, 8.8, z + .35, TE); K.mesh(new T.ConeGeometry(.45, 1.5, 4), M(KT), x, 9.55, z); }
      for (const [x, z] of [[7, -2], [-6, 2]]) B(x - .4, 8, z - .4, x + .4, 12.4, z + .4, 0x7a3426);
      B(-7.6, 0, 12.3, -5.6, 3.1, 12.55, VA); B(-7.4, 0, 12.4, -5.8, 2.8, 12.65, PU);
      for (const x of [-8.2, -5]) B(x - .1, 0, 14.1, x + .1, 3, 14.3, PU, true); kolm(K, KT, [[-8.6, 3, 14.5], [-4.6, 3, 14.5], [-6.6, 4.3, 14.5], [-8.6, 3, 14.5], [-6.6, 4.3, 14.5], [-6.6, 4.3, 12.4], [-8.6, 3, 14.5], [-6.6, 4.3, 12.4], [-8.6, 3, 12.4], [-4.6, 3, 14.5], [-6.6, 4.3, 14.5], [-6.6, 4.3, 12.4], [-4.6, 3, 14.5], [-6.6, 4.3, 12.4], [-4.6, 3, 12.4]]);
      const silt = K.silt('NART', 2.4, .8, { bg: '#e8e2d2', fg: '#1a1a1a' }); silt.position.set(-3.4, 2.6, 12.62);
      K.uks(-6.6, 12.8, 0, { to: 'ateljee', label: 'Astu ateljeesse', w: 1.8 });
      let c; const maal = K.tex(512, 256, g => { c = g; puhas(g); for (const [, f] of MOTIIVID.slice(0, o.maale ?? 0)) f(g); });
      B(-16.2, .2, -4.3, -15.8, 3.2, 4.3, 0x8a8478, true); for (const z of [-4.2, 4.2]) B(-16.3, 0, z - .2, -15.7, 3.4, z + .2, 0x6a645a, true);
      const pind = K.mesh(new T.PlaneGeometry(8, 2.8), maal, -16.22, 1.75, 0); pind.rotation.y = -H2; K.lahti(pind);
      const t2 = K.silt('MAALI SIIA', 2.6, .5, { bg: '#2a2a2a', fg: '#f6c23c' }); t2.position.set(-16.22, 3.55, 0); t2.rotation.y = -H2;
      for (const [z, col] of [[-3.2, 0xd03a30], [-2.7, 0x3a78b8], [-2.3, 0xf6c23c], [3, 0x3c9a5a], [3.4, 0xd0407a]]) { K.mesh(new T.CylinderGeometry(.17, .17, .32, 9), M(0x8c9296), -16.8, .16, z); K.mesh(new T.CylinderGeometry(.15, .15, .04, 9), M(col), -16.8, .33, z); }
      const kirjuta = () => { puhas(c); for (const [, f] of MOTIIVID.slice(0, o.maale)) f(c); maal.map.needsUpdate = true; if (maal.emissiveMap) maal.emissiveMap.needsUpdate = true; };
      const dasha = K.inimene({ x: -18, z: 2.5, a: H2, nimi: 'kunstnik Daša', pose: 'seisab', jutt: ['pintsel on ämbris', 'sein kannatab kõike', 'ära küsi, maali', 'mina teen ainult ruute'] });
      K.tegu({ id: 'maali', x: -17.6, z: 0, r: 2.6, label: () => (o.maale || 0) >= MOTIIVID.length ? 'Võõpa sein üle' : 'Maali seina', fn() { const g = G(K); if ((o.maale || 0) >= MOTIIVID.length) { o.maale = 0; kirjuta(); g.say(dasha, 'uus sein, uus elu', 2.4); return; } const m = MOTIIVID[o.maale || 0]; o.maale = (o.maale || 0) + 1; kirjuta(); g.fx('clank'); g.say(dasha, m[0], 2.4); if (o.maale == MOTIIVID.length && !o.valmis) { o.valmis = 1; g.add(40, 'maalisid Narvas terve seina täis'); } } });
    },
    sees: {
      ateljee: { h: 4, tee(K) {
        const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), o = K.o;
        K.sein(-10.2, -5.5, -10.2, 12, { h: 4, m: M(VA) }); K.sein(1.4, -5.5, 1.4, 12, { h: 4, m: M(VA) }); K.sein(-10.2, -5.5, 1.4, -5.5, { h: 4, m: M(TE) }); K.sein(-10.2, 12, 1.4, 12, { h: 4, m: M(VA), uks: [[3.6, 1.4]] });
        B(-10.3, -.2, -5.6, 1.5, 0, 12.1, 0x9a7248); B(-10.3, 4, -5.6, 1.5, 4.1, 12.1, 0xcfc8ba); K.pind(-10.1, -5.4, 1.3, 11.9, 0);
        for (let z = -3; z < 11; z += 3.4) { B(-10.1, 1, z, -10.06, 3.3, z + 1.6, 0x9ab4c4); B(1.26, 1, z, 1.3, 3.3, z + 1.6, 0x9ab4c4); }
        K.valgus(-4, 3.5, 7, 0xfff0d8, 9, 14); K.valgus(-4, 3.5, -1, 0xfff0d8, 9, 14);
        K.uks(-6.6, 11.8, PI, { to: null, label: 'Mine välja', w: 1.4 }); B(-7.3, 0, 12, -5.9, 2.3, 12.1, PU);
        for (const [x, z, col, a] of [[-8.6, -3, 0xd03a30, .5], [-4.4, -3.6, 0x3a78b8, 0], [-.6, -2.6, 0xf6c23c, -.5]]) { const g = new T.Group(); K.g.add(g); g.position.set(x, 0, z); g.rotation.y = a; for (const s of [-.45, .45]) K.mesh(new T.BoxGeometry(.07, 2, .07), M(PU), s, .95, 0, g).rotation.z = s * .12; K.mesh(new T.BoxGeometry(1.2, 1, .06), M(0xf2eee4), 0, 1.45, .06, g); K.mesh(new T.CircleGeometry(.3, 10), M(col), -.15, 1.5, .1, g); K.mesh(new T.BoxGeometry(.5, .25, .02), M(0x2a2a2a), .2, 1.2, .1, g); K.takista(x - .6, 0, z - .2, x + .6, 2, z + .2); }
        for (let i = 0; i < 24; i++) { const x = -9 + K.rnd() * 9, z = -4 + K.rnd() * 12; B(x, 0, z, x + .1 + K.rnd() * .3, .008, z + .1 + K.rnd() * .3, [0xd03a30, 0x3a78b8, 0xf6c23c, 0x3c9a5a, 0xd0407a][i % 5]); }
        K.asi('diivan', .7, 5, -H2); K.asi('laud', -8.8, 6, 0); K.asi('raamaturiiul', -9.8, 1.5, H2);
        for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.07, .07, .16, 8), M([0xd03a30, 0x3a78b8, 0xf6c23c, 0x8c9296][i]), -9.2 + i * .25, .9, 6);
        const lev = K.inimene({ x: -5, z: .5, a: 0, nimi: 'resident Lev', pose: 'seisab', jutt: ['olen siin kuu aega', 'maalin ainult radiaatoreid', 'see maja oli direktori oma', 'teed saad ise keeta'] });
        K.tegu({ id: 'vaata', x: -4.4, z: -2.6, r: 1.5, label: 'Vaata maali', fn() { G(K).say(G(K).P, K.pick(['see on vist hobune', 'ilus sinine', 'ma oskaks ka', 'sügav värk']), 2.4); } });
        K.tegu({ id: 'vaip', x: -8.4, z: -2, r: 1.4, label: 'Näpi märga värvi', fn() { const g = G(K); g.say(g.P, 'nüüd olen kollane', 2.2); g.say(lev, 'see on nüüd kunst', 2.4); if (!o.varv) { o.varv = 1; g.add(20, 'said kunstiteoseks'); } } });
        K.tegu({ id: 'tee', x: -8.2, z: 6, r: 1.5, label: 'Joo teed', fn() { const g = G(K); g.fx('gulp'); g.say(g.P, K.pick(['tärpentini maik', 'soe ja magus', 'keegi pesi siin pintslit']), 2.4); } });
      } }
    }
  });
}
