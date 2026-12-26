// Plays "Külaviktoriin": sits down and names the table, answers both rounds, pulls the sheet from under the beer, orders the round, phones from the toilet, sings, takes the ham and catches Virsik.
module.exports = { who: 'kerb', mang: () => {
  const ny = () => game.G.varu.lovimang?.nyyd, raagib = () => game.G.varu.lovimang?.raagib, paus = () => new Promise(r => setTimeout(r, 0));
  const MINA = [.2, -2.15];
  const mang = async (T, G) => {
    for (let n = 0; n < 4000 && ny(); n++) {
      const q = ny();
      if (q.nimi == 'nimi') T.vajuta('lm:g0');
      else if (q.nimi == 'kysimus') { T.vajuta('lm:g' + q.oige); }
      else if (q.nimi == 'spikker') { if (q.olek == 0 && q.luk <= 0) T.vajuta('lm:g0'); }
      else if (q.nimi == 'kandik') { const i = q.s.length; if (i < 5) T.vajuta('lm:g1'); }
      else if (q.nimi == 'kemps') { if (q.koputab) T.vajuta('lm:g1'); else if (q.luk <= 0) T.vajuta('lm:g0'); }
      else if (q.nimi == 'laul') { const s = q.noodid.find(s => !s.k && Math.abs(s.t - q.t) < .08); if (s) T.vajuta('lm:g' + s.r); }
      else if (q.nimi == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.nimi == 'paper' || q.nimi == 'paber') T.vajuta('lm:g0');
      else break;
      G.step(1 / 30); if (n % 30 == 0) await paus();
    }
  };
  // in the room on foot: to the open middle, along it, then to the spot (metres of the room)
  const kond = async (T, G, x, z) => { if (!game.sees) return; const [, pz] = game.W.kohalik(game.W.tuba, G.P.p.x, G.P.p.z); for (const [a, b] of [[0, pz], [0, z], [x, z]]) { const q = game.G.koht(game.sees, a, b); await T.kond(q.x, q.z, .4, 8); } };
  const tee = async (T, G, nupp, x, z) => { if (!T.leia(nupp)) { await kond(T, G, x, z); await T.oota(3, () => T.leia(nupp)); } return T.vajuta(nupp); };
  return {
    '*': async (T, G) => {
      if (!G.P.f) { if (G.P.sc) return T.oota(1); await T.margile(.8); await T.oota(5, () => T.leia(/pubisse/i)); T.vajuta(/pubisse/i); return T.oota(8, () => G.P.f); }
      if (ny()) return mang(T, G);
      if (raagib() || G.P.drink) return T.oota(30, () => !raagib() && !G.P.drink);
      const s = G.lugu.nyyd?.id, x = G.S.lugu?.o; if (!x) return;
      const istu = async () => { if (!G.P.sc) await tee(T, G, 'rplvik:istu', ...MINA); await T.oota(12, () => ny() || raagib()); };
      if (s == 'laud' || s == 'voor1' || s == 'voor2') await istu();
      else if (s == 'spikker') { if (!x.leht) await tee(T, G, 'rplvik:hiili', -.4, -5.4); else await T.oota(5, () => ny()); }
      else if (s == 'ring') await tee(T, G, 'rplvik:ring', 2.4, -5.7);
      else if (s == 'kemps') { if (!x.greg) await tee(T, G, 'rplvik:kemps', -4.3, -6.1); else await istu(); }
      else if (s == 'laul') await tee(T, G, 'rplvik:mik', -2.9, -6.6);
      else if (s == 'sink') { if (!x.sink) await tee(T, G, 'rplvik:sink', -.4, -5.4); else if (!x.tiris) { if (!T.vajuta('rplvik:haara')) { const m = G.G.looMark(); if (m) await T.kond(m[0], m[2], 1, 3); await T.oota(1, () => T.leia('rplvik:haara')); T.vajuta('rplvik:haara'); } } }
      await T.oota(.5);
    }
  };
} };
