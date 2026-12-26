// Aafrika rand in Haapsalu: a strip of sand with a giraffe, a wooden bird tower and shallow water to paddle in. Frame: the shore, +z out to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = -69051, OZ = 52800;
  Koht({
    id: 'haapsalu_aafrika_rand', nimi: 'Aafrika rand', x: OX, z: OZ, a: 1.98, r: 16, kaugus: 420, takso: [-69068, 52806, 0], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, y0 = W ? W.ground(OX, OZ) : .3, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const liiv = (x, z) => { const m = Math.max(W ? W.ground(...K.linna(x, z)) + .07 : .1, .07), k = Math.min(1, Math.max(0, (z - 2.5) / 3.5)); return m + (-.35 - m) * k - y0; };
      const P = [], v = (x, z) => [x, liiv(x, z), z];
      for (let x = -9; x < 7; x += 1) for (let z = -3; z < 12; z += 1) P.push(...v(x, z), ...v(x, z + 1), ...v(x + 1, z + 1), ...v(x, z), ...v(x + 1, z + 1), ...v(x + 1, z));
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); geo.computeVertexNormals(); K.mesh(geo, c(0xd9c48c));
      K.pind(-9, -3, 7, 12, liiv);
      // buoys where the shallows end
      for (let x = -8; x <= 6; x += 3.5) K.mesh(new T.SphereGeometry(.18, 8, 6), c(0xd8442a), x, .05 - y0, 12);
      // the giraffe
      { const x = 3.5, z = -.3, y = liiv(x, z), KO = 0xe8b23a, PR = 0x8a4a1c;
        for (const dx of [-.3, .3]) for (const dz of [-.65, .65]) B(x + dx - .1, y - .2, z + dz - .1, x + dx + .1, y + 1.7, z + dz + .1, KO, true);
        B(x - .45, y + 1.6, z - .85, x + .45, y + 2.45, z + .85, KO); B(x - .18, y + 2.3, z + .5, x + .18, y + 4.4, z + .85, KO); B(x - .22, y + 4.25, z + .45, x + .22, y + 4.7, z + 1.35, KO);
        for (const dx of [-.14, .1]) { B(x + dx, y + 4.7, z + .6, x + dx + .05, y + 4.95, z + .65, PR); B(x + dx - .02, y + 4.95, z + .58, x + dx + .07, y + 5.04, z + .67, PR); B(x + dx * 1.6, y + 4.45, z + 1.0, x + dx * 1.6 + .06, y + 4.55, z + 1.08, 0x1d1a16); }
        for (const [a, b] of [[1.75, -.5], [2.05, .1], [1.8, .45]]) for (const s of [-1, 1]) B(x + s * .45 - .02, y + a, z + b - .18, x + s * .45 + .02, y + a + .3, z + b + .16, PR);
        for (const h of [2.7, 3.35, 3.9]) B(x - .19, y + h, z + .55, x + .19, y + h + .28, z + .8, PR); B(x - .04, y + 1.5, z - .95, x + .04, y + 2.2, z - .85, PR); }
      // bird tower: deck at 3 m, a ladder on the land side
      const tx = -6, tz = 0, ty = liiv(tx, tz), H = 3;
      for (const dx of [-1.2, 1.2]) for (const dz of [-1.2, 1.2]) B(tx + dx - .1, ty - .4, tz + dz - .1, tx + dx + .1, ty + H + 2.2, tz + dz + .1, 0x7a5a38, true);
      B(tx - 1.4, ty + H - .12, tz - 1.4, tx + 1.4, ty + H, tz + 1.4, 0x9a7448); K.pind(tx - 1.3, tz - 1.3, tx + 1.3, tz + 1.3, ty + H);
      for (const [x0, z0, x1, z1] of [[-1.3, 1.2, 1.3, 1.3], [-1.3, -1.3, -1.2, 1.3], [1.2, -1.3, 1.3, 1.3], [-1.3, -1.3, 1.3, -1.2]]) { B(tx + x0, ty + H + .9, tz + z0, tx + x1, ty + H + 1, tz + z1, 0x7a5a38); K.takista(tx + x0, ty + H, tz + z0, tx + x1, ty + H + 1.1, tz + z1); }
      B(tx - 1.5, ty + H + 2.2, tz - 1.5, tx + 1.5, ty + H + 2.35, tz + 1.5, 0x5a3a26);
      for (const dx of [-.35, .35]) B(tx + dx - .04, ty, tz - 1.5, tx + dx + .04, ty + H + .1, tz - 1.42, 0x7a5a38); for (let h = .3; h < H; h += .3) B(tx - .35, ty + h, tz - 1.49, tx + .35, ty + h + .05, tz - 1.43, 0x9a7448);
      const m = K.silt('AAFRIKA RAND', 2.2, .5, { bg: '#e8b23a', fg: '#4a2a12' }); m.position.set(0, liiv(0, -2.4) + 1.5, -2.4); m.rotation.y = PI;
      const m2 = K.silt('AAFRIKA RAND', 2.2, .5, { bg: '#e8b23a', fg: '#4a2a12' }); m2.position.set(0, liiv(0, -2.4) + 1.5, -2.36); for (const x of [-1, 1]) B(x - .05, liiv(x, -2.4) - .1, -2.42, x + .05, liiv(0, -2.4) + 1.3, -2.34, 0x7a5a38, true);
      const vaatleja = K.inimene({ x: -3.6, z: 1.4, y: liiv(-3.6, 1.4), a: .3, nimi: 'linnuvaatleja Ants', pose: 'seisab', jutt: ['luik, luik, part, luik', 'kaelkirjak ei lase end häirida', 'torni mahub kaks ja binokkel', 'vesi on põlvini. kõigil, ka lühikestel'], look: { top: 0x5a6a3a, hair: 0x8a8a80, glasses: 1, age: 59 } });
      const liigu = (x, z, y) => { const g = G(), [X, Z] = K.linna(x, z); g.P.p.set(X, y0 + y + .05, Z); g.P.v.set(0, 0, 0); g.fx('pick'); };
      K.tegu({ id: 'torni', x: tx, z: tz - 2.2, y: ty, r: 1.4, label: 'Roni linnutorni', fn() { liigu(tx, tz - .6, ty + H); if (!K.o.torn) { K.o.torn = 1; G().add(50, 'ronisid linnutorni'); } } });
      K.tegu({ id: 'alla', x: tx, z: tz - .6, y: ty + H, r: 1.2, label: 'Roni alla', fn() { liigu(tx, tz - 2.2, ty); } });
      K.tegu({ id: 'linnud', x: tx, z: tz + .3, y: ty + H, r: 1.8, label: 'Vaata linde', fn() { const g = G(); g.say(g.P, K.pick(['kakskümmend luike ja üks kilekott', 'seal ujub... Kerbi müts v', 'üks part vaatab vastu']), 2.6); } });
      K.tegu({ id: 'kirjak', x: 2.4, z: .6, y: liiv(2.4, .6), r: 1.5, label: 'Räägi kaelkirjakuga', fn() { const g = G(), n = K.o.kirjak = (K.o.kirjak || 0) + 1; g.say(g.P, ['kuidas ilm üleval on', 'sa oled kodust kaugel', 'ta ei vasta. uhke'][(n - 1) % 3], 2.4); if (n == 3) { g.add(40, 'ajasid kaelkirjakuga juttu'); g.say(vaatleja, 'mulle ta vahel noogutab', 2.4); } } });
      // paddling in the shallows
      let uju = null, t0 = 0;
      const valja = () => { const g = G(); if (uju && g.P.sc === uju) { g.P.sc = null; g.P.p.set(...uju.out.slice(0, 3)); g.P.face = uju.out[3]; g.P.v.set(0, 0, 0); } uju = null; };
      K.tick(dt => { if (!uju) return; if (K.G.P.sc !== uju) { uju = null; return; } t0 += dt; const x = Math.sin(t0 * .4) * 4, [X, Z] = K.linna(x, 8.5); uju.x = X; uju.z = Z; uju.face = 1.98 + Math.atan2(Math.cos(t0 * .4), 0); if (Math.sin(t0 * 5) > .97) G().puff?.(G().V(X, .05, Z), 3, 0xcfe4ee, { sp: 1, up: 2 }); if (t0 > 20) { valja(); G().say(G().P, 'brrr. tore oli', 2.4); } });
      K.tegu({ id: 'uju', x: 0, z: 6.5, y: liiv(0, 6.5), r: 2.5, label: 'Mine ujuma', fn() { const g = G(); if (g.P.sc) return; const [ux, uz] = K.linna(0, 6); t0 = 0; uju = g.P.sc = { x: ux, y: -.12, z: uz, face: 1.98, cam: [1.98 + PI + .6, .4, 5], out: [ux, y0 + liiv(0, 6), uz, 1.98 + PI], pose: (m, t) => { m.body.rotation.x = PI / 2; m.body.position.set(0, .12, -.85); m.armL?.rotation.set(-2.4 + Math.sin(t * 5) * .8, 0, .2); m.armR?.rotation.set(-2.4 - Math.sin(t * 5) * .8, 0, -.2); m.legL?.rotation.set(Math.sin(t * 8) * .3, 0, 0); m.legR?.rotation.set(-Math.sin(t * 8) * .3, 0, 0); } }; g.fx('splash'); g.say(g.P, K.pick(['KÜLM', 'põhi on käeulatuses', 'ma ujun. peaaegu']), 2.2); if (!K.o.uju) { K.o.uju = 1; g.add(80, 'käisid Aafrikas ujumas'); } } });
      K.tegu({ id: 'veest', x: 0, z: 8, r: 2, sc: 1, on: () => !!uju && K.G.P.sc === uju, label: 'Tule veest välja', fn: valja });
    }
  });
}
