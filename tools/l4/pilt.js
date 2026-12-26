// Pictures of level 4 without a screen, many in one run of one browser. Also the shared floor of kontroll4.js, kinni.js and linnaosad.js: server, browser, map files, choosing houses.
const fs = require('fs'), http = require('http'), path = require('path'), { spawnSync } = require('child_process'), ROOT = path.join(__dirname, '..', '..');
const KASUTUS = `node tools/l4/pilt.js OUT-PREFIX SHOT [SHOT...] [--view=734x343,390x664,1000x600] [--who=boge] [--touch] [--kell=15] [--ise[=150]] [--ekraan] [--op=id,id] [--step=1] [--poisid] [--tyhi] [--root=folder]
SHOT, empty places are allowed ("295,-1029,,,8"):
  "x,z,a,pitch,dist,kell"            stand there in the city. a in radians as in the interface (0 south, 1.57 east), or degrees with a d: 90d. dist: camera behind the player. kell: hour 0-24
  "maja:571262[:a,pitch,dist,kell]"  in front of the main door of a house, looking at it; dist also moves the player away
  "koht:kolmlovi"                    in front of a handmade place, "koht:kolmlovi:x,z,a,pitch,dist,kell" outside, in the metres of the place
  "koht:kolmlovi:saal[:x,z,a,...]"   in a room of it, in the metres of the place
  "sees:571262:0:1[:x,z,a,...]"      inside a house: id, number of the door, floor
  "asi:diivan+laud+tool"             props alone on a grey floor, side by side
--ise      bird's eye from so many metres above, north up, without fog      --ekraan   the whole page with buttons, not only the canvas
--poisid   the company is in the picture too      --tyhi     without the player as well
--op       press these actions before the picture      --step     seconds of game before the picture
--leht=eesti  level 5 instead of level 4, --andmed=l5/koik/ its whole-country data
Files: OUT-PREFIX-1.png ... (with several views OUT-PREFIX-1-390x664.png). Exit code 1 when something went wrong. On the common machine always: $L/lukk.sh node tools/l4/pilt.js ...`;
const KIND = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
const STIIL = 'puit tallinnamaja vanalinn juugend funk stalin hrustsovka paneel9 paneel16 tellis eramu_vana eramu_nouk eramu_uus rida uuskorter klaas kontor_nouk kool_nouk avalik_vana kirik ostukeskus pood_vaike toostus ladu paekivi garaaz kuur tankla parkla tehno ehitus'.split(' ');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };

// "--n=30 a b" -> { n: '30', _: ['a', 'b'] }
const lugemine = argv => { const o = { _: [] }; for (const a of argv) { const m = /^--([\w-]+)(?:=(.*))?$/s.exec(a); m ? o[m[1]] = m[2] ?? true : o._.push(a); } return o; };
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
  // the same but in few places, because every place has to be loaded: some houses of the kind in each of m tiles
  const kobarad = (n, m, ok) => { const c = vali(m, ok), out = []; for (const b of c) out.push(...majad().filter(q => q.i == b.i && q.j == b.j && ok(q) && Math.hypot(q.x - b.x, q.z - b.z) < 80).sort((a, q) => vahe(a, b) - vahe(q, b)).slice(0, Math.ceil(n / c.length))); return [...new Map(out.map(b => [b.id, b])).values()]; };
  // points on streets, a = along the street
  const teed = (n, ok = () => true, seed = 1, c = [0, 1]) => { const r = seeme('tee' + seed), l = linn.tiles.filter(([i, j]) => tykk(i, j)), out = []; let g = 0; while (out.length < n && l.length && g++ < n * 400) { const [i, j] = l[Math.floor(r() * l.length)], t = tykk(i, j), q = t.r.filter(q => c.includes(q[0]) && !q[2] && q[4].length > 3); if (!q.length) continue; const s = q[Math.floor(r() * q.length)], p = s[4], m = Math.floor(r() * (p.length / 2 - 1)) * 2, x = (p[m] + p[m + 2]) / 2, z = (p[m + 1] + p[m + 3]) / 2; if (x < 0 || z < 0 || x > 2560 || z > 2560) continue; const o = { x: i * 256 + x / 10, z: j * 256 + z / 10, a: Math.atan2(p[m + 2] - p[m], p[m + 3] - p[m + 1]), i, j, tanav: linn.tanavad[s[3]] || '' }; if (ok(o)) out.push(o); } return out; };
  return { linn, tykk, majad, vali, kobarad, teed, id: n => majad().find(b => b.id == n) };
}

