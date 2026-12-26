// Plays "Kemmergu järjekord": moves up with the queue and blocks the pushers, wakes, throws the sock and answers the wardrobe, lies and bribes and plays the ambulance, aims in booth 7, holds the walls, climbs out and washes.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const mang = async (T, G) => {
    for (let n = 0; n < 900 && nyyd(); n++) {
      const q = nyyd();
      if (q.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .04) T.vajuta('lm:g0'); G.step(.03); }
      else if (q.nimi == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.nimi == 'kapp') T.vajuta('lm:g1');
      else if (q.nimi == 'abi') { T.vajuta('lm:g' + q.oige); G.step(.1); }
      else if (q.nimi == 'siht') { if (q.uks > 0) T.vajuta('lm:g2'); else { const e = q.a + q.v * .5; if (e > .18) T.vajuta('lm:g0'); else if (e < -.18) T.vajuta('lm:g1'); } G.step(.2); }
      else break;
      if (n % 5 == 0) await T.oota(.03);
    }
  };
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      for (const q of ['pel:karju', 'pel:teine', 'pel:blokk', 'pel:edasi', 'pel:pigista']) if (T.vajuta(q)) return T.oota(.5);
      const s = G.lugu.nyyd?.id, x = G.S.lugu?.o; if (!x) return;
      if (s == 'saba') { if (T.vajuta('pel:kohale')) return; if (T.vajuta('pel:tants')) return mang(T, G); return T.oota(1); }
      if (s == 'uksed') { if (!x.hoidja) { await T.margile(); T.vajuta('pel:hoidja') || T.vajuta('pel:kohale'); return T.oota(1); } if (!G.G.looMark()) return T.oota(1); await T.margile(); if (T.vajuta(/^pel:(magaja|paber|kapp)$/)) await mang(T, G); return T.oota(1); }
      if (s == 'nipid') { if (T.vajuta('pel:kohale')) return T.oota(.5); if (T.vajuta('pel:olu') || T.vajuta('pel:abi') || T.vajuta('pel:raputa') || T.vajuta('pel:trygi')) await mang(T, G); return T.oota(1); }
      if (s == 'sees') { if (T.vajuta('pel:aim') || T.vajuta('pel:sisse')) return mang(T, G); if (x.tyhi < 1) await T.margile(); return T.oota(1); }
      if (s == 'umber') { if (T.vajuta('pel:roni')) return T.oota(2); return T.oota(1.5); }
      if (s == 'loputa') { await T.margile(); if (T.vajuta('pel:pese')) await mang(T, G); return T.oota(1.5); }
    }
  };
} };
