// The player of the mission parnu_dresscode for test/l5.js.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, o = () => game.S.lugu.o, mine = async (T, G) => { if (!G.P.sc) await T.margile(1.2); };
    // talk is heard out, a running game is played, else the first of the wanted buttons, walking to the arrow when there is none
    const samm = mang => async (T, G) => {
      if (M()?.raagib) { await T.oota(1); return; }
      if (M()?.nyyd) { await mang?.(T, G, M().nyyd); await T.oota(.1); return; }
      for (const q of [/Küsi uksemehelt/, /Alusta saapaketti/, /Pane .* kleit/, /kardin maha/, /lillekast paljaks/, /plätu lillekastist/, /Astu paarina ette/, /Ütle keelekeerd/, /kaablikõidikud/, /Rebi kleidist/, /Seo sokk/, /Näita uksemehele/, /aknast sisse/]) if (T.vajuta(q)) return;
      for (const q of ['Vasta: pandimajas', 'Vasta: see mis peas on', 'Tülitse prügi']) if (T.vajuta(new RegExp(q))) return;
      await mine(T, G); await T.oota(1);
    };
    return {
      saapad: samm(async (T, G, q) => { if (await T.oota(8, () => q.vaba || M().nyyd !== q) && M().nyyd === q) T.vajuta(/Anna saapad edasi/); await T.oota(.6); }),
      kraam: samm(), paar: samm(),
      keel: samm(async (T, G, q) => { if (q.naha) T.vajuta(/Aitab, ma tean/); else T.vajuta('lm:g' + q.oige); }),
      lips: samm(),
      aken: samm(async (T, G, q) => { T.vajuta('lm:g' + (1 - q.v)); })
    };
  }
};
