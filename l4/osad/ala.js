// A trial of one place (level4.html?test=...): G.varu.ala = { x, z, r, id, nimi } comes from level4.js. A striped band stands around the ground and nobody gets through it, on foot or by car. Without it this part does nothing.
Osa(G => {
  const { P, W, V } = G; let lint = null, tT = 0; const ala = () => G.varu.ala;
  // a trial may have more than one ground (veel: [{ x, z, r, nimi }]): the one he stands in, or flies nearest to, is the one that counts now
  function vaheta(p) { const A = ala(); A.koik ||= [{ x: A.x, z: A.z, r: A.r, nimi: A.nimi }, ...(A.veel || [])]; if (A.koik.length < 2) return; const d = q => Math.hypot(p.x - q.x, p.z - q.z) - q.r, b = A.koik.reduce((m, q) => d(q) < d(m) ? q : m); if (b.x == A.x && b.z == A.z || d(b) > d(A) - 5) return; A.x = b.x; A.z = b.z; A.r = b.r; if (lint) { G.scene.remove(lint); lint.children.forEach((k, i) => { if (!i) { k.geometry.dispose(); k.material.map.dispose(); k.material.dispose(); } }); lint = null; } }
  function tee() {
    const A = ala(), c = document.createElement('canvas'); c.width = 64; c.height = 16; const g = c.getContext('2d'); g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, 64, 16); g.fillStyle = '#d3372b'; for (const x of [-16, 16, 48]) { g.beginPath(); g.moveTo(x, 16); g.lineTo(x + 16, 16); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.x = Math.round(A.r * 2 * Math.PI / 6); t.colorSpace = THREE.SRGBColorSpace; lint = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true, opacity: .8 }), gk = new THREE.CylinderGeometry(A.r, A.r, 1.5, 96, 1, true); for (const y of [1.5, 5, 9]) { const k = new THREE.Mesh(gk, m); k.position.y = y; lint.add(k); } lint.position.set(A.x, 0, A.z); G.scene.add(lint);
  }
  return {
    id: 'ala', fresh: () => ({}), seesKa: true,
    start() { const A = ala(); if (!A) return; const s = document.getElementById('alaCss') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'alaCss' })); s.textContent = '#kaart .filt:not(.punkt),#kaart .all>button{display:none!important}'; if (!A.vaba) G.varu.kaart?.siht({ id: A.id, x: A.x, z: A.z, nimi: A.nimi }); },
    tick(dt) {
      const A = ala(); if (!A) return; if (!W.ilm) vaheta(P.car ? G.car.p : P.p); if (!lint) tee(); lint.visible = !W.ilm; lint.position.y = P.f ? lint.position.y : W.ground(P.p.x, P.p.z); if (P.f || W.ilm || P.sc || P.car && G.car.lend) return; /* who flies the Sivik may go where he wants, but lands inside */
      const p = P.car ? G.car.p : P.p, x = p.x - A.x, z = p.z - A.z, d = Math.hypot(x, z), R = A.r - (P.car ? 4 : 1); if (d < R) return; p.x = A.x + x / d * R; p.z = A.z + z / d * R; if (P.car) { G.car.s *= -.3; G.car.nx = G.car.nz = 0; P.p.copy(p); } else P.v.set(0, 0, 0);
      if (G.t > tT) { tT = G.t + 4; G.toast('Testversiooni ala lõppeb siin', 'bad'); G.fx('hit'); }
    }
  };
});
