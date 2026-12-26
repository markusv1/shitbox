// Plays "Simman ja Uno käsi": sends the gang to the table, trains, carries the bag changing hands, sneaks up with the butter while Uno looks away, wrestles by reading him, eats his soup.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd, abi = () => game.G.varu.rapla_simman;
  const noel = async (T, G) => { for (let n = 0; n < 900 && nyyd()?.nimi == 'noel'; n++) { const q = nyyd(); if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0'); G.step(.02); if (n % 40 == 0) await T.oota(.05); } };
  const maadle = async (T, G) => { for (let n = 0; n < 900 && nyyd()?.nimi == 'maadle'; n++) { const q = nyyd(); if (q.faas == 'punn') { if (!q.hoiad) T.vajuta('lm:g1'); } else if (q.luk <= 0) T.vajuta('lm:g0'); G.step(.05); if (n % 10 == 0) await T.oota(.05); } };
  const juurde = async (T, G, id) => { await T.margile(1.2); return T.vajuta('simman:' + id); };
  return {
    jarjekord: async (T, G) => { if (nyyd()) return noel(T, G); if (G.P.sc) return T.oota(3); if (await juurde(T, G, 'saada') || T.vajuta('simman:istu')) await noel(T, G); await T.oota(3); },
    kartul: async (T, G) => { if (!nyyd()) await juurde(T, G, 'amber'); for (let n = 0; n < 40 && nyyd()?.nimi == 'vahel'; n++) { T.vajuta('lm:g' + (1 - nyyd().v)); G.step(.15); } await T.oota(1); },
    purk: async (T, G) => { if (!nyyd()) await juurde(T, G, 'purk'); await noel(T, G); await T.oota(1); },
    kott: async (T, G) => {
      if (!G.S.lugu.o.kott) { if (!await juurde(T, G, 'votakott')) return T.oota(1); }
      for (let n = 0; n < 60 && G.S.lugu?.o.kott; n++) { if (n % 8 == 7) T.vajuta('simman:vaheta'); if (T.vajuta('simman:pane')) return T.oota(3); const m = G.G.looMark(); await T.kond(m[0], m[2], 1.5, .6); }
    },
    sohk: async (T, G) => {
      const q = G.S.lugu.o; if (q.maaritud) return T.oota(4); if (!q.voi) { await juurde(T, G, 'voi'); return; }
      if (T.vajuta('simman:maari')) return T.oota(3);
      if (T.kaugus(...abi().L(-6.5, 6)) > 12) await T.mine(...abi().L(-11.5, 6.2));
      for (let n = 0; n < 300 && !T.leia('simman:maari'); n++) { const [x, z] = abi().L(-6.5, 6); G.cv.yaw = Math.atan2(x - G.P.p.x, z - G.P.p.z); G.cv.free = 1; G.key.KeyW = !abi().vaatab && T.kaugus(x, z) > 1; G.step(.1); if (n % 5 == 0) await T.oota(.05); } G.key.KeyW = false;
    },
    finaal: async (T, G) => { if (nyyd()) return maadle(T, G); if (G.S.lugu.o.kutsutud) return T.oota(5); if (await juurde(T, G, 'finaal')) await maadle(T, G); },
    supp: async (T, G) => { if (!nyyd() && !G.S.lugu.o.supp) await juurde(T, G, 'supp'); await noel(T, G); await T.oota(3); },
    otsus: async (T, G) => { if (nyyd()) return maadle(T, G); if (G.P.sc || G.S.lugu.o.valmis) return T.oota(5); if (await juurde(T, G, 'revans')) await maadle(T, G); await T.oota(5); }
  };
} };
