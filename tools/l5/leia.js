// What the map of level 5 has near a place: node tools/l5/leia.js "x,z,radius" or an ETAK id with "x,z". Reads the data with the game's own reader (l5/allikas.js).
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
const KIND = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
const STIIL = 'puit tallinnamaja vanalinn juugend funk stalin hrustsovka paneel9 paneel16 tellis eramu_vana eramu_nouk eramu_uus rida uuskorter klaas kontor_nouk kool_nouk avalik_vana kirik ostukeskus pood_vaike toostus ladu paekivi garaaz kuur tankla parkla tehno ehitus rehi palk saun laut silo alevi mois moisa_abi kultuurimaja suvila_vana aiamaja peipsi tuletorn tuulik veetorn maakirik vare'.split(' ');
global.window = global; global.matchMedia = () => ({ matches: false });
global.fetch = async u => { try { const b = fs.readFileSync(path.join(root, u)); return { ok: true, status: 200, json: async () => JSON.parse(b), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length) }; } catch { return { ok: false, status: 404 }; } };
global.World = { toob: async u => JSON.parse(fs.readFileSync(path.join(root, u))) };
global.location = { search: process.env.ANDMED ? '?andmed=' + process.env.ANDMED : '' };
eval(fs.readFileSync(path.join(root, 'l5/allikas.js'), 'utf8'));
async function ruudud(x, z, r) { // tiles around a place, decoded to metres
  const T = window.TASE, L = await T.linn(), out = [];
  for (let i = Math.floor((x - r) / 256); i <= Math.floor((x + r) / 256); i++) for (let j = Math.floor((z - r) / 256); j <= Math.floor((z + r) / 256); j++) {
    let d; try { d = await T.ruut(i, j); } catch (e) { if (e.ei) continue; throw e; }
    const X = i * 256, Z = j * 256, pts = p => { const o = []; for (let k = 0; k + 1 < p.length; k += 2) o.push([Math.round(p[k] + X * 10) / 10, Math.round(p[k + 1] + Z * 10) / 10]); return o; };
    const dm = p => { const o = []; for (let k = 0; k + 1 < p.length; k += 2) o.push([p[k] / 10 + X, p[k + 1] / 10 + Z]); return o; };
    out.push({ i, j, h: d.h, b: d.b.map(([id, k, s, f, H, year, st, nr, name, door, p, as]) => ({ id, k: KIND[k], s: STIIL[s], f, h: H / 10, year, street: L.tanavad[st] || '', nr, name, asum: L.asumid[as]?.[0], pts: dm(p), door: door.length ? [door[0] / 10 + X, door[1] / 10 + Z, door[2]] : null })),
      r: d.r.map(([c, w, lvl, s, p, , kate, nr]) => ({ c, kate, nr, w: w / 10, street: L.tanavad[s] || '', pts: dm(p) })), a: d.a.map(([t, p]) => ({ t, pts: dm(p) })), o: d.o.map(([t, a, b, c, n]) => ({ t, x: a / 10 + X, z: b / 10 + Z, a: c, n })) });
  }
  return out;
}
module.exports = { ruudud, KIND, STIIL };
if (require.main === module) (async () => {
  const q = process.argv.slice(2), id = q.length > 1 ? +q[0] : 0, [x, z, r = id ? 3000 : 100] = q[q.length - 1]?.split(',').map(Number) || [];
  if (!(isFinite(x) && isFinite(z))) return console.log('node tools/l5/leia.js [etak id] "x,z[,radius]"');
  const T = await ruudud(x, z, r), B = T.flatMap(t => t.b).map(b => { const cx = b.pts.reduce((s, p) => s + p[0], 0) / b.pts.length, cz = b.pts.reduce((s, p) => s + p[1], 0) / b.pts.length; return { ...b, cx, cz, d: Math.hypot(cx - x, cz - z) }; }).filter(b => id ? b.id == id : b.d < r).sort((a, b) => a.d - b.d);
  for (const b of B.slice(0, 60)) console.log(`${b.id} ${b.k} ${b.s} floors ${b.f} height ${b.h} year ${b.year || '?'} ${[b.name, b.street, b.nr].filter(Boolean).join(' ')} centre ${b.cx.toFixed(1)},${b.cz.toFixed(1)} door ${b.door ? b.door.map(v => +v.toFixed(1)).join(',') : '-'}\n    outline ${b.pts.map(p => p.map(v => +v.toFixed(1)).join(' ')).join(', ')}`);
  if (B.length > 60) console.log(`... ${B.length - 60} more`);
  const roads = T.flatMap(t => t.r).filter(q => q.pts.some(p => Math.hypot(p[0] - x, p[1] - z) < Math.min(r, 150)));
  console.log('roads near:', [...new Set(roads.map(q => `${q.street || '(' + ['main', 'street', 'yard', 'path', 'steps', 'tram', 'rail'][q.c] + ')'} ${q.w} m`))].slice(0, 20).join('; '));
})();
