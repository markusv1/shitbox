// Plays "Opel ei lähe käima": says turn and hits the bonnet, pushes on the beat (stops the hand, shouts when the speed is up), fetches and pours the can, runs the Opel down and gets in.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const lykka = async (T, G) => { for (let n = 0; n < 1500 && nyyd()?.nimi == 'lykka'; n++) { const q = nyyd(); if (q.valmis) T.vajuta('lm:g2'); else if (q.h > .7) T.vajuta('lm:g1'); else if (q.hea) T.vajuta('lm:g0'); G.step(.05); if (n % 40 == 0) await T.oota(.05); } };
  const vala = async (T, G) => { for (let n = 0; n < 400 && nyyd()?.nimi == 'noel'; n++) { const q = nyyd(); if (q.luk <= 0 && Math.abs(q.x - q.z) < .08) T.vajuta('lm:g0'); G.step(.05); if (n % 40 == 0) await T.oota(.05); } };
  const mine = async T => { if (game.P.car) T.vajuta('valju'); if (!T.vajuta('op:juurde')) await T.margile(); };
  return {
    voti: async (T, G) => { if (T.vajuta('op:keera') || T.vajuta('op:kapott')) return T.oota(2); await T.oota(3); await mine(T); },
    luke: async (T, G) => { if (nyyd()) return lykka(T, G); if (G.S.lugu.o.kaib) return T.oota(3); if (T.vajuta('op:lykka')) return lykka(T, G); await mine(T); await T.oota(1); },
    kanister: async (T, G) => { if (nyyd()) return vala(T, G); if (T.vajuta('op:kan') || T.vajuta('op:nuusuta')) return T.oota(2); if (T.vajuta('op:vala')) return vala(T, G); await T.oota(3); await mine(T); },
    jaht: async (T, G) => { if (T.vajuta('op:haara')) return T.oota(3); await T.oota(3); await mine(T); await T.oota(1); },
    sisse: async (T, G) => { if (G.S.lugu.o.valmis) return T.oota(5); if (T.vajuta('op:rool')) return T.oota(8); await T.oota(2); await mine(T); }
  };
} };
