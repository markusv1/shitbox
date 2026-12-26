// The player of the mission parnu_laudur for test/l5.js.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, mine = async (T, G) => { if (!G.P.sc) await T.margile(1.2); };
    // talk is heard out, a running game is played, else the wanted button, walking to the arrow when there is none
    const samm = mang => async (T, G) => {
      if (M()?.raagib) { await T.oota(1); return; }
      if (M()?.nyyd) { await mang?.(T, G, M().nyyd); await T.oota(.1); return; }
      for (const q of [/plaud:vota/, /plaud:aus/, /plaud:kips/, /plaud:konni/, /plaud:koht/, /plaud:arst/, /plaud:kolar/, /plaud:rytm/, /plaud:vise/, /plaud:viskama/, /plaud:vala/, /plaud:vaata/]) if (T.vajuta(q)) return;
      await mine(T, G); await T.oota(1);
    };
    const kuni = async (T, q, f) => { for (let i = 0; i < 400; i++) { if (M().nyyd !== q) return false; if (f()) return true; game.step(.03); if (i % 8 == 0) await T.oota(0); } return false; };
    return {
      ausalt: samm(),
      kips: samm(async (T, G, q) => { if (await kuni(T, q, () => q.luk <= 0 && Math.abs(q.x) < q.la * .6)) T.vajuta('lm:g' + q.jalg); }),
      kaksikud: samm(async (T, G, q) => { if (q.k < .7) T.vajuta(/Tõsta kõhtu/); else if (q.oige >= 0) T.vajuta('lm:g' + q.oige); }),
      kolar: samm(async (T, G, q) => { const s = q.jargmine; if (await kuni(T, q, () => q.t >= s - .03)) T.vajuta('lm:g0'); }),
      vise: samm(async (T, G, q) => { if (q.faas == 'nurk') { if (await kuni(T, q, () => q.faas == 'nurk' && Math.abs(q.nurk - 46) < 3)) T.vajuta('lm:g0'); } else if (q.faas == 'joud' && await kuni(T, q, () => Math.abs(q.joud - q.vajalik) < .04)) T.vajuta('lm:g0'); }),
      pidu: samm()
    };
  }
};
