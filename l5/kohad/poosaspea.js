// Põõsaspea neem: the stony cape where water birds pass by the million: boulders, the small light beacon, a birdwatcher with a scope, a bench, and eiders to count. Frame: +x east, +z south.
{
  const T = THREE, PI = Math.PI, X = -69928, Z = 22365;
  Koht({
    id: 'poosaspea', nimi: 'Põõsaspea neem', x: X, z: Z, a: 0, r: 60, kaugus: 500, etak: [], takso: [-69911, 22390, -.5],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), o = K.o, y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0, G = () => K.G;
      let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647, kivid = [0x8d877c, 0xa29a8c, 0x76726a].map(c => K.mat(c)), geo = [0, 1, 2].map(i => new T.DodecahedronGeometry(1, 0));
      for (let i = 0, n = 0; i < 600 && n < 70; i++) {
        const x = R() * 60 - 34, z = R() * 70 - 45, X1 = X + x, Z1 = Z + z, h = World.ground(X1, Z1); if (h < -.7 || h > 1.2 || World.mask(X1, Z1) >= 20) continue; n++;
        const r = .15 + R() * R() * .9, m = K.mesh(geo[n % 3], kivid[n % 3], x, h - y0 + r * .2, z); m.scale.set(r, r * .65, r * (.7 + R() * .5)); m.rotation.set(R(), R() * 6, R()); if (r > .45) K.ring(x, z, r * .85, h - y0 - 1, h - y0 + r);
      }
      // the little light beacon
      { const x = 2, z = -6, y = maa(x, z); P.kast(0x9a958a, x - .8, y - .5, z - .8, x + .8, y + .35, z + .8); P.toru(0xf0eee6, x, y + .35, z, .45, .38, 4.2, 10); P.toru(0x3a3a3e, x, y + 4.55, z, .7, .7, .12, 10); P.toru(0xb0342a, x, y + 4.67, z, .35, .35, .6, 8); P.toru(0xb0342a, x, y + 5.27, z, .45, .05, .35, 8); K.ring(x, z, .9, y - 1, y + 5); }
      // bench and the scope on three legs
      { const y = maa(1, 4); P.kast(0x8a6a44, .2, y + .38, 3.7, 2, y + .46, 4.15); P.kast(0x8a6a44, .2, y + .6, 4.14, 2, y + .95, 4.22); for (const x of [.3, 1.85]) P.kast(0x4a3a28, x, y - .2, 3.75, x + .1, y + .9, 4.2); K.takista(.2, y - 1, 3.7, 2, y + .45, 4.22); K.iste(1.1, 3.92, PI, { h: .46, y }); }
      { const x = -3, z = 1, y = maa(x, z); for (const [dx, dz] of [[-.35, .25], [.35, .25], [0, -.4]]) { const m = K.mesh(new T.CylinderGeometry(.025, .025, 1.4, 5), K.mat(0x2a2a2e), x + dx / 2, y + .65, z + dz / 2); m.rotation.set(-dz * .7, 0, dx * .7); } const t = K.mesh(new T.CylinderGeometry(.09, .12, .6, 8), K.mat(0x3a4a34), x, y + 1.42, z); t.rotation.set(0, 0, PI / 2); K.ring(x, z, .35, y - 1, y + 1.5); }
      const sl = K.silt('PÕÕSASPEA\nloe linde, ära jahi', 1.4, .6, { bg: '#2e4a3a' }); { const y = maa(4, 8); sl.position.set(4, y + 1.2, 8.06); K.g.add(sl); P.kast(0x5a4636, 3.95, y - .3, 7.95, 4.05, y + .9, 8.04); K.takista(3.95, y - 1, 7.95, 4.05, y + 1.5, 8.06); }
      P.lopp();
      const vaht = K.inimene({ x: -2, z: 1.7, y: maa(-2, 1.7), a: -1.7, nimi: 'linnuvaatleja Mari', pose: 'seisab', jutt: ['tasa. aulid tulevad', 'siit läheb mööda miljoneid linde', 'loen hommikust saati. kaotasin kolm korda järje', 'aul hüüab: a-aul, a-aul. sellest ka nimi', 'sügisel on siin täitsa hull liiklus'], look: { top: 0x4a5a34, hat: 1, female: 1, age: 48 } });
      // the flocks fly past over the sea, low and in a line
      const tiivad = new T.BufferGeometry(); tiivad.setAttribute('position', new T.Float32BufferAttribute([0, 0, .28, -.55, .1, -.05, 0, 0, -.2, 0, 0, .28, 0, 0, -.2, .55, .1, -.05], 3)); tiivad.computeVertexNormals();
      const mm = K.mat(0x2a2a30, { side: T.DoubleSide }), parv = new T.Group(), linnud = [];
      for (let i = 0; i < 28; i++) { const m = new T.Mesh(tiivad, mm); m.position.set(R() * 3 - 1.5, R() * 1.2, -i * 1.1 - R()); parv.add(m); linnud.push(m); }
      parv.visible = false; K.g.add(parv); K.lahti(parv);
      const D = [.48, .877], P0 = [-36, -30]; parv.rotation.y = Math.atan2(D[0], D[1]);
      let kulg = null, oota = 6, loeb = false;
      const lenda = n => { kulg = 0; linnud.forEach((m, i) => m.visible = i < n); parv.visible = true; };
      K.tick((dt, t) => {
        if (kulg === null) { if (!loeb && (oota -= dt) < 0) lenda(6 + Math.floor(R() * 20)); return; }
        kulg += dt * 9; parv.position.set(P0[0] + D[0] * kulg, -y0 + 1.6 + Math.sin(t * .8) * .4, P0[1] + D[1] * kulg); linnud.forEach((m, i) => { if (m.visible) m.scale.y = Math.sin(t * 11 + i * .6) * 2.2; });
        if (kulg > 105) { kulg = null; parv.visible = false; oota = 8 + R() * 8; }
      });
      K.tegu({ id: 'loe', x: -3, z: 2, y: maa(-3, 2), r: 2.2, label: 'Loe aule', on: () => !loeb && !K.G.P.sc, fn: () => {
        const n = 9 + Math.floor(Math.random() * 14); loeb = true; lenda(n); LAAS.hoia(K, -3, 2.1, -PI / 2 - .25, { y: maa(-3, 2.1), kaua: 8, cam: [0, .1, 3] }); G().say(G().P, 'üks... kaks... kolm...', 3);
        G().hiljem(8.2, () => { loeb = false; const v = [n, n - 3 - (n % 2), n + 4].sort(() => Math.random() - .5); G().vali('mitu auli oli?', v.map(k => ({ label: String(k), fn: () => { if (k == n) { o.aul = (o.aul || 0) + n; G().say(vaht, `täpselt. kokku oled lugenud ${o.aul}`, 2.6); if (!o.oige) { o.oige = 1; G().add(150, 'lugesid aulid üle'); } } else G().say(vaht, `ei. neid oli ${n}. proovi uuesti`, 2.6); } }))); });
      } });
      K.tegu({ id: 'toru', x: -4, z: .2, y: maa(-4, .2), r: 1.2, label: 'Vaata pikksilma', fn: () => { LAAS.ytle(K, 'toru', ['aul. veel üks aul. ja aul', 'üks kajakas vaatab vastu', 'laev. kapten sööb võileiba', 'Soome ei paista. jälle']); } });
      K.tegu({ id: 'viska', x: -8, z: -8, y: maa(-8, -8), r: 3, label: 'Viska kivi merre', fn: () => { G().fx('swing'); G().varu.helid?.mangi('kolks', G().P.p.x, G().P.p.z, .4); LAAS.ytle(K, 'kivi', ['PLUMPS', 'kivi jäi kividele', 'linnud ei teinud väljagi']); } });
    }
  });
}
