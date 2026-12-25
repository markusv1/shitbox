// The saved game: one slot in this browser. Every level writes to it by itself while you play.
const Salv = {
  // every level in order: the menu of every page makes its "Level 1, 2, 3..." buttons from this list. A new level only needs its page added here
  LEVELID: ['index.html', 'level2.html', 'level3.html', 'level4.html'], lvl: () => window.TASE?.lvl || +(/level(\d+)/.exec(location.pathname)?.[1] || 1),
  get() { try { const s = JSON.parse(localStorage.getItem('shitbox.save')); return s && s.v === 1 && (s.lvl === 2 || (s.lvl === 4 || s.lvl === 5) && (s.S == null || Salv.obj(s.S)) || s.lvl === 3 || s.lvl === 1 && Salv.obj(s.S)) ? s : null; } catch { return null; } },
  set(o) { try { localStorage.setItem('shitbox.save', JSON.stringify({ v: 1, ...o })); return true; } catch { return false; } },
  del() { try { localStorage.removeItem('shitbox.save'); } catch { } },
  // a game saved in another level goes on there: true when we are leaving
  mujale(lvl) { const s = Salv.get(), f = s?.lvl === 5 ? 'eesti.html' : Salv.LEVELID[s?.lvl - 1]; if (!f || s.lvl == lvl) return false; location.href = f + '?jatka=1'; return true; },
  obj: o => !!o && typeof o == 'object' && !Array.isArray(o),
  nums: (l, n) => Array.isArray(l) && l.length >= n && l.every(Number.isFinite), list: l => Array.isArray(l) ? l : [],
  // a saved state on top of a fresh one: what is missing or of a wrong kind stays fresh, so old and broken saves still load
  mix(f, d) { const o = { ...f }; if (Salv.obj(d)) for (const k in d) { const a = f[k], b = d[k]; if (a == null) o[k] = b; else if (Salv.obj(a)) o[k] = Salv.mix(a, b); else if (typeof a == typeof b && b !== null && Array.isArray(a) == Array.isArray(b)) o[k] = b; } return o; },
  // one part of saving or loading: when it breaks, the rest still works. The tests read the errors from Salv.vead
  vead: [], osa(n, fn) { try { return fn(); } catch (e) { Salv.vead.push(n + ': ' + e.message); console.warn('salvestus', n, e); return null; } },
  // a button that starts over asks once more when there is a saved game to lose
  guard(b, fn) { let t = 0, old = ''; b.onclick = () => { if (!Salv.get() || t) { if (t) { clearTimeout(t); t = 0; b.textContent = old; } Salv.del(); return fn(); } old = b.textContent; b.textContent = 'Kindel? Vana mäng kustub'; t = setTimeout(() => { t = 0; b.textContent = old; }, 4000); }; },
  // the "Jätka mängu" button of the menu
  menu(txt) { const b = document.getElementById('jatka'), s = Salv.get(); b.hidden = !s; if (!b.mujal) { b.mujal = 1; b.addEventListener('click', e => { if (Salv.mujale(Salv.lvl())) e.stopImmediatePropagation(); }, true); } if (s) b.textContent = `Jätka mängu (level ${s.lvl}${txt && s.lvl == 1 && s.pct >= 0 ? ', ' + s.pct + '%' : ''}${Salv.NIMI[s.who] ? ', ' + Salv.NIMI[s.who] : ''})`; Salv.kes(); Salv.levelid(); },
  // start from any level, with the man picked in the menu
  levelid() { const g = document.querySelector('#menu #go, #menu #endless')?.closest('.row'); if (!g || document.getElementById('levelid')) return; const r = document.createElement('div'); r.id = 'levelid'; r.className = 'row'; r.style.cssText = 'align-items:center;gap:8px'; r.innerHTML = '<small style="font-size:15px;color:#ffe39a">Alusta levelist</small>'; g.after(r);
    Salv.LEVELID.forEach((f, i) => { const b = document.createElement('button'); b.dataset.lvl = i + 1; b.textContent = i + 1; b.setAttribute('aria-label', 'Alusta levelist ' + (i + 1)); b.style.cssText = 'min-width:46px;min-height:46px;padding:0 14px;background:#1f5f86;box-shadow:0 3px 0 #123a54'; r.append(b); Salv.guard(b, () => { if (i + 1 == Salv.lvl()) return document.querySelector('#go,#endless').click(); const kes = document.querySelector('#who [aria-pressed=true]')?.dataset.w; let e = 0; try { e = +localStorage.getItem('shitbox.euro') || 0; } catch { } location.href = `${f}?edasi=1&eur=${Math.max(e, 69)}${kes ? '&kes=' + kes : ''}`; }); }); },
  // the one picked in the menu is not the one in the saved game: it says so under the button
  NIMI: { habe: 'Torja', kerb: 'Kerb', euro: 'Kak', vargas: 'Alx', boge: 'Boge' },
  kes() { const b = document.getElementById('jatka'), l = document.getElementById('who'); if (!b?.parentNode || !l) return; if (!Salv.rida) { Salv.rida = document.createElement('small'); Salv.rida.id = 'jatkaK'; Salv.rida.style.cssText = 'align-self:center;max-width:100%;font-size:14px;line-height:1.25;color:#ffe39a'; b.after(Salv.rida); l.addEventListener('click', () => setTimeout(Salv.kes)); } const s = Salv.get(), v = l.querySelector('[aria-pressed=true]')?.dataset.w, a = Salv.NIMI[s?.who], u = Salv.NIMI[v]; Salv.rida.hidden = !a || !u || a == u; Salv.rida.textContent = `pooleli mängus oled ikka ${a}, ${u} peab uue mängu tegema`; },
  // how much the notch and the home bar take on each side, read from the padding of #says: v left, p right, y top, a bottom
  serv: { v: 0, p: 0, y: 0, a: 0 }, moot() { const e = document.getElementById('says'); if (!e) return; const c = getComputedStyle(e), n = k => parseFloat(c[k]) || 0; Object.assign(Salv.serv, { v: n('paddingLeft'), p: n('paddingRight'), y: n('paddingTop'), a: n('paddingBottom') }); }
};
Salv.moot(); addEventListener('resize', () => { Salv.moot(); setTimeout(Salv.moot, 500); });
// a list that opens when the finger goes down must not get the click of the same finger going up: a click counts only in the box where the finger went down. The keyboard has no finger (detail 0)
{ const kast = e => e.target.closest?.('#inv,#kaart,.screen,#todo,#top,#piltra') || null; let all = null, oli = false; addEventListener('pointerdown', e => { if (e.isPrimary) { all = kast(e); oli = true; } }, true); addEventListener('click', e => { if (e.isTrusted && e.detail && oli && kast(e) && kast(e) !== all) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); }
// the whole screen without the bars of the browser: by itself with the first tap on a phone until it is switched off, and a button in the menu and on pause. Safari on an iPhone can't, there the home screen does it
const Ekraan = {
  d: document.documentElement, touch: matchMedia('(pointer: coarse)').matches, app: matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true, nupud: [],
  oskab() { return !!(Ekraan.d.requestFullscreen || Ekraan.d.webkitRequestFullscreen) && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled) !== false; }, on: () => !!(document.fullscreenElement || document.webkitFullscreenElement),
  tahab(v) { try { if (v !== undefined) localStorage.setItem('shitbox.ekraan', v ? 1 : 0); return localStorage.getItem('shitbox.ekraan') !== '0'; } catch { return true; } },
  async suureks() { if (Ekraan.on() || !Ekraan.oskab()) return; try { await (Ekraan.d.requestFullscreen ? Ekraan.d.requestFullscreen({ navigationUI: 'hide' }) : Ekraan.d.webkitRequestFullscreen()); } catch { } }, async vaikseks() { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch { } },
  silt() { for (const b of Ekraan.nupud) b.textContent = Ekraan.on() ? 'Väike ekraan' : 'Täisekraan'; setTimeout(() => dispatchEvent(new Event('resize')), 60); },
  nupp(rida) { const b = document.createElement('button'); b.className = 'ekraan'; rida.append(b); Ekraan.nupud.push(b); b.onclick = () => { if (!Ekraan.oskab()) { if (rida.nextSibling?.className != 'ekraanJ') { const j = document.createElement('div'); j.className = 'ekraanJ'; j.style.cssText = 'display:block;margin:8px 0;font-size:15px;line-height:1.35;color:#ffe39a'; j.textContent = 'iPhone ise ei luba. Vajuta Safaris Jaga, siis Lisa avakuvale, ja ava mäng sealt. Seal algab mäng algusest, vana salvestus jääb Safarisse.'; rida.after(j); } return; } const v = !Ekraan.on(); Ekraan.tahab(v); v ? Ekraan.suureks() : Ekraan.vaikseks(); }; },
  alga() { if (Ekraan.app || !Ekraan.oskab() && !Ekraan.touch) return; for (const q of ['#go,#endless', '#resume']) { const r = document.querySelector(q)?.parentNode; if (r) Ekraan.nupp(r); } Ekraan.silt(); for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, Ekraan.silt); if (!Ekraan.touch) return; let kord = 1; addEventListener('click', e => { if (e.isTrusted && !e.target.closest?.('.ekraan') && (kord || e.target.closest?.('#resume')) && Ekraan.tahab()) { kord = 0; Ekraan.suureks(); } }, true); addEventListener('pointerup', e => { if (kord && e.isTrusted && document.body.classList.contains('playing') && Ekraan.tahab()) { kord = 0; Ekraan.suureks(); } }, true); }
};
Ekraan.alga();
// the version the players see in the menu and on pause: raise it by one with every change to the game
const VERSIOON = 20; for (const e of document.querySelectorAll('.ver')) e.textContent = VERSIOON;
