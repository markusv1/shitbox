// Rakke: Faehlmanni kamber in the old stone school on Faehlmanni tee, the lime works in front of the door as a heap; inside the writer's chamber and the lime room. Frame: the door of the house, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tuba = (K, z0, z1, sein) => { const M = c => K.mat(c);
    K.pind(-4, z0, 4, z1, 0); K.box(-4.2, -.2, z0 - .2, 4.2, 0, z1 + .2, M(0x7a5a3a), false); K.box(-4.2, 3.2, z0 - .2, 4.2, 3.3, z1 + .2, M(0xe4dccc), false);
    for (const [a, b, c, d] of [[-4.1, z0, -4.1, z1], [4.1, z0, 4.1, z1], [-4.2, z0 - .1, 4.2, z0 - .1], [-4.2, z1 + .1, 4.2, z1 + .1]]) K.sein(a, b, c, d, { h: 3.2, t: .2, m: M(sein) });
    for (const x of [-3.97, 3.97]) { const z = (z0 + z1) / 2; K.box(x - .02, 1, z - .7, x + .02, 2.4, z + .7, M(0xf4f0e4), false); K.box(x - .03, 1.1, z - .6, x + .03, 2.3, z + .6, K.mat(0xaac4d8, { emissive: 0x506070 }), false); } };
  const uksetahvel = (K, z, s) => { K.box(-.6, 0, z, .6, 2.2, z + s * .05, K.mat(0x4a2e1a), false); K.box(.35, 1, z + s * .05, .45, 1.1, z + s * .1, K.mat(0xc8a040), false); };
  const korsten = (K, y) => { const x = -26, z = -127; K.mesh(K.cyl(1.4, 2.6, 58, 12), K.mat(0x9a4c36), x, y + 28.5, z); for (const [h, r] of [[1, 2.75], [56, 1.65], [58, 1.6]]) K.mesh(K.cyl(r, r, 1, 12), K.mat(0x7a3a28), x, y + h, z); };
  const LUGU = ['"anna, vanaisa, kannelt"', 'Kalev tuli kotka seljas', 'Linda nuttis. tekkis järv', 'poeg kandis laudu. palju laudu', 'siil ütles: serviti!', 'saag kadus. tüüpiline', 'jalad jäid Lindanisse... peaaegu'];
  Koht({
    id: 'rakke_faehlmann', nimi: 'Faehlmanni kamber', x: 87019.6, z: 47126.7, a: -.367, r: 20, kaugus: 300, jata: true, takso: [87016, 47138, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      K.pind(-1.3, 0, 1.3, 1.5, .06); K.box(-1.3, -.4, 0, 1.3, .06, 1.5, M(0xa8a294), false);
      const s = K.silt('FAEHLMANNI KAMBER', 3.4, .5, { bg: '#e8e0c8', fg: '#3a2a1c' }); s.position.set(4.6, maa(4.6, 1.8) + 1.7, 1.8); for (const u of [3, 6.12]) K.box(u, maa(u, 1.8) - .3, 1.72, u + .08, maa(4.6, 1.8) + 1.95, 1.8, M(0x54361f));
      // the chimney of the lime works behind the school, where the map has it
      { const x = -26, z = -127, y = maa(x, z); korsten(K, y); K.ring(x, z, 2.6, y - 3, y + 58); K.tegu({ id: 'korsten', x, z: z + 3.8, y, r: 2, label: 'Vaata korstnat', fn: () => { const g = G(); g.say(g.P, K.pick(['59 meetrit. kael valutab', '1910. ja ikka püsti', 'üks kivi kukkus. astu eemale']), 2.6); if (!o.korsten) { o.korsten = 1; g.add(40, 'leidsid lubjakorstna'); } } }); }
      K.uks(0, 0, 0, { to: 'kamber', label: 'Astu kambrisse', w: 1.6 });
      // lime stones and a barrow
      { const x = -3.6, z = 1.6, y = maa(x, z); let q = 11; const r = () => (q = q * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 22; i++) K.mesh(new T.DodecahedronGeometry(.18 + r() * .16, 0), M(i % 3 ? 0xd8d2c2 : 0xeeeade), x + (r() - .5) * 1.6, y + .12 + (i > 15 ? .3 : 0), z + (r() - .5) * 1); K.ring(x, z, .9, y - .3, y + .7);
        K.tegu({ id: 'paas', x: x + 1.6, z: z + .4, y, label: 'Võta paekivi', fn: () => { const g = G(); g.say(g.P, K.pick(['raske. jätan siia', 'Rakke kuld', 'sellest saaks lupja. või mitte']), 2.4); if (!o.paas) { o.paas = 1; g.add(20, 'katsusid Rakke paasi'); } } }); }
    },
    kauge(K) { const y = K.G?.W?.ground(87041, 46999); korsten(K, (y ?? K.raam?.y ?? 0) - (K.raam?.y ?? 0)); },
    sees: {
      kamber: { h: 3.2, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G; tuba(K, -7, 0, 0x8a9a82);
        uksetahvel(K, 0, -1); K.uks(0, -.1, PI, { to: null, label: 'Mine välja' }); uksetahvel(K, -7, 1); K.uks(0, -6.9, 0, { to: 'lubi', label: 'Lubjatuppa' });
        K.asi('kirjutuslaud', -2.8, -5.8, 0); K.asi('tool', -2.8, -6.6, 0); K.iste(-2.8, -6.6, 0, { h: .46 });
        K.mesh(K.cyl(.04, .04, .24, 6), M(0xf4eede), -2.3, .9, -5.75); const leek = new T.Mesh(new T.ConeGeometry(.035, .11, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-2.3, 1.08, -5.75); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => leek.scale.y = 1 + Math.sin(t * 6) * .15);
        K.box(-3.2, .76, -5.95, -2.75, .79, -5.65, M(0xf0e8d0), false);
        for (const x of [2, 3.2]) K.asi('raamaturiiul', x, -6.75, 0);
        K.box(3.2, 0, -3.4, 3.8, 1.1, -2.8, M(0xd8d0c0)); K.mesh(K.cyl(.17, .28, .3, 10), M(0xe8e4da), 3.5, 1.25, -3.1); K.mesh(K.sph(.18), M(0xe8e4da), 3.5, 1.56, -3.1);
        K.box(-3.4, 0, -3.4, -2.2, 1.05, -2.7, M(0x54361f)); K.box(-3.25, 1.05, -3.3, -2.35, 1.11, -2.8, M(0x6a2430), false); K.box(-3.2, 1.11, -3.27, -2.4, 1.14, -2.83, M(0xf0e8d0), false);
        K.tegu({ id: 'kalev', x: -2.6, z: -2, label: 'Loe Kalevipoega', fn: () => { const g = G(), n = o.kalev = (o.kalev || 0) + 1; g.say(g.P, LUGU[(n - 1) % LUGU.length], 3); if (n == 1) g.add(60, 'alustasid Kalevipoega'); if (n == LUGU.length) g.add(150, 'lugesid eepose "läbi"'); } });
        K.tegu({ id: 'sulg', x: -2.8, z: -4.8, label: 'Kirjuta sulega', fn: () => { const g = G(); g.say(g.P, K.pick(['tint on näos', 'üks rida. geniaalne', '"kallis pank, palun oodake"']), 2.6); if (!o.sulg) { o.sulg = 1; g.add(40, 'kirjutasid sulega'); } } });
        K.inimene({ x: 2, z: -5, a: -.5, nimi: 'kambrihoidja Aino', pose: 'seisab', jutt: ['doktor mõtles, teine kirjutas valmis', 'ta sündis siinsamas kandis', 'eepos on paks. istu enne', 'küünalt ära puhu'], look: { top: 0x5a3a5a, hair: 0xd0c8c0, female: 1, glasses: 1, age: 70 } });
        K.valgus(0, 2.8, -3.5, 0xffe4b8, 7, 10);
      } },
      lubi: { h: 3.2, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G; tuba(K, -13, -7, 0xb8b2a4);
        uksetahvel(K, -7, -1); K.uks(0, -7.1, PI, { to: 'kamber', label: 'Kambrisse' });
        // model of the ring kiln with its chimney, and the lime tub
        K.box(-3, 0, -12, -.6, .8, -10.4, M(0x54361f)); K.box(-2.8, .8, -11.8, -.8, 1.05, -10.6, M(0xc8c2b0), false); for (let x = -2.6; x < -.9; x += .4) K.box(x, .82, -10.6, x + .2, 1, -10.57, M(0x2a2420), false); K.mesh(K.cyl(.07, .12, 1.4, 8), M(0x9a4a34), -1.8, 1.75, -11.2);
        K.tegu({ id: 'makett', x: -1.8, z: -9.5, label: 'Uuri ahju maketti', fn: () => { const g = G(); g.say(g.P, K.pick(['18 kambrit. tuli käis ringi', 'korsten 59 meetrit. väike on siin', 'ehitatud 1910. suits käis']), 2.8); if (!o.makett) { o.makett = 1; g.add(30, 'said ringahjust aru'); } } });
        K.mesh(K.cyl(.6, .5, .7, 12), M(0x7a5430), 2.4, .35, -11.6); K.mesh(K.cyl(.55, .55, .03, 12), M(0xf6f4ec), 2.4, .7, -11.6); K.ring(2.4, -11.6, .65, 0, 1); K.box(2.55, .5, -11.55, 2.63, 1.7, -11.47, M(0x8a6038), false);
        K.tegu({ id: 'sega', x: 2.4, z: -10.4, label: 'Sega lupja', fn: () => { const g = G(), n = o.sega = (o.sega || 0) + 1; g.say(g.P, ['mulksub. ise soe', 'silm kipitab. tarkus tuleb', 'valge nagu Torja talvel'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'segasid lupja'); } });
        K.tegu({ id: 'valgenda', x: 3, z: -8.8, label: 'Valgenda sein', fn: () => { const g = G(); g.say(g.P, 'pool seina valge. aitab', 2.4); if (!o.valge) { o.valge = 1; laik.visible = true; g.add(40, 'valgendasid muuseumi seina'); } } });
        const laik = K.box(3.96, .4, -9.6, 3.99, 2, -8.2, M(0xfbfaf4), false); laik.visible = !!o.valge; K.lahti(laik);
        for (let i = 0; i < 4; i++) K.box(-3.9, 0, -8.6 - i * .55, -3.3, .55 + (i % 2) * .15, -8.2 - i * .55, M(0xd8d0bc));
        K.valgus(0, 2.8, -10, 0xfff0d0, 6, 9);
      } }
    }
  });
}
