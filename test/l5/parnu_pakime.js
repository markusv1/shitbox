// Plays "Pakime ja lähme Pärnu": carries every thing to the boot and pushes it in where it fits, straps the boat, drives the streets with a few hard brakes, picks up what fell, unstraps and rolls the boat open.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd;
  const paki = async (T, G) => { for (let r = 0; r < 4 && nyyd()?.nimi == 'paki'; r++) { for (let n = 0; n < 5 && nyyd()?.nimi == 'paki'; n++) { if (nyyd().mahub) T.vajuta('lm:g3'); else T.vajuta('lm:g1'); } if (nyyd()?.nimi == 'paki') T.vajuta('lm:g2'); } if (nyyd()?.nimi == 'paki') T.vajuta('lm:g4'); };
  const rihm = async (T, G) => { for (let n = 0; n < 200 && nyyd()?.nimi == 'rihm'; n++) { const q = nyyd(), m = (q.lo + q.hi) / 2; if (q.v > q.lo + 3 && q.v < q.hi - 3) T.vajuta('lm:g2'); else if (q.v < m - 8) T.vajuta('lm:g0'); else if (q.v > q.hi) T.vajuta('lm:g1'); G.step(.1); } };
  const juurde = async T => { if (game.P.car) T.vajuta('valju'); await T.margile(); };
  let n = 0;
  return {
    paki: async (T, G) => { if (nyyd()) return paki(T, G); if (T.vajuta('pak:koju')) return T.oota(3); if (T.leia('pak:paki') || T.leia('pak:koer')) { T.vajuta(T.leia('pak:paki') ? 'pak:paki' : 'pak:koer'); return paki(T, G); } await juurde(T); const q = T.leia(/^pak:v_/); if (q) T.vajuta(q.id); },
    rihmad: async (T, G) => { if (nyyd()) return rihm(T, G); if (T.vajuta('pak:koju')) return T.oota(3); await juurde(T); if (T.vajuta('pak:paat')) return T.oota(1); if (T.vajuta(/^pak:r\d/)) await rihm(T, G); },
    soit: async (T, G) => {
      const P = G.P, W = G.W; if (Object.keys(G.S.lugu.o.maas).length) { await juurde(T); T.vajuta('pak:korja'); return T.oota(1.5); }
      if (!P.car) { if (T.vajuta('pak:opel')) return T.oota(1); if (T.kaugus(G.G.car.p.x, G.G.car.p.z) > 3) await T.margile(); T.vajuta('auto'); return T.oota(1); }
      for (let i = 0; i < 40 && G.S.lugu?.i === 2 && !Object.keys(G.S.lugu.o.maas).length; i++) { const m = G.G.looMark(), c = G.G.car; if (!m) break; let d = Math.atan2(m[0] - c.p.x, m[2] - c.p.z) - c.face; d = Math.atan2(Math.sin(d), Math.cos(d)); G.key.KeyA = d > .08; G.key.KeyD = d < -.08; G.key.KeyW = Math.abs(c.s) < 11; n++; G.key.Space = n % 90 > 85; G.step(.2); if (i % 4 == 0) await T.oota(.05); if (n % 300 == 299) T.vajuta('pak:lopuni'); }
      G.key.KeyA = G.key.KeyD = G.key.KeyW = G.key.Space = false; if (Object.keys(G.S.lugu?.o.maas || {}).length) await T.oota(3, () => Math.abs(G.G.car.s) < 1);
    },
    maantee: async (T, G) => { T.vajuta('pak:parnu'); await T.oota(8, () => G.S.lugu?.i !== 3); },
    rull: async (T, G) => { if (T.vajuta('pak:tagasi2')) return T.oota(3); if (G.S.lugu.o.valmis || G.S.lugu.o.lopp) return T.oota(3); await juurde(T); if (T.vajuta(/^pak:l\d/) || T.vajuta('pak:lukka') || T.vajuta('pak:pits')) return T.oota(1.5); await T.oota(2); }
  };
} };
