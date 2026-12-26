// The player of "Magaja rongis" for test/l5.js: asks and phones, skips the drive, sneaks past the conductor, nudges in rhythm, jumps when the door is open, crosses at the crossing and puts the sleeper in the Opel.
module.exports = { who: 'kerb', mang: () => ({
  '*': async (T, G) => {
    const M = G.G.varu.lovimang, R = () => G.G.varu.rr, s = G.lugu.nyyd?.id, o = G.S.lugu?.o; if (!o || !M || !R()) return T.oota(.5);
    if (G.siire) return T.oota(1);
    if (M.raagib) return T.oota(1);
    if (M.nyyd?.nimi == 'rr') { for (let i = 0; i < 40 && M.nyyd; i++) { T.vajuta(i % 2 ? 'lm:g1' : 'lm:g0'); await T.oota(.9); } return; }
    if (s == 'kes') { if (o.f == 'kusitud') { T.vajuta('rr:helista'); return T.oota(1); } await T.margile(); T.vajuta('rr:kusi'); return T.oota(1); }
    if (s == 'soit') { T.vajuta('rr:kiir'); return T.oota(4); }
    if (s == 'koju') {
      if (o.f) return T.oota(1); if (!R().vaba()) return T.oota(2);
      if (T.vajuta('rr:topi')) return T.oota(1);
      const [x, z] = R().koht(30, -7), [a, b] = R().koht(30, 4), c = G.autod[0].p;
      const ule = (G.P.p.x - 4681) * -.532 + (G.P.p.z - 40330) * .847;
      if (ule > -4) { if (T.kaugus(a, b) > 6 && T.kaugus(x, z) > 9) await T.mine(a, b); if (!await T.kond(x, z, 1.5, 20)) await T.oota(1); return; }
      await T.mine(c.x + 3, c.z); return T.oota(1);
    }
    if (!G.P.sc) { await T.margile(); if (!T.vajuta('rr:sisse')) await T.oota(1); return T.oota(1); }
    if (s == 'arata') { T.vajuta('rr:raputa'); return T.oota(1); }
    if (s == 'vagun') {
      for (let i = 0; i < 300 && G.lugu.nyyd?.id == 'vagun' && !M.raagib && G.P.sc; i++) {
        const q = R().saatja(); if (!q) break;
        // she looks this way or is about to turn round near him
        const oht = q.d > -1.5 && q.d < 7.5 || q.paus > 0 && Math.abs(q.px - q.x) < 7;
        if (!!R().peidus() != oht) { G.key.KeyW = false; T.vajuta('rr:poe'); }
        G.key.KeyW = !oht; G.step(.1); if (i % 5 == 0) await T.oota(0);
      }
      G.key.KeyW = false; return;
    }
    if (s == 'maha') { if (o.f) return T.oota(1); if (R().lahti() && T.leia('rr:hyppa')) { T.vajuta('rr:hyppa'); return T.oota(1); } if (!T.leia('rr:hyppa')) return T.hoia('KeyW', 1); return T.oota(.3); }
  }
}) };
