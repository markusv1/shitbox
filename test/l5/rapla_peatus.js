// Plays "Kerb renoveerib peatuse" (l5/lood/rapla_peatus.js) by its buttons; the building game is won by letting go when the thing hangs over the middle of the one below.
module.exports = { who: 'kerb', mang: () => {
  const juurde = async T => { if (T.kaugus(3712.5, 46801.4) > 4) await T.mine(3713.5, 46799.6); };
  return {
    kontsept: async (T, G) => { await juurde(T); T.vajuta('lm:pt_plaan'); await T.oota(4); },
    korje: async (T, G) => {
      const x = G.S.lugu.o;
      if (x.kaes) { await juurde(T); T.vajuta('lm:pt_maha'); return T.oota(.5); }
      await T.margile(1.5); T.vajuta('lm:pt_vota'); await T.oota(.5);
    },
    ehitus: async (T, G) => {
      const q = G.G.varu.lovimang.nyyd;
      if (!q) { await juurde(T); T.vajuta('lm:pt_ehita'); return T.oota(1); }
      for (let n = 0; n < 80; n++) { const e = q.x - q.siht; if (Math.abs(e) < 4) { T.vajuta(/^Lase lahti/); break; } if (n % 25 == 24) T.vajuta(e > 0 ? /^Vasakule/ : /^Paremale/); G.step(.05); if (n % 10 == 0) await T.oota(.05); }
      await T.oota(.5);
    },
    buss: async (T, G) => { if (!G.S.lugu.o.kukk) { await juurde(T); T.vajuta('lm:pt_oota'); } await T.oota(5); },
    teip: async (T, G) => {
      if (G.G.varu.lovimang.nyyd) { if (!T.vajuta(/^Siit ümber/)) return; T.vajuta(/^Sealt ümber/); return T.oota(.3); }
      await T.margile(1.5); T.vajuta('lm:pt_rull') || T.vajuta('lm:pt_pysti') || T.vajuta('lm:pt_teibi'); await T.oota(.5);
    },
    memm: async (T, G) => { await juurde(T); T.vajuta('lm:pt_kysi') || T.vajuta('lm:pt_jata'); await T.oota(4); }
  };
} };
