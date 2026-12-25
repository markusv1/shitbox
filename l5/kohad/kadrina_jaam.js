// Kadrina raudteejaam: the wooden station house with carved white trim and a steep roof facing the line, the platform with benches, name board and clock, and a train to wait for. Frame: the middle of the house, +z towards the track.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xc8a35a, VA = 0xf0ead8, KAT = 0x5a4238, RO = 0x3f6a50, KLAAS = 0x40586a, PUU = 0x6a4a30, RR = 28.9;
  Koht({
    id: 'kadrina_jaam', nimi: 'Kadrina raudteejaam', x: 80188.4, z: 8282.1, a: 3.264, r: 45, kaugus: 300, etak: [510841], takso: [80170, 8272, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      // a gable roof; along x, or turned to run along z
      const katus = (x, y, z, w, h, L, poor) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = poor; K.g.add(g); const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); K.mesh(new T.ExtrudeGeometry(s, { depth: L, bevelEnabled: false }), M(SEIN), 0, 0, -L / 2, g);
        for (const q of [-1, 1]) { K.mesh(new T.BoxGeometry(Math.hypot(w / 2, h) + .7, .14, L + .9), M(KAT), q * (w / 4 + .12), h / 2 + .08, 0, g).rotation.z = -q * Math.atan2(h, w / 2); for (const e of [-L / 2 - .46, L / 2 + .46]) K.mesh(new T.BoxGeometry(Math.hypot(w / 2, h) + .7, .24, .08), M(VA), q * (w / 4 + .12), h / 2 - .04, e, g).rotation.z = -q * Math.atan2(h, w / 2); } };
      B(-6.6, -1.5, -4.6, 6.6, .5, 4.6, 0x9a9486); B(-6.5, .5, -4.5, 6.5, 4.4, 4.5, SEIN); K.takista(-6.6, -2, -4.6, 6.6, 6, 4.6);
      katus(0, 4.4, 0, 9, 2.8, 13, H2); katus(0, 4.4, .9, 4.6, 3, 7.4, 0); B(-2.2, 0, 4.5, 2.2, 4.4, 4.62, SEIN);
      for (const x of [-6.5, -2.25, 2.25, 6.5]) for (const z of [-4.55, 4.55]) B(x - .09, .5, z - .05, x + .09, 4.4, z + .05, VA);
      for (const z of [-4.56, 4.56]) { B(-6.6, 4.2, z - .04, 6.6, 4.4, z + .04, VA); B(-6.55, .5, z - .03, 6.55, .66, z + .03, VA); for (let x = -6.2; x <= 6.3; x += .5) B(x - .07, 3.95, z - .02, x + .07, 4.2, z + .02, VA); }
      const aken = (x, y, z, a, w = 1, h = 1.6) => { const osa = (u, v, bw, bh, c, d) => { K.mesh(new T.BoxGeometry(bw, bh, .05), M(c), x + u * Math.cos(a) + d * Math.sin(a), y + v, z - u * Math.sin(a) + d * Math.cos(a)).rotation.y = a; }; osa(0, 0, w + .3, h + .3, VA, 0); osa(0, 0, w, h, KLAAS, .02); osa(0, 0, .07, h, VA, .04); osa(0, h * .2, w, .07, VA, .04); osa(0, h / 2 + .28, w + .5, .14, RO, .02); };
      for (const x of [-5.2, -3.6, 3.6, 5.2]) { aken(x, 2.1, 4.52, 0); aken(x, 2.1, -4.52, PI); } aken(0, 5.5, 4.66, 0, .8, .9); for (const x of [-1.3, 1.3]) aken(x, 2.1, 4.66, 0, .8); for (const s of [-1, 1]) for (const z of [-2.4, 2.4]) aken(s * 6.52, 2.1, z, s * H2);
      B(-.75, .5, 4.6, .75, 3.1, 4.68, VA); B(-.6, .5, 4.66, .6, 2.9, 4.72, RO); B(.3, 1.55, 4.72, .4, 1.65, 4.76, 0xc8a040); for (let i = 0; i < 3; i++) B(-1.1, -.6, 4.6 + i * .35, 1.1, .5 - i * .16, 4.95 + i * .35, 0x9a9486); K.takista(-1.1, -1, 4.6, 1.1, .5, 5.65);
      K.tegu({ id: 'uks', x: 0, z: 6.3, label: 'Koputa jaamauksele', fn: () => { const g = G(); g.say(g.P, K.pick(['lukus. kassapidaja on pensionil', 'keegi ei ava aastaid', 'silt: varsti tagasi. 1993']), 2.6); } });
      for (const x of [-4.4, 4.4]) B(x - .4, 6, -.4, x + .4, 8, .4, 0x8a3a2a);
      // platform with benches, board, clock
      const lava = (x, z) => Math.max(maa(x, z), maa(x, 20)) + .3, P0 = lava(0, 23);
      K.pind(-22, 20, 22, 26.6, P0); B(-22, -2, 20, 22, P0, 26.6, 0xa8a49a); B(-22, P0, 26.2, 22, P0 + .01, 26.6, 0xe8c830);
      for (const x of [-9, 9]) { B(x - 1, P0 + .4, 21, x + 1, P0 + .47, 21.45, PUU, true); B(x - 1, P0 + .55, 20.85, x + 1, P0 + .95, 20.95, PUU); for (const u of [-.85, .75]) B(x + u, P0, 21.05, x + u + .1, P0 + .4, 21.4, 0x3a3a3c); K.iste(x, 21.25, 0, { h: .47, y: P0 }); }
      for (const x of [-4.4, -1.6]) B(x - .06, P0, 20.9, x + .06, P0 + 2.5, 21, 0x3a3a3c, true); const s = K.silt('KADRINA', 3, .7, { bg: '#1c3a6a', fg: '#ffffff' }); s.position.set(-3, P0 + 2.3, 21.03);
      B(3.94, P0, 20.9, 4.06, P0 + 2.6, 21, 0x3a3a3c, true); K.mesh(K.cyl(.38, .38, .12, 14), M(VA), 4, P0 + 2.9, 20.95).rotation.x = H2; B(3.98, P0 + 2.9, 21.02, 4.02, P0 + 3.18, 21.04, 0x1c1c20); B(4, P0 + 2.88, 21.02, 4.2, P0 + 2.92, 21.04, 0x1c1c20);
      K.tegu({ id: 'kell', x: 4, z: 22.2, y: P0, label: 'Vaata jaamakella', fn: () => G().say(G().P, K.pick(['seisab. juba ammu', 'kell on alati kolm', 'rong tuleb. kunagi']), 2.4) });
      B(5.4, P0, 20.9, 6.6, P0 + 1.8, 21, 0x3a3a3c, true); B(5.45, P0 + .8, 21, 6.55, P0 + 1.75, 21.02, VA); for (let i = 0; i < 4; i++) B(5.55, P0 + 1 + i * .18, 21.02, 6.45, P0 + 1.05 + i * .18, 21.03, 0x3a3a40);
      K.tegu({ id: 'plaan', x: 6, z: 22.2, y: P0, label: 'Loe sõiduplaani', fn: () => G().say(G().P, K.pick(['Tallinn. Narva. kõik', 'järgmine: varsti', 'keegi on vuntsid joonistanud']), 2.4) });
      K.inimene({ x: -11.5, z: 23, y: P0, a: .4, nimi: 'ootaja Urmas', pose: 'seisab', jutt: ['ootan Narva rongi', 'kolmapäevast saati', 'jaam on ilus, kassat pole', 'puupits on siin originaal'], look: { top: 0x4a5a3a, hair: 0x8a7a6a, age: 55 } });
      // the train: comes when somebody waits for it
      const rong = new T.Group(), r = (w, h, d, c, x, y, z) => { K.mesh(new T.BoxGeometry(w, h, d), M(c), x, y, z, rong); };
      for (const x of [-9.4, 9.4]) { r(18, 2.5, 2.9, 0xd8dcdc, x, 2.35, 0); r(18.05, .5, 2.95, 0xe07a20, x, 1.6, 0); r(16.5, .9, 2.94, 0x26323c, x, 2.7, 0); r(17.6, .25, 2.6, 0x54585c, x, 3.72, 0); for (const u of [-6, 6]) r(2.6, .9, 2.4, 0x26262a, x + u, .65, 0); for (const u of [-3, 3]) r(1.3, 2.1, 2.98, 0xe07a20, x + u, 2.15, 0); }
      K.g.add(rong); K.lahti(rong); rong.visible = false; const ry = maa(0, RR); let t = -1;
      K.tick(dt => { if (t < 0) return; t += dt; const x = t < 8 ? -90 * (1 - t / 8) ** 2 : t < 14 ? 0 : 3 * (t - 14) ** 2; rong.position.set(x, ry, RR); if (t > 20) { t = -1; rong.visible = false; } });
      K.tegu({ id: 'oota', x: 0, z: 25, y: P0, label: 'Oota rongi', on: () => t < 0, fn: () => { const g = G(); t = 0; rong.position.set(-90, ry, RR); rong.visible = true; g.say(g.P, 'kuulen midagi...', 2.4); g.varu?.helid?.mangi('vile', g.P.p.x, g.P.p.z, .7); g.hiljem(9, () => g.say(g.P, K.pick(['piletit mul pole', 'ma jään siia. Opel ootab', 'vale suund']), 2.6)); if (!o.rong) { o.rong = 1; g.hiljem(9, () => g.add(60, 'nägid Kadrina rongi')); } } });
    }, sees: {}
  });
}
