// The whole country for the map screen of level 4 (Tallinn), light enough for a phone -> l4/andmed/eesti.json: node tools/l4/eesti.js [the country's kaart.json, from retardi-o/shitbox-2 v3/]
// Without the argument only the missions and the places are taken again from l5 (after a new mission or place there), the shapes stay.
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '../..'), fail = path.join(root, 'l4/andmed/eesti.json'), H = Math.hypot, tln = (x, z) => x > -11264 && x < 11008 && z > -18688 && z < 8960;
const lihtsaks = (p, e) => { // Douglas-Peucker on [x, z, x, z ...]
  const n = p.length / 2, on = new Uint8Array(n), pinu = [[0, n - 1]]; on[0] = on[n - 1] = 1;
  while (pinu.length) { const [a, b] = pinu.pop(); let m = 0, k = 0; const ax = p[a * 2], az = p[a * 2 + 1], dx = p[b * 2] - ax, dz = p[b * 2 + 1] - az, l = dx * dx + dz * dz; for (let i = a + 1; i < b; i++) { const x = p[i * 2] - ax, z = p[i * 2 + 1] - az, u = l ? Math.max(0, Math.min(1, (x * dx + z * dz) / l)) : 0, d = H(x - dx * u, z - dz * u); if (d > m) { m = d; k = i; } } if (m > e) { on[k] = 1; pinu.push([a, k], [k, b]); } }
  const o = []; for (let i = 0; i < n; i++) if (on[i]) o.push(Math.round(p[i * 2] / 10) * 10, Math.round(p[i * 2 + 1] / 10) * 10); return o;
}, pind = p => { let a = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) a += p[j] * p[i + 1] - p[i] * p[j + 1]; return Math.abs(a / 2); }, alad = (l, e, v) => l.map(r => r.filter((q, i) => pind(q) > (i ? v * 2 : v)).map(q => lihtsaks(q, e)).filter(q => q.length > 6)).filter(r => r.length);
function ahelad(l) { // the pieces of one road put end to end
  const ots = new Map(), k = (x, z) => x + ',' + z, vaba = new Set(l); for (const p of l) for (const q of [k(p[0], p[1]), k(p.at(-2), p.at(-1))]) (ots.get(q) || ots.set(q, []).get(q)).push(p); const o = [];
  for (const p of l) { if (!vaba.delete(p)) continue; let c = p.slice(); for (let s = 0; s < 2; s++) { for (;;) { const q = (ots.get(k(c.at(-2), c.at(-1))) || []), j = q.find(r => vaba.has(r)); if (!j || q.length > 2 && c.length > 400) break; vaba.delete(j); let r = j; if (r[0] != c.at(-2) || r[1] != c.at(-1)) { r = []; for (let i = j.length - 2; i >= 0; i -= 2) r.push(j[i], j[i + 1]); } c = c.concat(r.slice(2)); } const t = []; for (let i = c.length - 2; i >= 0; i -= 2) t.push(c[i], c[i + 1]); c = t; } o.push(c); } return o;
}
let d; if (process.argv[2]) {
  const a = JSON.parse(fs.readFileSync(process.argv[2])), teed = []; for (const [c, e] of [[0, 45], [6, 60]]) for (const p of ahelad(a.teed.filter(t => t[0] == c).map(t => t[2]))) { const q = lihtsaks(p, e); let m = 0; for (let i = 2; i < q.length; i += 2) m += H(q[i] - q[i - 2], q[i + 1] - q[i - 1]); if (m > 250) teed.push([c, q]); }
  d = { piir: a.piir, meri: alad(a.meri, 60, 4e4), vesi: alad(a.vesi, 40, 1.5e5), mets: alad(a.mets, 220, 4e6), teed, asumid: a.asumid.filter(q => q[3] >= 40).map(([n, x, z, m]) => [n, Math.round(x), Math.round(z), m]) };
} else d = JSON.parse(fs.readFileSync(fail));
const ules = []; for (const f of fs.readdirSync(path.join(root, 'l5/ules')).sort()) vm.runInNewContext(fs.readFileSync(path.join(root, 'l5/ules', f), 'utf8'), { Ules: o => ules.push({ id: o.id, nimi: o.nimi, x: Math.round(o.koht[0]), z: Math.round(o.koht[2]), todo: o.todo || '', ...o.linn ? { linn: o.linn } : {}, ...o.hoia ? { hoia: o.hoia } : {} }), World: { lae() { } } });
d.ules = ules; d.kohad = JSON.parse(fs.readFileSync(path.join(root, 'l5/nimekiri.json'))).kohad.filter(k => k.nimi && !tln(k.x, k.z)).map(k => [k.id, k.nimi, Math.round(k.x), Math.round(k.z)]);
fs.writeFileSync(fail, JSON.stringify(d)); console.log(Object.entries(d).map(([k, v]) => `${k} ${v.length} (${JSON.stringify(v).length >> 10} kB)`).join(', '));
