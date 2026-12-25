// The petrol station at the south end of Rapla (a twisted chain name): a red canopy on two posts, four pumps, a small glazed shop with a hot dog hatch and a coffee machine, a price board. Frame: the middle of the shop, +z east to the pumps and the road.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'rapla_kutus', nimi: 'Rapla tankla', x: 3769, z: 46370, a: PI / 2, r: 40, kaugus: 400, takso: [3808, 46342, PI / 2], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), VA = M(0xeceae4), PN = M(0xc82a2a), KL = M(0x33485a), HA = M(0x55585c);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id: 'rkutus_' + id, x, z, y: maa(x, z), r, label, fn });
      // the shop
      const b = Math.min(0, maa(-7, -4), maa(7, -4), maa(-7, 4), maa(7, 4)) - .3;
      K.box(-7, b, -4, 7, 3.4, 4, VA); K.box(-7.1, 3.4, -4.1, 7.1, 4.1, 4.1, PN, false);
      for (let x = -5.6; x < 1; x += 1.7) K.box(x - .75, .3, 4, x + .75, 2.7, 4.04, KL, false);
      K.box(2, 0, 4, 3.4, 2.5, 4.04, M(0x22303c), false); K.box(2.68, 0, 4.04, 2.72, 2.5, 4.06, VA, false);
      K.silt('SIRKEL K', 4, .62, { bg: '#c82a2a', fg: '#ffffff', helk: .5 }).position.set(-2, 3.75, 4.13);
      // the hatch with a counter, sausages and a coffee machine
      K.box(4.2, 1.1, 4, 6.4, 2.5, 4.04, M(0x2a2420), false); K.box(4.1, 1, 4, 6.5, 1.1, 4.5, M(0x8a6038), false); K.takista(4.1, maa(5, 4.3) - .5, 4, 6.5, 1.1, 4.5);
      for (let i = 0; i < 4; i++) { const m = K.mesh(new T.CylinderGeometry(.06, .06, .34, 8), M(0xb0502a), 4.5 + i * .22, 1.16, 4.3); m.rotation.x = PI / 2; }
      K.box(5.7, 1.1, 4.06, 6.2, 1.65, 4.3, M(0x1c1c20), false); K.silt('HOT DOG 3 €\nKOHV 1 €', 2.2, .55, { bg: '#1c1c20', fg: '#ffd040' }).position.set(5.3, 2.82, 4.08);
      tegu('hotdog', 4.8, 5, 'Osta hot dog (3 €)', () => { const g = G(); if (!g.maksa?.(3)) return g.say(g.P, 'raha on otsas', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kaste voolas varrukasse', 'viiner oli ringi peal terve päeva', 'sinepit on rohkem kui saia']), 2.6); if (!o.koer) { o.koer = 1; g.add(50, 'sõid tankla hot dogi'); } });
      tegu('kohv', 6.2, 5.2, 'Joo kohvi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'isegi kohviks pole', 2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, K.pick(['nüüd näen kahe silmaga', 'maitseb nagu pabertops']), 2.4); });
      tegu('uks', 2.7, 4.9, 'Kisu ust', () => { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['silt: tulen kohe', 'müüja on luugi juures. vist']), 2.4); });
      // canopy and pumps
      const h = maa(7, 17);
      for (const x of [-7, -3]) { K.box(x + 13.8, h - .3, 16.8, x + 14.2, h + 5, 17.2, VA); }
      K.box(0, h + 5, 12, 14, h + 5.25, 22, VA, false); K.box(-.1, h + 5.25, 11.9, 14.1, h + 5.9, 22.1, PN, false);
      for (const x of [3.5, 10.5]) for (const z of [14.5, 19.5]) { const q = maa(x, z); K.box(x - .7, q - .2, z - .4, x + .7, q + .15, z + .4, M(0x9a9a96)); K.box(x - .4, q + .15, z - .25, x + .4, q + 1.7, z + .25, VA); K.box(x - .42, q + 1.7, z - .27, x + .42, q + 2, z + .27, PN, false); for (const s of [-1, 1]) { K.box(x - .25, q + 1.15, z + s * .25, x + .25, q + 1.55, z + s * .27, KL, false); K.box(x + .12, q + .7, z + s * .25, x + .28, q + 1, z + s * .34, HA, false); } }
      tegu('tangi', 3.5, 15.7, 'Haara püstol', () => { const g = G(), n = o.tank = (o.tank || 0) + 1; g.fx?.('susin'); g.say(g.P, ['täis paak. unistus', 'viis euri sisse, nagu alati', 'opel joob rohkem kui Kak', 'lõhn teeb pea uimaseks'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'tankisid õhku'); });
      // the price board by the road
      { const q = maa(-10, 28); K.box(-10.15, q - .3, 27.9, -9.85, q + 2, 28.1, HA); K.box(-11, q + 2, 27.9, -9, q + 4.6, 28.1, PN); for (const s of [-1, 1]) { const m = K.silt('SIRKEL K\nbensiin kallis\ndiisel ka', 1.85, 2.4, { bg: '#f0ece0', fg: '#a82020' }); m.position.set(-10, q + 3.3, 28 + s * .12); m.rotation.y = s < 0 ? PI : 0; } }
    }
  });
}
