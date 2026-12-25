// Pictures of level 4 without a screen, many in one run of one browser. Also the shared floor of kontroll4.js, kinni.js and linnaosad.js: server, browser, map files, choosing houses.
const fs = require('fs'), http = require('http'), path = require('path'), ROOT = path.join(__dirname, '..', '..');
const KASUTUS = `node tools/l4/pilt.js OUT-PREFIX SHOT [SHOT...] [--view=734x343,390x664,1000x600] [--who=boge] [--touch] [--kell=15] [--ise[=150]] [--ekraan] [--op=id,id] [--step=1] [--root=folder]
SHOT, empty places are allowed ("295,-1029,,,8"):
  "x,z,a,pitch,dist,kell"            stand there in the city. a in radians as in the interface (0 south, 1.57 east), or degrees with a d: 90d. dist: camera behind the player. kell: hour 0-24
  "maja:571262[:a,pitch,dist,kell]"  in front of the main door of a house, looking at it; dist also moves the player away
  "koht:kolmlovi"                    in front of a handmade place, "koht:kolmlovi:x,z,a,pitch,dist,kell" outside, in the metres of the place
  "koht:kolmlovi:saal[:x,z,a,...]"   in a room of it, in the metres of the place
  "sees:571262:0:1[:x,z,a,...]"      inside a house: id, number of the door, floor
  "asi:diivan+laud+tool"             props alone on a grey floor, side by side
--ise      bird's eye from so many metres above, north up, without fog      --ekraan   the whole page with buttons, not only the canvas
--op       press these actions before the picture      --step     seconds of game before the picture
Files: OUT-PREFIX-1.png ... (with several views OUT-PREFIX-1-390x664.png). Exit code 1 when something went wrong. On the common machine always: $L/lukk.sh node tools/l4/pilt.js ...`;
const KIND = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
const STIIL = 'puit tallinnamaja vanalinn juugend funk stalin hrustsovka paneel9 paneel16 tellis eramu_vana eramu_nouk eramu_uus rida uuskorter klaas kontor_nouk kool_nouk avalik_vana kirik ostukeskus pood_vaike toostus ladu paekivi garaaz kuur tankla parkla tehno ehitus'.split(' ');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };

