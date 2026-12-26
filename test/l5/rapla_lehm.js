// Plays "Alx ja lehm": puts one friend up as a fence and drives the cow from behind, stops the three dials and pulls the cord, takes the saia and leads her home, asks Jalmar and throws the ring.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const mang = async (T, G) => {
    for (let n = 0; n < 900 && nyyd(); n++) {
      const q = nyyd();
      if (q.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .04) T.vajuta('lm:g0'); G.step(.03); }
      else if (q.nimi == 'kaik') { const i = [0, 1, 2].find(i => !q.hoiab(i) && q.sees(i)); if (i !== undefined) T.vajuta('lm:g' + i); else if ([0, 1, 2].every(q.hoiab)) T.vajuta('lm:g3'); G.step(.05); }
      else break;
      if (n % 5 == 0) await T.oota(.03);
    }
  };
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      const s = G.lugu.nyyd?.id, x = G.S.lugu?.o; if (!x) return;
      if (s == 'aed') { if (x.aias) return T.oota(1); await T.margile(1); if (!x.aed.length) T.vajuta('leh:aed'); return T.oota(1); }
      if (s == 'traktor') { if (x.tr) return T.oota(1); await T.margile(); if (T.vajuta('leh:kaivita')) return mang(T, G); return T.oota(1); }
      if (s == 'sai') { await T.margile(); T.vajuta('leh:saiad') || T.vajuta('leh:anna'); return T.oota(1); }
      if (s == 'pulm') { await T.margile(); if (T.vajuta('leh:altar') || T.vajuta('leh:hoivatud')) return T.oota(1); if (T.vajuta('leh:rongas')) return mang(T, G); return T.oota(1); }
    }
  };
} };
