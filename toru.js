// Level 3: the vodka is hidden in the rainwater pipe at the edge of the roof and shaken out of it later.
// S.toru.k: 0 take the bottle and hide it, 2 it is in the pipe, 3 get it back (n: how many times shaken)
const Toru = G => {
  const { W, V, op, say, pick, P, near } = G, pipe = W.pipe, st = () => G.S.toru, pudel = Drinks.make('laua', 1.3), sokk = Models.sock(), autos = V(), VAJA = 3; pudel.visible = sokk.visible = false; G.scene.add(pudel, sokk); let fall = 0, shake = 0, noise = 0, juttT = 30;
  const rest = () => { autos.copy(G.loc(0, 0)); return G.S.hand == 'laua'; }, boys = () => G.crew.filter(g => !g.own && g.p.distanceTo(P.p) < 16);
  function hide() {
    P.sc = { ...pipe.up, face: Math.atan2(pipe.top.x - pipe.up.x, pipe.top.z - pipe.up.z), pose: G.up2, cam: [-2.3, .12, 4.4], out: [pipe.stand.x, .05, pipe.stand.z, 3] }; G.setHand(null); pudel.visible = true; fall = 1.5; G.fx('swing');
    if (G.who == 'vargas') say(P, 'ma pean selle kohe ära unustama', 3); else say(P, 'keegi ei leia', 2.2);
  }
  function shakeIt() {
    const s = st(); s.n++; shake = .6; G.fx('clank'); G.puff(pipe.top, 14, 0xf4f8fb, { sp: 1, up: 1, s: .06 });
    if (s.n == 1) { G.add(50, 'raputasid jääpurika alla'); G.puff(pipe.out, 6, 0xbfe0ff, { sp: 1, up: 1.5, s: .05 }); say(P, 'viin, tule välja', 2.2); }
    else if (s.n == 2) { sokk.visible = true; sokk.position.set(pipe.out.x + .35, 0, pipe.out.z + .1); sokk.rotation.set(0, 1, 1.4); G.add(50, 'torust tuli sokk'); const g = boys().find(g => g.id == 'geg'); say(g || P, g ? 'seal see ongi' : 'kelle sokk see on', 2.6); }
    else { G.fx('boing'); G.puff(pipe.out, 30, 0xf4f8fb, { sp: 2.6, up: 3 }); G.take('laua'); G.valmis('toru', 1500, 'viin tuli torust välja'); G.toast('VIIN ON KÄES JA KÜLM', 'huge'); say(P, 'ta elab', 2.4); boys().slice(0, 3).forEach((g, i) => G.hiljem(.6 + i * .6, () => say(g, ['VIIIIN', 'kes ta sinna pani', 'anna lonks'][i], 2.4))); }
    G.S.toruT = 0;
  }
  return {
    id: 'toru', fresh: () => ({ ok: 0, k: 0, n: 0 }),
    todo: () => st().k == 2 ? 'viin on torus, tee vahepeal muud' : st().k == 3 ? 'raputa viin torust välja' : G.S.hand == 'laua' ? 'peida viin vihmaveetorusse' : 'võta autost viin ja peida ära',
    mark: () => st().k == 2 ? null : st().k == 3 ? [pipe.out.x, 1.6, pipe.out.z, 'VIIN TORUS'] : G.S.hand == 'laua' ? [pipe.top.x, 3.3, pipe.top.z, 'TORU'] : [W.car.x - .6, 2.1, W.car.z, 'VIIN'],
    cont() { fall = shake = 0; pudel.visible = sokk.visible = false; pipe.g.position.set(0, 0, 0); juttT = 30; if (st().k == 1) st().k = 0; },
    opts(o) {
      const s = st(); if (s.ok) return; if (s.k == 0 && !rest() && near(autos, 3.3)) o.push(op('viin', 'Võta autost viin', () => { G.take('laua'); say(P, 'see tuleb ära peita', 2.4); G.toast('Peida viin vihmaveetorusse', 'huge'); }));
      if (s.k == 0 && G.S.hand == 'laua' && near(pipe.stand, 2.2)) o.unshift(op('peida', 'Peida viin torusse', hide)); if (s.k == 3 && near(pipe.out, 2.1)) o.unshift(op('raputa', s.n ? 'Raputa veel' : 'Raputa toru', shakeIt));
    },
    skip() { const s = st(); if (s.k == 3) { s.n = 2; shakeIt(); } else { G.setHand(null); s.k = 3; G.toast('Raputa viin torust välja', 'huge'); } },
    tick(dt, t) {
      const s = st(); if (shake > 0) { shake -= dt; pipe.g.position.set(Math.sin(t * 60) * .03, 0, Math.cos(t * 47) * .03); if (shake <= 0) pipe.g.position.set(0, 0, 0); } if (G.S.mode != 'play') return;
      if (fall > 0) { fall -= dt; const q = G.clamp(1.5 - fall, 0, 1.5); if (q < .8) { pudel.position.set(pipe.top.x + .02, pipe.top.y + .06, pipe.top.z); pudel.rotation.set(0, 0, 0); } else { pudel.position.y = pipe.top.y + .06 - (q - .8) * 1.4; pudel.visible = q < 1.1; if ((noise -= dt) < 0) { noise = .16; G.fx('clank'); } } if (fall <= 0) { pudel.visible = false; s.k = 2; const q = P.sc.out; P.sc = null; P.p.set(q[0], q[1], q[2]); G.add(500, 'viin on torus'); G.toast('VIIN ON TORUS', 'huge'); const g = boys()[0]; if (g) { G.hiljem(1, () => say(g, 'mis sa seal teed', 2.4)); G.hiljem(3.2, () => say(P, 'vaatan lund', 2.2)); } } }
      if (s.k == 2 && G.tehtud() >= VAJA) { s.k = 3; G.toast('TOO VIIN TORUST TAGASI', 'huge'); G.fx('big'); } if (s.k == 2 && (juttT -= dt) < 0) { juttT = 45; const a = G.ALL.vargas; if (boys().includes(a)) { say(a, 'kus viin on', 2.2); G.hiljem(2, () => say(P, 'mis viin', 2)); } }
    }, stat: () => [['Viin', 'oli torus']]
  };
};
