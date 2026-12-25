// The ferries to Muhu (Virtsu - Kuivastu) and Hiiumaa (Rohuküla - Heltermaa): a button on the quay, on foot or at the wheel, and everybody sits in the car on the other side. A boat lies at every quay.
Osa(G => {
  const { T, W, P, pick } = G, HIND = 5, R = 130; // R: how near the quay the button is, a harbor whose main road stops short has its own r
  // kai: where the button is (metres of the map); maha: where the car comes ashore, a: facing inland; laev: the boat and how it lies
  const S = {
    virtsu: { kai: [-70537, 95135], maha: [-70531, 95183], a: .37, laev: [-70440, 95088, -.5], sinna: 'kuivastu', nupp: 'Sõida praamiga Muhusse' },
    kuivastu: { kai: [-77255, 95273], maha: [-77375, 95262], a: -1.6, laev: [-77150, 95170, 1.35], sinna: 'virtsu', nupp: 'Sõida praamiga mandrile' },
    rohukyla: { kai: [-75060, 58060], r: 240, maha: [-75085, 58105], a: 2.25, laev: [-75335, 58150, 1.57], sinna: 'heltermaa', nupp: 'Sõida praamiga Hiiumaale' },
    heltermaa: { kai: [-96965, 62405], r: 260, maha: [-97000, 62480], a: -1.05, laev: [-96860, 62350, .8], sinna: 'rohukyla', nupp: 'Sõida praamiga mandrile' }
  };
  const JUTT = ['praami burks on kohustus', 'meri loksub, kõht ka', 'kus siin baar on', 'ma ei oska ujuda, niisama ütlen', 'saared, hoidke õlu', 'kapten on kaine v', 'ma jäin autosse magama'];
  let laev = null, kus = null;
  function ehita() {
    const g = new T.Group(), kast = (x, y, z, w, h, d, c) => W.mesh(new T.BoxGeometry(w, h, d), W.mat(c), x, y, z, g);
    kast(0, 1.2, 0, 13, 3.4, 54, 0x1f4f8a); kast(0, 3.2, 0, 13.2, .6, 54.2, 0xf3f1ea); for (const z of [-30, 30]) kast(0, 1.6, z, 9, 2.6, 8, 0x1f4f8a); kast(0, 5.6, -2, 11, 4.2, 30, 0xf3f1ea); kast(0, 6.2, -2, 11.2, .9, 29, 0x26303a); kast(0, 8.9, -2, 9, 2.4, 14, 0xf3f1ea); kast(0, 9.3, -2, 9.2, .8, 13, 0x26303a);
    for (const x of [-3, 3]) kast(x, 11.6, -10, 1.6, 3.2, 2.2, 0xd6342c); for (const s of [-6.3, 6.3]) for (let z = -24; z <= 24; z += 4) kast(s, 4.1, z, .15, 1.2, .15, 0xf3f1ea);
    W.sulata(g); return g;
  }
  const lahim = () => { const p = P.car ? G.car.p : P.p; return Object.keys(S).find(k => Math.hypot(p.x - S[k].kai[0], p.z - S[k].kai[1]) < (S[k].r || R)); };
  const Z = () => G.S.praam ||= { soite: 0 };
  async function sinna(k) {
    const b = S[S[k].sinna]; G.fx('horn'); const maksis = G.eur >= HIND && G.maksa(HIND);
    if (!await G.kiirsoit(b.maha[0], b.maha[1], b.a)) return; Z().soite++; G.toast(maksis ? `-${HIND} €  praam` : 'piletit polnud, madrus vaatas mujale', maksis ? '' : 'bad'); G.add(30, 'üle mere');
    G.hiljem(1.2, () => { const l = G.crew.filter(q => !q.own && !q.job); G.say(pick(l) || P, pick(JUTT), 2.8); }); G.save();
  }
  return {
    id: 'praam', fresh: () => ({ soite: 0 }),
    tick() {
      if (W.tuba || W.ilm) return; const k = Object.keys(S).find(k => Math.hypot(P.p.x - S[k].laev[0], P.p.z - S[k].laev[1]) < 700);
      if (k === kus) return; kus = k; if (laev) { laev.visible = false; } if (!k) return; laev ||= ehita(); if (!laev.parent) G.scene.add(laev); const [x, z, a] = S[k].laev; laev.position.set(x, 0, z); laev.rotation.y = a; laev.visible = true;
    },
    opts(o) {
      const k = lahim(); if (!k || P.sc || P.lend || G.siire || G.cine || W.ilm || W.tuba || P.car && Math.abs(G.car.s) > 2.2) return; o.push(G.op('praam_' + k, `${S[k].nupp} ${HIND} €`, () => sinna(k)));
    }
  };
});
