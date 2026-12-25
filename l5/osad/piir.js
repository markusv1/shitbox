// While only a part of the country is there (window.TASE.koridor), one is turned round before its edge: nobody walks or drives out into an empty green world.
Osa(G => {
  const R = 500, RING = [[-R, 0], [R, 0], [0, -R], [0, R], [-R, -R], [R, R], [-R, R], [R, -R]], LAUSED = ['siit edasi pole veel midagi. ots ringi', 'kaart lõpeb siin. tagasi', 'seda Eestit pole veel valmis tehtud. keera ümber'];
  const on = (x, z) => G.W.olemas.has(Math.floor(x / 256) * 4096 + Math.floor(z / 256)), sees = p => window.TASE.tallinnas(p.x, p.z) || RING.every(([x, z]) => on(p.x + x, p.z + z));
  let hea = null, t = 0;
  const algus = () => { hea = null; };
  return {
    id: 'piir', start: algus, cont: algus,
    tick(dt) {
      if (!window.TASE?.koridor || (t -= dt) > 0 || G.W.tuba || G.W.ilm || G.P.f) return; t = .2;
      const c = G.P.car ? G.car : G.P;
      if (sees(c.p)) { hea = c.p.clone(); return; }
      if (!hea) return;
      c.p.copy(hea); G.P.p.copy(hea); c.face += Math.PI; G.cv.yaw = c.face; if (G.P.car) G.car.s = 0; else G.P.v.set(0, 0, 0); G.toast(G.pick(LAUSED), 'bad');
    }
  };
});
