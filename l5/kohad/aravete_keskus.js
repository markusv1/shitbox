// Aravete keskus: the collective farm days centre by the shop, a lunch counter of the canteen under a striped roof, long tables, a shop window with bread, the notice board and an old milk churn stand. Outside only, the shop house itself stays. Frame: the middle of the shop's east wall, +z out to the square (east), +x south to north mirrored (-z of the map).
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'aravete_keskus', nimi: 'Aravete keskus', x: 58243.1, z: 30479.2, a: 1.571, r: 25, kaugus: 250, jata: true, takso: [58262, 30479, 0],
    valis(K) {
      const G = () => K.G, o = K.o, PU = 0x8a6038, TU = 0x54361f, VA = 0xe8e0cc, RO = 0x3f6a4a;
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const box = (c, x0, y0, z0, x1, y1, z1, solid = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), solid);
      const nael = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
      const PILT = K.tex(512, 256, g => { const silt = (y, q, taust, v) => { g.fillStyle = taust; g.fillRect(0, y, 512, 64); g.fillStyle = v; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, 256, y + 34, 496); }; silt(0, 'ARAVETE POOD', '#2e5a34', '#f0e6cc'); silt(64, 'SÖÖKLA', '#8a2f28', '#f0e6cc'); silt(128, 'päevapraad 4 €', '#f0e6cc', '#3a2010'); silt(192, 'KUULUTUSED', '#c8a860', '#3a2010'); });
      const silt = (i, w, h, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 256 - (i + 1) * 64) / 256); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = ry; return m; };
      // the shop's sign and its window on the wall
      { const h = maa(-2, .5); silt(0, 5.6, .7, -.6, h + 3.2, .2); box(VA, -5, h + .8, .02, -1.6, h + 2.5, .12); box(0x4a5a66, -4.85, h + .95, .12, -1.75, h + 2.35, .15); for (let i = 0; i < 4; i++) { nael(new T.SphereGeometry(.18, 8, 5).scale(1.4, .7, .8), [0xc8903a, 0xa86a2a, 0x8a5a2a, 0xc8903a][i], -4.4 + i * .8, h + 1.15, .22); } box(PU, -4.9, h + .9, .1, -1.7, h + .98, .4); }
      // the canteen: a wooden hut with an open front, on the north end of the square
      const kx = 6.5, kz = 6, h = maa(kx, kz);
      box(PU, kx - 2, h - .4, kz - 2.1, kx + 2, h + 2.5, kz - 1.95, true); for (const q of [-1, 1]) { box(PU, kx + q * 2 - .07, h - .4, kz - 2.1, kx + q * 2 + .07, h + 2.5, kz, true); box(PU, kx + q * 2 - .07, h - .4, kz, kx + q * 2 + .07, h + 1, kz + 1.05, true); box(TU, kx + q * 1.95 - .08, h + 1, kz + 1, kx + q * 1.95 + .08, h + 2.55, kz + 1.16, true); }
      box(PU, kx - 1.9, h - .4, kz + .55, kx + 1.9, h + 1, kz + 1.05, true); box(VA, kx - 2, h + 1, kz + .5, kx + 2, h + 1.07, kz + 1.2);
      for (let i = 0; i < 9; i++) box(i % 2 ? VA : 0x8a2f28, kx - 2.25 + i * .5, h + 2.55, kz - 2.25, kx - 1.75 + i * .5, h + 2.7, kz + 1.45);
      silt(1, 3, .5, kx, h + 2.98, kz + 1.4); silt(2, 2, .35, kx - .6, h + .6, kz + 1.07);
      nael(new T.CylinderGeometry(.3, .28, .42, 12), 0xc8ced2, kx - 1.1, h + 1.28, kz + .8); nael(new T.CylinderGeometry(.31, .31, .05, 12), 0x8a9096, kx - 1.1, h + 1.52, kz + .8);
      for (let i = 0; i < 4; i++) nael(new T.CylinderGeometry(.16, .12, .07, 10), VA, kx + .1 + i * .42, h + 1.11, kz + .85);
      const tadi = K.inimene({ x: kx, z: kz + .1, y: h, a: 0, nimi: 'kokatädi Aino', pose: 'tootab', jutt: ['täna on hernesupp', 'eile oli ka hernesupp', 'taldrik tagasi letile', 'kolhoosi ajal oli järjekord', 'sööge, muidu läheb koerale'], look: { top: 0xf0ece0, hair: 0xb8b0a8, female: 1, age: 62 } });
      // two long tables with benches
      for (const [x, z] of [[1.5, 9.5], [7, 11.5]]) {
        const y = maa(x, z); box(PU, x - 1.3, y + .72, z - .4, x + 1.3, y + .8, z + .4); for (const q of [-1, 1]) { box(TU, x + q * 1 - .06, y - .3, z - .3, x + q * 1 + .06, y + .72, z + .3); box(PU, x - 1.3, y + .4, z + q * .75 - .15, x + 1.3, y + .48, z + q * .75 + .15); box(TU, x - 1, y - .3, z + q * .75 - .08, x - .9, y + .4, z + q * .75 + .08); box(TU, x + .9, y - .3, z + q * .75 - .08, x + 1, y + .4, z + q * .75 + .08); K.iste(x + q * .6, z + q * .75, q > 0 ? PI : 0, { h: .48, y }); }
        K.takista(x - 1.3, y - .5, z - .4, x + 1.3, y + .8, z + .4);
      }
      // the notice board and the milk churn stand
      { const x = -7, z = 7, y = maa(x, z); for (const q of [-1, 1]) box(TU, x + q * .9 - .06, y - .3, z - .06, x + q * .9 + .06, y + 2.1, z + .06); box(PU, x - 1, y + .7, z - .04, x + 1, y + 1.9, z + .03); silt(3, 1.9, .28, x, y + 1.72, z + .045); for (let i = 0; i < 5; i++) box([VA, 0xf2e8a0, 0xcfe0f0, VA, 0xf0c8c0][i], x - .85 + i * .36, y + .85 + i % 2 * .2, z + .03, x - .57 + i * .36, y + 1.25 + i % 2 * .2, z + .045); K.takista(x - 1, y - .5, z - .1, x + 1, y + 2, z + .1); }
      { const x = -5, z = 11, y = maa(x, z); box(PU, x - 1, y + .6, z - .5, x + 1, y + .72, z + .5); for (const q of [-.9, .9]) box(TU, x + q - .08, y - .3, z - .4, x + q + .08, y + .6, z + .4); for (const q of [-.55, .1, .65]) { nael(new T.CylinderGeometry(.22, .24, .55, 10), 0xaab4ba, x + q, y + 1, z); nael(new T.CylinderGeometry(.1, .18, .14, 10), 0x8a9096, x + q, y + 1.35, z); } K.takista(x - 1, y - .5, z - .5, x + 1, y + 1.4, z + .5); }
      // deals and jokes
      const teo = (id, x, z, label, fn) => K.tegu({ id, x, z, y: maa(x, z), r: 1.3, label, fn: () => { const n = o[id] = (o[id] || 0) + 1; fn(n, G()); } });
      const ost = (id, x, z, label, hind, utle, p, tegi) => teo(id, x, z, label, (n, g) => { if (!g.maksa?.(hind)) { o[id]--; return g.say(tadi, 'raha enne', 2); } g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (n <= 1) g.add(p, tegi); });
      ost('supp', kx - 1.2, kz + 1.9, 'Söö suppi (2 €)', 2, 'herned teevad oma töö', 50, 'sõid sööklas suppi');
      ost('praad', kx + 1.2, kz + 1.9, 'Söö praadi (4 €)', 4, 'kotlet nagu lapsepõlves', 90, 'sõid päevaprae');
      ost('sai', -3.2, 1.4, 'Osta sai (1 €)', 1, 'veel soe. peaaegu', 30, 'ostsid saia');
      teo('kuulutus', -7, 8.1, 'Loe kuulutusi', (n, g) => { g.say(g.P, ['müüa küttepuud, kuivad', 'kadus hall kass', 'pidu rahvamajas laupäeval', 'ostan vana mopeedi', 'keegi otsib oma proteesi'][(n - 1) % 5], 3); if (n == 1) g.add(20, 'lugesid kuulutusi'); });
      teo('manner', -5, 12.3, 'Koputa piimapukki', (n, g) => { g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .9); g.say(g.P, ['KÕLL', 'tühi nagu rahakott', 'piimaauto ei tule enam'][(n - 1) % 3], 2.2); if (n == 1) g.add(20, 'koputasid mannergut'); });
    }, tapp: []
  });
}
