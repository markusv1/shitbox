// Edetabel: who has done which mission, for the owner and his friends. Every level calls Tabel.tehtud(level, id) and Tabel.punktid(level, n), Tabel.ava() opens the board. The missions are listed in tabel-kava.js.
// On this device it is localStorage shitbox.tabel { kes: nickname, tehtud: { level: [ids] }, punktid: { level: best }, saata: 1 something not sent yet, laud: the last board from the server }. Not a part of the saved game: a new game keeps it.
// The others come from api/tabel.js: the own entry goes up, the whole board comes back. Without it the board shows what this device knows. No passwords: the same name (capitals do not matter) is the same player.
window.Tabel = (() => {
  const KV = 'shitbox.tabel', AADRESS = 'https://shitbox-eta.vercel.app/api/tabel', SOBRAD = ['Torja', 'Alx', 'Boge', 'Kak', 'Kerb'], LEVELID = [1, 2, 3, 4, 5], ID = /^[a-z0-9_-]{1,40}$/;
  // tests and a server on this machine stay off the net, unless a test sets Tabel.aadress
  const VAIKNE = location.hash.startsWith('#test') || /^(localhost$|127\.|0\.0\.0\.0$|\[::1\]$)/.test(location.hostname);
  // the same rule as in api/tabel.js
  const nimi = s => { s = typeof s == 'string' ? s.normalize('NFC').replace(/\s+/g, ' ').trim() : ''; return /^[a-zõäöüšž0-9 ]{2,12}$/i.test(s) ? s : ''; }, voti = n => n.toLowerCase();
  const puhas = r => { const o = { tehtud: {}, punktid: {} }; for (const l of LEVELID) { const t = r?.tehtud?.[l], p = Math.floor(r?.punktid?.[l]); if (Array.isArray(t)) o.tehtud[l] = [...new Set(t.filter(i => typeof i == 'string' && ID.test(i)))].slice(0, 1000); if (p > 0) o.punktid[l] = Math.min(p, 1e9); } return o; };
  const liida = (a, b) => { const o = puhas(a), q = puhas(b); for (const l of LEVELID) { if (q.tehtud[l]) o.tehtud[l] = [...new Set([...o.tehtud[l] || [], ...q.tehtud[l]])].slice(0, 1000); if (q.punktid[l] > (o.punktid[l] || 0)) o.punktid[l] = q.punktid[l]; } return o; };
  // no plain object: "constructor" is a fine nickname
  const laud = m => { const o = Object.create(null); if (m && typeof m == 'object') for (const v of Object.values(m)) { const n = nimi(v?.nimi); if (n) o[voti(n)] = { nimi: n, ...puhas(v) }; } return o; };
  const loe = () => { let d = null; try { d = JSON.parse(localStorage.getItem(KV)); } catch { } return { ...puhas(d), kes: nimi(d?.kes) || null, saata: d?.saata ? 1 : 0, laud: laud(d?.laud) }; };
  let D = loe(), sT = 0, nT = 0;
  // what another tab has written in the meantime stays
  function salvesta() { clearTimeout(sT); sT = 0; const v = loe(); Object.assign(D, liida(v, D)); D.kes ||= v.kes; try { localStorage.setItem(KV, JSON.stringify(D)); } catch { } }

  function tehtud(level, id) {
    level = +level; if (!LEVELID.includes(level) || typeof id != 'string' || !ID.test(id)) return; const l = D.tehtud[level] ||= []; if (l.includes(id) || l.length >= 1000) return;
    l.push(id); D.saata = 1; salvesta(); hiljem(4000); joonista();
  }
  function punktid(level, n) { level = +level; n = Math.min(Math.floor(n), 1e9); if (!LEVELID.includes(level) || !(n > (D.punktid[level] || 0))) return; D.punktid[level] = n; D.saata = 1; sT ||= setTimeout(salvesta, 1000); }
  addEventListener('pagehide', () => { if (sT) salvesta(); });

  // ---------- the server
  let seis = '', jrk = 0, lend = null;
  const aadress = () => Tabel.aadress ?? (VAIKNE ? '' : AADRESS), saadetis = () => JSON.stringify({ nimi: D.kes, ...puhas(D) });
  function hiljem(ms) { clearTimeout(nT); if (D.kes) nT = setTimeout(suhtle, ms); }
  // with a name the own entry goes up, without one the board is only read; either way the whole board comes back
  function suhtle() {
    clearTimeout(nT); const p = (async () => {
      const u = aadress(), nr = ++jrk; if (!u) { seis = 'pole'; return joonista(); }
      const oma = D.kes && saadetis(), c = new AbortController(), t = setTimeout(() => c.abort(), 8000); seis = 'ootab'; joonista();
      try {
        const r = await fetch(u, oma ? { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: oma, signal: c.signal } : { signal: c.signal }), j = await r.json(); // text/plain: no extra question of the browser before the POST
        if (!j?.mangijad || !r.ok && r.status != 409) throw 0; if (nr != jrk) return; D.laud = laud(j.mangijad); seis = r.ok ? '' : 'tais'; if (r.ok && oma && oma == saadetis()) D.saata = 0; salvesta();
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
  const kava = l => Array.isArray(window.TABEL_KAVA?.[l]) ? window.TABEL_KAVA[l] : [], mina = () => D.kes ? voti(D.kes) : null;
  const mangija = k => k == mina() ? { nimi: D.laud[k]?.nimi || D.kes, ...liida(D.laud[k], D) } : D.laud[k] || { nimi: k, ...puhas() };
  const arv = (m, l) => { const t = new Set(m.tehtud[l]); return kava(l).filter(q => t.has(q[0])).length; }, koik = m => LEVELID.reduce((s, l) => s + arv(m, l), 0), pkt = m => LEVELID.reduce((s, l) => s + (m.punktid[l] || 0), 0), mitu = n => n + (n == 1 ? ' punkt' : ' punkti');
  const riba = (a, b) => el('i', {}, el('u', { style: `width:${b ? a / b * 100 : 0}%` }));
  const mine = (...v) => () => { vaade.push(v); joonista(true); };
  function vali(n) { document.activeElement?.blur?.(); D.kes = n; D.saata = 1; salvesta(); vaade = [['tabel']]; joonista(true); hiljem(5000); /* a wrong tap can still be put right before anything goes up */ }

  const LEHED = {
    kes() {
      const inp = el('input', { type: 'text', maxLength: 12, placeholder: 'hüüdnimi', autocomplete: 'off', spellcheck: false, enterKeyHint: 'done' }), ok = el('button', { type: 'submit', textContent: 'Valmis' }), viga = el('p', { className: 'viga', textContent: teade }), f = el('form', {}, inp, ok);
      teade = ''; inp.setAttribute('aria-label', 'Sinu hüüdnimi'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('autocapitalize', 'words'); inp.onfocus = () => setTimeout(moot, 300);
      f.onsubmit = async e => {
        e.preventDefault(); const n = nimi(inp.value); if (!n) { viga.textContent = 'Kirjuta 2 kuni 12 tähte või numbrit'; return; }
        if (lend) { ok.disabled = true; await lend; ok.disabled = false; } if (!f.isConnected) return;
        const k = voti(n); if (D.laud[k] && k != mina()) { inp.blur(); mine('onsina', k)(); } else vali(n);
      };
      return [el('p', { textContent: 'Vajuta oma nime või kirjuta hüüdnimi' }), el('div', { className: 'nimed' }, ...SOBRAD.map(n => nupp('nimi:' + n, () => vali(D.laud[voti(n)]?.nimi || n), { className: voti(n) == mina() ? 'mina' : '' }, n))), f, el('p', { className: 'vihje', textContent: 'Hüüdnimi, mitte päris nimi' }), viga];
    },
    onsina(k) {
      const m = D.laud[k]; return [el('p', { textContent: `„${m.nimi}“ on juba tabelis` }), nupp('jah', () => vali(m.nimi), {}, 'Jah, see olen mina'), nupp('ei', () => { teade = 'Vali siis teine nimi'; vaade.pop(); joonista(true); }, {}, 'Ei, panen teise')];
    },
    tabel() {
      const n = LEVELID.reduce((s, l) => s + kava(l).length, 0), l = [...new Set([...Object.keys(D.laud), ...mina() ? [mina()] : []])].map(k => { const m = mangija(k); return { k, m, a: koik(m), p: pkt(m) }; }).sort((a, b) => b.a - a.a || b.p - a.p || a.m.nimi.localeCompare(b.m.nimi, 'et'));
      return [el('p', { className: 'vihje', textContent: 'tehtud ülesanded ja punktid' }), ...l.map((q, i) => nupp('m:' + q.k, mine('mangija', q.k), { className: q.k == mina() ? 'rida mina' : 'rida' }, el('b', { textContent: i + 1 + '.' }), el('span', { textContent: q.m.nimi + (q.k == mina() ? ' (sina)' : '') }), el('b', { textContent: `${q.a}/${n}` }), el('small', { textContent: mitu(q.p) }))), nupp('vaheta', mine('kes'), { className: 'vaiksem' }, 'Vaheta nime')];
    },
    mangija(k) {
      const m = mangija(k); return LEVELID.map(l => nupp('l:' + l, mine('level', k, l), { className: 'rida tase' }, el('span', { textContent: 'Level ' + l }), el('b', { textContent: `${arv(m, l)}/${kava(l).length}` }), riba(arv(m, l), kava(l).length), el('small', { textContent: m.punktid[l] ? mitu(m.punktid[l]) : '' })));
    },
    level(k, l) {
      const m = mangija(k), t = new Set(m.tehtud[l]); return [el('p', { textContent: `Tehtud ${arv(m, l)}/${kava(l).length}` }), el('ul', {}, ...kava(l).map(([id, n]) => { const on = t.has(id), i = el('i', { textContent: on ? '✓' : '○' }); i.setAttribute('aria-label', on ? 'tehtud' : 'tegemata'); return el('li', { className: on ? 'on' : '' }, i, el('span', { textContent: n })); }))];
    }
  };
  const PEA = { kes: () => 'Kes sa tabelis oled?', onsina: () => 'Kas see oled sina?', tabel: () => 'Edetabel', mangija: k => mangija(k).nimi, level: (k, l) => `${mangija(k).nimi}, level ${l}` };
  const SEIS = { '': '', ootab: 'küsin teistelt…', pole: 'ühendust pole, näed seda, mida see seade teab', tais: 'tabel on täis, uusi nimesid sinna ei mahu' };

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
  function sulge() { if (!kast) return; kast.remove(); kast = null; for (const e of muud) e.inert = false; avaja?.focus?.({ preventScroll: true }); }
  function tagasi() { if (vaade.length < 2) return sulge(); vaade.pop(); joonista(true); }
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
#tabel .tase{grid-template-columns:1fr auto}#tabel .tase small,#tabel .tase>i{grid-column:1/-1}#tabel .rida>i{display:block;height:7px;margin:3px 0;background:#0006}#tabel .rida u{display:block;height:100%;background:#7ccf6a}#tabel .mina{box-shadow:inset 0 0 0 2px #ffd23f}#tabel .vaiksem{justify-self:center;background:#3d2f23}
#tabel .nimed{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px}#tabel form{display:flex;gap:8px}#tabel input{flex:1;min-width:0;min-height:48px;border:2px solid #fff6df88;border-radius:8px;padding:6px 10px;background:#fff6df;color:#241a12;font:700 18px "PT Sans",Arial,sans-serif;-webkit-user-select:text;user-select:text;touch-action:manipulation}
#tabel .vihje{font-size:14px;color:#d8c9ad}#tabel .viga{color:#ffb1a0;font-weight:700}#tabel .viga:empty{display:none}
#tabel ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:5px}#tabel li{display:flex;gap:8px;padding:7px 10px;border-radius:6px;background:#3d2f23;color:#d8c9ad}#tabel li.on{background:#2f5a35;color:#fff6df}#tabel li i{font-style:normal;font-weight:700;flex:none;width:16px}#tabel li span{overflow-wrap:anywhere}
#tabel.madal .tk{padding-top:4px;padding-bottom:4px;gap:4px}#tabel.madal header button,#tabel.madal input,#tabel.madal form button{min-height:40px}#tabel.madal .seis{display:none}` }));
  // the button on the start screen and on pause
  for (const q of ['#menu #go, #menu #endless', '#resume']) { const r = document.querySelector(q)?.closest('.row'); if (r) r.append(nupp('edetabel', ava, { className: 'edetabel' }, 'Edetabel')); }
  if (D.saata) hiljem(4000);
  return { tehtud, punktid, ava, sulge, aadress: null, get kes() { return D.kes; } };
})();
