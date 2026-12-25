// When the map server of the country does not answer, only Tallinn and the pilot area are there: say so.
Osa(G => {
  let t = 6;
  return { id: 'server', tick(dt) { if (window.TASE?.katki && t !== null && (t -= dt) < 0) { t = null; G.toast('Kaardiserver ei vasta. Tallinn ja Rapla kant on olemas, kaugemale praegu ei saa', 'bad'); } } };
});
