// Kuressaare sadam: the yacht harbour across the bay from the castle: a jetty with moored yachts, a skipper and a boat ride out to look at the castle. Frame: the quay, +z out over the water.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf0eee6, PU = 0x8a5c36, HA = 0x55595f;
  const jaht = (K, x, y, z, a, col) => {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); K.lahti(g);
    const M = (geo, c, px, py, pz) => { const m = new T.Mesh(geo, K.mat(c, { side: T.DoubleSide })); m.position.set(px, py, pz); g.add(m); return m; };
    M(new T.BoxGeometry(2, .7, 4.6), col, 0, .1, -.4); M(new T.ConeGeometry(1, 1.9, 4, 1).rotateY(PI / 4).scale(1.41, 1, .5).rotateX(H2), col, 0, .1, 2.85); M(new T.BoxGeometry(1.8, .08, 4.4), PU, 0, .48, -.4);
    return { g, M };
  };
  function valis(K) {
    const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, vesi = (x, z) => { const w = W?.vesi?.(...K.linna(x, z)); return w == null ? null : w - K.g.position.y; };
    const vy = vesi(0, 20) ?? maa(0, 20) + 1.4, h0 = maa(0, -5), h = Math.max(h0, vy + .45), PUU = K.mat(0x9a7a52);
    const lapp = (x0, z0, x1, z1, y0, y1, m = PUU) => K.box(x0, y0, z0, x1, y1, z1, m, false);
    lapp(-1.5, -1, 1.5, 20, h - .2, h); lapp(-6, 20, 6, 24, h - .2, h);
    for (let z = -5; z < -1; z += .5) lapp(-1.5, z, 1.5, z + .5, Math.min(h0, h) - .8, h0 + (h - h0) * (z + 5.5) / 4.5);
    K.pind(-6, -5, 6, 24, (x, z) => Math.abs(x) <= 1.5 && z >= -5 && z < -1 ? h0 + (h - h0) * (z + 5) / 4 : Math.abs(x) <= 1.5 && z >= -1 && z <= 20.1 || Math.abs(x) <= 6 && z >= 20 && z <= 24 ? h : -1e9);
    const reel = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2; K.kastR(mx, mz, a, L / 2, .06, h + .92, h + 1, K.mat(VA), false); for (let j = 0, n = Math.ceil(L / 2); j <= n; j++) K.kastR(x0 + (x1 - x0) * j / n, z0 + (z1 - z0) * j / n, a, .05, .05, h - 1.6, h + 1, K.mat(HA), false); K.kastR(mx, mz, a, L / 2, .1, h - 1, h + 1.1, null, true); };
    for (const s of [-1, 1]) { reel(s * 1.5, -1, s * 1.5, 20); reel(s * 1.5, 20, s * 6, 20); reel(s * 6, 20, s * 6, 24); } reel(-6, 24, 6, 24);
    [[-3.8, 4, VA], [3.8, 5, 0x2a4a6a], [-3.8, 9, 0xc03a30], [3.8, 11, VA], [-3.8, 15, 0x3f7a5a], [3.8, 16, VA], [-9, 22, 0x2a4a6a]].forEach(([x, z, col], i) => { const j = jaht(K, x, vy, z, i % 2 ? PI : 0, col); j.M(new T.CylinderGeometry(.05, .07, 8, 6), 0xd8d8d8, 0, 4.4, .3); j.M(new T.CylinderGeometry(.04, .04, 2.6, 5).rotateX(H2), 0xd8d8d8, 0, 1.6, -1); if (i % 3 == 0) j.M(new T.ConeGeometry(1.1, 6, 3).scale(.08, 1, 1), 0xf4f1e8, 0, 4.9, -.6); else j.M(new T.ConeGeometry(.22, 2.4, 5).rotateX(H2), 0xe8e0d0, 0, 1.75, -1); });
    { const y = maa(-4.5, -4); lapp(-4.6, -4.1, -4.4, -3.9, y - .5, y + 2.2, K.mat(HA)); K.takista(-4.65, y, -4.15, -4.35, y + 2.2, -3.85); const s = K.silt('KURESSAARE SADAM\nlinnus paistab üle lahe', 3.4, 1.1, { bg: '#2a4a6a', fg: '#ffffff' }); s.position.set(-4.5, y + 2.7, -3.9); const t = K.silt('KURESSAARE SADAM\nlinnus paistab üle lahe', 3.4, 1.1, { bg: '#2a4a6a', fg: '#ffffff' }); t.position.set(-4.5, y + 2.7, -4.1); t.rotation.y = PI; }
    K.asi('pink', 4.5, -3.5, 0, { y: maa(4.5, -3.5) }); K.asi('prygikast', 6.5, -3.5, 0, { y: maa(6.5, -3.5) });
    // the excursion boat
    const PAAT = [0, 26.5], A = H2, TEE = [PAAT, [30, 45], [80, 40], [130, 60], [170, 90], [150, 130], [80, 110], [30, 70], [-4, 34], PAAT];
    const b = jaht(K, PAAT[0], vy, PAAT[1], A, VA); b.M(new T.BoxGeometry(1.5, .12, .4), 0x2a4a6a, 0, .9, -1.2); b.M(new T.CylinderGeometry(.03, .03, 1.2, 5), HA, 0, 1.1, 2.6); b.M(new T.PlaneGeometry(.6, .4).rotateY(H2), 0x2f62b0, 0, 1.5, 2.3);
    const PIK = TEE.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - TEE[i][0], p[1] - TEE[i][1]), 0);
    let q = null, l = 0, a = A, hyytud = 0;
    const koju = () => { q = null; l = 0; a = A; b.g.position.set(PAAT[0], vy, PAAT[1]); b.g.rotation.y = a; };
    const maha = () => { const g = G(), s = q; koju(); if (s && g.P.sc === s) { g.P.sc = null; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.v?.set(0, 0, 0); } };
    const kus = () => { let d = l; for (let i = 0; i < TEE.length - 1; i++) { const [ax, az] = TEE[i], [bx, bz] = TEE[i + 1], n = Math.hypot(bx - ax, bz - az); if (d <= n) return [ax + (bx - ax) * d / n, az + (bz - az) * d / n, Math.atan2(bx - ax, bz - az)]; d -= n; } return [PAAT[0], PAAT[1], A]; };
    const istmele = () => { const x = b.g.position.x - Math.sin(a) * 1.2, z = b.g.position.z - Math.cos(a) * 1.2, c = G().koht(K, x, z, a, 0); q.x = c.x; q.z = c.z; q.face = c.face; q.y = K.g.position.y + b.g.position.y + .92; };
    const kapten = K.inimene({ x: -3.6, z: 22.8, y: h, a: H2, nimi: 'kipper Aivar', pose: 'seisab', jutt: ['linnus on siit kõige ilusam', 'tuul on läänest. nagu alati', 'sügavust on. ära kontrolli', 'see valge on minu. see teine ka mitte'], look: { top: 0x1f2f4a, hair: 0xc8c8c8, age: 59, hat: 1 } });
    K.tick((dt, t) => {
      if (!q) { b.g.position.y = vy + Math.sin(t * 1.4) * .04; return; }
      const g = G(); if (g.P.sc !== q) return koju();
      l = Math.min(PIK, l + dt * 7); const [x, z, s] = kus(); a += Math.atan2(Math.sin(s - a), Math.cos(s - a)) * Math.min(1, dt * 1.6); b.g.position.set(x, vy + Math.sin(t * 2.3) * .08, z); b.g.rotation.y = a; istmele();
      if (!hyytud && l > PIK * .45) { hyytud = 1; g.say(g.P, 'näe, linnus! päris suur', 3); }
      if (l >= PIK) { g.say(g.P, 'maa. minu vana sõber', 2.6); if (!o.soit) { o.soit = 1; g.add(150, 'sõitsid Kuressaare lahel paadiga'); } maha(); }
    });
    K.tegu({ id: 'paat', x: 0, z: 23, y: h, r: 1.6, label: 'Sõida paadiga, 5 €', on: () => !G().P.sc, fn: () => {
      const g = G(); if (!g.maksa?.(5)) return g.say(kapten, 'aerutada saab tasuta', 2.4);
      const c = g.koht(K, 0, 23, 0, h); l = 0; a = A; hyytud = 0;
      q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: 1, out: [c.x, c.y, c.z, c.face], pose: (m, t) => g.sit(m, t), vaade: cam => { const X = q.x, Z = q.z; cam.position.set(X - Math.sin(q.face) * 7, q.y + 3.2, Z - Math.cos(q.face) * 7); cam.lookAt(X + Math.sin(q.face) * 4, q.y + .6, Z + Math.cos(q.face) * 4); } };
      istmele(); g.say(kapten, 'istu keskel. palun', 2.8);
    } });
    K.tegu({ id: 'paadist', sc: 1, x: 0, z: 23, label: 'Mine kaldale tagasi', on: () => !!q && G().P.sc === q, fn: maha });
    K.tegu({ id: 'linnus', x: 4.5, z: 22.5, y: h, r: 1.4, label: 'Vaata linnust', on: () => !G().P.sc, fn: () => { const g = G(); g.say(g.P, K.pick(['seal elas piiskop. merevaatega', 'kivid paistavad siia ära', 'jahiga piiskop. unistan']), 2.6); if (!o.vaade) { o.vaade = 1; g.add(30, 'vaatasid sadamast linnust'); } } });
    K.tegu({ id: 'jahid', x: 0, z: 12, y: h, r: 1.4, label: 'Imetle jahte', on: () => !G().P.sc, fn: () => G().say(G().P, K.pick(['see maksab rohkem kui maja', 'Opel ei uju. proovimata', 'mast on kõrge, unistus kõrgem']), 2.4) });
  }
  Koht({ id: 'kuressaare_jahisadam', nimi: 'Kuressaare sadam', x: -131803, z: 130944, a: 1.159, r: 30, kaugus: 350, etak: [], takso: [-131814, 130939, -.41], tapp: [], valis });
}
