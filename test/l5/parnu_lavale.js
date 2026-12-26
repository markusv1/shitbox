// The player of the mission parnu_lavale for test/l5.js.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang;
    const samm = mang => async (T, G) => {
      if (M()?.nyyd) { await mang?.(T, G, M().nyyd); await T.oota(.1); return; }
      for (const q of [/Roni üle/, /Räägi turvamehega/, /Võta kaablirull/, /Tõmba kaablit/, /Pista kaabel/, /Tõmba juhe/, /Näita end/, /Astu tantsuduelli/, /Viska end/, /Võta pult/, /Mine puldi/, /Roni lavale/, /Hüppa rahva/, /Jookse lava/, /Tõuse püsti/, /Saa raskemaks/, /Tõmba Kerb/, /Tee pits/]) if (T.vajuta(q)) return;
      if (M()?.raagib) { await T.oota(1); return; }
      if (!G.P.sc) await T.margile(1.2); await T.oota(1);
    };
    // presses the move the game asks for, when it asks
    const rutm = nupp => async (T, G, q) => { for (let n = 0; n < 1600 && M().nyyd === q; n++) { const k = q.vaja; if (k >= 0) { T.vajuta('lm:g' + nupp(k)); G.step(.15); } else G.step(.04); if (n % 40 == 0) await T.oota(.04); } };
    const vahel = async (T, G, q) => { T.vajuta('lm:g' + (1 - q.v)); };
    return {
      aed: samm(), kaabel: samm(),
      duell: samm(rutm(k => k)),
      kanne: samm(async (T, G, q) => {
        for (let n = 0; n < 40 && M().nyyd === q; n++) {
          const i = q.lapid.findIndex((l, j) => q.raadius(j) && q.x > l[0] - 1 && q.x - l[0] < 5.5 && Math.abs(q.z - l[1]) < q.raadius(j) + 1), l = q.lapid[i], tz = l ? l[1] + (l[1] > 0 ? -1 : 1) * (q.raadius(i) + 1.6) : 0, dz = tz - q.z;
          G.key.KeyA = dz > .4; G.key.KeyD = dz < -.4; G.key.KeyW = Math.abs(dz) < 1.2; G.key.KeyS = Math.abs(dz) > 2; await T.oota(.2);
        }
        G.key.KeyA = G.key.KeyD = G.key.KeyW = G.key.KeyS = false;
      }),
      lava: samm(rutm(k => k == 2 ? 0 : k)),
      hype: samm(), alla: samm(vahel), pits: samm()
    };
  }
};
