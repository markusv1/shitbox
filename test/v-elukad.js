// Level 3, the small missions of elukad.js: the dog in the sauna, the snowman's hat and the stick, saved and continued in the middle
module.exports = async (p, w) => {
  const t = async (n, f) => { let r; try { r = await p.evaluate(f); } catch (e) { r = e.message.slice(0, 200); } if (r !== true) throw Error(`${w}: ${n} ei tööta (${r})`); };
  await p.evaluate(w => {
    const g = game, G = g.G, P = g.P, T = window.TT = {}; g.S.mode = 'menu'; g.setWho(w); g.start(); g.step(1); T.at = (x, z) => { P.p.set(x, G.floorY(x, z) + .02, z); P.v.set(0, 0, 0); g.step(.2); }; T.until = (f, n) => { while (!f() && n-- > 0) g.step(.25); return !!f(); }; T.can = id => g.opts().some(o => o.id == id); T.o = id => g.OSAD.find(o => o.id == id); T.d = T.o('koer').d;
    T.sc = id => { g.save(); const a = JSON.stringify([g.S[id].ok, g.S[id].k]); g.S.mode = 'menu'; g.cont(); g.step(.3); const b = JSON.stringify([g.S[id].ok, g.S[id].k]); return a == b || a + b; }; T.juurde = () => { P.p.copy(T.d.p); P.p.x += 1; g.step(.1); };
    for (const id of ['greg', 'koer', 'naaber']) T.o(id).skip(); g.step(1); T.at(-3, 11); g.step(4);
  }, w);
  await t('viiner', () => { if (!TT.until(() => { TT.juurde(); return TT.can('viiner'); }, 20)) return 'nuppu pole'; game.op('viiner'); game.step(1); return game.S.koersauna.k == 1 && TT.sc('koersauna'); });
  await t('viiner maha', () => { game.op('maha'); game.step(.3); if (game.S.koersauna.k || TT.d.own) return 'jäi kinni'; TT.juurde(); game.op('viiner'); game.step(.3); return game.S.koersauna.k == 1; });
  await t('koer tuleb sauna', () => { TT.at(4.7, 8); game.step(8); TT.at(4.7, 3); game.step(6); TT.at(4.6, -1.4); return TT.until(() => game.S.koersauna.k == 2, 100); }); await t('laval, salvestus', () => TT.sc('koersauna'));
  await t('müts ja jutt', () => { TT.at(4.6, -1.6); if (!TT.until(() => TT.can('koeramyts'), 30)) return 'mütsi pole'; game.op('koeramyts'); game.step(13); game.op('koerajutt'); return TT.until(() => game.S.koersauna.k == 3, 60) && TT.sc('koersauna'); });
  await t('raputab', () => { TT.at(4.7, 7); return TT.until(() => game.S.koersauna.ok, 130) && !TT.d.own && !game.crew.some(g => g.job?.by == 'koersauna'); });
  await t('kepp', () => { for (let i = 0; i < 4; i++) { TT.at(-4, 9.5); if (!TT.until(() => { TT.juurde(); return TT.can('kepp'); }, 30)) return 'nuppu pole ' + i; game.op('kepp'); game.step(4); if (i == 1) { const r = TT.sc('too'); if (r !== true) return r; TT.juurde(); game.op('kepp'); } if (!TT.until(() => !TT.d.own, 160)) return 'ei too ' + i; if (game.S.too.k != i + 1) return 'k ' + game.S.too.k; } return !!game.S.too.ok && game.S.too.a.length == 4 && TT.sc('too'); });
  await t('hiilimine', () => { TT.at(-26.6, 2.5); if (!TT.until(() => TT.can('hiili'), 90)) return 'nuppu pole'; game.op('hiili'); if (!TT.until(() => TT.can('tardu'), 20)) return 'ei vaata'; game.step(7); if (game.S.kaabuvaras.v) return 'vahele jäämine'; for (let i = 0; i < 2; i++) { if (!TT.until(() => TT.can('tardu'), 30)) return 'ei vaata ' + i; game.op('tardu'); game.save(); game.step(5); if (game.P.sc) return 'jäi seisma'; } TT.at(-28.2, 1.6); game.op('votamyts'); game.step(.5); return game.S.hand == 'myts' && TT.sc('kaabuvaras'); });
  await t('müts pähe', () => { const g = game; g.step(3); const q = g.crew.find(q => TT.o('naaber') && !q.own && q.at); g.P.p.copy(q.p); g.P.p.x += .6; g.step(.1); g.op('pahe'); g.step(1); return g.S.kaabuvaras.k == 3 && TT.sc('kaabuvaras'); });
  await t('naaber avastab', () => TT.until(() => game.S.kaabuvaras.ok, 80) && game.S.kaabuvaras.n == 1 && !game.S.kaabuvaras.k); await t('uuesti', () => { game.step(6); TT.at(-26.6, 2.5); return TT.until(() => TT.can('hiili'), 30) && TT.sc('kaabuvaras'); });
  // when it is time to go home, everything small ends
  await t('lõpp ei oota', () => { TT.at(-4, 9.5); game.step(2); TT.juurde(); game.op('kepp'); game.step(2); game.S.kala.k = 1; game.step(1); return !TT.d.own && !TT.can('kepp') && !TT.can('viiner'); });
};
