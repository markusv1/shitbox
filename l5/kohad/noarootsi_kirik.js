// Noarootsi Püha Katariina kirik in Hosby: whitewashed nave and straight chancel under a red plank roof, slender west tower, west chapel; inside wooden pillars, flat ceiling, round arch, a ship on a string. Frame: +z west (the door), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -70182, Z = 43565, VA = 0xf2efe6, KAT = 0x8e3828, KAT2 = 0x7a2e22, PUU = 0x8a6440, TU = 0x3c2a1c, KI = 0x9c968a, KL = 0x3e5266;
  const keha = (K, P, lahe) => {
    const L = LAAS_K, karp = (x0, z0, x1, z1, h) => { P.kast(VA, x0, -1.2, z0, x1, h, z1); if (lahe) P.kast(KI, x0 - .08, -1.2, z0 - .08, x1 + .08, .4, z1 + .08); };
    karp(-8.5, -10.5, 8.5, 13, 5.8); karp(-7.3, -18, 5, -10.5, 5.2); karp(-3.8, 13, 5.8, 18.4, 3.8); karp(-10, -15.5, -7.3, -10.8, 3);
    L.katus(P, -8.5, -10.5, 8.5, 13, 5.8, 12.6, KAT, VA, .5); L.katus(P, -7.3, -18, 5, -10.5, 5.2, 10, KAT2, VA, .35); L.katus(P, -3.8, 13, 5.8, 18.4, 3.8, 6.8, KAT, VA, .3); L.katus(P, -10, -15.5, -7.3, -10.8, 3, 4.3, KAT2, VA, .2);
    // the slender tower, partly inside the nave
    P.kast(VA, -1.8, 5.8, 7.4, 3.8, 19, 13); P.kast(KI, -1.95, 18.7, 7.25, 3.95, 19.1, 13.15);
    P.toru(KAT, 1, 19.1, 10.2, 4.1, 2.2, 2, 4, PI / 4); P.toru(KAT2, 1, 21.1, 10.2, 2.2, .12, 10, 8, PI / 8);
    P.kast(0x33333a, .93, 31, 10.13, 1.07, 33, 10.27); P.kast(0x33333a, .5, 32.2, 10.14, 1.5, 32.36, 10.26);
    for (const [x, z, a] of [[1, 13, 0], [1, 7.4, PI], [3.8, 10.2, H2], [-1.8, 10.2, -H2]]) L.kaar(P, TU, x, 15.4, z, a, 1.1, 2.2, .05, .55);
  };
  Koht({
    id: 'noarootsi_kirik', nimi: 'Noarootsi kirik', x: X, z: Z, a: -1.536, r: 42, kaugus: 600, etak: [22662], takso: [-70213, 43560, 0],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K); keha(K, P, 1);
      for (const z of [-6, 0, 6]) for (const s of [-1, 1]) L.aken(P, s * 8.5, 1.7, z, s * H2, 1.2, 2.7, KI, KL);
      for (const s of [-1, 1]) L.aken(P, s < 0 ? -7.3 : 5, 1.6, -13.5 + s, s * H2, 1, 2.3, KI, KL);
      L.aken(P, -1.2, 1.6, -18, PI, 1.4, 2.8, KI, KL);
      L.kaar(P, KI, 1, 0, 18.4, 0, 2.1, 3, .04, .8); L.kaar(P, TU, 1, 0, 18.4, 0, 1.7, 2.75, .08, .7); P.kast(0x22160e, .96, 0, 18.45, 1.04, 2.3, 18.5);
      P.kast(KI, -.3, -.8, 18.4, 2.3, .06, 19.4);
      K.takista(-8.5, -3, -10.5, 8.5, 9, 13); K.takista(-7.3, -3, -18, 5, 9, -10.5); K.takista(-3.8, -3, 13, 5.8, 7, 18.4); K.takista(-10, -3, -15.5, -7.3, 5, -10.8);
      P.lopp(); K.uks(1, 18.45, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      LAAS.tegu(K, 'torn', 4.5, 20, 'Vaata torni', () => LAAS.ytle(K, 'torn', ['sale poiss. mitte nagu meie Kerb', 'punane katus, valged seinad', 'kael jäi kangeks']));
    },
    kauge(K) { World.ground(X, Z); const P = LAAS_K.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 6, valgus: { taevas: 0xfff4e4, maa: 0x8a7a66 }, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xf1ede2, { emissive: 0x24221e });
        const nel = (m, a, b, c, d, n) => P.nel(m, a, b, c, d, n), tk = (x0, z0, x1, z1, h = 5) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-8, -10.8, 8, 12.4, 0); K.pind(-6.5, -17.4, 4.5, -10, 0);
        for (let i = 0; i < 16; i++) nel(i % 2 ? 0x8d6b48 : 0x826240, [-8 + i, 0, 12.4], [-7 + i, 0, 12.4], [-7 + i, 0, -10.3], [-8 + i, 0, -10.3], [0, 1, 0]);
        nel(0xb4ac9c, [-6.5, .003, -10.3], [4.5, .003, -10.3], [4.5, .003, -17.4], [-6.5, .003, -17.4], [0, 1, 0]);
        nel(0x8f2e2c, [-1.8, .012, 12], [-.2, .012, 12], [-.2, .012, -15], [-1.8, .012, -15], [0, 1, 0]);
        // walls
        nel(SE, [-8, 0, 12.4], [8, 0, 12.4], [8, 6, 12.4], [-8, 6, 12.4], [0, 0, -1]); tk(-8.5, 12.4, 8.5, 13);
        for (const s of [-1, 1]) { nel(SE, [s * 8, 0, -10], [s * 8, 0, 12.4], [s * 8, 6, 12.4], [s * 8, 6, -10], [-s, 0, 0]); tk(s < 0 ? -8.5 : 8, -10.5, s < 0 ? -8 : 8.5, 12.4); for (const z of [-6, 0, 6]) L.aken(P, s * 7.98, 1.7, z, -s * H2, 1.2, 2.7, KI, K.mat(0xbcd8ee, { emissive: 0x556a80 })); }
        // the wall with the wide round arch
        L.sein(K, P, 'x', -10.3, -8, 8, 6, { t: .5, m: SE, aken: [[-1, 7.4, 0, 3.2, 2.2]], samm: 2 });
        for (const [x, s] of [[-6.5, 1], [4.5, -1]]) { nel(SE, [x, 0, -17.4], [x, 0, -10.5], [x, 6, -10.5], [x, 6, -17.4], [s, 0, 0]); tk(x - (s > 0 ? .5 : 0), -17.4, x + (s < 0 ? .5 : 0), -10.5); }
        nel(SE, [-6.5, 0, -17.4], [4.5, 0, -17.4], [4.5, 6, -17.4], [-6.5, 6, -17.4], [0, 0, 1]); tk(-6.5, -18, 4.5, -17.4);
        nel(0xd8c8a4, [-8, 6, -17.4], [8, 6, -17.4], [8, 6, 12.4], [-8, 6, 12.4], [0, -1, 0]);
        for (let z = -8; z < 12; z += 3.2) P.kast(PUU, -8, 5.75, z - .12, 8, 6, z + .12);
        // two rows of wooden pillars make three aisles
        for (const x of [-4.6, 3.6]) { P.kast(PUU, x - .18, 5.5, -10, x + .18, 5.75, 12.4); for (const z of [-4.8, 1.6, 8]) { P.kast(PUU, x - .2, 0, z - .2, x + .2, 5.5, z + .2); P.kast(TU, x - .26, 0, z - .26, x + .26, .25, z + .26); K.ring(x, z, .28, 0, 5.5); } }
        L.aken(P, -1, 1.9, -17.38, 0, 1, 2.6, 0xc8a24a, 0x2a3152);
        // altar: table, cloth, the painting of the prayer in the garden
        P.kast(0xf4f1e8, -2.4, 0, -16.9, .4, 1.05, -16.1); P.kast(0x7a2a30, -1.4, .3, -16.11, -.6, 1.06, -16.08); tk(-2.4, -17.4, .4, -16.1, 1.2);
        P.kast(TU, -2.3, 1.05, -17.38, .3, 1.5, -17.2); L.kaar(P, 0xe8e2d0, -1, 2.6, -17.38, 0, .4, .9, .1, .2); P.toru(0xd8b090, -1, 3.5, -17.25, .13, .13, .25, 6);
        for (const x of [-2, 0]) { P.toru(0xc8a24a, x, 1.05, -16.5, .09, .04, .35, 6); P.toru(0xfff2c8, x, 1.4, -16.5, .03, .02, .22, 5); }
        // baroque pulpit by the arch, its sounding board
        { const x = -5.9, z = -8.9; P.toru(TU, x, 0, z, .3, .22, 1.3, 6); P.toru(0x6a3a24, x, 1.3, z, .75, .85, 1, 6); P.toru(0xc8a24a, x, 2.3, z, .9, .9, .08, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6; P.toru(0xc8a24a, x + Math.sin(a) * .8, 1.3, z + Math.cos(a) * .8, .05, .05, 1, 5); } P.toru(0x6a3a24, x, 3.9, z, 1, 1, .15, 6); P.toru(0xc8a24a, x, 4.05, z, .6, .05, .5, 6); K.ring(x, z, .9, 0, 4); }
        // stone font near the south door, the door painted beside it
        { const x = 6, z = 4.5; P.toru(KI, x, 0, z, .4, .2, .7, 8); P.toru(KI, x, .7, z, .2, .55, .45, 8); P.toru(0x6a8aa0, x, 1.152, z, .47, .47, .01, 8); K.ring(x, z, .55, 0, 1.3); }
        L.kaar(P, TU, 7.97, 0, 3, -H2, 1.4, 2.5, .03, .5);
        L.kaar(P, TU, 1, 0, 12.39, PI, 1.7, 2.75, .03, .7); K.uks(1, 12.3, PI, { to: null, label: 'Mine välja', w: 1.8 });
        const pk = []; for (const x of [-2.9, 1.9]) for (let i = 0; i < 8; i++) pk.push([x, -6.6 + i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 2.2, col: 0x9a7248 });
        for (const [x, z] of [[1.9, -4.7], [-2.9, -2.8], [1.9, 4.8]]) K.iste(x, z, PI, { h: .45 });
        K.asi('orel', -6.6, 10, H2);
        // the ship hangs under the ceiling
        const laev = new T.Group(), q = (geo, c, x, y, z) => { K.mesh(geo, K.mat(c), x, y, z); laev.add(K.g.children[K.g.children.length - 1]); };
        q(new T.BoxGeometry(.4, .3, 1.5), 0x5a3422, 0, 0, 0); q(new T.BoxGeometry(.06, 1.2, .06), TU, 0, .7, 0); q(new T.BoxGeometry(.7, .6, .03), 0xf4eede, 0, .85, .05); q(new T.BoxGeometry(.02, 1.4, .02), TU, 0, 2, 0); q(new T.BoxGeometry(.2, .2, .4), 0x8e3828, 0, .2, -.6);
        laev.position.set(-1, 3.4, -2); K.g.add(laev); K.lahti(laev);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(5.6, 1.22, -8.6); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        P.kast(0x2c2c30, 5.55, 0, -8.65, 5.65, 1, -8.55); P.kast(0x2c2c30, 5.2, 1, -8.9, 6, 1.05, -8.3); P.toru(0xf4eede, 5.6, 1.05, -8.6, .03, .03, .12, 5); tk(5.2, -8.9, 6, -8.3, 1.2);
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); laev.rotation.z = Math.sin(t * 2) * .12 * Math.min(1, kiik / 2); if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        const hool = K.inimene({ x: 2.8, z: -12, a: -.2, nimi: 'kirikuema Ingrid', pose: 'seisab', jutt: ['hej. see tähendab tere', 'siin lauldi enne rootsi keeles', 'katus on laudadest, punane nagu Rootsis', 'kantsel on vanem kui su vanavanaema', 'laeva kinkisid meremehed. ära puhu'], look: { top: 0x2f4a6a, hair: 0xd8d0c0, female: 1, age: 66 } });
        P.lopp(); K.valgus(0, 5, 0, 0xfff0d4, 11, 22); K.valgus(-1, 4, -14, 0xffe6bc, 8, 12);
        LAAS.tegu(K, 'laev', 0, -2, 'Vaata laevukest', () => { kiik = 4; if (LAAS.ytle(K, 'laev', ['väike laev suure õnne jaoks', 'Boge tahaks sellega Rootsi', 'sellel on rohkem purjesid kui Opelil uksi']) == 1) G().add(60, 'vaatasid kirikulaeva'); }, { r: 1.3 });
        LAAS.tegu(K, 'kuunal', 5, -8, 'Süüta küünal', () => { leek.visible = true; G().say(G().P, K.pick(['poiste eest', 'et Opel koju jõuaks', 'et keegi täna ei kukuks']), 2.4); if (!o.kuunal) { o.kuunal = 1; G().add(50, 'süütasid küünla'); } }, { r: 1.4 });
        LAAS.tegu(K, 'laul', -5.2, 9.5, 'Mängi orelit', () => { const g = G(); for (const s of [0, 1.4, 2.8]) g.hiljem(s, () => g.varu.helid?.mangi('orel', g.P.p.x, g.P.p.z, .7)); g.say(g.P, 'DUUUM', 1.6); g.hiljem(3.4, () => g.say(hool, K.pick(['tasa, aga südamest', 'bra. see tähendab hästi', 'järgmine kord kahe käega']), 2.4)); if (!o.orel) { o.orel = 1; g.add(80, 'mängisid Noarootsi orelit'); } }, { r: 1.5 });
      } }
    }, tapp: []
  });
}
