// Plays "Kell lööb valel ajal": wakes the sleeper, takes shoe and glass, catches the rope at the bottom, unties in order, picks the right lie, repeats the dog.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const mang = async (T, G) => {
    for (let n = 0; n < 1500 && nyyd(); n++) {
      const q = nyyd();
      if (q.nimi == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.nimi == 'noor') { if (q.luk <= 0 && q.h < .12) T.vajuta('lm:g0'); G.step(.03); }
      else if (q.nimi == 'vale') T.vajuta('lm:g' + q.oige);
      else if (q.nimi == 'duett') { if (q.kuula) G.step(.2); else { T.vajuta('lm:g' + q.jargmine); G.step(.1); } }
      else break;
      if (n % 5 == 0) await T.oota(.03);
    }
  };
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      if (G.G.looMark()) await T.margile();
      if (T.vajuta(/^kel:(rapu|king|tops|haara|kapuuts|raagi|ulu)$/) || T.vajuta('kel:pael') || T.vajuta('kel:rihm')) await mang(T, G);
      return T.oota(1);
    }
  };
} };
