// Jüri St George church: the house from the map stays (limestone, west tower); inside a neo-Gothic nave with pointed arches, dark pews, pulpit, altar, organ and the bell rope; outside the quiet old Bible stone. Frame: the main door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe9e2d0, PAE = 0xbcb29a, PUU = 0x6a4426, KU = 0xd0a840;
  Koht({
    id: 'jyri_kirik', nimi: 'Jüri kirik', x: 10464.9, z: 7451.4, a: .262, r: 45, kaugus: 400, etak: [602457], jata: true, takso: [10440, 7485, -1.68],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      K.uks(0, .1, 0, { to: 'saal', label: 'Mine kirikusse', w: 1.4 });
      const x = -6, z = 6, y = maa(x, z);
      K.mesh(new T.BoxGeometry(1.3, 1.6, .4), K.mat(0x9a948a), x, y + .75, z); K.mesh(new T.BoxGeometry(.8, .55, .06), K.mat(0x5a5650), x, y + 1.05, z + .2);
      for (const s of [-.19, .19]) K.mesh(new T.BoxGeometry(.34, .44, .02), K.mat(0xc8c2b2), x + s, y + 1.05, z + .24);
      K.takista(x - .7, y - .3, z - .25, x + .7, y + 1.55, z + .25);
    },
    sees: {
      saal: {
        h: 7, tee(K) {
          const G = () => K.G, o = K.o, c = x => K.mat(x), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          const X = 6, Z = -20;
          K.pind(-X, Z, X, 0, 0); B(-X, -.2, Z, X, 0, 0, 0x8a8478); B(-.8, 0, -15.5, .8, .008, -.2, 0x6a2a2a);
          for (const s of [-1, 1]) B(s * X, 0, Z, s * (X + .2), 7, 0, VA, true); B(-X, 0, 0, X, 7, .2, VA, true); B(-X, 0, Z - .2, X, 7, Z, VA, true); B(-X, 7, Z, X, 7.2, 0, 0xd8d0bc);
          // a pointed window: a pane and two slanting caps
          const teravik = (x, y, z, a, w, h, col, raam = PAE) => { const s = Math.sin(a), k = Math.cos(a), k2 = (dx, dy, ww, hh, d, co, r = 0) => { const m = K.mesh(new T.BoxGeometry(ww, hh, d), c(co), x + dx * k + s * d / 2, y + dy, z - dx * s + k * d / 2); m.rotation.set(0, a, r, 'YXZ'); }; k2(0, h / 2, w, h, .04, col); for (const e of [-1, 1]) { k2(e * w / 4, h + w * .22, w * .66, w * .3, .03, col, -e * .72); k2(e * w * .26, h + w * .45, w * .7, .1, .07, raam, -e * .72); k2(e * w / 2, h / 2, .1, h, .08, raam); } k2(0, h / 2, .06, h, .06, raam); };
          for (let z = -3; z > -18; z -= 3.6) { teravik(-X, 1.4, z, H2, 1.1, 2.6, 0x8ab4d0); teravik(X, 1.4, z, -H2, 1.1, 2.6, 0x8ab4d0); }
          for (let z = -1.3; z > Z; z -= 3.6) for (const s of [-1, 1]) { B(s * X, 0, z - .2, s * (X - .35), 4.6, z + .2, PAE, true); const m = K.mesh(new T.BoxGeometry(3.6, .28, .3), c(PAE), s * 4.4, 5.6, z); m.rotation.z = -s * .7; const n = K.mesh(new T.BoxGeometry(3.6, .28, .3), c(PAE), s * 1.6, 6.65, z); n.rotation.z = -s * .2; }
          B(-.75, 0, 0, .75, 2.6, -.02, PUU);
          K.uks(0, -.08, PI, { to: null, label: 'Mine välja', w: 1.4 });
          // choir: altar with its tall frame, pulpit
          B(-3.5, 0, Z, 3.5, .2, Z + 2.8, 0x6a645a); K.pind(-3.5, Z, 3.5, Z + 2.8, .2); B(-1.3, .2, Z + .4, 1.3, 1.15, Z + 1, VA, true); B(-1.4, 1.15, Z + .35, 1.4, 1.22, Z + 1.05, 0x8a2f2a);
          B(-1.3, 1.22, Z, 1.3, 4.2, Z + .1, PUU); teravik(0, 1.6, Z + .11, 0, 1.6, 2.1, 0x2a3a6a, KU); B(-.06, 2, Z + .16, .06, 3.6, Z + .2, KU); B(-.45, 3, Z + .16, .45, 3.12, Z + .2, KU);
          for (const s of [-1.35, 1.35]) { B(s - .1, 1.22, Z, s + .1, 4.6, Z + .2, PUU); B(s - .06, 4.6, Z + .04, s + .06, 4.95, Z + .16, KU); }
          B(-4.7, 0, -16.3, -4.5, 1.3, -16.1, PUU, true); K.mesh(new T.CylinderGeometry(.75, .55, 1.1, 8), c(PUU), -4.6, 1.85, -16.2); K.mesh(new T.CylinderGeometry(.82, .82, .1, 8), c(KU), -4.6, 2.45, -16.2); K.takista(-5.4, 0, -17, -3.9, 2.4, -15.4);
          for (let z = -4.6; z > -15; z -= 1.3) for (const s of [-1, 1]) { const x0 = s < 0 ? -4.6 : 1.1, x1 = x0 + 3.5; B(x0, .4, z - .2, x1, .46, z + .2, PUU); B(x0, .46, z + .2, x1, 1, z + .27, PUU); for (const x of [x0, x1 - .08]) B(x, 0, z - .25, x + .08, .95, z + .27, 0x4a2e18); K.takista(x0, 0, z - .2, x1, .5, z + .27); }
          for (const x of [-2, 2]) K.iste(x, -7.2, PI, { h: .46 });
          // organ on a loft by the door
          B(-X, 3.2, -2.6, X, 3.4, 0, PUU); for (const x of [-3, 3]) B(x - .1, 0, -2.55, x + .1, 3.2, -2.35, PUU, true); for (let x = -5.9; x < 6; x += .4) B(x, 3.4, -2.6, x + .08, 4.1, -2.52, PUU); B(-X, 4.1, -2.62, X, 4.2, -2.5, PUU);
          B(-2, 3.4, -.7, 2, 4.4, -.05, PUU); for (let i = 0; i < 13; i++) K.mesh(new T.CylinderGeometry(.09, .09, .9 + Math.abs(i - 6) * .2, 8), c(0xc8ccd0), -1.8 + i * .3, 4.85 + Math.abs(i - 6) * .1, -.4);
          const org = K.inimene({ x: 4.6, z: -3.6, a: PI, pose: 'seisab', nimi: 'Helgi', look: { age: 68, woman: true, hair: 0xd8d4c8, top: 0x4a3a6a, glasses: true }, jutt: ['orel on vanem kui mina', 'siit sai alguse palju pulmi', 'ära puutu viisipidamist'] });
          K.tegu({ id: 'orel', x: 4, z: -4.3, r: 1.1, label: 'Palu orelit', fn() { const g = G(); g.say(org, 'no olgu, üks lugu', 2); for (const s of [1, 1.6, 2.4]) g.hiljem(s, () => g.fx('clank')); g.hiljem(3, () => g.say(g.P, K.pick(['kananahk käsivarrel', 'peaaegu nutsin. tolm']), 2.4)); if (!o.orel) { o.orel = 1; g.add(40, 'kuulasid Jüri orelit'); } } });
          B(-5.22, 1, -1.82, -5.18, 7, -1.78, 0xd8c89a); B(-5.3, .9, -1.9, -5.1, 1.25, -1.7, 0x8a2f2a);
          K.tegu({ id: 'kell', x: -4.4, z: -1.8, r: 1, label: 'Tõmba kellanööri', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['PIMM PAMM', 'köis tõstis mu õhku']), 2.6); if (!o.kell) { o.kell = 1; g.add(40, 'lõid Jüri kella'); } } });
          B(3.7, .2, Z + 1.2, 4.3, .9, Z + 1.7, 0x33363b, true); const leek = K.lahti(B(3.97, 1.08, Z + 1.43, 4.03, 1.17, Z + 1.47, 0xffc040)); leek.visible = false; B(3.97, .9, Z + 1.43, 4.03, 1.08, Z + 1.47, VA); K.pind(3.5, Z, 5, Z + 2.8, 0);
          K.tegu({ id: 'kuunal', x: 4, z: -16.6, r: 1.2, label: 'Süüta küünal', fn() { const g = G(); leek.visible = true; g.say(g.P, K.pick(['sõprade eest', 'et homme pea ei valutaks', 'vaikne soov']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(40, 'süütasid küünla'); } } });
          B(-2.4, .2, Z + 2.2, -2, 1.15, Z + 2.5, PUU, true); B(-2.55, 1.15, Z + 2.15, -1.85, 1.2, Z + 2.55, 0x2a1a10);
          K.tegu({ id: 'piibel', x: -2.2, z: -16.6, r: 1, label: 'Loe piiblit', fn() { G().say(G().P, K.pick(['vana eesti keel, silmad kissis', 'alguses oli sõna. pikk sõna', 'siit kirjast jäi: ära varasta']), 2.8); } });
          K.valgus(0, 5, -6, 0xfff0d8, 8, 15); K.valgus(0, 4, -16, 0xffe0b0, 8, 13);
        }
      }
    }
  });
}
