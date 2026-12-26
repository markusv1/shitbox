// Räpina aianduskooli kollektsioonaed: gravel cross paths, flower beds with labels, two open glass greenhouses, a seed robot and a gardener. Frame: the middle of the garden, +z south.
{
  const T = THREE, PI = Math.PI, VA = 0xeeeae0, PU = 0x8a6436, MU = 0x4a3424, ROH = 0x4f7a3a, KRUUS = 0xbcae90, AL = 0x8c949a;
  Koht({
    id: 'rapina_aed', nimi: 'Räpina aianduskooli park', x: 161175, z: 143415, a: 0, r: 26, kaugus: 250, etak: [], jata: true, takso: [161171, 143450, 1.3], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#f4f0e2', fg = '#2a4a20') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      for (let i = -18; i < 18; i += 2) { kast(KRUUS, i + 1, maa(i + 1, 0) - .2, 0, 2.02, .24, 2); kast(KRUUS, 0, maa(0, i + 1) - .2, i + 1, 2, .245, 2.02); }
      const lill = [[0xd8405a, 0xf0a0b8, 'Rhododendron\nrododendron'], [0x3a5ad0, 0x6a7ae0, 'Centaurea cyanus\nrukkilill'], [0xf0c030, 0xf09030, 'Tagetes\npeiulill'], [0x9a50b0, 0xd8b0e0, 'Aster\nastrid'], [0xf4f0e8, 0xf0d860, 'Leucanthemum\nhärjasilm'], [0xc82020, 0xe85030, 'Tulipa\ntulp']];
      [[-6, 5], [-13, 5], [-6, 12], [-13, 12], [6, 5], [13, 5]].forEach(([x, z], i) => {
        const h = maa(x, z), [c1, c2, nimi] = lill[i];
        kast(MU, x, h - .4, z, 4.4, .65, 3, true); for (const s of [-1, 1]) { kast(PU, x, h - .3, z + s * 1.55, 4.6, .65, .12); kast(PU, x + s * 2.25, h - .3, z, .12, .65, 3.2); }
        for (let k = 0; k < 28; k++) { const u = x - 1.9 + (k % 7) * .62 + K.rnd() * .2, v = z - 1.1 + (k / 7 | 0) * .72; K.mesh(new T.SphereGeometry(.22, 6, 4), M(ROH), u, h + .34, v); K.mesh(new T.SphereGeometry(.11, 6, 4), M(k % 3 ? c1 : c2), u + .03, h + .57, v); }
        kast(MU, x + 1.6, h, z - 1.8, .06, .7, .06); silt(nimi, .9, .36, x + 1.6, h + .85, z - 1.78, PI); silt(nimi, .9, .36, x + 1.6, h + .85, z - 1.82, 0);
      });
      const klaas = K.mat(0xbfe0e8, { transparent: true, opacity: .28, side: T.DoubleSide, depthWrite: false });
      for (const [cx, cz] of [[8, -9], [-8, -9]]) {
        const h = maa(cx, cz), x0 = cx - 3, x1 = cx + 3, z0 = cz - 5, z1 = cz + 4;
        kast(0x9a948a, cx, h - .6, cz - .5, 6, .66, 9); K.pind(x0, z0, x1, z1, h + .06);
        const sein = (ax, az, bx, bz) => { const w = Math.abs(bx - ax) || .04, d = Math.abs(bz - az) || .04, x = (ax + bx) / 2, z = (az + bz) / 2; K.box(x - w / 2, h + .06, z - d / 2, x + w / 2, h + 2.3, z + d / 2, klaas, false); K.takista(x - w / 2 - .03, h - 1, z - d / 2 - .03, x + w / 2 + .03, h + 2.3, z + d / 2 + .03); kast(VA, x, h + .06, z, w + .06, .4, d + .06); kast(VA, x, h + 2.26, z, w + .08, .08, d + .08); const n = Math.round(Math.max(w, d) / 1.5); for (let i = 0; i <= n; i++) kast(VA, ax + (bx - ax) * i / n, h + .06, az + (bz - az) * i / n, .08, 2.25, .08); };
        sein(x0, z0, x1, z0); sein(x0, z0, x0, z1); sein(x1, z0, x1, z1); sein(x0, z1, cx - .8, z1); sein(cx + .8, z1, x1, z1);
        for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(3.4, .04, 9.1), klaas, cx + s * 1.5, h + 3, cz - .5); m.rotation.z = -s * .44; for (let i = 0; i <= 5; i++) { const q = K.mesh(new T.BoxGeometry(3.4, .07, .07), M(VA), cx + s * 1.5, h + 3.02, z0 + i * 1.8); q.rotation.z = -s * .44; } }
        kast(VA, cx, h + 3.7, cz - .5, .14, .12, 9.2);
        for (const s of [-1, 1]) { kast(AL, cx + s * 2.2, h + .8, cz - .8, 1.1, .08, 6.8); K.takista(cx + s * 2.2 - .55, h - .5, cz - 4.2, cx + s * 2.2 + .55, h + .9, cz + 2.6); for (const v of [-4, -.8, 2.4]) kast(MU, cx + s * 2.2, h, v + cz, .9, .8, .08);
          for (let i = 0; i < 9; i++) { const v = cz - 3.8 + i * .75; K.mesh(new T.CylinderGeometry(.13, .09, .2, 7), M(0xb0603a), cx + s * 2.2, h + .98, v); K.mesh(new T.SphereGeometry(.12 + (i % 3) * .04, 6, 4), M(cx > 0 ? (i % 2 ? 0x6a9a3a : ROH) : (i % 2 ? 0xc83a2a : 0x7aaa4a)), cx + s * 2.2, h + 1.17, v); } }
      }
      silt('RÄPINA AIANDUSKOOL\nkollektsioonaed', 3.2, .8, 0, maa(0, 17) + 1.9, 17, 0); silt('RÄPINA AIANDUSKOOL\nkollektsioonaed', 3.2, .8, 0, maa(0, 17) + 1.9, 16.96, PI);
      for (const s of [-1.55, 1.55]) { kast(PU, s, maa(s, 17) - .3, 17, .14, 2.7, .14); K.ring(s, 17, .12, maa(s, 17) - 1, maa(s, 17) + 2.4); }
      for (const [x, z] of [[17, -4], [17, -14], [-18, -4], [-17, 17], [16, 16]]) { const h = maa(x, z); K.mesh(new T.CylinderGeometry(.16, .24, 1.6, 6), M(MU), x, h + .7, z); K.mesh(new T.ConeGeometry(1.5, 3, 9), M(0x2f5a34), x, h + 2.9, z); K.mesh(new T.ConeGeometry(1, 2.2, 9), M(0x3a6a3a), x, h + 4.3, z); K.ring(x, z, .3, h - 1, h + 2); }
      for (const [x, z, a] of [[3, 12, -PI / 2], [-2.4, -2.6, PI / 2]]) { const h = maa(x, z); K.asi('rongipink', x, z, a, { y: h, w: 1.8 }); K.iste(x, z, a, { h: .45, y: h }); }
      const robot = new T.Group(); K.g.add(robot); K.lahti(robot);
      const osa = (g, c, x, y, z) => { const m = new T.Mesh(g, M(c)); m.position.set(x, y, z); robot.add(m); return m; };
      osa(new T.BoxGeometry(.9, .3, .6), 0xe0a020, 0, .42, 0); osa(new T.BoxGeometry(.1, .5, .1), AL, 0, .8, 0); osa(new T.BoxGeometry(.34, .2, .2), 0x3a3a40, 0, 1.12, 0); for (const s of [-.09, .09]) osa(new T.SphereGeometry(.04, 6, 4), 0x50e0ff, s, 1.13, .11);
      for (const [x, z] of [[-.4, -.32], [.4, -.32], [-.4, .32], [.4, .32]]) osa(new T.CylinderGeometry(.18, .18, .1, 9).rotateX(PI / 2), 0x222226, x, .18, z);
      let kiire = 0, faas = 0;
      K.tick(dt => { kiire = Math.max(0, kiire - dt); faas += dt * (kiire ? 1.4 : .25); const x = 9.5 + Math.sin(faas) * 6.5; robot.position.set(x, maa(x, 8.2), 8.2); robot.rotation.y = Math.cos(faas) > 0 ? PI / 2 : -PI / 2; });
      tegu('robot', 9, 9.4, 'Anna robotile käsk', () => { kiire = 6; G().fx?.('boing'); utle(K.pick(['ta külvab. mina vaatan', 'ta rohib kiiremini kui ema', 'tema palka ei küsi', 'piiks. vist saatis mu pikalt'])); punkt('robot', 40, 'juhatasid seemnerobotit'); }, 2);
      tegu('nuusuta', -6, 7.3, 'Nuusuta rododendronit', () => { utle(K.pick(['viiskümmend sorti, üks nina', 'lõhnab nagu puhas särk', 'mesilane vaatas kurjalt'])); punkt('nuus', 30, 'nuusutasid kooli lilli'); });
      tegu('silt', 14.6, 2.6, 'Loe ladina nime', () => utle(K.pick(['loitsu moodi', 'leu-kan-te... karikakar noh', 'peiulill. peigu pole näha'])));
      tegu('kasta', 8, -6, 'Kasta taimi', () => { G().fx?.('splash'); utle(K.pick(['jood rohkem kui mina', 'oma jalad said ka', 'kasva nüüd'])); punkt('kast', 30, 'kastsid kasvuhoones'); });
      tegu('tomat', -8, -9, 'Näpi tomatit', () => { G().fx?.('gulp'); utle(K.pick(['detsembris tomat. ime', 'see oli katse tomat. oli', 'soolaga oleks parem'])); punkt('tom', 40, 'näppasid kasvuhoonest tomati'); });
      const aednik = K.inimene({ x: -2, z: 8, y: maa(-2, 8), a: PI / 2, nimi: 'aednik Helve', pose: 'seisab', look: { top: 0x4f7a3a, hair: 0x8a6a4a, age: 52, female: 1 }, jutt: ['tallad peenrast välja', 'aias on üle tuhande taime', 'kasvuhoone uks on lahti, astu sisse', 'maikelluke õitses meil veebruaris'] });
      K.inimene({ x: -9.6, z: 8.4, y: maa(-9.6, 8.4), a: 0, nimi: 'õpilane Rasmus', pose: 'tootab', look: { top: 0xc85a30, hair: 0xd8b060, age: 19 }, jutt: ['rohin praktika tundi', 'see oli vist umbrohi. või eksam', 'kool on seal suures majas'] });
      tegu('peenar', -10, 8.4, 'Aita rohida', () => { const n = o.rohi = (o.rohi || 0) + 1; utle(['üks juur käes', 'see oli porgand', 'selg ütles aitab'][(n - 1) % 3]); if (n == 3) { punkt('rohi', 60, 'rohisid peenra ära'); utle('korralik. tule esmaspäeval', 2.4, aednik); } });
    }
  });
}
