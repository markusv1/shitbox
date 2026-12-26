// Kalvi manor by the sea (1913), a castle-like hotel: lanterns, flags and the hotel sign at the west wing door; inside the evening hall with the sea in the tall windows, a fireplace, a grand piano and a laid table. Frame: the door, +z out of the house.
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  Koht({
    id: 'kalvi_mois', nimi: 'Kalvi mõis', x: 115895.2, z: -9161, a: 0, r: 60, kaugus: 600, jata: true, takso: [115895.2, -9156, -1.75],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      silt(K, 'KALVI MÕIS\nhotell', 2.6, .9, 0, 3.2, .16, 0, { bg: '#2a3a30', fg: '#e8d8a0' });
      // awning and lanterns at the door
      K.box(-1.3, 2.55, 0, 1.3, 2.7, .7, M(0x6a2030), false); for (const x of [-1.2, 1.2]) { const h = maa(x, .6); K.box(x - .05, h, .55, x + .05, 2.55, .65, M(0x2a2a2c), false); K.ring(x, .6, .08, h, 3); }
      for (const x of [-2.2, 2.2]) { const h = maa(x, .4); K.box(x - .05, h, .35, x + .05, h + 1.6, .45, M(0x2a2a2c), false); K.box(x - .16, h + 1.6, .24, x + .16, h + 2, .56, K.mat(0xffdf90, { emissive: 0x907030 }), false); K.box(x - .2, h + 2, .2, x + .2, h + 2.08, .6, M(0x2a2a2c), false); K.ring(x, .4, .14, h, h + 2); }
      // two flags on the lawn toward the fountain circle
      for (const [x, c] of [[-4.5, 0x1e5aa8], [5.5, 0x8a2430]]) { const z = .5, h = maa(x, z); K.box(x - .04, h, z - .04, x + .04, h + 6, z + .04, M(0xd8d8dc), false); K.box(x + .04, h + 4.8, z - .02, x + 1.3, h + 5.9, z + .02, M(c), false); K.ring(x, z, .1, h, h + 3); }
      { const h = maa(3.6, .7); K.inimene({ x: 3.6, z: .7, y: h, a: -.6, nimi: 'portjee Oskar', pose: 'seisab', jutt: ['meri on teisel pool maja', 'kohvrid kannan, kassi mitte', 'õhtul saalis on soe', 'mu kübar on laenatud'], look: { age: 40, hair: 0x3a2a1a, top: 0x6a2030 } }); }
      K.uks(0, .2, 0, { to: 'saal', label: 'Mine õhtusaali', w: 1.6 });
    },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xffe8c8, maa: 0x6a5240, jou: .85 }, tee(K) {
        const G = () => K.G, M = c => K.mat(c), o = K.o, E = (c, e) => K.mat(c, { emissive: e });
        K.pind(-8, -12, 8, -.4, 0);
        for (let i = 0; i < 16; i++) K.box(-8 + i, -.2, -12, -7 + i, 0, -.4, M(i % 2 ? 0x8a6238 : 0x7a5430), false);
        K.box(-8, 4.6, -12, 8, 4.75, -.4, M(0xf0e8d8), false);
        K.box(-8.2, 0, -12.2, 8.2, 4.6, -12, M(0xd8c8a0)); K.box(-8.2, 0, -.4, 8.2, 4.6, -.2, M(0xd8c8a0)); K.box(-8.2, 0, -12, -8, 4.6, -.4, M(0xcdbb92)); K.box(8, 0, -12, 8.2, 4.6, -.4, M(0xcdbb92));
        K.box(-.8, 0, -.42, .8, 2.5, -.39, M(0x6a3a22), false);
        // three tall windows with the evening sea
        for (const x of [-4.4, 0, 4.4]) { const W = (y0, y1, c, d) => K.box(x - 1.1, y0, -11.99, x + 1.1, y1, -11.99 + d, c, false); W(.5, 1.7, E(0x2a4a6a, 0x182a3a), .02); W(1.7, 1.9, E(0xe0884a, 0x7a3a18), .025); W(1.9, 2.8, E(0xd8a878, 0x6a4a30), .02); W(2.8, 4, E(0x5a6a9a, 0x2a3050), .02); K.box(x - .5 + x * .05, 1.7, -11.98, x + .1 + x * .05, 2.05, -11.96, E(0xffc860, 0xc87820), false);
          for (const d of [-1.14, -.04, 1.06]) K.box(x + d, .45, -11.98, x + d + .08, 4.05, -11.93, M(0xf4f0e4), false); for (const y of [.45, 2.75, 4]) K.box(x - 1.14, y, -11.98, x + 1.14, y + .08, -11.92, M(0xf4f0e4), false); K.box(x - 1.4, .3, -11.95, x - 1.14, 4.3, -11.8, M(0x6a2030), false); K.box(x + 1.14, .3, -11.95, x + 1.4, 4.3, -11.8, M(0x6a2030), false); }
        K.tegu({ id: 'meri', x: 0, z: -10.8, r: 1.4, label: 'Vaata merd', fn: () => { const g = G(); g.say(g.P, K.pick(['päike kukub vette', 'Soomet ei paista, aga on', 'ilus. ära räägi kellelegi', 'laine nagu kalender, sama']), 2.8); if (!o.meri) { o.meri = 1; g.add(50, 'vaatasid merd mõisa aknast'); } } });
        // fireplace on the left wall
        K.box(-8, 0, -7.6, -7.3, 1.7, -4.4, M(0x8a847a)); K.box(-8, 1.7, -7.9, -7.15, 1.85, -4.1, M(0x55504a), false); K.box(-7.31, .15, -6.8, -7.28, 1.1, -5.2, M(0x141010), false); K.box(-8, 1.85, -6.6, -7.7, 4.6, -5.4, M(0x8a847a), false);
        const leek = [0, 1, 2, 3].map(i => { const q = K.mesh(new T.ConeGeometry(.13, .5, 5), E([0xff8a20, 0xffc040][i % 2], 0xc05010), -7.22, .4, -6.5 + i * .34); K.lahti(q); return q; });
        K.tick((dt, t) => leek.forEach((q, i) => { q.scale.y = 1 + Math.sin(t * 5 + i * 2) * .18; }));
        K.tegu({ id: 'kamin', x: -6.4, z: -6, r: 1.2, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['soe. sokid ka kohe', 'nii võiks magama jääda', 'vaikselt, puu praksub']), 2.4); } });
        for (const z of [-8.6, -3.4]) { K.box(-6.5, 0, z - .4, -5.7, .45, z + .4, M(0x2a4a3a)); K.box(-6.5, .45, z + (z < -6 ? -.4 : .25), -5.7, 1.1, z + (z < -6 ? -.25 : .4), M(0x2a4a3a), false); K.iste(-6.1, z, z < -6 ? 0 : PI, { h: .46 }); }
        // grand piano
        K.box(4.4, .7, -10.4, 6.4, 1.05, -8.6, M(0x141418), false); K.box(4.6, .7, -11, 5.8, 1.05, -10.4, M(0x141418), false); K.box(4.5, .74, -8.6, 6.3, .82, -8.3, M(0xf4f0e4), false); for (let i = 0; i < 10; i++) K.box(4.6 + i * .17, .82, -8.6, 4.68 + i * .17, .85, -8.45, M(0x141418), false); for (const [x, z] of [[4.55, -8.8], [6.25, -8.8], [5.2, -10.8]]) K.box(x - .06, 0, z - .06, x + .06, .7, z + .06, M(0x141418), false); K.takista(4.4, 0, -11.1, 6.4, 1.1, -8.3);
        K.box(5.05, .42, -8, 5.75, .5, -7.6, M(0x6a2030), false); for (const x of [5.1, 5.64]) K.box(x, 0, -7.95, x + .06, .42, -7.65, M(0x141418), false); K.iste(5.4, -7.8, PI, { h: .5 });
        K.tegu({ id: 'klaver', x: 5.4, z: -7.2, r: 1.2, label: 'Mängi klaverit', fn: () => { const g = G(); g.fx?.('choir'); g.say(g.P, K.pick(['kirbu valss. ainult', 'kaks klahvi on katki, need hääletud', 'aplaus jääb tulemata', 'see oli jazz, ausõna']), 2.6); } });
        // the laid table
        K.box(-1.1, .72, -7.8, 1.1, .8, -3.8, M(0xf4f1e8), false); K.box(-1.12, .4, -7.82, 1.12, .72, -3.78, M(0xe8e4da), false); K.takista(-1.15, 0, -7.85, 1.15, .82, -3.75);
        for (const z of [-7, -5.8, -4.6]) { K.box(-.05, .8, z - .05, .05, 1.1, z + .05, M(0xc8a040), false); K.mesh(new T.ConeGeometry(.04, .12, 5), E(0xffe080, 0xc08020), 0, 1.18, z); for (const s of [-1, 1]) { K.mesh(new T.CylinderGeometry(.16, .16, .015, 10), M(0xffffff), s * .7, .81, z); K.box(s * 1.45 - .25, 0, z - .25, s * 1.45 + .25, .45, z + .25, M(0x5a3a26), false); K.box(s * 1.65 - .05, .45, z - .25, s * 1.65 + .05, 1.05, z + .25, M(0x5a3a26), false); K.takista(s * 1.45 - .25, 0, z - .25, s * 1.45 + .25, .45, z + .25); } }
        K.iste(-1.45, -5.8, PI / 2, { h: .46 }); K.iste(1.45, -4.6, -PI / 2, { h: .46 }); K.iste(1.45, -7, -PI / 2, { h: .46 });
        K.inimene({ x: -1.45, z: -7, a: PI / 2, pose: 'istub', nimi: 'proua Adeele', jutt: ['suppi oodatakse tund aega', 'mu mees magab ülemises toas', 'see on kolmas magustoit', 'vaikus on siin hinna sees'], look: { age: 70, hair: 0xe0ddd8, top: 0x3a2a5a } });
        // chandelier
        K.box(-.02, 3.7, -5.82, .02, 4.6, -5.78, M(0x8a6a2a), false); K.mesh(new T.TorusGeometry(.8, .04, 5, 16).rotateX(PI / 2), M(0xc8a040), 0, 3.65, -5.8); for (let i = 0; i < 8; i++) K.mesh(new T.ConeGeometry(.05, .16, 5), E(0xfff0b0, 0xd0a040), Math.sin(i * PI / 4) * .8, 3.78, -5.8 + Math.cos(i * PI / 4) * .8);
        // the sideboard with drinks and a waltz
        K.box(7.2, 0, -5.5, 8, .95, -3, M(0x5a3a26)); for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.055, .055, .3, 6), M([0x3a6a3a, 0x8a2a30, 0xc8d8e0][i % 3]), 7.6, 1.1, -5.2 + i * .38);
        const kelner = K.inimene({ x: 6.6, z: -2.3, a: -1.9, nimi: 'kelner Juhan', pose: 'seisab', jutt: ['täna on lest. homme ka', 'vein on keldrist, kelder on kinni', 'ärge klaverile klaasi pange'], look: { age: 28, hair: 0x2a1a10, top: 0xf0ece0 } });
        K.tegu({ id: 'olu', x: 6.4, z: -4.2, r: 1.1, label: 'Võta õlu (6 €)', fn: () => { const g = G(); if (g.who == 'habe') return g.say(g.P, 'teeme parem shotte', 2.4); if (!g.maksa(6)) return g.say(kelner, 'kuus eurot, härra', 2.4); g.take('beer'); g.say(kelner, 'klaasiga, palun', 2.4); } });
        K.tegu({ id: 'valss', x: 3, z: -3, r: 1.2, label: 'Tantsi valssi', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['üks kaks kolm, üks kaks au', 'partner on tool', 'mõisahärra sees ärkas']), 2.6); } });
        K.valgus(0, 3.5, -5.8, 0xffd8a0, 9, 14); K.valgus(-6.8, 1, -6, 0xff8a30, 5, 6); K.valgus(0, 3, -11, 0xffb070, 3, 6);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 });
      } }
    }, tapp: []
  });
}
