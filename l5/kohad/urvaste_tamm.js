// Tamme-Lauri tamm at Urvaste: the thickest oak of Estonia, hollow filled and top broken by lightning, its low wooden fence, a board, a bench and a guide. Frame: the trunk, +z south.
{
  const T = THREE, PI = Math.PI, KOOR = 0x6a5844, KOOR2 = 0x4f4132, BET = 0x8d8a82, PUIT = 0x9a6c3c, TUME = 0x54381f;
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.4, p = 20, add, fx, heli, kes } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o, n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); } });
  Koht({
    id: 'urvaste_tamm', nimi: 'Tamme-Lauri tamm', x: 110685.2, z: 165547.7, a: 0, r: 30, kaugus: 350, etak: [], takso: [22, 12, 0],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
      const tala = (a, b, r0, r1, col, n = 7) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = K.mesh(new T.CylinderGeometry(r1, r0, d.length(), n), M(col), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
      const g0 = maa(0, 0);
      // the trunk: eight and a half metres round, ribbed, with roots
      tala([0, g0 - .6, 0], [0, 3, 0], 1.5, 1.28, KOOR, 14); tala([0, 3, 0], [.1, 7.2, 0], 1.28, 1.15, KOOR, 14); K.ring(0, 0, 1.55, g0 - .6, 7);
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + (i % 3) * .08, s = Math.sin(a), c = Math.cos(a); tala([s * 1.47, g0, c * 1.47], [s * 1.2 + .05, 4.5 + i % 4 * .8, c * 1.2], .11, .05, KOOR2, 4); if (i % 2 == 0) tala([s * 2.5, maa(s * 2.5, c * 2.5) - .2, c * 2.5], [s * 1.2, g0 + 1.3, c * 1.2], .12, .42, KOOR, 6); }
      { const p = K.mesh(new T.SphereGeometry(.55, 8, 6).scale(.8, 2.3, .25), M(BET), .1, 2.3, 1.29); p.rotation.y = .06; K.mesh(new T.SphereGeometry(.28, 7, 5).scale(1, 1.2, .35), M(0x241c14), -.9, 3.6, .95).rotation.y = -.75; }
      // the broken top and the heavy limbs
      tala([0, 7, 0], [-.25, 11.5, .1], 1.05, .55, KOOR); for (const q of [-.35, 0, .3]) tala([-.25 + q, 11.2, .1], [-.3 + q * 1.5, 12.4 + q, .1 - q], .2, 0, 0xa89878, 4);
      const OKSAD = [[5.8, 9.5, 1.5, .6], [-6.2, 10, -1, .55], [1, 11.5, 5.5, .5], [-1.5, 12, -5.5, .5], [4, 13, -3.5, .4], [-4, 13.5, 3, .4], [2, 15, 1, .35], [-2.5, 14.5, -1, .35]];
      OKSAD.forEach(([x, y, z, r], i) => { const a = [x * .12, 4.8 + i * .4, z * .12], k = [x * .6, y - 1, z * .6]; tala(a, k, r, r * .65, KOOR); tala(k, [x, y, z], r * .65, r * .3, KOOR, 5); tala(k, [x * .7 - z * .25, y + 1.3, z * .7 + x * .25], r * .35, .05, KOOR2, 4); });
      const LEHT = [0x5e6e2c, 0x6f7a30, 0x86722c];
      [...OKSAD.map(([x, y, z]) => [x, y + .7, z, 2.3]), [0, 15.5, -1, 2.8], [3.2, 14.2, 2.8, 2.2], [-3.4, 12.2, -3, 2.1], [-3, 15, 1.5, 2], [2.6, 11.5, -3, 2], [-3.2, 12, 2.6, 2.1], [3, 12.6, 1.2, 2.3], [-1.2, 13.6, 1, 2.6], [1.4, 13.4, -1.4, 2.4], [-4.6, 11.4, 0, 1.9], [4.6, 11.2, -1, 2]].forEach(([x, y, z, r], i) => { const m = K.mesh(new T.IcosahedronGeometry(r, 1).scale(1.15, .68, 1.15), M(LEHT[i % 3]), x, y, z); m.rotation.y = i * 1.7; });
      // the low fence all the way round
      const R = 6.4, N = 20;
      for (let i = 0; i < N; i++) {
        const a = i / N * PI * 2, b = (i + 1) / N * PI * 2, x = Math.sin(a) * R, z = Math.cos(a) * R, x1 = Math.sin(b) * R, z1 = Math.cos(b) * R, h = maa(x, z), h1 = maa(x1, z1);
        box(x - .08, h - .4, z - .08, x + .08, h + .95, z + .08, TUME);
        for (const y of [.45, .82]) tala([x, h + y, z], [x1, h1 + y, z1], .055, .055, PUIT, 4);
        for (let k = 0; k <= 3; k++) { const u = k / 4; K.ring(x + (x1 - x) * u, z + (z1 - z) * u, .28, Math.min(h, h1) - .3, Math.max(h, h1) + 1); }
      }
      // board, bench, table
      { const h = maa(2.5, 7.6); for (const x of [1.6, 3.4]) box(x - .07, h - .4, 7.53, x + .07, h + 1.9, 7.67, TUME, true); box(1.5, h + .8, 7.56, 3.5, h + 1.95, 7.64, 0x2f5a3a); const s = K.silt('TAMME-LAURI TAMM\nümbermõõt üle 8 m\nvanus u 700 a', 1.85, 1.05, { bg: '#2f5a3a', fg: '#f0ecd8' }); s.position.set(2.5, h + 1.37, 7.66);
        nali(K, 'tahvel', 2.5, 8.5, 'Loe tahvlit', ['vanem kui mu vanaema vanaema', 'välk lõi mitu korda, püsti ikka', 'õõnes mahtus seitse meest', 'nüüd on sees betoon, kaheksa tonni', 'oli kümnekroonise peal'], { y: h, add: 'lugesid tamme elulugu' }); }
      { const x = -8.5, z = 4, h = maa(x, z); box(x - .5, h + .72, z - .9, x + .5, h + .8, z + .9, PUIT); box(x - .1, h - .4, z - .6, x + .1, h + .72, z + .6, TUME); K.takista(x - .5, h, z - .9, x + .5, h + .8, z + .9);
        for (const [dx, a] of [[-.95, PI / 2], [.95, -PI / 2]]) { const y = maa(x + dx, z); box(x + dx - .2, y + .4, z - .9, x + dx + .2, y + .48, z + .9, PUIT); for (const q of [-.7, .6]) box(x + dx - .15, y - .4, z + q, x + dx + .15, y + .4, z + q + .1, TUME); K.iste(x + dx, z, a, { h: .48, y }); }
        K.mesh(new T.CylinderGeometry(.07, .08, .3, 8), M(0xb03a3a), x, h + .95, z + .3);
        nali(K, 'termos', x, z - 1.6, 'Joo tamme terviseks', ['pikka iga, vanamees', 'sulle ka tilk, juurtele', 'saja aasta pärast jälle'], { y: maa(x, z - 1.6), fx: 'gulp', add: 'tegid tammele toosti', p: 30 }); }
      const gh = maa(5.5, 6), m = K.inimene({ x: 5.5, z: 6, y: gh, a: .6, nimi: 'Virve', pose: 'seisab', jutt: ['aia taha jääd, juured on hellad', 'see on Eesti jämedaim tamm', 'kümnekroonine oli tema pilt', 'oks kukkus, sellest tehti pink'], look: { top: 0x4a6a3a, hair: 0xc8c0b0, age: 64, female: 1, glasses: 1 } });
      nali(K, 'guru', 5.1, 7.3, 'Küsi vanust', ['üle seitsmesaja, naisi ei küsita, puid küll', 'mina olen noorem, veidi', 'ta ei mäleta isegi ise'], { y: maa(5.1, 7.3), kes: m, add: 'küsisid tamme kohta' });
      const AED = a => [Math.sin(a) * 7.2, Math.cos(a) * 7.2];
      nali(K, 'kalli', ...AED(-.35), 'Saada tammele õhumusi', ['musi, vana kõva', 'tamm ei reageerinud, tüüpiline', 'oks liigutas, ARMASTUS'], { y: maa(...AED(-.35)), add: 'flirtisid puuga', p: 30 });
      nali(K, 'raha', ...AED(1.6), 'Võrdle kümnekroonisega', ['sama puu, ainult suurem', 'mul on ainult euro, tamm solvus', 'kroon oli ilusam'], { y: maa(...AED(1.6)), add: 'tundsid tamme ära' });
      nali(K, 'torud', ...AED(PI), 'Korja tõru', ['tõru taskusse, mets tulekul', 'orav vaatab vihaselt', 'istutan Opeli kõrvale', 'see polnud tõru'], { y: maa(...AED(PI)), fx: 'pick', add: 'said tulevase metsa', p: 30 });
      nali(K, 'mootma', ...AED(-1.8), 'Mõõda ümbermõõtu', ['vaja on seitset sõpra', 'sammudega tuleb kaksteist', 'kaotasin arvu järje', 'jämedam kui onu Ülo'], { y: maa(...AED(-1.8)), add: 'mõõtsid silmaga', p: 25 });
      for (let i = 0; i < 24; i++) { const a = i * 2.4, r = 1.9 + (i * .71) % 4, x = Math.sin(a) * r, z = Math.cos(a) * r; K.mesh(new T.SphereGeometry(.05, 5, 4).scale(1, 1.4, 1), M(0x9a7a2a), x, maa(x, z) + .05, z); }
    }, tapp: []
  });
}
