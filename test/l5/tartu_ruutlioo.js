// The bets of Rüütli street, played by their buttons and the keys: the cart is steered, the serenade sung on the beat, the line walked, the bench carried. A lost bet is paid with a shot.
module.exports = {
  who: 'vargas',
  mang: () => {
    const nyyd = () => game.G.varu.lovimang?.nyyd, klahv = (G, l) => { for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) G.key[k] = l.includes(k); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    // the way to the start of a step, then the game is played by tee() until it is over
    const samm = tee => async (T, G) => {
      try {
        if (!nyyd()) { if (T.leia('lm:pits')) T.vajuta('lm:pits'); else if (!G.G.looMark()) return void await T.oota(1); else { await T.margile(1.5); await T.oota(1); T.vajuta('lm:samm'); } }
        const mem = {}; for (let n = 0; n < 1500 && nyyd(); n++) { klahv(G, tee?.(T, G, nyyd(), mem) || []); await T.oota(.1); }
      } finally { klahv(G, []); }
    };
    return {
      kihlvedu: samm(),
      karu: samm((T, G, q, m) => { if (q.t > 1 && !m.hoog) { m.hoog = 1; T.vajuta(/Anna hoogu/); } const [sx, sz] = q.siht, d = wrap(Math.atan2(sx - q.x - Math.sin(q.h) * .6, sz - q.z - Math.cos(q.h) * .6) - q.h); return [d > .1 ? 'KeyA' : d < -.1 ? 'KeyD' : '', Math.abs(d) < 1 || q.v < .5 ? 'KeyW' : 'KeyS']; }),
      serenaad: samm((T, G, q) => { if (q.kohal) T.vajuta(/Laula/); const o = q.oht; if (o == null || Math.abs(q.z - o) > 1) return []; return [(q.z >= o && q.z < 4.8) || q.z < -.8 ? 'KeyD' : 'KeyA']; }),
      asjad: async (T, G) => { const q = nyyd(); if (q) { for (let n = 0; n < 300 && nyyd(); n++) { if (q.p >= 0 && Math.abs(q.p - q.kesk) < q.lai * .4) T.vajuta(/Viska/); await T.oota(.1); } return; } if (T.leia('lm:samm')) return void T.vajuta('lm:samm'); if (T.leia('lm:korja')) return void T.vajuta('lm:korja'); if (G.G.looMark()) await T.margile(1.2); await T.oota(1); },
      joon: samm((T, G, q) => { if (q.vaata) T.vajuta(/Naerata/); const u = q.e + q.v * .45; return ['KeyW', u > .06 ? 'KeyA' : u < -.06 ? 'KeyD' : '']; }),
      pink: samm((T, G, q, m) => {
        if (q.t > .5 && !m.yle) { m.yle = 1; T.vajuta(/Tõsta/); }
        const tee = [[-.2, 16], [-.2, 11], [.3, 6], [.3, -1], [.3, -6], [.3, -11], [-.3, -17], [-1, -21], [-2.3, -24.2]], [x, z] = q.F; m.i ??= 0; while (m.i < tee.length - 1 && z < tee[m.i][1] + .8) m.i++;
        if (m.z === undefined || z < m.z - .5) { m.z = z; m.t = q.t; } else if (q.t - m.t > 3 && T.vajuta(/Tõsta/)) m.t = q.t;
        const [sx, sz] = tee[m.i]; return [sx - x > .2 ? 'KeyD' : sx - x < -.2 ? 'KeyA' : '', sz < z - .2 ? 'KeyW' : sz > z + .2 ? 'KeyS' : ''];
      }),
      kokku: async (T, G) => { if (!nyyd()) { if (!G.G.looMark()) return void await T.oota(1); await T.margile(1.5); await T.oota(1); T.vajuta('lm:samm'); await T.oota(.5); } T.vajuta(/Pane arve/); await T.oota(1); }
    };
  }
};
