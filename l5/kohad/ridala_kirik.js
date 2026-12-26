// Ridala Maarja Magdaleena kirik: a long low limestone church under a steep red roof with no tower of its own, stone crosses by the west door and the bell in a small separate tower in the churchyard. Frame: +x east, +z south.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x8a3c30, KAT2 = 0x7a342a, PUU = 0x6a4a30, TX = -27, TZ = -12;
  Koht({
    id: 'ridala_kirik', nimi: 'Ridala kirik', x: -64773, z: 61461, a: 0, r: 45, kaugus: 600, etak: [195937], takso: [-64767, 61506, -.79],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, ki = LAAS_K.kivi(K, false);
      M.plokk(K, P, ki, -18, -8, 17.3, 8, 7.5); LAAS_K.katus(P, -18, -8, 17.3, 8, 7.5, 15.5, KAT, ki);
      M.plokk(K, P, ki, -5.7, 8, .5, 12, 3.8); LAAS_K.katus(P, -5.7, 7.6, .5, 12, 3.8, 6, KAT2, ki); M.uks(P, -2.6, 12, 0, 1.6, 2.6);
      M.plokk(K, P, ki, 7, -12, 14.2, -8, 4); LAAS_K.katus(P, 7, -12, 14.2, -7.6, 4, 6.2, KAT2, ki);
      M.aknad(P, 0, 8, [-13.5, -9, 4.5, 9, 14], 2.3, 1.2, 3.8); M.aknad(P, PI, -8, [-13, -7, -1, 4], 2.3, 1.1, 3.6); M.aknad(P, H2, 17.3, [-3, 3], 2.2, 1.2, 4);
      // the west portal and the two massive stone crosses beside it
      M.uks(P, -18, 0, -H2, 2.2, 3.6); M.aknad(P, -H2, -18, [0], 4.6, 1.1, 2.6);
      for (const z of [-3, 3]) { P.kast(0x8e8a7e, -19.6, -.3, z - .22, -19.25, 1.9, z + .22); P.kast(0x8e8a7e, -19.62, 1.15, z - .75, -19.23, 1.6, z + .75); K.takista(-19.65, -1, z - .75, -19.2, 2, z + .75); }
      M.rist(P, 17.1, 15.3, 0, 1.2);
      // the separate bell tower: stone foot, boarded belfry with the bell showing, a tent roof
      P.kast(ki, TX - 2, -.6, TZ - 2, TX + 2, 3.2, TZ + 2); K.takista(TX - 2, -2, TZ - 2, TX + 2, 6, TZ + 2);
      for (const x of [-1.6, 1.6]) for (const z of [-1.6, 1.6]) P.kast(PUU, TX + x - .18, 3.2, TZ + z - .18, TX + x + .18, 6.4, TZ + z + .18);
      for (const y of [3.2, 6.1]) { P.kast(PUU, TX - 1.8, y, TZ - 1.8, TX + 1.8, y + .3, TZ - 1.5); P.kast(PUU, TX - 1.8, y, TZ + 1.5, TX + 1.8, y + .3, TZ + 1.8); P.kast(PUU, TX - 1.8, y, TZ - 1.8, TX - 1.5, y + .3, TZ + 1.8); P.kast(PUU, TX + 1.5, y, TZ - 1.8, TX + 1.8, y + .3, TZ + 1.8); }
      P.toru(KAT2, TX, 6.4, TZ, 2.9, 0, 2.8, 4, PI / 4); M.rist(P, TX, 9.1, TZ, .8);
      M.ristid(K, [[-24, 8], [-27, 4, .8], [-10, 16, 1.2], [8, 15], [23, 5, 1.3], [24, -8, .9], [-12, -16]]);
      P.lopp();
      // the bell swings when the rope is pulled
      const kell = new THREE.Group(), o = (g, c, y) => { kell.add(K.mesh(g, K.mat(c), 0, y, 0)); }; o(new THREE.CylinderGeometry(.35, .72, 1, 10), 0x8a6a2a, -.9); o(new THREE.BoxGeometry(2.9, .22, .22), PUU, -.1); kell.position.set(TX, 6, TZ); K.g.add(kell); K.lahti(kell);
      let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); kell.rotation.x = kiik ? Math.sin(t * 3.5) * .5 * Math.min(1, kiik) : 0; });
      P.kast(0xc8b184, TX + 2.02, 1, TZ - .03, TX + 2.08, 3.4, TZ + .03);
      const G = () => K.G;
      K.tegu({ id: 'kell', x: TX + 3, z: TZ, r: 1.6, label: 'Tõmba kellaköit', fn: () => { const g = G(), n = K.o.kell = (K.o.kell || 0) + 1; kiik = 4; for (let i = 0; i < 3; i++) g.hiljem(i * 1.2, () => g.varu?.helid?.mangi('kell', g.P.p.x, g.P.p.z, .8)); g.say(g.P, ['BIMM... BAMM...', 'kostab Haapsallu välja', 'aitab küll'][(n - 1) % 3], 2.4); if (n == 1) g.add(100, 'lõid Ridala kella'); } });
      K.tegu({ id: 'ristid', x: -21, z: 0, r: 1.8, label: 'Vaata kiviriste', fn: () => { const g = G(), n = K.o.rist = (K.o.rist || 0) + 1; g.say(g.P, ['suured. ja rasked', 'seisnud kauem kui ükski opel'][(n - 1) % 2], 2.4); } });
      K.uks(-18.15, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.inimene({ x: -22, z: -6, a: -1.2, nimi: 'kellamees Jaan', pose: 'seisab', jutt: ['kirikul torni pole, kell elab eraldi', 'köit võib tõmmata. ühe korra', 'see kirik on vanem kui su suguvõsa jutud', 'lääneuks on lahti'], look: { top: 0x4a3a2a, hair: 0x8a8a8a, beard: 1, age: 64 } });
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 15, W: 6.6, h: 6, v: 2.4, vahe: true, vapid: true }), G = () => K.G;
        const memm = K.inimene({ x: 9.6, z: 3.4, a: -H2 - .3, nimi: 'memm Leida', pose: 'seisab', jutt: ['altar on aastast 1678', 'see puuvõre hoiab koori eraldi', 'vapid seintel on vanade härrade omad', 'istu pinki, keegi ei aja minema', 'ma pühin siin teisipäeviti'], look: { top: 0x4a3a5a, hair: 0xe0e0e0, glasses: 1, age: 77, female: 1 } });
        s.tegu('vapp', -2.55, 5, 'Vaata vappi', () => { const g = G(), n = K.o.vapp = (K.o.vapp || 0) + 1; g.say(g.P, ['kellegi perekonna logo', 'meie vapil oleks opel', 'ja Torjal viinapits. ei, parem mitte'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'uurisid vana vappi'); }, 1.3);
      } }
    }, tapp: []
  });
}
