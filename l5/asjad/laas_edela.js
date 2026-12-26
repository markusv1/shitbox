// South Pärnu county places: a market stall with a striped awning, ground heights, buying something to carry, a signboard.
{
  const T = THREE;
  Asi({ laas_lett: { w: 2.4, d: 1, h: 1, teeb(o, A) {
    const P = 0x8a6238, c = o.col || 0xb8332a;
    A.mesh(new T.BoxGeometry(2.3, .1, .9), A.mat(0xa87c4c), 0, .92, 0); A.mesh(new T.BoxGeometry(2.2, .8, .06), A.mat(P), 0, .46, .4);
    for (const x of [-1.1, 1.1]) for (const z of [-.42, .42]) A.mesh(new T.BoxGeometry(.08, 2.3, .08), A.mat(P), x, 1.15, z);
    for (let i = 0; i < 8; i++) { const m = A.mesh(new T.BoxGeometry(.32, .05, 1.3), A.mat(i % 2 ? 0xf2ecdc : c), -1.12 + i * .32, 2.34, .05); m.rotation.x = .18; }
  } } });
  window.LAAS_E = {
    maa: K => { const g = (x, z) => World.ground(...K.linna(x, z)), a = g(0, 0); return (x, z) => g(x, z) - a; },
    ost(K, id, nimi, hind, make, kes, utle) { const g = K.G; if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(hind)) return g.say(kes, 'raha enne, kaup pärast', 2.4); g.item[id] ||= { n: nimi, make, ...(utle.sook ? { sook: 1 } : {}) }; g.take(id); g.fx('pick'); g.say(kes, utle.t, 2.6); },
    silt(K, text, x, y, z, a, w = 2, bg = '#e8e0c8', fg = '#2a2a30') { for (const s of [-1, 1]) K.box(x + Math.cos(a) * s * w * .42 - .05, y - .2, z - Math.sin(a) * s * w * .42 - .05, x + Math.cos(a) * s * w * .42 + .05, y + 1.5, z - Math.sin(a) * s * w * .42 + .05, K.mat(0x6a5038), false); const m = K.silt(text, w, .5, { bg, fg }); m.position.set(x + Math.sin(a) * .07, y + 1.4, z + Math.cos(a) * .07); m.rotation.y = a; K.g.add(m); K.takista(x - .2, y - 1, z - .2, x + .2, y + 1.6, z + .2); }
  };
}
