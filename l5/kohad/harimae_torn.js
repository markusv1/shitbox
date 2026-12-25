// Harimäe vaatetorn (Otepää lõunapoolsed kuplid): metallist sõrestiktorn puitdetailidega, 24 m platvorm, lõkkeplats. Raam: torni jalg, +z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 97446, Z0 = 158674, H = 24;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  const ME = 0x6e757c, PU = 0xa8773e, TU = 0x5a3c22, MU = 0x26282c;
  const torn = (K, taie) => {
    const M = c => K.mat(c), w = y => 3.4 - y / H * 1.3, tala = (a, b, r, c) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), m = K.mesh(new T.BoxGeometry(r, L, r), M(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
    const g = maa(0, 0) - 1, n = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of n) tala([a * 3.45, g, b * 3.45], [a * w(27.5), 27.5, b * w(27.5)], .3, ME);
    const L = taie ? 4 : 2;
    for (let i = 0; i < L; i++) { const y0 = i * H / L, y1 = (i + 1) * H / L; for (let k = 0; k < 4; k++) { const [a, b] = n[k], [c, d] = n[(k + 1) % 4]; tala([a * w(y0), y0, b * w(y0)], [c * w(y1), y1, d * w(y1)], .12, ME); if (taie) tala([c * w(y0), y0, d * w(y0)], [a * w(y1), y1, b * w(y1)], .12, ME); } }
    for (const y of [6, 12, 18, H]) K.box(-w(y) - .35, y - .18, -w(y) - .35, w(y) + .35, y, w(y) + .35, M(PU), false);
    if (taie) for (let i = 0; i < 4; i++) { const q = i % 2 ? -1 : 1, z = q * .65, y0 = i * 6; for (let j = 0; j < 20; j++) { const x = q * (-1.9 + j * .2), y = y0 + (j + 1) * .3; K.box(x - .13, y - .06, z - .55, x + .13, y, z + .55, M(PU), false); } tala([-1.9 * q, y0, z + q * .55], [1.9 * q, y0 + 6, z + q * .55], .08, ME); }
    K.mesh(new T.ConeGeometry(3.4, 1.6, 4).rotateY(PI / 4), M(TU), 0, 28.2, 0);
  };
  Koht({
    id: 'harimae_torn', nimi: 'Harimäe vaatetorn', x: X0, z: Z0, a: 0, r: 30, kaugus: 250, jata: true, takso: [97423, 158679, 1.8],
    valis(K) {
      const g = () => K.G, o = K.o, M = c => K.mat(c);
      const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      torn(K, 1);
      for (const [x, z] of [[-3.3, -3.3], [3.3, -3.3], [3.3, 3.3], [-3.3, 3.3]]) K.ring(x, z, .3, maa(x, z) - 1, 6);
      K.takista(-2.6, -1, -1.3, 2.6, 4, 1.3);
      const y0 = maa(-3.9, 0);
      K.uks(-3.9, 0, -H2, { to: 'tipp', label: 'Roni torni', w: 1.4, y: y0 });
      for (const s of [-.75, .65]) b(-3.55, y0 - .3, s, -3.45, y0 + 2.4, s + .1, TU);
      { const s = K.silt('HARIMÄE TORN\n24 m üles', 1.8, .8, { bg: '#2f5a3a' }); s.position.set(-3.57, y0 + 2.8, 0); s.rotation.y = -H2; }
      { const x = -9, z = 8, y = maa(x, z); for (let i = 0; i < 10; i++) { const a = i * PI / 5; K.mesh(K.sph(.18, 6, 4), M(0x8a8a86), x + Math.sin(a) * .8, y + .08, z + Math.cos(a) * .8); }
        for (const a of [0, 1.1, 2.2]) { const m = K.mesh(K.cyl(.08, .08, 1, 6), M(TU), x, y + .15, z); m.rotation.set(0, a, H2); }
        const leek = K.mesh(new T.ConeGeometry(.3, .8, 6), new T.MeshBasicMaterial({ color: 0xff8a20 }), x, y + .55, z); K.lahti(leek); leek.visible = false; K.ring(x, z, .85, y, y + 1);
        K.tick((dt, t) => leek.scale.y = 1 + Math.sin(t * 5) * .12);
        K.tegu({ id: 'loke', x, z: z - 1.6, y, r: 1.3, label: 'Tee lõke üles', on: () => !leek.visible, fn: () => { leek.visible = true; g().say(g().P, K.pick(['kolmas tikk läks põlema', 'puu oli märg, mina ka', 'suits läheb ikka silma']), 2.4); if (!o.loke) { o.loke = 1; g().add(40, 'süütasid lõkke'); } } });
        K.tegu({ id: 'vorst', x: x + 1.6, z, y, r: 1.3, label: 'Grilli vorsti', on: () => leek.visible, fn: () => { g().fx?.('gulp'); g().say(g().P, K.pick(['söene, nagu peab', 'pool kukkus tulle', 'metsas maitseb paremini']), 2.4); if (!o.vorst) { o.vorst = 1; g().add(30, 'sõid lõkkevorsti'); } } });
        for (const [px, pz, a] of [[x - 2.6, z, H2], [x, z + 2.6, PI]]) { const py = maa(px, pz); K.asi('pink', px, pz, a, { y: py }); K.iste(px, pz, a, { h: .45, y: py }); }
        K.inimene({ x: x + 1.4, z: z + 2, y: maa(x + 1.4, z + 2), a: -2.4, nimi: 'matkaja Sirje', jutt: ['torn tehti uueks, vana logises', 'üles on neli platvormi', 'siit näeb Karula kuppleid', 'prügi võta kaasa', 'telkida tohib, norisea vaikselt'], look: { top: 0x3f6a4a, hair: 0x8a5a30, age: 45, female: 1 } }); }
      { const x = -7, z = -6, y = maa(x, z); b(x - .06, y - .3, z - .06, x + .06, y + 1.6, z + .06, TU, true); const s = K.silt('HARIMÄGI\n211 m merepinnast', 1.6, .8, { bg: '#f1ead8', fg: '#2f5a3a' }); s.position.set(x, y + 1.7, z + .08);
        K.tegu({ id: 'silt', x, z: z + 1.2, y, r: 1.3, label: 'Loe silti', fn: () => g().say(g().P, K.pick(['kõrgemal kui maja, madalam kui Munamägi', 'kakssada üksteist meetrit. jalad teavad']), 2.8) }); }
    },
    kauge(K) { World.ground(X0, Z0); torn(K, 0); },
    sees: {
      tipp: { valis: true, h: 3.5, auk: false, valgus: { taevas: 0xe6eeff, maa: 0x8c887c }, tee(K) {
        const g = () => K.G, o = K.o, M = c => K.mat(c);
        const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        torn(K, 1); K.pind(-2.45, -2.45, 2.45, 2.45, H);
        for (const [x0, z0, x1, z1] of [[-2.45, -2.45, 2.45, -2.35], [-2.45, 2.35, 2.45, 2.45], [-2.45, -2.45, -2.35, 2.45], [2.35, -2.45, 2.45, 2.45]]) { K.takista(x0, H - .2, z0, x1, H + 1.3, z1); b(x0, H + 1.05, z0, x1, H + 1.15, z1, PU); b(x0, H + .5, z0, x1, H + .58, z1, ME); }
        for (const x of [-2.4, 2.4]) for (const z of [-2.4, 2.4, -.8, .8]) b(x - .05, H, z - .05, x + .05, H + 1.1, z + .05, ME);
        K.uks(-2.1, 0, H2, { to: null, label: 'Roni alla', w: 1, y: H });
        K.asi('pink', .6, 1.9, PI, { y: H }); K.iste(.6, 1.9, PI, { h: .45, y: H });
        const t = K.inimene({ x: 1.4, z: -1.5, y: H, a: -.6, nimi: 'linnuvaatleja Ilmar', jutt: ['TSSS. kotkas', 'see oli vares', 'selge ilmaga näeb Lätti', 'kõrgus ei häiri, häirib tuul', 'termoses on tee, ausõna'], look: { top: 0x6a6a3a, hair: 0xb8b8b8, glasses: 1, age: 63 } });
        K.tegu({ id: 'vaata', x: 0, z: -1.8, y: H, r: 1.3, label: 'Vaata kaugele', fn: () => { const n = o.vaade = (o.vaade || 0) + 1; g().say(g().P, ['ainult mets ja kuplid', 'keegi niidab seal, ma näen', 'meie opel on sealt väike nagu herilane', 'Lätti paistab. vist'][(n - 1) % 4], 2.6); if (n == 1) g().add(80, 'vaatasid Harimäe tornist'); } });
        K.tegu({ id: 'yyh', x: 1.8, z: .5, y: H, r: 1.1, label: 'Hüüa üle metsa', fn: () => { g().say(g().P, K.pick(['HEEEI', 'KUS MA OLEN', 'TOOGE VORSTI']), 2.2); g().hiljem(1.6, () => g().say(t, K.pick(['nüüd on kotkas läinud', 'kaja vastas: ei']), 2.4)); } });
      } }
    }
  });
}
