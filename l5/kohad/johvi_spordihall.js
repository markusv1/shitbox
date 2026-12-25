// Jõhvi spordihall (2009): the big glass hall on Hariduse street, signs and a basket outside; inside a wooden court with a hoop, mats, a barbell corner, small stands and the coach. Frame: the middle of the door on the north wall of the south-west wing, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SIN = 0x20508a, ORAN = 0xe8641c, VALGE = 0xf1efe8, TUME = 0x23262c, PUIT = 0xc88a48, HALL = 0x8a9298, PUN = 0xb3222c;
  const silt = (K, t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
  Koht({
    id: 'johvi_spordihall', nimi: 'Jõhvi spordihall', x: 152229.2, z: 3921.4, a: -3.089, r: 70, kaugus: 350, etak: [6114355], jata: true, takso: [152208, 3912, 1.6],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      B(-4.5, 3, .03, 4.5, 4.3, .14, SIN); silt(K, 'JÕHVI SPORDIHALL', 8.4, 1, 0, 3.65, .16, 0, '#20508a'); B(-2, 2.75, .05, 2, 2.9, 1.5, ORAN);
      B(-1.4, -.2, .02, 1.4, 2.65, .1, TUME); for (const e of [-.66, .66]) B(e - .58, .1, .1, e + .58, 2.5, .13, 0x9fc4d8);
      for (const x of [-5.4, 5.4]) { B(x - .06, -.3, 1.4, x + .06, 6, 1.52, HALL, true); B(x + .06, 4, 1.44, x + 1.1, 5.8, 1.48, x < 0 ? ORAN : SIN); }
      K.uks(0, .15, 0, { to: 'saal', label: 'Mine saali', w: 2.6 });
      const p = K.inimene({ x: 3.4, z: 2.2, a: -.4, pose: 'seisab', nimi: 'trennikotiga Artjom', look: { age: 19, hair: 0x2a1c14, top: ORAN }, jutt: ['trenn algab kuus', 'jalgu pole täna teinud', 'saalis on külm, liiguta', 'ema tuleb järele'] });
      K.tegu({ id: 'soojendus', x: -3, z: 3, r: 1.5, label: 'Venita ukse ees', fn() { const g = K.G; g.say(g.P, K.pick(['miski raksus', 'varbad on kaugel', 'piisab küll']), 2.4); g.say(p, 'see pole venitus', 2.4); if (!K.o.ven) { K.o.ven = 1; g.add(10, 'venitasid spordihalli ees'); } } });
    },
    sees: {
      saal: {
        h: 7, valgus: { taevas: 0xffffff, maa: 0x9a8a7a }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = -6.4, x1 = 6.4, z0 = -22, utle = t => K.G.say(K.G.P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } };
          K.pind(x0, z0, x1, -.1, 0); B(x0, -.2, z0, x1, 0, -.1, PUIT); B(x0, 7, z0, x1, 7.2, -.1, 0x4a5058);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, -.1], [x1, z0, x1 + .2, -.1], [x0, z0 - .2, x1, z0], [x0, -.1, x1, .1]]) B(a, 0, b, c, 7, d, 0xc4cad0, true);
          for (const [a, b, c, d] of [[x0, z0, x1, z0 + .03], [x0, z0, x0 + .03, -.1], [x1 - .03, z0, x1, -.1]]) B(a, 0, b, c, 2, d, SIN);
          for (let z = -18; z < -2; z += 5) { B(x0, 6.5, z, x1, 6.8, z + .3, HALL); for (const x of [-3, 3]) B(x - .8, 6.45, z - .1, x + .8, 6.5, z + .4, 0xfff8e8); }
          const joon = (a, b, c, d) => B(a, .004, b, c, .012, d, VALGE);
          joon(-5.5, -21.2, -5.42, -9); joon(5.42, -21.2, 5.5, -9); joon(-5.5, -9.08, 5.5, -9); joon(-1.8, -15.6, 1.8, -15.52); joon(-1.8, -21.2, -1.72, -15.6); joon(1.72, -21.2, 1.8, -15.6); B(-1.72, .002, -21.2, 1.72, .008, -15.6, ORAN);
          B(-.09, 0, -21.75, .09, 3.1, -21.6, HALL, true); B(-.9, 2.9, -21.55, .9, 4, -21.47, VALGE); B(-.3, 3.05, -21.47, .3, 3.5, -21.45, PUN); K.mesh(new T.TorusGeometry(.26, .025, 6, 16), K.mat(ORAN), 0, 3.05, -21.18).rotation.x = H2; B(-.04, 3.02, -21.47, .04, 3.08, -21.42, ORAN);
          silt(K, 'JÕHVI 58  NARVA 57', 4.4, .9, 0, 5.4, z0 + .05, 0, '#1c2430', '#ffb030');
          const pl = new T.Mesh(new T.SphereGeometry(.14, 10, 8), K.mat(ORAN)); K.g.add(pl); K.lahti(pl); pl.position.set(.8, .14, -15);
          let lend = null, maas = 0;
          K.tick(dt => { if (lend) { lend.t += dt; const k = Math.min(1, lend.t / 1.1); pl.position.set(lend.x + (lend.tx - lend.x) * k, 1.9 + (3.15 - 1.9) * k + Math.sin(k * PI) * 1.5, -15.3 + (-21.18 + 15.3) * k); if (k >= 1) { const q = lend; lend = null; maas = 1.2; pl.position.set(q.tx, 2.7, -21.18); q.done(); } } else if (maas > 0) { maas -= dt; pl.position.y = Math.max(.14, pl.position.y - dt * 6); if (maas <= 0) pl.position.set(.8, .14, -15); } });
          const treener = K.inimene({ x: -3.6, z: -13.5, a: 1.8, pose: 'seisab', nimi: 'treener Marina', look: { age: 41, woman: true, hair: 0x6a3a1a, top: PUN }, jutt: ['давай, давай, liiguta', 'põlved kõveraks', 'higistamine on tasuta', 'veepudel on su oma asi', 'kell kaheksa tulevad võrkpallurid'] });
          K.tegu({ id: 'vise', x: 0, z: -15, r: 2.2, on: () => !lend, label: 'Viska korvi', fn() { const ok = K.rnd() < .5, c = K.G.P.p; K.G.fx('hit'); maas = 0; lend = { t: 0, x: .2, tx: ok ? 0 : K.pick([-.45, .45]), done() { if (ok) { o.korve = (o.korve || 0) + 1; K.G.fx('cheer'); K.G.toast('KORV!'); punkt('korv', 30, 'viskasid Jõhvis korvi'); if (o.korve == 5) punkt('viis', 80, 'viis korvi täis'); } else { K.G.fx('clank'); K.G.say(treener, K.pick(['ranne lõdvaks', 'rõngas on seal üleval', 'veel kord']), 2.4); } } }; } });
          const poos = (x, z, a, dur, poz, ok) => { const g = K.G, c = g.koht(K, x, z, a); if (g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - 1.3, .35, 3.6], out: [c.x, c.y, c.z, c.face], pose: poz }; g.hiljem(dur, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(c.x, c.y, c.z); } ok(); }); };
          B(2.4, 0, -13.6, 5.6, .06, -10.6, SIN); K.pind(2.4, -13.6, 5.6, -10.6, .06);
          K.tegu({ id: 'katek', x: 3.8, z: -12, label: 'Tee kätekõverdusi', fn() { poos(3.8, -12, 0, 4, (m, t) => { const k = Math.abs(Math.sin(t * 3.4)); m.body.rotation.x = PI / 2 - .12 - k * .12; m.body.position.set(0, .2 + k * .28, -.85); m.armL.rotation.set(-PI / 2 + .1, 0, .15); m.armR.rotation.set(-PI / 2 + .1, 0, -.15); }, () => { o.kk = (o.kk || 0) + 8; utle(K.pick([`${o.kk} tehtud`, 'käed värisevad', 'viimane ei lugenud'])); punkt('kk', 30, 'tegid saalis trenni'); }); } });
          for (let i = 0; i < 6; i++) { B(x0 + .08, .5 + i * .42, -13, x0 + .16, .57 + i * .42, -10.6, PUIT); } for (const z of [-13, -11.8, -10.6]) B(x0, 0, z - .05, x0 + .12, 3, z + .05, 0x9a6a38);
          K.asi('pink_joud', 4.2, -6, H2); K.asi('hantliriiul', x1 - .5, -7.8, -H2);
          K.mesh(K.cyl(.025, .025, 1.9, 8), K.mat(HALL), 3, .3, -4).rotation.z = H2; for (const e of [-.75, .75]) K.mesh(K.cyl(.3, .3, .1, 14), K.mat(TUME), 3 + e, .3, -4).rotation.z = H2; K.takista(2.1, 0, -4.3, 3.9, .6, -3.7);
          K.tegu({ id: 'kang', x: 3, z: -3, label: 'Tõsta kangi', fn() { poos(3, -3.3, PI, 3, (m, t) => { const k = Math.min(1, Math.abs(Math.sin(t * 2))); m.torso.rotation.x = .9 - k * .9; m.armL.rotation.set(-1 - k * 1.6, 0, .1); m.armR.rotation.set(-1 - k * 1.6, 0, -.1); }, () => { utle(K.pick(['selg ütles naks', 'kerge, peaaegu', 'keegi nägi v'])); K.G.say(treener, 'selg sirge', 2); punkt('kang', 30, 'tõstsid kangi'); }); } });
          for (let k = 0; k < 3; k++) { const x = x0 + .9 - k * .35; B(x0, k * .45, -8.6 + k * 0, x0 + 1.5 - k * .5, k * .45 + .45, -3.4, k % 2 ? HALL : 0x6a7078); }
          K.takista(x0, 0, -8.6, x0 + 1.5, 1.4, -3.4); K.asi('pink', -3.6, -6, H2); K.iste(-3.6, -6.4, H2, { h: .45 });
          K.inimene({ x: -3.6, z: -5.6, a: H2, pose: 'istub', nimi: 'ema Jelena', look: { age: 38, woman: true, hair: 0xd8b060, top: 0x3a4438 }, jutt: ['ootan poega', 'tema on see punases', 'teine tund juba'] });
          K.tegu({ id: 'vesi', x: -3, z: -1.6, label: 'Joo vett', fn() { K.G.fx('gulp'); utle(K.pick(['kraanivesi, luksus', 'nüüd jälle inimene', 'soolane selg, magus vesi'])); } });
          B(-4.2, 0, -.6, -3.8, .9, -.1, HALL, true); B(-4.3, .9, -.65, -3.7, 1, -.1, VALGE);
          B(-1.4, 0, -.14, 1.4, 2.6, -.1, TUME); silt(K, 'VÄLJA', 1.4, .35, 0, 2.85, -.13, PI, '#3a7a4a'); K.uks(0, -.25, PI, { to: null, label: 'Mine välja', w: 2.6 });
          K.valgus(0, 6, -7, 0xfff4e0, 12, 18); K.valgus(0, 6, -17, 0xfff4e0, 12, 18);
        }
      }
    }
  });
}
