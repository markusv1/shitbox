// Plays "Heinapalli ralli": talks, pulls a straw, pushes the bales with W A D through the gates and over the bridge, wraps and unwraps the friend, throws the steam.
module.exports = { who: 'kerb', mang: () => {
  const nyyd = () => game.G.varu.lovimang?.nyyd, H = () => game.G.varu.heinarull;
  const mang = async (T, G) => {
    for (let n = 0; n < 1500 && nyyd(); n++) {
      const q = nyyd();
      if (q.nimi == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0'); G.step(.03); }
      else break;
      if (n % 5 == 0) await T.oota(.03);
    }
  };
  // steer at a point of the course, slower when asked
  const juhi = async (G, T, tee, kiirus) => {
    for (let n = 0; n < 1400 && H()?.oma; n++) {
      const b = H().oma, p = tee.find(([u]) => u > b.u + 3) || tee[tee.length - 1], d = Math.atan2(p[1] - b.v, p[0] - b.u), e = Math.atan2(Math.sin(d - b.h), Math.cos(d - b.h));
      G.key.KeyD = e > .08; G.key.KeyA = e < -.08; G.key.KeyW = b.s < kiirus && Math.abs(e) < 1.6; G.key.KeyS = Math.abs(e) > 1.6 && b.s > 1; G.step(.1); if (n % 5 == 0) await T.oota(.01);
    }
    for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) G.key[k] = false;
  };
  const RADA = [[14, 1.5], [28, 3], [44, -2], [58, -5], [74, -8], [92, -8], [108, -4.5], [118, -1], [128, 2], [140, 1], [152, 0]];
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      if (H()?.oma) { const s = G.lugu.nyyd?.id; return juhi(G, T, s == 'veere' ? [[1, 0]] : RADA, s == 'soit2' ? 3.9 : s == 'veere' ? 2.5 : 5.5); }
      if (G.G.looMark()) await T.margile(2);
      if (T.vajuta(/^hr:(kihl|kors|haara|start|keri|lahtiKeri|leil)$/)) await mang(T, G);
      return T.oota(1);
    }
  };
} };
