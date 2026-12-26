// The bird watching tower on the meadow by the river mouth: a plank platform on legs with one straight stair from the south. Frame: the middle of the platform.
{
  const T = THREE, PI = Math.PI, H = 4.2, PU = 0x8a6a48, TU = 0x5a4430, HE = 0xb0906a;
  Koht({
    id: 'parnu_yacht_vaatetorn', nimi: 'Rannapargi vaatetorn', x: -14486, z: 117374, a: 0, r: 14, kaugus: 450, etak: [], jata: true, takso: [-14746.2, 116980, -.39],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      for (const x of [-1.9, 1.9]) for (const z of [-1.9, 1.9]) kast(x - .12, -.5, z - .12, x + .12, H + (z < 0 ? 2.6 : 2.6), z + .12, TU, true);
      kast(-2, H - .18, -2, 2, H, 2, PU); K.pind(-2, -2, 2, 2, H);
      const r = K.mesh(new T.ConeGeometry(3.1, 1.1, 4), M(0x6a5038), 0, H + 3.15, 0); r.rotation.y = PI / 4;
      for (const [x0, z0, x1, z1] of [[-2, -2.05, 2, -1.95], [-2.05, -2, -1.95, 2], [1.95, -2, 2.05, 2], [-2, 1.95, -.75, 2.05], [.75, 1.95, 2, 2.05]]) { kast(x0, H + 1, z0, x1, H + 1.1, z1, HE); kast(x0, H + .5, z0, x1, H + .58, z1, HE); K.takista(x0, H - .2, z0, x1, H + 1.1, z1); }
      // the stair: from the ground at the south up to the platform
      const Z = 9, g = maa(0, Z), y = z => H - (H - g) * (z - 2) / (Z - 2), L = Math.hypot(Z - 2, H - g), a = Math.atan2(H - g, Z - 2);
      K.pind(-.75, 2, .75, Z, (x, z) => y(z));
      for (let z = 3; z < 8; z++) K.takista(-.75, g - 1, z, .75, y(z + 1) - .25, z + 1);
      for (let i = 0; i < 20; i++) { const z = 2 + (i + .5) * (Z - 2) / 20; kast(-.75, y(z) - .1, z - .17, .75, y(z), z + .17, i % 2 ? PU : HE); }
      for (const x of [-.82, .82]) { for (const [dy, t] of [[-.15, .25], [1, .09]]) { const m = K.mesh(new T.BoxGeometry(.1, t, L), M(TU), x, (H + g) / 2 + dy, (Z + 2) / 2); m.rotation.x = a; } for (let i = 0; i < 7; i++) { const z0 = 2 + i, z1 = z0 + 1; kast(x - .04, y(z0 + .5), z0 + .46, x + .04, y(z0 + .5) + 1, z0 + .54, TU); K.takista(x - .07, i ? g - 1 : y(z1) - .3, z0, x + .07, y(z0 + .5) + 1.1, z1); } }
      const kaur = K.inimene({ x: 4.2, z: 4, y: maa(4.2, 4), a: -.6, nimi: 'linnuvaatleja Heino', pose: 'seisab', jutt: ['kss. rooruik', 'kolm tundi ootan üht tiiru', 'üleval näeb kaugemale, all on sääsed', 'see oli kajakas. jälle'], look: { top: 0x5a6a3a, hair: 0x9a9a9a, glasses: 1, age: 67 } });
      const linnud = []; for (let i = 0; i < 9; i++) { const b = new T.Group(); K.g.add(b); K.lahti(b); const tiib = [-1, 1].map(s => { const p = new T.Mesh(new T.BoxGeometry(.5, .03, .18), M(0xf4f4f4)); p.position.x = s * .26; b.add(p); return p; }); b.add(new T.Mesh(new T.BoxGeometry(.12, .1, .4), M(0xe0e0e4))); linnud.push({ b, tiib }); }
      let aeg = 0; K.tick(dt => { aeg += dt; linnud.forEach(({ b, tiib }, i) => { const q = aeg * (.25 + i % 3 * .06) + i * 1.7, R = 9 + i % 4 * 4; b.position.set(Math.sin(q) * R + 4, 5 + i % 5 * 1.3 + Math.sin(q * 2) * .5, Math.cos(q) * R - 6); b.rotation.y = q + PI / 2; tiib.forEach((p, k) => p.rotation.z = (k ? 1 : -1) * Math.sin(aeg * 6 + i) * .4); }); });
      const tegu = (id, x, z, yy, label, fn) => K.tegu({ id, x, z, y: yy, r: 1.5, label, fn });
      tegu('loe', 0, -1, H, 'Loe linde', () => { const g = G(), n = o.loe = (o.loe || 0) + 1; heli('kajakas'); g.say(g.P, ['üheksa. või kaheksa ja kilekott', 'kakskümmend, kui topelt näha', 'üks vaatas mind vastu', 'seitse kajakat ja üks part'][(n - 1) % 4], 2.6); if (n == 1) g.add(100, 'lugesid linnud üle'); });
      tegu('vaata', 1.1, .3, H, 'Vaata merele', () => { const g = G(); g.say(g.P, K.pick(['meri on seal, kus ta oli', 'muulid paistavad', 'kedagi pole. ilus']), 2.4); });
      tegu('karju', -1.1, .3, H, 'Karju lindudele', () => { const g = G(); heli('kajakas'); g.say(g.P, 'KRAAA', 1.8); g.hiljem?.(1.6, () => g.say(kaur, 'NO AITÄH. kõik läinud', 2.4)); });
    },
    kauge(K) { const M = c => K.mat(c); for (const x of [-1.9, 1.9]) for (const z of [-1.9, 1.9]) K.box(x - .12, -.5, z - .12, x + .12, H + 2.6, z + .12, M(TU), false); K.box(-2, H - .18, -2, 2, H, 2, M(PU), false); K.mesh(new T.ConeGeometry(3.1, 1.1, 4), M(0x6a5038), 0, H + 3.15, 0).rotation.y = PI / 4; }, tapp: []
  });
}
