// Edetabel: api/tabel.js against a pretend Upstash, and the board in the browser. Part of test/kontroll.js: node test/kontroll.js edetabel
const http = require('http'), api = require('../api/tabel.js');
const kuula = s => new Promise(r => s.listen(0, () => r(`http://localhost:${s.address().port}/`)));
// a pretend Upstash (only the two commands the function uses) and the function behind a server of its own
async function vale() {
  const h = new Map(), ubas = http.createServer(async (q, r) => { let b = ''; for await (const c of q) b += c; const [kask, voti, f, v] = JSON.parse(b), ok = q.headers.authorization == 'Bearer proov' && voti == 'shitbox:tabel'; if (ok && kask == 'HSET') h.set(f, v); r.writeHead(ok ? 200 : 401); r.end(JSON.stringify(ok ? { result: kask == 'HGETALL' ? [...h].flat() : 1 } : { error: 'WRONGPASS' })); }), srv = http.createServer(api);
  const redis = await kuula(ubas), url = await kuula(srv) + 'api/tabel', vana = { ...process.env };
  const env = (o = { KV_REST_API_URL: redis, KV_REST_API_TOKEN: 'proov' }) => { for (const k of ['KV_REST_API_URL', 'KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']) delete process.env[k]; Object.assign(process.env, o); };
  env();
  return { h, url, redis, env, kinni() { env(Object.fromEntries(Object.entries(vana).filter(([k]) => /^(KV|UPSTASH)_/.test(k)))); for (const s of [ubas, srv]) { s.closeAllConnections(); s.close(); } } };
}

