// The saved game: one slot in this browser. Every level writes to it by itself while you play.
const Salv = {
  get() { try { const s = JSON.parse(localStorage.getItem('shitbox.save')); return s && s.v === 1 && (s.lvl === 2 || s.lvl === 4 && Salv.obj(s.S) || s.lvl === 1 && Salv.obj(s.S)) ? s : null; } catch { return null; } },
  set(o) { try { localStorage.setItem('shitbox.save', JSON.stringify({ v: 1, ...o })); return true; } catch { return false; } },
  del() { try { localStorage.removeItem('shitbox.save'); } catch { } },
  // a game saved in another level goes on there: true when we are leaving
  mujale(lvl) { const s = Salv.get(), f = { 1: 'index.html', 2: 'level2.html', 4: 'level4.html' }[s?.lvl]; if (!f || s.lvl == lvl) return false; location.href = f + '?jatka=1'; return true; },
  obj: o => !!o && typeof o == 'object' && !Array.isArray(o),
  nums: (l, n) => Array.isArray(l) && l.length >= n && l.every(Number.isFinite), list: l => Array.isArray(l) ? l : [],
  // a saved state on top of a fresh one: what is missing or of a wrong kind stays fresh, so old and broken saves still load
  mix(f, d) { const o = { ...f }; if (Salv.obj(d)) for (const k in d) { const a = f[k], b = d[k]; if (a == null) o[k] = b; else if (Salv.obj(a)) o[k] = Salv.mix(a, b); else if (typeof a == typeof b && b !== null && Array.isArray(a) == Array.isArray(b)) o[k] = b; } return o; },
  // one part of saving or loading: when it breaks, the rest still works. The tests read the errors from Salv.vead
  vead: [], osa(n, fn) { try { return fn(); } catch (e) { Salv.vead.push(n + ': ' + e.message); console.warn('salvestus', n, e); return null; } },
  // a button that starts over asks once more when there is a saved game to lose
  guard(b, fn) { let t = 0, old = ''; b.onclick = () => { if (!Salv.get() || t) { if (t) { clearTimeout(t); t = 0; b.textContent = old; } Salv.del(); return fn(); } old = b.textContent; b.textContent = 'Kindel? Vana mäng kustub'; t = setTimeout(() => { t = 0; b.textContent = old; }, 4000); }; },
  // the "Jätka mängu" button of the menu
  menu(txt) { const b = document.getElementById('jatka'), s = Salv.get(); b.hidden = !s; if (!b.mujal) { b.mujal = 1; b.addEventListener('click', e => { if (Salv.mujale(+(/level(\d)/.exec(location.pathname)?.[1] || 1))) e.stopImmediatePropagation(); }, true); } if (s) b.textContent = `Jätka mängu (level ${s.lvl}${txt && s.lvl == 1 && s.pct >= 0 ? ', ' + s.pct + '%' : ''})`; }
};
// the version the players see in the menu and on pause: raise it by one with every change to the game
const VERSIOON = 7; for (const e of document.querySelectorAll('.ver')) e.textContent = VERSIOON;
