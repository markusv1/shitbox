// A little Estonia in the corner while he flies faster than 1000 km/h (computer only): where he is, which way he goes, where he came from. The picture is the sheet that l4/osad/ohust.js paints for the land below.
Osa(G => {
  const { P, touch } = G; if (touch) return { id: 'minikaart' };
  const B = 252, k = 2, c = document.createElement('canvas'), g = c.getContext('2d'), alus = document.createElement('canvas'), LINNAD = { Tallinn: [6, -4], Tartu: [6, 4], 'Pärnu': [6, 4], Narva: [-6, 13, 1], Kuressaare: [6, 4] }; c.id = 'eestiK'; c.hidden = true; c.className = 'hud'; c.style.cssText = `position:fixed;right:12px;top:104px;width:${B}px;border-radius:10px;border:2px solid rgba(20,16,12,.75);box-shadow:0 2px 8px rgba(0,0,0,.35);opacity:.94;pointer-events:none;z-index:5`; document.body.append(c);
  let D = 0, C = null, jalg = [], jT = 0, pT = 0, nah = false;
  function pohi(p) { // the ground of the map once: the painted country, a dark edge of sea, the big towns
    D = p.D; C = p.c; c.width = alus.width = B * k; c.height = alus.height = Math.round(B * k * p.h / p.w); c.style.height = c.height / k + 'px'; const a = alus.getContext('2d'); a.imageSmoothingQuality = 'high'; a.drawImage(p.c, 0, 0, alus.width, alus.height); a.fillStyle = 'rgba(20,24,20,.12)'; a.fillRect(0, 0, alus.width, alus.height);
    a.font = `700 ${11 * k}px "PT Sans",sans-serif`; a.lineJoin = 'round'; for (const q of [...G.varu.ohust.linnad(0).filter(q => q.nimi != 'Tallinn'), { nimi: 'Tallinn', x: 500, z: -800 }]) { const l = LINNAD[q.nimi]; if (!l) continue; const x = (q.x - p.x0) / p.w * alus.width, y = (q.z - p.z0) / p.h * alus.height; a.fillStyle = '#fff'; a.strokeStyle = 'rgba(20,16,12,.85)'; a.lineWidth = 3 * k; a.beginPath(); a.arc(x, y, 2.4 * k, 0, 7); a.stroke(); a.fill(); a.textAlign = l[2] ? 'right' : 'left'; a.strokeText(q.nimi, x + l[0] * k, y + l[1] * k); a.fillText(q.nimi, x + l[0] * k, y + l[1] * k); }
  }
  function joonista(p, a) {
    const X = x => Math.max(8, Math.min(c.width - 8, (x - p.x0) / p.w * c.width)), Y = z => Math.max(8, Math.min(c.height - 8, (z - p.z0) / p.h * c.height)); g.drawImage(alus, 0, 0); g.strokeStyle = 'rgba(255,214,74,.9)'; g.lineWidth = 1.6 * k; g.setLineDash([3 * k, 3 * k]); g.beginPath(); jalg.forEach(([x, z], i) => i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z))); g.lineTo(X(a.p.x), Y(a.p.z)); g.stroke(); g.setLineDash([]);
    g.save(); g.translate(X(a.p.x), Y(a.p.z)); g.rotate(Math.PI - a.face); g.scale(k, k); g.beginPath(); g.moveTo(0, -11); g.lineTo(7.5, 8); g.lineTo(0, 4); g.lineTo(-7.5, 8); g.closePath(); g.fillStyle = '#e8352c'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke(); g.fill(); g.restore();
  }
  const kinni = () => { nah = false; c.hidden = true; };
  return { id: 'minikaart', seesKa: 1, start() { jalg = []; kinni(); }, cont() { jalg = []; kinni(); }, tick(dt) {
    const a = P.car && G.car.lend ? G.car : null, kmh = a ? Math.abs(a.s) * 3.6 : 0; if (!a) { if (jalg.length) jalg = []; if (nah) kinni(); return; }
    if ((jT -= dt) < 0) { jT = .5; const l = jalg[jalg.length - 1]; if (!l || Math.hypot(l[0] - a.p.x, l[1] - a.p.z) > 800) jalg.push([a.p.x, a.p.z]); if (jalg.length > 240) jalg.shift(); }
    const p = G.varu.ohust?.pilt, on = !!p && kmh > (nah ? 900 : 1000) && innerHeight >= 520 && G.S.mode == 'play'; if (!on) { if (nah) kinni(); return; } if (p.D !== D || p.c !== C) pohi(p); if (!nah) { nah = true; c.hidden = false; pT = 0; } if ((pT -= dt) < 0) { pT = .08; joonista(p, a); }
  } };
});
