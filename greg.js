// Level 3: Greg is still in the boot when we arrive. Nobody gets his name right.
const Greg = G => {
  const { W, V, op, say, pick, ALL, P, loc } = G, geg = ALL.geg, st = () => G.S.greg; let t0 = 2;
  const boot = (dt, t) => { G.ride(geg, 0, .43, -1.6, .74, Math.PI); geg.p.copy(loc(0, -1.6)); geg.m.head.rotation.z = Math.sin(t * 2.3) * .12; geg.m.armL.rotation.x = geg.m.armR.rotation.x = -1.9 + Math.sin(t * 9) * .15; };
  return {
    id: 'greg', fresh: () => ({ ok: 0 }), todo: () => 'lase Gergor pagasnikust välja', mark() { const q = loc(0, -2); return [q.x, 1.9, q.z, 'GEG']; },
    cont() { t0 = 2; geg.own = st().ok ? null : boot; geg.uus = st().ok; if (!st().ok) geg.job = null; },
    opts(o) { const q = loc(0, -2.9); if (!st().ok && G.near(q, 1.9)) o.push(op('greg', 'Lase Grego välja', () => this.skip())); },
    skip() { geg.own = null; const q = loc(1.3, -2.9); G.put(geg, q.x, q.z, Math.atan2(P.p.x - q.x, P.p.z - q.z)); G.fx('clank'); G.puff(loc(0, -2.4, .6), 14, 0xf4f8fb, { sp: 1.5, up: 2 }); say(geg, 'mu nimi on GREG', 2.6); G.go(geg, q.x, q.z, { by: 'greg', face: geg.face }); G.hiljem(2.4, () => say(P, 'jaja ' + G.gegN(), 2.2)); G.hiljem(4.4, () => { const g = pick(G.vabad().filter(g => g !== geg)); if (g) say(g, 'tere ' + G.gegN(), 2.2); }); G.hiljem(6.4, () => { say(geg, 'ma lähen sooja', 2.2); G.vaba(geg, 'greg'); }); G.valmis('greg', 500, 'Geg on pagasnikust väljas'); },
    tick(dt) { if (G.S.mode != 'play' || st().ok || (t0 -= dt) > 0) return; t0 = 5.5; if (P.p.distanceTo(geg.p) < 24) say(geg, pick(['HALLO', 'kas me oleme kohal', 'ma olen ikka veel siin', 'siin on külm', 'mu jalg jäi rehvi alla', 'kle tehke lahti']), 2.4, 1.6); }
  };
};
