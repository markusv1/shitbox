// Kiipsaare: the leaning black-and-white lighthouse standing in the sea off Harilaid, with a stone path out to it from the shore. Frame: the tower at 0, 0, +x east towards the shore; y = 0 is the sea bottom.
{
  const T = THREE, PI = Math.PI, X = -167864, Z = 102023, VA = 0xeeece4, MU = 0x26282c, BE = 0x9a978e;
  const torn = (K, mere, lahe) => {
    const g = new T.Group(), o = (rb, rt, y0, y1, c, n = lahe ? 14 : 8) => g.add(K.mesh(new T.CylinderGeometry(rt, rb, y1 - y0, n), K.mat(c), 0, (y0 + y1) / 2, 0));
    o(3, 2.9, -2, .7, BE); const r = y => 2.6 - y / 22 * .6; for (let i = 0; i < 6; i++) o(r(i * 3.6), r(i * 3.6 + 3.6), .7 + i * 3.6, .7 + (i + 1) * 3.6, i % 2 ? VA : MU);
    o(2, 2.8, 22.3, 22.8, BE); o(1.5, 1.5, 22.8, 24.8, MU, 8); o(1.8, .2, 24.8, 26.2, MU, 8); o(.06, .06, 26.2, 27.4, MU, 4);
    if (lahe) { for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.add(K.box(Math.sin(a) * 2.7 - .04, 22.8, Math.cos(a) * 2.7 - .04, Math.sin(a) * 2.7 + .04, 23.8, Math.cos(a) * 2.7 + .04, K.mat(MU), false)); } for (const y of [5, 12.2, 19.4]) g.add(K.box(r(y) - .1, y, -.3, r(y) + .04, y + .9, .3, K.mat(BE), false)); g.add(K.box(2.45, .7, -.6, 2.7, 2.8, .6, K.mat(0x4a3428), false)); }
    g.position.y = mere; g.rotation.set(.13, 0, .05); K.g.add(g);
  };
  Koht({
    id: 'kiipsaare_tuletorn', nimi: 'Kiipsaare majakas', x: X, z: Z, a: 0, r: 82, kaugus: 800, takso: [X + 96, Z, PI / 2],
    valis(K) {
      const mere = -World.ground(X, Z), Y = mere + .18, maa = x => World.ground(X + x, Z) + mere; torn(K, mere, 1); K.ring(-.1, 0, 2.95, 0, mere + 20);
      K.pind(-6, -6, 6, 6, Y); K.pind(6, -2.2, 80, 2.2, x => x < 74 || maa(x) < Y ? Y : -1e9);
      const kivi = (x, y, z, r, c) => { const m = K.mesh(new T.DodecahedronGeometry(r, 0), K.mat(c), x, y, z); m.rotation.set(x * 7, z * 3, x + z); m.scale.y = .55; return m; }, C = [0x8c8a84, 0x77756f, 0xa29e94];
      for (let x = 6, i = 0; x < 72; x += 1.25, i++) for (let j = -1; j <= 1; j++) { const q = K.mesh(new T.CylinderGeometry(.85, 1, .5, 7), K.mat(C[(i + j + 3) % 3]), x + j * .3, Y - .27, j * 1.45 + Math.sin(i * 3 + j) * .15); q.rotation.y = i + j; }
      for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2; kivi(Math.sin(a) * 6, mere - .1, Math.cos(a) * 6, 1 + (i % 3) * .25, C[i % 3]); } for (let i = 0; i < 30; i++) kivi(Math.sin(i * 2.4) * (i % 4 + 1.5) * 1.1, Y - .55, Math.cos(i * 2.4) * (i % 5 + 1.2), 1.1, C[(i + 1) % 3]);
      for (let x = 8; x < 66; x += 4.5) for (const s of [-1, 1]) kivi(x + s, mere - .15, s * 2.9, .7 + (x % 3) * .15, C[(x | 0) % 3]);
      const sein = (x0, z0, x1, z1) => K.takista(x0, mere - 3, z0, x1, mere + 16, z1);
      for (const s of [-1, 1]) { sein(6, s * 2.3 - .1, 68, s * 2.3 + .1); sein(-6.2, s * 6.2 - .1, 6.2, s * 6.2 + .1); sein(6, s > 0 ? 2.2 : -6.2, 6.2, s > 0 ? 6.2 : -2.2); } sein(-6.3, -6.2, -6.1, 6.2);
      for (const [x, z] of [[4, 3.8], [-3, -4.2]]) { K.box(x - .5, Y, z - .3, x + .5, Y + .4, z + .3, K.mat(0x6e6c66)); K.iste(x, z, z > 0 ? -PI / 2 : PI / 2, { h: .4, y: Y }); }
      K.tick(() => { const f = World.kohtS.get('kiipsaare_tuletorn')?.f; if (f?.pinnad) f.pinnad = null; }); 
      const sy = x => Math.max(maa(x), Y) ; const p = sy(76); K.box(75.9, p - 1, 2.6, 76.1, p + 1.6, 2.8, K.mat(0x6a4a30)); const s = K.silt('KIIPSAARE MAJAKAS\nvaata enne kui kukub', 2.6, .9, { bg: '#2a3a2a' }); s.position.set(76, p + 1.9, 2.7); s.rotation.y = PI / 2;
      const kalur = K.inimene({ x: -4, z: 3.6, y: Y, a: -2.2, nimi: 'kalamees Juhan', pose: 'seisab', jutt: ['vanasti seisis ta kuival maal', 'meri tuli lähemale, torn ei taganenud', 'viltu juba aastaid, nagu minagi', 'kala ei võta, vaatab torni', 'ära toetu, mine tea'], look: { top: 0x3a5a3a, hair: 0xd0ccc4, age: 71 } });
      const utle = (l, sec = 2.4) => K.G.say(K.G.P, K.pick(l), sec);
      K.tegu({ id: 'vaata', x: 5, z: 0, y: Y, r: 2, label: 'Vaata viltust torni', fn: () => { utle(['viltu nagu Kak reedel', 'see kukub kohe. või sajandi pärast', 'pea viltu, siis on sirge']); if (!K.o.nahtud) { K.o.nahtud = 1; K.G.add(150, 'jõudsid Kiipsaarel enne kukkumist'); } } });
      K.tegu({ id: 'toeta', x: -3.6, z: 0, y: Y, r: 1.8, label: 'Toeta torni õlaga', fn: () => { const n = K.o.toeta = (K.o.toeta || 0) + 1; utle(['HOIAN HOIAN', 'ei liigu, raisk', 'ma andsin oma parima'], 2.2); if (n == 2) K.G.say(kalur, 'lase lahti, ta on harjunud', 2.6); if (n == 1) K.G.add(60, 'toetasid majakat'); } });
      K.tegu({ id: 'pilt', x: 9, z: 0, y: Y, r: 2.2, label: 'Tee pilti', fn: () => { const g = K.G, c = g.koht(K, 9, 0, PI / 2, Y); if (g.P.sc) return; g.fx('click'); const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.pose(m, t, 0); m.armL.rotation.set(0, 0, 1.9); m.armR.rotation.set(0, 0, -1.2); m.body.rotation.z = .13; }, vaade: cam => { cam.position.set(c.x + 24, c.y + 3, c.z + 9); cam.lookAt(c.x - 9, c.y + 10, c.z); } };
        g.say(g.P, 'mina ka viltu', 2.5); g.hiljem(3.5, () => { if (g.P.sc === q) g.P.sc = null; if (!K.o.pilt) { K.o.pilt = 1; g.add(50, 'pilt viltuse torniga'); } }); } });
    },
    kauge(K) { torn(K, -World.ground(X, Z), 0); }
  });
}
