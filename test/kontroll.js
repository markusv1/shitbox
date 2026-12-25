// The robot's check: opens both levels, starts them with every character, plays a little, saves and continues.
// Run it yourself: npm i --no-save playwright && npx playwright install chromium && node test/kontroll.js. One part only: node test/kontroll.js "level 1 Opel"
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.normalize(decodeURIComponent(q.url.split('?')[0])); if (f == '/') f = '/index.html'; fs.readFile(path.join(root, f), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
const WHO = ['habe', 'kerb', 'euro', 'vargas', 'boge'], bad = [];
(async () => {
  await new Promise(r => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  async function run(name, url, fn, touch = true) {
    if (!process.argv.slice(2).every(a => name.includes(a))) return;
    const c = await b.newContext(touch ? { viewport: { width: 734, height: 343 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 600 } }), p = await c.newPage(), n = bad.length;
    p.on('pageerror', e => bad.push(`${name}: ${e.message}`)); p.on('response', r => r.status() > 399 && !r.url().includes('favicon') && r.url().startsWith(U) && bad.push(`${name}: puudub fail ${r.url().slice(U.length)}`));
    try { p.setDefaultNavigationTimeout(90000); await p.goto(U + url); await p.waitForSelector('#load', { state: 'detached', timeout: 25000 }); await fn(p); } catch (e) { bad.push(`${name}: ${e.message.slice(0, 300)}`); } console.log(bad.length > n ? 'KATKI' : 'ok   ', name); await c.close().catch(() => {});
  }
  const must = (v, txt) => { if (!v) throw Error(txt); };
  // like a person on a phone: choose, start, pause, come back later
  await run('level 1 telefonis', '', async p => { await p.tap('#who [data-w=kerb]'); await p.tap('#endless'); await p.waitForTimeout(2500); await p.tap('#pauseB'); await p.reload(); await p.waitForSelector('#load', { state: 'detached' }); await p.tap('#jatka'); await p.waitForFunction(() => document.body.classList.contains('playing')); });
  await run('level 2 telefonis', 'level2.html', async p => { await p.tap('#who [data-w=euro]'); await p.tap('#go'); await p.waitForTimeout(2500); must(await p.evaluate(() => document.body.classList.contains('playing')), 'mäng ei alga'); });
  // with the clock in our hands: everybody, and the main turns of the story
  await run('level 1 tegelased', '#test', async p => { for (const w of WHO) must(await p.evaluate(w => { game.S.mode = 'menu'; game.setWho(w); game.start(true); game.step(4); game.save(); game.S.mode = 'menu'; game.cont(); game.step(1); return game.S.mode == 'play' && game.who == w; }, w), 'tegelane ' + w); must(await p.evaluate(() => { game.S.mode = 'menu'; game.setWho('vargas'); game.start(true); game.step(.2); for (let i = 0; i < 30; i++) { game.key.KeyN = false; dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyN' })); if (game.says.some(s => /ema/i.test(s.el.textContent))) return true; game.step(1); } }), 'Alx ei ütle su ema'); }, false);
  await run('level 1 shotid tavalistega', '#test', async p => { const r = await p.evaluate(() => {
    const G = game, tp = (x, y, z) => { G.P.p.set(x, y, z); G.P.v.set(0, 0, 0); G.S.health = 100; G.S.stress = G.S.urine = G.S.drunk = 5; G.step(.15); }, by = g => g.id == 'saun' ? tp(3.1, .25, -2.5) : tp(g.p.x + .8, g.p.y + .05, g.p.z); G.setWho('boge'); G.start(true); G.step(.3);
    const w = G.EXTRA.find(g => g.id == 'rodu'); G.get('longero'); by(w); G.op('paku:longero'); if (G.S.hand || !w.kv.had) return 'longero ei lähe'; G.S.laud = { viru: 1, znero: 1 };
    for (const g of G.EXTRA) { for (let i = 0; i < 90 && g.sh?.k != 'laud'; i++) { if (!g.sh) { by(g); if (G.opts().some(o => o.id == 'shot:' + g.id)) G.op('shot:' + g.id); } tp(3.3, .05, 8.6); G.step(2); if (i == 20 && !g.sh) G.S.t += 9; } if (g.sh?.k != 'laud') return g.id + ' ei jõua lauda'; }
    if (G.shotN() != 6 || !G.S.done.kamp) return 'kamp'; G.save(); G.S.mode = 'menu'; G.cont(); G.step(.3); if (G.shotN() != 6) return 'jätkamine'; for (let i = 0; i < 5; i++) { tp(3.3, .05, 8.6); G.op('pits'); G.step(1.7); } if (!G.S.done.laud) return 'viis shotti'; G.step(30); return G.EXTRA.some(g => g.sh) ? 'koju ei jõua' : ''; }); must(!r, r); }, false);
  await run('level 1 Opel järve', '#test', async p => { must(await p.evaluate(() => { game.start(true); game.step(.3); game.opelTest(); game.step(.3); game.op('drive'); const c = game.car; c.p.set(9, .1, 18); c.face = 2.57; c.s = 8; game.key.KeyW = true; let n = 0; while (!game.rp.k && n++ < 80) game.step(.1); game.key.KeyW = false; game.step(3); return game.rp.k == 1; }), 'nööri missioon ei alga'); }, false);
  await run('level 1 Alxi ülesanded', '#test', async p => { must(await p.evaluate(() => {
    const G = game, P = G.P, K = G.key, until = (f, n) => { while (!f() && n-- > 0) G.step(.1); return f(); }; G.setWho('vargas'); G.start(true); G.step(.3); const w = G.guests.find(g => g.id == 'tuli'), aim = (x, z) => G.cv.yaw = Math.atan2(x - P.p.x, z - P.p.z);
    P.p.set(w.p.x + 1, .05, w.p.z); G.step(.3); G.op('lift'); K.KeyW = true; until(() => { aim(G.TUB.x, G.TUB.z); return Math.hypot(P.p.x - G.TUB.x, P.p.z - G.TUB.z) < 3; }, 80); K.KeyW = false; G.strike(); if (!until(() => w.tub, 20)) return false; G.step(1); G.op('tub'); G.step(3); G.leaveTub(); G.step(2); if (G.S.done.anaine || G.A.sc) return false; G.op('tub'); if (!until(() => G.S.done.anaine, 120)) return false;
    G.leaveTub(); P.p.set(-7.6, .05, 0); G.cv.yaw = Math.PI / 2; K.KeyW = K.ShiftLeft = true; if (!until(() => P.ground && P.p.y > 6, 60)) return false; const ok = until(() => { G.cv.yaw = Math.PI / 2; K.Space = P.p.x > 5.8; return G.S.done.akatus; }, 90); K.KeyW = K.ShiftLeft = K.Space = false; G.step(6); return ok && G.S.hype > 0; }), 'Alxi ülesanded ei saa tehtud'); }, false);
  await run('level 2 tegelased', 'level2.html#test', async p => { for (const w of WHO) must(await p.evaluate(w => { game.setWho(w); game.start(); game.step(2); game.skip(); game.step(1); game.skip(); game.step(1); game.save(); game.cont(); game.step(1); return game.S.mode == 'play' && game.S.k == 6; }, w), 'tegelane ' + w); }, false);
  // Boge the doctor
  // the meat at the grill
  // shot glasses from Rapla
  await run('level 2 Geg ja Kalevipoeg', 'level2.html#test', async p => { must(await p.evaluate(() => {
    const G = game, c = G.car, until = (f, n) => { while (!f() && n-- > 0) G.step(.1); return f(); }; G.start(); G.S.k = 11; G.S.fix = 7; c.live = 1; c.p.set(G.W.cx(3240) - 1.8, 0, 3240); G.P.car = false; G.P.p.copy(G.loc(1.9, .3)); G.step(.1); G.op('rooli'); G.skip(); c.p.set(G.W.cx(G.geg.p.z) - 2, 0, G.geg.p.z + 9); G.step(.2); if (G.S.k != 14) return false;
    c.p.z -= 13; c.s = 0; G.step(.1); G.op('geg'); if (!until(() => G.S.k == 16, 200)) return false; c.p.set(G.W.cx(G.W.tz + G.PAST + 2) - 1.8, 0, G.W.tz + G.PAST + 2); G.step(.1); if (G.S.k != 17 || !until(() => G.kal.st == 'jookseb' && G.kal.t > 2.2, 300)) return false; G.op('kiirem'); G.step(.3); G.op('kiirem'); if (!until(() => G.S.k == 16 && G.S.kal, 800)) return false;
    G.save(); G.S.mode = 'menu'; G.cont(); G.step(.2); const [x, z, f] = G.W.sideAt(G.W.GOAL - 2); c.p.set(x, 0, z); c.face = f; G.step(.3); return until(() => G.S.k == 19, 10); }), 'lugu ei jookse lõpuni'); }, false);
  await b.close(); srv.close(); if (bad.length) { console.log('\nMäng on katki:\n' + [...new Set(bad)].join('\n')); process.exit(1); } console.log('\nMäng töötab');
})();
