// Kihnu harbour: a mitten stall of an island woman in a striped skirt, nets to dry, bollards, an anchor and the name board. Frame: the stall yard, +z towards the sea (north).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VV = [0xb8261f, 0x1f1c22, 0xf0ead8, 0x23427a, 0x2f6a3a];
  const kinnas = (mat, p, x, y, z, a, b) => { const o = (g, m, dx, dy) => World.mesh(g, mat(m), x + dx, y + dy, z, p); o(new T.BoxGeometry(.13, .17, .05), a, 0, 0); o(new T.BoxGeometry(.05, .08, .05), a, .085, -.01); o(new T.BoxGeometry(.135, .035, .055), b, 0, .02); o(new T.BoxGeometry(.11, .06, .055), b, 0, -.11); };
  Koht({
    id: 'kihnu_sadam', nimi: 'Kihnu sadam', x: -40868, z: 143584, a: PI, r: 16, kaugus: 400, takso: [-40880, 143590, 1.57],
    valis(K) {
      const y = LAAS_E.maa(K), ly = y(0, -2), m = c => K.mat(c);
      K.asi('laas_lett', 0, -2, 0, { y: ly, col: 0x23427a });
      for (let i = 0; i < 7; i++) kinnas(m, K.g, -.9 + i * .3, ly + 1.85, -1.62, VV[i % 5], VV[(i + 2) % 5]);
      K.box(-1.1, ly + 1.98, -1.65, 1.1, ly + 2.02, -1.59, m(0x6a5038), false);
      for (let i = 0; i < 5; i++) K.box(-.85 + i * .4, ly + .97, -2.15, -.6 + i * .4, ly + 1.03, -1.85, m(VV[(i + 1) % 5]), false);
      const t = K.inimene({ x: 0, z: -2.8, a: 0, y: ly, nimi: 'käsitöönaine Rosaali', pose: 'seisab', jutt: ['igal kindal oma kiri. sama paari kaks korda ei saa', 'punane seelik rõõmu jaoks. täna on rõõm', 'mees on merel, mina olen poes', 'külgkorviga mootorratas on õige auto'], look: { top: 0xf0ead8, hair: 0x998877, age: 66 } });
      // her striped skirt
      for (let i = 0; i < 20; i++) { const s = K.mesh(new T.CylinderGeometry(.25, .42, .85, 2, 1, true, i / 20 * PI * 2, PI / 10), K.mat([0xb8261f, 0xb8261f, 0x1f1c22, 0xb8261f, 0xe8b52c, 0xb8261f, 0x2f6a3a, 0xb8261f, 0xf0ead8, 0x23427a][i % 10], { side: T.DoubleSide }), 0, ly + .5, -2.8); }
      K.tegu({ id: 'kindad', x: 0, z: -.8, y: ly, r: 1.4, label: 'Osta kindad (8 €)', fn: () => LAAS_E.ost(K, 'kihnu_kindad', 'Kihnu kindad', 8, () => { const g = new T.Group(); kinnas(m, g, -.07, 0, 0, VV[0], VV[2]); kinnas(m, g, .07, -.03, .04, VV[0], VV[2]); return g; }, t, { t: 'kanna terveks. ära õllesse kasta' }) });
      // nets hung to dry
      const vork = K.tex(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#3a4a40'; g.lineWidth = 2; for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.moveTo(i, 128); g.lineTo(i + 128, 0); g.stroke(); } }); vork.alphaTest = .4; vork.side = T.DoubleSide;
      const vy = y(-6, 0); for (const z of [-2, 1, 4]) { K.box(-6.06, vy - .2, z - .06, -5.94, vy + 2.2, z + .06, m(0x6a5038), false); K.ring(-6, z, .12, vy - 1, vy + 2.2); }
      K.mesh(new T.PlaneGeometry(6, 1.5), vork, -6, vy + 1.35, 1).rotation.y = H2; for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.09, 7, 5), m(0xe06a1c), -6, vy + 2.1, -1.6 + i * 1.04);
      // bollards, an anchor, crates
      for (const x of [-3, 0, 3]) { const by = y(x, 5); K.mesh(K.cyl(.16, .2, .5, 8), m(0x22262a), x, by + .25, 5); K.mesh(K.cyl(.24, .24, .1, 8), m(0x22262a), x, by + .55, 5); K.ring(x, 5, .25, by - 1, by + .6); }
      const ay = y(5, 0), H = m(0x2e3236); K.box(4.94, ay, -.06, 5.06, ay + 1.5, .06, H, false); K.box(4.6, ay + 1.2, -.05, 5.4, ay + 1.3, .05, H, false); K.mesh(new T.TorusGeometry(.55, .06, 6, 14, PI), H, 5, ay + .6, 0).rotation.z = PI; K.mesh(new T.TorusGeometry(.14, .04, 5, 10), H, 5, ay + 1.62, 0); K.takista(4.4, ay - 1, -.2, 5.6, ay + 1.6, .2);
      for (const [x, z, h] of [[3, -2.2, 0], [3.7, -2, 0], [3.3, -2.1, .42]]) { const by = y(x, z) + h; K.box(x - .3, by, z - .22, x + .3, by + .4, z + .22, m(0x9a7a4a), !h); }
      K.tegu({ id: 'ankur', x: 5, z: 1.1, y: ay, r: 1, label: 'Tõsta ankrut', fn: () => { const g = K.G; g.say(g.P, K.pick(['ei liigu. selg liikus', 'see hoiab saart paigal', 'jätan järgmisele']), 2.4); } });
      LAAS_E.silt(K, 'KIHNU SADAM', 3, y(3, 3), 3, PI, 2.4, '#23427a', '#f4f0e4');
      K.inimene({ x: -3.5, z: 2.5, a: 2.4, y: y(-3.5, 2.5), nimi: 'kalamees Jaan', pose: 'seisab', jutt: ['praam läheb siis, kui läheb', 'tuul on põhjast. või lõunast. tuul on', 'naised valitsevad, mina parandan võrku', 'räim on kalade kuningas, ära vaidle'], look: { top: 0x2a3a5a, hair: 0x776655, age: 58 } });
    }
  });
}
