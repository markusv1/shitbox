// Level 3, guidance: the arrow to the next task (#suund, a button: tap it for another one), the task list, the message when something is done, and friends who nag.
// S.siht: id of the task the arrow leads to, S.kasi: 1 when the player picked it himself. Nothing else is saved
const Juht3 = G => {
  const { W, P, clamp, wrap, pick } = G, $ = i => document.getElementById(i), el = (t, id, cls, to) => { const e = document.createElement(t); if (id) e.id = id; e.className = cls; to.append(e); return e; };
  const st = document.createElement('style'); st.textContent = `#suund{left:50%;top:10px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;pointer-events:auto;border:0;border-radius:22px;background:#2b2018d9;color:#fff6df;padding:5px 15px 5px 10px;min-height:46px;max-width:300px;text-align:left;text-shadow:none;z-index:3}#suund i{flex:none;width:26px;height:30px;background:#ffd23f;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%)}#suund span{overflow:hidden}#suund b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 17px/1.15 "Lilita One","Arial Black",sans-serif;color:#ffd23f}#suund em{font-style:normal;color:#fff6df;margin-left:7px}#suund small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:1.2}#suund.vaike i{background:#a9ef8f}#suund.vaike b,#lipud .vaike{color:#a9ef8f}#suund.uus{animation:suu .45s 2}@keyframes suu{50%{transform:translateX(-50%) scale(1.12)}}.kino #suund{display:none}#lipud .siht{font-size:20px}
#todoB{white-space:nowrap}#todoBox li[data-q]{pointer-events:auto;cursor:pointer;touch-action:manipulation}#todoBox .siht{background:#ffd23f;border-radius:4px;margin:1px -6px;padding-left:6px;padding-right:6px;font-weight:700}#todoBox .siht::before{content:"➤ "}#todoBox li.teht{color:#2f6b2a;opacity:.85}#todoBox li.teht::before{content:"✓ "}#todoBox li.teht p,#todoBox .siht p{display:inline}#todoBox .oota{opacity:.6}#todoBox .hd.niisama{color:#3c7a2a;padding-top:4px;font-size:.95em;border-top:1px solid #33261b33;margin-top:3px}#todoBox .veel{opacity:.6}
#tehtud{left:50%;top:27%;transform:translate(-50%,0);width:min(94vw,900px);text-align:center;font:400 clamp(34px,6.4vw,76px)/1 "Lilita One","Arial Black",sans-serif;color:#ffd23f;-webkit-text-stroke:1.5px #14213f;z-index:5;animation:teh .3s}#tehtud small{display:block;font-size:.42em;color:#a9ef8f;margin-bottom:5px;-webkit-text-stroke:0}@keyframes teh{from{transform:translate(-50%,0) scale(.5);opacity:0}}.kino #tehtud{display:none}
@media(max-width:700px){#suund{left:10px;top:8px;transform:none;max-width:calc(100vw - 124px)}@keyframes suu{50%{transform:scale(1.07)}}#fx{top:58px!important;font-size:16px!important;height:24px}#toasts{top:84px!important}#tehtud{top:36%}body:has(#tehtud:not([hidden])) #todoBox{opacity:.12}}
@media(min-width:701px) and (max-height:500px){.touch #suund{left:12px;top:8px;transform:none;max-width:292px}@keyframes suu{50%{transform:scale(1.07)}}.touch #fx{left:438px;top:20px!important;font-size:16px!important}.touch #tehtud{top:31%}body:has(#tehtud:not([hidden])) #todoBox{opacity:.12}.touch #todoBox .hd.niisama{padding-top:1px;margin-top:1px}.touch #todoBox .siht{margin:0 -6px}.touch #todoBox li{padding:0}}#todoBox{transition:opacity .3s}@media(prefers-reduced-motion:reduce){#suund.uus,#tehtud{animation:none}}`; document.head.append(st);
  const nupp = $('suund'), nool = nupp.querySelector('i'), txt = nupp.querySelector('span'), silt = el('div', 'tehtud', 'hud', document.body); silt.hidden = true; silt.setAttribute('aria-live', 'polite');

  // ---------- what the friends say. ESM: the first hint about a task, everybody in his own words; NURIN: nagging, louder each time; LISA: what he adds
  const ESM = {
    greg: { habe: 'Gregg on pagasnikus, lase välja', kerb: 'kle Grego on ikka pagasnikus', euro: 'Geg on pagasnikus, ta maksis bensu', vargas: 'kus Gergor on, pagasnikus v', boge: 'patsient on pagasnikus, lase välja' },
    toru0: { habe: 'shotid on autos, peida viin ära', kerb: 'viin jäi autosse, peida ära', euro: 'Laudur on autos, peida enne kui keegi joob', vargas: 'ära mulle ütle kuhu sa viina peidad', boge: 'viin on rohi, too autost', geg: 'ma lamasin viina kõrval, see on autos' },
    loke0: { habe: 'vii puid jääle, see on trenn', kerb: 'suits on, tuld pole, vii puid jääle', euro: 'puud on tasuta, vii jääle', vargas: 'jää on külm, tee talle tuli', boge: 'too puid, ma teen jääle tule', geg: 'mu varbad on jääs, vii puid jääle' },
    inglid0: { habe: 'lihas tahab leili, kutsu kõik sauna', kerb: 'saun on kuum, kutsu kõik lavale', euro: 'küte maksab, kutsu kõik sauna', vargas: 'kumb uks saun on, lähme', boge: 'saun ravib kõike, kutsu rahvas', geg: 'pagasnikus oli külm, lähme sauna' },
    naaber0: { habe: 'mul on igav, lase naabri kella', kerb: 'naaber magab, helista kella', euro: 'naabril on kallis kell, proovi järgi', vargas: 'kas naaber on kodus, helista', boge: 'kontrolli naabri kuulmist, lase kella', geg: 'helista naabri kella, ma juba jooksen' },
    koer1: { habe: 'sel koeral on hea karv, tee pai', kerb: 'see koer tahab pai', euro: 'pai on tasuta, tee koerale', vargas: 'suur kass tuli, tee pai', boge: 'koer on terve, tee pai', geg: 'koer teab mu nime, tee talle pai' }
  }, NURIN = {
    greg: ['pagasnik karjub', 'kle Geg külmub sinna kinni', 'PAGASNIK LAHTI, RAISK'], toru0: ['viin on ikka autos', 'keegi joob su viina ära', 'VIIN AUTOST ÄRA'], toru1: ['vihmaveetoru on maja nurgal', 'mis sa hoiad, topi torusse', 'VIIN TORUSSE'], toru3: ['viin on torus, raputa', 'toru on täis, kurk on kuiv', 'RAPUTA SEDA TORU'],
    loke0: ['puuriit on maja küljes', 'jää ei hakka ise põlema', 'PUUD JÄÄLE, RAISK'], loke1: ['pane jää peal tuli põlema', 'puud ootavad tikku', 'PANE PÕLEMA'], loke2: ['tule ääres on vaba koht', 'istu maha, doktor', 'ISTU, RAISK'], loke3: ['Boge magab jää peal, too tekk', 'tekk on diivani peal', 'BOGE JÄÄTUB, TOO TEKK'],
    inglid0: ['saun on kuum, kutsu rahvas', 'kes meid sauna kutsub', 'KÕIK SAUNA'], inglid1: ['viska leili', 'keris ootab', 'LEILI, RAISK'], inglid2: ['jookse lumme', 'me jahtume siin', 'LUMME KOHE'],
    naaber0: ['naabri kell on aia taga', 'helista juba, mul on igav', 'HELISTA SEDA KELLA'], naaber1: ['viska naabri aknasse lumepall', 'lund on, naaber on, aken on', 'VISKA SEE PALL'], naaber2: ['ehita naabri ukse ette lumememm', 'naabri uks on nii tühi', 'LUMEMEMM, KOHE'], naaber3: ['laula naabrile midagi', 'naaber ootab kontserti', 'LAULA, RAISK'],
    koer0: ['keegi hingeldab õues', 'mine vaata kes seal hingeldab', 'KES SEAL HINGELDAB'], koer1: ['koer vaatab sind', 'see koer on nagu diivan, katsu', 'PAI KOERALE'], kala1: ['keegi peab seda kala tirima', 'ilma kalata me koju ei lähe', 'KALA SEINAST LAHTI'], kala2: ['opel ootab', 'kõigil on tagumik külm, tule', 'AUTOSSE']
  }, LISA = { habe: ['lihas jahtub', 'mul jäi seeria pooleli'], kerb: ['ma suitsetan seni', 'mu habe on jääs'], euro: ['aeg on raha', 'ma võtan tunnitasu'], vargas: ['mis me tegimegi', 'mulle ka üks'], boge: ['diagnoos: laisk', 'ma kirjutan sulle saatelehe'], geg: ['mind ei kuula keegi', 'ma lähen pagasnikku tagasi'] };
  const TEHTUD = { greg: 'Geg on väljas', toru: 'viin on käes', loke: () => G.who == 'boge' ? 'magasid jää peal' : 'Boge magab tule ääres', inglid: 'lumeinglid on tehtud', naaber: 'naaber on võitnud', koer: 'koer on sõber' };

  // ---------- where to stand for a task: [x, z, name]. A mark can be inside a wall or the car, so the main ones have their own places and the rest are moved out
  const s = id => G.S[id], osa = id => G.osad.find(q => q.id == id), main = () => G.osad.filter(q => !q.lopp && !q.vaike), vaikesed = () => G.osad.filter(q => q.vaike), lopp = () => G.osad.find(q => q.lopp), oma = () => G.who == 'boge';
  const vaba = (x, z) => { for (const [x0, x1, z0, z1] of W.SOLID) if (x > x0 && x < x1 && z > z0 && z < z1) { const l = [[x - x0, x0 - .2, z], [x1 - x, x1 + .2, z], [z - z0, x, z0 - .2], [z1 - z, x, z1 + .2]].sort((a, b) => a[0] - b[0])[0]; return [l[1], l[2]]; } return [x, z]; };
  const SEIS = {
    greg: () => { const q = G.loc(0, -2.9); return [q.x, q.z]; }, toru: () => s('toru').k == 0 && G.S.hand == 'laua' && [W.pipe.stand.x, W.pipe.stand.z],
    loke: () => { const q = s('loke'), h = G.S.hand; return q.k == 0 && (h != 'halg' || q.h + q.n < 3 && Math.hypot(P.p.x + 9.2, P.p.z) < 4) ? [-9.3, 0, 'PUUD'] : q.k == 3 && h != 'tekk' ? [-5.4, 0] : q.k == 3 ? [W.fireAt.x + 2.9, W.fireAt.z] : [W.fireAt.x + 1.4, W.fireAt.z]; },
    inglid: () => s('inglid').k == 0 ? [4.6, 1.2] : s('inglid').k == 1 && [4.6, -1.5], naaber: () => { const R = osa('naaber').R; return R && R.n < 3 ? [-19.5, 2, 'PEITU'] : [[-30.9, 1.8], [-27, 0], [-27.8, 1], [-27, 1]][Math.min(3, s('naaber').k)]; }, kala: () => s('kala').k == 1 && [W.fish.x, 5.4]
  };
  const koht = q => { const k = q.mark?.(), t = SEIS[q.id]?.(); if (t && k) return [t[0], t[1], t[2] || k[3]]; if (k) return [...(W.room(k[0], k[2]) == 'out' ? vaba(k[0], k[2]) : [k[0], k[2]]), k[3]]; if (q.id == 'koer') return [...vaba(q.d.p.x, q.d.p.z), 'KES HINGELDAB']; return null; };
  function tee(ax, az, bx, bz) { // how to walk there: the next point and the length of the whole way
    let x = ax, z = az, l = 0, n = null; if (W.room(x, z) == 'out' && (W.room(bx, bz) == 'out' || Math.min(Math.abs(x + 1.9), Math.abs(x - 4.7)) > .9)) [x, z] = vaba(x, z);
    for (let i = 0; i < 14; i++) { const [u, v] = W.next(x, z, bx, bz), end = Math.hypot(u - bx, v - bz) < .05; l += Math.hypot(u - x, v - z); x = u; z = v; if (!n && (end || Math.hypot(u - ax, v - az) > .5)) n = [u, v]; if (end) break; } return [n || [bx, bz], l];
  }

  // ---------- which one. It stays until it is done or has to wait; only a thing the player has begun himself (wood in the arms, everybody in the sauna) comes before it
  const ootab = q => q.id == 'loke' && !oma() && [1, 2].includes(s('loke').k) || q.id == 'koer' && !s('koer').k || q.id == 'toru' && s('toru').k == 2;
  const pooleli = q => ({ inglid: () => s('inglid').k > 0, loke: () => G.S.hand == 'halg' || G.S.hand == 'tekk', toru: () => !s('toru').k && G.S.hand == 'laua', naaber: () => !!osa('naaber').R })[q.id]?.();
  const teha = q => q && !s(q.id).ok && !!koht(q), kaugus = q => { const k = koht(q); return tee(P.p.x, P.p.z, k[0], k[1])[1]; }, lahim = l => l.map(q => [kaugus(q), q]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  function vali() {
    const f = lopp(); if (f.on()) { G.S.kasi = 0; return G.S.siht = f.id, teha(f) ? f : null; } const q = osa(G.S.siht), ok = teha(q) && !q.lopp; if (ok && G.S.kasi) return q; G.S.kasi = 0; if (!s('greg').ok) return G.S.siht = 'greg', osa('greg');
    const l = main().filter(teha), p = l.filter(pooleli), uus = ok && !q.vaike && !ootab(q) && (!p.length || p.includes(q)) ? q : p[0] || lahim(l.filter(q => !ootab(q)))[0] || (ok && !q.vaike ? q : lahim(l)[0]); G.S.siht = uus?.id || ''; return uus;
  }
  function votta(id) { const q = osa(id); if (!q || lopp().on() || s(id).ok) return; if (!koht(q)) return G.toast(q.todo()); G.S.siht = id; G.S.kasi = 1; G.fx('pick'); nimekiri(); }
  function jargmine() { if (nupp.hidden || lopp().on()) return; const l = [...main().filter(teha), ...lahim(vaikesed().filter(teha)).slice(0, 3)], i = l.findIndex(q => q.id == G.S.siht); if (l.length > 1) votta(l[(i + 1) % l.length].id); }
  nupp.addEventListener('click', () => { nupp.blur(); jargmine(); }); addEventListener('keydown', e => { if (e.code == 'KeyG' && !e.repeat && G.S.mode == 'play') jargmine(); }); $('todoMain').addEventListener('click', e => { const li = e.target.closest('[data-q]'); if (li) votta(li.dataset.q); });

  // ---------- the list. When it does not fit, the finished ones go on one line, then away, then fewer of the others
  let votiV = '', lahedal = [], lahT = 0; const puhas = t => String(t || '').replace(/[&<]/g, c => c == '&' ? '&amp;' : '&lt;'), oli = q => { const t = TEHTUD[q.id]; return typeof t == 'function' ? t() : t || q.nimi || q.todo(); };
  const ASTE = [[0, 9, 3], [1, 9, 3], [1, 9, 2], [2, 9, 2], [2, 9, 1], [2, 4, 1], [2, 3, 1], [2, 2, 1], [2, 2, 0], [2, 1, 0]]; // finished: 0 a line each, 1 on one line, 2 none; how many others; how many small ones
  function read(i) {
    const tase = ASTE[i][0], f = lopp(), a = main(), v = vaikesed(), siht = G.S.siht, rida = (q, c = '') => `<li data-q="${q.id}" class="${q.id == siht ? 'siht' : c}"><p>${puhas(q.todo())}</p></li>`, teht = l => tase > 1 || !l.length ? '' : tase ? `<li class="teht"><p>${l.map(q => puhas(oli(q))).join(', ')}</p></li>` : l.map(q => `<li class="teht"><p>${puhas(oli(q))}</p></li>`).join(''), veel = n => n > 0 ? `<li class="veel"><p>ja veel ${n}</p></li>` : '';
    if (f.on()) return `<li class="hd">Aeg koju minna</li>` + rida(f); const all = a.filter(q => !s(q.id).ok), muud = all.filter(q => q.id != siht).sort((x, y) => !!ootab(x) - !!ootab(y)), n = muud.length <= ASTE[i][1] + 1 ? 9 : ASTE[i][1], m = ASTE[i][2], minu = v.find(q => q.id == siht), vl = lahedal.filter(q => !s(q.id).ok && q.id != siht).slice(0, m - !!minu), nyyd = all.find(q => q.id == siht), vt = v.filter(q => s(q.id).ok);
    return `<li class="hd">Võru saun<span>tehtud ${a.length - all.length}/${a.length}</span></li>` + teht(a.filter(q => s(q.id).ok)) + (nyyd ? rida(nyyd) : '') + muud.slice(0, n).map(q => rida(q, ootab(q) ? 'oota' : '')).join('') + veel(muud.length - n) + (v.length ? `<li class="hd niisama">niisama ${vt.length}/${v.length}</li>` + (minu ? rida(minu) : '') + vl.map(q => rida(q)).join('') + (!tase && vt.length ? `<li class="teht"><p>${vt.map(q => puhas(q.nimi)).join(', ')}</p></li>` : '') : '');
  }
  function nimekiri() {
    const box = $('todoBox'), h0 = read(0), v = h0 + innerWidth + 'x' + innerHeight + $('todo').className + document.body.className; if (v === votiV) return; votiV = v; const nr = `Ülesanded ${main().filter(q => s(q.id).ok).length}/${main().length}`; if ($('todoB').textContent != nr) $('todoB').textContent = nr; for (let i = 0; i < ASTE.length; i++) { const h = i ? read(i) : h0; $('todoMain').innerHTML = h; if (!box.clientHeight || box.scrollHeight <= box.clientHeight + 1) break; }
  }

  // ---------- done: a big message, then somebody says what is next. Nothing useful for 40 seconds: he nags
  const TYHI = () => ({ ok: new Set(G.osad.filter(q => s(q.id)?.ok).map(q => q.id)), seis: seis(), siht: G.S.siht, jouda: 0, vahe: 40, n: 0, parim: 1e9, vihje: 0, silt: 0, jarg: [], S: G.S }), seis = () => G.osad.map(q => q.vaike ? `${s(q.id).k}|${s(q.id).ok}|${s(q.id).n}` : JSON.stringify(s(q.id))).join(); let M = null, naitab = 0, nurk = 0, kohal = false, viimane = '', sT = 0;
  const kes = () => { const r = W.room(P.p.x, P.p.z), l = (lopp().on() ? G.crew.filter(g => !g.own) : G.vabad()).filter(g => g.p.distanceTo(P.p) < 15 && (W.room(g.p.x, g.p.z) == r || r == 'out' && g.p.distanceTo(P.p) < 6)).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p)); return l.find(g => g.id != viimane) || l[0] || P; };
  const voti = q => q.id == 'toru' ? s('toru').k == 3 ? 'toru3' : G.S.hand == 'laua' ? 'toru1' : 'toru0' : q.id == 'greg' ? 'greg' : q.id + Math.min(3, s(q.id).k);
  function utle(q, n) { // n: 0 a hint, 1, 2, 3 nagging
    const g = kes(), id = g === P ? G.who : g.id, k = voti(q), a = NURIN[k]; viimane = id; let t; if (!a) t = n > 2 ? q.todo().toUpperCase() : ['', 'kle, ', 'noh, '][n] + q.todo(); else t = !n ? g !== P && ESM[k]?.[id] || a[0] : a[Math.min(n, 3) - 1]; G.say(g, t, 3.2); if (n > 1 && g !== P) G.hiljem(3.4, () => { if (!g.own && !P.sc) G.say(g, pick(LISA[id]), 2.2); }); return t;
  }
  function tick(dt) {
    if (G.S.mode != 'play') { silt.hidden = true; return; } if (!M || M.S !== G.S) { M = TYHI(); naitab = 0; silt.hidden = true; lahT = 0; lahedal = []; }
    const kinni = !!P.sc || !!G.cine; if ((lahT -= dt) < 0) { lahT = 4; lahedal = lahim(vaikesed().filter(teha)); } const q = vali(), k = q && koht(q);
    for (const o of G.osad) if (s(o.id).ok && !M.ok.has(o.id)) { M.ok.add(o.id); if (!o.vaike && !o.lopp) { M.jarg.push(o); M.silt = .7; } }
    if (naitab > 0 && (naitab -= dt) <= 0) silt.hidden = true; if (M.jarg.length && !G.cine && naitab <= 0 && (M.silt -= dt) <= 0) { const o = M.jarg.shift(), a = main(); silt.innerHTML = `<small>✓ TEHTUD ${a.filter(q => s(q.id).ok).length}/${a.length}</small>${oli(o).toUpperCase()}`; silt.hidden = false; naitab = 3.4; M.vihje = M.vihje || 3.6; }
    if ((sT -= dt) < 0) { sT = .5; const n = seis(); if (n !== M.seis) { M.seis = n; M.jouda = M.n = 0; } }
    // the arrow
    nupp.hidden = !k || kinni; let d = 1e9; if (k) {
      const [n, l] = tee(P.p.x, P.p.z, k[0], k[1]); d = l; kohal = l < (kohal ? 2.4 : 1.6); const a = kohal ? Math.PI : wrap(G.cv.yaw - Math.atan2(n[0] - P.p.x, n[1] - P.p.z)); nurk += wrap(a - nurk) * Math.min(1, dt * 10); nool.style.transform = `rotate(${nurk.toFixed(3)}rad)`;
      const h = `<b>${puhas(k[2])}<em>${kohal ? 'siin' : Math.max(2, Math.round(l)) + ' m'}</em></b><small>${puhas(q.todo())}</small>`; if (nupp.h != h) txt.innerHTML = nupp.h = h; nupp.classList.toggle('vaike', !!q.vaike);
    }
    if (G.S.siht != M.siht) { if (q && M.siht && !G.S.kasi && !pooleli(q) && !M.vihje) M.vihje = 2.5; M.siht = G.S.siht; M.parim = d; M.jouda = M.n = 0; nupp.classList.remove('uus'); void nupp.offsetWidth; nupp.classList.add('uus'); }
    M.vahe += dt; if (kinni || !q) { M.jouda = 0; return; } if (d < M.parim - 5) { M.parim = d; M.jouda = 0; } M.jouda += dt;
    const vait = !G.says.some(x => G.crew.includes(x.o) || x.o === P), rahu = !G.osad.some(o => o.quiet?.()); if (M.vihje > 0) { if (!M.jarg.length && !q.lopp) { M.vihje -= dt; if (M.vihje <= 0) { if (rahu && (vait || (M.oota = (M.oota || 0) + dt) > 7)) { M.vihje = M.oota = M.jouda = 0; if (!G.S.kasi) M.lause = utle(q, 0); } else M.vihje = .001; } } }
    else if (M.jouda > 40 && M.vahe > 40 && rahu && vait && !(ootab(q) && q.id != 'koer')) { M.n = M.n % 3 + 1; M.jouda = M.vahe = 0; M.parim = d; M.lause = utle(q, M.n); }
  }

  // ---------- signs in the world: all main tasks as before, small ones only when near, two at most, and never on top of anything
  let ees = [], eT = 0; const lipud = () => [...main(), lopp(), ...vaikesed().filter(q => !s(q.id).ok && !lopp().on()).map(q => [q, q.mark?.()]).filter(a => a[1]).map(([q, k]) => [Math.hypot(k[0] - P.p.x, k[2] - P.p.z), q]).filter(a => a[0] < 18 && a[0] > 3).sort((a, b) => a[0] - b[0]).map(a => a[1])];
  const mahub = (x, y, used) => { const n = performance.now(); if (n > eT || !ees.length) { eT = n + 400; ees = ['suund', 'todoB', 'todoMain', 'top', 'use', 'joy', 'pad'].map(i => $(i).getBoundingClientRect()).filter(r => r.width); } if (x > 60 && x < innerWidth - 60 && used.filter(u => u[2]).length < 2) for (const v of [y, y + 40, y + 80]) if (!used.some(u => Math.abs(u[0] - x) < 120 && Math.abs(u[1] - v) < 38) && !ees.some(r => x + 55 > r.left && x - 55 < r.right && v > r.top && v - 36 < r.bottom)) return v; return 0; }; // how high it can stand, 0: no room
  // where a speech bubble goes: below the arrow, the buttons, the score and the points when it reaches under them, above the buttons below, and an older line moves out of the way of a newer one
  let ule = [], uT = 0; function jutt(s, x, y, kast) {
    const n = performance.now(), sv = Salv.serv, tall = innerWidth < innerHeight; if (!kast.length && n > uT) { uT = n + 90; ule = [nupp, $('todoB'), $('top'), ...$('toasts').children].map(e => e.getBoundingClientRect()).filter(r => r.width); }
    const w = s.el.offsetWidth / 2 + 5, h = s.el.offsetHeight + 2; x = clamp(x, w + sv.v, innerWidth - w - sv.p); const top = h + Math.max(8, ...ule.filter(r => r.left < x + w && r.right > x - w).map(r => r.bottom + 3)), hit = () => kast.find(k => Math.abs(k.x - x) < k.w + w && y > k.y - k.h && y - h < k.y);
    y = Math.max(top, Math.min(y, innerHeight - (tall ? 240 : 62) - sv.a)); let k = hit(); if (k && k.y - k.h >= top) y = k.y - k.h; for (let i = 0; i < 6 && (k = hit()); i++) y = k.y + h; kast.push({ x, y, w, h }); return [x, y];
  }
  return { tick, jutt, nimekiri, lipud, mahub, votta, jargmine, koht, tee, vali, get siht() { return G.S.siht; }, get nurk() { return nurk; }, get M() { return M; } };
};
