// The saved game: one slot in this browser. Every level writes to it by itself while you play.
const Salv = {
  // every level in order: the menu of every page makes its "Level 1, 2, 3..." buttons from this list. A new level only needs its page added here
  LEVELID: ['index.html', 'level2.html', 'level3.html', 'level4.html'], lvl: () => +(/level(\d+)/.exec(location.pathname)?.[1] || 1),
  get() { try { const s = JSON.parse(localStorage.getItem('shitbox.save')); return s && s.v === 1 && (s.lvl === 2 || s.lvl === 4 && (s.S == null || Salv.obj(s.S)) || s.lvl === 3 || s.lvl === 1 && Salv.obj(s.S)) ? s : null; } catch { return null; } },
  set(o) { try { localStorage.setItem('shitbox.save', JSON.stringify({ v: 1, ...o })); return true; } catch { return false; } },
  del() { try { localStorage.removeItem('shitbox.save'); } catch { } },
  // a game saved in another level goes on there: true when we are leaving
  mujale(lvl) { const s = Salv.get(), f = Salv.LEVELID[s?.lvl - 1]; if (!f || s.lvl == lvl) return false; location.href = f + '?jatka=1'; return true; },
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
// the whole screen without the bars of the browser: by itself with the first tap on a phone until it is switched off, and a button in the menu, on pause and beside "Paus". Safari on an iPhone can't, there the home screen does it
const Ekraan = {
  d: document.documentElement, touch: matchMedia('(pointer: coarse)').matches, app: matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true, nupud: [],
  oskab() { return !!(Ekraan.d.requestFullscreen || Ekraan.d.webkitRequestFullscreen) && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled) !== false; }, on: () => !!(document.fullscreenElement || document.webkitFullscreenElement),
  tahab(v) { try { if (v !== undefined) localStorage.setItem('shitbox.ekraan', v ? 1 : 0); return localStorage.getItem('shitbox.ekraan') !== '0'; } catch { return true; } },
  async suureks() { if (Ekraan.on() || !Ekraan.oskab()) return; try { await (Ekraan.d.requestFullscreen ? Ekraan.d.requestFullscreen({ navigationUI: 'hide' }) : Ekraan.d.webkitRequestFullscreen()); } catch { } }, async vaikseks() { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch { } },
  // the small one beside "Paus" on the game's own screen, there as long as the bars are
  mangus() { const p = document.getElementById('pauseB'); if (!p || !Ekraan.oskab()) return; const b = Ekraan.vaike = document.createElement('button'); b.className = 'ekraan'; b.setAttribute('aria-label', 'Täisekraan'); b.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" style="display:block"><path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5"/></svg>'; b.style.minWidth = '44px'; b.style.display = 'grid'; b.style.placeContent = 'center'; b.onclick = () => { b.blur(); Ekraan.tahab(true); Ekraan.suureks(); }; p.before(b); },
  silt() { if (Ekraan.vaike) Ekraan.vaike.style.display = Ekraan.on() ? 'none' : 'grid'; for (const b of Ekraan.nupud) b.textContent = Ekraan.on() ? 'Väike ekraan' : 'Täisekraan'; setTimeout(() => dispatchEvent(new Event('resize')), 60); },
  nupp(rida) { const b = document.createElement('button'); b.className = 'ekraan'; rida.append(b); Ekraan.nupud.push(b); b.onclick = () => { if (!Ekraan.oskab()) { if (rida.nextSibling?.className != 'ekraanJ') { const j = document.createElement('div'); j.className = 'ekraanJ'; j.style.cssText = 'display:block;margin:8px 0;font-size:15px;line-height:1.35;color:#ffe39a'; j.textContent = 'iPhone ise ei luba. Vajuta Safaris Jaga, siis Lisa avakuvale, ja ava mäng sealt. Seal algab mäng algusest, vana salvestus jääb Safarisse.'; rida.after(j); } return; } const v = !Ekraan.on(); Ekraan.tahab(v); v ? Ekraan.suureks() : Ekraan.vaikseks(); }; },
  alga() { if (Ekraan.app || !Ekraan.oskab() && !Ekraan.touch) return; for (const q of ['#go,#endless', '#resume']) { const r = document.querySelector(q)?.parentNode; if (r) Ekraan.nupp(r); } Ekraan.mangus(); Ekraan.silt(); for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, Ekraan.silt); if (!Ekraan.touch) return; let kord = 1; addEventListener('click', e => { if (e.isTrusted && !e.target.closest?.('.ekraan') && (kord || e.target.closest?.('#resume')) && Ekraan.tahab()) { kord = 0; Ekraan.suureks(); } }, true); addEventListener('pointerup', e => { if (kord && e.isTrusted && document.body.classList.contains('playing') && Ekraan.tahab()) { kord = 0; Ekraan.suureks(); } }, true); }
};
Ekraan.alga();
// through his own eyes or from behind him: two buttons in the menu and on pause, remembered in this browser. Every level calls lahti() when its camera starts and kaamera() when it is done
const Vaade = {
  esi: false, m: null, face: null, nupud: [], v: null,
  sea(on, jata) { Vaade.esi = on; Vaade.face = null; if (!jata) try { localStorage.setItem('shitbox.vaade', on ? 1 : 3); } catch { } for (const [b, e] of Vaade.nupud) b.setAttribute('aria-pressed', e === on); },
  alga() { try { Vaade.esi = localStorage.getItem('shitbox.vaade') == '1'; } catch { } const s = document.createElement('style'); s.textContent = '.vaade button{background:#5b4a3a;color:#fff6df;box-shadow:0 3px 0 #33261b}.vaade button[aria-pressed=true]{background:#ffd23f;color:#33261b;box-shadow:0 3px 0 #a8801a}'; document.head.append(s);
    for (const q of ['#menu #go,#menu #endless', '#resume']) { const r = document.querySelector(q)?.closest('.row'); if (!r) continue; const d = document.createElement('div'); d.className = 'row vaade'; r.after(d); for (const [t, on] of [['Esimese inimese vaade', true], ['Kolmanda jorri vaade', false]]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => Vaade.sea(on); d.append(b); Vaade.nupud.push([b, on]); } } Vaade.sea(Vaade.esi, true); },
  lahti() { if (Vaade.m) { Vaade.m.head.scale.setScalar(1); Vaade.m = null; } },
  // m: his model, cv: where he looks, jalgsi: on his own feet, so he turns with the eyes; auto: the car, the eyes turn with it; dr: how drunk he is
  kaamera(cam, m, P, cv, t, { jalgsi, auto, dr = 0 } = {}) {
    if (!Vaade.esi) return false; const v = Vaade.v ||= new THREE.Vector3(); if (auto) { if (Vaade.face !== null) cv.yaw += Math.atan2(Math.sin(auto.face - Vaade.face), Math.cos(auto.face - Vaade.face)); Vaade.face = auto.face; } else Vaade.face = null;
    if (jalgsi) { P.face = cv.yaw; m.g.rotation.y = cv.yaw; } m.head.updateWorldMatrix(true, false); m.head.getWorldPosition(v); m.head.scale.setScalar(.001); Vaade.m = m; m.g.visible = true; const cp = Math.cos(cv.pitch), x = Math.sin(cv.yaw), z = Math.cos(cv.yaw); if (jalgsi) { v.x = P.p.x; v.z = P.p.z; }
    const e = auto ? -.12 : .1; cam.position.set(v.x + x * e, v.y + (auto ? .27 : .15), v.z + z * e); cam.lookAt(cam.position.x + x * cp, cam.position.y - Math.sin(cv.pitch), cam.position.z + z * cp); cam.rotateZ(Math.sin(t * .9) * dr * .2); cam.rotateY(Math.sin(t * .7) * dr * .06); return true;
  }
};
Vaade.alga();
// the version the players see in the menu and on pause: raise it by one with every change to the game
const VERSIOON = 22; for (const e of document.querySelectorAll('.ver')) e.textContent = VERSIOON;
