// Vasknarva: what is left of the Order castle where the Narva leaves lake Peipsi, one thick ragged limestone wall, low stubs, grass, a bench over the river and a stork's nest. Frame: the middle of the old walls, +x to the river, -z north.
{
  const T = THREE, PI = Math.PI, C = [0xb5aa92, 0xada38c, 0xbaaf96, 0xa59b86];
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const mudel = (K, x0, z0, x1, z1, d, H) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = H.length, a = Math.atan2(-(z1 - z0), x1 - x0), w = L / n;
    H.forEach((h, i) => { if (!h) return; const x = x0 + (x1 - x0) * (i + .5) / n, z = z0 + (z1 - z0) * (i + .5) / n, y = maa(K, x, z) - .3;
      const kivi = (u, yy, ww, hh, dd, c) => { const m = K.mesh(new T.BoxGeometry(ww, hh, dd), K.mat(c), x + Math.cos(a) * u, y + yy + hh / 2, z - Math.sin(a) * u); m.rotation.y = a; };
      for (let k = 0, yy = 0; yy < h; k++, yy += .8) { const q = Math.min(.8, h - yy); const j = (i * 7 + k * 13) % 11, t = w * (j / 11 - .5); kivi(-w / 2 + (w / 2 + t) / 2, yy, w / 2 + t - .03, q - .03, d - (j % 3) * .07, C[j % 4]); kivi(w / 2 - (w / 2 - t) / 2, yy, w / 2 - t - .03, q - .03, d - (j % 4) * .05, C[(j + k) % 4]); kivi(0, yy, w, q, d - .25, 0x8e8674); }
      kivi(-w * .2, h, w * .4, .25 + (i % 3) * .15, d * .7, C[(i + 1) % 4]); kivi(w * .25, h, w * .25, .15, d * .5, 0x6a8a4a);
      const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); K.takista(x - (c * w + s * d) / 2, y - 1, z - (s * w + c * d) / 2, x + (c * w + s * d) / 2, y + h + .3, z + (s * w + c * d) / 2); });
  };
  const kuju = K => {
    mudel(K, -7.6, -10.5, 7.6, -10.5, 3, [5.5, 8, 9.2, 7, 4.2, 0, 3.4, 6.5, 8.4, 6]);
    for (let i = 0; i < 3; i++) { const y = maa(K, 0, -10.5) + 3.6 + i * .7; K.box(-1.1 - i * .15, y, -11.9 + i * .1, 1.1 + i * .1, y + .68, -9.1 - i * .12, K.mat(C[i]), false); }
    mudel(K, -6.6, -9, -6.6, 2, 2, [5, 3.2, 2.4, 1.1, 1.6, .8]); mudel(K, 6.6, -9, 6.6, -3, 2, [3.6, 2, 1]); mudel(K, 6.6, 5, 6.6, 12, 2, [.9, 1.4, .7, 2.2]); mudel(K, -7, 11, 2, 11, 2, [1.2, 2.6, .9, 0, .6]);
  };
  Koht({
    id: 'vasknarva_varemed', nimi: 'Vasknarva varemed', x: 172730, z: 41456.5, a: .153, r: 45, kaugus: 500, etak: [5146376], takso: [172686, 41470, 1.57],
    valis(K) {
      const G = () => K.G, o = K.o;
      kuju(K);
      for (const [x, z, h] of [[-4.5, -10.5, 2.4], [5, -10.5, 2.6]]) K.box(x - .35, h, z - 1.55, x + .35, h + 1.3, z + 1.55, K.mat(0x2e2a24), false);
      { const x = -4.5, z = -10.5, y = maa(K, x, z) + 9.2; K.mesh(K.cyl(1, .6, .5, 9), K.mat(0x6a5434), x, y + .25, z); K.mesh(new T.SphereGeometry(.35, 8, 6), K.mat(0xf4f2ea), x, y + .95, z).scale.set(1.3, .8, .8); K.mesh(K.cyl(.04, .05, .7, 5), K.mat(0xf4f2ea), x + .4, y + 1.35, z); K.mesh(new T.ConeGeometry(.07, .4, 5), K.mat(0xd8502a), x + .62, y + 1.66, z).rotation.z = -PI / 2; K.mesh(new T.BoxGeometry(.3, .1, .3), K.mat(0x222222), x - .45, y + .92, z); }
      for (const [x, z, r] of [[3, -6.5, .5], [-2, 7, .7], [4.5, 9, .35], [-3.5, -7, .3], [10, -8, .45], [11, 6, .6]]) { const y = maa(K, x, z); K.mesh(new T.IcosahedronGeometry(r, 0), K.mat(C[1]), x, y + r * .4, z).scale.y = .6; }
      { const x = 10, z = 7, h = maa(K, x, z); for (const s of [-.7, .7]) K.box(x - .06, h - .2, z + s - .06, x + .06, h + 1.6, z + s + .06, K.mat(0x5a3c22), true); K.box(x - .08, h + .8, z - .85, x + .02, h + 1.7, z + .85, K.mat(0xe8e0c8), false); const s = K.silt('VASKNARVA LINNUS 1427', 1.6, .3, { bg: '#4a3020', fg: '#f4ecd4' }); s.position.set(x - .1, h + 1.5, z); s.rotation.y = -PI / 2; K.g.add(s);
        K.tegu({ id: 'silt', x: x - 1.1, z, y: h, r: 1.4, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['ordu ehitas, sõda lõhkus', 'müür kolm meetrit paks', 'kuussada aastat vana kivi']), 2.6); if (!o.silt) { o.silt = 1; g.add(40, 'lugesid linnuse silti'); } } }); }
      const bx = 16, bz = 1, h = maa(K, bx, bz);
      K.asi('pink', bx, bz, PI / 2, { y: h, w: 2 }); K.iste(bx, bz, PI / 2, { h: .45, y: h });
      K.tegu({ id: 'jogi', x: bx - .2, z: bz + 2, y: h, r: 1.4, label: 'Vaata jõge', fn: () => { const g = G(); g.say(g.P, K.pick(['siit hakkab Narva jõgi', 'vesi läheb rahulikult', 'järv lõhnab siia', 'lai nagu maantee']), 2.6); if (!o.jogi) { o.jogi = 1; g.add(50, 'vaatasid jõe algust'); } } });
      K.tegu({ id: 'myyr', x: 0, z: -7.6, y: maa(K, 0, -7.6), r: 1.8, label: 'Katsu müüri', fn: () => { const g = G(); g.say(g.P, K.pick(['külm ja paks', 'see ei kuku täna', 'mu garaaž on nõrgem']), 2.4); if (!o.myyr) { o.myyr = 1; g.add(30, 'katsusid ordu müüri'); } } });
      for (let i = 0; i < 40; i++) { const x = 19 + K.rnd() * 3, z = -12 + i * .65, y = maa(K, x, z); K.mesh(K.cyl(.015, .03, 1 + K.rnd() * .7, 4), K.mat(i % 3 ? 0xa8a056 : 0x7a8a42), x, y + .6, z); }
      const m = K.inimene({ x: 15.5, z: -5, y: maa(K, 15.5, -5), a: PI / 2, nimi: 'õngemees Kolja', pose: 'seisab', look: { top: 0x4a5a3a, hair: 0x8a8278, age: 58, beard: 1 }, jutt: ['vaikus, ahven kuuleb', 'kurg elab müüril', 'turiste käib, kala ei käi', 'lossist jäi see tükk'] });
      { const x = 16.4, y = maa(K, 15.5, -5), r = K.mesh(K.cyl(.012, .025, 3, 4), K.mat(0x4a3a22), x + 1, y + 1.8, -5); r.rotation.z = -1; }
      K.tegu({ id: 'kala', x: 14.4, z: -5, y: maa(K, 14.4, -5), r: 1.3, label: 'Küsi saagi kohta', fn: () => { const g = G(); g.say(m, K.pick(['kolm ahvenat ja saabas', 'eile oli haug. suur', 'kass sööb paremini kui mina']), 2.6); } });
    },
    kauge(K) { for (const [x, z, w, d, h] of [[-4.5, -10.5, 6, 3, 8], [5, -10.5, 5, 3, 7], [-6.6, -4, 2, 10, 2.5]]) K.box(x - w / 2, -.5, z - d / 2, x + w / 2, h, z + d / 2, K.mat(C[0]), false); }
  });
}
