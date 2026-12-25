// Jakobson's model farm at Kurgja: the farm house with the museum room, the watermill on the Pärnu river with its wheel, cows to milk and grain to grind. Frame: +z out of the house door.
{
  const T = THREE, PI = Math.PI, OK = 0xd4ae66, VA = 0xeee8da, KL = 0x2c3a46, PU = 0x7d3428, KV = 0x8d887c, PR = 0x84603c, TU = 0x4a3422;
  const M = [[-98.3, 76.6], [-74.7, 77.8], [-75.4, 90], [-91.4, 89.2], [-91.9, 96.7], [-99.5, 96.4]], H = [[.4, -35], [32.8, -35.2], [32.8, -28.3], [29.1, -28.2], [29, -21.4], [12, -21.4], [11.8, -18.8], [.6, -18.7]];
  const maaf = K => { const W = K.G?.W || World, y = K.g.position.y; return (x, z) => W.ground(...K.linna(x, z)) - y; };
  const aken = (K, x, y, z, nx, nz) => { const a = Math.atan2(nx, nz), b = (w, h, d, m, o) => K.kastR(x + nx * o, z + nz * o, a, w / 2, d, y - h / 2, y + h / 2, K.mat(m), false); b(1.3, 1.6, .03, VA, .17); b(1.06, 1.36, .03, KL, .2); b(.07, 1.36, .02, VA, .23); b(1.06, .07, .02, VA, .23); };
  const maja = (K, lahe) => {
    const V = LAAS_V, maa = maaf(K), hy = maa(6.2, -17.5), my = maa(-73.8, 81);
    V.seinad(K, H, -.8, hy + 4.4, OK, lahe); V.katus(K, .4, -35, 29, -21.4, hy + 4.4, hy + 8.6, PU, OK, 4); V.katus(K, 29, -35, 32.8, -28.3, hy + 4.4, hy + 6.4, PU, OK);
    V.kolm(K, [.1, 4.4, -18.4, 12.3, 4.4, -18.4, 6.2, 7.2, -18.4].map((v, i) => i % 3 == 1 ? v + hy : v), OK); V.kolm(K, [-.2, 4.35, -17.9, 6.2, 7.3, -17.9, 6.2, 7.3, -27, -.2, 4.35, -17.9, 6.2, 7.3, -27, -.2, 4.35, -27, 6.2, 7.3, -17.9, 12.6, 4.35, -17.9, 12.6, 4.35, -27, 6.2, 7.3, -17.9, 12.6, 4.35, -27, 6.2, 7.3, -27].map((v, i) => i % 3 == 1 ? v + hy : v), PU);
    V.seinad(K, M, -4, my + 3.1, KV, lahe); V.seinad(K, M, my + 3.1, my + 6.2, PR, lahe); V.katus(K, -99.5, 77, -75, 90, my + 6.2, my + 10.2, TU, PR); V.katus(K, -99.5, 90, -91.6, 96.6, my + 6.2, my + 8, TU, PR);
  };
  Koht({
    id: 'kurgja_muuseum', nimi: 'Jakobsoni talumuuseum', x: 30875, z: 84660, a: -2.155, r: 150, kaugus: 450, etak: [221190, 228176], takso: [30831, 84690, 0],
    valis(K) {
      const G = () => K.G, o = K.o, V = LAAS_V, maa = maaf(K), hy = maa(6.2, -17.5), my = maa(-73.8, 81), mat = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, mat(c), s), silt = (s, w, h, x, y, z, a) => { const m = K.silt(s, w, h, { bg: '#3a2a1c', fg: '#f4ead0' }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
      maja(K, 1);
      for (const x of [2.2, 9.8]) aken(K, x, hy + 1.9, -18.72, 0, 1); for (const x of [15, 19, 23, 27]) aken(K, x, hy + 1.9, -21.4, 0, 1); for (const x of [4, 9, 14, 19, 24, 29]) aken(K, x, hy + 1.9, -35.05, 0, -1); for (const z of [-31, -25]) aken(K, .45, hy + 1.9, z, -1, 0); aken(K, 6.2, hy + 5.2, -18.4, 0, 1);
      B(5.2, hy - .2, -18.7, 7.2, hy + 2.5, -18.6, TU); B(5.3, hy - .2, -18.62, 7.1, hy + 2.35, -18.55, PR);
      K.pind(4, -19, 8.4, -16.6, hy + .1); B(4, hy - 1, -18.7, 8.4, hy + .1, -16.6, KV);
      for (const x of [4.2, 8.2]) B(x - .1, hy, -16.9, x + .1, hy + 2.7, -16.7, VA, true); B(3.8, hy + 2.7, -18.7, 8.6, hy + 2.9, -16.4, PU);
      silt('C. R. JAKOBSONI\nTALUMUUSEUM', 3.2, .9, 6.2, hy + 3.5, -18.5, 0);
      K.uks(6.2, -18.3, 0, { to: 'tuba', label: 'Mine talumajja', w: 1.8 });
      // the mill: door, windows, the wheel on the river side
      B(-74.95, my - .3, 79.9, -74.66, my + 2.3, 81.9, TU); B(-74.7, my - .2, 80.1, -74.62, my + 2.15, 81.7, PR); K.uks(-74.35, 80.9, PI / 2, { to: 'veski', label: 'Mine veskisse', w: 1.6 });
      silt('VESIVESKI', 2.4, .55, -74.55, my + 2.75, 80.9, PI / 2);
      for (const z of [85, 88.5]) { aken(K, -74.85, my + 1.6, z, 1, .06); aken(K, -75, my + 4.6, z, 1, .06); } aken(K, -75, my + 4.6, 81, 1, .06); for (const x of [-94, -88, -82]) { aken(K, x, my + 4.6, 76.8 + (x + 98) * .05, -.05, -1); aken(K, x, my + 1.6, 76.8 + (x + 98) * .05, -.05, -1); }
      const vx = -100.6, vz = 84, W = G()?.W, v = W?.vesi?.(...K.linna(vx - 1, vz)), vy = v == null ? maa(vx, vz) + .4 : v - K.g.position.y, R = 2.6, ratas = new T.Group(); ratas.position.set(vx, vy + R - .5, vz); K.g.add(ratas); K.lahti(ratas);
      const puu = (w, h, d, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c)); ratas.add(m); return m; };
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, s = Math.sin(a), c = Math.cos(a); for (const x of [-.6, .6]) { const k = puu(.12, .18, R * .41, TU); k.position.set(x, s * R * .97, c * R * .97); k.rotation.x = -a + PI / 2; } const l = puu(1.3, .08, .55, PR); l.position.set(0, s * R, c * R); l.rotation.x = -a; if (i % 2 == 0) for (const x of [-.6, .6]) { const k = puu(.1, .1, R, PR); k.position.set(x, s * R / 2, c * R / 2); k.rotation.x = -a; } }
      puu(2.2, .3, .3, TU).position.x = .5;
      K.kastR(vx, vz, 0, .9, R + .2, -3, vy + R * 2, null, true);
      // millstones by the door
      for (const [x, z] of [[-73.6, 84], [-73.6, 85.6]]) { K.mesh(new T.CylinderGeometry(.62, .62, .22, 12).rotateZ(1.35), mat(0x9a948a), x - .7, maa(x, z) + .5, z); }
      // cows in the paddock and the milking
      const cy = maa(52, -20);
      for (let x = 46; x < 60; x += 2) for (const z of [-28, -12]) { B(x - .06, maa(x, z) - .1, z - .06, x + .06, maa(x, z) + 1, z + .06, TU); K.kastR(x + 1, z, 0, 1.05, .05, maa(x + 1, z) + .75, maa(x + 1, z) + .87, mat(PR), true); }
      for (let z = -28; z <= -12; z += 2) B(59.94, maa(60, z) - .1, z - .06, 60.06, maa(60, z) + 1, z + .06, TU); K.kastR(60, -20, 0, .05, 8, maa(60, -20) + .75, maa(60, -20) + .87, mat(PR), true);
      K.asi('maa_lehm', 50, -20, PI / 2, { y: maa(50, -20) }); K.asi('maa_lehm2', 55, -24, -1, { y: maa(55, -24) }); K.asi('maa_rull', 57, -15, .4, { y: maa(57, -15) });
      const py = maa(50, -18.7); K.asi('talu_pang', 50.7, -19, 0, { y: py });
      const perenaine = K.inimene({ x: 46.5, z: -16.5, y: maa(46.5, -16.5), a: -PI / 2, nimi: 'karjanaine Leili', pose: 'seisab', jutt: ['Punik lüpsab, Mustik mõtleb', 'käed peavad soojad olema', 'näidistalu. lehmad ka näidislehmad', 'saba eest hoia, see lööb'], look: { top: 0x7a3a4a, hair: 0xb8b0a0, age: 58, female: 1 } });
      K.tegu({ id: 'lypsa', x: 49.6, z: -18.6, y: py, r: 1.8, label: 'Lüpsa lehma', on: () => !G().P.sc, fn: () => {
        const g = G(); if (!V.hoia(K, 50, py, -18.9, PI, 5, (m, t) => { g.sit(m, t, 1); m.armL.rotation.set(-1 + Math.sin(t * 7) * .25, 0, .1); m.armR.rotation.set(-1 - Math.sin(t * 7) * .25, 0, -.1); }, () => { o.piim = (o.piim || 0) + 1; g.say(g.P, ['pool pangi. ise tegin', 'jälle piim. ime', 'sõrmed krambis'][(o.piim - 1) % 3], 2.6); if (o.piim == 1) g.add(120, 'lüpsid lehma'); })) return; g.say(perenaine, 'tõmba rahulikult, mitte nagu käsipidurit', 3); } });
      K.tegu({ id: 'piim', x: 51, z: -17.8, y: py, r: 1.3, label: 'Joo sooja piima', on: () => !G().P.sc && !!o.piim, fn: () => { G().fx?.('gulp'); G().say(G().P, K.pick(['vuntsid valged', 'otse tootjalt', 'see on veel soe. imelik'])); } });
      V.pink(K, 14, -16, 0, maa(14, -16)); K.asi('talu_heinad', 44, -30, 0, { y: maa(44, -30) });
      let t0 = 0; K.tick((dt, t) => { ratas.rotation.x = t * .45; });
    },
    kauge(K) { maja(K, 0); },
    sees: {
      tuba: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x6a5038 }, tee(K) {
        const G = () => K.G, o = K.o, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        K.pind(1, -34, 17, -19.2, 0); for (let i = 0; i < 16; i++) B(1 + i, -.1, -34, 2 + i, 0, -19.2, i % 2 ? PR : 0x78542f);
        const m = K.mat(0xe4d2a8, { emissive: 0x16120a }); for (const [a, b, c, d] of [[1, -34, 17, -34], [1, -19.2, 17, -19.2], [1, -34, 1, -19.2], [17, -34, 17, -19.2]]) K.sein(a, b, c, d, { m, h: 3.4 });
        B(1, 3.4, -34, 17, 3.5, -19.2, 0xc8a878); for (let z = -32; z < -20; z += 3) B(1, 3.22, z, 17, 3.4, z + .25, TU);
        B(5.3, 0, -19.3, 7.1, 2.45, -19.27, TU); K.uks(6.2, -19.5, PI, { to: null, label: 'Mine õue', w: 1.8 });
        for (const x of [2.6, 10.4, 14]) { B(x - .65, 1, -19.32, x + .65, 2.5, -19.29, VA); B(x - .55, 1.1, -19.34, x + .55, 2.4, -19.32, 0xbfe0f4); }
        K.asi('talu_reheahi', 2.6, -32.4, 0); K.asi('talu_kirst', 6, -33.4, 0); K.asi('talu_purgid', 9, -33.6, 0); K.asi('talu_ratas', 1.7, -28, PI / 2); K.asi('vaip', 6.5, -26, 0);
        K.asi('laud', 6.5, -26, 0); for (const [x, z, a] of [[6.5, -27.1, 0], [6.5, -24.9, PI], [7.8, -26, -PI / 2]]) { K.asi('tool', x, z, a); K.iste(x, z, a, { h: .46 }); }
        K.asi('kirjutuslaud', 14.4, -31.5, -PI / 2); K.asi('raamaturiiul', 16.6, -28, -PI / 2); K.asi('tool', 13.4, -31.5, PI / 2);
        B(14.2, .78, -31.9, 14.6, .84, -31.4, 0x7a2a24); B(14.1, .78, -31.2, 14.7, .8, -30.7, 0xf0e8d0);
        const s = K.silt('CARL ROBERT JAKOBSON\n1841–1882\nSakala asutaja', 2.6, 1.1, { bg: '#2a2016', fg: '#f0e2c0' }); s.position.set(13.5, 2.2, -33.88); K.g.add(s);
        const giid = K.inimene({ x: 11, z: -29.5, a: .3, nimi: 'giid Tiiu', pose: 'seisab', jutt: ['siin ta kirjutas ja külvas', 'maja joonistas ta ise', 'näidistalu: tulge vaadake, tehke järele', 'veskis saab päriselt jahvatada', 'palun ahju peale mitte ronida'], look: { top: 0x3a4a3a, hair: 0x6a4a2a, glasses: 1, age: 47, female: 1 } });
        K.tegu({ id: 'leht', x: 13.4, z: -30.7, r: 1.5, label: 'Loe Sakalat', fn: () => { G().say(G().P, ['"harige põldu ja pead"', '"külvake õigel ajal"', 'kiri on peenike aga mõte selge'][(o.leht = (o.leht || 0) + 1) % 3], 2.8); if (o.leht == 1) G().add(70, 'lugesid vana Sakalat'); } });
        K.tegu({ id: 'leib', x: 5.2, z: -26, r: 1.3, label: 'Söö talu leiba (2 €)', fn: () => { if (!G().maksa(2)) return G().say(giid, 'leib küsib raha', 2.4); G().fx?.('gulp'); G().say(G().P, K.pick(['koorik krõbiseb', 'või võiks ka olla', 'parem kui tankla sai'])); } });
        K.tegu({ id: 'ahi', x: 2.8, z: -31, r: 1.4, label: 'Soojenda käsi', fn: () => G().say(G().P, K.pick(['sõrmed sulavad', 'ahi on suurem kui mu köök'])) });
        K.asi('talu_pink', 1.6, -23, PI / 2); K.iste(1.6, -23, PI / 2, { h: .46 });
        K.valgus(7, 3, -26, 0xffe2b0, 9, 14); K.valgus(13, 3, -30, 0xffe2b0, 7, 11);
      } },
      veski: { h: 4, valgus: { taevas: 0xffe8c8, maa: 0x5a4a38 }, tee(K) {
        const G = () => K.G, o = K.o, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        K.pind(-91, 78.5, -75.6, 88.5, 0); for (let i = 0; i < 10; i++) B(-91 + i * 1.54, -.1, 78.5, -89.46 + i * 1.54, 0, 88.5, i % 2 ? PR : 0x6e4c2c);
        const m = K.mat(0x9a9488, { emissive: 0x100e0a }); for (const [a, b, c, d] of [[-91, 78.5, -75.6, 78.5], [-91, 88.5, -75.6, 88.5], [-91, 78.5, -91, 88.5], [-75.6, 78.5, -75.6, 88.5]]) K.sein(a, b, c, d, { m, h: 4 });
        B(-91, 4, 78.5, -75.6, 4.1, 88.5, PR); for (let x = -89; x < -76; x += 3) B(x, 3.75, 78.5, x + .3, 4, 88.5, TU);
        B(-75.72, 0, 80, -75.69, 2.3, 81.8, TU); K.uks(-75.9, 80.9, -PI / 2, { to: null, label: 'Mine õue', w: 1.6 });
        // the stones on their stand, the hopper over them, the gears on the wheel side
        B(-85.3, 0, 82.7, -83.1, .8, 84.9, TU, true);
        const kivi = new T.Group(); kivi.position.set(-84.2, 1.05, 83.8); K.g.add(kivi); K.lahti(kivi);
        const k = (geo, c, x, y, z, g) => { const q = new T.Mesh(geo, K.mat(c)); q.position.set(x, y, z); g.add(q); return q; };
        K.mesh(new T.CylinderGeometry(.9, .9, .2, 16), K.mat(0x8a857c), -84.2, .9, 83.8); k(new T.CylinderGeometry(.85, .85, .24, 16), 0xaaa498, 0, -.02, 0, kivi); for (let i = 0; i < 6; i++) k(new T.BoxGeometry(.7, .02, .05), 0x5a564e, Math.cos(i) * .42, .11, -Math.sin(i) * .42, kivi).rotation.y = i;
        K.mesh(new T.CylinderGeometry(.55, .15, .7, 4).rotateY(PI / 4), K.mat(PR), -84.2, 2, 83.8); for (const s of [-.7, .7]) B(-84.25 + s, .8, 83.75, -84.15 + s, 2.3, 83.85, TU);
        const ratas = new T.Group(); ratas.position.set(-90.6, 1.8, 83.8); K.g.add(ratas); K.lahti(ratas);
        for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; k(new T.BoxGeometry(.18, .26, .42), PR, 0, Math.sin(a) * 1.35, Math.cos(a) * 1.35, ratas).rotation.x = -a; if (i < 6) k(new T.BoxGeometry(.12, .14, 2.7), TU, 0, 0, 0, ratas).rotation.x = a; }
        B(-90.6, 1.7, 83.7, -84.2, 1.9, 83.9, TU);
        const kott = k(new T.BoxGeometry(.55, .7, .45), 0xe8e0cc, -82.6, .35, 85.2, K.g); K.lahti(kott); kott.visible = !!o.jahu;
        K.asi('maa_kott', -88, 87.4, PI); K.asi('maa_kott', -86.9, 87.6, 2.6); K.asi('talu_salv', -82, 79.3, 0); K.asi('talu_veski', -78, 87.4, 0);
        const moldr = K.inimene({ x: -81, z: 85.8, a: -PI / 2 - .6, nimi: 'mölder Juhan', pose: 'seisab', jutt: ['jõgi teeb töö, mina räägin', 'kõigepealt vili lehtrisse', 'tolm ninas, raha taskus. vahel', 'ratas ei küsi palka'], look: { top: 0xd8d0c0, hair: 0xe8e8e0, age: 62, hat: 1 } });
        let hoog = 0, valmis = 0; K.tick(dt => { hoog += ((valmis > 0 ? 2.4 : .5) - hoog) * Math.min(1, dt); kivi.rotation.y += dt * hoog; ratas.rotation.x += dt * hoog * .5; if (valmis > 0 && (valmis -= dt) <= 0) { o.vili = 0; o.jahu = (o.jahu || 0) + 1; kott.visible = true; G().toast('KOTT JAHU!', 'huge'); G().say(moldr, 'peen. saia kõlbab', 2.6); if (o.jahu == 1) G().add(150, 'jahvatasid Kurgja veskis'); } });
        K.tegu({ id: 'vili', x: -83.6, z: 85.7, r: 1.8, label: 'Vala vili lehtrisse', on: () => !o.vili && !(valmis > 0), fn: () => { o.vili = 1; G().say(G().P, 'kott on raskem kui Torja'); } });
        K.tegu({ id: 'jahvata', x: -83.6, z: 85.7, r: 1.8, label: 'Jahvata', on: () => !!o.vili && !(valmis > 0), fn: () => { valmis = 5; G().say(moldr, 'LASE KÄIA', 2); G().varu.helid?.mangi('kolks', G().P.p.x, G().P.p.z, .7); } });
        K.valgus(-83, 3.4, 83, 0xffdca8, 10, 14);
      } }
    }, tapp: []
  });
}