// ---------- server and browser
const server = (root, muuda) => new Promise(done => { const s = http.createServer((q, r) => { let f = path.normalize(decodeURIComponent(q.url.split('?')[0])); if (f == '/') f = '/index.html'; fs.readFile(path.join(root, f), (e, d) => { const o = muuda?.(f.replace(/\\/g, '/').slice(1), e ? null : d); if (o != null) { d = o; e = null; } r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(e ? '' : d); }); }); s.listen(0, '127.0.0.1', () => done(s)); });
// the list of plugin files, made fresh by nimekiri.js for every run and kept in memory: a builder need not make or commit it
function nimekiri(root, kaust = 'l4') { const t = path.join(root, 'tools', 'l4', 'nimekiri.js'); if (!fs.existsSync(t)) return { json: null, halb: [] }; const r = spawnSync(process.execPath, ['-e', `const fs = require('fs'), w = fs.writeSync; console.log = () => {}; fs.mkdirSync = () => {}; fs.writeFileSync = (f, d) => f.endsWith('.json') && w(1, d); require(${JSON.stringify(t)})`, '-', kaust], { encoding: 'utf8', maxBuffer: 1e8 }); return { json: r.stdout.trim().startsWith('{') ? r.stdout : null, halb: r.stderr.split('\n').filter(l => l && !/^\s+at |^Node\.js/.test(l)).slice(0, 20) }; }
// a small world of the tools' own for looking at props alone, in the light of the game
const PROOV = `Maailm({ id: 'a3_proov', maa: () => 0, tee(K) { if (window.PROOVKAUGE) { World.kohad.get(window.PROOVKAUGE).kauge(K); return {}; } const l = window.PROOVASJAD || [], M = window.PROOVM = {}, rida = Math.max(1, Math.ceil(Math.sqrt(l.length * 1.8))), read = []; let x = 0, z = 0, sy = 0, i = 0, L = 0; for (const n of l) { const d = World.asjad[n], S = World.SUURUS[n] || [1, 1, 1], w = +d?.w || S[0], b = +d?.d || S[1]; if (i && i % rida == 0) { z -= sy + 1; x = 0; sy = 0; } x += w / 2; read.push([n, x, z - b / 2]); x += w / 2 + .5; L = Math.max(L, x); sy = Math.max(sy, b); i++; }
  for (const [n, X, Z] of read) { const d = World.asjad[n], t = d?.teeb; if (t) d.teeb = function (g, ...q) { const r = t.call(this, g, ...q), m = new Set(); let tris = 0, y1 = -9, y0 = 9; g.updateMatrixWorld(true); g.traverse(c => { if (!c.isMesh) return; const e = c.geometry; tris += (e.index ? e.index.count : e.attributes.position.count) / 3 * (c.isInstancedMesh ? c.count : 1); for (const k of [].concat(c.material)) m.add(k.uuid); }); const B = new THREE.Box3().setFromObject(g); M[n] = { tris: Math.round(tris), mats: m.size, b: [B.min.x, B.min.y, B.min.z, B.max.x, B.max.y, B.max.z] }; return r; }; try { K.asi(n, X - L / 2, Z, 0, {}); } finally { if (t) d.teeb = t; } }
  K.box(-60, -.1, -60, 60, 0, 60, K.mat(0x9a9a96), false); window.PROOVKAST = [L, -z + sy]; return { piir: { x0: -60, x1: 60, z0: -60, z1: 60 }, kell: 13 }; } });`;

