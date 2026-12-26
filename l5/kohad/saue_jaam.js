// Saue station: two plain side platforms with glass shelters and name boards, a plank crossing, a kiosk and an electric train that pulls in when waited for. Frame: the halt between the tracks, +x along them, +z south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, HALL = 0x6a7076, ORA = 0xee6b16, TUM = 0x20262c, VA = 0xf2f1ec;
  Koht({
    id: 'saue_jaam', nimi: 'Saue raudteejaam', x: -10818, z: 11574, a: .52, r: 60, kaugus: 350, takso: [-10810, 11621, -1],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, c = x => K.mat(x), maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; };
      // platforms in pieces that follow the ground, plank crossings at both ends
      for (const [z0, z1, serv] of [[-10.4, -7, -7.5], [6.4, 9.8, 6.8]]) for (let x = -35; x < 35; x += 10) { const y = maa(x + 5, (z0 + z1) / 2) + .3; B(x, y - .9, z0, x + 10, y, z1, 0x97948d, true); K.pind(x, z0, x + 10, z1, y); B(x, y, serv, x + 10, y + .012, serv + .12, 0xe6c22e); }
      for (const x of [-38, 36]) for (let z = -7; z < 6.4; z += .42) { const y = maa(x, z); B(x, y - .2, z, x + 2, y + .08, z + .36, 0x6a5236); }
      // shelters, benches, lamps, name boards
      const varju = (x, z, a) => { const s = Math.cos(a), y = maa(x, z) + .3, zt = z - s * .9; B(x - 2.2, y + 2.4, z - 1.1, x + 2.2, y + 2.55, z + .9, TUM); for (const dx of [-2.1, 0, 2.1]) B(x + dx - .05, y, zt - .05, x + dx + .05, y + 2.4, zt + .05, HALL); B(x - 2.1, y + .5, zt - .02, x + 2.1, y + 2.1, zt + .02, K.mat(0x9fc4d8, { transparent: true, opacity: .35 })); K.takista(x - 2.15, y, zt - .08, x + 2.15, y + 2.2, zt + .08);
        const bz = z - s * .5; B(x - 1.4, y + .39, bz - .22, x + 1.4, y + .46, bz + .22, ORA); for (const dx of [-1.2, 1.2]) B(x + dx - .05, y, bz - .15, x + dx + .05, y + .39, bz + .15, HALL); K.takista(x - 1.4, y, bz - .22, x + 1.4, y + .45, bz + .22); K.iste(x - .6, bz, a, { h: .46, y }); K.iste(x + .6, bz, a, { h: .46, y }); };
      varju(-8, 8.8, PI); varju(10, -9.4, 0);
      for (const [x, z] of [[-24, 9.5], [2, 9.5], [24, 9.5], [-24, -10.1], [0, -10.1], [24, -10.1]]) { const y = maa(x, z) + .3; B(x - .06, y, z - .06, x + .06, y + 3.6, z + .06, HALL, true); B(x - .28, y + 3.55, z - .16, x + .28, y + 3.75, z + .16, c(0xfff0c8)); }
      for (const [x, z, a] of [[6, 9.6, PI], [-6, -10.2, 0]]) { const y = maa(x, z) + .3; for (const d of [-1, 1]) B(x + d - .05, y, z - .05, x + d + .05, y + 2.2, z + .05, HALL, true); silt('SAUE', 2.2, .55, x, y + 2.4, z + (a ? -.07 : .07), a, '#f2efe4', '#20262c'); B(x - 1.14, y + 2.1, z - .05, x + 1.14, y + 2.7, z + .05, TUM); }
      // timetable and ticket reader
      { const x = 15, z = 9.3, y = maa(x, z) + .3; B(x - .05, y, z - .05, x + .05, y + 1.2, z + .05, HALL, true); silt('TALLINN 07:12\nKEILA 07:31\nPALDISKI vist', 1.3, .8, x, y + 1.65, z - .06, PI, '#0b1018', '#8fe08a'); B(x - .7, y + 1.2, z - .04, x + .7, y + 2.1, z + .04, TUM);
        K.tegu({ id: 'tabel', x, z: 8.2, y, r: 1.3, label: 'Loe sõiduplaani', fn() { G().say(G().P, K.pick(['järgmine tuleb. millalgi', 'linna 20 minutit', 'Paldiskisse ei taha keegi']), 2.6); } }); }
      // the kiosk behind the southern platform
      { const x = 12, z = 14, y = maa(x, z);
        B(x - 1.6, y - .3, z, x + 1.6, y + 2.6, z + 2, 0x2f6a4a, true); B(x - 1.9, y + 2.6, z - .7, x + 1.9, y + 2.78, z + 2.2, 0x7a2f28); B(x - 1.2, y + 1.05, z - .03, x + 1.2, y + 2.1, z, 0x2a3440); B(x - 1.4, y + .95, z - .35, x + 1.4, y + 1.05, z, VA);
        for (let i = 0; i < 6; i++) B(x - 1 + i * .36, y + 1.05, z - .25, x - .8 + i * .36, y + 1.22 + i % 2 * .1, z - .1, [0xc0463a, 0xe0b030, 0x3a7ab0][i % 3]);
        silt('SAUE KIOSK', 2.2, .34, x, y + 2.35, z - .71, PI, '#f0ece0', '#2f6a4a');
        const m = K.inimene({ x: x + 2.3, z: z - .4, y: maa(x + 2.3, z - .4), a: PI, nimi: 'Maie', pose: 'seisab', jutt: ['rong hilineb, saiake mitte', 'mina olen kõiki ronge näinud', 'Sauel on vaikne. kahtlaselt', 'su sõber küsis siit võlgu'], look: { age: 63, woman: true, hair: 0xb8a890, top: 0x7a2a6a, glasses: true } });
        for (const [id, dx, label, hind, utle] of [['kohv', -.7, 'Osta kohv', 2, 'jaamakohv. kange'], ['saiake', .7, 'Osta saiake', 1, 'kaneel näpu küljes']]) K.tegu({ id, x: x + dx, z: z - 1, y: maa(x + dx, z - 1), r: 1, label: `${label} (${hind} €)`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(m, 'raha enne', 2.2); g.fx('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(20, 'käisid Saue kioskis'); } } }); }
      // the train on the northern track, hidden until it is waited for
      const rong = new T.Group(); K.g.add(rong); K.lahti(rong);
      { const y = maa(0, -5.2) + .05, m = new Map(), osa = (x0, x1, v0, v1, hw, col) => { const g = new T.Mesh(new T.BoxGeometry(x1 - x0, v1 - v0, hw * 2), c(col)); g.position.set((x0 + x1) / 2, y + (v0 + v1) / 2, -5.2); rong.add(g); };
        for (const a of [-20, .3]) { const b = a + 19.7; osa(a, b, .55, .95, 1.35, 0x2a2c30); osa(a, b, .95, 1.75, 1.42, ORA); osa(a, b, 1.75, 2.75, 1.38, 0x1c252e); osa(a, b, 2.75, 3.4, 1.42, VA); osa(a + .3, b - .3, 3.4, 3.65, 1.1, 0x8b9096);
          for (let x = a; x < b - .2; x += 2.4) osa(x, x + .2, 1.75, 2.75, 1.41, VA); for (const t of [.28, .72]) { const x = a + 19.7 * t; osa(x - .7, x + .7, .7, 2.95, 1.45, ORA); osa(x - .55, x + .55, 1.4, 2.65, 1.47, 0x1c252e); } } }
      let t = -1; rong.visible = false;
      K.tick(dt => { if (t < 0) return; t += dt; rong.visible = true; rong.position.x = t < 6 ? -110 * (1 - t / 6) ** 2 : t < 13 ? 0 : 2.6 * (t - 13) ** 2; if (t > 20) { t = -1; rong.visible = false; } });
      K.tegu({ id: 'oota', x: 0, z: -8.6, y: maa(0, -8.6) + .3, r: 3, label: 'Oota rongi', fn() { const g = G(); if (t >= 0) return g.say(g.P, 'juba näen teda', 2); t = 0; g.say(g.P, 'tuleb v', 2); g.hiljem(6.2, () => { g.fx('clank'); g.say(g.P, K.pick(['uksed lahti, soe õhk', 'RONG. päris rong', 'keegi ei tulnud maha']), 2.6); o.rong = (o.rong || 0) + 1; if (o.rong == 1) g.add(40, 'ootasid Sauel rongi ära'); }); } });
      K.tegu({ id: 'oota2', x: 0, z: 8, y: maa(0, 8) + .3, r: 3, label: 'Oota rongi', fn() { const g = G(); if (t >= 0) return g.say(g.P, 'juba näen teda', 2); t = 0; g.say(g.P, 'teine pool vist', 2); g.hiljem(8, () => g.say(g.P, 'läks teisele teele. klassika', 2.6)); } });
      K.inimene({ x: -15, z: 8.6, y: maa(-15, 8.6) + .3, a: PI, pose: 'seisab', nimi: 'Priit', look: { age: 34, hair: 0x6a4a2a, top: 0x4a6a3a }, jutt: ['kolmas rong täis', 'töötan kodus. täna kogemata mitte', 'kas see on õige pool v'] });
      K.inimene({ x: 18, z: -9, y: maa(18, -9) + .3, a: 0, pose: 'seisab', nimi: 'Kadi', look: { age: 22, woman: true, hair: 0xd8b060, top: 0x3a5a9a }, jutt: ['ma lähen Keilasse trenni', 'kuular katki, räägi kõvemini', 'jänest ei ole. piletit ka mitte'] });
    }
  });
}
