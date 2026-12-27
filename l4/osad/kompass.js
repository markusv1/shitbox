// The compass of everything that flies: a strip of ticks across the top, with the neighbours in place of N S W E, and a yellow mark where the goal lies. It stands where the arrow (juht.js) is otherwise, and a tap on it does what a tap on the arrow does.
Osa(G => {
  const { W, P, V, clamp } = G, PI = Math.PI, H = Math.hypot, $ = i => document.getElementById(i), RIIGID = ['soome', 'sibulamaa', 'läti', 'rootsi']; // clockwise from the north
  const st = document.createElement('style'); st.textContent = `#kompass{position:fixed;left:50%;top:12px;transform:translateX(-50%);width:clamp(250px,42vw,540px);padding:0;border:0;background:none;color:#fff6df;font:700 14px/1.2 "PT Sans",Arial,sans-serif;text-align:center;text-shadow:0 1px 3px #000,0 0 2px #000;z-index:3;pointer-events:auto;translate:0 var(--ny)}#kompass[hidden],.kino #kompass,.kinni #kompass,body:not(.playing) #kompass{display:none}#kompass canvas{display:block;width:100%;height:44px}#kompass span{display:block;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#kompass b{color:#ffd23f}body.kompassiga :is(#suund,#taksoN){display:none!important}
@media(max-width:700px) and (min-height:501px){#kompass{top:106px;width:calc(100vw - 32px)}#kompass canvas{height:34px}body.touch.kompassiga #toasts{top:166px!important}}@media(max-height:500px){body.touch.kompassiga #toasts{top:116px!important}.touch #kompass{left:16px;top:60px;transform:none;width:255px;translate:var(--nv) var(--ny)}#kompass canvas{height:34px}}`; document.head.append(st);
  const e = document.createElement('button'), cv = document.createElement('canvas'), txt = document.createElement('span'), nimi = document.createElement('b'), kaug = document.createTextNode(''), x = cv.getContext('2d'); e.id = 'kompass'; e.hidden = true; e.setAttribute('aria-label', 'Kompass'); txt.append(nimi, kaug); e.append(cv, txt); $('suund').after(e); e.onclick = () => $('suund').click();
  const d = V(), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), km = m => m > 950 ? (m / 1000).toFixed(m > 2e4 ? 0 : 1).replace('.', ',') + ' km' : Math.round(m / 10) * 10 + ' m'; let suund = 0, siht = null, vana = '', tT = 0, on = false;
  const lendab = () => { if (P.car) return !!G.car.lend; if (!P.lend) return false; return on || P.p.y - W.ground(P.p.x, P.p.z) > 8; };
  function kuhu() { const s = G.varu.juht?.siht, l = G.varu.lennukid, q = l?.F && l.siht?.(); if (q && !(s && H(s.x - q[0], s.z - q[1]) < 400)) return { x: q[0], z: q[1], nimi: 'siia' }; return s ? { x: s.x, z: s.z, nimi: s.nimi.replace('★ ', '') } : null; }
  function joonista(b) { // b: where the goal is, clockwise from the north, or null
    const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w) return; const k = [suund.toFixed(3), b?.toFixed(3), w, h].join(); if (k == vana) return; vana = k; if (cv.width != Math.round(w * r) || cv.height != Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h); const y0 = 1, y1 = h - 8, m = (y0 + y1) / 2, px = w / (w > 330 ? 2.7 : 2.3), koht = a => w / 2 + wrap(a - suund) * px; // pixels for one radian
    x.fillStyle = '#2b2018d8'; x.beginPath(); x.roundRect(6, y0, w - 12, y1 - y0, 5); x.fill(); x.save(); x.beginPath(); x.rect(14, 0, w - 28, h); x.clip(); x.lineCap = 'round'; x.strokeStyle = '#fff6df';
    x.font = `400 ${h > 40 ? 21 : 17}px "Lilita One","Arial Black",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; const laiad = RIIGID.map(n => x.measureText(n).width / 2 + 7);
    for (let i = 0; i < 72; i++) { const a = i * PI / 36, X = koht(a); if (X < 0 || X > w) continue; const n = Math.round(i / 18) % 4; if (Math.abs(wrap(a - n * PI / 2)) * px < laiad[n]) continue; const suur = i % 9 == 0, kesk = i % 3 == 0, p = suur ? .34 : kesk ? .2 : .05; x.globalAlpha = kesk ? 1 : .65; x.lineWidth = suur ? 3 : 2; x.beginPath(); x.moveTo(X, m - (y1 - y0) * p); x.lineTo(X, m + (y1 - y0) * p); x.stroke(); }
    x.globalAlpha = 1; x.fillStyle = '#fff6df'; RIIGID.forEach((n, i) => { const X = koht(i * PI / 2); if (X > -80 && X < w + 80) x.fillText(n, X, m + 1); }); x.restore();
    for (const s of [0, 1]) { x.fillStyle = '#c4c9cc'; x.beginPath(); x.roundRect(s ? w - 12 : 0, 0, 12, y1 + 1, 4); x.fill(); x.fillStyle = '#5a5f63'; for (const y of [.25, .75]) { x.beginPath(); x.arc(s ? w - 6 : 6, y1 * y, 2.2, 0, 7); x.fill(); } } // two pieces of the Opel's bumper hold it
    x.fillStyle = '#fff6df'; x.beginPath(); x.moveTo(w / 2, y1 - 3); x.lineTo(w / 2 - 7, h); x.lineTo(w / 2 + 7, h); x.fill();
    if (b !== null) { const v = wrap(b - suund) * px, piir = w / 2 - 24, aar = Math.abs(v) > piir, X = w / 2 + clamp(v, -piir, piir), s = Math.sign(v); x.fillStyle = '#ffd23f'; x.strokeStyle = '#2b2018'; x.lineWidth = 3; x.beginPath(); if (aar) { x.moveTo(X + s * 9, m); x.lineTo(X - s * 6, m - 10); x.lineTo(X - s * 6, m + 10); } else { x.moveTo(X, m - 13); x.lineTo(X + 8, m); x.lineTo(X, m + 13); x.lineTo(X - 8, m); } x.closePath(); x.stroke(); x.fill(); } // out of sight: an arrow at the edge, the shorter way round
  }
  G.varu.kompass = { RIIGID, get on() { return on; }, get suund() { return suund; }, get siht() { return siht; } };
  const kinni = () => { on = false; e.hidden = true; document.body.classList.remove('kompassiga'); vana = ''; };
  return {
    id: 'kompass', seesKa: 1, start: kinni, cont: kinni,
    tick(dt) {
      const o = lendab() && !W.ilm && !W.tuba && !G.cine; if (!o) { if (on) kinni(); return; } if (!on) { on = true; e.hidden = false; document.body.classList.add('kompassiga'); tT = 0; }
      G.cam.getWorldDirection(d); if (H(d.x, d.z) > .2) suund = PI - Math.atan2(d.x, d.z); siht = kuhu(); joonista(siht ? PI - Math.atan2(siht.x - P.p.x, siht.z - P.p.z) : null);
      if ((tT -= dt) < 0) { tT = .25; nimi.textContent = siht ? siht.nimi : ''; kaug.data = siht ? ', ' + km(H(siht.x - P.p.x, siht.z - P.p.z)) : ''; }
    }
  };
});
