// The Prisma on Sõbra street in Tartu (Sõbra 58): the house stays, the door, the sign and the trolleys are ours, the shop is one room. Frame: origin at the door, +z out, the shop goes to -z. The mission l5/lood/tartu_prisma.js sells by the spots of G.varu.tprisma.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const ytle = (K, id, l, who) => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(who || K.G.P, l[(n - 1) % l.length], 2.8); };
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o || { bg: '#0c7a4c', fg: '#ffffff' }); q.position.set(x, y, z); q.rotation.y = a; return q; };
  Koht({
    id: 'tartu_prisma', nimi: 'Tartu Sõbra Prisma', x: 118535.5, z: 115295.1, a: .0873, r: 30, kaugus: 260, etak: [722099], jata: true, takso: [118536, 115325, 1.66], tapp: [],
    valis(K) {
      // the house has signs of its own, so ours stands out on a porch in front of them
      silt(K, 'PRISMA', 6.4, 1.5, 0, 3.85, 3.42, 0); silt(K, '24 tundi (ei ole)', 3.2, .42, 0, 2.86, 3.45, 0, { bg: '#1c1e20', fg: '#ffd23f' });
      K.box(-3.4, 2.9, 0, 3.4, 3.1, 3.4, K.mat(0x0c7a4c), false); for (const x of [-3.2, 3.2]) K.box(x - .07, 0, 3.2, x + .07, 2.9, 3.34, K.mat(0xaab0b6), true);
      K.box(-1.35, 0, .02, 1.35, 2.5, .1, K.mat(0x26323a), false); for (const x of [-1.3, -.02, 1.26]) K.box(x, 0, .1, x + .05, 2.45, .14, K.mat(0xc8ccd0), false);
      for (const x of [-6.6, -5.2]) K.asi('karyrida', x, 1.4, H2, {}); K.asi('kary', 5.4, 2.6, .9, {}); K.asi('kary', 7.6, 1.2, -2.2, {});
      K.tegu({ id: 'tp_karu_ou', x: 5.4, z: 3.4, r: 1.6, label: 'Loksuta käru', fn: () => ytle(K, 'loks', ['ratas on viltu, nagu alati', 'münt on sees, keegi teise oma', 'see käru on kogu elu vasakule tahtnud']) });
      K.uks(0, .2, 0, { to: 'pood', label: 'Mine Prismasse', w: 2.4 });
    },
    sees: {
      pood: {
        h: 3.6, valgus: { taevas: 0xf4f8ff, maa: 0x9a9688, jou: 1.25 },
        tee(K) {
          const G = K.G, X0 = -11, X1 = 11, Z = -16.4, H = 3.6, wall = K.mat(0xe6e4dc);
          G.varu.tprisma = { K, tee: (x, z) => G.koht(K, x, z, 0) };
          K.pind(X0, Z, X1, 0, 0); K.box(X0 - .2, -.1, Z - .2, X1 + .2, 0, .1, K.mat(0xb9b6ac), false); for (let x = X0 + 1; x < X1; x += 1) K.box(x, .001, Z, x + .015, .006, 0, K.mat(0x8e8b82), false);
          K.box(X0 - .2, 0, Z - .2, X1 + .2, H, Z, wall, true); for (const [a, b] of [[X0 - .2, X0], [X1, X1 + .2]]) K.box(a, 0, Z, b, H, 0, wall, true);
          K.box(X0, 0, -.15, -1.3, H, .05, wall, true); K.box(1.3, 0, -.15, X1, H, .05, wall, true); K.box(-1.3, 2.5, -.15, 1.3, H, .05, wall, false); K.takista(-1.3, 0, 0, 1.3, H, .2);
          K.box(X0 - .2, H, Z - .2, X1 + .2, H + .1, .1, K.mat(0xd8d8d4), false); for (const x of [-7.5, -2.5, 2.5, 7.5]) for (const z of [-13, -8, -3]) K.box(x - .7, H - .06, z - .08, x + .7, H - .01, z + .08, K.mat(0xffffff, { emissive: 0xe8f0f4 }), false);
          // the back wall: bread, meat, cold, drink
          K.asi('leivariiul', -9, -15.9, 0, { w: 2.2, silt: 'SAI' }); K.asi('lihalett', -4.4, -15.6, 0, { w: 2.6 }); K.asi('kylmlett', .8, -15.8, 0, { w: 3.6, t: 'piim' }); K.asi('kylmkapp', 4.6, -15.9, 0, {}); K.asi('kylmkapp', 5.4, -15.9, 0, {}); K.asi('aliriiul', 8.6, -15.9, 0, { w: 2.4, t: 'viin' });
          // three aisles
          for (const [x, a, b] of [[-6, 'konserv', 'kuiv'], [0, 'krops', 'jook'], [6, 'kodukeemia', 'olu']]) { for (const z of [-11.2, -9.2, -7.2]) { K.asi('riiul_pood', x - .26, z, -H2, { w: 2, t: a }); K.asi('riiul_pood', x + .26, z, H2, { w: 2, t: b }); } }
          for (const [t, x, z] of [['SAI', -9, -14.9], ['LIHA', -4.4, -14.6], ['PIIM', .8, -14.8], ['VIIN', 8.6, -14.9], ['PURGID', -6, -6.1], ['KRÕBIN', 0, -6.1], ['PABER', 6, -6.1]]) silt(K, t, 1.6, .45, x, 2.9, z, 0);
          // the front: tills, two machines that do the work of one, gate, trolleys
          K.asi('kassalint', -7.8, -3.6, 0, { nr: 1 }); K.asi('kassalint', -4.4, -3.6, 0, { kinni: 1 }); K.asi('isekassa', 4.6, -3.6, 0, {}); K.asi('isekassa', 7, -3.6, 0, {}); silt(K, 'ISETEENINDUS', 3, .5, 5.8, 2.6, -3.9, 0, { bg: '#ffd23f', fg: '#1c1a1e' });
          for (const x of [-7.8, -4.4, 4.6, 7]) K.tegu({ id: 'tp_vaik' + x, x, z: -3.6, on: () => false, label: '', fn() { } }); // our own buttons here, not the plain ones of l4/osad/moobel.js
          for (const x of [-1.6, 1.6]) K.asi('turvavarav', x, -1.7, 0, {}); K.asi('karyrida', -10.3, -9, 0, {}); for (let i = 0; i < 4; i++) K.asi('korv', 9.8, -1.2 - i * .02, 0, { y: i * .08 }); K.asi('olualus', 10, -7.5, -H2, {}); K.asi('taara', 10.3, -11, -H2, {});
          K.inimene({ x: -8.5, z: -4.9, a: 0, nimi: 'kassapidaja', pose: 'seisab', jutt: ['kliendikaart v. ei ole. muidugi', 'järgmine. ei, sina ei ole järgmine', 'ma lõpetan viie minuti pärast, juba kolm tundi'] });
          K.inimene({ x: 1.5, z: -12.8, a: 2.4, nimi: 'proua', pose: 'seisab', jutt: ['noormees, ulata see ülemine', 'mina ostan ainult kuupäeva viimasel päeval', 'jõe poolt tulite v. kalalõhn on'] });
          K.inimene({ x: -3, z: -8.5, a: -H2, nimi: 'riiulitäitja', pose: 'tootab', jutt: ['küsi kelleltki, kes siin töötab', 'see on tühi, sest ma pole veel pannud', 'konservid on kolmandas, elu on mujal'] });
          K.inimene({ x: 2.8, z: -1.5, a: .2, nimi: 'turvamees', pose: 'seisab', jutt: ['kotid lahti. nali, mind ei huvita', 'ma vaatan teid. mitte huviga', 'käru jõkke ei vii'] });
          K.tegu({ id: 'tp_maitse', x: 4.6, z: -11.9, r: 1.3, label: 'Maitse proovileiba', fn: () => { G.fx('gulp'); ytle(K, 'proov', ['proov oli eilne', 'võtsin kuus, see on ikka proov', 'selle peal oli kellegi sõrm']); } });
          K.tegu({ id: 'tp_kaal', x: -9.6, z: -7.2, r: 1.2, label: 'Istu kaalule', fn: () => ytle(K, 'kaal', ['kaal ütles: pane ära', 'hind tuli välja nagu sealihal', 'silt on küljes, olen nüüd müügil']) });
          K.asi('kaal', -10.3, -7.2, H2, {});
        }
      }
    }
  });
}
