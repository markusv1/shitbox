// Haapsalu promenaad: the dolomite bench that plays a little tune, benches and white lamps by the shore, swans on the bay. Frame: +z from the bench towards the water.
{
  const T = THREE, PI = Math.PI, OX = -68887, OZ = 53071, A = 1.9, CA = Math.cos(A), SA = Math.sin(A);
  const KIVI = 0xc9c2ae, KIVI2 = 0xa89f8a, VALGE = 0xf2efe6, ROHE = 0x4a7a5a, PUU = 0xa57c4a, TUME = 0x2b2d30;
  // an own small tune: midi notes and their lengths in beats
  const VIIS = [[64, 1], [67, 1], [71, 2], [69, 1], [67, 1], [64, 2], [62, 1], [64, 1], [67, 1.5], [66, .5], [64, 3]];
  const laulma = K => K.G?.varu?.helid?.mangi('pink', null, null, .8, { f: (t, o, k) => { let q = t; for (const [n, d] of VIIS) { const f = 440 * 2 ** ((n - 69) / 12); k.tone('triangle', f, f, d * .42 + .25, .22, q, o, .03); k.tone('sine', f / 2, f / 2, d * .42, .12, q, o, .05); q += d * .42; } }, dur: 8 });
  const luigelaul = K => K.G?.varu?.helid?.mangi('luik', null, null, .7, { f: (t, o, k) => { for (const [d, f] of [[0, 420], [.5, 390], [1.7, 450], [2.1, 400]]) { k.tone('sawtooth', f, f * 1.12, .3, .08, t + d, o, .05); k.tone('sine', f * 2, f * 1.8, .25, .05, t + d, o, .05); } }, dur: 4 });
  const luik = K => {
    const g = new T.Group(), W = K.mat(0xf7f6f0, { emissive: 0x333330 }), add = (geo, m, x, y, z, rx = 0) => { const q = K.mesh(geo, m, x, y, z); q.rotation.x = rx; g.add(q); return q; };
    add(new T.SphereGeometry(.34, 8, 6), W, 0, .1, 0).scale.set(.85, .65, 1.5);
    add(new T.ConeGeometry(.17, .42, 6), W, 0, .24, -.55, -1.1);
    add(new T.CylinderGeometry(.055, .085, .5, 6), W, 0, .44, .42, .35); add(new T.CylinderGeometry(.05, .055, .22, 6), W, 0, .74, .52, .1);
    add(new T.SphereGeometry(.085, 7, 5), W, 0, .86, .56).scale.set(1, .9, 1.3); add(new T.ConeGeometry(.04, .18, 5), K.mat(0xe8782c), 0, .83, .7, 1.85);
    K.g.add(g); K.lahti(g); return g;
  };
  Koht({
    id: 'haapsalu_promenaad', nimi: 'Haapsalu promenaad', x: OX, z: OZ, a: A, r: 20, kaugus: 300, takso: [-68893, 53058, 0],
    valis(K) {
      const G = () => K.G, o = K.o, y0 = World.ground(OX, OZ);
      const maa = (x, z) => World.ground(OX + x * CA + z * SA, OZ - x * SA + z * CA) - y0;
      const kast = (c, x0, y0, z0, x1, y1, z1) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false);
      // the dolomite bench: curved seat on thick ends, a tall back with the notes
      const noodid = K.tex(512, 160, g => {
        g.fillStyle = '#cbc4b0'; g.fillRect(0, 0, 512, 160); g.strokeStyle = '#6a6454'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(24, 40 + i * 13); g.lineTo(488, 40 + i * 13); g.stroke(); }
        let x = 60; g.fillStyle = '#3a352a'; for (const [n, d] of VIIS) { const y = 92 - (n - 64) * 4.6; g.beginPath(); g.ellipse(x, y, 8, 6, -.4, 0, 7); g.fill(); g.fillRect(x + 5.5, y - 34, 2.5, 34); x += 26 + d * 8; }
        g.font = 'bold 22px Georgia,serif'; g.textAlign = 'center'; g.fillText('TŠAIKOVSKI PINK', 256, 138);
      });
      kast(KIVI2, -2.2, -.3, -1.1, 2.2, .06, .7);
      for (const s of [-1, 1]) { kast(KIVI, s * 1.75 - .28, 0, -.55, s * 1.75 + .28, .72, .45); K.mesh(new T.CylinderGeometry(.28, .28, 1, 10), K.mat(KIVI), s * 1.75, .72, -.05).rotation.x = PI / 2; kast(KIVI, s * 1.75 - .25, 0, -.85, s * 1.75 + .25, 1.6, -.55); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(KIVI), s * 1.75, 1.75, -.7); }
      kast(KIVI, -1.55, .34, -.45, 1.55, .46, .3); kast(KIVI, -1.55, .46, -.82, 1.55, 1.55, -.62); kast(KIVI2, -1.65, 1.55, -.86, 1.65, 1.68, -.58);
      K.mesh(new T.PlaneGeometry(2.9, .9), noodid, 0, 1.02, -.61);
      K.takista(-2.05, -.5, -.9, 2.05, 1.7, -.55); K.takista(-2.05, -.5, -.55, -1.45, .9, .45); K.takista(1.45, -.5, -.55, 2.05, .9, .45); K.takista(-1.45, -.5, -.55, 1.45, .46, .25);
      K.iste(-.6, -.05, 0, { h: .46 }); K.iste(.6, -.05, 0, { h: .46 });
      // notes that float up while it plays
      const noot = K.tex(64, 64, g => { g.clearRect(0, 0, 64, 64); g.font = '56px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#20356a'; g.fillText('♫', 32, 34); }, { transparent: true }); noot.transparent = true; noot.alphaTest = .3;
      const noodikesed = [0, 1, 2, 3, 4].map(i => { const m = new T.Mesh(new T.PlaneGeometry(.34, .34), noot); m.visible = false; K.g.add(m); K.lahti(m); return m; });
      let laul = 0, kuula = 0;
      const mangi = () => { if (laul > 0) return G().say(G().P, 'lase lõpuni', 1.8); laul = 7; laulma(K); G().say(G().P, 'pink laulab', 2.2); if (!o.laul) { o.laul = 1; G().add(100, 'panid pingi laulma'); } };
      const luiged = () => { kuula = 12; luigelaul(K); const g = G(); g.say(g.P, 'kuulan. ära sega', 2.4); K.G.hiljem?.(3.5, () => { luigelaul(K); g.say(g.P, K.pick(['see ei ole laul, see on nurin', 'ta küsib saia', 'ilusad. ja õelad', 'luik ütles krooks. kultuurne']), 2.8); }); K.G.hiljem?.(8, () => g.varu.elu?.lahe(25)); if (!o.luik) { o.luik = 1; g.add(80, 'kuulasid luiki'); } };
      for (const sc of [0, 1]) { K.tegu({ id: 'laul' + sc, x: sc ? 0 : -1.2, z: sc ? 0 : 1.1, r: sc ? 1.6 : 1.5, sc, on: () => !sc || !!K.G.P.sc?.iste, label: 'Pane pink laulma', fn: mangi }); K.tegu({ id: 'kuula' + sc, x: sc ? 0 : 1.2, z: sc ? 0 : 1.1, r: sc ? 1.6 : 1.5, sc, on: () => !sc || !!K.G.P.sc?.iste, label: 'Kuula luiki', fn: luiged }); }
      // more benches and lamps on the lawn
      for (const [x, z] of [[-6.5, -1], [6.5, -1]]) { const y = maa(x, z); kast(PUU, x - 1, y + .4, z - .3, x + 1, y + .47, z + .25); kast(PUU, x - 1, y + .55, z - .42, x + 1, y + 1, z - .34); for (const q of [-.85, .85]) kast(TUME, x + q - .05, y - .2, z - .4, x + q + .05, y + .62, z + .2); K.takista(x - 1, y - .5, z - .42, x + 1, y + .47, z + .25); K.iste(x, z, 0, { h: y + .47 }); }
      for (const [x, z] of [[-4, -1.6], [4, -1.6], [-10, 0], [10, 0]]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.06, .11, 3.2, 7), K.mat(VALGE), x, y + 1.5, z); K.mesh(new T.ConeGeometry(.28, .25, 6), K.mat(ROHE), x, y + 3.42, z); K.mesh(new T.SphereGeometry(.17, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7030 }), x, y + 3.16, z); K.ring(x, z, .14, y - .5, y + 3); }
      { const x = -3.4, z = 1.6, y = maa(x, z); kast(TUME, x - .05, y - .3, z - .05, x + .05, y + 1.1, z + .05); const s = K.silt('ŠOKOLAADI PROMENAAD', 1.8, .32, { bg: '#4a2e1e', fg: '#f4e6c8' }); s.position.set(x, y + 1.25, z); K.g.add(s); const b = s.clone(); b.position.z = z - .02; b.rotation.y = PI; K.g.add(b); }
      // the lady who feeds the swans
      const py = maa(5.5, 3.5), memm = K.inimene({ x: 5.5, z: 3.5, y: py, a: -.3, nimi: 'memm Salme', jutt: ['istu pinki, ta laulab', 'vanasti suvitasid siin peened härrad', 'luikedele saia ei tohi. annan ikka', 'päikeseloojang on siin tasuta', 'see vasak luik hammustab'], look: { top: 0x7a4a6a, hair: 0xe4e4e4, glasses: 1, age: 77, female: 1 } });
      K.tegu({ id: 'sai', x: 4.5, z: 6, y: maa(4.5, 6), r: 2.2, label: 'Viska luikedele leiba', fn: () => { const g = G(); o.sai = (o.sai || 0) + 1; kutsu = 14; luigelaul(K); g.say(g.P, 'tulge, rukkileib', 2.2); K.G.hiljem?.(4, () => g.say(memm, K.pick(['näed, tulevad', 'nemad leiba ei jäta', 'ise sõid pool ära, eks']), 2.4)); if (o.sai == 1) g.add(60, 'söötsid luiki'); } });
      // swans on the water (sea level is zero)
      const luiki = [[[-68856, 53056], 0], [[-68849, 53064], 2.1], [[-68861, 53045], 4.2], [[-68843, 53050], 1]].map(([[X, Z], f]) => { const dx = X - OX, dz = Z - OZ; return { m: luik(K), x: dx * CA - dz * SA, z: dx * SA + dz * CA, f }; }); let kutsu = 0, lahen = 0;
      K.tick((dt, t) => {
        laul = Math.max(0, laul - dt); kuula = Math.max(0, kuula - dt); kutsu = Math.max(0, kutsu - dt); lahen += ((kutsu > 0 ? 1 : 0) - lahen) * Math.min(1, dt * .5);
        for (const l of luiki) { const u = t * .12 + l.f, x = l.x + Math.sin(u) * 3 - lahen * 4, z = l.z + Math.cos(u * .8) * 2.4; l.m.position.set(x, -y0 + .03 + Math.sin(t * 1.3 + l.f) * .02, z); l.m.rotation.y = Math.atan2(Math.cos(u) * 3, -Math.sin(u * .8) * 1.92); }
        noodikesed.forEach((m, i) => { m.visible = laul > 0; if (!m.visible) return; const k = (t * .25 + i / 5) % 1; m.position.set(-1.3 + i * .65 + Math.sin(t + i) * .15, 1.6 + k * 1.6, -.5); m.scale.setScalar(1 - k * .5); });
      });
    }, tapp: []
  });
}
