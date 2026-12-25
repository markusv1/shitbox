// Põlva paisjärv: the town beach on the west bank with the long swimming bridge, changing cabins, volleyball, swings, a kiosk and the lanterns on the island. Frame: the foot of the bridge on the bank, +x east out to the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'polva_jarv', nimi: 'Põlva järv ja rand', x: 138406, z: 148708, a: 0, r: 70, kaugus: 400, etak: [], takso: [138345, 148720, 1.57],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maapind = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const kast = (c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz);
      const sil = (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z);
      const silt = (s, w, h, x, y, z, ry, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const tegu = (id, x, z, label, fn, y = maa(x, z), r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
      const utle = (kes, t, s = 2.6) => G().say(kes || G().P, t, s), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const LAUD = 0xb0906a, LAUD2 = 0x98784e, TU = 0x54402c, VA = 0xf0ece0, SI = 0x2f6a9a, PN = 0xc0463a, LIIV = 0xdcc890, KO = 0xe8b42a, RO = 0x4a8a5a;
      const vee = (() => { const w = W?.vesi?.(...K.linna(22, 0)); return w == null ? -.8 : w - K.g.position.y; })(), D = vee + .5;
      const kallas = z => { if (W?.vesi) for (let x = -14; x < 24; x += 1) if (W.vesi(...K.linna(x, z)) != null) return x; return 6; };
      const R = []; for (let z = -56; z <= 56; z += 4) R.push([kallas(z), z]);
      const rand = z => { const i = Math.max(0, Math.min(R.length - 2, Math.floor((z + 56) / 4))), k = Math.max(0, Math.min(1, (z - R[i][1]) / 4)); return R[i][0] + (R[i + 1][0] - R[i][0]) * k; };
      const maa = (x, z) => { const g = maapind(x, z), e = rand(z), a = e - 12; if (Math.abs(z) > 56 || x <= a || x > e + .5) return g; return Math.max(g, g + (maapind(a, z) + (vee + .04 - maapind(a, z)) * Math.min(1, (x - a) / 12) - g) * Math.min(1, (56 - Math.abs(z)) / 8)); };
      { const P = [], v = (j, k) => { const [e, z] = R[j], x = e - 12 + k * 2; if (k < 7) return [x, maa(x, z) + .03, z]; const w = W?.vesi?.(...K.linna(x - .4, z)); return [x - .4, Math.min(vee, w == null ? vee : w - K.g.position.y) - .9, z]; }; for (let i = 0; i < R.length - 1; i++) { for (let k = 0; k < 7; k++) P.push(...v(i, k), ...v(i + 1, k), ...v(i + 1, k + 1), ...v(i, k), ...v(i + 1, k + 1), ...v(i, k + 1)); const z0 = R[i][1], lo = Math.min(R[i][0], R[i + 1][0]), hi = Math.max(R[i][0], R[i + 1][0]); K.pind(lo - 12, z0, hi, z0 + 4, (x, z) => x > rand(z) ? -1e9 : maa(x, z)); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); K.mesh(g, M(LIIV)); }
      const s0 = kallas(0), A = s0 - 2, ya = maa(A, 0) + .06, E = 36;
      const laud = (x0, z0, x1, z1) => { const n = Math.round((x1 - x0) / .5), d = (x1 - x0) / n; for (let i = 0; i < n; i++) kast(i % 2 ? LAUD : LAUD2, x0 + d * (i + .5), D - .1, (z0 + z1) / 2, d - .03, .1, z1 - z0); K.pind(x0, z0, x1, z1, D); };
      for (let i = 0; i < 8; i++) kast(i % 2 ? LAUD : LAUD2, A + i * .5 + .25, ya + (D - ya) * (i + 1) / 8 - .1, 0, .47, .1, 2.2); K.pind(A, -1.1, A + 4, 1.1, x => ya + (D - ya) * Math.max(0, Math.min(1, (x - A) / 4)));
      laud(A + 4, -1.1, E - 4, 1.1); laud(E - 4, -5, E, 5);
      for (let x = Math.ceil(s0) + 2; x < E; x += 4) for (const z of [-1.05, 1.05]) sil(TU, x, D - 2.4, z, .1, .1, 2.35);
      const piire = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 2)); kast(VA, (x0 + x1) / 2, D + .9, (z0 + z1) / 2, x1 == x0 ? .08 : l, .08, x1 == x0 ? l : .08); for (let i = 0; i <= n; i++) sil(VA, x0 + (x1 - x0) * i / n, D, z0 + (z1 - z0) * i / n, .045, .045, .92, 6); K.takista(Math.min(x0, x1) - .05, D - 2, Math.min(z0, z1) - .05, Math.max(x0, x1) + .05, D + 1, Math.max(z0, z1) + .05); };
      piire(A + 4, -1.1, E - 4, -1.1); piire(A + 4, 1.1, E - 4, 1.1); piire(E - 4, -5, E - 4, -1.1); piire(E - 4, 1.1, E - 4, 5); piire(E - 4, -5, E, -5); piire(E - 4, 5, E, 5); piire(E, -5, E, 5);
      for (const z of [-9, 9]) for (let x = s0 + 2; x < E; x += 1.2) sil(Math.round(x / 1.2) % 2 ? PN : VA, x, vee - .05, z, .1, .1, .14, 6);
      { const x = E - 1.2, z = 3.6; kast(VA, x, D, z, .12, 1.1, .12); const m = pane(new T.TorusGeometry(.32, .09, 6, 14), PN, x - .12, D + 1.1, z, H2); void m; tegu('rongas', x - 1, z - .6, 'Viska päästerõngas', () => { utle(0, K.pick(['kedagi ei uppunud. igaks juhuks', 'rõngas tuli tagasi', 'Greg, püüa! Greg pole vees']), 2.4); punkt('rongas', 30, 'viskasid päästerõnga'); }, D); }
      tegu('uju', E - 1, 0, 'Kasta varvas vette', () => { utle(0, K.pick(['soe nagu eilne supp', 'varvas kadus ära', 'midagi näksas', 'see on juba kuues aste külma']), 2.4); punkt('vesi', 30, 'katsusid Põlva järve vett'); }, D);
      tegu('kala', E - 3, -3.8, 'Püüa kala', () => { const n = o.kala = (o.kala || 0) + 1; utle(0, ['ootan', 'veel ootan', 'kalossi sain. vana', 'AHVEN. näpu pikkune', 'lasen lahti. ta vaatas nii'][(n - 1) % 5], 2.4); if (n == 4) G().add(80, 'püüdsid paisjärvest ahvena'); }, D);
      { const k = K.inimene({ x: E - 2, z: -4.3, y: D, a: H2, nimi: 'kalamees Heiki', pose: 'seisab', jutt: ['tss. kalad kuulevad', 'järv on paisjärv, kala on päris', 'kolm tundi. üks särg', 'ära hüppa siia, ma õngitsen'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 68 } }); void k; kast(TU, E - .9, D + 1.2, -4.3, 2.4, .025, .025, 0, 0, .5); }
      for (const [i, z] of [[0, -16], [1, -19]]) { const x = kallas(z) - 9, y = maa(x, z); for (const [a, b, w, d] of [[-.7, 0, .08, 1.5], [0, -.75, 1.4, .08], [0, .75, 1.4, .08]]) kast(i ? SI : PN, x + a, y + .3, z + b, w, 1.8, d); for (const q of [-.7, .7]) for (const r of [-.75, .75]) kast(VA, x + q, y - .2, z + r, .08, 2.4, .08); K.takista(x - .75, y - .3, z - .8, x - .65, y + 2.1, z + .8);
        tegu('kabiin' + i, x + 1.3, z, 'Vaheta ujukad', () => { utle(0, K.pick(['käterätt libises. keegi ei näinud', 'need pole minu omad', 'triibulised. julge valik', 'jalad paistavad. kõik teavad'])); punkt('ujukad', 30, 'vahetasid rannakabiinis riided'); }, y); }
      silt('PÕLVA RAND', 4, .8, -12, maa(-12, 5) + 2.3, 5, -H2); for (const z of [3.2, 6.8]) { const y = maa(-12, z); sil(TU, -12, y - .2, z, .08, .08, 2.6); K.ring(-12, z, .12, y - .5, y + 2.4); }
      silt('JÄRVE KORD\nprügi koju, õlu kotti\nujumine omal vastutusel', 2.2, 1.1, -11.9, maa(-12, 8) + 1.3, 8, -H2, '#f0e6cc', '#3a2010'); sil(TU, -11.85, maa(-12, 8) - .2, 8, .05, .05, 1);
      tegu('silt', -13, 8, 'Loe järve korda', () => utle(0, K.pick(['õlu kotti. tegin ära', 'omal vastutusel. nagu elu', 'koerad ujuvad teises otsas']), 2.4));
      { const z = 10, x = kallas(z) - 4, h = maa(x, z); for (const a of [-.45, .45]) for (const b of [-.45, .45]) sil(VA, x + a, h - .3, z + b, .06, .06, 2, 6); kast(PN, x, h + 1.65, z, 1.2, .1, 1.2); kast(PN, x - .55, h + 1.75, z, .1, .9, 1.2); K.takista(x - .6, h - .5, z - .6, x + .6, h + 1.8, z + .6);
        const m = K.inimene({ x, z: z + 1.4, y: maa(x, z + 1.4), a: H2, nimi: 'vetelpäästja Liis', pose: 'seisab', look: { top: 0xd83a2a, hair: 0xe0c070, age: 22, female: 1 }, jutt: ['poidest kaugemale ei uju', 'ma näen kõike. ka seda', 'õlu ja vesi ei sobi. kuivale jäta'] });
        tegu('paastja', x - 1.4, z + 1.4, 'Karju appi', () => utle(m, K.pick(['sa seisad liival', 'uju enne, karju pärast', 'vilistan ainult päris hädas']))); }
      { const z = 30, x = kallas(z) - 9; for (const q of [-4, 4]) { const y = maa(x, z + q); sil(VA, x, y - .2, z + q, .07, .07, 2.7); K.ring(x, z + q, .12, y - .5, y + 2.5); } const h = maa(x, z); for (let k = 0; k < 4; k++) kast(VA, x, h + 1.6 + k * .24, z, .025, .025, 8); for (let k = -12; k <= 12; k++) kast(VA, x, h + 1.6, z + k * .32, .015, .74, .015);
        const pall = new T.Mesh(new T.SphereGeometry(.16, 10, 8), M(0xf0d040)); K.g.add(pall); K.lahti(pall); let lend = 0; const h2 = maa(x - 2, z); pall.position.set(x - 2, h2 + .16, z);
        tegu('volle', x - 2.8, z, 'Löö palli üle võrgu', () => { if (!lend) lend = .001; utle(0, K.pick(['SEE OLI SEES', 'võrku. muidugi', 'käsi punetab'])); o.volle = (o.volle || 0) + 1; if (o.volle == 3) G().add(70, 'lõid rannavollet'); });
        K.tick(dt => { if (!lend) return; lend = Math.min(1, lend + dt * .5); const k = Math.sin(lend * PI); pall.position.set(x - 2 + k * 4, h2 + .16 + Math.sin(k * PI * .5) * 3.2, z); if (lend >= 1) lend = 0; }); }
      { const x = -12, z = -30, y = maa(x, z); for (const q of [-1.6, 1.6]) for (const r of [-.6, .6]) kast(KO, x + q, y - .2, z + r * .55, .1, 2.8, .1, 0, r * -.35); kast(KO, x, y + 2.45, z, 3.4, .1, .1); K.takista(x - 1.75, y - .5, z - .7, x - 1.45, y + 2.4, z + .7); K.takista(x + 1.45, y - .5, z - .7, x + 1.75, y + 2.4, z + .7);
        const kiik = new T.Group(); kiik.position.set(x, y + 2.45, z); K.g.add(kiik); K.lahti(kiik); for (const q of [-.3, .3]) K.mesh(new T.BoxGeometry(.03, 1.9, .03), M(TU), q, -.95, 0, kiik); K.mesh(new T.BoxGeometry(.75, .06, .3), M(PN), 0, -1.9, 0, kiik); let hoog = 0;
        K.tick((dt, t) => { hoog *= Math.pow(.85, dt); kiik.rotation.x = Math.sin(t * 2.6) * hoog; });
        tegu('kiik', x, z + 1.6, 'Lükka kiike', () => { hoog = 1; utle(0, K.pick(['IIHAA', 'tühi kiik. õudne', 'tahtsin ise peale. ei mahu']), 2.2); punkt('kiik', 20, 'lükkasid rannakiike'); }); }
      { const z = -6, x = -15, y = maa(x, z); kast(RO, x - .5, y - .3, z, 1.2, 2.9, 2.6); kast(RO, x + .6, y - .3, z, .3, 1.35, 2.6); kast(VA, x + .65, y + 1.05, z, .5, .07, 2.8); kast(VA, x + .2, y + 2.55, z, 2.6, .12, 3); K.takista(x - 1.1, y - .5, z - 1.3, x + .75, y + 2.5, z + 1.3); silt('RANNAPUHVET', 2.4, .42, x + 1.52, y + 2.62, z, H2, '#f0e6cc', '#3a2010');
        for (const [i, c] of [0xf8f0d8, 0xe890a0, 0x8a5a30].entries()) pane(new T.SphereGeometry(.11, 8, 6), c, x + .65, y + 1.2, z - .7 + i * .35);
        const m = K.inimene({ x: x + .2, z, y, a: H2, nimi: 'puhvetipoiss Rait', pose: 'seisab', jutt: ['jäätis sulab, otsusta', 'kvass on külm, mina ka', 'eile käis siin part. maksmata'], look: { top: 0xf0d040, hair: 0x6a4a2a, age: 18 } });
        const ost = (k, dz, label, hind, t, p, tegi) => tegu(k, x + 1.7, z + dz, label, () => { const g = G(); if (!g.maksa?.(hind)) return utle(m, 'järvevesi on tasuta'); g.fx?.('gulp'); utle(0, t); punkt(k, p, tegi); });
        ost('kali', -.9, 'Joo kalja (1 €)', 1, 'krõbe ja külm', 30, 'jõid rannakalja'); ost('jaatis', .9, 'Osta jäätis (2 €)', 2, 'AJU KÜLMUTAS', 40, 'sõid rannajäätise'); }
      for (const z of [-10, 16, 40]) { const x = kallas(z) - 12.5, y = maa(x, z); K.asi('rongipink', x, z, H2, { y, w: 2.2 }); K.iste(x, z, H2, { h: .45, y }); }
      for (const [i, z] of [-9, 5, 18].entries()) { const x = kallas(z) - 5 - i, y = maa(x, z) + .08; kast([PN, SI, KO][i], x, y, z, 1.8, .03, .9, i * .4 - .3); kast(VA, x, y + .02, z, .25, .015, .92, i * .4 - .3); }
      { const z = 18, x = kallas(z) - 6.2, y = maa(x, z); tegu('pikuta', x + .4, z + 1.2, 'Päevita natuke', () => { utle(0, K.pick(['jõulupruun', 'selg läks punaseks', 'uinusin. keegi mattis jalad liiva'])); punkt('paike', 40, 'päevitasid Põlva rannas'); }, maa(x + .4, z + 1.2)); void y; }
      { const v = [0xff6050, 0xffd040, 0x60d080, 0x60a8ff, 0xd070ff].map(c => K.mat(c, { emissive: new T.Color(c).multiplyScalar(.6).getHex() }));
        for (let i = 0; i < 45; i++) { const x = 160 + Math.sin(i * 2.4) * (4 + i % 9 * 1.3), z = -6 + Math.cos(i * 1.7) * (6 + i % 11 * 2.4), y = Math.max(vee, maapind(x, z)); K.mesh(new T.SphereGeometry(.42, 6, 5), v[i % 5], x, y + 1 + i % 4 * .7, z); if (i % 3 == 0) kast(TU, x, y - .5, z, .12, 1.6, .12); } }
      tegu('laternad', E - .8, -1.8, 'Vaata saare laternaid', () => { utle(0, K.pick(['sada viiskümmend laternat. lugesin kaks', 'ilus. ära räägi teistele et ütlesin', 'seal saarel pole baari v']), 2.8); punkt('laternad', 40, 'vaatasid järve laternaid'); }, D);
    }, tapp: []
  });
}
