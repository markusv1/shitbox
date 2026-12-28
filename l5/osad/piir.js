// While only a part of the country is there (window.TASE.koridor), one is turned round before its edge: nobody walks or drives out into an empty green world.
// He is put back a little inside the line, not on it, and left alone while he lies or sits somewhere.
Osa(G => {
  const R = 500, LAUSED = ['siit edasi pole veel midagi. ots ringi', 'kaart lõpeb siin. tagasi', 'seda Eestit pole veel valmis tehtud. keera ümber'];
  const on = (x, z) => G.W.olemas.has(Math.floor(x / 256) * 4096 + Math.floor(z / 256)), sees = (p, r) => window.TASE.tallinnas(p.x, p.z) || [[-r, 0], [r, 0], [0, -r], [0, r], [-r, -r], [r, r], [-r, r], [r, -r]].every(([x, z]) => on(p.x + x, p.z + z));
  let hea = null, t = 0, oeldud = -99, teel = null;
  const algus = () => { hea = teel = null; oeldud = -99; }, utle = () => { if (G.t - oeldud > 6) { oeldud = G.t; G.toast(G.pick(LAUSED), 'bad'); } };
  return {
    id: 'piir', start: algus, cont: algus,
    tick(dt) {
      if (!window.TASE?.koridor || (t -= dt) > 0 || G.P.car && G.car.lend || G.W.tuba || G.W.ilm || G.P.f || G.P.sc) return; t = .2;
      const c = G.P.car ? G.car : G.P;
      if (hea && Math.hypot(c.p.x - hea.x, c.p.z - hea.z) > 2000 && on(c.p.x, c.p.z)) hea = null; // a train or a teleport brought him here: not back over half the country, and left alone until he is inside the line again
      if (G.P.lend) { if (sees(c.p, R + 40)) hea = c.p.clone(); else if (hea && !sees(c.p, R)) { G.cv.yaw = Math.atan2(hea.x - c.p.x, hea.z - c.p.z); utle(); } return; } // in the air he turns round in an arc, no jump
      if (G.W.mask(c.p.x, c.p.z) >= 20) teel = c.p.clone();
      if (teel && Math.hypot(c.p.x - teel.x, c.p.z - teel.z) < 60) { // on a road or by it he is never turned round far from the end: the arrow leads along roads, some of them right by the end
        if (window.TASE.tallinnas(c.p.x, c.p.z) || on(c.p.x + Math.sin(c.face) * 12, c.p.z + Math.cos(c.face) * 12)) { hea = c.p.clone(); return; }
        utle(); if (!G.P.car) { c.face += Math.PI; G.cv.yaw = c.face; G.P.v.set(0, 0, 0); } return; // the car stops by itself where nothing stands, a walker is turned
      }
      if (sees(c.p, R + 40)) { hea = c.p.clone(); return; }
      if (!hea || sees(c.p, R)) return;
      c.p.copy(hea); G.P.p.copy(hea); c.face += Math.PI; G.cv.yaw = c.face; if (G.P.car) G.car.s = 0; else G.P.v.set(0, 0, 0); utle();
    }
  };
});
