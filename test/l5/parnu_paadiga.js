// The player of the mission parnu_paadiga for test/l5.js: listens for the leak, rows with the oar buttons, keeps the bag from the seal, turns Kerb into the wind, lies down when watched, buries the boat and shakes dry.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, o = () => game.S.lugu?.o || {}, mg = () => M()?.nyyd;
    // one pull of an oar towards the arrow of the step, or towards x, z
    const aeru = async (T, G, x, z) => { const b = o().b, w = Math.atan2(x - b.x, z - b.z) - b.a, d = Math.atan2(Math.sin(w), Math.cos(w)); const k = d > .2 ? 'paat5p' : d < -.2 ? 'paat5v' : b.viim > 0 ? 'paat5p' : 'paat5v'; T.vajuta(k); await T.oota(Math.abs(d) > .2 ? .5 : .45); };
    const paati = T => T.vajuta(/lm:istu|lm:ujupaati/);
    const soua = async (T, G) => { if (paati(T)) { await T.oota(.5); return; } const m = G.G.looMark(); if (!o().b?.sees || !m) { await T.oota(1); return; } await aeru(T, G, m[0], m[2]); };
    return {
      kai: async (T, G) => {
        if (mg()?.nimi == 'noel') { const q = mg(); if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0'); await T.oota(.05); return; }
        const m = G.G.looMark(); if (m && T.kaugus(m[0], m[2]) > 6) { await T.mine(m[0], m[2], 1.5); return; }
        if (!o().leitud) { const id = ['voor', 'kylg', 'ahter', 'pohi'][((o().mooda || 0) + (o().auk || 0) + 1) % 4]; T.vajuta('lm:' + (o().mooda > 1 ? ['voor', 'kylg', 'ahter', 'pohi'][o().auk] : id)); await T.oota(.8); return; }
        T.vajuta('lm:lapi'); await T.oota(.3);
      },
      merele: soua,
      hyljes: async (T, G) => { if (paati(T)) return; const q = mg(); if (q?.nimi == 'hyljes' && q.s) T.vajuta(q.s < 0 ? 'lm:g1' : 'lm:g0'); await T.oota(.3); },
      puri: async (T, G) => { if (paati(T)) return; const q = mg(); if (q?.nimi == 'puri' && Math.abs(q.w - q.s) > .2) T.vajuta(q.w < q.s ? 'lm:g0' : 'lm:g1'); await T.oota(.25); },
      bass: async (T, G) => { if (paati(T)) return; if (!o().b?.sees) { await T.oota(1); return; } const F = G.G.varu.festival, q = F.linna(-28, 74); await aeru(T, G, q[0], q[1]); },
      vaht: async (T, G) => {
        if (paati(T)) return; const s = document.getElementById('toasts')?.textContent || ''; if (/TÕSTAB BINOKLI/.test(s) && !/mujale/.test(s.split('TÕSTAB BINOKLI').pop())) { if (!o().lama) T.vajuta('lm:lama'); await T.oota(.3); return; }
        if (o().lama) { T.vajuta('lm:tous'); await T.oota(.3); return; } await soua(T, G);
      },
      peida: async (T, G) => { if (mg()?.nimi == 'vahel') { T.vajuta('lm:g' + (mg().v == 1 ? 0 : 1)); await T.oota(.1); return; } await T.margile(3.5); if (!T.vajuta(/lm:mata|lm:lipp/)) await T.oota(.5); await T.oota(.3); },
      sisse: async (T, G) => { if (mg()?.nimi == 'vahel') { T.vajuta('lm:g' + (mg().v == 1 ? 0 : 1)); await T.oota(.1); return; } if (M()?.raagib) { await T.oota(1); return; } const m = G.G.looMark(); if (!o().kuiv) { await T.margile(2.5); T.vajuta(/lm:raagi|lm:raputa/); await T.oota(.3); return; } if (!o().koh) { if (!await T.kond(m[0], m[2], 3, 8)) await T.margile(3); } await T.oota(1); }
    };
  }
};
