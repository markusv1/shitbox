// While only a part of the country is there (window.TASE.koridor), one is turned round before its edge: nobody walks or drives out into an empty green world.
// He is put back a little inside the line, not on it, and left alone while he lies or sits somewhere.
Osa(G => {
  const R = 500, LAUSED = ['siit edasi pole veel midagi. ots ringi', 'kaart lõpeb siin. tagasi', 'seda Eestit pole veel valmis tehtud. keera ümber'];
  const on = (x, z) => G.W.olemas.has(Math.floor(x / 256) * 4096 + Math.floor(z / 256)), sees = (p, r) => window.TASE.tallinnas(p.x, p.z) || [[-r, 0], [r, 0], [0, -r], [0, r], [-r, -r], [r, r], [-r, r], [r, -r]].every(([x, z]) => on(p.x + x, p.z + z));
  let hea = null, t = 0, oeldud = -99;
  const algus = () => { hea = null; oeldud = -99; };
  return {
    id: 'piir', start: algus, cont: algus,
    tick(dt) {
      if (!window.TASE?.koridor || (t -= dt) > 0 || G.W.tuba || G.W.ilm || G.P.f || G.P.sc) return; t = .2;
      const c = G.P.car ? G.car : G.P;
      if (sees(c.p, R + 40)) { hea = c.p.clone(); return; }
      if (!hea || sees(c.p, R)) return;
      c.p.copy(hea); G.P.p.copy(hea); c.face += Math.PI; G.cv.yaw = c.face; if (G.P.car) G.car.s = 0; else G.P.v.set(0, 0, 0); if (G.t - oeldud > 6) { oeldud = G.t; G.toast(G.pick(LAUSED), 'bad'); }
    }
  };
});
