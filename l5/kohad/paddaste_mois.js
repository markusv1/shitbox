// Pädaste manor, a fine seaside hotel: the house stays, behind its door a dining room with candles where a posh dinner is served course by course.
{
  const PI = Math.PI;
  Koht({
    id: 'paddaste_mois', nimi: 'Pädaste mõis', x: -83871.6, z: 97744.4, a: 38 * PI / 180, r: 34, kaugus: 400, etak: [172119], jata: true, takso: [-83856.8, 97763.3, 38 * PI / 180],
    valis(K) {
      const S = LaasSaare(K);
      // the sign on its own posts in front: on the wall the columns of the portico would cut it
      { const x = -9, z = 21.5, yp = S.maa(x, z); for (const u of [-1.1, 1.1]) { S.toru(x + u, yp - .3, z - .06, .06, .06, 2.1, 0x3a2a1c, 6); K.ring(x + u, z - .06, .1, yp - .5, yp + 1.8); } S.silt('PÄDASTE MÕIS\nhotell mere ääres', 2.6, .75, x, yp + 1.45, z + .01, 0, { bg: '#20302c', fg: '#eadfb8' }); }
      K.uks(-5.3, 17.75, 0, { to: 'saal', label: 'Astu mõisa', w: 1.8 });
      for (const x of [-7.4, -3.2]) { const y = S.maa(x, 18.6); S.toru(x, y - .1, 18.5, .22, .32, .6, 0x8a8478); K.mesh(new THREE.IcosahedronGeometry(.34, 1), K.mat(0x3f6a34), x, y + .8, 18.5); K.ring(x, 18.5, .36, y - .5, y + 1.2); }
      const y = S.maa(-1.4, 19.5);
      const uksehoidja = K.inimene({ x: -1.4, z: 19, y, a: -.3, nimi: 'uksehoidja Kristjan', pose: 'seisab', jutt: ['tere tulemast, kingad pühi puhtaks', 'meri on sealpool, vaade hinna sees', 'auto? see seal v. parkisin puu taha', 'õhtusöök on saalis, ärge jookske'], look: { top: 0x1c2430, hair: 0x3a2a1c, age: 34 } });
      S.lopp();
    },
    sees: {
      saal: { h: 4.2, valgus: { taevas: 0xfff0d8, maa: 0x5a4838 }, tee(K) {
        const T = THREE, S = LaasSaare(K), G = () => K.G, x0 = -10, x1 = 6;
        S.tuba(x0, x1, 4, 17.6, 4.1, -5.3, 0x6a482e, 0x2f4a46);
        S.kast(x0, 0, 4, x1, 1, 4.04, 0xe8e0cc); S.kast(x0, 0, 4, x0 + .04, 1, 17.6, 0xe8e0cc); S.kast(x1 - .04, 0, 4, x1, 1, 17.6, 0xe8e0cc);
        S.kast(-6.4, 0, 8, -4.2, .02, 17, 0x7a2a2a);
        // windows to the sea
        for (const z of [6.4, 10, 13.6]) { S.kast(x1 - .08, .9, z - .75, x1 - .04, 3.3, z + .75, 0xe8e0cc); S.kast(x1 - .1, 1, z - .65, x1 - .08, 2.1, z + .65, 0x3c6a8a); S.kast(x1 - .1, 2.1, z - .65, x1 - .08, 3.2, z + .65, 0xb8d4e8); S.kast(x1 - .12, 1, z - .04, x1 - .1, 3.2, z + .04, 0xe8e0cc); for (const s of [-1, 1]) S.kast(x1 - .2, .2, z + s * .95 - .15, x1 - .1, 3.5, z + s * .95 + .15, 0x8a2f34); }
        K.asi('kamin', -2, 4.35, 0); S.silt('vana härra\nkes siin elas', .9, .9, -2, 2.6, 4.06, 0, { bg: '#8a6a3a', fg: '#2a1a0a' });
        K.asi('kroonlyhter', -2, 11, 0, { y: 3 }); K.valgus(-2, 3, 11, 0xffd8a0, 6, 12);
        const laud = (x, z) => { S.toru(x, 0, z, .3, .1, .72, 0x3a2a1c); S.toru(x, .72, z, .75, .75, .05, 0xf6f4ee, 14); S.toru(x, .77, z, .03, .03, .28, 0xf4ecd0); K.mesh(new T.ConeGeometry(.035, .1, 6), new T.MeshBasicMaterial({ color: 0xffc040 }), x, 1.1, z); K.ring(x, z, .75, 0, 1); K.asi('tool', x, z - 1.05, 0); K.asi('tool', x, z + 1.05, PI); };
        for (const [x, z] of [[-7.8, 7], [2.6, 7], [2.6, 13.4], [-7.8, 12.4], [-1, 10]]) laud(x, z);
        K.inimene({ x: 2.6, z: 14.45, a: PI, nimi: 'proua Leelo', pose: 'istub', jutt: ['ma tulin nädalaks, olen kuu', 'see vaht on supi peal meelega', 'kahvleid on kuus, julgust'], look: { woman: true, top: 0x5a3a6a, hair: 0xd8d4cc, age: 68 } });
        const kelner = K.inimene({ x: -4, z: 6, a: .3, nimi: 'kelner Joonas', pose: 'seisab', jutt: ['istuge lauda, ma toon', 'väike portsjon on suur kunst', 'leib on oma ahjust', 'jootraha võib ka naeratusega. aga ärge'], look: { top: 0x14161c, hair: 0x2a1c14, age: 27 } });
        // the dinner: one seat, the plate changes with every course
        K.iste(-1, 8.95, 0, { h: .46 });
        const toit = new T.Group(); toit.position.set(-1, .79, 9.55); K.g.add(toit); K.lahti(toit);
        const v = (geo, c, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: c })); m.position.set(x, y, z); toit.add(m); return m; };
        v(new T.CylinderGeometry(.2, .16, .025, 16), 0xffffff, 0, .01);
        const roog = [v(new T.SphereGeometry(.045, 8, 6), 0x6aa040, 0, .06), v(new T.CylinderGeometry(.1, .08, .04, 12), 0xd87830, 0, .045), v(new T.BoxGeometry(.13, .05, .08), 0x8a4a32, 0, .05), v(new T.ConeGeometry(.06, .11, 8), 0xc8306a, 0, .08)];
        const naita = i => roog.forEach((m, j) => m.visible = i == j);
        naita(-1);
        const KAIK = [['üks hernes. kunstiteos', 'amuse bouche'], ['kõrvitsasupp, vahuga', 'supp'], ['lambaliha oma saarelt', 'praad'], ['astelpaju, lill peal', 'magustoit']];
        let jarg = 0, ootel = 0;
        const istub = () => { const p = G().P; return !!p.sc?.iste && Math.hypot(p.sc.x - G().koht(K, -1, 8.95, 0).x, p.sc.z - G().koht(K, -1, 8.95, 0).z) < .6; };
        K.tegu({ id: 'telli', x: -1, z: 9.3, r: 1.6, sc: 1, label: 'Telli õhtusöök, 45 €', on: () => istub() && !jarg, fn: () => { if (!S.ost(45, kelner)) return; jarg = 1; naita(0); G().say(kelner, KAIK[0][1] + ', head isu', 2.2); } });
        K.tegu({ id: 'soo', x: -1, z: 9.3, r: 1.6, sc: 1, label: () => 'Söö ' + ['amuse bouche', 'suppi', 'praadi', 'magustoitu'][jarg - 1], on: () => istub() && jarg > 0 && ootel <= 0, fn: () => { G().fx('gulp'); G().say(G().P, KAIK[jarg - 1][0], 2.2); naita(-1); ootel = 1.6; } });
        K.tick(dt => { if (ootel > 0 && (ootel -= dt) <= 0) { if (jarg < 4) { naita(jarg); G().say(kelner, KAIK[jarg][1], 2); jarg++; } else { jarg = 0; G().say(kelner, 'kas maitses v', 2.2); S.korra('dinner', 150, 'sõid mõisas neljakäigulise õhtusöögi'); } } });
        S.lopp();
      } }
    }, tapp: []
  });
}
