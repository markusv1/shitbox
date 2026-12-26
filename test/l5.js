// The missions of level 5 (l5/ules/) played from start to end by their own buttons; in the middle of every step "Olen kinni" twice, then closed and continued. How each one is played is in test/l5/<id>.js:
// module.exports = { who: 'kerb', mang: () => ({ <stepId>: async (T, G) => { ... } }) }. A step's player is interrupted after a few presses and run again after continuing, so it plays on from wherever the step is.
// node test/kontroll.js "missioon parnu_pakime"   one mission. The missions need the whole country's map: it is taken from l5/koik/ (not in git) or from the address in ANDMED.
// Without it they are skipped and said so, and only every step's mark, words and buttons are tried.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), root = path.join(__dirname, '..');

// what a player of a step can do, in the page
const ABI = () => {
  const G = game, STOP = { stop: 1 }, paus = () => new Promise(r => setTimeout(r, 15));
  const T = window.T = {
    STOP, eelarve: Infinity, vajutusi: 0,
    opts: () => G.opts().filter(o => o && !o.jahtub),
    leia: q => T.opts().find(o => q instanceof RegExp ? q.test(o.id) || q.test(o.label) : o.id == q),
    // presses the first button whose id is q, or whose id or words match it
    vajuta(q) { const o = T.leia(q); if (!o) return false; if (T.eelarve-- <= 0) throw STOP; T.vajutusi++; o.fn(); G.step(.05); return true; },
    async oota(sek, kuni) { for (let n = 0; n < sek * 10; n++) { if (kuni?.()) return true; G.step(.1); if (n % 3 == 0) await paus(); } return !!kuni?.(); },
    kaugus: (x, z) => Math.hypot(G.P.p.x - x, G.P.p.z - z),
    // there without walking: the tiles and places are waited for
    async mine(x, z, y) { if (G.P.car) G.autost(); await G.mine(x, z, 0, { near: true }); G.P.p.set(x, G.W.support(x, z, y ?? G.W.ground(x, z) + 2.5), z); G.P.v.set(0, 0, 0); await T.oota(1); },
    async margile(r = 1.5) { const m = G.G.looMark(); if (!m) return false; if (T.kaugus(m[0], m[2]) > r) await T.mine(m[0], m[2], G.W.tuba ? m[1] - 1.5 : undefined); return true; },
    // walks with the keys, as a player would; true when within r
    async kond(x, z, r = 1.2, sek = 40) { for (let n = 0; n < sek * 5; n++) { if (T.kaugus(x, z) < r) { G.key.KeyW = false; return true; } G.cv.yaw = Math.atan2(x - G.P.p.x, z - G.P.p.z); G.cv.free = 1; G.key.KeyW = true; G.step(.2); if (n % 3 == 0) await paus(); } G.key.KeyW = false; return false; },
    async hoia(klahv, sek) { G.key[klahv] = true; await T.oota(sek); G.key[klahv] = false; }
  };
};

