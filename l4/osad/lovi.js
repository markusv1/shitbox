// What the big evening in Kolm Lõvi (lood/lovi.js) keeps for good: S.lovi = { kordi, fotod, sein, reegel, tool, kaldu } and what it owes the player when it is left in the middle: raha (his own money, he wakes up with 3 euros), lovi (the third lion is away).
Osa(G => {
  let t = 0; const korda = () => { const q = G.S.lovi, L = G.S.lugu; if (L && String(L.id).startsWith('lovi')) return; if (q.raha) { G.eur = G.S.eur + q.raha; q.raha = 0; } if (q.lovi) { q.lovi = 0; G.varu.kolmlovi?.malestus?.(); } if (/^lm_/.test(G.S.hand || '')) G.setHand(null); if (G.varu.lovimang?.elab) { G.varu.lovimang.elab = 0; G.varu.lovimang.kinni(); } };
  return { id: 'lovi', seesKa: 1, fresh: () => ({ kordi: 0, raha: 0, lovi: 0 }), tick(dt) { if ((t -= dt) > 0) return; t = 1; korda(); }, korda };
});
