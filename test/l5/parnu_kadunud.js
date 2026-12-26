// The player of "Kadunud sõber" for test/l5.js: answers and asks, watches the screen, goes to the spot of the picture, phones through the crowd, finds the bed, shakes on the beat and walks him out.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const mine = async (T, G, m) => { await T.mine(m[0], m[2]); };
  // metres of the festival into the city, as in the story
  const xz = (x, z) => [-13064 + x * Math.cos(-.405) + z * Math.sin(-.405), 117479 - x * Math.sin(-.405) + z * Math.cos(-.405)];
  const KOHAD = { uks2: [28.4, -19.15], uks5: [28.4, -12.55], sai: [17.2, -26], baar_a: [-15.2, -25.4], baar_b: [28.2, 8.4], torn: [12.4, 22.4] };
  const siia = async (T, G, q) => { const [x, z] = xz(...q); if (T.kaugus(x, z) > 1.5) await T.mine(x, z); };
  return {
    '*': async (T, G) => {
      const M = G.G.varu.lovimang; if (M?.raagib) return T.oota(1);
      const q = nyyd(); if (q) { for (let n = 0; n < 900 && nyyd() === q; n++) { if (q.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .05) T.vajuta('lm:g0'); G.step(.03); } else T.vajuta('lm:g' + (1 - q.v)); if (n % 8 == 0) await T.oota(0); } return; }
      if (G.P.sc) return T.oota(1);
      const s = G.lugu.nyyd?.id, o = G.S.lugu?.o; if (!o) return;
      if (s == 'kone') { T.vajuta('kad:vasta') || T.vajuta(/kad:kys_/); return T.oota(1); }
      if ((s == 'ekraan1' && !o.f) || (s == 'ekraan2' && !o.nag2)) { await T.margile(); T.vajuta('kad:ekraan'); return T.oota(2); }
      if (s == 'ekraan1') { if (o.f != 'nahtud') return T.oota(1); await siia(T, G, KOHAD[o.a]); T.vajuta('kad:otsi'); return T.oota(1); }
      if (s == 'kuum') { if (o.f) return T.oota(1); if (o.aku <= 0) { await T.margile(); T.vajuta('kad:lae'); return T.oota(.5); } if (T.vajuta('kad:otsi')) return T.oota(1); if (T.vajuta('kad:trygi')) return; T.vajuta('kad:helista'); await siia(T, G, [[-15, -5], [-13, 6], [-8, -2]][o.b]); return T.oota(1); }
      if (s == 'ekraan2' || s == 'arata') { await siia(T, G, [-28.3, -25.9]); T.vajuta('kad:magaja') || T.vajuta('kad:raputa'); return T.oota(1); }
      if (s == 'koju') { await T.margile(); T.vajuta('kad:vii'); return T.oota(1); }
    }
  };
} };
