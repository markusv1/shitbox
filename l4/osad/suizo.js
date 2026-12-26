// Who plays Kerb does not swear: his button is "tee suizo". He takes the big cigarette out of his mouth, draws, blows, and the stress goes down. The core calls G.varu.suizo.tee() in place of swear() and .poos(m, t) after his pose.
Osa(G => {
  const { P, V, pick, clamp, ease } = G, $ = id => document.getElementById(id), KESTAB = 4.2; let s = null, kes = '', n0 = {};
  const JUTT = ['ahhh', 'kerb kerb', 'nüüd on parem', 'viimane. selle tunni viimane', 'kopsud ütlevad aitäh', 'arst ütles et ära, arst suri', 'suizo on tehtud', 'tahan veel suitsu'];
  const kerb = () => G.who == 'kerb', suu = () => { const h = G.ALL.kerb.m.head; return h.localToWorld(V(.05, .11, .5)); };
  function tee() { if (s || !kerb() || G.S.mode != 'play' || P.drink) return false; s = { t: 0, a: G.S.stress, n: 0 }; G.fx('sizzle'); return true; }
  function poos(m, t) { if (!s || !kerb() || P.sc && !P.sc.iste) return; const u = s.t, k = ease(clamp(u / .4, 0, 1)) * (1 - ease(clamp((u - 1.9) / .5, 0, 1))); m.armR.rotation.set(-1.5 * k - .1, 0, .42 * k); m.armR.userData.k.rotation.x = -1.75 * k; m.head.rotation.x = (u > 2 && u < 3.6 ? -.35 * Math.sin((u - 2) / 1.6 * Math.PI) : 0) - .06 * k; }
  G.varu.suizo = { tee, poos, get teeb() { return !!s; } };
  return {
    id: 'suizo', seesKa: 1, ilmaKa: 1, start() { s = null; }, cont() { s = null; },
    opts(o) { if (kerb() && !G.touch && !s && !P.drink && !P.sc && !G.lugu1 && G.S.stress > 8) o.push({ ...G.op('suizo', 'tee suizo', tee), jrk: 8 }); },
    tick(dt) {
      if (kes != G.who) { kes = G.who; for (const id of ['bKurat', 'bSwear']) { const b = $(id); if (!b) continue; n0[id] ??= b.textContent; b.textContent = kerb() ? 'tee suizo' : n0[id]; } const v = $('suizoB'); if (v) v.hidden = !kerb(); }
      if (!s) return; if (!kerb()) { s = null; return; } const v = s.t, u = s.t += dt, sg = G.ALL.kerb.m.sigar;
      if (sg) { const k = u > .4 && u < 1.9 ? 1 : 0; sg.children[3]?.scale.setScalar(1 + k * .8); } if (u > .4 && u < 1.9 && Math.random() < dt * 10) G.puff(suu(), 1, 0xd9d9d4, { sp: .1, up: .5, g: -.3, s: .04, grow: 2, life: 1.2 });
      if (u > 2.1 && u < 3.5 && (s.n -= dt) < 0) { s.n = .05; const f = P.car ? G.car.face : P.face; G.puff(suu(), 2, 0xe4e2dc, { sp: .22, up: .35, g: -.35, s: .085, grow: 3, life: 2, v: V(Math.sin(f) * 1.7, .15, Math.cos(f) * 1.7) }); }
      if (v < 2.1 && u >= 2.1) { G.fx('susin'); G.say(P, pick(JUTT), 2); } if (u > 1) G.S.stress = clamp(G.S.stress - dt * 6.5, 0, 100); if (u >= KESTAB) { sg?.children[3]?.scale.setScalar(1); s = null; }
    }
  };
});
