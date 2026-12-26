// Karula national park visitor centre at Ähijärve: the park house (exhibition inside), the storehouse with the old farm things, the campfire ring and the map board. Frame: the yard, +z east-northeast.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi) => { const B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, K.mat(col), !!s);
    B(x0, -.2, z0, x1, 0, z1, porand); K.pind(x0, z0, x1, z1, 0); B(x0, h, z0, x1, h + .15, z1, lagi);
    B(x0 - .25, 0, z0 - .25, x1 + .25, h, z0, sein, 1); B(x0 - .25, 0, z1, x1 + .25, h, z1 + .25, sein, 1); B(x0 - .25, 0, z0, x0, h, z1, sein, 1); B(x1, 0, z0, x1 + .25, h, z1, sein, 1);
  };
  Koht({
    id: 'karula_keskus', nimi: 'Karula rahvuspargi keskus', x: 107300, z: 188500, a: 1.22, r: 45, kaugus: 500, etak: [524683, 513533], takso: [107346, 188496.5, -1.6],
    valis(K) {
      const { M, G, maa, B, katus, aken, silt, tegu, pink, puu } = LounaR3k(K), VA = 0xe4d6a8, VV = 0xf4f0e2, KA = 0x8a3a2a, KV = 0x8a847a;
      const y = maa(-8, -14), f = Math.max(y, maa(-10, -9)) + .14;
      for (const [x0, z0, x1, z1, h] of [[-15, -20, -.35, -9.6, 6], [-5, -9.8, -.3, -7.3, 6]]) { B(x0 - .08, y - 3, z0 - .08, x1 + .08, f, z1 + .08, KV); B(x0, f, z0, x1, y + h, z1, VA); K.takista(x0, y - 3, z0, x1, y + h, z1); B(x0 - .2, y + 3.05, z0 - .05, x1 + .05, y + 3.2, z1 + .05, VV); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .1, f, z - .1, x + .1, y + h, z + .1, VV); }
      katus(-15, -20, -.35, -9.6, y + 6, 3.2, KA, null, .6); katus(-5, -13, -.3, -7.3, y + 6, 2.4, KA, VA, .4);
      for (const h of [1, 3.9]) { for (const x of [-13.4, -7.2]) aken(x, -9.6, y + h, 1.1, 1.5, 0); for (const x of [-3.9, -1.5]) aken(x, -7.3, y + h, 1, 1.5, 0); for (const x of [-13, -9.5, -6, -2.4]) aken(x, -20, y + h, 1.1, 1.5, PI); for (const z of [-17.5, -13]) { aken(-15, z, y + h, 1.1, 1.5, -H2); aken(-.35, z, y + h, 1.1, 1.5, H2); } } aken(-10, -9.6, y + 3.9, 1.2, 1.5, 0, { kaar: 1 });
      B(-10.8, f, -9.62, -9.2, f + 2.45, -9.55, VV); B(-10.65, f, -9.56, -9.35, f + 2.3, -9.5, 0x4a5a34); B(-10.5, f + 1.3, -9.5, -9.5, f + 2.1, -9.48, 0x30404e);
      B(-11.4, f + 2.6, -9.7, -8.6, f + 2.75, -8.3, KA); for (const x of [-11.25, -8.75]) { B(x - .08, f, -8.5, x + .08, f + 2.6, -8.34, VV); K.ring(x, -8.42, .12, y - 1, f + 2); }
      { const g = maa(-10, -7.4), n = Math.max(1, Math.ceil((f - g) / .3)); B(-11.4, y - 1, -9.6, -8.6, f, -8.3, KV); K.pind(-11.4, -9.6, -8.6, -8.3, f); for (let i = 0; i < n; i++) { const t = f - (i + 1) * (f - g) / (n + 1), z0 = -8.3 + i * .4; B(-10.9, g - 1, z0, -9.1, t, z0 + .45, KV); K.pind(-10.9, z0, -9.1, z0 + .45, t); } }
      K.uks(-10, -9.45, 0, { to: 'naitus', label: 'Astu näitusele', w: 1.3, y: f });
      silt('KARULA RAHVUSPARK', 2.6, .36, -10, f + 3.05, -8.28, 0, '#2f4a2a', '#f4efdc');
      { const a = maa(10, 22.5), fa = Math.max(a, maa(4.4, 22.6)) + .12;
        B(4.9, a - 3, 17, 15.6, fa, 28, KV); B(5, fa, 17.1, 15.5, a + 2.9, 27.9, 0x9a948a); K.takista(5, a - 3, 17.1, 15.5, a + 2.9, 27.9); katus(5, 17.1, 15.5, 27.9, a + 2.9, 3.4, KA, 0x7a5a3a, .5);
        for (let i = 0; i < 46; i++) { const u = 17.4 + (i * 3.77 % 10), h = fa + .15 + (i * .61 % 2.3); B(4.975, h, u, 5.01, h + .24, u + .45, i % 2 ? 0x827c74 : 0xaaa296); B(4.9 + (i * 2.9 % 10.3), h, 27.89, 5.35 + (i * 2.9 % 10.3), h + .24, 27.93, i % 2 ? 0x827c74 : 0xaaa296); }
        B(4.93, fa, 21.8, 5, fa + 2.2, 23.4, 0x4a3420); B(4.9, fa, 22.57, 4.94, fa + 2.2, 22.63, 0x26211c); for (const z of [19, 26]) aken(5, z, fa + 1, .8, .8, -H2);
        const g = maa(3.8, 22.6); B(4, g - 1, 21.6, 5, fa, 23.6, KV); K.pind(4, 21.6, 5, 23.6, fa); if (fa - g > .42) { B(3.5, g - 1, 21.8, 4, (fa + g) / 2, 23.4, KV); K.pind(3.5, 21.8, 4, 23.4, (fa + g) / 2); }
        K.uks(4.85, 22.6, -H2, { to: 'ait', label: 'Astu aita', w: 1.4, y: fa }); silt('AIDA NÄITUS', 1.6, .3, 4.95, fa + 2.55, 22.6, -H2, '#efe6cc', '#3a2a18'); }
      { const x = -1, z = 9, g = maa(x, z); K.mesh(K.cyl(1, 1.05, .28, 10), M(KV), x, g + .1, z); K.mesh(K.cyl(.75, .75, .06, 10), M(0x2a241e), x, g + .26, z); for (let i = 0; i < 4; i++) { const m = K.mesh(new T.CylinderGeometry(.09, .09, 1, 6), M(0x6a4a2a), x, g + .36, z); m.rotation.set(H2, i * .8, 0, 'YXZ'); }
        const tuli = K.mesh(new T.ConeGeometry(.3, .8, 7), new T.MeshBasicMaterial({ color: 0xff8a20 }), x, g + .7, z); K.lahti(tuli); tuli.visible = !!K.o.loke; K.tick((dt, t) => { tuli.visible = !!K.o.loke; tuli.scale.y = 1 + Math.sin(t * 8) * .15; });
        K.ring(x, z, 1.05, g - .5, g + .8);
        tegu('loke', x, z + 1.7, maa(x, z + 1.7), 'Süüta lõke', ['põleb. ametlik lõkkekoht', 'vorsti pole. ainult tuli', 'suits tuleb alati minu poole'], 40, 'tegid Ähijärvel lõket', () => { K.o.loke = 1; });
        for (const [px, pz, a] of [[-3.6, 9, H2], [1.6, 9, -H2], [-1, 6.4, 0]]) pink(px, pz, a); }
      { const x = -9, z = 4, g = maa(x, z); for (const s of [-1, 1]) B(x + s * 1.1 - .06, g - .3, z - .06, x + s * 1.1 + .06, g + 2, z + .06, 0x5a4030); K.takista(x - 1.2, g - .5, z - .1, x + 1.2, g + 2, z + .1);
        silt('MATKARAJAD · OLED SIIN', 2.3, .4, x, g + 1.75, z + .08, 0, '#2f4a2a', '#f4efdc'); B(x - 1.1, g + .7, z - .03, x + 1.1, g + 1.5, z + .03, 0xe8e0c4); for (const [px, py, w, h, c] of [[-.6, .95, .5, .35, 0x5a8acc], [.1, 1.1, .7, .3, 0x6a9a4a], [.7, .85, .35, .4, 0x5a8acc]]) B(x + px - w / 2, g + py - h / 2, z + .035, x + px + w / 2, g + py + h / 2, z + .04, c); B(x - .06, g + 1.02, z + .045, x + .06, g + 1.14, z + .05, 0xc03020);
        tegu('kaart', x, z + 1.3, maa(x, z + 1.3), 'Uuri kaarti', ['Ähijärv on sealpool', 'pikk rada on 36 km. ei', 'lasterada 400 meetrit. see on minu'], 20, 'uurisid Karula matkakaarti'); }
      const m = K.inimene({ x: -6, z: -4, y: maa(-6, -4), a: .4, nimi: 'loodusgiid Triin', pose: 'seisab', jutt: ['kuplid on jääaja töö', 'näitus on majas, rehad on aidas', 'konna ei musita', 'metsas räägi vaiksemalt. ka sina'], look: { top: 0x3a6a3a, hair: 0x8a5a2a, age: 31, female: 1 } });
      tegu('linnud', -15, 6, maa(-15, 6), 'Kuula järve poolt', ['kurg karjub. või onu', 'konnad peavad koosolekut', 'vaikus. kahtlane'], 20, 'kuulasid Ähijärve hääli');
      for (const [x, z] of [[-20, -16], [-22, -3], [-18, 14], [-8, 20], [5, -18], [14, 2], [18, 14], [-4, -27], [-24, 9]]) puu(x, z, 6 + Math.abs(x % 4), x % 2 ? 0x3f7a38 : 0x2f5a30);
    },
    sees: {
      naitus: { h: 3, valgus: { taevas: 0xfff4e0, maa: 0x8a7a62 }, tee(K) {
        const { M, silt, tegu } = LounaR3k(K), B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, M(col), !!s);
        tuba(K, -14.7, -19.7, -.65, -9.6, 3, 0xe8e0c8, 0x8a6a44, 0xd8ccae);
        for (const x of [-13, -9.5, -6, -2.4]) { B(x - .6, 1, -19.69, x + .6, 2.4, -19.66, 0x8ab8d8); B(x - .03, 1, -19.66, x + .03, 2.4, -19.64, 0xf4f0e2); }
        B(-9.4, .0, -17.2, -5.8, .7, -14.8, 0x6a5238, 1); B(-9.3, .7, -17.1, -5.9, .74, -14.9, 0x6a9a4a);
        for (const [x, z, r] of [[-8.6, -16.4, .55], [-7.4, -15.6, .7], [-6.6, -16.5, .45], [-8.7, -15.3, .35]]) K.mesh(new T.SphereGeometry(r, 10, 6, 0, PI * 2, 0, H2), M(0x4a7a34), x, .73, z).scale.y = .6; K.mesh(K.cyl(.45, .45, .02, 14), M(0x4a7ac0), -7.6, .75, -16.6).scale.x = 1.5;
        silt('KUPPELMAASTIK', 1.6, .26, -7.6, .5, -14.77, 0);
        const loom = (x, z, c, k, a) => { B(x - .5, 0, z - .35, x + .5, .6, z + .35, 0x7a6a52, 1); K.mesh(K.sph(.24 * k, 8, 6), M(c), x, .6 + .2 * k, z).scale.set(1.4, 1, 1); K.mesh(K.sph(.15 * k, 8, 6), M(c), x + .33 * k, .6 + .4 * k, z); for (const s of [-1, 1]) K.mesh(new T.ConeGeometry(.05 * k, .14 * k, 5), M(c), x + .33 * k, .6 + .57 * k, z + s * .08 * k); };
        loom(-13.8, -18.8, 0x3a3430, 1.5); loom(-11.6, -19, 0x9a6a3a, 1); loom(-4.2, -19, 0x8a8a88, 1.1);
        B(-14.69, .9, -15.5, -14.66, 2.3, -12.5, 0x2f4a2a); silt('METS · SOO · JÄRV · INIMENE', 2.6, .4, -14.65, 2, -14, H2, '#2f4a2a', '#f4efdc');
        K.asi('laud', -3, -12, 0, { w: 1.6, d: .7 }); K.asi('tool', -3, -13.1, 0); K.iste(-3, -13.1, 0, { h: .48 });
        for (const z of [-16.5, -15.5]) K.asi('taburet', -3, z, 0);
        K.inimene({ x: -2.2, z: -11, a: 2.8, nimi: 'keskuse Mart', pose: 'seisab', jutt: ['pargis on üle 30 järve', 'must-toonekurg käib vahel. meil pole pilti', 'flaier on tasuta, võta üks', 'prügi vii koju kaasa'], look: { top: 0x3a5a3a, hair: 0x5a4a3a, age: 44, glasses: 1 } });
        tegu('makett', -7.6, -13.9, 0, 'Näpi maketti', ['need kuplid on nagu keegi teab mis', 'järv jäi sõrme külge', 'otsisin Opelit. pole'], 30, 'näppisid Karula maketti');
        tegu('karu', -13.5, -17.6, 0, 'Vaata loomi', ['see siga vaatab mind', 'rebane naerab. minu üle', 'topis on rahulikum kui mina'], 20, 'vaatasid pargi loomi');
        tegu('heli', -10.6, -13, 0, 'Vajuta häälenuppu', ['HUUU. öökull', 'krooks. konn või Torja', 'vaikus. see oli siil'], 20, 'vajutasid kõiki nuppe', () => heli(K, 'klirin'));
        tegu('tee_', -3.9, -11.3, 0, 'Joo taimeteed', ['maitseb nagu niit', 'soe. peaaegu terve', 'pärn ja midagi veel. ära küsi'], 20, 'jõid rahvuspargi teed', g => g.fx?.('gulp'));
        K.uks(-10, -9.6, PI, { to: null, label: 'Mine õue', w: 1.3 });
      } },
      ait: { h: 2.7, valgus: { taevas: 0xffe8c0, maa: 0x6a5844 }, tee(K) {
        const { M, silt, tegu } = LounaR3k(K), B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, M(col), !!s);
        tuba(K, 5.25, 17.35, 15.25, 27.65, 2.7, 0x8a847a, 0x8a6a48, 0x5a4430); for (const x of [8.5, 12]) B(x, 2.45, 17.35, x + .2, 2.7, 27.65, 0x3e2c1c);
        for (let i = 0; i < 4; i++) { const z = 18.2 + i * .9; B(13.9, 0, z, 15.25, .9, z + .75, 0x8a6a40, 1); B(14, .9, z + .08, 15.15, .94, z + .67, [0xd8c070, 0xc8a860, 0xb89a50, 0x9a8a60][i]); }
        B(8, 0, 26.7, 11, .12, 27.65, 0x7a5a38); for (const x of [8.4, 10.6]) B(x, 0, 27.4, x + .1, 1.7, 27.5, 0x6a4a2a); B(8.4, 1.2, 27.42, 10.7, 1.3, 27.48, 0x6a4a2a); B(8.5, .7, 27.35, 10.6, 1.65, 27.4, 0xd8d0b8); K.takista(8, 0, 26.7, 11, 1.7, 27.65);
        for (const x of [7, 8.3]) { K.mesh(K.cyl(.3, .26, .8, 12), M(0x8a6a40), x, .4, 17.9); K.ring(x, 17.9, .32, 0, 1); }
        const vokk = K.mesh(new T.TorusGeometry(.42, .04, 6, 18), M(0x6a4a2a), 13.6, .75, 26.5); B(13.2, 0, 26.3, 14.2, .35, 26.7, 0x6a4a2a, 1); K.lahti(vokk); let p = 0; K.tick(dt => { p = Math.max(0, p - dt); vokk.rotation.z += p * dt * 2; });
        silt('KÜLAELU SADA AASTAT TAGASI', 3, .36, 10, 2.15, 17.37, 0, '#efe6cc', '#3a2a18');
        tegu('salv', 13.2, 20, 0, 'Sorista vilja', ['rukis. leib tulevikus', 'käsi kadus salve ära', 'hiir vaatas vastu'], 20, 'soristasid aida vilja');
        tegu('vokk', 13, 25.6, 0, 'Aja vokki', ['urr. lõnga ei tule', 'vanaema oleks löönud', 'jalg väsis enne ratast'], 30, 'ajasid aidas vokki', () => { p = 4; heli(K, 'sammud'); });
        tegu('teljed', 9.5, 25.8, 0, 'Koo kaltsuvaipa', ['üks triip valmis. kolm tundi', 'vana särk läks vaiba sisse', 'kudusin sõrme kinni'], 30, 'kudusid kaltsuvaipa');
        K.uks(5.25, 22.6, H2, { to: null, label: 'Mine õue', w: 1.4 });
      } }
    }, tapp: []
  });
}
