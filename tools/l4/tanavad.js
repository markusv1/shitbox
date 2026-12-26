// The streets of the whole city as lanes for cars, with the way each one runs: the arrow (l4/osad/juht.js) measures from the goal along them, exact also where nothing is loaded. Lets the game's own l4/osad/liiklus.js read every tile and writes l4/andmed/tanavad.json:
// { n: [dx, dz, ...] corners in tenths of a metre, each from the one before, e: [da, b - a, metres, way, ...] streets, way 0 both, 1 from a to b, -1 from b to a }. y: [corner, tenths of a metre high, ...] only where two corners lie one above the other. Dearer streets (yards, lanes for walking) have more metres. Run it again when the tiles change: $L/lukk.sh node tools/l4/tanavad.js
const fs = require('fs'), path = require('path'), { ROOT, ava, lugemine } = require('./pilt.js'), root = path.resolve(lugemine(process.argv.slice(2)).root || ROOT);
(async () => {
  const A = await ava({ root, start: false }), v = await A.p.evaluate(async () => {
    const G = game.G, W = G.W, L = G.varu.liiklus, l = await (await fetch('l4/andmed/linn.json')).json(), Q = [];
    for (let k = 0; k < l.tiles.length; k += 40) for (const [i, j, d] of await Promise.all(l.tiles.slice(k, k + 40).map(async ([i, j]) => [i, j, await (await fetch(`l4/andmed/t/${i}_${j}.json`)).json()]))) { const t = W.loe(i, j, { ...d, b: [] }); W.OSAD.sillad.tile(t); W.lahedal.clear(); t.b = []; t.o = []; Q.push(L.loeTeed(t)); }
    for (let k = 0; k < 2; k++) for (const q of Q) for (const _ of L.suuna(q));
    const N = new Map(), n = [], e = []; for (const q of Q) for (const s of q.e) if (s.jalg != 2) { const [a, b] = [s.A, s.B].map(m => N.get(m) ?? (N.set(m, n.length), n.push([Math.round(m.x * 10), Math.round(m.z * 10), Math.round(m.y * 10)]), n.length - 1)); if (a != b) e.push([a, b, Math.round(s.L * (s.c > 1 ? 1.7 : 1) * (s.jalg ? 8 : 1)), s.yks]); }
    const S = new Map(), y = []; n.forEach(([x, z, h], i) => { const k = x + ',' + z, a = S.get(k); a ? a.push(i) : S.set(k, [i]); }); for (const a of S.values()) if (a.length > 1) for (const i of a) y.push(i, n[i][2]);
    return { n, e, y };
  });
  await A.sulge(); const o = { n: v.n.flatMap(([x, z], i) => i ? [x - v.n[i - 1][0], z - v.n[i - 1][1]] : [x, z]), e: v.e.flatMap(([a, b, m, y], i) => [i ? a - v.e[i - 1][0] : a, b - a, m, y]), y: v.y }, t = JSON.stringify(o) + '\n'; fs.writeFileSync(path.join(root, 'l4/andmed/tanavad.json'), t); console.log(`${v.n.length} corners, ${v.e.length} streets, ${t.length} bytes, ${require('zlib').gzipSync(t).length} packed`);
})().catch(e => { console.error(e.message); process.exit(1); });
