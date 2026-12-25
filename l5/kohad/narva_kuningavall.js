// Narva Kuningavall: a grassed earth bastion with a limestone foot on the edge of the old town, a cannon and a bench on top, roll down the slope. Frame: world axes, the origin in the middle of the mound.
{
  const PI = Math.PI, H2 = PI / 2, OX = 196414, OZ = -1921, W = 20, D = 15, H = 4.2;
  const kohev = (x, z) => Math.max(0, Math.min(H, Math.min(W - Math.abs(x), D - Math.abs(z)) * .6));
  const korg = (x, z) => World.ground(OX + x, OZ + z) - World.ground(OX, OZ) + kohev(x, z) + .03;
  const val = (K, P, samm, kova) => {
    const nx = Math.round(2 * W / samm), nz = Math.round(2 * D / samm), p = (i, j) => { const x = -W + i * 2 * W / nx, z = -D + j * 2 * D / nz; return [x, korg(x, z), z]; };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = p(i, j + 1), b = p(i + 1, j + 1), c = p(i + 1, j), d = p(i, j), k = kohev((a[0] + b[0]) / 2, (a[2] + d[2]) / 2), m = k >= H - .1 ? 0x6f8a45 : (i + j) % 7 == 0 ? 0x5e7a3a : 0x647f3e; P.nel(m, a, b, c, d); }
    for (let x = -W; x < W; x += 2) for (const s of [-1, 1]) { const y = korg(x + 1, s * D); P.plokk((x & 2) ? 0xbab29c : 0xa9a18c, x + .06, y - 1, s * D - .3, x + 1.94, y + .45, s * D + .3); if (kova) K.takista(x + .06, y - 1, s * D - .3, x + 1.94, y + .4, s * D + .3); }
    for (let z = -D; z < D - 1; z += 2) for (const s of [-1, 1]) { const y = korg(s * W, z + 1); P.plokk((z & 2) ? 0xbab29c : 0xa9a18c, s * W - .3, y - 1, z + .06, s * W + .3, y + .45, z + 1.94); if (kova) K.takista(s * W - .3, y - 1, z + .06, s * W + .3, y + .4, z + 1.94); }
  };
  Koht({
    id: 'narva_kuningavall', nimi: 'Kuningavall', x: OX, z: OZ, a: 0, r: 30, kaugus: 350, takso: [196420, -1961, H2],
    valis(K) {
      const P = IDAN.pen(K), G = () => K.G, o = K.o; val(K, P, 2, 1); K.pind(-W, -D, W, D, (x, z) => korg(x, z));
      const y = korg(0, 0), heli = n => G()?.fx?.(n), utle = (t, s = 2.4) => G()?.say(G().P, t, s);
      { const x = -6, z = -3.5; P.kast(0x6a4428, x - .55, y + .25, z - .7, x + .55, y + .75, z + .9); for (const s of [-1, 1]) for (const dz of [-.45, .55]) P.kast(0x3f2a1a, x + s * .62 - .08, y, z + dz - .32, x + s * .62 + .08, y + .64, z + dz + .32);
        const t = K.mesh(new THREE.CylinderGeometry(.2, .3, 2.3, 9), K.mat(0x34383c), x, y + 1, z - .35); t.rotation.x = -H2 + .08; K.takista(x - .75, y, z - 1.5, x + .75, y + 1.25, z + 1); }
      for (let i = 0; i < 5; i++) { const q = K.mesh(new THREE.DodecahedronGeometry(.17, 0), K.mat(0x3a3e42), -4.4 + (i % 3) * .3 + (i > 2 ? .15 : 0), y + .15 + (i > 2 ? .25 : 0), -3.2); q.rotation.y = i; }
      for (const x of [3, 7]) { K.asi('pink', x, -4.6, PI, { y }); K.iste(x, -4.6, PI, { h: .46, y }); }
      for (const [z, a] of [[-D - .7, PI], [D + .7, 0]]) { const g = korg(0, z); P.kast(0x4a3524, -1.6, g - .4, z - .07, -1.46, g + 1.7, z + .07); P.kast(0x4a3524, 1.46, g - .4, z - .07, 1.6, g + 1.7, z + .07); const s = K.silt('KUNINGAVALL', 3.2, .55, { bg: '#3f5a34', fg: '#f4ecd0' }); s.position.set(0, g + 1.45, z + Math.cos(a) * .09); s.rotation.y = a; P.kast(0x3f5a34, -1.62, g + 1.15, z - .06, 1.62, g + 1.75, z + .06); }
      P.lopp();
      const giid = K.inimene({ x: 5, z: 1, y, a: PI, nimi: 'giid Larissa', look: { top: 0x8a3a44, hair: 0x6a4a30 }, jutt: ['see vall on vanem kui su auto', 'muld ja kivi, muud polnud', 'kuningas ise siin ei maganud', 'üles saad igast küljest'] });
      K.tegu({ id: 'kahur', x: -6, z: -1.6, y, r: 1.7, label: 'Koputa kahurit', fn: () => { heli('hit'); const n = o.kahur = (o.kahur || 0) + 1; utle(['tühi. õnneks', 'kumiseb nagu pange', 'PAUK. ei, mu enda suu'][(n - 1) % 3]); if (n == 3) G().add(30, 'uurisid kahurit'); } });
      K.tegu({ id: 'vaade', x: 0, z: -5.5, y, r: 2, label: 'Vaata ümber', fn: () => utle(K.pick(['korter korteris kinni', 'kool on seal, põgene', 'siit näeks vaenlast. või bussi', 'neli meetrit võimu'])) });
      let veer = null;
      K.tegu({ id: 'veere', x: 0, z: 7.5, y, r: 2.6, label: 'Veere nõlvast alla', fn: () => { const g = G(); if (veer || g.P.sc) return; const q = g.koht(K, 0, 8.5, 0, korg(0, 8.5)); veer = { t: 0, sc: { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + 1.5, .35, 7], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: m => { m.body.rotation.set(H2, veer ? veer.t * 7 : 0, H2); m.body.position.set(.85, .35, 0); } } }; g.P.sc = veer.sc; utle('HEI HOPP', 1.5); } });
      const loppe = (x, z) => { const g = G(), q = g.koht(K, x, z, 0, korg(x, z)); g.P.sc = null; g.P.p.set(q.x, q.y + .05, q.z); g.P.v?.set(0, 0, 0); veer = null; };
      K.tegu({ id: 'veere_stopp', sc: 1, x: 0, z: 8, label: 'Aja end püsti', on: () => !!veer && G().P.sc === veer.sc, fn: () => loppe(0, 8.5 + Math.min(1, veer.t / 2.4) * 7.5) });
      K.tick(dt => { if (!veer) return; const g = G(); if (g.P.sc !== veer.sc) { veer = null; return; } veer.t += dt; const z = 8.5 + Math.min(1, veer.t / 2.4) * 7.5, q = g.koht(K, 0, z, 0, korg(0, z)); veer.sc.x = q.x; veer.sc.y = q.y; veer.sc.z = q.z; if (veer.t > 2.6) { loppe(0, 16.2); heli('hit'); utle(K.pick(['muru suus', 'uuesti. ei', 'püksid rohelised'])); if (!o.veeres) { o.veeres = 1; g.add(40, 'veeresid Kuningavallilt alla'); g.say(giid, 'muinsuskaitse ei näinud', 2.4); } } });
    },
    kauge(K) { World.ground(OX, OZ); const P = IDAN.pen(K); val(K, P, 10); P.lopp(); }
  });
}
