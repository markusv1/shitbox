// The boat between Laaksaare quay and Piirissaar harbour: a boat lies at both, a button on the quay takes you and the car across.
Osa(G => {
  const { T, W, P, pick } = G, HIND = 4;
  const S = {
    laaksaare: { kai: [158044, 116497], maha: [158024, 116509], a: -1.03, laev: [158068, 116487, 2.21], silt: [158040, 116503, -.8], sinna: 'piiri', nupp: 'Sõida paadiga Piirissaarde' },
    piiri: { kai: [163355, 112002], maha: [163357, 112010], a: 3.05, laev: [163347.2, 112002, .1], silt: [163357, 111993, 1.57], sinna: 'laaksaare', nupp: 'Sõida paadiga mandrile' }
  };
  const JUTT = ['järv on nagu meri', 'sibul kaasas, kõik hästi', 'kapten ei räägi, hea mees', 'üks kajakas vahib mind', 'ujumisvest haiseb kalale', 'kas saarel pood on'];
  const G3 = {};
  function ehita(k) {
    const q = S[k], g = new T.Group(), kast = (x, y, z, w, h, d, c, p = g) => W.mesh(new T.BoxGeometry(w, h, d), W.mat(c), x, y, z, p);
    kast(0, .35, -1, 4.2, 1.1, 11, 0x2f5f8a); for (const [z, w, d] of [[5.1, 3.2, 1.2], [6.2, 2, 1], [7, .9, .7]]) kast(0, .35, z, w, 1.1, d, 0x2f5f8a); kast(0, .95, -1, 4.35, .14, 11.1, 0xf0eee4); kast(0, 1.95, -2.6, 3, 1.9, 4.2, 0xf0eee4); kast(0, 2.3, -2.6, 3.05, .7, 3.6, 0x23323c); kast(0, 3, -2.6, 3.4, .16, 4.6, 0xb04030); kast(.8, 3.6, -3.8, .35, 1.1, .35, 0x33363a);
    for (const x of [-2.05, 2.05]) { kast(x, 1.55, 2.4, .08, .08, 5, 0xf0eee4); for (let z = 0; z <= 5; z += 1.25) kast(x, 1.28, z, .07, .55, .07, 0xf0eee4); kast(x * 1.04, .8, -.6, .1, .55, .55, 0xd8462c); }
    W.sulata(g); return g;
  }
  const silt = () => {
    const q = S.laaksaare, g = new T.Group(), m = W.label(256, 128, c => { c.fillStyle = '#1f5a7a'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 34px sans-serif'; c.fillText('LAAKSAARE', 128, 44); c.font = 'bold 26px sans-serif'; c.fillText('paat Piirissaarde', 128, 92); });
    for (const x of [-1.1, 1.1]) W.mesh(new T.BoxGeometry(.12, 2.4, .12), W.mat(0x5a4632), x, 1.2, 0, g); for (const a of [0, Math.PI]) { const p = W.mesh(new T.PlaneGeometry(2.6, 1.3), m, 0, 1.9, a ? -.08 : .08, g); p.rotation.y = a; }
    return g;
  };
  const lahim = () => { const p = P.car ? G.car.p : P.p; return Object.keys(S).find(k => Math.hypot(p.x - S[k].kai[0], p.z - S[k].kai[1]) < 35); };
  const Z = () => G.S.tartu_piirissaare_paat ||= { soite: 0 };
  async function sinna(k) {
    const b = S[S[k].sinna]; G.fx('horn'); const maksis = G.eur >= HIND && G.maksa(HIND);
    if (!await G.kiirsoit(b.maha[0], b.maha[1], b.a)) return; Z().soite++; G.toast(maksis ? `-${HIND} €  paat` : 'raha pole, kapten lubas niisama', maksis ? '' : 'bad'); G.add(40, S[k].sinna == 'piiri' ? 'jõudsid Piirissaarele' : 'tulid saarelt tagasi');
    G.hiljem(1.2, () => { const l = G.crew.filter(q => !q.own && !q.job); G.say(pick(l) || P, pick(JUTT), 2.8); }); G.save();
  }
  return {
    id: 'tartu_piirissaare_paat', fresh: () => ({ soite: 0 }),
    tick() {
      if (W.tuba || W.ilm) return;
      for (const k in S) {
        const q = S[k], [x, z, a] = q.laev; let o = G3[k]; const d = Math.hypot(P.p.x - x, P.p.z - z);
        if (d > 600) { if (o) o.g.visible = false; continue; }
        if (!o) { o = G3[k] = { g: ehita(k) }; o.g.position.set(x, 0, z); o.g.rotation.y = a; G.scene.add(o.g); }
        if (o.y == null) { const t = W.tile(x, z), y = t?.osad?.meri?.tase ? t.osad.meri.tase(x - t.x, z - t.z) : null; if (y != null) o.y = y; }
        o.g.visible = o.y != null; if (o.y != null) o.g.position.y = o.y + Math.sin(performance.now() / 900) * .03;
        if (k == 'laaksaare') { if (!o.s && o.y != null) { o.s = silt(); o.s.position.set(q.silt[0], W.ground(q.silt[0], q.silt[1]), q.silt[1]); o.s.rotation.y = q.silt[2]; G.scene.add(o.s); } if (o.s) o.s.visible = d < 600; }
      }
    },
    opts(o) {
      const k = lahim(); if (!k || P.sc || P.lend || G.siire || G.cine || W.ilm || W.tuba || P.car && Math.abs(G.car.s) > 2.2) return; o.push(G.op('paat_' + k, `${S[k].nupp} ${HIND} €`, () => sinna(k)));
    }
  };
});
