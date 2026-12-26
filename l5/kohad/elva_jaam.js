// Elva station: the long brown wooden station house of 1889 with six-pane windows, half-hipped tin roof, the platform canopy and the fountain in front. Frame: the middle of the house, +z the street, -z the tracks, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PRUUN = 0x8a5a3c, TUME = 0x5c3826, KREEM = 0xeadfbe, VALGE = 0xf4f1e8, KLAAS = 0x3a5064, PLEKK = 0x8f9aa0, PLEKK2 = 0x7d888e, ROHE = 0x55725a;
  function abid(K) {
    const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const P = (col, ...q) => { const p = []; for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, c(col)); };
    const C = (x, y, z, r0, r1, h, col, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y, z);
    const silt = (t, x, y, z, w, h, a = 0, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    return { c, B, P, C, silt };
  }
  Koht({
    id: 'elva_jaam', nimi: 'Elva jaam', x: 100269.9, z: 131713, a: -1.854, r: 45, kaugus: 450, etak: [660287], jata: false, takso: [100257.7, 131701.1, -.28], tapp: [],
    valis(K) {
      const { c, B, P, C, silt } = abid(K), G = () => K.G;
      const katus = (x0, x1, d, E, R, o = .5) => {
        const M = E + (R - E) * .62, e = d + o, ey = E - .1, w = e * (R - M) / (R - ey), h = 1.6, a = x0 - .35, b = x1 + .35;
        for (const s of [1, -1]) { const q = [[a, ey, s * e], [b, ey, s * e], [b, M, s * w], [b - h, R, 0], [a + h, R, 0], [a, M, s * w]]; P(s > 0 ? PLEKK : PLEKK2, ...(s > 0 ? q : q.reverse())); for (let x = a + 1; x < b - .5; x += 1.1) if (x > a + h && x < b - h) P(0x6e787e, ...(s > 0 ? [[x, ey + .03, e], [x + .07, ey + .03, e], [x + .07, R + .03, .02], [x, R + .03, .02]] : [[x + .07, ey + .03, -e], [x, ey + .03, -e], [x, R + .03, -.02], [x + .07, R + .03, -.02]])); }
        for (const [x, s] of [[a, -1], [b, 1]]) { const t = [[x, M, w], [x, M, -w], [x - s * h, R, 0]]; P(PLEKK2, ...(s > 0 ? t : t.reverse())); const g = x - s * .35, wm = d * (R - M) / (R - E) + .1, q = [[g, E, d], [g, E, -d], [g, M, -wm], [g, M, wm]]; P(PRUUN, ...(s > 0 ? q : q.reverse())); }
        for (const s of [1, -1]) B(a, ey - .14, s * e - .06, b, ey + .02, s * e + .06, KREEM);
      };
      const seinad = (x0, x1, d, h) => {
        B(x0, -.3, -d, x1, h, d, PRUUN, true); for (const s of [1, -1]) { const k = (a, y0, b, y1, t, col) => B(a, y0, Math.min(s * d, s * (d + t)), b, y1, Math.max(s * d, s * (d + t)), col);
          k(x0, -.2, x1, .45, .08, 0x8d8880); k(x0, .95, x1, 1.05, .05, KREEM); k(x0, h - .45, x1, h - .3, .06, KREEM); for (let x = x0 + .25; x < x1; x += .42) k(x, .45, x + .045, .95, .03, TUME); }
        for (const x of [x0, x1]) for (const z of [-d, d]) B(x - .16, 0, z - .16, x + .16, h, z + .16, KREEM);
      };
      seinad(-12, 12, 5.3, 3.9); seinad(-19.2, -12, 4.9, 3.4); seinad(12, 19.2, 4.9, 3.4);
      katus(-12, 12, 5.3, 3.9, 6.8); katus(-19.2, -12.3, 4.9, 3.4, 5.8); katus(12.3, 19.2, 4.9, 3.4, 5.8);
      const aken = (x, z, s, y = 1.1) => { const k = (a, y0, b, y1, t0, t1, col) => B(a, y0, Math.min(z + s * t0, z + s * t1), b, y1, Math.max(z + s * t0, z + s * t1), col);
        k(x - .7, y - .12, x + .7, y + 1.82, 0, .06, KREEM); k(x - .55, y, x + .55, y + 1.7, .06, .08, KLAAS); k(x - .03, y, x + .03, y + 1.7, .08, .1, VALGE); for (const h of [.56, 1.12]) k(x - .55, y + h, x + .55, y + h + .05, .08, .1, VALGE);
        k(x - .82, y + 1.84, x + .82, y + 2, 0, .12, KREEM); P(KREEM, ...(s > 0 ? [[x - .5, y + 2, z + .09], [x + .5, y + 2, z + .09], [x, y + 2.3, z + .09]] : [[x + .5, y + 2, z - .09], [x - .5, y + 2, z - .09], [x, y + 2.3, z - .09]])); k(x - .78, y - .2, x + .78, y - .1, 0, .16, VALGE); };
      for (const x of [-10, -7.4, -4.8, 4.8, 7.4, 10]) { aken(x, 5.3, 1); aken(x, -5.3, -1); }
      for (const x of [-17, -14, 14, 17]) { aken(x, 4.9, 1, 1); aken(x, -4.9, -1, 1); }
      B(-3, -.3, 5.3, 3, 4.2, 5.8, PRUUN); P(PRUUN, [-3, 4.2, 5.8], [3, 4.2, 5.8], [0, 6.5, 5.8]);
      for (const s of [-1, 1]) { const q = [[s * 3.5, 4.05, 6.3], [0, 6.75, 6.3], [0, 6.75, 2], [s * 3.5, 4.05, 2]]; P(PLEKK, ...(s > 0 ? q.reverse() : q)); const r = [[s * 3.5, 3.85, 6.31], [s * 3.5, 4.07, 6.31], [0, 6.77, 6.31], [0, 6.55, 6.31]]; P(KREEM, ...(s > 0 ? r : r.reverse())); B(s * 3 - .14, 0, 5.72, s * 3 + .14, 4.2, 5.88, KREEM); aken(s * 2, 5.8, 1); }
      C(0, 5.05, 5.84, .42, .42, .08, KREEM, 12).rotation.x = H2; C(0, 5.05, 5.9, .32, .32, .02, KLAAS, 12).rotation.x = H2;
      const uks = (z, s) => { const k = (a, y0, b, y1, t0, t1, col) => B(a, y0, Math.min(z + s * t0, z + s * t1), b, y1, Math.max(z + s * t0, z + s * t1), col);
        k(-.95, 0, .95, 2.95, 0, .07, KREEM); k(-.75, 0, .75, 2.45, .07, .09, ROHE); k(-.02, 0, .02, 2.45, .09, .1, TUME); k(-.75, 2.5, .75, 2.85, .07, .09, KLAAS); for (const x of [-.55, .15]) k(x, 1.3, x + .4, 2.2, .09, .1, KLAAS); };
      uks(5.8, 1); uks(-5.3, -1);
      silt('ELVA', 0, 3.55, 5.9, 2.4, .6, 0, { bg: '#f4f1e8', fg: '#3a2418' });
      for (const x of [-8, 7]) { B(x - .3, 4.8, -1.3, x + .3, 7.5, -.7, 0xa0503c); B(x - .4, 7.5, -1.4, x + .4, 7.65, -.6, TUME); }
      B(-32, -.3, -8.3, 24, .3, -5.3, 0x8f8c86, true); B(-32, .3, -8.3, 24, .312, -8.1, 0xe8e6e0); B(-32, .3, -7.7, 24, .312, -7.55, 0xe6c22e);
      P(PLEKK2, [12.5, 3.05, -7.9], [-12.5, 3.05, -7.9], [-12.5, 3.5, -5.3], [12.5, 3.5, -5.3]); P(TUME, [-12.5, 3.0, -7.9], [12.5, 3.0, -7.9], [12.5, 3.45, -5.3], [-12.5, 3.45, -5.3]);
      for (let x = -12.4; x < 12.3; x += .5) P(KREEM, [x, 2.75, -7.91], [x + .25, 2.55, -7.91], [x + .5, 2.75, -7.91], [x + .5, 3.05, -7.91], [x, 3.05, -7.91]);
      for (const x of [-12, -7, -2.2, 2.2, 7, 12]) { B(x - .1, .3, -7.8, x + .1, 3.05, -7.6, TUME, true); for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.08, .9, .08), c(TUME), x + s * .34, 2.6, -7.7).rotation.z = -s * PI / 4; }
      silt('ELVA', -9, 2.4, -7.62, 1.8, .45, PI, { bg: '#f4f1e8', fg: '#17181a' });
      const pink = (x, z, a, y = 0) => { const cs = Math.cos(a), sn = Math.sin(a), p = (dx, h, dz, w, hh, d, col) => { const m = K.mesh(new T.BoxGeometry(w, hh, d), c(col), x + dx * cs + dz * sn, y + h, z - dx * sn + dz * cs); m.rotation.y = a; }; p(0, .43, 0, 1.8, .07, .46, ROHE); p(0, .78, -.22, 1.8, .34, .06, ROHE); for (const e of [-.75, .75]) p(e, .2, 0, .08, .4, .4, 0x3a3d42); K.iste(x, z, a, { h: .46, y }); };
      for (const x of [-9, -4.8, 4.8, 9]) pink(x, -5.75, PI, .3);
      B(-27.07, .3, -6.07, -26.93, 2, -5.93, 0x3a3d42, true); silt('RONG PEATUB\nPÕHJA POOL, KÕNNI', -27, 2.35, -6, 2.6, .9, H2, { bg: '#161616', fg: '#f4b92a' });
      K.tegu({ id: 'silt', x: -26, z: -6, y: .3, r: 1.5, label: 'Loe silti', fn() { G().say(G().P, K.pick(['sada meetrit veel kõndida', 'rong peatub mujal, klassika', 'jalutuskäik on pileti sees']), 2.6); } });
      const FZ = 11.5; C(0, .2, FZ, 2.1, 2.1, .5, 0xa7a299, 14); C(0, .47, FZ, 1.85, 1.85, .06, 0x6fa8c4, 14); C(0, .9, FZ, .3, .18, .9, 0xa7a299); C(0, 1.4, FZ, .2, .7, .2, 0xa7a299, 10); K.ring(0, FZ, 2.1, 0, .6);
      const jug = []; for (let i = 0; i < 18; i++) { const m = K.lahti(K.mesh(new T.SphereGeometry(.06, 4, 3), c(0xd8f0ff), 0, 1.6, FZ)); jug.push(m); }
      K.tick((dt, t) => jug.forEach((m, i) => { const u = (t * .5 + (i % 3) / 3) % 1, a = (i / 6 | 0) * 2.1 + i % 6; m.position.set(Math.sin(a) * u * 1.1, 1.5 + 3.2 * u * (1 - u) - u * .9, FZ + Math.cos(a) * u * 1.1); }));
      K.tegu({ id: 'munt', x: 0, z: FZ + 2.7, r: 1.4, label: 'Viska münt purskkaevu 1 €', fn() { const g = G(), s = K.o; if (!g.maksa(1)) return g.toast('münti pole', 'bad'); g.fx('splash'); g.say(g.P, K.pick(['soovisin õlut, ootan', 'münt läks, soov jäi', 'soovisin, et rong peatuks siin']), 2.6); s.munt = (s.munt || 0) + 1; if (s.munt == 1) g.add(20, 'toetasid Elva veevärki'); } });
      for (const x of [-6, 6]) { pink(x, 9.5, 0); C(x * 1.45, 1.6, 9.2, .08, .06, 3.2, 0x2a2d30, 6); C(x * 1.45, 3.35, 9.2, .14, .26, .35, 0xfff0c0, 6); K.ring(x * 1.45, 9.2, .12, 0, 3); }
      K.inimene({ x: 4.8, z: -6.05, y: .3, a: PI, pose: 'istub', nimi: 'Helmi', look: { age: 71, woman: true, hair: 0xd8d4cc, top: 0x6a4a7a, skin: 0xecc4a4 }, jutt: ['ma ootan Tartu rongi', 'rong peatub seal kaugemal', 'mina istun siin, pink on parem', 'suvel oli siin ilus'] });
      K.uks(0, 5.82, 0, { to: 'saal', label: 'Mine jaama', w: 1.5 }); K.uks(0, -5.32, PI, { to: 'saal', label: 'Mine jaama', w: 1.5, y: .3 });
    },
    sees: {
      saal: { h: 3.5, tee(K) {
        const { c, B, C, silt } = abid(K), G = () => K.G, X = 7, Z = 5.1, H = 3.5;
        K.pind(-X, -Z, X, Z, 0); B(-X, -.2, -Z, X, 0, Z, 0x9a6a3e); for (let z = -Z + .3; z < Z; z += .3) B(-X, 0, z, X, .006, z + .015, 0x6e4828);
        for (const [x0, z0, x1, z1] of [[-X - .2, -Z, -X, Z], [X, -Z, X + .2, Z], [-X, -Z - .2, X, -Z], [-X, Z, X, Z + .2]]) B(x0, 0, z0, x1, H, z1, 0xe9dcb8, true);
        B(-X, H, -Z, X, H + .1, Z, VALGE); for (let x = -X + 1.4; x < X; x += 2.8) B(x - .08, H - .15, -Z, x + .08, H, Z, TUME);
        for (const s of [-1, 1]) { B(-X, 0, s * Z - .03, X, 1.05, s * Z + .03, PRUUN); B(s * X - .03, 0, -Z, s * X + .03, 1.05, Z, PRUUN);
          for (const x of [-4.8, -2.6, 2.6, 4.8]) { const z = s * (Z - .04); B(x - .65, 1.2, z - .02, x + .65, 2.85, z + .02, KREEM); B(x - .52, 1.3, z - .035, x + .52, 2.75, z + .035, 0xa8cce0); B(x - .025, 1.3, z - .045, x + .025, 2.75, z + .045, VALGE); for (const y of [1.78, 2.26]) B(x - .52, y, z - .045, x + .52, y + .045, z + .045, VALGE); } }
        K.uks(0, Z - .08, PI, { to: null, label: 'Mine väljakule', w: 1.5 }); K.uks(0, -Z + .08, 0, { to: null, label: 'Mine perroonile', w: 1.5 });
        for (const x of [-3.5, 3.5]) { C(x, 3.05, 0, .35, .15, .3, 0xfff0c0); K.valgus(x, 2.8, 0, 0xffe8c0, 6, 10); }
        B(-5.3, 0, -1.6, -4.5, 1.05, 1.6, TUME, true); B(-5.35, 1.05, -1.65, -4.45, 1.12, 1.65, 0xb98a50);
        const Mari = K.inimene({ x: -5.9, z: 0, a: H2, pose: 'seisab', nimi: 'Maarja', look: { age: 34, woman: true, hair: 0xa0602a, top: ROHE, skin: 0xecc4a4 }, jutt: ['tere Elvasse, männid ees', 'Verevi järv on sinnapoole', 'rattamatk algab siit', 'kohvi on, võta julgelt'] });
        K.tegu({ id: 'kysi', x: -3.9, z: 0, r: 1.3, label: 'Küsi teed', fn() { G().say(Mari, K.pick(['randa mine läbi männimetsa', 'kõik teed lõpevad järve ääres', 'eksid ära, tule tagasi', 'Tartu on seal, ära mine']), 2.8); } });
        B(-X + .03, 1.3, -2, -X + .09, 2.8, 2, 0x8fc07a); for (const [z, y, w, h] of [[-.8, 1.9, 1, .5], [.9, 1.5, .7, .4], [.2, 2.4, .5, .25]]) B(-X + .09, y, z - w / 2, -X + .1, y + h, z + w / 2, 0x5a9ac8); B(-X + .1, 2.1, -1.6, -X + .11, 2.14, 1.6, 0xc0302a);
        silt('MATKAKESKUS', -X + .12, 3.05, 0, 2.6, .4, H2, { bg: '#3a5a40', fg: '#fff' });
        B(5.6, 0, -Z + .05, 6.8, 2.9, -Z + 1, 0xf2eee2, true); for (let y = .35; y < 2.9; y += .35) B(5.58, y, -Z + .98, 6.82, y + .02, -Z + 1.02, 0xb8b2a0); B(5.95, .4, -Z + 1, 6.45, .85, -Z + 1.03, 0x22201e); B(6.05, .46, -Z + 1.03, 6.35, .64, -Z + 1.04, 0xf08a2a);
        K.tegu({ id: 'ahi', x: 6.2, z: -3.3, r: 1.1, label: 'Soojenda käsi', fn() { G().say(G().P, K.pick(['oi kui soe', 'kintsud ka soojaks', 'siit ma ei lähe enam']), 2.4); } });
        for (const [x, z, a] of [[-2.8, 4.55, PI], [2.8, 4.55, PI], [-2.8, -4.55, 0], [2.8, -4.55, 0]]) { const s = Math.cos(a); B(x - .9, .4, z - .25, x + .9, .47, z + .25, 0xb98a50); B(x - .9, .47, z - s * .3 - .04, x + .9, 1.05, z - s * .3 + .04, 0xb98a50); for (const e of [-.75, .75]) B(x + e - .04, 0, z - .22, x + e + .04, .4, z + .22, TUME); K.takista(x - .9, 0, z - .3, x + .9, .9, z + .3); K.iste(x, z, a, { h: .47 }); }
        B(2.2, 0, -.5, 3.6, .75, .5, TUME, true); C(2.6, .95, 0, .16, .2, .4, 0xb8bcc0); C(3.2, .8, .15, .06, .07, .1, VALGE); C(3.3, .8, -.15, .06, .07, .1, VALGE);
        K.tegu({ id: 'kohv', x: 2.9, z: 1.2, r: 1.2, label: 'Vala tass kohvi', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['tasuta kohv, parim kohv', 'põhjas on eilne', 'nüüd olen ärkvel']), 2.4); } });
        K.tegu({ id: 'tempel', x: 2.4, z: -1.2, r: 1.2, label: 'Löö matkapassi tempel', fn() { const g = G(), s = K.o; g.fx('clank'); g.say(g.P, s.tempel ? 'juba tembeldatud, ka käsi' : 'passi pole, lõin käele', 2.4); if (!s.tempel) { s.tempel = 1; g.add(25, 'said Elva templi'); } } });
        K.uks(X - .08, 2.6, -H2, { to: 'kabinet', label: 'Mine jaamaülema tuppa', w: 1.1 }); B(X - .05, 0, 2, X, 2.3, 3.2, ROHE);
      } },
      kabinet: { h: 3.3, tee(K) {
        const { B, C, silt } = abid(K), G = () => K.G, x0 = 7.2, x1 = 13, Z = 4.4, H = 3.3;
        K.pind(x0, -Z, x1, Z, 0); B(x0, -.2, -Z, x1, 0, Z, 0x7a5030);
        for (const [a, b, d, e] of [[x0 - .15, -Z, x0, Z], [x1, -Z, x1 + .2, Z], [x0, -Z - .2, x1, -Z], [x0, Z, x1, Z + .2]]) B(a, 0, b, d, H, e, 0x7f9a82, true);
        B(x0, H, -Z, x1, H + .1, Z, VALGE); C(10.1, 2.95, 0, .3, .12, .25, 0xfff0c0); K.valgus(10.1, 2.7, 0, 0xffe0b0, 7, 9);
        K.uks(x0 + .08, 2.6, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.1 }); B(x0, 0, 2, x0 + .05, 2.3, 3.2, ROHE);
        B(x1 - 1.3, 0, -1.2, x1 - .5, .8, 1.2, TUME, true); B(x1 - 1.25, .8, -.5, x1 - .85, .95, -.1, 0x22201e); C(x1 - 1.05, 1.02, -.3, .07, .07, .1, 0xc9a24a); B(x1 - 1.1, .8, .2, x1 - .7, .83, .8, VALGE);
        C(x1 - .9, .94, .95, .18, .18, .18, 0xc0302a, 10); C(x1 - .9, 1.05, .95, .12, .12, .05, 0x22201e, 10);
        K.tegu({ id: 'telegraaf', x: 10.9, z: -.6, r: 1.2, label: 'Toksi telegraafi', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['saatsin: SAADA ÕLUT STOP', 'vastus: EI STOP', 'keegi Valgast vihastas', 'punkt punkt kriips, kindel']), 2.6); } });
        K.tegu({ id: 'myts', x: 10.9, z: 1, r: 1.2, label: 'Proovi jaamaülema mütsi', fn() { const g = G(), s = K.o; g.say(g.P, K.pick(['nüüd olen mina ülem', 'rongid, kuulake mind', 'väike teine, pea valutab']), 2.4); if (!s.myts) { s.myts = 1; g.add(20, 'olid hetke jaamaülem'); } } });
        C(8.5, 1.3, -Z + .2, .5, .5, .1, TUME, 14).rotation.x = H2; C(8.5, 1.3 , -Z + .27, .4, .4, .04, VALGE, 14).rotation.x = H2; B(8.48, 1.3, -Z + .29, 8.52, 1.62, -Z + .31, 0x17181a); B(8.5, 1.28, -Z + .29, 8.74, 1.32, -Z + .31, 0x17181a);
        K.tegu({ id: 'kell', x: 8.5, z: -3.2, r: 1.1, label: 'Keera kella', fn() { G().say(G().P, K.pick(['nüüd hilinevad kõik', 'panin kella õlleajale', 'kell käib tagurpidi v']), 2.4); } });
        B(11, 0, -Z, 12.8, 2.2, -Z + .5, TUME, true); for (let y = .4; y < 2.1; y += .55) for (let x = 11.1; x < 12.6; x += .17) B(x, y, -Z + .45, x + .13, y + .3 + (x * 7 % 1) * .15, -Z + .52, [0x8a2430, 0x2f4a6a, 0x3a5a40, 0xb98a50][x * 6 + y * 3 & 3]);
        silt('SÕIDUPLAAN 1889\nTARTU: KUI JÕUAB\nVALGA: MITTE TÄNA', 10, 1.9, Z - .04, 2.2, 1.1, PI, { bg: '#f4ecd4', fg: '#3a2418' });
        K.iste(11, -.0, H2, { h: .47 }); B(10.75, .4, -.25, 11.25, .47, .25, 0xb98a50); B(10.7, .47, -.25, 10.8, 1.1, .25, 0xb98a50); B(10.95, 0, -.04, 11.05, .4, .04, TUME);
      } }
    }
  });
}
