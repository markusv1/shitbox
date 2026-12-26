// Lõhavere linnamägi: the old hill fort in the forest, a sign at the foot, wooden steps, a piece of palisade and a fire ring on top, the granite memorial on the slope. Frame: the top of the hill, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0x8a6238, TU = 0x5a3e24, KI = 0x8a8884;
  Koht({
    id: 'lohavere_linnamagi', nimi: 'Lõhavere linnamägi', x: 46204, z: 97028, a: 0, r: 110, kaugus: 400, etak: [], takso: [46122, 97113, 2.8],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const kast = (c, x, y, z, w, h, d, s = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), s);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#f0e6cc', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      const jutud = (k, l, p, t) => () => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
      const tahvel = (x, z, ry, tekst, w = 2, h = 1.2) => { const y = maa(x, z), c = Math.cos(ry), s = Math.sin(ry); for (const q of [-w / 2, w / 2]) kast(TU, x + q * c, y - .3, z - q * s, .12, 2.4, .12, true); silt(tekst, w, h, x + s * .07, y + 1.4, z + c * .07, ry); silt(tekst, w, h, x - s * .07, y + 1.4, z - c * .07, ry + PI); };
      tahvel(-30, 36, -.7, 'LÕHAVERE LINNAMÄGI\nmuinaslinnus\ntrepp on siinsamas');
      tegu('tahvel', -30.8, 37.4, 'Loe infotahvlit', jutud('info', ['siin oli linnus. ligi 800 aastat tagasi', 'piirati ja põletati', 'parkimine oli siis tasuta'], 20, 'lugesid linnamäe tahvli läbi'));
      for (let i = 0; i < 26; i++) { const k = i / 26, x = -24 + 18 * k, z = 29 - 22 * k, y = maa(x, z); const m = K.mesh(new T.BoxGeometry(2, .14, .45), M(i % 2 ? PU : TU), x, y + .03, z); m.rotation.y = -.686; if (i % 5 == 0) for (const q of [-1.25, 1.25]) { const px = x + q * .77, pz = z + q * .63, py = maa(px, pz); kast(TU, px, py - .3, pz, .12, 1.3, .12); K.ring(px, pz, .1, py - .5, py + 1); } }
      for (let i = 0; i < 46; i++) { const u = -2.2 + i * .048, x = Math.sin(u) * 17, z = -Math.cos(u) * 17, y = maa(x, z), h = 2 + (i * 7 % 5) * .12; if (i % 13 == 6) continue; K.mesh(K.cyl(.17, .2, h, 6), M(i % 3 ? PU : TU), x, y + h / 2 - .3, z); K.mesh(new T.ConeGeometry(.17, .35, 6), M(TU), x, y + h - .13, z); K.ring(x, z, .4, y - .5, y + h); }
      tegu('tara', 0, -15.6, 'Piilu üle palkide', jutud('piilu', ['ainult kuused', 'jõgi. vaenlast pole', 'üks orav. relvastamata'], 30, 'valvasid linnust'));
      { const x = 3, z = -2, y = maa(x, z); for (let i = 0; i < 10; i++) K.mesh(new T.DodecahedronGeometry(.22), M(KI), x + Math.sin(i * .63) * .8, y + .08, z + Math.cos(i * .63) * .8); K.ring(x, z, .9, y - .3, y + .3);
        const tuli = new T.Group(); for (let i = 0; i < 5; i++) K.mesh(new T.ConeGeometry(.18, .7, 5), K.mat(i % 2 ? 0xffc030 : 0xff6020, { emissive: 0xa04010 }), Math.sin(i * 2.5) * .25, .4, Math.cos(i * 2.5) * .25, tuli); tuli.position.set(x, y, z); K.g.add(tuli); K.lahti(tuli); tuli.visible = false; let t0 = 0;
        K.tick((dt, t) => { if (t0 <= 0) return; t0 -= dt; tuli.visible = t0 > 0; tuli.scale.y = 1 + Math.sin(t * 7) * .15; });
        tegu('lõke', x, z + 1.6, 'Süüta lõke', () => { t0 = 20; const g = G(); g.say(g.P, K.pick(['puhusin. peapööritus', 'PÕLEB', 'vorsti ei võtnud kaasa']), 2.4); punkt('loke', 40, 'süütasid linnamäel lõkke'); }, 1.6);
        for (const [dx, dz, a, w] of [[-2.6, 0, H2, 2], [2.6, 0, -H2, 2]]) { const px = x + dx, py = maa(px, z); K.mesh(K.cyl(.22, .22, w, 8), M(PU), px, py + .22, z).rotation.x = H2; K.takista(px - .2, py - .3, z - w / 2, px + .2, py + .4, z + w / 2); K.iste(px, z, a, { h: .44, y: py }); } }
      { const x = -5, z = 2, y = maa(x, z);
        K.inimene({ x, z, y, a: .9, nimi: 'rüütlimängija Ülo', pose: 'seisab', jutt: ['kiiver pitsitab', 'kaitsen linnust kella viieni', 'kilp on vana laualaud', 'sa oled vaenlane v. ei. hea'], look: { top: 0x7a7e84, hair: 0x9a7a4a, age: 47 } });
        K.mesh(new T.CylinderGeometry(.5, .5, .08, 14), M(0x9a3a2a), x + .7, y + .7, z - .2).rotation.x = H2 - .25; K.mesh(new T.SphereGeometry(.12, 8, 6), M(KI), x + .7, y + .7, z - .12);
        tegu('kilp', x + 1.4, z + .8, 'Löö vastu kilpi', jutud('kilp', ['KÕMM', 'käsi suri ära', 'Ülo alistus. lõunaks'], 50, 'vallutasid linnuse kilbilöökidega')); }
      { const x = 8, z = 6, y = maa(x, z); K.mesh(new T.DodecahedronGeometry(.6), M(KI), x, y + .25, z); K.ring(x, z, .55, y - .3, y + .8); tegu('aare', x - 1.2, z, 'Otsi aaret', jutud('aare', ['sammal', 'pudelikork. mitte nii vana', 'HÕBEMÜNT. ei, fooliumi tükk', 'rooste nael. äkki muistne'], 40, 'kaevasid aaret'), 1.5); }
      { const x = -22, z = 5, y = maa(x, z); kast(0x6a6660, x, y - .5, z, 2.6, .7, 1.2, true); kast(0x9a9690, x, y + .2, z, 1.7, 2.1, .5, true); kast(0x9a9690, x, y + 2.3, z, 1.1, .3, .5);
        silt('SAKALAMAA\nKAITSJATELE\n1217–1223', 1.5, 1.2, x, y + 1.35, z + .27, 0, '#8a867e', '#1c1a16');
        tegu('kivi', x, z + 1.6, 'Seisa vaikselt', () => { const g = G(); g.say(g.P, '…', 3); punkt('malestus', 30, 'mälestasid linnuse kaitsjaid'); }); }
    }, tapp: []
  });
}
