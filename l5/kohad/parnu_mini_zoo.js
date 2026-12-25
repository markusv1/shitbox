// Pärnu mini zoo "Sisin ja Siuh": the corner house stays, a sign on its door, one room of snakes and spiders where one can hold a python.
{
  const T = THREE, PI = Math.PI, A = 146 * PI / 180;
  Koht({
    id: 'parnu_mini_zoo', nimi: 'Mini zoo Sisin ja Siuh', x: -12146.3, z: 116819.9, a: A, r: 14, kaugus: 200, jata: true, etak: [88315], takso: [-12140, 116810, 2.2],
    valis(K) {
      const s = K.silt('SISIN JA SIUH\nmini zoo', 3, 1.1, { bg: '#2f5a32', fg: '#f4e8a0' }); s.position.set(0, 3.1, .25); K.g.add(s);
      K.box(-.6, 0, .02, .6, 2.2, .12, K.mat(0x4a7a3a), false);
      K.uks(0, .3, 0, { to: 'zoo', label: 'Astu zoosse', w: 1.4 });
    },
    sees: {
      zoo: { h: 3, valgus: { taevas: 0xe8ffe0, maa: 0x6a5a48 }, tee(K) {
        const G = () => K.G, o = K.o, SEIN = K.mat(0x8fae7a), PUU = K.mat(0x7a5a34), LIIV = K.mat(0xd9c08a), KL = K.mat(0xbfe4ee, { transparent: true, opacity: .22, depthWrite: false });
        K.box(-4, -.2, -7, 4, 0, 0, K.mat(0x8a6a48), false); K.pind(-4, -7, 4, 0, 0);
        K.box(-4.2, 0, -7.2, -4, 3, 0, SEIN); K.box(4, 0, -7.2, 4.2, 3, 0, SEIN); K.box(-4, 0, -7.2, 4, 3, -7, SEIN);
        K.box(-4, 0, 0, -.8, 3, .2, SEIN); K.box(.8, 0, 0, 4, 3, .2, SEIN); K.box(-.8, 2.3, 0, .8, 3, .2, SEIN); K.box(-4, 3, -7, 4, 3.1, 0, K.mat(0xd8d2c0), false);
        K.box(-.8, 0, .1, .8, 2.3, .2, PUU);
        K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.4 });
        const terra = (x, z) => { K.box(x - .7, 0, z - .45, x + .7, .8, z + .45, PUU); K.box(x - .66, .8, z - .41, x + .66, .86, z + .41, LIIV, false); K.box(x - .68, .86, z - .43, x + .68, 1.55, z + .43, KL, false); K.box(x - .7, 1.55, z - .45, x + .7, 1.62, z + .45, PUU, false); };
        // a coiled snake: a few rings and a head
        const rong = (x, y, z, col) => { const m = K.mat(col); for (let i = 0; i < 3; i++) { const q = K.mesh(new T.TorusGeometry(.26 - i * .07, .05, 6, 14), m, x, y + i * .08, z); q.rotation.x = PI / 2; } K.mesh(new T.SphereGeometry(.07, 8, 6), m, x + .09, y + .26, z + .06); K.mesh(new T.SphereGeometry(.014, 5, 4), K.mat(0x111111), x + .12, y + .29, z + .12); };
        const amblik = (x, y, z) => { const m = K.mat(0x2a1a14); K.mesh(new T.SphereGeometry(.09, 8, 6), m, x, y + .09, z - .06); K.mesh(new T.SphereGeometry(.06, 8, 6), m, x, y + .08, z + .07); for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, k = i % 4; const q = K.mesh(new T.BoxGeometry(.2, .018, .018), m, x + s * .13, y + .07, z - .09 + k * .06); q.rotation.set(0, s * (k - 1.5) * .3, -s * .45); } };
        for (const [x, z] of [[-3.1, -2.2], [-3.1, -4.4], [3.1, -2.2], [3.1, -4.4], [-1.6, -6.4], [1.6, -6.4]]) terra(x, z);
        rong(-3.1, .9, -2.2, 0x6a9a2a); rong(-3.1, .9, -4.4, 0xc8581e); rong(-1.6, .9, -6.4, 0x3a3a3a); amblik(3.1, .86, -2.2); amblik(3.1, .86, -4.4); amblik(1.6, .86, -6.4);
        const hoidja = K.inimene({ x: .2, z: -5.9, a: 0, nimi: 'maojuht Ragne', pose: 'seisab', jutt: ['ta ei hammusta. täna', 'püüton on lihtsalt kallistaja', 'ämblik kardab sind rohkem', 'klaasi ära koputa', 'madu sööb korra nädalas. sina v'], look: { top: 0x2f5a32, hair: 0xc85a20, female: 1, age: 29 } });
        const madu = new T.Group(), M = new T.MeshLambertMaterial({ color: 0xd8b030 }), P = [[-.34, .75, .12], [-.3, 1.2, .14], [-.2, 1.46, 0], [0, 1.5, -.13], [.2, 1.46, 0], [.24, 1.2, .17], [.05, 1.05, .24], [-.14, 1.12, .27]].map(p => new T.Vector3(...p));
        madu.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 36, .055, 7), M)); const pea = new T.Mesh(new T.SphereGeometry(.085, 8, 6), M); pea.position.copy(P[P.length - 1]); madu.add(pea);
        let q = null;
        const lahku = () => { madu.removeFromParent(); if (q && G().P.sc === q) { G().P.sc = null; } q = null; };
        K.tick(() => { if (q && G().P.sc !== q) { madu.removeFromParent(); q = null; } });
        K.tegu({ id: 'madu', x: 0, z: -4.4, r: 1.6, label: 'Võta madu sülle', fn: () => { const g = G(), c = g.koht?.(K, 0, -4.4, 0); if (!c || g.P.sc) return; q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .12, 2.6], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { if (madu.parent !== m.body) m.body.add(madu); pea.position.x = -.14 + Math.sin(t * 1.3) * .07; m.armL?.rotation.set(-1.1, 0, .2); m.armR?.rotation.set(-1.1, 0, -.2); } }; g.say(hoidja, 'rahulikult. ta nuusutab', 2.6); g.hiljem?.(2.6, () => { if (g.P.sc === q) g.say(g.P, K.pick(['ta on soe. imelik', 'ära liiguta ära liiguta', 'me oleme nüüd sõbrad']), 2.4); }); if (!o.madu) { o.madu = 1; g.add(120, 'hoidsid püütonit süles'); } } });
        K.tegu({ id: 'tagasi', x: 0, z: -4.4, sc: 1, on: () => !!q && G().P.sc === q, label: 'Anna madu tagasi', fn: () => { lahku(); G().say(hoidja, 'tubli. keegi ei surnud', 2.4); } });
        K.tegu({ id: 'amblik', x: 2, z: -2.2, r: 1.5, label: 'Vaata ämblikku', fn: () => { const g = G(); g.say(g.P, K.pick(['kaheksa jalga. liiga palju', 'ta vaatab mind kaheksa silmaga', 'nagu Kerbi habe jalgadega']), 2.6); if (!o.amblik) { o.amblik = 1; g.add(30, 'vaatasid ämblikule silma'); } } });
        K.valgus(0, 2.6, -3.5, 0xfff0cc, 7, 12);
      } }
    }, tapp: []
  });
}
