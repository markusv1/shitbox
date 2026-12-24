// The saved game: one slot in this browser. Both levels write to it by themselves while you play.
const Salv = {
  get() { try { const s = JSON.parse(localStorage.getItem('shitbox.save')); return s && s.v === 1 ? s : null; } catch { return null; } },
  set(o) { try { localStorage.setItem('shitbox.save', JSON.stringify({ v: 1, ...o })); return true; } catch { return false; } },
  del() { try { localStorage.removeItem('shitbox.save'); } catch { } },
  // a button that starts over asks once more when there is a saved game to lose
  guard(b, fn) { let t = 0, old = ''; b.onclick = () => { if (!Salv.get() || t) { if (t) { clearTimeout(t); t = 0; b.textContent = old; } Salv.del(); return fn(); } old = b.textContent; b.textContent = 'Kindel? Vana mäng kustub'; t = setTimeout(() => { t = 0; b.textContent = old; }, 4000); }; },
  // the "Jätka mängu" button of the menu
  menu(txt) { const b = document.getElementById('jatka'), s = Salv.get(); b.hidden = !s; if (s) b.textContent = `Jätka mängu (level ${s.lvl}${txt && s.lvl == 1 ? ', ' + s.pct + '%' : ''})`; }
};
// the version the players see in the menu and on pause: raise it by one with every change to the game
const VERSIOON = 5; for (const e of document.querySelectorAll('.ver')) e.textContent = VERSIOON;
