// Väike-Maarja muuseum: the generated house on Pikk tn with its sign over the door; inside a village room (stove, spinning wheel, scales) and the writers' room. Frame: the door of the house, +z out to the east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tuba = (K, z0, z1, sein) => { const M = c => K.mat(c);
    K.pind(-5, z0, 5, z1, 0); K.box(-5.2, -.2, z0 - .2, 5.2, 0, z1 + .2, M(0x8a6844), false); K.box(-5.2, 3.2, z0 - .2, 5.2, 3.3, z1 + .2, M(0xe8e2d4), false);
    for (const [a, b, c, d] of [[-5.1, z0, -5.1, z1], [5.1, z0, 5.1, z1], [-5.2, z0 - .1, 5.2, z0 - .1], [-5.2, z1 + .1, 5.2, z1 + .1]]) K.sein(a, b, c, d, { h: 3.2, t: .2, m: M(sein) });
    for (const x of [-4.97, 4.97]) for (const z of [z0 + 2.2, z1 - 2.2]) { K.box(x - .02, 1, z - .7, x + .02, 2.4, z + .7, M(0xf4f0e4), false); K.box(x - .03, 1.1, z - .6, x + .03, 2.3, z + .6, K.mat(0xaac4d8, { emissive: 0x506070 }), false); } };
  const uksetahvel = (K, z, s) => { K.box(-.6, 0, z, .6, 2.2, z + s * .05, K.mat(0x5a3820), false); K.box(.35, 1, z + s * .05, .45, 1.1, z + s * .1, K.mat(0xc8a040), false); };
  Koht({
    id: 'vaike_maarja_muuseum', nimi: 'Väike-Maarja muuseum', x: 86915.1, z: 31412.1, a: 1.553, r: 20, kaugus: 300, jata: true, takso: [86925, 31412, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      K.pind(-1.4, 0, 1.4, 1.6, .06); K.box(-1.4, -.4, 0, 1.4, .06, 1.6, M(0xa8a294), false);
      const s = K.silt('VÄIKE-MAARJA MUUSEUM', 4.2, .5, { bg: '#3a2a1c', fg: '#f0dca0' }); s.position.set(-4.6, maa(-4.6, .9) + 1.7, .9); for (const u of [-6.4, -2.8]) K.box(u, maa(u, .9) - .3, .82, u + .08, maa(-4.6, .9) + 1.95, .9, M(0x54361f));
      K.uks(0, 0, 0, { to: 'kyla', label: 'Astu muuseumi', w: 1.6 });
      { const y = maa(2.6, .8); for (const x of [2.2, 2.75]) { K.cyl && K.mesh(K.cyl(.22, .22, .55, 10), M(0xb8c0c4), x, y + .28, .7); K.mesh(K.cyl(.1, .2, .18, 10), M(0xb8c0c4), x, y + .62, .7); K.ring(x, .7, .23, y, y + .7); } }
      { const x = 4.6, y = maa(x, .9); K.box(x - .9, y + .4, .6, x + .9, y + .47, 1.05, M(0x7a5430)); for (const u of [-.8, .7]) K.box(x + u, y - .2, .65, x + u + .1, y + .4, 1, M(0x54361f), false); K.iste(x, .85, 0, { h: .47, y }); }
    },
    sees: {
      kyla: { h: 3.2, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G; tuba(K, -8, 0, 0xd8ccb0);
        uksetahvel(K, 0, -1); K.uks(0, -.1, PI, { to: null, label: 'Mine välja' }); uksetahvel(K, -8, 1); K.uks(0, -7.9, 0, { to: 'kirj', label: 'Kirjanike tuppa' });
        const s = K.silt('KIRJANIKUD', 1.6, .36, { bg: '#3a2a1c', fg: '#f0dca0' }); s.position.set(0, 2.55, -7.98);
        K.asi('ahi', -4.2, -7, H2 / 2); K.asi('laud', 2.8, -2.6, 0); for (const x of [2.1, 3.5]) K.asi('taburet', x, -1.8, 0);
        // the spinning wheel
        { K.box(-3.6, .5, -3.4, -2.6, .58, -3, M(0x7a5430), false); for (const x of [-3.55, -2.7]) K.box(x, 0, -3.3, x + .08, .5, -3.1, M(0x54361f), false); K.takista(-3.7, 0, -3.5, -2.5, 1.2, -2.9);
          const r = new T.Group(); r.position.set(-3.35, 1, -3.2); const t = new T.Mesh(new T.TorusGeometry(.38, .03, 5, 20), M(0x54361f)); r.add(t); for (let i = 0; i < 4; i++) { const k = new T.Mesh(new T.BoxGeometry(.74, .03, .03), M(0x8a6038)); k.rotation.z = i * PI / 4; r.add(k); } K.g.add(r); K.lahti(r);
          let v = 0; K.tick(dt => { if (v > 0) { r.rotation.z += dt * v; v -= dt * 3; } });
          K.tegu({ id: 'vokk', x: -3.1, z: -2.4, label: 'Keeruta vokki', fn: () => { v = 8; const g = G(); g.say(g.P, K.pick(['vurr. sokk valmis v', 'vanaema tegi kiiremini', 'lõnga pole, ainult vurr']), 2.4); if (!o.vokk) { o.vokk = 1; g.add(40, 'keerutasid vokki'); } } }); }
        // the old scales
        { K.box(3.6, 0, -6.6, 4.6, .12, -5.6, M(0x3a3a40), false); K.box(4.05, .12, -6.6, 4.17, 1.4, -6.48, M(0x3a3a40)); K.box(3.6, 1.35, -6.6, 4.6, 1.42, -6.5, M(0xb89a50), false);
          K.tegu({ id: 'kaal', x: 3.4, z: -5.4, label: 'Kaalu end', fn: () => { const g = G(); g.say(g.P, K.pick(['kuus puuda ja pirukas', 'kaal ütles "järgmine"', 'viljakott oli kergem', 'ainult saapad kaaluvad nii']), 2.4); if (!o.kaal) { o.kaal = 1; g.add(30, 'kaalusid end puudades'); } } }); }
        K.tegu({ id: 'leht', x: 2.8, z: -3.6, label: 'Loe vana lehte', fn: () => { const g = G(); g.say(g.P, K.pick(['"lehm leitud, omanik mitte"', '"kõrts kinni, rahvas nutab"', '"koolmeister otsib naist ja ahjupuid"', '"ilm: nagu eile"']), 2.8); } });
        K.inimene({ x: 1.6, z: -5.6, a: -.3, nimi: 'giid Maie', pose: 'seisab', jutt: ['siin oli kihelkonnakool', 'ahju küte on omavalitsuse rida', 'eksponaate ei näpita. näpi vokki', 'kirjanikud on teises toas'], look: { top: 0x5a6a4a, hair: 0xb8a890, female: 1, glasses: 1, age: 58 } });
        K.valgus(0, 2.8, -4, 0xffe4b8, 7, 10);
      } },
      kirj: { h: 3.2, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G; tuba(K, -16, -8, 0x8a9a86);
        uksetahvel(K, -8, -1); K.uks(0, -8.1, PI, { to: 'kyla', label: 'Küla tuppa' });
        for (const x of [-3.6, -2.4, 2.4, 3.6]) K.asi('raamaturiiul', x, -15.75, 0);
        K.asi('kirjutuslaud', 0, -14, 0); K.asi('tool', 0, -15, 0); K.iste(0, -15, 0, { h: .46 });
        K.box(-.25, .76, -14.2, .25, .9, -13.9, M(0x222226), false); K.box(-.18, .9, -14.15, .18, 1.12, -14.12, M(0xf4f0e4), false); K.box(.45, .76, -14.1, .55, .92, -14, M(0x2a3a6a), false);
        // a bust on its plinth
        K.box(-4.6, 0, -12.3, -4, 1.1, -11.7, M(0xd8d0c0)); K.mesh(K.cyl(.18, .3, .3, 10), M(0xe8e4da), -4.3, 1.25, -12); K.mesh(K.sph(.19), M(0xe8e4da), -4.3, 1.58, -12);
        K.tegu({ id: 'bust', x: -3.3, z: -12, label: 'Tervita kirjanikku', fn: () => { const g = G(); g.say(g.P, K.pick(['tere. olen su fänn', 'lugesin kokkuvõtet', 'sul on ilus nina']), 2.2); g.hiljem(2.3, () => g.say(g.P, 'vaikib. tark mees', 2.2)); if (!o.bust) { o.bust = 1; g.add(30, 'tervitasid kirjanikku'); } } });
        K.box(3, 0, -12.6, 4.4, .9, -11.4, M(0x54361f)); K.box(3.05, .9, -12.55, 4.35, .93, -11.45, M(0x2e5a3a), false); for (let i = 0; i < 3; i++) K.box(3.15 + i * .4, .93, -12.3 + i * .08, 3.45 + i * .4, .95, -11.85 + i * .08, M(0xf0e8d0), false);
        K.tegu({ id: 'kasikiri', x: 2.5, z: -11.6, label: 'Sirvi käsikirju', fn: () => { const g = G(), n = o.kasi = (o.kasi || 0) + 1; g.say(g.P, ['käekiri nagu arstil', 'siin on kohviplekk. ajalooline', '"lõpetan homme" ... 1923', 'serval on poenimekiri'][(n - 1) % 4], 2.6); if (n == 1) g.add(50, 'sirvisid käsikirju'); } });
        K.tegu({ id: 'luule', x: 0, z: -12.9, label: 'Kirjuta luuletus', fn: () => { const g = G(); g.say(g.P, K.pick(['"oh Opel, mu Opel, sa rooste"', '"õlu on külm, süda soe"', '"Torja magab, Kak norskab"']), 3); if (!o.luule) { o.luule = 1; g.add(80, 'kirjutasid luuletuse'); } } });
        K.valgus(0, 2.8, -12, 0xffe4b8, 7, 10);
      } }
    }
  });
}
