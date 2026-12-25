// The saved game: one slot in this browser. Every level writes to it by itself while you play.
const Salv = {
  get() { try { const s = JSON.parse(localStorage.getItem('shitbox.save')); return s && s.v === 1 ? s : null; } catch { return null; } },
  set(o) { try { localStorage.setItem('shitbox.save', JSON.stringify({ v: 1, ...o })); return true; } catch { return false; } },
  del() { try { localStorage.removeItem('shitbox.save'); } catch { } },
  // a game saved in another level goes on there: true when we are leaving
  mujale(lvl) { const s = Salv.get(), f = { 1: 'index.html', 2: 'level2.html', 3: 'level3.html' }[s?.lvl]; if (!f || s.lvl == lvl) return false; location.href = f + '?jatka=1'; return true; },
  // a button that starts over asks once more when there is a saved game to lose
  guard(b, fn) { let t = 0, old = ''; b.onclick = () => { if (!Salv.get() || t) { if (t) { clearTimeout(t); t = 0; b.textContent = old; } Salv.del(); return fn(); } old = b.textContent; b.textContent = 'Kindel? Vana mäng kustub'; t = setTimeout(() => { t = 0; b.textContent = old; }, 4000); }; },
  // the "Jätka mängu" button of the menu
  menu(txt) { const b = document.getElementById('jatka'), s = Salv.get(); b.hidden = !s; if (s) b.textContent = `Jätka mängu (level ${s.lvl}${txt && s.lvl == 1 ? ', ' + s.pct + '%' : ''})`; }
};
// the version the players see in the menu and on pause: raise it by one with every change to the game
const VERSIOON = 7; for (const e of document.querySelectorAll('.ver')) e.textContent = VERSIOON;
