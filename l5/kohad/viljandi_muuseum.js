// Viljandi muuseum in the old pharmacy by Laidoneri plats: the house stays, with its sign, a millstone and banners; inside the county's story with a castle model and a threshing barn room. Frame: the front door, +z out to the square.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0x6a4426, KIVI = 0x8d8a82, VALGE = 0xf2eee0;
  Koht({
    id: 'viljandi_muuseum', nimi: 'Viljandi muuseum', x: 51626.1, z: 117705.9, a: -.341, r: 26, kaugus: 300, etak: [218881], jata: true, takso: [51628, 117712, 1.2],
    valis(K) {
      const V = Vil2(K), { B } = V;
      for (const [x, col] of [[-7, 0x8a2a22], [-2.6, 0x1d4a7a]]) { B(x - .45, 1.1, .08, x + .45, 3.4, .14, col); V.silt(x < -5 ? 'AJALUGU' : 'REHETARE', .85, .3, x, 2.9, .16, 0, { bg: '#f2eee0', fg: '#2a1c14' }); }
      K.mesh(new T.CylinderGeometry(.6, .6, .25, 14), V.c(KIVI), 5.2, .6, .5).rotation.x = H2; K.mesh(new T.CylinderGeometry(.12, .12, .28, 8), V.c(0x3a3630), 5.2, .6, .5).rotation.x = H2; K.takista(4.6, 0, .3, 5.8, 1.2, .7);
      K.uks(-4.8, .15, 0, { to: 'ajalugu', label: 'Mine muuseumi', w: 1.6 });
      for (const [i, x, z] of [[1, 8.6, -12], [2, 8.9, -33.8], [3, 10.9, -15.1]]) V.tegu('tagauks' + i, x, z, 'Koputa uksele', () => V.ytle(null, 'lukus. töötajatele', 'kop kop. vaikus', 'see pole muuseumi uks, see on tagauks'), { r: 1.1, y: V.maa(x, z) });
      V.tegu('kivi', 5.2, 1.5, 'Veereta veskikivi', () => V.ytle(null, 'ei liigu. see on muuseum', 'selg ütles ei', 'keegi on selle siia tassinud. mitte mina'));
    },
    sees: {
      ajalugu: {
        h: 3.6, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-6, -9, 6, 0, 3.6, 0xe8ddc2, 0x8a6038);
          B(-1.6, 0, -5.6, 1.6, .75, -3.4, PUIT, true); B(-1.5, .75, -5.5, 1.5, .8, -3.5, 0x6a8a4a);
          for (const [x, z] of [[-1, -5], [1, -5], [-1, -4], [1, -4]]) K.mesh(new T.CylinderGeometry(.16, .18, .55, 8), V.c(0xa85a3c), x, 1.07, z), K.mesh(new T.ConeGeometry(.22, .25, 8), V.c(0x7a2a22), x, 1.47, z);
          B(-1, .8, -5.08, 1, 1.12, -4.92, 0xa85a3c); B(-1, .8, -4.08, 1, 1.12, -3.92, 0xa85a3c); B(-1.08, .8, -5, -.92, 1.12, -4, 0xa85a3c); B(.92, .8, -5, 1.08, 1.12, -4, 0xa85a3c);
          V.silt('VILJANDI ORDULINNUS', 1.8, .22, 0, .62, -3.38, 0, { bg: '#f2eee0', fg: '#3a2a1c' });
          V.tegu('makett', 0, -2.7, 'Uuri linnuse maketti', () => { V.ytle(null, 'nii ta oli. enne kui vajus', 'ühtegi autot sees pole', 'torne oli rohkem kui sul hambaid'); if (!o.makett) { o.makett = 1; G().add(30, 'uurisid Viljandi linnuse maketti'); } });
          for (const x of [-4.4, 4.4]) { B(x - .9, 0, -8.8, x + .9, .9, -8, PUIT, true); B(x - .85, .9, -8.75, x + .85, .93, -8.05, 0x8a2a22); }
          for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(.12, .35, 4), V.c(0x6a6a66), -4.9 + i * .5, 1.02, -8.4).rotation.z = H2;
          for (let i = 0; i < 5; i++) K.mesh(new T.TorusGeometry(.09, .025, 6, 10), V.c(0xc8b060), 3.8 + i * .3, .96, -8.4).rotation.x = H2;
          V.tegu('kirves', -4.4, -7.2, 'Vaata kivikirvest', () => V.ytle(null, 'kolm tuhat aastat vana', 'sama terav kui mina hommikul', 'silt ütleb ära katsu. ei katsu'));
          V.tegu('soled', 4.4, -7.2, 'Vaata sõlgesid', () => V.ytle(null, 'mulkidel oli raha', 'sõlg suurem kui mu rahakott', 'klaas on lukus. kahjuks'));
          for (const x of [-2, 0, 2]) { B(x - .65, 1.4, -8.99, x + .65, 2.6, -8.95, 0x3a2a1c); B(x - .55, 1.5, -8.95, x + .55, 2.5, -8.93, [0xc8b890, 0x9ab0b8, 0xb8a078][(x + 2) / 2]); }
          B(3.6, 0, -2.4, 5.4, 1.05, -1.7, PUIT, true);
          const tadi = K.inimene({ x: 4.5, z: -2.9, a: 0, pose: 'tootab', nimi: 'piletitädi Virve', look: { age: 66, woman: true, hair: 0xc8c4c0, top: 0x5a3a5a, glasses: 1 }, jutt: ['pilet on ja näpud taskus', 'sussid jalga, põrand on vana', 'siin oli enne apteek. rohtu enam ei saa', 'maakonna lugu mahub kahte tuppa'] });
          V.tegu('pilet', 4.5, -.9, 'Osta pilet 4 €', () => { const g = G(); if (o.pilet) return g.say(tadi, 'sul juba on'); if (!g.maksa(4)) return g.say(tadi, 'sõbrahind on ka neli'); o.pilet = 1; g.add(60, 'ostsid muuseumipileti. ise'); g.say(tadi, 'kleeps rinda ja mine'); });
          K.asi('pink', -2.4, -2, H2);
          K.uks(-4.8, -.08, PI, { to: null, label: 'Mine õue', w: 1.6 }); B(-5.7, 0, -.04, -3.9, 2.5, 0, PUIT);
          K.uks(-5.92, -4.5, H2, { to: 'tare', label: 'Mine rehetuppa', w: 1.4 }); B(-6, 0, -5.3, -5.96, 2.5, -3.7, PUIT);
        }
      },
      tare: {
        h: 3, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-15, -9, -6.4, 0, 3, 0x7a5a3c, 0x6a5238, 0x4a3626); K.valgus(-10.5, 2.4, -4.5, 0xffd8a0, 6, 12);
          for (const x of [-13, -10.7, -8.4]) B(x - .1, 2.75, -9, x + .1, 3, 0, 0x3a2a1c);
          B(-15, 0, -9, -12.8, 1.7, -6.8, KIVI, true); B(-14.6, 1.7, -8.6, -13.4, 2.3, -7.4, 0x6a665e); B(-13.4, .25, -6.82, -12.9, .75, -6.78, 0xe8702a);
          B(-9, 0, -8.6, -7.2, .45, -7.2, PUIT, true); B(-9, .45, -8.6, -7.2, .55, -7.2, 0xd8c070);
          for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.04, .14, 1.1, 6), V.c(0xd8c070), -6.9, .55, -3.6 + i * .3).rotation.z = -.2;
          K.mesh(new T.CylinderGeometry(.2, .26, .8, 10), V.c(0x8a6a40), -12, .4, -1.2); K.mesh(new T.CylinderGeometry(.03, .03, .9, 5), V.c(PUIT), -12, 1.2, -1.2); K.ring(-12, -1.2, .3);
          K.asi('laud', -10.5, -4.4, 0, { col: 0x8a6236 }); K.iste(-10.5, -5.3, 0); K.iste(-10.5, -3.5, PI);
          V.tegu('rehi', -8.1, -6.4, 'Peksa rehte', () => { for (let i = 0; i < 3; i++) G().hiljem(i * .45, () => G().fx('clank')); const n = o.rehi = (o.rehi || 0) + 1; V.ytle(null, 'kolm lööki ja väsinud', 'tera läks särgi vahele', 'vanaisa tegi seda terve talve'); if (n == 1) G().add(40, 'peksid muuseumis rehte'); });
          V.tegu('voi', -11.2, -1.4, 'Klopi võid', () => { G().fx('gulp'); V.ytle(null, 'võid ei tulnud', 'käsi on läbi', 'muuseumipiim, ammu otsas'); });
          V.tegu('ahi', -12.9, -5.9, 'Soojenda käsi', () => V.ytle(null, 'lamp ahju sees. soe ei ole', 'peaaegu nagu päris'));
          K.inimene({ x: -13.6, z: -3.4, a: H2, nimi: 'giid Kaarel', pose: 'seisab', look: { age: 29, hair: 0xc89a50, top: 0xe8e0cc }, jutt: ['suits käis toas ringi, korstent polnud', 'siin magati, sünniti ja kuivatati vilja', 'mulk ütles enda kohta peremees', 'küsimusi v. ei v. tore'] });
          K.uks(-6.48, -4.5, -H2, { to: 'ajalugu', label: 'Mine tagasi', w: 1.4 }); B(-6.44, 0, -5.3, -6.4, 2.5, -3.7, PUIT);
        }
      }
    }
  });
}
