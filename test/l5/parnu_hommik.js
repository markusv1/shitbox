// The player of the mission parnu_hommik for test/l5.js: gets up, walks to every picture, turns and poses until the phone agrees, and does what the witnesses want.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, mg = () => M()?.nyyd, o = () => game.S.lugu?.o || {};
    const vaba = async T => { if (M()?.raagib || M()?.pimedus > .1) { await T.oota(1); return false; } return true; };
    const mine = async (T, G, r = 1) => { await T.margile(r); await T.oota(.5); };
    const pildista = async (T, G) => {
      const q = G.G.varu.parnu_hommik?.seis(); if (!q) { await T.oota(1); return false; }
      if (!q.üles) { if (q.d > .8) await mine(T, G, .7); T.vajuta(/lm:tosta/); await T.oota(.4); return false; }
      if (!q.koht) { T.vajuta(/lm:alla/); return false; }
      if (!q.suund) { const k = q.da > 0 ? 'KeyA' : 'KeyD'; for (let i = 0; i < 80; i++) { const s = G.G.varu.parnu_hommik.seis(); if (!s || Math.abs(s.da) < .15 || (s.da > 0) != (q.da > 0)) break; G.key[k] = true; G.step(.05); } G.key[k] = false; return false; }
      if (!q.poos) { T.vajuta(/lm:poos/); await T.oota(.2); return false; }
      T.vajuta(/lm:klops/); await T.oota(5); return false;
    };
    const samm = tunnistaja => async (T, G) => { if (!await vaba(T)) return; if (G.G.varu.parnu_hommik?.seis()) await pildista(T, G); else await tunnistaja(T, G); };
    const nupp = async (T, G, q) => { if (!T.vajuta(q)) { await mine(T, G); T.vajuta(q); } await T.oota(.5); };
    const noel = async T => { const q = mg(); if (q.luk <= 0 && Math.abs(q.x - q.z) < .08) T.vajuta('lm:g0'); await T.oota(.05); };
    return {
      arkamine: async (T, G) => { if (mg()?.nimi == 'telefon') { T.vajuta('lm:g0'); await T.oota(.3); return; } if (!await vaba(T)) return; if (!o().yles) T.vajuta(/lm:yles/); else await nupp(T, G, /lm:telefon/); await T.oota(.3); },
      silt: samm(async (T, G) => { const q = mg(); if (q?.nimi == 'vahel') { T.vajuta('lm:g' + (1 - q.v)); await T.oota(.2); return; } await nupp(T, G, /lm:maari/); }),
      paat: samm(async (T, G) => { if (mg()?.nimi == 'noel') return noel(T); await nupp(T, G, /lm:mull/); }),
      kemps: samm(async (T, G) => { await nupp(T, G, o().paber ? /lm:anna/ : /lm:paber/); }),
      auto: samm(async (T, G) => { if (mg()?.nimi != 'tasakaal') { await nupp(T, G, /lm:katus/); return; } for (let i = 0; i < 600; i++) { const q = mg(); if (q?.nimi != 'tasakaal') break; G.key.KeyA = q.L > .1; G.key.KeyD = q.L < -.1; if (q.kutsub >= 0 && q.tt <= .2) T.vajuta('lm:g' + q.kutsub); G.step(.05); if (i % 20 == 0) await T.oota(.1); } G.key.KeyA = G.key.KeyD = false; }),
      king: samm(async (T, G) => { await mine(T, G); await T.oota(1.5); T.vajuta(/lm:haara/); await T.oota(.5); })
    };
  }
};
