// Plays "Öine ujumine": keeps the balance on the fence with the A and D keys, walks only while the torch looks away, swims by the ball, fetches the clothes and squeezes into the Opel.
module.exports = { who: 'kerb', mang: () => {
  const V = () => game.G.varu.rapla_ujumine, nyyd = () => game.G.varu.lovimang?.nyyd;
  // the games
  const mang = async (T, G) => {
    const n = nyyd().nimi;
    for (let k = 0; k < 1600 && nyyd()?.nimi == n; k++) {
      const q = nyyd();
      if (n == 'tasakaal') { G.key.KeyA = q.L > .08; G.key.KeyD = q.L < -.08; }
      else if (n == 'pool') { if (q.oht == 1) T.vajuta('lm:g2'); else if (!q.oht && !q.vajutatud && Math.abs(q.faas - .85) < .08) T.vajuta('lm:g' + q.kyl); }
      else if (n == 'vahel') T.vajuta('lm:g' + (1 - q.v));
      else if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0');
      G.step(.04); if (k % 25 == 0) await T.oota(.05);
    }
    G.key.KeyA = G.key.KeyD = false;
  };
  // walks to a spot of the pool's frame; with still the watchman's torch is waited out
  const mine = async (T, G, x, z, r = .8, valvab) => { for (let n = 0; n < 900; n++) { if (T.kaugus(x, z) < r) break; const oota = valvab && V().valgus() < .3; G.cv.yaw = Math.atan2(x - G.P.p.x, z - G.P.p.z); G.cv.free = 1; G.key.KeyW = !oota; G.step(.1); if (n % 5 == 0) await T.oota(.05); } G.key.KeyW = false; await T.oota(.3); };
  const L = (u, v) => V().lin(u, v);
  return {
    '*': async (T, G) => {
      if (nyyd()) return mang(T, G);
      const s = G.lugu.nyyd?.id, x = G.S.lugu?.o; if (!x) return;
      if (s == 'aed') { if (x.sees || G.P.sc) return T.oota(1); await T.margile(); if (T.vajuta('uj:roni')) return mang(T, G); return T.oota(1); }
      if (s == 'valvur') { if (T.vajuta('uj:tagasi')) return; const sisse = Math.hypot(...[0, 1].map(i => G.P.p.getComponent(i * 2) - L(0, 0)[i])) < 11; if (!sisse) { await T.margile(); return T.oota(1); } const [a, b] = L(-7.3, -4.5), [c, d] = L(-7.3, 0); if (T.kaugus(c, d) > 4.6) await mine(T, G, a, b, .8, true); await mine(T, G, c, d, .7, true); return T.oota(.5); }
      if (s == 'ujuma') { if (T.vajuta('uj:tagasi')) return; if (T.vajuta('uj:uju') || (G.G.looMark() && (await T.margile(), T.vajuta('uj:vette')))) return nyyd() && mang(T, G); return T.oota(1); }
      if (s == 'riided') { await T.oota(.5); if (!x.varav) { await T.margile(); if (T.vajuta('uj:varav')) return; return T.oota(.5); } await T.margile(); if (T.vajuta('uj:kingad') || T.vajuta('uj:sark') || T.vajuta('uj:part')) return mang(T, G); return T.oota(1); }
      if (s == 'koju') { await T.oota(.5); await T.margile(G.G.looMark()?.[3] == 'OPEL' ? 3 : 1.2); if (T.vajuta('uj:rongas')) return; if (T.vajuta('uj:autosse')) return mang(T, G); return T.oota(1); }
    }
  };
} };
