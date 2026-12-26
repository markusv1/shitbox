// Soomaa visitor centre: the dark timber house with its exhibition of the fifth season, the flooded meadow behind it and a dugout canoe to paddle on it. Frame: +z out of the door.
{
  const T = THREE, PI = Math.PI, PU = 0x5a3e2a, HE = 0xb8925c, VA = 0xece8dc, KL = 0x4a7486, KAT = 0x4a5a44, TU = 0x2e2620;
  const H = [[4.6, 10], [-4.3, 9.3], [-16, 11.6], [-17.8, -1.1], [-15.6, -1.2], [-17.3, -6.7], [-1.2, -5.5], [-3.2, -11.7], [18.1, -16.6], [18, 1.8], [15.6, 1.7], [15.7, 6], [5.5, 6.1]];
  const VX = -46, VZ = -12, VR = 17;
  const maja = (K, lahe) => {
    const V = LAAS_V; V.seinad(K, H, -.8, 5.4, PU, lahe);
    const g = new T.ShapeGeometry(new T.Shape(H.map(([x, z]) => new T.Vector2(x, -z)))); g.rotateX(-PI / 2); K.mesh(g, K.mat(KAT), 0, 5.4, 0);
    H.forEach(([ax, az], i) => {
      const [bx, bz] = H[(i + 1) % H.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2, m = (w, o, y0, y1, c) => K.kastR(mx, mz, a, w, o, y0, y1, K.mat(c), false);
      m(L / 2 + .25, .35, 5.15, 5.55, HE); if (!lahe || L < 4) return; m(L / 2 - .8, .18, 1, 2.6, KL); m(L / 2 - .8, .18, 3.4, 4.6, KL); for (let u = 1.6; u < L - 1; u += 1.7) { const k = u / L; K.kastR(ax + (bx - ax) * k, az + (bz - az) * k, a, .05, .22, .9, 4.7, K.mat(HE), false); }
    });
  };
  Koht({
    id: 'soomaa_keskus', nimi: 'Soomaa külastuskeskus', x: 18252, z: 110788, a: -1.96, r: 70, kaugus: 450, etak: [102288], takso: [18208, 110797, -1.2],
    valis(K) {
      const G = () => K.G, o = K.o, V = LAAS_V, W = K.G?.W || World, maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y, mat = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, mat(c), s);
      const silt = (s, w, h, x, y, z, a = 0) => { const m = K.silt(s, w, h, { bg: '#2e4a38', fg: '#f0ead8' }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
      maja(K, 1);
      B(11.9, -.3, 6.15, 14.3, 2.5, 6.25, TU); B(12.1, 0, 6.22, 14.1, 2.35, 6.3, KL); B(13.06, 0, 6.3, 13.14, 2.35, 6.34, HE); B(11, 2.75, 6.1, 15.4, 2.95, 8.2, HE);
      silt('SOOMAA\nKÜLASTUSKESKUS', 4, 1, 10.6, 3.55, 6.45);
      K.uks(13.1, 6.6, 0, { to: 'saal', label: 'Mine keskusesse', w: 2 });
      V.pink(K, 1, 11.3, 0, maa(1, 11.3)); K.asi('prygikast', 16.6, 7.4, 0, { y: maa(16.6, 7.4) });
      // the flood: a thin sheet of water that lies on the meadow, shallow enough to wade
      { const N = 14, p = [], q = (i, j) => { const a = j / 28 * PI * 2, r = VR * i / N * (1 + .12 * Math.sin(a * 3) + .07 * Math.sin(a * 5 + 1)), x = VX + Math.sin(a) * r, z = VZ + Math.cos(a) * r; return [x, maa(x, z) + .09, z]; }; for (let i = 0; i < N; i++) for (let j = 0; j < 28; j++) { const a = q(i, j), b = q(i + 1, j), c = q(i + 1, j + 1), d = q(i, j + 1); p.push(...a, ...b, ...c, ...a, ...c, ...d); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(0x4a6a78, { side: T.DoubleSide, transparent: true, opacity: .78, emissive: 0x16242c })); }
      for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 3 + (i * 7 % 29) / 29 * 14, x = VX + Math.sin(a) * r, z = VZ + Math.cos(a) * r, y = maa(x, z); for (let k = -1; k <= 1; k++) { const m = K.mesh(new T.ConeGeometry(.05, .5 + (i % 4) * .12, 4), mat(i % 3 ? 0x8a9a4a : 0xb0a060), x + k * .12, y + .28, z + (k ? .08 : 0)); m.rotation.z = k * .25; } }
      for (const [x, z, h] of [[-55, -20, 1.6], [-37, -22, .9], [-58, -4, 2.2]]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.22, .3, h, 7), mat(0x6a5a48), x, y + h / 2, z); K.ring(x, z, .3, y - 1, y + h); }
      // a gauge post with the old floods marked on it
      { const x = -30, z = -8, y = maa(x, z); B(x - .09, y - .3, z - .09, x + .09, y + 3, z + .09, VA, true); for (let i = 1; i < 14; i++) B(x - .12, y + i * .2, z - .12, x + .12, y + i * .2 + .04, z + .12, i % 5 ? TU : 0xc8362c); silt('VIIES AASTAAEG\nvesi tuleb kevadel', 2.2, .8, x, y + 3.45, z, PI / 2);
        K.tegu({ id: 'latt', x: x + .9, z, y, r: 1.6, label: 'Vaata veemärke', fn: () => G().say(G().P, K.pick(['1931 oli kõrvuni vesi', 'siis sõideti paadiga poodi', 'kaks meetrit. Torja oleks ikka kuivem']), 2.8) }); }
      // the canoe
      const r = K.asi('laas_haabjas', -34, -14, 0, { y: maa(-34, -14) + .03 }); K.lahti(r.g);
      const soida = V.soit(K, { g: r.g, koju: [-34, -13, -PI / 2], tee: [[-34, -13], [-41, -11], [-47, -2], [-56, -8], [-55, -17], [-46, -23], [-40, -16], [-34, -13]], vee: (x, z) => maa(x, z) + .03, out: [-31.6, -13, maa(-31.6, -13)], kiirus: 3, lopp: () => { G().say(G().P, 'ei läinud ümber!', 2.6); if (!o.soit) { o.soit = 1; G().add(150, 'sõitsid Soomaal haabjaga'); } } });
      const juht = K.inimene({ x: -31, z: -16.5, y: maa(-31, -16.5), a: -PI / 2, nimi: 'haabjamees Rein', pose: 'seisab', jutt: ['haabjas on ühest puust. üks haab', 'seisa keskel, kui üldse seisad', 'kevadel on siin meri, suvel heinamaa', 'põder ujus eile mööda', 'kummikud on kohalik moeröögatus'], look: { top: 0x4a5a32, hair: 0x8a7a66, age: 59, hat: 1 } });
      K.tegu({ id: 'paat', x: -32.4, z: -13.4, y: maa(-32.4, -13.4), r: 1.8, label: 'Sõida haabjaga', on: () => !G().P.sc, fn: () => { if (soida()) G().say(juht, 'aeru ära vette jäta', 2.6); } });
      // an aspen log half hollowed
      { const x = -27, z = -19, y = maa(x, z); K.mesh(new T.CylinderGeometry(.38, .42, 3, 9).rotateZ(PI / 2), mat(0x8a8670), x, y + .45, z); B(x - 1, y + .72, z - .2, x + 1, y + .86, z + .2, HE); for (const s of [-1.1, 1.1]) B(x + s - .12, y, z - .4, x + s + .12, y + .15, z + .4, TU); K.kastR(x, z, 0, 1.55, .45, y - .5, y + .85, null, true);
        K.tegu({ id: 'uurista', x, z: z + 1.1, y, r: 1.5, label: 'Uurista haabjat', fn: () => { const n = o.uuri = (o.uuri || 0) + 1; G().varu.helid?.mangi('kolks', G().P.p.x, G().P.p.z, .6); G().say(G().P, ['üks laast', 'veel tuhat laastu', 'käed villis', 'jätan järgmisele'][(n - 1) % 4], 2.2); if (n == 3) G().add(60, 'uuristasid haabjat'); } }); }
      let marg = 0, sees = false; K.tick(dt => { const g = G(); if (!g || g.P.sc || g.P.f) return; const [x, z] = W.kohalik(W.kohtS.get('soomaa_keskus').f, g.P.p.x, g.P.p.z), v = Math.hypot(x - VX, z - VZ) < VR - 2; if (v && !sees) g.say(g.P, K.pick(['vesi saapas', 'ahh külm', 'viies aastaaeg, esimene nohu']), 2.2); sees = v; if (v && (marg -= dt) < 0 && Math.hypot(g.P.v.x, g.P.v.z) > 1) { marg = .5; g.puff(g.V(g.P.p.x, g.P.p.y + .1, g.P.p.z), 4, 0xcfe4ee, { sp: 1, up: 1.5 }); } });
    },
    kauge(K) { maja(K, 0); },
    sees: {
      saal: { h: 3.8, valgus: { taevas: 0xfff4e0, maa: 0x6a5a44 }, tee(K) {
        const G = () => K.G, o = K.o, mat = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, mat(c), s);
        K.pind(5.5, -14.5, 17.4, 5.8, 0); for (let i = 0; i < 12; i++) B(5.5 + i, -.1, -14.5, Math.min(17.4, 6.5 + i), 0, 5.8, i % 2 ? HE : 0xa88450);
        const m = K.mat(VA, { emissive: 0x17150f }); for (const [a, b, c, d] of [[5.5, -14.5, 17.4, -14.5], [5.5, 5.8, 17.4, 5.8], [5.5, -14.5, 5.5, 5.8], [17.4, -14.5, 17.4, 5.8]]) K.sein(a, b, c, d, { m, h: 3.8 });
        B(5.5, 3.8, -14.5, 17.4, 3.9, 5.8, 0xd8ccb0); for (let z = -12; z < 4; z += 4) B(5.5, 3.62, z, 17.4, 3.8, z + .2, PU);
        B(12, 0, 5.68, 14.2, 2.35, 5.72, TU); K.uks(13.1, 5.5, PI, { to: null, label: 'Mine õue', w: 2 });
        for (let z = -12; z < 2; z += 4.5) { B(17.28, .9, z, 17.31, 2.8, z + 3, 0xbfe0f4); B(17.26, .9, z, 17.28, 1.5, z + 3, 0x6a8a5a); B(17.24, .9, z + 1.46, 17.28, 2.8, z + 1.54, VA); }
        const silt = (s, w, h, x, y, z, a) => { const q = K.silt(s, w, h, { bg: '#2e4a38', fg: '#f0ead8' }); q.position.set(x, y, z); q.rotation.y = a; K.g.add(q); };
        // the water line on the wall, the canoe on its stands, the boots
        B(5.62, 1.55, -14, 5.64, 1.62, 1, 0x3a7aa8); silt('SIIA ULATUS VESI', 2.2, .4, 5.66, 1.85, -3, PI / 2);
        for (const z of [-9.5, -7]) B(7.2, 0, z - .15, 8.2, .5, z + .15, PU, true);
        K.asi('laas_haabjas', 7.7, -8.2, 0, { y: .5 }); K.takista(7.2, 0, -10.6, 8.2, 1, -5.8); silt('HAABJAS\nuks puu, uks paat', 2, .7, 5.66, 2.6, -8.2, PI / 2);
        silt('KEVAD SUVI SÜGIS TALV\n+ ÜLEUJUTUS', 4.4, 1.1, 11.4, 2.4, -14.36, 0); B(9, .9, -14.38, 13.8, 1.7, -14.32, 0x8ab0b8);
        for (let i = 0; i < 5; i++) for (const s of [0, .22]) { B(15.4 + s, 0, -13.9 + i * .55, 15.56 + s, .42, -13.7 + i * .55, 0x2a4a34); B(15.4 + s, 0, -13.7 + i * .55, 15.56 + s, .12, -13.56 + i * .55, 0x2a4a34); }
        K.asi('vastuvott', 14.5, -3, -PI / 2); const giid = K.inimene({ x: 15.6, z: -3, a: -PI / 2, nimi: 'loodusgiid Kadri', pose: 'seisab', jutt: ['meil on viis aastaaega', 'suurvesi tõuseb mõne päevaga', 'haabjas on tagaõuel, vee peal', 'karu jälgi ei pea järgima', 'kummikud nurgas, võta julgelt'], look: { top: 0x2f5a44, hair: 0x9a6a3a, age: 34, female: 1 } });
        for (const [x, z] of [[9, 0], [9, -3.2]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x + 1.05, z, -PI / 2); K.iste(x + 1.05, z, -PI / 2, { h: .46 }); }
        K.tegu({ id: 'mors', x: 13.4, z: -2.2, r: 1.4, label: 'Joo jõhvikamorssi (2 €)', fn: () => { if (!G().maksa(2)) return G().say(giid, 'õues on vett tasuta', 2.4); G().fx?.('gulp'); G().say(G().P, K.pick(['suu läks kõveraks', 'rabast otse'])); } });
        K.tegu({ id: 'kummik', x: 14.6, z: -12.6, r: 1.4, label: 'Proovi kummikuid', fn: () => { const n = o.kummik = (o.kummik || 0) + 1; G().say(G().P, ['kaks vasakut', 'üks on märg', 'sobib nagu valatud', 'keegi on siia piparkoogi jätnud'][(n - 1) % 4], 2.4); if (n == 1) G().add(30, 'leidsid peaaegu õiged kummikud'); } });
        K.tegu({ id: 'haabjas', x: 9, z: -8.2, r: 1.4, label: 'Koputa haabjat', fn: () => { G().varu.helid?.mangi('kolks', G().P.p.x, G().P.p.z, .6); G().say(giid, 'eksponaati ei koputa. no üks kord', 2.6); } });
        K.valgus(11, 3.4, -9, 0xffe8c0, 9, 13); K.valgus(11, 3.4, -1, 0xffe8c0, 9, 13);
      } }
    }, tapp: []
  });
}
