// Saue manor: the yellow and white house from the map stays; a lime alley and a sign in front; inside a white and gold wedding hall and the manor kitchen. Frame: the main door, +z out; the kitchen door is 16.7 m to -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KOL = 0xe8cc80, VA = 0xf6f1e4, KU = 0xd0a840, PUU = 0x8a5a32;
  const toaKast = (K, x0, x1, z0, h, sein, porand) => { const B = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s); K.pind(x0, z0, x1, 0, 0); B(x0, -.2, z0, x1, 0, 0, porand); B(x0 - .2, 0, z0, x0, h, 0, sein, true); B(x1, 0, z0, x1 + .2, h, 0, sein, true); B(x0, 0, 0, x1, h, .2, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, h, z0, x1, h + .15, 0, VA); return B; };
  Koht({
    id: 'saue_mois', nimi: 'Saue mõis', x: -9767.8, z: 11554.2, a: 5.393, r: 50, kaugus: 350, etak: [610013], jata: true, takso: [-9840, 11595, 3.29],
    valis(K) {
      const G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, c = x => K.mat(x);
      K.uks(0, .1, 0, { to: 'saal', label: 'Mine pulmasaali', w: 1.4 }); K.uks(-16.7, -.05, 0, { to: 'kook', label: 'Mine kööki', w: 1.2 });
      for (let z = 7; z < 30; z += 5.5) for (const x of [-6, 6]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.16, .24, 2.6, 7), c(0x5a4634), x, y + 1.2, z); for (let i = 0; i < 7; i++) { const b = i * 2.4, k = .35 + i % 3 * .3, m = K.mesh(new T.CylinderGeometry(.02, .07, 1.7, 5), c(0x6a5644), x + Math.sin(b) * Math.sin(k) * .8, y + 2.5 + Math.cos(k) * .8 + i % 2 * .2, z + Math.cos(b) * Math.sin(k) * .8); m.rotation.set(Math.cos(b) * k, 0, -Math.sin(b) * k); } K.ring(x, z, .3, y - .5, y + 2.6); }
      const x = 4, z = 4.5, y = maa(x, z); for (const s of [-.8, .8]) K.box(x + s - .05, y - .3, z - .05, x + s + .05, y + 1.3, z + .05, c(0x33363b), true);
      const t = K.silt('SAUE MÕIS\npulmad ja peod', 1.8, .75, { bg: '#f6f1e4', fg: '#6a5420' }); t.position.set(x, y + 1.35, z + .07);
    },
    sees: {
      saal: {
        h: 5, tee(K) {
          const G = () => K.G, o = K.o, c = x => K.mat(x), B = toaKast(K, -7, 7, -13, 5, KOL, 0xa87a48);
          for (let x = -7; x < 7; x += 1) B(x, 0, -13, x + .03, .006, 0, 0x8a5c34);
          // white stucco panels and tall windows
          for (const x of [-5, 5]) { B(x - .9, .8, -13, x + .9, 3.9, -12.96, VA); B(x - .7, 1, -12.96, x + .7, 3.7, -12.94, 0x9cc4dc); B(x - .03, 1, -12.94, x + .03, 3.7, -12.92, VA); B(x - .7, 2.6, -12.94, x + .7, 2.66, -12.92, VA); }
          for (const s of [-1, 1]) for (let z = -2; z > -13; z -= 3.6) { const x = s * 6.97; B(x - .03, .7, z - 1.2, x + .03, 4.1, z + .2, VA); B(x - .05, 1.1, z - 1, x + .05, 3.7, z, 0xd8c49a); for (const y of [1.05, 3.72]) B(x - .07, y, z - 1.05, x + .07, y + .08, z + .05, KU); }
          B(-7, 4.6, -13, -6.85, 4.75, 0, VA); B(6.85, 4.6, -13, 7, 4.75, 0, VA);
          B(-.75, 0, 0, .75, 2.6, -.02, VA);
          K.uks(0, -.08, PI, { to: null, label: 'Mine välja', w: 1.4 }); K.uks(-6.92, -10, H2, { to: 'kook', label: 'Mine kööki', w: 1.2 }); B(-7, 0, -10.65, -6.96, 2.4, -9.35, VA);
          for (const z of [-4, -9]) K.asi('kroonlyhter', 0, z, 0, { y: 3.6 });
          // tables with white cloths
          for (const x of [-3.8, 3.8]) { B(x - .6, .7, -8, x + .6, .78, -3, 0xffffff); B(x - .55, 0, -7.9, x + .55, .7, -3.1, 0xece6d8); K.takista(x - .6, 0, -8, x + .6, .78, -3);
            for (let z = -7.5; z < -3; z += .9) { K.mesh(new T.CylinderGeometry(.14, .14, .02, 9), c(0xd8d8d8), x - .3, .8, z); K.mesh(new T.CylinderGeometry(.14, .14, .02, 9), c(0xd8d8d8), x + .3, .8, z); K.mesh(new T.CylinderGeometry(.05, .03, .16, 6), c(0xf0d890), x, .86, z + .3); }
            const s = Math.sign(x); for (const z of [-6.8, -5.4, -4]) { const cx = x + s * 1.05; B(cx - .23, .4, z - .23, cx + .23, .46, z + .23, PUU); B(cx + s * .18, .46, z - .23, cx + s * .25, 1.05, z + .23, PUU); B(cx - .04, 0, z - .04, cx + .04, .4, z + .04, PUU); K.iste(cx, z, -s * H2, { h: .46 }); } }
          K.tegu({ id: 'toost', x: -2.2, z: -5.4, r: 1.1, label: 'Ütle toost', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['noorpaarile ja nende võlgadele', 'KIBE', 'ma ei tunne teid, aga õnne']), 2.6); if (!o.toost) { o.toost = 1; g.add(40, 'ütlesid pulmas toosti'); } } });
          // cake, couple, accordion player, dance floor
          B(4.3, 0, -11.6, 5.5, .75, -10.4, 0xffffff, true); [[.45, .75], [.32, 1.02], [.2, 1.29]].forEach(([r, y]) => { K.mesh(new T.CylinderGeometry(r, r, .27, 14), c(0xfaf3e8), 4.9, y + .13, -11); K.mesh(new T.CylinderGeometry(r + .01, r + .01, .05, 14), c(0xe890a8), 4.9, y + .1, -11); }); B(4.84, 1.56, -11.03, 4.96, 1.75, -10.97, 0xc0303a);
          K.tegu({ id: 'tort', x: 4.9, z: -9.7, r: 1.1, label: 'Näppa torti', fn() { const g = G(), n = o.tort = (o.tort || 0) + 1; g.fx('gulp'); g.say(pruut, n < 3 ? 'see oli ämma tükk' : 'VIIMANE KORRUS OLI MINU', 2.6); if (n == 1) g.add(30, 'näppasid pulmatorti'); } });
          const pruut = K.inimene({ x: -.55, z: -11.2, a: 0, pose: 'seisab', nimi: 'pruut', look: { age: 28, woman: true, hair: 0x7a4a22, top: 0xffffff }, jutt: ['tants enne, raha pärast', 'kas sind üldse kutsuti v', 'ta ütles jah. kaks korda'] });
          K.inimene({ x: .55, z: -11.2, a: 0, pose: 'seisab', nimi: 'peigmees', look: { age: 30, hair: 0x2a1c14, top: 0x1c1c24 }, jutt: ['king pigistab', 'ma nutsin allergiast', 'mõis on tunni kaupa. kiiresti'] });
          const lõõts = K.inimene({ x: -5.2, z: -11.4, a: .5, pose: 'istub', nimi: 'Endel', look: { age: 70, hair: 0xd0d0c8, top: 0x6a2a2a }, jutt: ['mängin, kuni süüa antakse', 'üks lugu, kolm sõrme'] });
          B(-5.45, .4, -11.75, -4.95, .46, -11.3, PUU); B(-5.3, .75, -11.2, -4.8, 1.15, -10.95, 0xa03030); for (let i = 0; i < 4; i++) B(-5.25 + i * .12, .77, -10.95, -5.21 + i * .12, 1.13, -10.93, 0x1c1c20);
          let tants = 0;
          K.tegu({ id: 'tants', x: 0, z: -6, r: 1.8, label: 'Mine tantsima', fn() { const g = G(); g.cheer(g.P); g.say(lõõts, 'oi sa poiss, labajalg', 2); g.hiljem(2.1, () => { g.cheer(g.P); g.say(g.P, K.pick(['astusin pruudi varbale', 'keerasin end uimaseks']), 2.4); }); if (!o.tants) { o.tants = 1; g.add(50, 'tantsisid Saue mõisas'); } } });
          K.valgus(0, 3.8, -4, 0xffe8c0, 8, 13); K.valgus(0, 3.8, -9.5, 0xffe8c0, 8, 13);
        }
      },
      kook: {
        h: 3.2, tee(K) {
          const G = () => K.G, o = K.o, c = x => K.mat(x), B = toaKast(K, -20.7, -12.7, -7, 3.2, 0xe4ddc8, 0x9a5a40);
          for (let x = -20.7; x < -12.7; x += .8) B(x, 0, -7, x + .02, .006, 0, 0x6a3a2a);
          B(-17.4, 0, 0, -16, 2.4, -.02, PUU);
          K.uks(-16.7, -.08, PI, { to: null, label: 'Mine välja', w: 1.2 }); K.uks(-12.78, -4, -H2, { to: 'saal', label: 'Mine saali', w: 1.2 }); B(-12.74, 0, -4.65, -12.7, 2.4, -3.35, VA);
          // the great stove with its hood and copper pots
          B(-19.2, 0, -7, -16.4, .9, -6, 0xece6da, true); B(-19.2, .9, -7, -16.4, .96, -6, 0x2a2a2e); B(-19.4, 2.1, -7, -16.2, 2.35, -6, 0xc8beaa); B(-18.3, 2.35, -7, -17.3, 3.2, -6.5, 0xc8beaa);
          const pott = (x, y, z, r) => { K.mesh(new T.CylinderGeometry(r, r * .9, r * 1.3, 12), c(0xb8723a), x, y + r * .65, z); B(x - r - .08, y + r, z - .03, x + r + .08, y + r * 1.15, z + .03, 0x8a5228); };
          pott(-18.5, .96, -6.45, .26); pott(-17.2, .96, -6.45, .18); for (let i = 0; i < 4; i++) pott(-20.45, 1.7, -5.8 + i * .55, .12 + i % 2 * .05); B(-20.7, 1.62, -6.1, -20.25, 1.68, -3.9, PUU);
          const aur = [0, 1, 2].map(i => K.lahti(K.mesh(new T.SphereGeometry(.09, 6, 5), K.mat(0xffffff, { transparent: true, opacity: .4 }), -18.5, 1.4, -6.45)));
          K.tick((dt, t) => aur.forEach((m, i) => { const q = (t * .4 + i / 3) % 1; m.position.y = 1.3 + q * .8; m.scale.setScalar(.6 + q); }));
          B(-18, .8, -3.8, -15.4, .9, -2.7, PUU); for (const x of [-17.9, -15.6]) for (const z of [-3.7, -2.9]) B(x, 0, z, x + .1, .8, z + .1, PUU); K.takista(-18, 0, -3.8, -15.4, .9, -2.7);
          for (let i = 0; i < 3; i++) K.mesh(new T.SphereGeometry(.16, 9, 6).scale(1.5, .7, 1), c(0x9a6a32), -17.6 + i * .55, 1, -3.3); K.mesh(new T.CylinderGeometry(.22, .22, .2, 12), c(0xe8c860), -15.8, 1, -3.3);
          const kokk = K.inimene({ x: -17.6, z: -5.2, a: PI, pose: 'tootab', nimi: 'kokk Ülle', look: { age: 50, woman: true, hair: 0x9a3a1a, top: 0xffffff }, jutt: ['käed pesema', 'külm supp on ka supp', 'pulmas süüakse kolm korda', 'leiba ära pillu'] });
          K.tegu({ id: 'supp', x: -18.5, z: -5.3, r: 1, label: 'Maitse suppi', fn() { const g = G(); g.fx('gulp'); g.say(kokk, K.pick(['soola v. ära vasta', 'kulp on minu, mitte sinu', 'herne. jälle herne']), 2.4); if (!o.supp) { o.supp = 1; g.add(30, 'maitsesid mõisa suppi'); } } });
          K.tegu({ id: 'sai', x: -16.6, z: -2, r: 1.2, label: 'Murra leiba', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['soe koorik', 'või puudu, muu hea']), 2.4); if (!o.leib) { o.leib = 1; g.add(20, 'murdsid mõisa leiba'); } } });
          K.tegu({ id: 'kartul', x: -14, z: -5.6, r: 1.2, label: 'Koori kartulit', fn() { const g = G(), n = o.kartul = (o.kartul || 0) + 1; g.say(g.P, n < 5 ? `${n}. kartul. jäänud 200` : 'ma ei ole enam sama inimene', 2.4); if (n == 5) g.add(60, 'koorisid pulmakartuleid'); } });
          B(-13.9, 0, -6.6, -13.3, .5, -6, 0x6a4a2a, true); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.09, 7, 5), c(0xc0a068), -13.8 + i % 3 * .2, .56, -6.5 + (i / 3 | 0) * .2);
          K.valgus(-16.5, 2.7, -3.5, 0xffd8a0, 7, 10);
        }
      }
    }
  });
}
