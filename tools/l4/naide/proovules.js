// Example of a mission, not in the game. Real ones: this part in l4/ules/<id>.js, the story below in l4/lood/<id>.js
Ules({ id: 'proovules', nimi: 'Kolm sammu', koht: [-330, 0, -1560], r: 4, nupp: 'Tee kolm sammu', todo: 'kõnni ja ära kuku', tasu: 12, korda: true });
Lugu(G => {
  const o = () => G.S.lugu.o, P = G.P; let kast = null;
  const kaugel = () => Math.hypot(P.p.x - o().x, P.p.z - o().z);
  return {
    id: 'proovules', nimi: 'Kolm sammu',
    sammud: [
      { id: 'algus', todo: () => `mine kaugemale, ${Math.max(0, 15 - kaugel()).toFixed(0)} m veel`, start() { o().x = P.p.x; o().z = P.p.z; G.say(P, 'üks', 2); }, ok: () => kaugel() > 15 },
      { id: 'nupp', todo: () => 'vajuta nuppu', mark: () => [o().x, P.p.y + 2, o().z, 'ALGUS'], start() { kast = G.mesh(new G.T.BoxGeometry(.4, .4, .4), G.mat(0xc94b3a), P.p.x + 1, P.p.y + .2, P.p.z); }, cont() { this.start(); }, opts(l) { l.unshift(G.op('proov_nupp', 'Vajuta', () => { o().v = 1; })); }, ok: () => !!o().v },
      { id: 'lopp', todo: () => 'oota', start() { o().t = 1.5; G.say(P, 'kolm', 2); }, tick(dt) { o().t -= dt; }, ok: () => o().t <= 0 }
    ],
    lopp() { kast?.removeFromParent(); kast = null; }
  };
});