// "--n=30 a b" -> { n: '30', _: ['a', 'b'] }
const lugemine = argv => { const o = { _: [] }; for (const a of argv) { const m = /^--([\w]+)(?:=(.*))?$/s.exec(a); m ? o[m[1]] = m[2] ?? true : o._.push(a); } return o; };
const vaated = s => String(s || '734x343').split(',').map(v => { const [w, h] = v.split('x').map(Number); if (!(w > 0 && h > 0)) throw Error('bad --view ' + v); return { width: w, height: h }; });
const nurk = s => s === '' || s == null ? undefined : /d$/.test(s) ? parseFloat(s) * Math.PI / 180 : +s;
const arvud = s => { const l = (s || '').split(',').map(q => q.trim()); if (l.some(q => q && !isFinite(parseFloat(q)))) throw Error('not numbers: ' + s); const n = i => l[i] ? +l[i] : undefined; return { x: n(0), z: n(1), a: nurk(l[2]), pitch: nurk(l[3]), dist: n(4), kell: n(5) }; };
const seeme = s => { let a = 2166136261; for (const c of String(s)) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

// ---------- the map files, read straight from the disk
function kaart(root = ROOT) {
  const d = path.join(root, 'l4', 'andmed'), f = path.join(d, 'linn.json'); if (!fs.existsSync(f)) return null; const linn = JSON.parse(fs.readFileSync(f)), T = new Map(); let koik = null;
  const tykk = (i, j) => { const k = i + '_' + j; if (!T.has(k)) { const f = path.join(d, 't', k + '.json'); T.set(k, fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : null); } return T.get(k); };
  const maja = (b, i, j) => { const p = b[10], xs = [], zs = []; for (let n = 0; n < p.length; n += 2) { xs.push(p[n]); zs.push(p[n + 1]); } let s = 0; for (let n = 0; n < xs.length; n++) { const m = (n + 1) % xs.length; s += xs[n] * zs[m] - xs[m] * zs[n]; } const A = linn.asumid[b[11]], X = i * 256, Z = j * 256;
    return { id: b[0], k: KIND[b[1]], s: STIIL[b[2]], f: b[3], h: b[4] / 10, year: b[5], nimi: b[8] || [linn.tanavad[b[6]] || '', b[7] || ''].join(' ').trim(), uksi: Math.floor((b[9] || []).length / 3), uks: (b[9] || []).length ? [X + b[9][0] / 10, Z + b[9][1] / 10, b[9][2] * Math.PI / 180] : null, m2: Math.abs(s) / 200, i, j, x: X + (Math.min(...xs) + Math.max(...xs)) / 20, z: Z + (Math.min(...zs) + Math.max(...zs)) / 20, asum: A ? A[0] : '?', linnaosa: A ? typeof A[1] == 'number' ? linn.linnaosad[A[1]] : A[1] : '?' }; };
  const majad = () => koik ??= linn.tiles.flatMap(([i, j]) => (tykk(i, j)?.b || []).map(b => maja(b, i, j)));
  // n houses spread over districts, styles and sizes, the same ones every time
  const vali = (n, ok = () => true, seed = 1) => { const r = seeme(seed), l = majad().filter(ok).map(b => ({ b, r: r() })).sort((a, b) => a.r - b.r).map(q => q.b), g = new Map(), out = []; for (const b of l) { const k = [b.linnaosa, b.s, b.m2 < 60 ? 0 : b.m2 < 250 ? 1 : b.m2 < 1200 ? 2 : 3].join(); g.has(k) ? g.get(k).push(b) : g.set(k, [b]); } const G = [...g.values()]; for (let k = 0; out.length < Math.min(n, l.length); k++) for (const q of G) if (q[k] && out.length < n) out.push(q[k]); return out; };
  // points on streets, a = along the street
  const teed = (n, ok = () => true, seed = 1, c = [0, 1]) => { const r = seeme('tee' + seed), l = linn.tiles.filter(([i, j]) => tykk(i, j)), out = []; let g = 0; while (out.length < n && l.length && g++ < n * 400) { const [i, j] = l[Math.floor(r() * l.length)], t = tykk(i, j), q = t.r.filter(q => c.includes(q[0]) && !q[2] && q[4].length > 3); if (!q.length) continue; const s = q[Math.floor(r() * q.length)], p = s[4], m = Math.floor(r() * (p.length / 2 - 1)) * 2, x = (p[m] + p[m + 2]) / 2, z = (p[m + 1] + p[m + 3]) / 2; if (x < 0 || z < 0 || x > 2560 || z > 2560) continue; const o = { x: i * 256 + x / 10, z: j * 256 + z / 10, a: Math.atan2(p[m + 2] - p[m], p[m + 3] - p[m + 1]), i, j, tanav: linn.tanavad[s[3]] || '' }; if (ok(o)) out.push(o); } return out; };
  return { linn, tykk, majad, vali, teed, id: n => majad().find(b => b.id == n) };
}

// ---------- server and browser
const server = (root, muuda) => new Promise(done => { const s = http.createServer((q, r) => { let f = path.normalize(decodeURIComponent(q.url.split('?')[0])); if (f == '/') f = '/index.html'; fs.readFile(path.join(root, f), (e, d) => { const o = muuda?.(f.replace(/\\/g, '/').slice(1), e ? null : d); if (o != null) { d = o; e = null; } r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(e ? '' : d); }); }); s.listen(0, '127.0.0.1', () => done(s)); });
// which files the game would load: made fresh for every run, so that a builder need not remember nimekiri.js
const nimekiri = root => { const o = {}; for (const k of ['fassaad', 'sees', 'asjad', 'kohad', 'osad', 'lood', 'maailmad']) { const d = path.join(root, 'l4', k); o[k] = fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort() : []; } return o; };

async function ava({ root = ROOT, view = '734x343', touch = false, who = 'boge', start = true, url = 'level4.html#test', muuda } = {}) {
  root = path.resolve(root); if (!fs.existsSync(path.join(root, 'level4.html'))) throw Error(`no level4.html in ${root}: merge the branch with the core first (origin/l4 or origin/l4-a2), or give --root=folder`);
  let playwright; try { playwright = require('playwright'); } catch { throw Error('playwright not found: run it through lukk.sh, or set NODE_PATH=$(npm root -g)'); }
  const s = await server(root, muuda), U = `http://127.0.0.1:${s.address().port}/`, bad = [], b = await playwright.chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), v = vaated(view)[0];
  const sulge = async () => { await b.close().catch(() => {}); s.close(); s.closeAllConnections?.(); };
  try {
    const c = await b.newContext({ viewport: v, ...(touch ? { hasTouch: true, isMobile: true } : {}) }), p = await c.newPage(); p.setDefaultTimeout(60000); p.setDefaultNavigationTimeout(90000);
    p.on('pageerror', e => bad.push('page error: ' + String(e.stack || e.message).split('\n').slice(0, 3).join(' | ').replaceAll(U, ''))); p.on('console', m => m.type() == 'error' && !/Failed to load resource|favicon/.test(m.text()) && bad.push('console: ' + m.text().slice(0, 300))); p.on('response', r => r.status() > 399 && !r.url().includes('favicon') && r.url().startsWith(U) && bad.push('missing file: ' + decodeURIComponent(r.url().slice(U.length))));
    await p.goto(U + url); try { await p.waitForFunction(() => window.game && !document.getElementById('load'), null, { timeout: 60000 }); } catch { throw Error('the level does not open in 60 s' + (bad.length ? ': ' + [...new Set(bad)].join('; ') : '')); }
    if (start) await p.evaluate(async w => { game.setWho(w); await game.start(); game.step(.2); }, who);
    return { p, U, bad, sulge, root, vead: async () => [...new Set([...bad, ...await p.evaluate(() => (game.vead || []).map(v => 'plugin: ' + (typeof v == 'string' ? v : v.message || JSON.stringify(v)))).catch(e => ['game.vead cannot be read: ' + e.message.split('\n')[0]])])] };
  } catch (e) { await sulge(); throw e; }
}