module.exports = (run, U, must) => {
  const D = path.join(root, 'l5', 'ules'), M = path.join(__dirname, 'l5'); if (!fs.existsSync(D)) return;
  const andmed = process.env.ANDMED || (fs.existsSync(path.join(root, 'l5', 'koik', 'indeks.json')) ? 'l5/koik/' : ''), leht = U + 'eesti.html' + (andmed ? '?andmed=' + andmed : '') + '#test', koik = fs.readdirSync(D).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
  execFileSync(process.execPath, [path.join(root, 'tools', 'l4', 'nimekiri.js'), 'l5'], { stdio: 'pipe' });
  run('level 5 iga sammu märk', '', async p => { await p.goto(leht); await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.waitForFunction(() => window.game); const r = await p.evaluate(async koik => { const G = game, o = []; G.setWho('habe'); await G.start(); G.step(.5); for (const id of koik) { const u = G.W.ules[id]; if (!u) { o.push(id + ' ei registreeru'); continue; } try { const d = await G.alustaLugu(u.lugu || u.id, 0, false, u.id); for (let i = 0; i < d.sammud.length; i++) { G.S.lugu.i = i; const q = d.sammud[i]; for (const f of ['mark', 'todo', 'opts']) try { q[f]?.(f == 'opts' ? [] : undefined); } catch (e) { if (e instanceof ReferenceError) o.push(`${id} ${q.id} ${f}: ${e.message}`); } } } catch (e) { o.push(`${id} alustus: ${e.message.slice(0, 80)}`); } try { await G.G.ules.jata(); } catch { } G.S.lugu = null; G.lugu.def = null; } return o.join('; '); }, koik); must(!r, r); }, false);
  const maal = id => andmed || id.startsWith('rapla_'); // Rapla's missions lie in the pilot's own map
  if (!andmed) { const n = koik.filter(id => !maal(id)).length; if (n) console.log(`vahele jäetud: ${n} level 5 ülesannet, riigi kaarti pole (l5/koik või ANDMED)`); }
  for (const id of koik.filter(maal)) run('level 5 missioon ' + id, '', async p => {
    must(fs.existsSync(path.join(M, id + '.js')), `pole faili test/l5/${id}.js`); const K = require(path.join(M, id + '.js'));
    const ava = async () => { await p.goto('about:blank'); await p.goto(leht); await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.waitForFunction(() => window.game); await p.evaluate(ABI); await p.evaluate(`window.MANG = (${K.mang.toString()})()`); };
    const jatka = async () => { await p.evaluate(() => game.save()); await ava(); await p.evaluate(async () => { await document.getElementById('jatka').onclick(); await T.oota(4); }); };
    const vead = async kus => { const v = await p.evaluate(() => game.vead.join('; ')); must(!v, `${kus}: ${v}`); };
    p.setDefaultTimeout(600000); await ava();
    let r = await p.evaluate(async ([id, who]) => { localStorage.removeItem('shitbox.save'); const G = game, u = G.W.ules[id]; if (!u) return 'ülesanne ei registreeru'; G.setWho(u.who || who); await G.start(); await T.oota(1); if (!G.W.olemas.has(Math.floor(u.koht[0] / 256) * 4096 + Math.floor(u.koht[2] / 256))) return 'kaart puudub alguskohas: tee l5/koik/';
      if (u.toas) { const [kes, tuba] = u.toas.split(':'); await T.mine(u.koht[0], u.koht[2]); if (G.W.meta.kohad.some(m => m.id == kes)) await G.koht(kes, tuba); else await G.sisse(+kes, { n: +tuba || 0 }); if (u.ruumis) { const q = G.G.koht(G.sees, u.ruumis[0], u.ruumis[1]); G.P.p.set(q.x, G.support(q.x, q.z, G.W.tuba.y + (u.ruumis[2] || 0) + .4), q.z); } } else await T.mine(u.koht[0], u.koht[2], u.koht[1] ? u.koht[1] + 1 : undefined);
      await T.oota(8, () => T.leia('ules_' + id)); if (u.nupp) { if (!T.vajuta('ules_' + id)) return 'alguse juures pole nuppu: ' + T.opts().map(o => o.label); if (u.kysi) document.querySelector('#inv button').click(); } else await G.G.ules.alusta(id);
      await T.oota(30, () => G.S.lugu); return G.S.lugu?.ules == id ? G.lugu.def.sammud.map(s => s.id) : 'ei alga'; }, [id, K.who || 'kerb']);
    must(Array.isArray(r), r); const sammud = r;
    for (let i = 0; i < sammud.length; i++) {
      const s = await p.evaluate(() => game.S.lugu ? { i: game.S.lugu.i, todo: !!game.lugu.nyyd.todo?.(), arvud: JSON.stringify(game.S.lugu) == JSON.stringify(JSON.parse(JSON.stringify(game.S.lugu))) } : null); if (!s) break; if (s.i > i) continue; const nimi = sammud[s.i]; must(s.todo, `${nimi}: pole ülesande teksti`); must(s.arvud, `${nimi}: S.lugu pole puhas JSON`);
      const mang = katkesta => p.evaluate(async ([nimi, i, katkesta]) => { const G = game, f = MANG[nimi] || MANG['*']; if (!f) return `pole mängijat sammule ${nimi}`; T.eelarve = katkesta ? 2 : Infinity; const t0 = G.S.t; try { while (G.S.lugu?.i === i && G.S.t - t0 < 400) { await f(T, G); await T.oota(.3); if (katkesta && T.eelarve <= 0) break; } } catch (e) { if (e !== T.STOP) return `${nimi}: ${e.stack?.split('\n').slice(0, 3).join(' | ') || e}`; } if (!katkesta && G.S.lugu?.i === i) return `${nimi}: ei saa edasi. todo: ${G.lugu.nyyd.todo?.()} | nupud: ${T.opts().map(o => o.label)} | mark: ${JSON.stringify(G.G.looMark())} | kus: ${G.P.p.toArray().map(v => v.toFixed(1))}`; return true; }, [nimi, s.i, katkesta]);
      r = await mang(true); must(r === true, r); await vead(nimi);
      r = await p.evaluate(async i => { const vana = game.lugu.def; for (let n = 0; n < 2 && game.S.lugu; n++) { let valmis = 0; document.getElementById('kinni').onclick().then(() => valmis = 1); await T.oota(20, () => valmis); await T.oota(3); } const S = game.S.lugu; if (S && game.lugu.def === vana) return 'Olen kinni ei alusta sammu uuesti'; if (S && S.i < i) return `jätkab sammust ${S.i}`; if (S && !T.opts().length && !game.G.looMark()) return 'pole nuppu ega noolt'; return true; }, s.i); must(r === true, `${nimi} pärast "Olen kinni": ${r}`); await vead(nimi + ' pärast "Olen kinni"'); await jatka();
      r = await p.evaluate(([id, i]) => { const S = game.S; if (!S.lugu) return S.tehtud[id] ? true : 'lugu kadus pärast jätkamist'; if (S.lugu.ules != id || S.lugu.i < i) return `jätkab sammust ${S.lugu.i}`; return true; }, [id, s.i]); must(r === true, `${nimi}: ${r}`);
      r = await mang(false); must(r === true, r); await vead(nimi);
    }
    r = await p.evaluate(async id => { const G = game; await T.oota(20, () => !G.S.lugu); if (G.S.lugu) return 'lugu ei lõpe'; if (G.S.tehtud[id] != 1) return 'pole tehtud'; await T.oota(3); if (G.autod.some(c => c.oma)) return 'auto jäi loo omaks'; const liigub = async () => { if (G.P.car || G.P.sc) return !!G.P.car || 'jäi poosi'; for (let a = 0; a < 4; a++) { const b = G.P.p.clone(); G.cv.yaw = a * Math.PI / 2; G.key.KeyW = true; await T.oota(1.6); G.key.KeyW = false; if (G.P.p.distanceTo(b) > .8) return true; } return 'ei saa liikuda'; }; let q = await liigub(); if (q !== true) return 'pärast lõppu: ' + q; G.save(); await G.G.ules.alusta(id); await T.oota(30, () => G.S.lugu); if (!G.S.lugu) return 'teist korda ei alga'; await T.oota(3); await G.G.ules.jata(); await T.oota(5); if (G.S.lugu || G.lugu.def) return 'pooleli ei jää'; if (G.autod.some(c => c.oma)) return 'auto jäi loo omaks'; q = await liigub(); return q === true || 'pärast pooleli jätmist: ' + q; }, id); must(r === true, r); await vead('lõpp');
  }, false);
};
