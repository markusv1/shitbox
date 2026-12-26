// When the map server of the country does not answer, only Tallinn and the pilot area are there: say so. And say so while a piece of the map is not coming through.
Osa(G => {
  let t = 6, u = 2;
  return {
    id: 'server',
    tick(dt) {
      if (window.TASE?.katki && t !== null && (t -= dt) < 0) { t = null; G.toast('Kaardiserver ei vasta. Tallinn ja Rapla kant on olemas, kaugemale praegu ei saa', 'bad'); }
      if (window.TASE?.hadas > 0 && (u -= dt) < 0) { u = 10; if (!document.getElementById('toasts').textContent.includes('kaart ei tule läbi')) G.toast('kaart ei tule läbi, proovin uuesti', 'bad'); }
    }
  };
});
