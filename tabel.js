// Edetabel: who has done which mission, for the owner and his friends. Every level calls Tabel.tehtud(level, id) and Tabel.punktid(level, n), Tabel.ava() opens the board. The missions are listed in tabel-kava.js.
// On this device it is localStorage shitbox.tabel { kes: the name now, esimene: the first name chosen, nimed: { name: { nimi, tehtud: { level: [ids] }, punktid: { level: best } } }, tehtud and punktid: done before there was a name, laud: the last board from the server }.
// Every name keeps its own: what one has done never goes to another. Not a part of the saved game: a new game keeps it.
// The others come from api/tabel.js: the own entry goes up, the whole board comes back. Without it the board shows what this device knows. No passwords: the same name (capitals do not matter) is the same player.
// The rank of a player is how many missions he has done on all levels. Levels 4 and 5 (l4/osad/auaste.js) show it in the game: Tabel.arv(), Tabel.auaste(n), Tabel.teised() and Tabel.kuula(fn(before, after)) when a mission done now raises the count.
window.Tabel = (() => {
  const KV = 'shitbox.tabel', AADRESS = 'https://shitbox-eta.vercel.app/api/tabel', SOBRAD = ['Torja', 'Alx', 'Boge', 'Kak', 'Kerb'], LEVELID = [1, 2, 3, 4, 5], ID = /^[a-z0-9_-]{1,40}$/, PUNKTE = 100000; // PUNKTE: more than a game gives, the same in api/tabel.js
  // tests and a server on this machine stay off the net, unless a test sets Tabel.aadress
  const VAIKNE = location.hash.startsWith('#test') || /^(localhost$|127\.|0\.0\.0\.0$|\[::1\]$)/.test(location.hostname);
  // the same rule as in api/tabel.js
  const nimi = s => { s = typeof s == 'string' ? s.normalize('NFC').replace(/\s+/g, ' ').trim() : ''; return /^[a-zõäöüšž0-9 ]{2,12}$/i.test(s) ? s : ''; }, voti = n => n.toLowerCase();
  const puhas = r => { const o = { tehtud: {}, punktid: {} }; for (const l of LEVELID) { const t = r?.tehtud?.[l], p = Math.floor(r?.punktid?.[l]); if (Array.isArray(t)) o.tehtud[l] = [...new Set(t.filter(i => typeof i == 'string' && ID.test(i)))].slice(0, 1000); if (p > 0) o.punktid[l] = Math.min(p, PUNKTE); } return o; };
  const liida = (a, b) => { const o = puhas(a), q = puhas(b); for (const l of LEVELID) { if (q.tehtud[l]) o.tehtud[l] = [...new Set([...o.tehtud[l] || [], ...q.tehtud[l]])].slice(0, 1000); if (q.punktid[l] > (o.punktid[l] || 0)) o.punktid[l] = q.punktid[l]; } return o; };
  // no plain object: "constructor" is a fine nickname
  const laud = m => { const o = Object.create(null); if (m && typeof m == 'object') for (const v of Object.values(m)) { const n = nimi(v?.nimi); if (n) o[voti(n)] = { nimi: n, ...puhas(v) }; } return o; };
  const tyhi = n => ({ nimi: n, tehtud: {}, punktid: {} });
  const loe = () => {
    let d = null; try { d = JSON.parse(localStorage.getItem(KV)); } catch { } const o = { ...puhas(d), kes: nimi(d?.kes) || null, esimene: null, nimed: Object.create(null), laud: laud(d?.laud) };
    for (const v of Object.values(d?.nimed && typeof d.nimed == 'object' ? d.nimed : {})) { const n = nimi(v?.nimi); if (n) o.nimed[voti(n)] = { nimi: n, ...puhas(v) }; }
    if (typeof d?.esimene == 'string' && d.esimene in o.nimed) o.esimene = d.esimene;
    else if (o.kes) { o.esimene = voti(o.kes); o.nimed[o.esimene] = { nimi: o.kes, ...liida(o.nimed[o.esimene], o) }; } // the first name gets what was done before it
    return o;
  };
  let D = loe(), sT = 0, nT = 0, ootel = 0, kordi = 0;
  // what another tab has written in the meantime stays
  function salvesta() {
    clearTimeout(sT); sT = 0; const v = loe(); Object.assign(D, liida(v, D)); D.kes ||= v.kes; D.esimene ||= v.esimene; for (const k in v.nimed) D.nimed[k] = { nimi: D.nimed[k]?.nimi || v.nimed[k].nimi, ...liida(v.nimed[k], D.nimed[k]) };
    try { localStorage.setItem(KV, JSON.stringify(D)); } catch { }
  }
  const mina = () => D.kes ? voti(D.kes) : null, oma = () => D.kes ? D.nimed[mina()] ||= tyhi(D.kes) : D;
  // whose an old thing is, when nobody here is known to have done it
  const vanale = () => D.esimene ? D.nimed[D.esimene] : D;

  // the name of the rank and how many missions it takes
  const AUASTMED = [['Karsklane', 0], ['Õllepoiss', 3], ['Pidulane', 8], ['Laudurimeister', 15], ['Saunakapten', 25], ['Linnalegend', 40], ['Eesti pihujumal', 60]], auaste = n => AUASTMED.filter(q => n >= q[1]).length - 1;
  let kuulaja = null;

  // vana: not done now, it stands in a saved game that is being continued, maybe somebody else's. It never goes to another name
  function tehtud(level, id, vana) {
    level = +level; if (!LEVELID.includes(level) || typeof id != 'string' || !ID.test(id)) return;
    if (vana && [D, ...Object.values(D.nimed)].some(r => r.tehtud[level]?.includes(id))) return;
    const r = vana ? vanale() : oma(), l = r.tehtud[level] ||= []; if (l.includes(id) || l.length >= 1000) return;
    const enne = !vana && kuulaja ? minuArv() : 0; l.push(id); kordi = 0; salvesta(); hiljem(4000); joonista();
    if (!vana && kuulaja) { const n = minuArv(); if (n > enne) kuulaja(enne, n); }
  }
  function parim(r, level, n) { n = Math.min(n, PUNKTE); if (!(n > (r.punktid[level] || 0))) return; r.punktid[level] = n; sT ||= setTimeout(salvesta, 1000); }
  // run: the state of the game that is played, saved with it. In run.tk it keeps whose the score is: who takes over gets only what he scores himself
  function punktid(level, n, run, vana) {
    level = +level; n = Math.floor(n); if (!LEVELID.includes(level) || !(n >= 0)) return; const me = mina() || '';
    if (run) {
      if (vana && !run.tk) { parim(vanale(), level, n); run.tk = { kes: D.esimene || '', alus: 0, n }; } // a game saved before the board was there
      const t = run.tk ||= { kes: me, alus: 0, n: 0 }, enne = t.kes || D.esimene; if (enne && enne != me) t.alus = vana ? n : t.n;
      t.kes = me; t.n = n; n -= t.alus;
    }
    parim(oma(), level, n);
  }
  addEventListener('pagehide', () => { if (sT) salvesta(); });

  // ---------- the server
  let seis = '', jrk = 0, lend = null;
  const kava = l => Array.isArray(window.TABEL_KAVA?.[l]) ? window.TABEL_KAVA[l] : [];
  const aadress = () => Tabel.aadress ?? (VAIKNE ? '' : AADRESS), saadetis = () => JSON.stringify({ nimi: D.kes, ...puhas(oma()) });
  // does the last board lack something of this player's own? Then it is not sent yet, whatever was answered before
  function puudu() {
    const m = D.nimed[mina()], s = D.laud[mina()]; return !!m && LEVELID.some(l => { const t = new Set(s?.tehtud[l]), on = new Set(m.tehtud[l]); return kava(l).some(([id]) => on.has(id) && !t.has(id)) || (m.punktid[l] || 0) > (s?.punktid[l] || 0); });
  }
  // while a name is being chosen nothing goes up, and for a moment after it a wrong tap can still be put right
  const nimeleht = () => !!kast && ['kes', 'onsina'].includes(vaade.at(-1)?.[0]);
  function hiljem(ms) { clearTimeout(nT); if (D.kes) nT = setTimeout(() => { if (!nimeleht()) suhtle(); }, Math.max(ms, ootel - Date.now() + 20)); }
  // with a name the own entry goes up, otherwise the board is only read; either way the whole board comes back
  function suhtle() {
    const saadab = !!D.kes && !nimeleht() && Date.now() >= ootel; if (saadab) clearTimeout(nT);
    const p = (async () => {
      const u = aadress(), nr = ++jrk; if (!u) { seis = 'pole'; return joonista(); }
      const keha = saadab && saadetis(), c = new AbortController(), t = setTimeout(() => c.abort(), 8000); seis = 'ootab'; joonista();
      try {
        const r = await fetch(u, keha ? { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: keha, signal: c.signal } : { signal: c.signal }), j = await r.json(); // text/plain: no extra question of the browser before the POST
        if (!j?.mangijad || !r.ok && r.status != 409 && r.status != 429) throw 0; if (nr != jrk) return; D.laud = laud(j.mangijad); seis = r.ok ? '' : r.status == 429 ? 'homme' : 'tais'; salvesta();
        if (keha && r.ok && puudu() && kordi++ < 3) hiljem(2000 + Math.random() * 4000); // two devices at once: try again
      } catch { if (nr != jrk) return; seis = 'pole'; } finally { clearTimeout(t); }
      joonista();
    })();
    lend = p; p.finally(() => { if (lend == p) lend = null; });
  }

  // ---------- the board
  let kast = null, keha, tagasiB, pealkiri, seisP, vaade = [], avaja = null, muud = [], teade = '', klaviga = false;
  addEventListener('pointerdown', () => { klaviga = false; }, true);
  const el = (t, o = {}, ...l) => { const e = Object.assign(document.createElement(t), o); e.append(...l); return e; };
  const nupp = (k, fn, o, ...l) => { const b = el('button', { type: 'button', ...o }, ...l); b.dataset.k = k; b.onclick = fn; return b; };
  const mangija = k => ({ nimi: D.laud[k]?.nimi || D.nimed[k]?.nimi || k, ...liida(D.laud[k], D.nimed[k]) });
  const arv = (m, l) => { const t = new Set(m.tehtud[l]); return kava(l).filter(q => t.has(q[0])).length; }, koik = m => LEVELID.reduce((s, l) => s + arv(m, l), 0), pkt = m => LEVELID.reduce((s, l) => s + (m.punktid[l] || 0), 0), mitu = n => n + (n == 1 ? ' punkt' : ' punkti');
  const riba = (a, b) => el('i', {}, el('u', { style: `width:${b ? a / b * 100 : 0}%` }));
  const minuArv = () => koik(mina() ? mangija(mina()) : D);
  // the others on the board, for who has a name: without one nobody knows which of them is him
  const teised = () => !D.kes ? [] : [...new Set([...Object.keys(D.laud), ...Object.keys(D.nimed)])].filter(k => k != mina()).map(k => { const m = mangija(k); return { nimi: m.nimi, arv: koik(m) }; });
  const mine = (...v) => () => { vaade.at(-1).kerit = keha.scrollTop; vaade.push(v); joonista(true); };
  // ticks from before there was any name: they go to the first one chosen, for good
  const senine = () => !D.esimene && LEVELID.some(l => D.tehtud[l]?.length || D.punktid[l]);
  function vali(n) {
    document.activeElement?.blur?.(); const k = voti(n); D.kes = n; D.nimed[k] ||= tyhi(n);
    const e = D.nimed[D.esimene]; if (e && D.esimene != k && !D.laud[D.esimene] && !LEVELID.some(l => e.tehtud[l]?.length || e.punktid[l])) D.esimene = null; // a wrong first tap: nothing done, nothing sent
    if (!D.esimene) { D.esimene = k; D.nimed[k] = { nimi: n, ...liida(D.nimed[k], D) }; }
    ootel = Date.now() + 5000; kordi = 0; salvesta(); vaade = [['tabel']]; joonista(true); hiljem(5000);
  }
  // a name that is on the board and new to this device: what is done here would join it for good, so he is asked
  async function proovi(n) {
    if (lend) await lend; if (!nimeleht()) return; const k = voti(n);
    const nimeks = D.laud[k]?.nimi || D.nimed[k]?.nimi || n;
    if (D.laud[k] && !D.nimed[k] || senine()) { document.activeElement?.blur?.(); mine('onsina', k, nimeks)(); } else vali(nimeks);
  }

  const LEHED = {
    kes() {
      const inp = el('input', { type: 'text', maxLength: 12, placeholder: 'hüüdnimi', autocomplete: 'off', spellcheck: false, enterKeyHint: 'done' }), ok = el('button', { type: 'submit', textContent: 'Valmis' }), viga = el('p', { className: 'viga', textContent: teade }), f = el('form', {}, viga, inp, ok); // the reason above the field: under it the keyboard is
      teade = ''; inp.setAttribute('aria-label', 'Sinu hüüdnimi'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('autocapitalize', 'words'); inp.onfocus = () => setTimeout(moot, 300);
      f.onsubmit = async e => {
        e.preventDefault(); const n = nimi(inp.value); if (!n) { viga.textContent = 'Kirjuta 2 kuni 12 tähte või numbrit'; return moot(); }
        ok.disabled = true; await proovi(n); ok.disabled = false;
      };
      return [el('p', { textContent: 'Vajuta oma nime või kirjuta hüüdnimi' }), el('div', { className: 'nimed' }, ...SOBRAD.map(n => nupp('nimi:' + n, () => proovi(n), { className: voti(n) == mina() ? 'mina' : '' }, n))), f, el('p', { className: 'vihje', textContent: 'Hüüdnimi, mitte päris nimi' })];
    },
    onsina(k, n) {
      const on = D.laud[k] && !D.nimed[k], t = [on ? `„${n}“ on juba tabelis` : '', senine() ? `senised linnukesed lähevad nimele „${n}“ ja seda tagasi võtta ei saa` : ''].filter(Boolean).join(', '); return [el('p', { textContent: t }), nupp('jah', () => vali(n), {}, 'Jah, see olen mina'), nupp('ei', () => { teade = 'Vali siis teine nimi'; vaade.pop(); joonista(true); }, {}, 'Ei, panen teise')];
    },
    tabel() {
      const n = LEVELID.reduce((s, l) => s + kava(l).length, 0), l = [...new Set([...Object.keys(D.laud), ...Object.keys(D.nimed)])].map(k => { const m = mangija(k); return { k, m, a: koik(m), p: pkt(m) }; }).filter(q => q.a || q.p || q.k == mina() || D.laud[q.k]).sort((a, b) => b.a - a.a || b.p - a.p || a.m.nimi.localeCompare(b.m.nimi, 'et'));
      return [el('p', { className: 'vihje', textContent: 'tehtud ülesanded ja punktid' }), ...l.map((q, i) => nupp('m:' + q.k, mine('mangija', q.k), { className: q.k == mina() ? 'rida mina' : 'rida' }, el('b', { textContent: i + 1 + '.' }), el('span', { textContent: q.m.nimi + (q.k == mina() ? ' (sina)' : '') }), el('b', { textContent: `${q.a}/${n}` }), el('small', { textContent: `${AUASTMED[auaste(q.a)][0]}, ${mitu(q.p)}` }))), nupp('vaheta', mine('kes'), { className: 'vaiksem' }, 'Vaheta nime')];
    },
    mangija(k) {
      const m = mangija(k), a = koik(m), r = auaste(a), [nimi, alt] = AUASTMED[r], j = AUASTMED[r + 1];
      return [el('div', { className: 'auaste' }, el('b', { textContent: nimi }), riba(j ? a - alt : 1, j ? j[1] - alt : 1), el('small', { textContent: j ? `${j[0]}: ${a}/${j[1]} ülesannet` : `${a} ülesannet, kõrgemale ei saa` })), ...LEVELID.map(l => nupp('l:' + l, mine('level', k, l), { className: 'rida tase' }, el('span', { textContent: 'Level ' + l }), el('b', { textContent: `${arv(m, l)}/${kava(l).length}` }), riba(arv(m, l), kava(l).length), el('small', { textContent: m.punktid[l] ? mitu(m.punktid[l]) : '' })))];
    },
    level(k, l) {
      const m = mangija(k), t = new Set(m.tehtud[l]); return [el('p', { textContent: `Tehtud ${arv(m, l)}/${kava(l).length}` }), el('ul', {}, ...kava(l).map(([id, n]) => { const on = t.has(id), i = el('i', { textContent: on ? '✓' : '○' }); i.setAttribute('aria-label', on ? 'tehtud' : 'tegemata'); return el('li', { className: on ? 'on' : '' }, i, el('span', { textContent: n })); }))];
    }
  };
  const PEA = { kes: () => 'Kes sa tabelis oled?', onsina: () => 'Kas see oled sina?', tabel: () => 'Edetabel', mangija: k => mangija(k).nimi, level: (k, l) => `${mangija(k).nimi}, level ${l}` };
  const SEIS = { '': '', ootab: 'küsin teistelt…', pole: 'ühendust pole, näed seda, mida see seade teab', tais: 'tabel on täis, uusi nimesid sinna ei mahu', homme: 'täna enam uusi nimesid ei saa, proovi homme' };

  // uus: another page of the board. Otherwise only new numbers: the place in the list stays, and a name being typed is left alone
  function joonista(uus) {
    if (!kast) return; seisP.textContent = SEIS[seis]; const [v, ...a] = vaade.at(-1); if (!uus && (v == 'kes' || v == 'onsina')) return;
    const oli = !uus && document.activeElement?.dataset?.k, kerit = uus ? 0 : keha.scrollTop, fookus = uus || keha.contains(document.activeElement);
    pealkiri.textContent = PEA[v](...a); tagasiB.style.visibility = vaade.length > 1 ? '' : 'hidden'; keha.replaceChildren(...LEHED[v](...a)); keha.scrollTop = kerit;
    // a ring around a button only for who came with the keys: a finger would take it for a choice
    if (fookus) ([...keha.querySelectorAll('button')].find(b => b.dataset.k == oli) || klaviga && keha.querySelector('button') || keha).focus({ preventScroll: true });
  }
  // with the keyboard of a phone open the board is only as tall as what is left to see
  function moot() {
    const v = window.visualViewport; if (!kast || !v) return; kast.style.top = v.offsetTop + 'px'; kast.style.height = v.height + 'px'; kast.classList.toggle('madal', v.height < 300);
    const f = document.activeElement?.closest?.('#tabel form'); if (f) keha.scrollTop += Math.max(0, f.getBoundingClientRect().bottom + 6 - keha.getBoundingClientRect().bottom);
  }
  window.visualViewport?.addEventListener('resize', moot); window.visualViewport?.addEventListener('scroll', moot);

  function ava() {
    if (kast) return; avaja = document.activeElement; muud = [...document.body.children].filter(e => !e.inert); for (const e of muud) e.inert = true; // the keyboard stays on the board
    tagasiB = nupp('tagasi', tagasi, {}, '‹ Tagasi'); pealkiri = el('h2'); seisP = el('p', { className: 'seis' }); keha = el('div', { className: 'keha', tabIndex: -1 });
    kast = el('div', { id: 'tabel' }, el('div', { className: 'tk' }, el('header', {}, tagasiB, pealkiri, nupp('kinni', sulge, {}, 'Kinni')), seisP, keha)); kast.setAttribute('role', 'dialog'); kast.setAttribute('aria-label', 'Edetabel'); seisP.setAttribute('aria-live', 'polite');
    for (const n of ['pointerdown', 'touchstart', 'touchmove', 'wheel', 'click']) kast.addEventListener(n, e => e.stopPropagation(), { passive: true });
    document.body.append(kast); vaade = [[D.kes ? 'tabel' : 'kes']]; seis = ''; suhtle(); joonista(true); moot();
  }
  function sulge() { if (!kast) return; const oli = nimeleht(); kast.remove(); kast = null; for (const e of muud) e.inert = false; avaja?.focus?.({ preventScroll: true }); if (oli) hiljem(5000); }
  function tagasi() { if (vaade.length < 2) return sulge(); const oli = nimeleht(); vaade.pop(); joonista(true); keha.scrollTop = vaade.at(-1).kerit || 0; if (oli && !nimeleht()) hiljem(5000); }
  // no key reaches the game under the board. Typing and Enter still work: only the listeners are skipped
  addEventListener('keydown', e => { klaviga = true; if (!kast) return; e.stopImmediatePropagation(); if (e.key == 'Escape' && !e.repeat) { e.preventDefault(); tagasi(); } }, true);

  document.head.append(el('style', { textContent: `button.edetabel.edetabel{background:#1f5f86;box-shadow:0 4px 0 #123a54}
#tabel{position:fixed;inset:0;z-index:70;display:flex;justify-content:center;box-sizing:border-box;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);background:#2b2018;box-shadow:0 0 0 100vmax #2b2018;color:#fff6df;font:400 17px/1.3 "PT Sans",Arial,sans-serif;touch-action:pan-y}
#tabel .tk{display:flex;flex-direction:column;gap:6px;width:min(620px,100%);height:100%;min-height:0;padding:10px 12px}
#tabel header{display:grid;grid-template-columns:90px 1fr 90px;align-items:center;gap:8px;flex:none}#tabel h2{margin:0;font:400 clamp(20px,5.6vw,30px)/1.1 "Lilita One","Arial Black",sans-serif;color:#ffd23f;text-align:center;overflow-wrap:anywhere}
#tabel button{min-height:48px;border:0;border-radius:8px;padding:6px 10px;background:#5b4a3a;color:#fff6df;font:700 17px/1.2 "PT Sans",Arial,sans-serif;cursor:pointer;touch-action:pan-y}#tabel button:focus-visible,#tabel input:focus-visible{outline:3px solid #ffd23f;outline-offset:1px}#tabel header button:last-child{background:#c94b3a}
#tabel p{margin:0;max-width:none}#tabel .seis{flex:none;font-size:14px;color:#ffe39a;text-align:center}#tabel .seis:empty{display:none}
#tabel .keha{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:grid;grid-auto-rows:max-content;align-content:start;gap:8px;padding:4px;outline:0}
#tabel .rida{display:grid;grid-template-columns:28px 1fr auto;align-items:center;column-gap:8px;text-align:left}#tabel .rida>span{overflow-wrap:anywhere;font-size:19px}#tabel .rida small,#tabel .rida>i{grid-column:2/4}#tabel .rida small{font-weight:400;font-size:14px;color:#e9d9a4}#tabel .rida small:empty{display:none}
#tabel .auaste{display:grid;justify-items:center;gap:4px;padding:6px 10px;border-radius:8px;background:#3d2f23}#tabel .auaste b{font:400 24px/1.1 "Lilita One","Arial Black",sans-serif;color:#ffd23f}#tabel .auaste i{display:block;width:100%;height:9px;background:#0006}#tabel .auaste u{display:block;height:100%;background:#ffd23f}#tabel .auaste small{font-size:14px;color:#e9d9a4}#tabel .tase{grid-template-columns:1fr auto}#tabel .tase small,#tabel .tase>i{grid-column:1/-1}#tabel .rida>i{display:block;height:7px;margin:3px 0;background:#0006}#tabel .rida u{display:block;height:100%;background:#7ccf6a}#tabel .mina{box-shadow:inset 0 0 0 2px #ffd23f}#tabel .vaiksem{justify-self:center;background:#3d2f23}
#tabel .nimed{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px}#tabel form{display:flex;flex-wrap:wrap;gap:6px 8px}#tabel form .viga{flex-basis:100%}#tabel input{flex:1;min-width:0;min-height:48px;border:2px solid #fff6df88;border-radius:8px;padding:6px 10px;background:#fff6df;color:#241a12;font:700 18px "PT Sans",Arial,sans-serif;-webkit-user-select:text;user-select:text;touch-action:manipulation}
#tabel .vihje{font-size:14px;color:#d8c9ad}#tabel .viga{color:#ffb1a0;font-weight:700}#tabel .viga:empty{display:none}
#tabel ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:5px}#tabel li{display:flex;gap:8px;padding:7px 10px;border-radius:6px;background:#3d2f23;color:#d8c9ad}#tabel li.on{background:#2f5a35;color:#fff6df}#tabel li i{font-style:normal;font-weight:700;flex:none;width:16px}#tabel li span{overflow-wrap:anywhere}
#tabel.madal .tk{padding-top:4px;padding-bottom:4px;gap:4px}#tabel.madal header button,#tabel.madal input,#tabel.madal form button{min-height:40px}#tabel.madal .seis{display:none}` }));
  // the button on the start screen and on pause
  for (const q of ['#menu #go, #menu #endless', '#resume']) { const r = document.querySelector(q)?.closest('.row'); if (r) r.append(nupp('edetabel', ava, { className: 'edetabel' }, 'Edetabel')); }
  if (puudu()) hiljem(4000);
  return { tehtud, punktid, ava, sulge, aadress: null, get kes() { return D.kes; }, AUASTMED, auaste, arv: minuArv, teised, vaata: suhtle, kuula: f => { kuulaja = f; } };
})();