const vahe = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), nr = n => n == null ? '?' : Math.round(n).toLocaleString('en').replaceAll(',', ' ');
module.exports = { ROOT, KIND, STIIL, lugemine, vaated, arvud, seeme, kaart, ava, server, nimekiri, vahe, nr };
if (require.main !== module) return;

// ---------- pictures
const A = lugemine(process.argv.slice(2)), [valja, ...shotid] = A._; if (!valja || !shotid.length) { console.log(KASUTUS); process.exit(valja ? 1 : 0); }
// one shot in the page: goes there, draws, returns the picture
const TEE = async ({ s, o }) => {
  const t0 = performance.now(), S = { pitch: s.v.pitch, dist: s.v.dist, kell: s.v.kell ?? o.kell }, seisa = (K, v) => { if (v.x == null) return; const c = game.G.koht(K, v.x, v.z ?? 0, v.a ?? 0); return game.mineSees ? game.mineSees(c, S) : Object.assign(game.P.p, { x: c.x, y: c.y, z: c.z }) && (game.P.face = c.face); };
  if (s.t == 'asi') { const g = window.asjaPilt(s.nimed); return { url: g.url, m: g.m, ms: performance.now() - t0 }; }
  if (s.t == 'linn') await game.mine(s.v.x, s.v.z, s.v.a ?? 0, S);
  if (s.t == 'koht') { await game.koht(s.id, s.room || undefined, s.v.x == null ? S : { ...S, x: s.v.x, z: s.v.z ?? 0, a: s.v.a ?? 0 }); }
  if (s.t == 'sees') { await game.sisse(s.id, { uks: s.uks, n: s.n, ...S, ...(s.v.x == null ? {} : { x: s.v.x, z: s.v.z ?? 0, a: s.v.a ?? 0 }) }); }
  for (const id of o.op) { game.opts(); game.op(id); game.step(.3); } if (o.step) game.step(o.step); const ms = performance.now() - t0; let f, up;
  if (o.ise) { const c = game.cam, sc = game.W.scene; f = sc.fog; sc.fog = null; up = [c.up.clone(), c.far, c.position.clone(), c.quaternion.clone()]; c.up.set(0, 0, -1); c.position.set(game.P.p.x, game.P.p.y + o.ise, game.P.p.z); c.lookAt(game.P.p.x, game.P.p.y, game.P.p.z); c.far = o.ise + 400; c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  game.render(); const url = o.ekraan ? '' : game.R.domElement.toDataURL('image/png'), m = game.mootmed(); if (o.ise) { const c = game.cam; game.W.scene.fog = f; c.up.copy(up[0]); c.far = up[1]; c.position.copy(up[2]); c.quaternion.copy(up[3]); c.updateProjectionMatrix(); }
  return { url, m, ms, p: [game.P.p.x, game.P.p.y, game.P.p.z, game.P.face] };
};
const lahti = (q, K) => { const l = q.split(':'), v = s => arvud(s || ''); switch (l[0]) {
  case 'maja': { const h = K?.id(l[1]); if (!h) throw Error('no house ' + l[1] + ' in the map files'); const e = (l[2] || '').split(','), d = +e[2] || Math.min(45, Math.max(9, h.h * 1.4)), [x, z, a] = h.uks, c = a + (nurk(e[0]) || 0); return { t: 'linn', nimi: `${h.nimi} ${h.s} ${h.year}`, v: { x: x + Math.sin(c) * d, z: z + Math.cos(c) * d, a: c + Math.PI, pitch: nurk(e[1]), dist: 3, kell: e[3] ? +e[3] : undefined } }; }
  case 'koht': { const room = l[2] && !/^-?[\d.,]/.test(l[2]) ? l[2] : null; return { t: 'koht', id: l[1], room, v: v(room ? l[3] : l[2] || l[3]) }; }
  case 'sees': return { t: 'sees', id: +l[1], uks: +l[2] || 0, n: +l[3] || 0, v: v(l[4]) };
  case 'asi': return { t: 'asi', nimed: l[1].split('+'), v: {} };
  default: { const o = v(q); if (o.x == null || o.z == null) throw Error('cannot read the shot "' + q + '"'); return { t: 'linn', v: o }; } } };
(async () => {
  let M, viga = 0; const views = vaated(A.view); fs.mkdirSync(path.dirname(path.resolve(valja)), { recursive: true });
  try {
    const K = kaart(A.root || ROOT), l = shotid.map(q => [q, lahti(q, K)]), o = { kell: A.kell ? +A.kell : 15, ise: A.ise ? +A.ise === 1 || A.ise === true ? 150 : +A.ise : 0, ekraan: !!A.ekraan, op: typeof A.op == 'string' ? A.op.split(',') : [], step: +A.step || 0 }; M = await ava({ root: A.root, view: A.view, touch: !!A.touch, who: A.who || 'boge' });
    for (const [vi, v] of views.entries()) { if (vi) { await M.p.setViewportSize(v); await M.p.waitForTimeout(150); }
      for (const [n, [q, s]] of l.entries()) { const f = `${path.resolve(valja)}-${n + 1}${views.length > 1 ? `-${v.width}x${v.height}` : ''}.png`; let r; try { r = await M.p.evaluate(TEE, { s, o }); } catch (e) { viga = 1; console.log(`FAILED  ${q}\n        ${e.message.split('\n').slice(0, 3).join(' ')}`); continue; }
        if (r.url) fs.writeFileSync(f, Buffer.from(r.url.split(',')[1], 'base64')); else await M.p.screenshot({ path: f }); const e = await M.vead(); if (e.length) viga = 1; console.log(`${f}\n        ${q}${s.nimi ? '  ' + s.nimi : ''}  ${v.width}x${v.height}  calls ${nr(r.m.calls)}  triangles ${nr(r.m.tris)}  build ${nr(r.m.ms)} ms, whole ${nr(r.ms)} ms${r.p ? `  at ${r.p.map(n => n.toFixed(1)).join(', ')}` : ''}\n        game.vead: ${e.length ? '\n          ' + e.join('\n          ') : 'empty'}`); } }
  } catch (e) { viga = 1; console.log('FAILED  ' + e.message); } await M?.sulge(); process.exit(viga);
})();
