// Eemu tuulik: the wooden post mill by the Muhu main road, its body on a trestle, four turning lattice sails and the tail beam; inside the stones, sacks of flour and the bread board. Frame: +z towards the road (west).
{
  const PI = Math.PI, H2 = PI / 2, X = -90558, Z = 94238, PU = 0x8a7a62, TU = 0x5a4a38, KT = 0x6a6258, LA = 0xb8a888, KI = 0x9a968a;
  const leib = K => { const G = K.G; if (G.item) G.item.eemu_leib ||= { n: 'Eemu rukkileib', sook: 1, make: () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 7), new THREE.MeshLambertMaterial({ color: 0x5a3418 })), g = new THREE.Group(); m.scale.set(1.4, .7, .85); m.position.y = .06; g.add(m); return g; } }; };
  Koht({
    id: 'muhu_tuulik_eemu', nimi: 'Eemu tuulik', x: X, z: Z, a: -H2, r: 24, kaugus: 600, takso: [-90585, 94238, .08],
    valis(K) {
      const P = LAAS_K.pliiats(K), T = THREE, G = () => K.G, o = K.o; leib(K);
      const g = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - World.ground(X, Z); };
      // the trestle: stones, crossed sills and the post with its braces
      for (const [x, z] of [[-2.4, 0], [2.4, 0], [0, -2.4], [0, 2.4]]) P.toru(KI, x, -.4, z, .5, .4, .8, 7);
      P.kast(TU, -2.8, .4, -.2, 2.8, .7, .2); P.kast(TU, -.2, .4, -2.8, .2, .7, 2.8); P.toru(TU, 0, .7, 0, .38, .34, 1.6, 8); K.ring(0, 0, .5, -1, 2.2);
      for (const [x, z] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const dx = Math.abs(z) * .13, dz = Math.abs(x) * .13; for (const s of [-1, 1]) P.nel(TU, [x * 2.5 + s * dx, .65, z * 2.5 + s * dz], [x * .3 + s * dx, 2.1, z * .3 + s * dz], [x * .3 + s * dx, 2.35, z * .3 + s * dz], [x * 2.5 + s * dx, .95, z * 2.5 + s * dz], [z * s, 0, x * s]); }
      K.takista(-2.2, 1.9, -2.6, 2.2, 7, 2.6);
      // the body: boards, gable roof, little windows
      P.kast(PU, -2.2, 2.3, -2.6, 2.2, 6.2, 2.6);
      for (let x = -2.2; x <= 2.21; x += .44) for (const [z, s] of [[-2.62, -1], [2.62, 1]]) P.nel(TU, [x - .025, 2.3, z], [x + .025, 2.3, z], [x + .025, 6.2, z], [x - .025, 6.2, z], [0, 0, s]);
      for (let z = -2.6; z <= 2.61; z += .433) for (const [x, s] of [[-2.22, -1], [2.22, 1]]) P.nel(TU, [x, 2.3, z - .025], [x, 2.3, z + .025], [x, 6.2, z + .025], [x, 6.2, z - .025], [s, 0, 0]);
      LAAS_K.katus(P, -2.2, -2.6, 2.2, 2.6, 6.2, 8.1, KT, PU, .3);
      for (const [x, s] of [[-2.24, -1], [2.24, 1]]) { P.kast(LA, x - .03, 4.1, -.45, x + .03, 4.9, .45); P.kast(0x2c3844, x + s * .04 - .02, 4.18, -.37, x + s * .04 + .02, 4.82, .37); }
      // the tail beam and the stair up to the door at the back
      P.nel(TU, [-.14, 2.6, -2.6], [.14, 2.6, -2.6], [.14, .5, -7], [-.14, .5, -7], [0, 1, -.5]); P.kast(TU, -.6, g(0, -7) - .1, -7.15, .6, g(0, -7) + .5, -6.85); K.takista(-.2, -1, -7.1, .2, 1.2, -4.6);
      for (let i = 0; i < 8; i++) { const y = 2.1 - i * .27, z = -2.9 - i * .27; P.kast(LA, .55, y - .06, z - .2, 1.65, y + .04, z + .1); } for (const x of [.55, 1.65]) P.nel(TU, [x - .05, 2.3, -2.6], [x + .05, 2.3, -2.6], [x + .05, .1, -5], [x - .05, .1, -5], [0, 1, -.7]);
      P.kast(TU, .65, 2.3, -2.66, 1.55, 4.3, -2.6); K.takista(.5, -1, -5, 1.7, 3, -2.6);
      const s = K.silt('EEMU TUULIK\njahu ja leib', 1.5, .6, { bg: '#4a3220' }); s.position.set(-1, 3.4, -2.66); s.rotation.y = PI;
      // the sails on the front
      const tiivad = new T.Group(); tiivad.position.set(0, 5.6, 3.15);
      { const m = K.mat(LA, { side: T.DoubleSide }), t = K.mat(TU); for (let i = 0; i < 4; i++) { const h = new T.Group(); h.rotation.z = i * H2; const lati = (w, hh, x, y, mm = m) => { const q = new T.Mesh(new T.BoxGeometry(w, hh, .07), mm); q.position.set(x, y, 0); h.add(q); }; lati(.16, 4.9, 0, 2.45, t); lati(.06, 3.9, .95, 2.9); lati(.06, 3.9, .5, 2.9); for (let k = 0; k < 9; k++) lati(1.02, .06, .5, 1 + k * .48); tiivad.add(h); } const v = new T.Mesh(new T.CylinderGeometry(.22, .22, .9, 8), t); v.rotation.x = H2; v.position.z = -.25; tiivad.add(v); }
      K.g.add(tiivad); K.lahti(tiivad); K.takista(-.6, -1, 3, .6, 1, 3.3);
      // the miller's wife with her table of loaves
      const y = g(3.6, -3); P.kast(TU, 3, y + .72, -3.5, 4.4, y + .82, -2.5); for (const x of [3.1, 4.3]) for (const z of [-3.4, -2.6]) P.kast(TU, x - .05, y - .2, z - .05, x + .05, y + .72, z + .05); K.takista(3, y - 1, -3.5, 4.4, y + .9, -2.5);
      for (const [x, z] of [[3.3, -3.2], [3.8, -2.8], [4.1, -3.25]]) P.toru(0x5a3418, x, y + .82, z, .2, .12, .14, 8);
      P.lopp();
      let p = 0; K.tick(dt => { p += dt * .5; tiivad.rotation.z = p; });
      const eit = K.inimene({ x: 3.7, z: -4.1, y, a: 0, nimi: 'perenaine Liisu', pose: 'seisab', jutt: ['jahu tuleb tuulest ja kannatusest', 'leib ahjust, või ise', 'tiivad käivad, hoia pea all', 'tuulikut keeratakse sabast', 'muhu leib on magus, proovi'], look: { top: 0xc8601a, hair: 0x8a6a40, age: 56, female: 1 } });
      K.tegu({ id: 'ostaleib', x: 3.7, z: -1.9, y, r: 1.5, label: 'Osta leib (2 €)', fn: () => { if (!G().maksa?.(2)) return G().say(eit, 'ilma rahata saad lõhna', 2.4); leib(K); G().take('eemu_leib'); G().say(eit, K.pick(['veel soe', 'ära kõike korraga', 'koorik on parim']), 2.4); if (!o.leib) { o.leib = 1; G().add(60, 'ostsid tuuliku leiba'); } } });
      K.tegu({ id: 'saba', x: -1.2, z: -7, y: g(0, -7), r: 1.8, label: 'Keera tuulikut', fn: () => { G().say(G().P, K.pick(['ÕHH... ei liigu', 'millimeeter tuli', 'küsi Torja appi']), 2.4); G().varu.helid?.mangi('sammud', G().P.p.x, G().P.p.z, .8); if (!o.saba) { o.saba = 1; G().add(40, 'proovisid tuulikut keerata'); } } });
      K.uks(1.1, -5.2, PI, { to: 'veski', label: 'Roni veskisse', w: 1.2 });
    },
    sees: {
      veski: { h: 3.6, valgus: { taevas: 0xffe8c0, maa: 0x6a5840 }, tee(K) {
        const P = LAAS_K.pliiats(K), T = THREE, G = () => K.G, o = K.o, say = (w, s = 2.4) => K.G.say(K.G.P, w, s), heli = n => K.G.varu.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .7); leib(K);
        // a plank room about the size of the body and a bit more, to fit the company
        K.pind(-3, -2.6, 3, 3, 0); for (let i = 0; i < 12; i++) P.nel(i % 2 ? 0x8a6e4c : 0x7e6344, [-3 + i * .5, 0, -2.6], [-2.5 + i * .5, 0, -2.6], [-2.5 + i * .5, 0, 3], [-3 + i * .5, 0, 3], [0, 1, 0]);
        for (const [ax, az, bx, bz, n] of [[-3, -2.6, 3, -2.6, [0, 0, 1]], [3, 3, -3, 3, [0, 0, -1]], [-3, 3, -3, -2.6, [1, 0, 0]], [3, -2.6, 3, 3, [-1, 0, 0]]]) { P.nel(PU, [ax, 0, az], [bx, 0, bz], [bx, 3.6, bz], [ax, 3.6, az], n); for (let i = 1; i < 12; i++) { const x = ax + (bx - ax) * i / 12 + n[0] * .01, z = az + (bz - az) * i / 12 + n[2] * .01, dx = n[2] * .02, dz = n[0] * .02; P.nel(TU, [x - dx, 0, z - dz], [x + dx, 0, z + dz], [x + dx, 3.6, z + dz], [x - dx, 3.6, z - dz], n); } }
        P.nel(TU, [-3, 3.6, -2.6], [3, 3.6, -2.6], [3, 3.6, 3], [-3, 3.6, 3], [0, -1, 0]); for (const z of [-1.2, 1]) P.kast(0x4a3a28, -3, 3.35, z - .12, 3, 3.6, z + .12);
        K.takista(-3.4, -1, -3, 3.4, 4, -2.6); K.takista(-3.4, -1, 3, 3.4, 4, 3.4); K.takista(-3.4, -1, -3, -3, 4, 3.4); K.takista(3, -1, -3, 3.4, 4, 3.4);
        P.kast(TU, .65, 0, -2.59, 1.55, 2, -2.54); K.uks(1.1, -2.6, 0, { to: null, label: 'Mine alla', w: 1.1 });
        const kl = K.mat(0xbcd8e8, { emissive: 0x6a8290 }); for (const [x, n] of [[-2.99, 1], [2.99, -1]]) P.nel(kl, [x, 1.3, -.2], [x, 1.3, .6], [x, 2.1, .6], [x, 2.1, -.2], [n, 0, 0]);
        // the millstones with the hopper and the shaft from the sails
        P.toru(PU, -1.4, 0, 1.6, .95, .95, .7, 12); P.toru(KI, -1.4, .7, 1.6, .8, .8, .2, 12); K.ring(-1.4, 1.6, 1, 0, 1.4);
        const kivi = new T.Group(); kivi.position.set(-1.4, 1.02, 1.6); { const m = new T.Mesh(new T.CylinderGeometry(.74, .74, .22, 12), K.mat(0xb8b4a8, { flatShading: true })); kivi.add(m); for (let i = 0; i < 2; i++) { const q = new T.Mesh(new T.BoxGeometry(1.3, .03, .08), K.mat(0x6a665c)); q.position.y = .125; q.rotation.y = i * H2; kivi.add(q); } } K.g.add(kivi); K.lahti(kivi);
        P.toru(LA, -1.4, 1.75, 1.6, .12, .55, .7, 4, PI / 4); P.toru(TU, -1.4, 2.45, 1.6, .14, .14, 1.15, 8); P.kast(TU, -1.55, 2.9, 1.45, -1.25, 3.2, 3);
        const kott = (x, z, k = 1) => { P.toru(0xd8ccae, x, 0, z, .3 * k, .34 * k, .4 * k, 8); P.toru(0xd8ccae, x, .4 * k, z, .34 * k, .14 * k, .35 * k, 8); P.toru(0x8a6a44, x, .73 * k, z, .1 * k, .14 * k, .12 * k, 6); K.ring(x, z, .34 * k, 0, 1); };
        for (const [x, z, k] of [[2.55, 2.55, 1], [1.9, 2.6, .9], [2.6, 1.85, .85], [-2.6, -2.1, 1]]) kott(x, z, k);
        P.kast(TU, 2.3, .8, -.9, 2.99, .9, .7); for (const z of [-.8, .6]) P.kast(TU, 2.4, 0, z - .06, 2.5, .8, z + .06); K.takista(2.3, 0, -.9, 3, 1, .7); for (const z of [-.5, .25]) P.toru(0x5a3418, 2.65, .9, z, .24, .13, .18, 8);
        P.lopp(); K.valgus(0, 3, 0, 0xffe0b0, 7, 9);
        let kiirus = .3; K.tick(dt => { kiirus = Math.max(.3, kiirus - dt * .8); kivi.rotation.y += dt * kiirus; });
        const mölder = K.inimene({ x: .3, z: 2.2, a: PI, nimi: 'mölder Juhan', pose: 'seisab', jutt: ['kivi ei küsi, kivi jahvatab', 'kogu maja keerab tuulde', 'jahu on igal pool, ka kõrvas', 'kotid on rasked, selg ütleb', 'üks kott korraga'], look: { top: 0xd8d4c4, hair: 0xd8d8d8, age: 67 } });
        K.tegu({ id: 'jahvata', x: -.3, z: 1, r: 1.4, label: 'Vala vili kivile', fn: () => { const n = o.jahu = (o.jahu || 0) + 1; kiirus = 5; heli('sammud'); G().say(mölder, ['vili sisse, jahu välja', 'veel peoga', 'kott täis! tubli'][(n - 1) % 3], 2.4); if (n == 3) { G().add(120, 'jahvatasid koti jahu'); G().hiljem(2, () => say('olen üleni valge', 2.4)); } } });
        K.tegu({ id: 'nuusuta', x: 1.6, z: 1.6, r: 1.2, label: 'Katsu jahu', fn: () => say(K.pick(['pehme nagu beebi põsk', 'APTSIH!', 'siit saab sada pätsi']), 2.4) });
        K.tegu({ id: 'amps', x: 1.8, z: -.1, r: 1.1, label: 'Proovi leiba', fn: () => { G().fx?.('gulp'); say(K.pick(['oi kui hea', 'võid oleks vaja', 'üks viil veel']), 2.4); if (!o.amps) { o.amps = 1; G().add(30, 'maitsesid Muhu leiba'); } } });
      } }
    }, tapp: []
  });
}
