// Vesiroosi park in Rapla: the pond with water lilies and ducks to feed, a feeding post on the bank, benches, swings and a slide, a signboard. Frame: between the playground and the pond, +z south.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'rapla_vesiroosi', nimi: 'Vesiroosi park', x: 4704, z: 47746, a: 0, r: 55, kaugus: 300, takso: [4655, 47731, 0], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), PU = M(0x8a6038), TU = M(0x54361f);
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id: 'vroos_' + id, x, z, y, r, label, fn });
      // the shore: the first place north of here where the ground goes under, and the water lies 1.5 m above the bottom
      let vesi = 1e9; for (let z = 0; z >= -30; z -= 2) vesi = Math.min(vesi, maa(0, z)); vesi += 1.45; // the pond lies flat on its deepest bed
      let kallas = 0; while (kallas > -30 && maa(0, kallas) > vesi - .1) kallas -= .5;
      const zz = kallas - 1.5, sz = -2.6;
      // the feeding post on the bank: the map's water reaches further up the shore than what is seen, so no jetty
      { const h = maa(1, sz - .4); K.box(.94, h - .3, sz - .46, 1.06, h + 1.2, sz - .34, TU); K.silt('SÖÖDA\nMIND', .5, .45, { bg: '#e8e0c8', fg: '#3a2a10' }).position.set(1, h + 1.2, sz - .32); }
      // lilies
      for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (2 + (i * 1.7) % 6), z = kallas - 2 - (i * 2.3) % 9; K.mesh(new T.CylinderGeometry(.35, .35, .02, 9, 1, false, .5, 5.6), M(0x3f7a34), x, vesi + .02, z); if (i % 3 == 0) K.mesh(new T.ConeGeometry(.13, .16, 7), M(0xf6f2e6), x, vesi + .12, z); }
      // ducks
      const pardid = []; for (let i = 0; i < 5; i++) { const g = new T.Group(); for (const [geo, c, x, y, z] of [[new T.SphereGeometry(.17, 8, 6).scale(1, .7, 1.5), 0x7a6248, 0, .09, 0], [new T.SphereGeometry(.09, 8, 6), i % 2 ? 0x2a6a44 : 0x8a7050, 0, .27, .2], [new T.ConeGeometry(.035, .1, 6).rotateX(PI / 2), 0xe0a020, 0, .26, .31]]) g.add(K.mesh(geo, M(c), x, y, z)); K.g.add(g); K.lahti(g); pardid.push(g); }
      let toit = 0; K.tick((dt, t) => { toit = Math.max(0, toit - dt); pardid.forEach((p, i) => { const a = t * .25 + i * 1.26, r = toit ? 1.1 + i * .2 : 3 + i % 3; p.position.set(Math.sin(a) * r, vesi + Math.sin(t * 2 + i) * .02, zz - (toit ? .4 : 3.5) + Math.cos(a) * r * (toit ? .4 : .8)); p.rotation.y = a + PI / 2; }); });
      tegu('pardid', 0, sz, 'Sööda parte', () => { const g = G(), n = o.pardid = (o.pardid || 0) + 1; toit = 8; g.fx?.('splash'); g.say(g.P, ['prääks ise ka', 'see üks on ahne', 'sai on otsas, parte mitte', 'nad teavad mind juba'][(n - 1) % 4], 2.6); if (n == 1) g.add(60, 'söötsid parte'); }, 1.6);
      // benches and board
      for (const x of [-4, 4]) { const h = maa(x, -.6); K.asi('pink', x, -.6, PI, { y: h }); K.iste(x, -.6, PI, { h: .48, y: h }); }
      { const h = maa(-7, 3); for (const x of [-7.7, -6.3]) K.box(x - .06, h - .3, 2.94, x + .06, h + 1.8, 3.06, TU); K.box(-7.9, h + .8, 2.96, -6.1, h + 1.8, 3.03, TU, false); K.silt('VESIROOSI PARK\nujumine omal vastutusel\npardid ka', 1.7, .9, { bg: '#2e5a4a', fg: '#f0ecd8' }).position.set(-7, h + 1.3, 3.05); }
      // swing
      { const x = 8, z = 9, h = maa(x, z); for (const q of [-1.4, 1.4]) for (const s of [-1, 1]) { const m = K.mesh(new T.CylinderGeometry(.06, .06, 2.7, 6), M(0xc83a30), x + q, h + 1.25, z + s * .5); m.rotation.x = -s * .36; K.ring(x + q, z + s * .9, .1, h - .5, h + 1); } K.box(x - 1.5, h + 2.45, z - .07, x + 1.5, h + 2.57, z + .07, M(0xc83a30), false);
        const kiik = new T.Group(); for (const q of [-.35, .35]) kiik.add(K.mesh(new T.BoxGeometry(.03, 1.9, .03), M(0x3a3a3c), q, -.95, 0)); kiik.add(K.mesh(new T.BoxGeometry(.8, .07, .3), PU, 0, -1.92, 0)); kiik.position.set(x, h + 2.45, z); K.g.add(kiik); K.lahti(kiik);
        let hoog = 0; K.tick((dt, t) => { hoog = Math.max(0, hoog - dt * .08); kiik.rotation.x = Math.sin(t * 2.6) * hoog; });
        tegu('kiik', x, z + 1.5, 'Lükka kiike', () => { const g = G(), n = o.kiik = (o.kiik || 0) + 1; hoog = Math.min(1, hoog + .4); g.fx?.('swing'); g.say(g.P, ['kriuks', 'KÕRGEMALE', 'kedagi peal pole, aga lõbus'][(n - 1) % 3], 2); if (n == 3) g.add(40, 'kiigutasid tühja kiike'); }); }
      // slide
      { const x = -8, z = 9, h = maa(x, z); const m = K.mesh(new T.BoxGeometry(.7, .08, 2.6), M(0xe8b830), x, h + .85, z + .9); m.rotation.x = .62; K.box(x - .45, h + 1.55, z - 1, x + .45, h + 1.65, z - .1, PU, false); for (const q of [-.4, .4]) for (const v of [-.95, -.15]) K.box(x + q - .05, h - .3, z + v - .05, x + q + .05, h + 2.3, z + v + .05, M(0x2a6ab0), false); for (let i = 0; i < 5; i++) K.box(x - .35, h + .25 + i * .3, z - 1.5 + i * .11, x + .35, h + .31 + i * .3, z - 1.38 + i * .11, TU, false); K.takista(x - .5, h - .5, z - 1.5, x + .5, h + 1.6, z + 1.9);
        tegu('liug', x, z + 2.7, 'Proovi liumäge', () => { const g = G(); g.fx?.('boing'); g.say(g.P, K.pick(['perse jäi kinni', 'VIUH. kaks meetrit', 'see on lastele, mine ära']), 2.4); }); }
    }
  });
}
