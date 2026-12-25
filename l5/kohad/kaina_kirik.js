// Käina kiriku varemed: the roofless limestone church (about 1500, burnt 1941): stepped west and east gables, pointed empty windows, the arch to the choir, the big south addition; grass inside and the sky over it. Frame: the real outline, +x east.
{
  const PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'kaina_kirik', nimi: 'Käina kiriku varemed', x: -112676, z: 66301, a: 0, r: 34, kaugus: 600, etak: [146375], takso: [-112640, 66337, -1.6],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), MK = L.kivi(K), SERV = 0xbdb49c, o = K.o;
      const S = (ax, k, u0, u1, h, aken = [], t = 1) => L.sein(K, P, ax, k, u0, u1, h, { t, m: MK, serv: SERV, aken });
      const ak = (c, w = 1.3, y = 2, s = 4.2, r = 1) => [c, w, y, s, r];
      // nave: north and south walls with ragged tops
      S('x', -8.6, -20.7, 4.4, [[-20.7, 7.4], [-16, 7], [-12, 7.6], [-7, 6.3], [-3, 7.3], [4.4, 7]], [ak(-16.5), ak(-9.5), ak(-2.5)]);
      S('x', -8.6, 4.4, 10.3, 6.8, [[7.2, 1.6, 0, 2.4, .9]]);
      S('x', -8.6, 10.3, 15.4, [[10.3, 6.8], [13, 6.2], [15.4, 6.6]], [ak(12.8)]);
      S('x', 5, -20.7, -13.2, [[-20.7, 7.2], [-17, 6.4], [-13.2, 7]], [ak(-17)]);
      // where the south wall was taken down: three wide arches into the addition
      S('x', 5, -13.2, 2.4, 7, [[-10.6, 4, 0, 2.6, 2], [-5.4, 4, 0, 2.6, 2], [-.2, 4, 0, 2.6, 2]], .9);
      S('x', 5, 2.4, 15.4, [[2.4, 7], [8, 6.4], [15.4, 6.8]], [ak(6), ak(11.8)]);
      // west front: tall gable, portal and the window over it
      S('z', -20.7, -9.1, 5.5, [[-9.1, 7.4], [-6.5, 8.4], [-6, 9.8], [-3.5, 10.6], [-1.8, 14], [-.6, 13.4], [1.5, 11], [3.4, 9], [5.5, 7.2]], [[-1.8, 2.2, 0, 2.6, 1.3], [-1.8, 1.7, 5.4, 7.8, 1.3]], 1.2);
      // east end of the choir: three lancets and its gable
      S('z', 15, -9.1, 5.5, [[-9.1, 6.6], [-5, 9], [-1.8, 11.8], [1.4, 9.4], [5.5, 6.8]], [[-4.6, 1.1, 2.2, 4.6, .9], [-1.8, 1.5, 2, 6, 1.4], [1, 1.1, 2.2, 4.6, .9]], 1.1);
      // the triumphal arch
      S('z', 4, -8.1, 4.5, [[-8.1, 7], [-4, 9.4], [-1.8, 10.6], [1, 9], [4.5, 7]], [[-1.8, 5.6, 0, 3.6, 2.8]], .9);
      // the south addition of 1860
      S('z', -12.7, 5.5, 20.3, [[5.5, 7], [13, 6], [20.3, 6.4]], [ak(9.4, 1.5, 1.6, 4), ak(15.8, 1.5, 1.6, 4)]);
      S('z', 1.9, 5.5, 20.3, [[5.5, 7], [11, 6.6], [20.3, 6.4]], [ak(9.4, 1.5, 1.6, 4), [15.8, 1.6, 0, 2.4, .9]]);
      S('x', 19.8, -13.2, 2.4, [[-13.2, 6.4], [-9, 8], [-5.4, 10.4], [-2, 8.2], [2.4, 6.4]], [[-5.4, 2, 0, 2.6, 1.1], ak(-10, 1.3, 1.8, 4), ak(-.8, 1.3, 1.8, 4), [-5.4, 1.2, 5, 6.8, 1]]);
      // north porch stump and buttresses against the east end
      S('x', -11.6, 4.4, 10.3, [[4.4, 3.4], [6, 4.6], [10.3, 3]], [[7.2, 1.6, 0, 2, .8]], .6); S('z', 4.7, -11.3, -9.1, 3.2, [], .6); S('z', 10, -11.3, -9.1, 3, [], .6);
      for (const z of [-7.6, 3.8]) { P.kast(MK, 15.5, 0, z - .5, 16.8, 2.6, z + .5); P.kast(MK, 15.5, 2.6, z - .4, 16.2, 4.4, z + .4); K.takista(15.5, -1, z - .5, 16.8, 4, z + .5); }
      // the sun cross over the west door
      P.toru(SERV, -21.34, 4.05, -1.8, .42, .42, .06, 10); P.kast(0x7a7262, -21.4, 3.9, -1.85, -21.3, 4.6, -1.75); P.kast(0x7a7262, -21.4, 4.2, -2.15, -21.3, 4.3, -1.45);
      // flagstones down the middle, loose stones, tufts along the walls
      for (let i = 0; i < 24; i++) { const x = -19.4 + i * 1.4, z = -1.8 + (i % 3 - 1) * .25; P.nel(i % 2 ? 0xb3aa94 : 0xa89f8a, [x, .06, z - .8], [x + 1.25, .06, z - .8], [x + 1.25, .06, z + .8], [x, .06, z + .8], [0, 1, 0]); }
      for (let i = 0; i < 46; i++) { const x = -20 + K.rnd() * 35, z = (i % 2 ? -7.7 : 4.1) + K.rnd() * .2, r = .08 + K.rnd() * .2; if (x > -13 && x < 2 && !(i % 2)) continue; P.toru(i % 3 ? 0xb0a894 : 0x6f8448, x, 0, z, r, r * .4, r, 5, i); }
      // altar table of stone and old grave slabs standing against the walls
      P.kast(0xc4bca6, 13.2, 0, -2.9, 14.1, .9, -.7); P.kast(0xd2cab4, 13.1, .9, -3, 14.2, 1.08, -.6); K.takista(13.1, -1, -3, 14.2, 1.1, -.6);
      for (const [x, z] of [[-15, -7.98], [-11.8, -7.98], [-6, -7.98], [1, -7.98], [-7.8, 19.2], [-2.8, 19.2]]) { P.kast(0x8c877a, x - .45, 0, z - .08, x + .45, 1.5, z + .08); P.kast(0x8c877a, x - .25, 1.5, z - .08, x + .25, 1.72, z + .08); P.kast(0x6e6a60, x - .05, .7, z - .1, x + .05, 1.3, z + .1); P.kast(0x6e6a60, x - .22, 1.02, z - .1, x + .22, 1.12, z + .1); }
      // the board by the west door and a bench in the choir
      P.kast(0x5a4632, -23.6, 0, 1.9, -23.5, 1.2, 2); K.takista(-23.7, -1, 1.7, -23.4, 1.4, 2.3);
      const s = K.silt('KÄINA KIRIKU VAREMED\numbes 1500 · põles 1941', 1.7, .7, { bg: '#2e4a3a' }); s.position.set(-23.62, 1.25, 2); s.rotation.y = -H2;
      P.kast(0x8a7a5a, 8.4, .38, 1.2, 10.4, .48, 1.8); for (const x of [8.6, 10.2]) P.kast(0x6a5e48, x - .08, 0, 1.3, x + .08, .38, 1.7);
      P.lopp(); K.iste(9.4, 1.5, PI, { h: .48 });
      // swallows going round over the walls
      const linnud = new THREE.Group(), mm = K.mat(0x1c2230, { side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .12, -.34, .04, -.1, 0, 0, -.04, 0, 0, .12, 0, 0, -.04, .34, .04, -.1], 3)); g.computeVertexNormals(); const q = new THREE.Mesh(g, mm); q.userData = { r: 3 + i * 1.7, f: i * 1.9, y: 9 + i % 3 }; linnud.add(q); } K.g.add(linnud); K.lahti(linnud);
      K.tick((dt, t) => { for (const q of linnud.children) { const { r, f, y } = q.userData, a = t * (2.4 / r) + f; q.position.set(-2 + Math.cos(a) * r, y + Math.sin(t * 1.3 + f) * .7, -1.8 + Math.sin(a) * r * .7); q.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a) * .7); } });
      const say = (w, s2 = 2.6) => K.G.say(K.G.P, w, s2), heli = n => K.G.varu.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .6);
      K.tegu({ id: 'taevas', x: 11, z: -1.8, r: 2.4, label: 'Kuula taevast', fn: () => { if (!L.vaata(K, 11, -1.8, H2, { h: .1, yles: 1 })) return; heli('rahn'); K.G.hiljem(2, () => say('...')); K.G.hiljem(6, () => { say(K.pick(['pääsukesed teevad ringe', 'tuul käib aknast läbi', 'katust pole, aga vaikus on', 'siin ei taha isegi karjuda'])); heli('tihane'); }); K.G.hiljem(11, () => say('nii suurt lage pole kuskil')); if (!o.taevas) { o.taevas = 1; K.G.add(150, 'kuulasid kooris taevast'); } } });
      K.tegu({ id: 'jalle', x: 11, z: -1.8, r: 9, sc: 1, on: () => !!K.G.P.sc?.lopp, label: 'Tõuse püsti', fn: () => K.G.P.sc?.lopp?.() });
      K.tegu({ id: 'aknad', x: -9.5, z: -6.6, r: 2.2, label: 'Loe aknaid', fn: () => say(['seitse. v kaheksa', 'klaasi pole üheski', 'tuulutatud kirik'][(o.aken = (o.aken || 0) + 1) % 3]) });
      K.inimene({ x: -24, z: -4.5, a: -H2, nimi: 'giid Õie', pose: 'seisab', jutt: ['siia mahtus kuussada inimest', 'suurim kirik saarel oli', 'sõja ajal põles, müürid jäid', 'lääneukse kohal on päikeserist', 'mine koori ja vaata üles'], look: { top: 0x5a6a48, hair: 0xb8b0a4, age: 63, female: 1 } });
    }
  });
}
