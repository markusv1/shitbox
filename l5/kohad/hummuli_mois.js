// Hummuli manor, a school: the two-storey brick house of the 1860s with a low wing and an eight-sided turret, the school bell and a football. Frame: the middle of the house, +z the front (west-north-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'hummuli_mois', nimi: 'Hummuli mõis', x: 80083, z: 167780, a: -1.274, r: 34, kaugus: 450, etak: [737519], takso: [80048, 167774.5, 1.2], tapp: [],
    kauge(K) { K.box(-10, 0, -10, 22, 10, 7, K.mat(0xa85440), false); K.mesh(new T.ConeGeometry(2.9, 5, 8), K.mat(0x3a4248), 21.6, 17.5, 7.3); K.mesh(new T.CylinderGeometry(2.5, 2.5, 15, 8), K.mat(0xa85440), 21.6, 7.5, 7.3); },
    valis(K) {
      const { M, G, maa, B, plokk, katus, aken, reas, silt, tegu, heli, pink, puu } = LounaR3k(K), TE = 0xa85440, VV = 0xe8ddc8, KA = 0x4a5258;
      const O = { s: 1, ra: VV };
      plokk(-9.8, -10.1, 21.7, 7.4, 8.6, TE, O); katus(-9.8, -10.1, 21.7, 7.4, 8.65, 4, KA, null, .5); B(-9.95, 4.6, -10.25, 21.85, 4.8, 7.55, VV);
      plokk(-16.2, -10.2, -9.7, .9, 7, TE, O); katus(-16.2, -10.2, -9.7, .9, 7.05, 2.8, KA, TE);
      { const x = 21.6, z = 7.3; K.mesh(new T.CylinderGeometry(2.4, 2.4, 16, 8), M(TE), x, 6.5, z).rotation.y = PI / 8; K.ring(x, z, 2.4, -3, 14.5); for (const y of [4.7, 8.6, 14.4]) K.mesh(new T.CylinderGeometry(2.55, 2.55, .25, 8), M(VV), x, y, z).rotation.y = PI / 8; K.mesh(new T.ConeGeometry(2.75, 4.6, 8), M(KA), x, 16.8, z).rotation.y = PI / 8; K.mesh(new T.CylinderGeometry(.05, .05, 1.6, 6), M(0x26282c), x, 19.7, z); B(x, 20, z - .02, x + .8, 20.35, z + .02, 0xb8222a);
        for (const a of [0, H2 / 2, H2]) for (const y of [1.6, 5.6, 10.8]) aken(x + Math.sin(a) * 2.23, z + Math.cos(a) * 2.23, y, .8, 1.8, a, { kaar: 1 }); }
      for (const y of [1.6, 5.6]) { reas([-7.6, -4.4, -1.2, 2, 5.2, 8.4, 18], 7.4, y, 1.3, 2.1, 0, y > 2 ? { kaar: 1 } : {}); reas([-7, -3, 1, 5, 9, 13, 17], -10.1, y, 1.3, 2.1, PI); reas([-8, -4, 0, 4], 0, y, 1.3, 2.1, H2, {}, 21.7); }
      for (const y of [1.6, 4.6]) { reas([-14.4, -11.6], .9, y, 1.2, 1.8, 0); reas([-14.4, -11.6], -10.2, y, 1.2, 1.8, PI); reas([-7.5, -2], 0, y, 1.2, 1.8, -H2, {}, -16.2); }
      reas([13.5], 7.4, 5.6, 1.6, 2.1, 0, { kaar: 1 }); reas([11.4, 15.6], 7.4, 5.6, .9, 2.1, 0, { kaar: 1 });
      for (const x of [-4, 6, 16]) { B(x - .4, 10.5, -2, x + .4, 13.8, -1, TE); B(x - .5, 13.8, -2.1, x + .5, 14.05, -.9, KA); }
      const y = maa(13.5, 9), F = Math.max(y + .1, .3);
      for (let i = 0; i < 3; i++) B(11.6 - i * .25, -2, 7.4, 15.4 + i * .25, F - i * (F - y) / 3, 8.6 + i * .35, 0x9a948a); K.pind(11.6, 7.4, 15.4, 9.6, (x, z) => F - Math.max(0, Math.min(1, (z - 8.4) / 1.2)) * (F - y));
      B(11.9, F + 3.2, 7.4, 15.1, F + 3.45, 8.7, VV); for (const x of [12, 15]) B(x - .1, F, 8.45, x + .1, F + 3.2, 8.65, VV, true);
      B(12.45, F, 7.4, 14.55, F + 2.9, 7.46, VV); B(12.65, F, 7.46, 14.35, F + 2.7, 7.52, 0x5a3a26); B(13.47, F, 7.52, 13.53, F + 2.7, 7.54, 0x2a1a10);
      silt('HUMMULI MÕIS · KOOL', 3.4, .36, 13.5, F + 3.75, 7.52, 0, '#e8ddc8', '#3a2010');
      tegu('uks', 13.5, 8.5, F, 'Kiika uksest sisse', ['seal on tund. hiilin minema', 'koridor lõhnab frikadellisupi järgi', 'keegi hüüdis: UKS KINNI'], 20, 'piilusid Hummuli koolimajja', () => heli('sammud'));
      { const x = 10.4, z = 9.4, h = maa(x, z); B(x - .06, h - .3, z - .06, x + .06, h + 2.2, z + .06, 0x26282c, true); K.mesh(new T.CylinderGeometry(.08, .24, .34, 10), M(0xc9a03a), x, h + 2.05, z + .25); B(x - .03, h + 2.2, z, x + .03, h + 2.26, z + .3, 0x26282c);
        tegu('kell', x, z + 1, maa(x, z + 1), 'Helista koolikella', ['VAHETUND', 'õpetaja vaatab aknast', 'tund läbi. ütlesin mina'], 50, 'helistasid Hummuli koolikella', () => heli('klirin'), 1.1); }
      const op = K.inimene({ x: 16.5, z: 11.5, y: maa(16.5, 11.5), a: -.4, nimi: 'õpetaja Maret', jutt: ['mõisas õpib, mõisas väsib', 'tornis pole klassi. veel', 'pall ei käi aknasse'], look: { top: 0x3a5a7a, woman: true, age: 46, hair: 0x6a4a2a, glasses: 1 } });
      K.tegu({ id: 'torn', x: 17.4, z: 12.7, y: maa(17.4, 12.7), r: 1.3, label: 'Küsi torni kohta', fn: () => { const g = G(); g.say(op, K.pick(['kaheksa nurka. lapsed loevad üle', 'üleval elab vana gloobus', 'sinna saab ainult viielistega']), 2.8); if (!K.o.torn) { K.o.torn = 1; g.add(30, 'kuulasid Hummuli tornist'); } } });
      { const bx = 2, bz = 15, h = maa(bx, bz), pall = K.lahti(new T.Mesh(K.sph(.22, 8, 6), M(0xf0f0ec))); pall.position.set(bx, h + .22, bz); K.g.add(pall); let t = 0;
        K.tick(dt => { if (t <= 0) return; t = Math.max(0, t - dt); const u = 1 - t / 1.6; pall.position.set(bx + Math.sin(u * PI) * 6, h + .22 + Math.abs(Math.sin(u * PI * 3)) * (1 - u) * 2, bz + Math.sin(u * PI) * 3); });
        K.tegu({ id: 'pall', x: bx - 1, z: bz, y: maa(bx - 1, bz), r: 1.4, label: 'Löö palli', fn: () => { const g = G(); if (t > 0) return; t = 1.6; heli('sammud'); g.say(g.P, K.pick(['VÄRAV! väravat pole', 'tuli tagasi nagu võlg', 'paremaga veel oskan']), 2.4); if (!K.o.pall) { K.o.pall = 1; g.add(25, 'lõid Hummuli õuel palli'); } } }); }
      for (const x of [-12, -4]) pink(x, 11.5, 0);
      for (const [x, z] of [[-20, 12], [-24, -4], [-6, 24], [28, 22], [28, -8]]) puu(x, z, 9);
    }
  });
}
