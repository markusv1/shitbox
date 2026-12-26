// Saxby tuletorn on Vormsi (1864): a red tower of bolted cast iron plates, 24 m, gallery and lantern; climb it. Frame: +x east (the door), +z south.
{
  const T = THREE, PI = Math.PI, X = -92682.2, Z = 44477.8, H = 21, PUNA = 0xa8362a, TUME = 0x7a241c, VA = 0xece8de, KI = 0x8d897e, MU = 0x24262a;
  const rao = y => 2.3 - .75 * y / H;
  // the whole tower, drawn outside and again from the gallery
  const torn = (K, lahe) => {
    const P = LAAS.pliiats(K), n = 12, a0 = PI / 12;
    P.toru(KI, 0, -1, 0, 2.75, 2.7, 1.3, n, a0); P.ketas(KI, 0, .3, 0, 2.7, n, a0);
    for (let i = 0; i < 9; i++) { const y = .3 + i * (H - 1) / 9, y1 = .3 + (i + 1) * (H - 1) / 9; P.toru(K.mat(i % 2 ? PUNA : 0xb03c2e), 0, y, 0, rao(y), rao(y1), y1 - y, n, a0); if (lahe) P.toru(TUME, 0, y1 - .08, 0, rao(y1) + .06, rao(y1) + .06, .12, n, a0); }
    if (lahe) for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2; for (let k = 0; k < 9; k++) { const y = 1.4 + k * 2.2, r = rao(y) + .02, x = Math.sin(a) * r, z = Math.cos(a) * r; P.kast(TUME, x - .05, y - 1, z - .05, x + .05, y + .9, z + .05); } }
    LAAS.latern(K, P, { y: H, g: 2.6, r: 1.15, h: 2.8, kate: MU, sein: PUNA, pelgud: 14 });
    if (lahe) for (const y of [.6, 1.12]) K.mesh(new T.TorusGeometry(2.52, .035, 4, 20), K.mat(MU), 0, H + y, 0).rotation.x = PI / 2;
    P.lopp();
    if (lahe) for (const [y, a] of [[5, PI / 2], [10, -PI / 2], [15, PI / 2], [8, 0], [13, PI]]) { const r = rao(y) + .03, s = Math.sin(a), c = Math.cos(a); K.kastR(s * r, c * r, a, .3, .06, y - .1, y + .9, K.mat(VA), false); K.kastR(s * (r + .04), c * (r + .04), a, .22, .05, y, y + .8, K.mat(0x34495a), false); }
  };
  Koht({
    id: 'vormsi_saxby', nimi: 'Saxby tuletorn', x: X, z: Z, a: 0, r: 20, kaugus: 700, takso: [-92655, 44542, -PI / 2],
    valis(K) {
      torn(K, 1); LAAS.kiir(K, H + 1.8); K.ring(0, 0, 2.3, -2, H); K.ring(0, 0, 2.7, -2, .5);
      K.box(2, .3, -.6, 2.5, 2.6, .6, K.mat(MU), false); K.box(2.1, 2.6, -.8, 2.8, 2.8, .8, K.mat(TUME), false); K.box(2.5, -.6, -.8, 3.3, .2, .8, K.mat(KI), false);
      K.uks(2.75, 0, PI / 2, { to: 'trepp', label: 'Mine torni', w: 1.4 });
      const s = K.silt('SAXBY 1864', 1.3, .4, { bg: '#2c3a44' }); s.position.set(2.6, 3.15, 0); s.rotation.y = PI / 2; K.g.add(s);
      K.asi('pink', 6, 4.5, PI, {}); K.iste(6, 4.5, PI, { h: .45 });
      K.inimene({ x: 5, z: -3, a: 1.9, nimi: 'majakavaht Ragnar', pose: 'seisab', jutt: ['malmist tükkidena toodi, poltidega kokku', '24 meetrit rauda, roostet ma värvin', 'selge ilmaga näed Hiiumaad', 'lifti pole. jalad on', 'Vormsil on rohkem riste kui autosid'], look: { top: 0x26304a, hair: 0xd0ccc4, age: 61 } });
      LAAS.tegu(K, 'koputa', -3.2, 0, 'Koputa rauale', () => LAAS.ytle(K, 'koputa', ['KOLKS. päris raud', 'kõmises üles välja', 'keegi ei avanud']), { r: 1.6 });
    },
    kauge(K) { torn(K, 0); },
    sees: {
      trepp: { h: 9, tee(K) {
        const sein = K.mat(0xc8584a, { side: T.BackSide }); K.mesh(new T.CylinderGeometry(3, 3.2, 9, 12, 1, true), sein, 0, 4.5, 0);
        K.mesh(new T.CircleGeometry(3.25, 12), K.mat(KI, { side: T.DoubleSide }), 0, .01, 0).rotation.x = -PI / 2; K.mesh(new T.CircleGeometry(3.05, 12), K.mat(0x3a2a26, { side: T.DoubleSide }), 0, 9, 0).rotation.x = PI / 2;
        K.pind(-3, -3, 3, 3, 0); for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * PI * 2; K.kastR(Math.sin(a) * 3.1, Math.cos(a) * 3.1, a, .85, .18, 0, 4, null); }
        for (let y = 1.5; y < 9; y += 1.8) { const r = 3.18 - y / 45; K.mesh(new T.TorusGeometry(r, .05, 4, 24), K.mat(TUME), 0, y, 0).rotation.x = PI / 2; }
        K.cyl && K.mesh(new T.CylinderGeometry(.16, .16, 9, 8), K.mat(MU), 0, 4.5, 0); K.ring(0, 0, .2, 0, 4);
        for (let i = 0; i < 28; i++) { const a = 2.2 + i * .36; K.kastR(Math.sin(a) * 2.2, Math.cos(a) * 2.2, a, .36, .7, .1 + i * .31, .18 + i * .31, K.mat(0x55585e), false); if (i % 2 == 0) K.kastR(Math.sin(a) * 1.5, Math.cos(a) * 1.5, a, .03, .03, .18 + i * .31, 1.1 + i * .31, K.mat(MU), false); }
        K.box(2.75, 0, -.6, 2.95, 2.2, .6, K.mat(MU), false); K.uks(2.6, 0, -PI / 2, { to: null, label: 'Mine välja', w: 1.2 }); K.uks(-2.6, 0, PI / 2, { to: 'rodu', label: 'Roni üles', w: 1.4 });
        LAAS.tegu(K, 'loe', 0, -2, 'Loe astmeid', () => { const n = LAAS.ytle(K, 'loe', ['üks, kaks, kolm...', 'seitsekümmend... põlv ütles stopp', 'lugesin poldid ka kaasa']); if (n == 3) K.G.add(30, 'lugesid Saxby astmed ära'); }, { r: 1.4 });
        K.valgus(0, 5, 1, 0xfff0d8, 9, 12);
      } },
      rodu: { h: 8, valis: true, auk: false, tee(K) {
        torn(K, 1); LAAS.rodu(K, H, 2.6, 1.2);
        K.uks(0, 1.55, 0, { to: 'trepp', label: 'Roni alla', w: 1, y: H });
        let t0 = 0; K.tick(dt => { if (t0 < 0 || (t0 += dt) < .5) return; t0 = -1; if (K.o.tipp) return; K.o.tipp = 1; K.G.toast('TUUL VIIB MÜTSI', 'huge'); K.G.add(120, 'ronisid Saxby tuletorni'); });
        LAAS.tegu(K, 'vaade', 0, -1.9, 'Vaata kaugele', () => { const g = K.G, c = g.koht(K, 0, -1.9, PI, H); if (g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.pose(m, t, 0); m.armR.rotation.set(-2.5, 0, .5); m.armR.userData.k.rotation.x = -1.3; }, vaade: (cam, dt, t) => { const a = c.face + Math.sin(t * .25) * 1.3; cam.position.set(c.x, c.y + 3, c.z); cam.lookAt(c.x + Math.sin(a) * 80, c.y - 14, c.z + Math.cos(a) * 80); } };
          g.say(g.P, K.pick(['Hiiumaa paistab, lehvita', 'mets, meri, lammas', 'siit näeb praami lahkumist']), 3); g.hiljem(5, () => { if (g.P.sc === q) g.P.sc = null; }); }, { y: H, r: 1.2 });
        K.valgus(0, H + 3, 0, 0xfff0d8, 4, 9);
      } }
    }, tapp: []
  });
}