// what all tools need in the page: into a house wherever it stands, outside a handmade place, a spot in the metres of a room
const ABI = () => {
  // a shader that does not compile draws nothing and says so only to the console: into the list of faults, with the key of its material
  const R = game.R; if (R && !R.debug.onShaderError) R.debug.onShaderError = (gl, p, v, f) => { const q = R.info.programs.find(q => q.program === p), s = [v, f].map(s => (gl.getShaderInfoLog(s) || '').trim()).filter(Boolean).join(' ') || gl.getProgramInfoLog(p), t = `shader ${q ? `${q.name || q.type || ''} "${String(q.cacheKey).slice(-40)}"` : ''} does not compile: ${String(s).replace(/\s+/g, ' ').slice(0, 300)}`; if (!game.vead.includes(t)) game.vead.push(t); };
  const W = World, P = game.P, A3 = window.A3 = {}; A3.vaata = v => { if (v.pitch !== undefined) game.cv.pitch = v.pitch; if (v.dist !== undefined) game.cv.dist = game.cv.cur = v.dist; if (v.kell !== undefined) { game.S.kell = v.kell; W.paev(v.kell); } };
  A3.sisse = async (id, x, z, uks = 0, n = 0) => { let b = W.leiaMaja(id); if (!b) { await game.mine(x, z, 0, { near: true }); b = W.leiaMaja(id); } if (!b) throw Error('the house is not in its tile'); if (b.koht?.sees) { const e = Error('this house is the handmade place ' + b.koht.id); e.koht = b.koht.id; throw e; } await game.sisse(id, { uks, n }); };
  A3.paika = (x, z, a) => { const f = P.f; if (!f) return; const [X, Z] = W.linna(f, x, z); P.p.set(X, W.support(X, Z, P.p.y + .5, f), Z); P.v.set(0, 0, 0); P.face = game.cv.yaw = f.a + a; };
  // on a road at the wheel of the Opel
  A3.auto = async (x, z, a) => { if (W.tuba) await game.valja(); await game.mine(x, z, a, {}); const c = game.car; c.p.set(x, W.support(x, z, W.ground(x, z) + 1), z); c.face = a; c.s = 0; c.hop = 0; c.kuiv = null; game.autosse(); game.step(.1); };
  // outside: at its door if nothing else is said, dist metres away and looking at it
  A3.kohta = async (id, v = {}) => { const m = W.meta.kohad.find(k => k.id == id); if (!m) throw Error(`no handmade place "${id}", there are: ${W.meta.kohad.map(k => k.id).join(' ')}`); await game.mine(m.x, m.z, 0, {}); const s = W.kohtS.get(id); if (s?.st != 2) throw Error('the place was not built'); let x = v.x, z = v.z ?? 0, a = v.a ?? 0; if (x === undefined) { const u = s.f.uksed[0] || { x: 0, z: 0, a: 0 }, d = v.kaugel ?? Math.min(16, (m.r || 20) * .5 + 4); x = u.x + Math.sin(u.a) * d; z = u.z + Math.cos(u.a) * d; a = u.a + Math.PI; } const [X, Z] = W.linna(s.f, x, z); await game.mine(X, Z, s.f.a + a, {}); return s; };
};

