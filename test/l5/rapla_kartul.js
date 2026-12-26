// Plays "Itaalia trühvlid": buys the sack, dresses the potato, sells to three buyers keeping a straight face, hides the goods from the warden and whistles, fans the frying smell, runs round the market into the barrel.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const mang = async (T, G) => {
    for (let n = 0; n < 1500 && nyyd(); n++) {
      const q = nyyd();
      if (q.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .05) T.vajuta('lm:g0'); G.step(.03); }
      else if (q.nimi == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.nimi == 'trhv') { if (q.faas == 0) { if (!q.tehtud[q.ees]) T.vajuta('lm:g0'); G.step(.1); } else if (q.faas == 1) { T.vajuta(q.mull < 55 ? 'lm:g0' : q.mull > 82 ? 'lm:g1' : 'lm:g2'); G.step(.1); } else { if (Math.abs(q.kalle) < .1) T.vajuta('lm:g0'); G.step(.04); } }
      else break;
      if (n % 5 == 0) await T.oota(.03);
    }
  };
  const vajuta = async (T, l) => { for (const id of l) if (T.vajuta('rk:' + id)) { await T.oota(.4); return true; } return false; };
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      const x = G.S.lugu?.o, s = G.lugu.nyyd?.id; if (!x) return;
      if (await vajuta(T, ['nagu', 'lugu0', 'lugu1', 'lugu2', 'vile', 'lehvita', 'myy', 'roni'])) { const v = document.querySelector('#inv button'); if (nyyd()) await mang(T, G); return; }
      if (s == 'korrapidaja' && x.peit && x.peit != 'kaes' && !x.lainud && T.kaugus(3525, 47137) < 30) return T.oota(2);
      if (s == 'jooks' && x.sees) return T.oota(2);
      if (s != 'myyk' && s != 'kokk' || T.kaugus(...G.G.looMark().filter((_, i) => i == 0 || i == 2)) > 3) await T.margile(1.2);
      if (await vajuta(T, ['osta', 'kast', 'samet', 'korja', 'peida_tynn', 'peida_pink', 'vota', 'tagasi', 'tynni'])) return;
      if (T.vajuta('rk:tee')) { await T.oota(.3); if (!nyyd()) document.querySelector('#inv button')?.click(); await T.oota(.3); return mang(T, G); }
      return T.oota(1);
    }
  };
} };
