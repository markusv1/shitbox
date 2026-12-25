// "Pommihüpe": three bombs before the three pensioners, the best sum is kept in S.revalP. The jump itself is in spaapaev_mangud.js
Lugu(G => {
  let A = null; G.W.lae('lood/spaapaev_mangud.js').then(() => { A = Samm.rvabi(G); }); const o = () => G.S.lugu.o, kohal = () => A?.R('vesi') && A.kohal(3, 26.1, 2.4) && !A.R().basseinis(G.P.p);
  const LOPP = [[24, ['žürii tõusis püsti. kaks põlve naksus', 'Helmut kirjutab sellest vallalehte']], [17, ['pronks. meid on ainult üks, aga ikkagi pronks', 'Õie jagas lohutuseks võileiba']], [0, ['žürii läks koju. žürii elab siin', 'bassein palus vaheaega']]];
  return { id: 'pommihype', nimi: 'Pommihüpe', sammud: [{
    id: 'hyppa', todo: () => A?.R('vesi') ? `hüppa pomm, ${o().k || 0}/3, kokku ${o().s || 0}` : 'mine Reval-Sporti basseini äärde', mark: () => { const R = A?.R('vesi'); if (!R) return [584, G.P.p.y + 2.5, -1435.9, 'REVAL-SPORT']; const q = G.koht(R.K, 3, 26.1, 0); return [q.x, q.y + 2, q.z, 'HÜPE']; }, start() { o().k = 0; o().s = 0; }, cont() { }, quiet: () => !!A?.m,
    tick(dt, t) { if (!A) return; G.varu.revalVait = !!A.m; A.tick(dt, t); }, opts(l) { if (!A || A.opts(l) || A.raagib() || o().k > 2) return; if (kohal()) l.unshift(A.op('voistle', `Hüpe ${o().k + 1}/3`, () => A.pomm({ nimi: `HÜPE ${o().k + 1}`, cb: (s, z) => { const R = A.R('vesi'), q = G.koht(R.K, 3, z, Math.PI, -1.3); if (G.P.sc) G.P.sc.out = [q.x, q.y, q.z, q.face]; A.lahti(); o().k++; o().s += s; G.add(s * 4, `${s} punkti, vett jäi veel`); if (o().k > 2) { const u = Math.round(o().s / 3), vana = G.S.revalP || 0; if (o().s > vana) { G.S.revalP = o().s; if (vana) G.toast('UUS REKORD', 'huge'); } A.jutt([['leida', `kokku ${o().s} üheksakümnest${o().s > vana && vana ? '. rekord' : ''}`], [A.pick(['oie', 'helmut']), A.pick(LOPP.find(q => u >= q[0])[1])]]); } G.save(); } }))); },
    ok: () => !!A && o().k > 2 && !A.raagib() && !A.m, skip() { A?.puhas(); }, jata() { A?.puhas(); }
  }], lopp() { A?.puhas(); G.varu.revalVait = false; } };
});
