// What Kerbi maja leaves in the yard of Telliskivi 59: the stakes while it is being marked out, and afterwards the small crooked pavilion with the sign that one may go in. Thin walls, nothing to get stuck on.
{
  const T = THREE, PI = Math.PI;
  // middle of the plot and the corners in the order the plan gives them
  const P0 = [-638, -1436.5], VAIAD = [[-639.9, -1436.3], [-637.8, -1434.6], [-636.1, -1436.7], [-638.2, -1438.4]];
  Osa(G => {
    const { W, P } = G; let g = null, mis = '';
    G.varu.kerbiplats = { P0, VAIAD };
    function ehita(n, valmis) {
      const q = new T.Group(), y = W.ground(...P0), mt = {}, M = c => mt[c] ||= new T.MeshLambertMaterial({ color: c }), b = (p, w, h, d, c, x, yy, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, yy, z); p.add(m); return m; };
      if (!valmis) { for (let i = 0; i < n; i++) { const [x, z] = VAIAD[i]; const v = b(q, .1, .7, .1, 0xc8a060, x, W.ground(x, z) + .3, z); v.rotation.z = (i % 2 ? .2 : -.15); b(q, .12, .12, .12, 0xd8322c, x, W.ground(x, z) + .68, z); } }
      else {
        const h = new T.Group(); h.position.set(P0[0], y, P0[1]); h.rotation.y = 5.685 + .09; q.add(h);
        const sein = (w, hh, x, z, a, c, k = 0) => { const s = new T.Group(); s.position.set(x, 0, z); s.rotation.y = a; h.add(s); const m = b(s, w, hh, .09, c, 0, hh / 2, 0); m.rotation.z = k; return s; };
        sein(2.8, 2.5, 0, -1.4, 0, 0xb9b4a8, .04); sein(2.8, 2.2, -1.4, 0, PI / 2, 0x9a9488, -.06); sein(2.8, 2.7, 1.4, 0, PI / 2, 0xc8c2b4, .05); sein(.75, 2.3, -1.02, 1.4, 0, 0xb9b4a8, -.05); sein(.75, 2.45, 1.02, 1.4, 0, 0xb9b4a8, .07);
        const k = b(h, 3.3, .12, 3.3, 0x3a3d42, .05, 2.6, 0); k.rotation.set(.05, .12, -.11);
        for (let i = 0; i < 3; i++) b(h, .3, .22, .02, 0x14100c, -.8 + i * .75, 1.2 + (i % 2) * .5, -1.34);
        const korsten = b(h, .24, 1, .24, 0xe9e6dc, .8, 3.1, -.5); korsten.rotation.z = -.2; b(h, .26, .2, .26, 0xc8893a, .7, 3.55, -.5).rotation.z = -.2;
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const x = cv.getContext('2d'); x.fillStyle = '#f4f1e8'; x.fillRect(0, 0, 256, 96); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#b0431f'; x.font = '42px "Lilita One","Arial Black",sans-serif'; x.fillText('SISSE VÕIB', 128, 36, 244); x.fillStyle = '#17181a'; x.font = '20px Arial,sans-serif'; x.fillText('Kerbi maja. 1 : 1', 128, 74, 240);
        const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; const silt = new T.Mesh(new T.PlaneGeometry(1.5, .56), new T.MeshBasicMaterial({ map: tx })); silt.position.set(.1, 2.28, 1.56); silt.rotation.z = -.07; h.add(silt);
      }
      return q;
    }
    function puhasta() { if (!g) return; g.removeFromParent(); g.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); g = null; mis = ''; }
    return { id: 'kerbipaviljon', seesKa: 1, fresh: () => ({}), tick() {
      const S = G.S, o = S.lugu?.id == 'kerbimaja' ? S.lugu.o : null, valmis = !!(o?.pavil || !o && S.tehtud?.kerbimaja), n = o?.vaiad || 0, k = (valmis || n) && !W.ilm && Math.hypot(P.p.x - P0[0], P.p.z - P0[1]) < 220 && W.on(...P0) ? (valmis ? 'v' : n) + ':' + Math.round(W.ground(...P0) * 2) : '';
      if (k == mis) return; puhasta(); if (!k) return; mis = k; g = ehita(n, valmis); G.scene.add(g);
    } };
  });
}
