// The robot's check: opens both levels, starts them with every character, plays a little, saves and continues.
// Run it yourself: npm i --no-save playwright && npx playwright install chromium && node test/kontroll.js
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.normalize(decodeURIComponent(q.url.split('?')[0])); if (f == '/') f = '/index.html'; fs.readFile(path.join(root, f), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
const WHO = ['habe', 'kerb', 'euro', 'vargas', 'boge'], bad = [];
(async () => {
  await new Promise(r => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  async function run(name, url, fn, touch = true) {
    const c = await b.newContext(touch ? { viewport: { width: 734, height: 343 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 600 } }), p = await c.newPage(), n = bad.length;
    p.on('pageerror', e => bad.push(`${name}: ${e.message}`)); p.on('response', r => r.status() > 399 && !r.url().includes('favicon') && r.url().startsWith(U) && bad.push(`${name}: puudub fail ${r.url().slice(U.length)}`));
    try { p.setDefaultNavigationTimeout(90000); await p.goto(U + url); await p.waitForSelector('#load', { state: 'detached', timeout: 25000 }); await fn(p); } catch (e) { bad.push(`${name}: ${e.message.slice(0, 300)}`); } console.log(bad.length > n ? 'KATKI' : 'ok   ', name); await c.close().catch(() => {});
  }
  const must = (v, txt) => { if (!v) throw Error(txt); };
  // like a person on a phone: choose, start, pause, come back later
  await run('level 1 telefonis', '', async p => { await p.tap('#who [data-w=kerb]'); await p.tap('#endless'); await p.waitForTimeout(2500); await p.tap('#pauseB'); await p.reload(); await p.waitForSelector('#load', { state: 'detached' }); await p.tap('#jatka'); await p.waitForFunction(() => document.body.classList.contains('playing')); });
  await run('level 2 telefonis', 'level2.html', async p => { await p.tap('#who [data-w=euro]'); await p.tap('#go'); await p.waitForTimeout(2500); must(await p.evaluate(() => document.body.classList.contains('playing')), 'mäng ei alga'); });
  // with the clock in our hands: everybody, and the main turns of the story
  await run('level 1 tegelased', '#test', async p => { for (const w of WHO) must(await p.evaluate(w => { game.S.mode = 'menu'; game.setWho(w); game.start(true); game.step(4); game.save(); game.S.mode = 'menu'; game.cont(); game.step(1); return game.S.mode == 'play' && game.who == w; }, w), 'tegelane ' + w); }, false);
  // shots for ordinary guests
  await run('level 1 Opel järve', '#test', async p => { must(await p.evaluate(() => { game.start(true); game.step(.3); game.opelTest(); game.step(.3); game.op('drive'); const c = game.car; c.p.set(9, .1, 18); c.face = 2.57; c.s = 8; game.key.KeyW = true; let n = 0; while (!game.rp.k && n++ < 80) game.step(.1); game.key.KeyW = false; game.step(3); return game.rp.k == 1; }), 'nööri missioon ei alga'); }, false);
  // Alx's own missions
  await run('level 2 tegelased', 'level2.html#test', async p => { for (const w of WHO) must(await p.evaluate(w => { game.setWho(w); game.start(); game.step(2); game.skip(); game.step(1); game.skip(); game.step(1); game.save(); game.cont(); game.step(1); return game.S.mode == 'play' && game.S.k == 6; }, w), 'tegelane ' + w); }, false);
  // Boge the doctor
  // the meat at the grill: once saved, once burnt (with a save in between), then the grill itself is on fire
  await run('level 1 liha grillil', '#test', async p => { must(await p.evaluate(() => {
    const g = game, until = f => { let n = 700; while (!f() && n--) g.step(.1); return f(); }, tp = (x, z) => { g.P.p.set(x, .05, z); g.P.v.set(0, 0, 0); g.S.health = 100; g.S.stress = 5; g.S.urine = 5; g.step(.2); }, grill = () => tp(-3.6, 11.8), eater = () => { const q = g.guests.find(q => q.id == 'tuli'); tp(q.p.x + .9, q.p.z); }; g.setWho('boge'); g.start(true); g.get('raw'); grill(); g.op('grill'); until(() => g.G.slots[0].t > 15); grill(); g.op('meat'); if (g.S.hand != 'good' || !g.S.done.grill) return 'päästmine';
    eater(); g.op('liha'); if (!g.S.done.liha || g.S.li.eat.length != 1) return 'hea liha jagamine'; g.get('raw'); grill(); g.op('grill'); until(() => g.G.slots[0].t > 17); g.save(); g.S.mode = 'menu'; g.cont(); if (!g.G.slots[0] || g.G.slots[0].t < 15) return 'salvestus'; tp(8, 11); if (!until(() => g.S.li.n == 1)) return 'kõrbemine'; grill(); g.op('meat'); if (g.S.hand != 'burnt') return 'süsi'; eater(); g.op('liha');
    g.S.li.n = 2; g.get('raw'); grill(); g.op('grill'); tp(8, 11); if (!until(() => g.li.fire > 0)) return 'tulekahju'; g.get('beer'); grill(); g.op('kust'); g.step(12); return g.S.done.lihat && !(g.li.fire > 0) ? 'ok' : 'kustutamine'; }) == 'ok', 'liha lugu ei jookse lõpuni'); }, false);
  await run('level 2 Geg ja Kalevipoeg', 'level2.html#test', async p => { must(await p.evaluate(() => {
    const G = game, c = G.car, until = (f, n) => { while (!f() && n-- > 0) G.step(.1); return f(); }; G.start(); G.S.k = 11; G.S.fix = 7; c.live = 1; c.p.set(G.W.cx(3240) - 1.8, 0, 3240); G.P.car = false; G.P.p.copy(G.loc(1.9, .3)); G.step(.1); G.op('rooli'); G.skip(); c.p.set(G.W.cx(G.geg.p.z) - 2, 0, G.geg.p.z + 9); G.step(.2); if (G.S.k != 14) return false;
    c.p.z -= 13; c.s = 0; G.step(.1); G.op('geg'); if (!until(() => G.S.k == 16, 200)) return false; c.p.set(G.W.cx(G.W.tz + G.PAST + 2) - 1.8, 0, G.W.tz + G.PAST + 2); G.step(.1); if (G.S.k != 17 || !until(() => G.kal.st == 'jookseb' && G.kal.t > 2.2, 300)) return false; G.op('kiirem'); G.step(.3); G.op('kiirem'); if (!until(() => G.S.k == 16 && G.S.kal, 800)) return false;
    G.save(); G.S.mode = 'menu'; G.cont(); G.step(.2); const [x, z, f] = G.W.sideAt(G.W.GOAL - 2); c.p.set(x, 0, z); c.face = f; G.step(.3); return until(() => G.S.k == 19, 10); }), 'lugu ei jookse lõpuni'); }, false);
  await b.close(); srv.close(); if (bad.length) { console.log('\nMäng on katki:\n' + [...new Set(bad)].join('\n')); process.exit(1); } console.log('\nMäng töötab');
})();
