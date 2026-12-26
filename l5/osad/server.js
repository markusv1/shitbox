// When the map server of the country does not answer, only Tallinn and the pilot area are there: say so. And say so while a piece of the map is not coming through.
// A saved game in a place the pilot map lacks waits for the server on a card of its own: nothing of it is loaded or saved before the map is there.
Osa(G => {
  let t = 6, u = 2, kaart = null;
  const TEKST = 'Eesti kaart ei tulnud kohale, proovin uuesti';
  function oota() {
    if (kaart) return; const e = kaart = document.createElement('div'), st = document.createElement('style'), p = document.createElement('p'), nupp = (s, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = fn; return b; };
    st.textContent = '#kaardiootel{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;background:#33261bf2;color:#fff6df;z-index:12;text-align:center;font-size:20px}#kaardiootel p{margin:0}#kaardiootel button{min-height:56px;padding:0 30px;border:0;border-radius:5px;background:#2f7a3f;color:#fff;font-size:20px;box-shadow:0 4px 0 #17401f}#kaardiootel button+button{background:#5b4a3a;box-shadow:0 4px 0 #33261b}';
    let proovib = false; const proovi = async () => {
      if (proovib) return; proovib = true; p.textContent = 'proovin...'; const tuli = await window.TASE.jaalle(); proovib = false; if (kaart !== e) return; if (!tuli) return void (p.textContent = TEKST);
      const v = location.pathname + '?jatka=1' + location.hash; v == location.pathname + location.search + location.hash ? location.reload() : location.replace(v);
    }, kell = setInterval(proovi, 8000);
    e.id = 'kaardiootel'; p.textContent = TEKST; e.append(st, p, nupp('proovi kohe', proovi), nupp('menüüsse', () => { clearInterval(kell); e.remove(); kaart = null; })); document.body.append(e);
  }
  G.varu.server = { ootab(d) { if (!window.TASE?.katki) return false; const ks = d.kus || {}, [x, z] = ks.ilm ? ks.tagasi || window.TASE.algus : [d.p[0], d.p[2]]; if (!G.W.puudub(x, z)) return false; oota(); return true; } };
  return {
    id: 'server',
    tick(dt) {
      if (window.TASE?.katki && t !== null && (t -= dt) < 0) { t = null; G.toast('Kaardiserver ei vasta. Tallinn ja Rapla kant on olemas, kaugemale praegu ei saa', 'bad'); }
      if (window.TASE?.hadas > 0 && (u -= dt) < 0) { u = 10; if (!document.getElementById('toasts').textContent.includes('kaart ei tule läbi')) G.toast('kaart ei tule läbi, proovin uuesti', 'bad'); }
    }
  };
});