async function ava({ root = ROOT, view = '734x343', touch = false, who = 'boge', start = true, url = 'level4.html#test', muuda, args = [] } = {}) {
  root = path.resolve(root); if (!fs.existsSync(path.join(root, 'level4.html'))) throw Error(`no level4.html in ${root}: merge the branch with the core first (origin/l4 or origin/l4-a2), or give --root=folder`);
  let playwright; try { playwright = require('playwright'); } catch { throw Error('playwright not found: run it through lukk.sh, or set NODE_PATH=$(npm root -g)'); }
  const nk = nimekiri(root), n5 = url.startsWith('eesti') ? nimekiri(root, 'l5') : null, s = await server(root, (f, d) => muuda?.(f, d) ?? (f == 'l4/nimekiri.json' ? nk.json : n5 && f == 'l5/nimekiri.json' ? n5.json : f == 'l4/ules.js' ? '' /* the cards one by one, always the newest */ : f == 'l4/maailmad/a3_proov.js' ? PROOV : null)), U = `http://127.0.0.1:${s.address().port}/`, bad = [...nk.halb, ...n5?.halb || []].map(t => 'nimekiri.js: ' + t), b = await playwright.chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', ...args] }), v = vaated(view)[0];
  const sulge = async () => { await b.close().catch(() => {}); s.close(); s.closeAllConnections?.(); };
  try {
    const c = await b.newContext({ viewport: v, ...(touch ? { hasTouch: true, isMobile: true } : {}) }), p = await c.newPage(); p.setDefaultTimeout(60000); p.setDefaultNavigationTimeout(90000);
    p.on('pageerror', e => bad.push('page error: ' + String(e.stack || e.message).split('\n').slice(0, 3).join(' | ').replaceAll(U, ''))); p.on('console', m => m.type() == 'error' && !/Failed to load resource|favicon/.test(m.text()) && bad.push('console: ' + m.text().slice(0, 300))); p.on('response', r => r.status() > 399 && !r.url().includes('favicon') && r.url().startsWith(U) && bad.push('missing file: ' + decodeURIComponent(r.url().slice(U.length))));
    await p.goto(U + url); try { await p.waitForFunction(() => window.game && !document.getElementById('load'), null, { timeout: 60000 }); } catch { throw Error('the level does not open in 60 s' + (bad.length ? ': ' + [...new Set(bad)].join('; ') : '')); }
    // a house in a tile that is not loaded: travel there first
    let K0 = null; await p.exposeFunction('majaKoht', id => { const b = (K0 ??= kaart(root))?.id(+id); return b ? [b.x, b.z] : null; });
    await p.evaluate(() => { const f = game.sisse; game.sisse = async function (id, o) { if (typeof id == 'number' && !World.leiaMaja(id)) { const q = await majaKoht(id); if (q) await this.mine(q[0], q[1], 0); } return f.call(this, id, o); }; });
    if (start) await p.evaluate(async w => { game.setWho(w); game.reset(); game.S.mode = 'play'; document.getElementById('menu').hidden = true; document.body.classList.add('playing'); }, who); await p.evaluate(ABI);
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
  const t0 = performance.now(), v = s.v, S = { pitch: v.pitch, dist: v.dist, kell: v.kell ?? o.kell }; 
  if (s.t == 'asi') { window.PROOVASJAD = s.nimed; if (World.tuba) await game.valja(); await World.avaIlm('a3_proov'); World.sulgeIlm(); await game.G.maailm('a3_proov', { p: [0, 3, Math.PI] }); const [w, d] = window.PROOVKAST; game.render(); const c = game.cam, k = Math.max(w * .62 / Math.min(1.6, c.aspect), d * .8, 1.2) + 1; c.position.set(k * .35, k * .75, k * 1.05 - d / 2); c.lookAt(0, .5, -d / 2); c.updateMatrixWorld(); for (const g of [game.P, ...game.crew]) (g.m || game.ALL[game.who].m).g.visible = false; World.joonista(game.R, c); const url = game.R.domElement.toDataURL('image/png'), i = game.R.info.render, r = { url, m: { calls: i.calls, tris: i.triangles, ms: 0 }, ms: performance.now() - t0, asjad: window.PROOVM }; await game.G.maailm(null); return r; }
  if (s.t == 'linn') { await game.mine(v.x, v.z, v.a ?? 0, {}); }
  if (s.t == 'koht') { if (s.room) { await game.koht(s.id, s.room); if (World.tuba?.r.room != s.room) throw Error(`no room "${s.room}" in ${s.id}`); if (v.x !== undefined) A3.paika(v.x, v.z ?? 0, v.a ?? 0); } else await A3.kohta(s.id, v); }
  if (s.t == 'sees') { await A3.sisse(s.id, s.mx, s.mz, s.uks, s.n); if (v.x !== undefined) A3.paika(v.x, v.z ?? 0, v.a ?? 0); }
  A3.vaata(S); for (const g of game.crew) g.peidus = !o.poisid; game.step(.1); A3.vaata(S); game.step(.034);
  for (const id of o.op) { game.opts(); game.op(id); game.step(.3); } if (o.step) game.step(o.step); const ms = performance.now() - t0; let f, up;
  if (o.ise) { const c = game.cam, N = game.W.NAGU; f = [N.lahi, N.kaugus]; N.lahi = 1e5; N.kaugus = 2e5; up = [c.up.clone(), c.far, c.position.clone(), c.quaternion.clone()]; c.up.set(0, 0, -1); c.position.set(game.P.p.x, game.P.p.y + o.ise, game.P.p.z); c.lookAt(game.P.p.x, game.P.p.y, game.P.p.z); c.far = o.ise + 400; c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  if (o.tyhi) game.ALL[game.who].m.g.visible = false; game.render(); const url = o.ekraan ? '' : game.R.domElement.toDataURL('image/png'), m = game.mootmed(); if (o.ise) { const c = game.cam; [game.W.NAGU.lahi, game.W.NAGU.kaugus] = f; c.up.copy(up[0]); c.far = up[1]; c.position.copy(up[2]); c.quaternion.copy(up[3]); c.updateProjectionMatrix(); }
  return { url, m, ms, p: [game.P.p.x, game.P.p.y, game.P.p.z, game.P.face] };
};
const lahti = (q, K) => { const l = q.split(':'), v = s => arvud(s || ''); switch (l[0]) {
  case 'maja': { const h = K?.id(l[1]); if (!h) throw Error('no house ' + l[1] + ' in the map files'); const e = (l[2] || '').split(','), d = +e[2] || Math.min(45, Math.max(9, h.h * 1.4)), [x, z, a] = h.uks, c = a + (nurk(e[0]) || 0); return { t: 'linn', nimi: `${h.nimi} ${h.s} ${h.year}`, v: { x: x + Math.sin(c) * d, z: z + Math.cos(c) * d, a: c + Math.PI, pitch: nurk(e[1]), dist: 3, kell: e[3] ? +e[3] : undefined } }; }
  case 'koht': { const room = l[2] && !/^-?[\d.,]/.test(l[2]) ? l[2] : null; return { t: 'koht', id: l[1], room, v: v(room ? l[3] : l[2] || l[3]) }; }
  case 'sees': { const h = K?.id(l[1]); if (!h) throw Error('no house ' + l[1] + ' in the map files'); return { t: 'sees', nimi: `${h.nimi} ${h.k} ${h.s}`, mx: h.uks[0] + Math.sin(h.uks[2]) * 2, mz: h.uks[1] + Math.cos(h.uks[2]) * 2, id: +l[1], uks: +l[2] || 0, n: +l[3] || 0, v: v(l[4]) }; }
  case 'asi': return { t: 'asi', nimed: l[1].split('+'), v: {} };
  default: { const o = v(q); if (o.x == null || o.z == null) throw Error('cannot read the shot "' + q + '"'); return { t: 'linn', v: o }; } } };
(async () => {
  let M, viga = 0; const views = vaated(A.view); fs.mkdirSync(path.dirname(path.resolve(valja)), { recursive: true });
  try {
    const K = kaart(A.root || ROOT), l = shotid.map(q => [q, lahti(q, K)]), o = { kell: A.kell ? +A.kell : 15, ise: A.ise ? +A.ise === 1 || A.ise === true ? 150 : +A.ise : 0, ekraan: !!A.ekraan, op: typeof A.op == 'string' ? A.op.split(',') : [], step: +A.step || 0, poisid: !!A.poisid, tyhi: !!A.tyhi }; M = await ava({ root: A.root, view: A.view, touch: !!A.touch, who: A.who || 'boge', url: A.leht ? A.leht + '.html' + (A.andmed ? '?andmed=' + A.andmed : '') + '#test' : undefined });
    for (const [vi, v] of views.entries()) { if (vi) { await M.p.setViewportSize(v); await M.p.waitForTimeout(150); }
      for (const [n, [q, s]] of l.entries()) { const f = `${path.resolve(valja)}-${n + 1}${views.length > 1 ? `-${v.width}x${v.height}` : ''}.png`; let r; try { r = await M.p.evaluate(TEE, { s, o }); } catch (e) { viga = 1; console.log(`FAILED  ${q}\n        ${e.message.split('\n').slice(0, 3).join(' ')}`); continue; }
        if (r.url) fs.writeFileSync(f, Buffer.from(r.url.split(',')[1], 'base64')); else await M.p.screenshot({ path: f }); const e = await M.vead(); if (e.length) viga = 1; console.log(`${f}\n        ${q}${s.nimi ? '  ' + s.nimi : ''}  ${v.width}x${v.height}  calls ${nr(r.m.calls)}  triangles ${nr(r.m.tris)}  drawing ${nr(r.m.ms)} ms, loading ${nr(r.ms)} ms${r.p ? `  at ${r.p.map(n => n.toFixed(1)).join(', ')}` : ''}\n        ${r.asjad ? Object.entries(r.asjad).map(([n, a]) => `${n} ${a.tris} triangles ${a.mats} materials`).join(', ') + '\n        ' : ''}game.vead: ${e.length ? '\n          ' + e.join('\n          ') : 'empty'}`); } }
  } catch (e) { viga = 1; console.log('FAILED  ' + e.message); } await M?.sulge(); process.exit(viga);
})();
