// Harju county museum in Keila manor: the long pale manor house with a red hip roof, the back wing towards the river, the porch on the path side; a limestone piece of the old castle wall in the park. Frame: the middle of the main house, +z the front (south-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe8d49a, VALGE = 0xf4efe0, KAT = 0x8a3c30, SOK = 0x8d8a82, H = 7, KV = 0xa8a494;
  // the three parts on the real outline: x0, x1, z0, z1
  const OSAD = [[-21.6, 17.1, -5, 5.4], [1, 14.4, -19.3, -5], [-8, 1, 5.4, 8.3]];
  const maja = (K, lahe) => {
    const M = c => K.mat(c);
    OSAD.forEach(([x0, x1, z0, z1], i) => {
      K.box(x0, -.6, z0, x1, H, z1, M(VA));
      // hip roof: a flat-topped pyramid over the part
      const w = x1 - x0 + .9, d = z1 - z0 + .9, g = new T.CylinderGeometry(.707 * .25, .707, 1, 4).rotateY(PI / 4), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), top = p.getY(k) > 0; if (top) { const sx = Math.sign(Math.round(x * 100)), sz = Math.sign(Math.round(z * 100)); p.setX(k, sx * Math.max(.04, (w - d) / 2 / w + (w < d ? .04 : 0))); p.setZ(k, sz * Math.max(.04, (d - w) / 2 / d + (d < w ? .04 : 0))); } } g.computeVertexNormals();
      K.mesh(g.scale(w, i == 2 ? 2 : 3.4, d), M(KAT), (x0 + x1) / 2, H + (i == 2 ? 1 : 1.7), (z0 + z1) / 2);
      if (!lahe) return;
      K.box(x0 - .08, -.6, z0 - .08, x1 + .08, .6, z1 + .08, M(SOK), false); K.box(x0 - .14, H - .3, z0 - .14, x1 + .14, H + .05, z1 + .14, M(VALGE), false); K.box(x0 - .06, 3.5, z0 - .06, x1 + .06, 3.68, z1 + .06, M(VALGE), false);
    });
    for (const x of [-15, 10]) K.box(x - .45, H + 1.5, -.5, x + .45, H + 4, .5, M(0xd8cca8), false);
  };
  const aken = (K, x, z, a, y) => { const M = c => K.mat(c); K.kastR(x, z, a, .75, .07, y, y + 2, M(VALGE), false); K.kastR(x, z, a, .6, .09, y + .14, y + 1.86, M(0x34424e), false); K.kastR(x, z, a, .04, .11, y + .14, y + 1.86, M(VALGE), false); K.kastR(x, z, a, .6, .11, y + 1.2, y + 1.27, M(VALGE), false); };
  Koht({
    id: 'keila_muuseum', nimi: 'Harjumaa muuseum', x: -16951.3, z: 13941.7, a: -.722, r: 45, kaugus: 350, etak: [614595], takso: [-16988, 13926, -2.33],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(K, 1);
      for (const y of [.9, 4.3]) {
        for (let x = -19.5; x < 16; x += 3.1) { if (!(x > -9 && x < 2)) aken(K, x, 5.4, 0, y); if (!(x > 0 && x < 15.5)) aken(K, x, -5, PI, y); }
        for (const x of [-6, -1]) aken(K, x, 8.3, 0, y);
        for (let z = -17; z < -6; z += 3.4) { aken(K, 1, z, -H2, y); aken(K, 14.4, z, H2, y); }
        for (const x of [4.5, 10.8]) aken(K, x, -19.3, PI, y); for (const z of [-2.2, 2.4]) { aken(K, -21.6, z, -H2, y); aken(K, 17.1, z, H2, y); }
      }
      aken(K, -3.5, 8.3, 0, 4.3);
      // the front door under a gable, two white columns, the steps
      K.box(-4.6, 0, 8.25, -2.4, 3, 8.4, M(VALGE), false); K.box(-4.3, 0, 8.3, -2.7, 2.6, 8.45, M(0x5a3a26), false); K.box(-6, -.4, 8.3, -1, .1, 10.2, M(0xb4ac9c), false); for (const x of [-5.4, -1.6]) { const y = maa(x, 9.7); K.mesh(new T.CylinderGeometry(.18, .22, 3.2, 10), M(VALGE), x, 1.6, 9.7); K.ring(x, 9.7, .25, y - 1, 3.2); } K.box(-6, 3.2, 8.3, -1, 3.55, 10.1, M(VALGE), false); K.mesh(new T.CylinderGeometry(1, 1, 1.6, 3).rotateX(-H2).scale(2.9, .7, 1), M(KAT), -3.5, 3.9, 9.3);
      K.uks(-3.5, 8.3, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.8 });
      { const s = K.silt('HARJUMAA MUUSEUM', 4, .55, { bg: '#f4efe0', fg: '#4a2a18' }); s.position.set(-3.5, 6.65, 8.42); K.g.add(s); K.lahti(s); }
      // what is left of the old castle: a ragged wall in the park
      let s = 5; const juh = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 14; i++) { const x = -33 + i * .2, z = -14 + i * 1.3, y = maa(x, z), h = i == 6 || i == 7 ? .4 : 1.2 + juh() * 3; K.kastR(x, z, .15, .55, .68, y - .8, y + h, M(i % 2 ? KV : 0x98947f)); }
      for (let i = 0; i < 8; i++) { const x = -34 + juh() * 5, z = -12 + juh() * 16, y = maa(x, z); K.kastR(x, z, juh() * 3, .3, .25, y - .2, y + .2 + juh() * .2, M(KV), false); }
      K.tegu({ id: 'vare', x: -29, z: -4, y: maa(-29, -4), r: 2.4, label: 'Uuri linnuse müüri', fn: () => { const g = G(), n = o.vare = (o.vare || 0) + 1; g.say(g.P, ['siin oli linnus. enne', 'kivi nagu kivi, ainult vanem', 'keegi on siia nime kraapinud', 'ohvrikivi on ka kuskil'][(n - 1) % 4], 2.6); if (n == 1) g.add(50, 'uurisid Keila linnusevaret'); } });
      { const x = 8, z = 13, y = maa(x, z); K.box(x - 1.1, y + .4, z - .3, x + 1.1, y + .48, z + .3, M(0x7a5432)); K.box(x - 1.1, y + .55, z + .25, x + 1.1, y + .95, z + .33, M(0x7a5432), false); for (const d of [-1, .9]) K.box(x + d, y - .3, z - .25, x + d + .1, y + .4, z + .25, M(0x2c2a28), false); K.iste(x, z - .02, PI, { h: .48, y }); }
      K.inimene({ x: 1.6, z: 11, y: maa(1.6, 11), a: -.4, nimi: 'aednik Valdur', pose: 'seisab', jutt: ['muru ei niida ennast ise', 'mõisnik ei tule enam tagasi', 'vare on seal, ära roni', 'jõgi on selja taga'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 59 } });
    },
    kauge(K) { maja(K, 0); },
    sees: {
      saal: { h: 3.4, valgus: { taevas: 0xfff4e0, maa: 0x7a6a56 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), x0 = -10, x1 = 8, z0 = -4.5, z1 = 8.1, H = 3.4, SE = M(0xc8d0b8);
        K.pind(x0, z0, x1, z1, 0); K.box(x0, -.1, z0, x1, 0, z1, M(0x8a6440), false); K.box(x0, H, z0, x1, H + .1, z1, M(0xf4f0e4), false);
        K.box(x0 - .2, 0, z0 - .2, x1 + .2, H, z0, SE); K.box(x0 - .2, 0, z1, x1 + .2, H, z1 + .2, SE); K.box(x0 - .2, 0, z0, x0, H, z1, SE); K.box(x1, 0, z0, x1 + .2, H, z1, SE);
        K.box(x0, 0, z0, x1, .9, z0 + .05, M(VALGE), false); K.box(x1 - .05, 0, z0, x1, .9, z1, M(VALGE), false);
        K.box(-4.4, 0, z1 - .06, -2.6, 2.6, z1, M(0x5a3a26), false); K.uks(-3.5, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.8 });
        for (const x of [-8, -4, 0, 4]) { K.box(x - .6, 1, z0 + .05, x + .6, 2.8, z0 + .08, K.mat(0xbcd8e8, { emissive: 0x40545c }), false); K.box(x - .03, 1, z0 + .08, x + .03, 2.8, z0 + .1, M(VALGE), false); }
        K.box(x0, 0, .5, x0 + .08, 2.6, 2.3, M(0x6a4a30), false); K.uks(x0 + .1, 1.4, H2, { to: 'riided', label: 'Mine rahvariiete tuppa', w: 1.6 });
        const at = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.3, label, fn });
        // the spinning wheel
        K.box(5.6, .4, -2.9, 6.8, .46, -2.5, M(0x7a5432), false); for (const x of [5.7, 6.65]) K.box(x, 0, -2.85, x + .07, .4, -2.55, M(0x4a2f1c), false); const ratas = K.mesh(new T.TorusGeometry(.45, .04, 6, 16), M(0x8a6438), 5.9, 1, -2.7); K.lahti(ratas); for (let i = 0; i < 4; i++) K.mesh(new T.BoxGeometry(.85, .03, .03).rotateZ(i * PI / 4), M(0x8a6438), 0, 0, 0, ratas); K.box(6.55, .46, -2.75, 6.65, 1.2, -2.65, M(0x4a2f1c), false); K.mesh(new T.SphereGeometry(.13, 8, 6), M(0xe8e2d0), 6.6, 1.3, -2.7); K.takista(5.4, 0, -3, 6.9, 1.2, -2.4);
        let hoog = 0; K.tick(dt => { hoog = Math.max(0, hoog - dt * 2); ratas.rotation.z += hoog * dt; });
        at('vokk', 6.1, -1.6, 'Keeruta vokki', () => { const g = G(); hoog = 6; g.say(g.P, K.pick(['vurrr', 'lõng läks sõlme', 'vanaema oskaks']), 2.2); if (!o.vokk) { o.vokk = 1; g.add(40, 'keerutasid vokki'); } });
        // the butter churn and the old radio on a chest
        K.mesh(new T.CylinderGeometry(.22, .28, .9, 10), M(0x9a7448), 2.2, .45, -3.6); K.box(2.17, .9, -3.63, 2.23, 1.5, -3.57, M(0x4a2f1c), false); K.ring(2.2, -3.6, .3, 0, 1);
        at('voi', 2.2, -2.6, 'Tambi võid', () => { const g = G(), n = o.voi = (o.voi || 0) + 1; g.say(g.P, ['plõks plõks', 'ikka veel koor', 'käsi sureb ära', 'VÕI. päris või'][(n - 1) % 4], 2.2); if (n == 4) g.add(70, 'tampisid võid'); });
        K.box(-7.6, 0, -4.2, -6, .7, -3.4, M(0x6a3a28)); K.box(-7.2, .7, -4, -6.4, 1.15, -3.6, M(0x4a2f1c), false); K.box(-7.1, .8, -3.59, -6.8, 1.05, -3.58, M(0xd8c890), false);
        at('raadio', -6.8, -2.6, 'Keera raadiot', () => { const g = G(); g.say(g.P, K.pick(['krrr. ilmateade. krrr', 'mängib lõõtspill', 'ainult sahin']), 2.4); });
        // the desk, the guide, a bench
        K.box(2.6, 0, 3, 4.8, 1, 3.7, M(0x6a4a30)); K.box(2.6, 1, 2.95, 4.8, 1.06, 3.75, M(0x3a2a22), false); K.box(3, 1.06, 3.2, 3.6, 1.1, 3.55, M(0xf4eede), false);
        K.box(-9.2, 0, 4.5, -8.6, .45, 6.9, M(0x7a5432)); K.iste(-8.9, 5.7, H2, { h: .48 });
        const giid = K.inimene({ x: 3.7, z: 4.4, a: PI, nimi: 'giid Marge', pose: 'seisab', jutt: ['elu Harjumaal, algusest peale', 'rahvariided on vasakul toas', 'võid võib tampida, eksponaat', 'sussid jalga. nali', 'õues on linnuse vare'], look: { top: 0x2a4a6a, hair: 0xd8b860, age: 44, female: 1 } });
        at('pilet', 3.7, 1.9, 'Osta pilet (3 €)', () => { const g = G(); if (o.pilet) return g.say(giid, 'sul juba on', 2); if (!g.maksa?.(3)) return g.say(giid, 'kolm eurot, palun', 2.4); o.pilet = 1; g.say(giid, 'aitäh. kleepsu ei anna', 2.4); g.add(40, 'ostsid muuseumipileti'); });
        { const q = K.silt('ELU HARJUMAAL', 3, .5, { bg: '#4a2a18', fg: '#f0e6cc' }); q.position.set(x1 - .08, 2.4, .5); q.rotation.y = -H2; K.g.add(q); K.lahti(q); }
        K.valgus(-4, 3, 1, 0xfff0d4, 7, 11); K.valgus(4, 3, 0, 0xfff0d4, 6, 10);
      } },
      riided: { h: 3.4, valgus: { taevas: 0xfff0dc, maa: 0x7a5a46 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), x0 = -21.2, x1 = -10, z0 = -4.5, z1 = 5, H = 3.4, SE = M(0xd8b8a0);
        K.pind(x0, z0, x1, z1, 0); K.box(x0, -.1, z0, x1, 0, z1, M(0x8a6440), false); K.box(x0, H, z0, x1, H + .1, z1, M(0xf4f0e4), false);
        K.box(x0 - .2, 0, z0 - .2, x1 + .2, H, z0, SE); K.box(x0 - .2, 0, z1, x1 + .2, H, z1 + .2, SE); K.box(x0 - .2, 0, z0, x0, H, z1, SE); K.box(x1, 0, z0, x1 + .2, H, z1, SE);
        K.box(x1 - .08, 0, .5, x1, 2.6, 2.3, M(0x6a4a30), false); K.uks(x1 - .1, 1.4, -H2, { to: 'saal', label: 'Mine tagasi saali', w: 1.6 });
        for (const x of [-19, -15.6, -12.4]) K.box(x - .6, 1, z1 - .08, x + .6, 2.8, z1 - .05, K.mat(0xbcd8e8, { emissive: 0x40545c }), false);
        // five folk costumes on stands: striped skirts and dark coats
        const V = [[0xa82c2c, 0x2a3a6a], [0x2a5a3a, 0xc08a2a], [0x2a2a3a, 0xa82c2c], [0x7a2a4a, 0x3a6a5a], [0x2a4a7a, 0xd8d0c0]];
        V.forEach(([a, b], i) => { const x = -19.8 + i * 2.1, z = -3.4; K.box(x - .5, 0, z - .5, x + .5, .25, z + .5, M(0x4a2f1c));
          if (i % 2 == 0) { for (let k = 0; k < 14; k++) { const u = k / 14 * PI * 2; K.mesh(new T.CylinderGeometry(.04, .1, .85, 4), M(k % 2 ? a : b), x + Math.sin(u) * .24, .7, z + Math.cos(u) * .24).rotation.set(-Math.cos(u) * .17, 0, Math.sin(u) * .17); } K.mesh(new T.CylinderGeometry(.19, .24, .5, 10), M(0xf4efe0), x, 1.35, z); K.mesh(new T.CylinderGeometry(.2, .25, .34, 10, 1, true), M(a), x, 1.28, z); K.mesh(new T.SphereGeometry(.07, 8, 6).scale(1, 1, .4), M(0xd8d8e0), x, 1.45, z + .23); K.mesh(new T.CylinderGeometry(.17, .17, .14, 10), M(b), x, 1.94, z); }
          else { for (const d of [-.14, .14]) K.box(x + d - .09, .25, z - .1, x + d + .09, 1.05, z + .1, M(0x2a2420), false); K.mesh(new T.CylinderGeometry(.24, .32, .7, 10), M(i == 1 ? 0x2a2a30 : 0x4a4036), x, 1.3, z); K.mesh(new T.CylinderGeometry(.29, .29, .1, 10), M(a), x, 1.18, z); K.mesh(new T.CylinderGeometry(.16, .24, .18, 10), M(0x1c1c20), x, 1.98, z); }
          K.mesh(new T.SphereGeometry(.14, 8, 6), M(0xc8b090), x, 1.78, z); K.ring(x, z, .55, 0, 1.8); });
        const at = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.3, label, fn });
        at('seelik', -19.8, -2, 'Loe seelikutriipe', () => { const g = G(); g.say(g.P, K.pick(['neliteist. sain sassi', 'igal kihelkonnal oma triip', 'minu triip on puudu']), 2.4); });
        at('kyb', -15.6, -2, 'Uuri sõlge', () => { const g = G(); g.say(g.P, K.pick(['suur nagu taldrik', 'hõbe. ära hammusta', 'sellega saab ka kuuli kinni']), 2.4); if (!o.solg) { o.solg = 1; g.add(30, 'uurisid rahvariideid'); } });
        // try a hat on at the mirror
        K.box(x0 + .02, .5, -.2, x0 + .06, 2.3, 1.2, K.mat(0xbcd0d8, { emissive: 0x303c40 }), false); K.box(x0 + .02, .45, -.3, x0 + .05, 2.4, 1.3, M(0x6a4a30), false);
        K.box(x0 + .1, 0, 1.8, x0 + .8, .8, 2.8, M(0x6a4a30)); K.mesh(new T.CylinderGeometry(.14, .2, .22, 10), M(0x1c1c20), x0 + .45, .92, 2.3); K.mesh(new T.CylinderGeometry(.3, .3, .03, 12), M(0x1c1c20), x0 + .45, .82, 2.3);
        at('kaabu', x0 + 1.5, 1.4, 'Proovi kaabut', () => { const g = G(), n = o.kaabu = (o.kaabu || 0) + 1; g.say(g.P, ['peremees. kohe näha', 'kõrvad jäid välja', 'peas istub nagu pott'][(n - 1) % 3], 2.4); if (n == 1) g.add(50, 'proovisid vana kaabut'); });
        // a dowry chest
        K.box(-13.4, 0, 3.6, -11.8, .65, 4.5, M(0x2a5a5a)); K.box(-13.45, .65, 3.55, -11.75, .78, 4.55, M(0x1c3c3c), false); for (const x of [-13.1, -12.2]) K.box(x, 0, 3.57, x + .1, .66, 3.6, M(0x2c2a28), false);
        at('kirst', -12.6, 2.7, 'Ava veimevakk', () => { const g = G(); g.say(g.P, K.pick(['kakskümmend paari kindaid', 'koi lendas välja', 'sokid. ikka sokid']), 2.4); });
        K.inimene({ x: -14, z: 1, a: .9, nimi: 'käsitöötädi Õie', pose: 'seisab', jutt: ['seeliku kudusin ise, talv otsa', 'mees sai vöö, rohkem polnud vaja', 'katsu silmadega', 'kaabu võid proovida'], look: { top: 0xf0ece0, hair: 0xc8c8c8, glasses: 1, age: 73, female: 1 } });
        K.valgus(-17.5, 3, 0, 0xfff0d4, 7, 10); K.valgus(-12.5, 3, 0, 0xfff0d4, 6, 9);
      } }
    }, tapp: []
  });
}