module.exports = (run, U, must) => {
  run('edetabel server', '#test', async () => {
    const V = await vale(); try {
      const kysi = async (body, o = {}) => { const r = await fetch(V.url, body === undefined ? o : { method: 'POST', headers: { 'content-type': 'text/plain' }, body: typeof body == 'string' ? body : JSON.stringify(body), ...o }); return { s: r.status, h: r.headers, j: r.status == 204 ? null : await r.json() }; };
      let r = await kysi(); must(r.s == 200 && !Object.keys(r.j.mangijad).length && r.h.get('access-control-allow-origin') == '*', 'tühi tabel: ' + r.s);
      r = await kysi(undefined, { method: 'OPTIONS' }); must(r.s == 204 && /POST/.test(r.h.get('access-control-allow-methods')), 'OPTIONS: ' + r.s);
      await kysi({ nimi: ' Torja ', tehtud: { 1: ['a', 'b'] }, punktid: { 1: 50 } }); r = await kysi({ nimi: 'TORJA', tehtud: { 1: ['b', 'c'], 2: ['d'] }, punktid: { 1: 10, 2: 7 } });
      const t = r.j.mangijad.torja; must(r.s == 200 && t.nimi == 'Torja' && t.tehtud[1].join() == 'a,b,c' && t.tehtud[2].join() == 'd' && t.punktid[1] == 50 && t.punktid[2] == 7, 'kaks seadet: ' + JSON.stringify(r.j));
      r = await kysi({ nimi: 'torja' }); must(r.j.mangijad.torja.tehtud[1].length == 3 && r.j.mangijad.torja.punktid[1] == 50, 'tühi saadetis võttis ära');
      r = await kysi({ nimi: 'Õie Šuž 7', tehtud: { 1: ['<b>', 'x'.repeat(41), 5, 'ok-1'], 6: ['a'], 2: 'abc', 3: Array.from({ length: 1500 }, (_, i) => 'm' + i) }, punktid: { 1: -5, 2: 'palju' }, muu: 1 }); const o = r.j.mangijad['õie šuž 7'];
      must(r.s == 200 && o.tehtud[1].join() == 'ok-1' && !o.tehtud[6] && !o.tehtud[2] && o.tehtud[3].length == 1000 && !Object.keys(o.punktid).length && !o.muu, 'halb sisu: ' + JSON.stringify(r.j).slice(0, 200));
      r = await kysi({ nimi: 'constructor', tehtud: { 1: ['a'] } }); must(r.s == 200 && r.j.mangijad.constructor.nimi == 'constructor', 'nimi constructor');
      for (const b of [{ nimi: 'a' }, { nimi: '<b>x</b>' }, { nimi: 'kolmteist tähte' }, { nimi: 'ab_c' }, { nimi: 7 }, {}, 'null', '{"nimi":', '[1]']) { r = await kysi(b); must(r.s == 400, 'vigane läks läbi: ' + JSON.stringify(b) + ' ' + r.s); }
      r = await kysi({ nimi: 'Torja', muu: 'x'.repeat(70000) }); must(r.s == 413, 'liiga suur: ' + r.s);
      r = await kysi(undefined, { method: 'DELETE' }); must(r.s == 405, 'DELETE: ' + r.s);
      // full: fifty players, a new one does not fit, an old one can still add
      for (let i = V.h.size; i < 50; i++) V.h.set('m' + i, JSON.stringify({ nimi: 'M' + i }));
      r = await kysi({ nimi: 'Uus' }); must(r.s == 409 && Object.keys(r.j.mangijad).length == 50 && !V.h.has('uus'), 'täis tabel: ' + r.s); r = await kysi({ nimi: 'Torja', tehtud: { 4: ['z'] } }); must(r.s == 200 && r.j.mangijad.torja.tehtud[4][0] == 'z', 'vana mängija täis tabelis: ' + r.s);
      // the way Vercel hands the body over: already read, or a getter that throws
      const otse = async q => { let s, b; await api(Object.assign(q, { method: 'POST', headers: {} }), { setHeader() { }, set statusCode(v) { s = v; }, end(x) { b = x; } }); return [s, b]; };
      must((await otse({ body: '{"nimi":"Torja"}' }))[0] == 200 && (await otse({ body: { nimi: 'Torja' } }))[0] == 200 && (await otse(Object.defineProperty({}, 'body', { get() { throw Error('bad json'); } })))[0] == 400, 'Verceli req.body');
      V.env({ UPSTASH_REDIS_REST_URL: V.redis, UPSTASH_REDIS_REST_TOKEN: 'proov' }); must((await kysi()).s == 200, 'UPSTASH nimed');
      V.env({ KV_REST_API_URL: V.redis, KV_REST_API_TOKEN: 'vale' }); r = await kysi(); must(r.s == 502 && r.j.viga, 'vale võti: ' + r.s);
      V.env({}); r = await kysi(); must(r.s == 503 && r.j.viga, 'ilma andmebaasita: ' + r.s); r = await kysi({ nimi: 'Torja' }); must(r.s == 503, 'POST ilma andmebaasita: ' + r.s);
    } finally { V.kinni(); }
  }, false);

  run('edetabel telefonis', 'level2.html#test', async p => {
    const V = await vale(), oota = async (f, t = 12000) => { for (const e = Date.now() + t; !f(); await p.waitForTimeout(200)) if (Date.now() > e) throw Error('ei jõudnud ära oodata: ' + f); };
    try {
      const vorku = []; p.on('request', q => q.url().includes('/api/tabel') && vorku.push(q.url()));
      const M = await p.evaluate(() => TABEL_KAVA[1].slice(0, 4));
      V.h.set('alx', JSON.stringify({ nimi: 'Alx', tehtud: { 1: M.slice(1, 4).map(q => q[0]) } })); V.h.set('<img src=x>', JSON.stringify({ nimi: '<img src=x>' }));
      const ava = async q => { await p.evaluate(u => { Tabel.aadress = u; }, V.url); await p.tap(q); }, pea = () => p.textContent('#tabel h2'), tekst = () => p.textContent('#tabel');
      // a mission done before there is a name, from the pause menu: no key reaches the game while the board is up
      await p.evaluate(id => { localStorage.clear(); Tabel.tehtud(1, id); Tabel.tehtud(1, id); Tabel.tehtud(9, id); Tabel.tehtud(1, '<x>'); Tabel.punktid(1, 120); }, M[0][0]);
      await p.evaluate(() => { game.start(); game.step(1); }); await p.tap('#pauseB'); await ava('#paused .edetabel'); must(await pea() == 'Kes sa tabelis oled?', 'nime ei küsita: ' + await pea());
      await p.tap('#tabel input'); await p.keyboard.type('alx'); await p.keyboard.press('Escape'); must(!await p.$('#tabel') && await p.evaluate(() => game.S.mode == 'pause'), 'Esc ei pane kinni või mäng läks käima');
      await ava('#paused .edetabel'); await p.tap('#tabel input'); await p.keyboard.type('nm te'); must(await p.inputValue('#tabel input') == 'nm te' && await p.evaluate(() => game.S.mode == 'pause' && !Sound.muted), 'trükkimine läheb mängu');
      await p.fill('#tabel input', 'x'); await p.keyboard.press('Enter'); must(/2 kuni 12/.test(await tekst()), 'liiga lühike nimi läks läbi');
      await p.fill('#tabel input', ' aLX '); await p.keyboard.press('Enter'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Kas see oled sina?'); must(/„Alx“ on juba tabelis/.test(await tekst()), 'ei küsi, kas see oled sina');
      await p.tap('#tabel [data-k=ei]'); await p.fill('#tabel input', 'Mari'); await p.tap('#tabel [type=submit]'); must(await pea() == 'Edetabel' && !V.h.has('mari'), 'nime valimine: ' + await pea());
      await oota(() => V.h.has('mari')); const m = JSON.parse(V.h.get('mari')); must(m.tehtud[1].join() == M[0][0] && m.punktid[1] == 120 && !m.tehtud[9], 'saadetud: ' + V.h.get('mari'));
      await p.waitForFunction(() => document.querySelectorAll('#tabel .rida').length == 2); const read = await p.$$eval('#tabel .rida', l => l.map(e => e.textContent)); must(/^1\.Alx3\//.test(read[0]) && /^2\.Mari \(sina\)1\//.test(read[1]) && !await p.$('#tabel img'), 'järjekord: ' + read);
      await p.tap('#tabel [data-k="m:mari"]'); must(/Level 11\//.test(await tekst()), 'levelid: ' + await tekst()); await p.tap('#tabel [data-k="l:1"]');
      const li = await p.$$eval('#tabel li', l => l.map(e => [e.className, e.querySelector('span').textContent])); must(li.length > 1 && li[0][0] == 'on' && li[0][1] == M[0][1] && li.slice(1).every(q => !q[0]), 'ülesanded: ' + JSON.stringify(li.slice(0, 3)));
      await p.tap('#tabel [data-k=tagasi]'); await p.tap('#tabel [data-k=tagasi]'); must(await pea() == 'Edetabel', 'tagasi ei vii tabelisse'); await p.tap('#tabel [data-k=kinni]'); must(!await p.$('#tabel') && await p.evaluate(() => game.S.mode == 'pause'), 'Kinni ei pane kinni');
      // a new game and a new page leave it alone; without the server the board shows what this device knows
      await p.evaluate(() => { game.reset(); Salv.del(); game.start(); game.step(1); }); await p.reload(); await p.waitForSelector('#load', { state: 'detached' });
      V.env({}); await ava('#menu .edetabel'); await p.waitForFunction(() => /ühendust pole/.test(document.querySelector('#tabel .seis').textContent)); const l = await p.$$eval('#tabel .rida', l => l.map(e => e.textContent)); must(await p.evaluate(() => Tabel.kes) == 'Mari' && /Mari \(sina\)1\//.test(l[1]), 'uus mäng kustutas: ' + l);
      // back on the net: another friend's news arrive, and the same name from a second device only adds
      V.env(); V.h.set('mari', JSON.stringify({ nimi: 'Mari', tehtud: { 2: ['kaugelt'] } })); await p.tap('#tabel [data-k=kinni]'); await ava('#menu .edetabel'); await oota(() => JSON.parse(V.h.get('mari')).tehtud[1]); must(JSON.parse(V.h.get('mari')).tehtud[2][0] == 'kaugelt', 'teise seadme ülesanne kadus');
      must(vorku.length && vorku.every(u => u.startsWith(V.url)), 'testis käidi päris serveris: ' + vorku);
      for (const f of ['index.html', 'level3.html', 'level4.html', 'eesti.html']) must(/tabel-kava\.js"><\/script><script src="tabel\.js"/.test(await p.evaluate(f => fetch(f).then(r => r.text()), f)), f + ': edetabel puudub');
    } finally { V.kinni(); }
  });
};
