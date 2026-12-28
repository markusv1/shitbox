// Edetabel: api/tabel.js against a pretend Upstash, and the board in the browser. Part of test/kontroll.js: node test/kontroll.js edetabel
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), api = require('../api/tabel.js');
const KAVA = (() => { const window = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../tabel-kava.js'), 'utf8'), { window }); return JSON.parse(JSON.stringify(window.TABEL_KAVA)); })(), ids = (l, a, b) => KAVA[l].slice(a, b).map(q => q[0]);
const kuula = s => new Promise(r => s.listen(0, () => r(`http://localhost:${s.address().port}/`)));
// a pretend Upstash (the commands the function uses, each a little slow) and the function behind a server of its own
async function vale() {
  const h = new Map(), muu = new Map(), ubas = http.createServer(async (q, r) => {
    let b = ''; for await (const c of q) b += c; const [kask, voti, f, v] = JSON.parse(b), ok = q.headers.authorization == 'Bearer proov' && voti.startsWith('shitbox:tabel'); await new Promise(t => setTimeout(t, 10));
    let result = 1; if (ok) { if (kask == 'HGETALL') result = [...h].flat(); if (kask == 'HSET') h.set(f, v); if (kask == 'SET') result = muu.has(voti) ? null : (muu.set(voti, f), 'OK'); if (kask == 'DEL') muu.delete(voti); if (kask == 'INCR') { muu.set(voti, (muu.get(voti) || 0) + 1); result = muu.get(voti); } }
    r.writeHead(ok ? 200 : 401); r.end(JSON.stringify(ok ? { result } : { error: 'WRONGPASS' }));
  }), srv = http.createServer(api);
  const redis = await kuula(ubas), url = await kuula(srv) + 'api/tabel', vana = { ...process.env };
  const env = (o = { KV_REST_API_URL: redis, KV_REST_API_TOKEN: 'proov' }) => { for (const k of ['KV_REST_API_URL', 'KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']) delete process.env[k]; Object.assign(process.env, o); };
  env();
  return { h, muu, url, redis, env, kinni() { env(Object.fromEntries(Object.entries(vana).filter(([k]) => /^(KV|UPSTASH)_/.test(k)))); for (const s of [ubas, srv]) { s.closeAllConnections(); s.close(); } } };
}

module.exports = (run, U, must) => {
  run('edetabel server', '#test', async () => {
    const V = await vale(); try {
      const kysi = async (body, o = {}) => { const r = await fetch(V.url, body === undefined ? o : { method: 'POST', headers: { 'content-type': 'text/plain' }, body: typeof body == 'string' ? body : JSON.stringify(body), ...o }); return { s: r.status, h: r.headers, j: r.status == 204 ? null : await r.json() }; };
      let r = await kysi(); must(r.s == 200 && !Object.keys(r.j.mangijad).length && r.h.get('access-control-allow-origin') == '*', 'tühi tabel: ' + r.s);
      r = await kysi(undefined, { method: 'OPTIONS' }); must(r.s == 204 && /POST/.test(r.h.get('access-control-allow-methods')), 'OPTIONS: ' + r.s);
      const [a1, b1, c1] = ids(1, 0, 3), [d2] = ids(2, 0, 1);
      await kysi({ nimi: ' Torja ', tehtud: { 1: [a1, b1] }, punktid: { 1: 50 } }); r = await kysi({ nimi: 'TORJA', tehtud: { 1: [b1, c1], 2: [d2] }, punktid: { 1: 10, 2: 7 } });
      const t = r.j.mangijad.torja; must(r.s == 200 && t.nimi == 'Torja' && t.tehtud[1].join() == [a1, b1, c1].join() && t.tehtud[2].join() == d2 && t.punktid[1] == 50 && t.punktid[2] == 7, 'kaks seadet: ' + JSON.stringify(r.j));
      r = await kysi({ nimi: 'torja' }); must(r.j.mangijad.torja.tehtud[1].length == 3 && r.j.mangijad.torja.punktid[1] == 50, 'tühi saadetis võttis ära');
      // the same name from two devices at the same moment: nothing is lost
      await Promise.all(ids(4, 0, 6).map(id => kysi({ nimi: 'Boge', tehtud: { 4: [id] } }))); must(JSON.parse(V.h.get('boge')).tehtud[4].length == 6 && !V.muu.has('shitbox:tabel:lukk:boge'), 'korraga saatmine kaotas: ' + V.h.get('boge'));
      // only the missions of the game count, and points have a ceiling
      r = await kysi({ nimi: 'Õie Šuž 7', tehtud: { 1: ['<b>', 'x'.repeat(41), 5, 'valmis-tehtud', a1], 6: [a1], 2: 'abc', 4: Array.from({ length: 1500 }, (_, i) => 'm' + i) }, punktid: { 1: -5, 2: 'palju', 3: 1e12 }, muu: 1 }); const o = r.j.mangijad['õie šuž 7'];
      must(r.s == 200 && o.tehtud[1].join() == a1 && !o.tehtud[6] && !o.tehtud[2] && !o.tehtud[4].length && o.punktid[3] == 100000 && Object.keys(o.punktid).join() == '3' && !o.muu, 'halb sisu: ' + JSON.stringify(o));
      r = await kysi({ nimi: 'constructor', tehtud: { 1: [a1] } }); must(r.s == 200 && r.j.mangijad.constructor.nimi == 'constructor', 'nimi constructor');
      for (const b of [{ nimi: 'a' }, { nimi: '<b>x</b>' }, { nimi: 'kolmteist tähte' }, { nimi: 'ab_c' }, { nimi: 7 }, {}, 'null', '{"nimi":', '[1]']) { r = await kysi(b); must(r.s == 400, 'vigane läks läbi: ' + JSON.stringify(b) + ' ' + r.s); }
      r = await kysi({ nimi: 'Torja', muu: 'x'.repeat(70000) }); must(r.s == 413, 'liiga suur: ' + r.s);
      // one address: ten new names a day; the five friends and those already there do not count
      const siit = (nimi, ip) => kysi({ nimi }, { headers: { 'content-type': 'text/plain', 'x-forwarded-for': ip } });
      for (let i = 0; i < 10; i++) must((await siit('Vale ' + i, '1.2.3.4')).s == 200, 'uus nimi ' + i); r = await siit('Vale 10', '1.2.3.4'); must(r.s == 429 && r.j.mangijad.torja && !V.h.has('vale 10'), 'päevapiir: ' + r.s);
      must((await siit('Kak', '1.2.3.4')).s == 200 && (await siit('Vale 1', '1.2.3.4')).s == 200 && (await siit('Teine', '5.6.7.8')).s == 200, 'päevapiir peab liiga palju kinni'); must(![...V.muu.keys()].some(k => k.includes('1.2.3.4')), 'aadress jäi andmebaasi');
      // full: fifty places for others, the five friends always fit
      for (let i = 0; i < 60; i++) if ([...V.h.keys()].filter(k => !['torja', 'alx', 'boge', 'kak', 'kerb'].includes(k)).length < 50) V.h.set('m' + i, JSON.stringify({ nimi: 'M' + i }));
      r = await siit('Uus', '9.9.9.9'); must(r.s == 409 && !V.h.has('uus'), 'täis tabel: ' + r.s); for (const n of ['Alx', 'Kerb']) must((await siit(n, '9.9.9.9')).s == 200 && V.h.has(n.toLowerCase()), 'sõber ei mahu: ' + n); r = await siit('Torja', '9.9.9.9'); must(r.s == 200, 'vana mängija täis tabelis: ' + r.s);
      r = await kysi(undefined, { method: 'DELETE' }); must(r.s == 405, 'DELETE: ' + r.s);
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
      const posti = []; p.on('request', q => q.url().includes('/api/tabel') && q.method() == 'POST' && posti.push(q.postData()));
      V.h.set('alx', JSON.stringify({ nimi: 'Alx', tehtud: { 1: M.slice(1, 4).map(q => q[0]) } })); V.h.set('<img src=x>', JSON.stringify({ nimi: '<img src=x>' }));
      const ava = async q => { await p.evaluate(u => { Tabel.aadress = u; }, V.url); await p.tap(q); }, pea = () => p.textContent('#tabel h2'), tekst = () => p.textContent('#tabel');
      // a mission done before there is a name, from the pause menu: no key reaches the game while the board is up
      await p.evaluate(id => { localStorage.clear(); Tabel.tehtud(1, id); Tabel.tehtud(1, id); Tabel.tehtud(9, id); Tabel.tehtud(1, '<x>'); Tabel.punktid(1, 120); }, M[0][0]);
      await p.evaluate(() => { game.start(); game.step(1); }); await p.tap('#pauseB'); await ava('#paused .edetabel'); must(await pea() == 'Kes sa tabelis oled?', 'nime ei küsita: ' + await pea());
      await p.tap('#tabel input'); await p.keyboard.type('alx'); await p.keyboard.press('Escape'); must(!await p.$('#tabel') && await p.evaluate(() => game.S.mode == 'pause'), 'Esc ei pane kinni või mäng läks käima');
      await ava('#paused .edetabel'); await p.tap('#tabel input'); await p.keyboard.type('nm te'); must(await p.inputValue('#tabel input') == 'nm te' && await p.evaluate(() => game.S.mode == 'pause' && !Sound.muted), 'trükkimine läheb mängu');
      await p.fill('#tabel input', 'x'); await p.keyboard.press('Enter'); must(/2 kuni 12/.test(await tekst()), 'liiga lühike nimi läks läbi');
      must(await p.evaluate(() => document.querySelector('#tabel .viga').getBoundingClientRect().bottom <= document.querySelector('#tabel input').getBoundingClientRect().top + 1), 'põhjus on välja all');
      // a name that is on the board and new here is asked about, also from a button
      await p.tap('#tabel [data-k="nimi:Alx"]'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Kas see oled sina?'); await p.tap('#tabel [data-k=ei]');
      await p.fill('#tabel input', ' aLX '); await p.keyboard.press('Enter'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Kas see oled sina?'); must(/„Alx“ on juba tabelis/.test(await tekst()), 'ei küsi, kas see oled sina');
      await p.tap('#tabel [data-k=ei]'); await p.fill('#tabel input', 'Mari'); await p.tap('#tabel [type=submit]'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Kas see oled sina?'); must(/senised linnukesed lähevad nimele „Mari“/.test(await tekst()), 'senise tehtu kohta ei küsita'); await p.tap('#tabel [data-k=jah]'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Edetabel'); must(!V.h.has('mari'), 'saadeti kohe');
      // nothing goes up while the name is being chosen, nor the moment it is shut
      await p.tap('#tabel [data-k=vaheta]'); await p.waitForTimeout(6000); must(!posti.length && !V.h.has('mari'), 'saadeti nimelehel: ' + posti); await p.tap('#tabel [data-k=kinni]'); await p.waitForTimeout(1000); must(!posti.length, 'saadeti Kinni peale: ' + posti); await ava('#paused .edetabel');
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
      for (const f of ['index.html', 'level3.html', 'level4.html', 'eesti.html']) must(/tabel-kava\.js"><\/script>\s*<script src="tabel\.js"/.test(await p.evaluate(f => fetch(f).then(r => r.text()), f)), f + ': edetabel puudub');
    } finally { V.kinni(); }
  });

  // every name keeps what it has done: a changed name and a continued save carry nothing over
  run('edetabel nimed', '#test', async p => {
    const nimeks = async n => { await p.evaluate(() => Tabel.ava()); if (await p.$('#tabel [data-k=vaheta]')) await p.tap('#tabel [data-k=vaheta]'); await p.tap(`#tabel [data-k="nimi:${n}"]`); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent != 'Kes sa tabelis oled?'); if (await p.$('#tabel [data-k=jah]')) await p.tap('#tabel [data-k=jah]'); await p.waitForFunction(() => document.querySelector('#tabel h2').textContent == 'Edetabel'); await p.tap('#tabel [data-k=kinni]'); };
    const kirjas = async () => { await p.waitForTimeout(1200); return p.evaluate(() => { const d = JSON.parse(localStorage.getItem('shitbox.tabel')), o = {}; for (const [k, v] of Object.entries(d.nimed)) o[k] = `${(v.tehtud[1] || []).slice().sort().join()} ${v.punktid[1] || 0}`; return o; }); };
    const on = async (mis, ootus) => { const k = await kirjas(); must(JSON.stringify(k) == JSON.stringify(ootus), mis + ': ' + JSON.stringify(k)); };
    await p.evaluate(() => { localStorage.clear(); game.setWho('boge'); game.start(true); game.step(.3); game.did('leia'); game.did('ohver'); });
    // a wrong first tap is put right: nothing has moved yet
    await p.evaluate(() => Tabel.ava()); await p.tap('#tabel [data-k="nimi:Alx"]'); await p.tap('#tabel [data-k=ei]'); await p.tap('#tabel [data-k=kinni]');
    await nimeks('Torja'); await on('enne nime tehtu', { torja: 'leia,ohver 500' });
    await nimeks('Alx'); await on('nime vahetus', { torja: 'leia,ohver 500', alx: ' 0' });
    // the same running game under the new name: only what is done from now on
    await p.evaluate(() => { game.S.mode = 'play'; game.did('hiis'); game.save(); }); await on('sama mäng, uus nimi', { torja: 'leia,ohver 500', alx: 'hiis 250' });
    // Torja continues the game Alx played last, then Alx one that Torja played
    await nimeks('Torja'); await p.evaluate(() => { game.S.mode = 'menu'; game.cont(); game.step(.3); }); await on('teise salvestus', { torja: 'leia,ohver 500', alx: 'hiis 250' });
    await p.evaluate(() => { game.did('kutsu'); game.save(); }); await nimeks('Alx'); await p.evaluate(() => { game.S.mode = 'menu'; game.cont(); game.step(.3); }); await on('teise salvestus 2', { torja: 'kutsu,leia,ohver 500', alx: 'hiis 250' });
    // done again for real counts for who plays
    await p.evaluate(() => { game.S.mode = 'menu'; game.start(true); game.step(.3); game.did('leia'); game.did('ohver'); }); await on('uuesti tehtud', { torja: 'kutsu,leia,ohver 500', alx: 'hiis,leia,ohver 500' });
    // a game saved before the board was there belongs to the first name, whoever continues it
    await p.evaluate(() => { game.S.done.kalev = 1; game.S.score = 4000; game.save(); const s = JSON.parse(localStorage.getItem('shitbox.save')); delete s.S.tk; localStorage.setItem('shitbox.save', JSON.stringify(s)); game.S.mode = 'menu'; game.cont(); game.step(.3); });
    await on('vana salvestus', { torja: 'kalev,kutsu,leia,ohver 4000', alx: 'hiis,leia,ohver 500' });
    await p.evaluate(() => game.did('planks')); await on('vana salvestus, edasi mängides', { torja: 'kalev,kutsu,leia,ohver 4000', alx: 'hiis,leia,ohver,planks 500' });
  });
};
