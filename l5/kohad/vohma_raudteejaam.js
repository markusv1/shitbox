// Võhma raudteejaam: the halt of the old meat factory town, an asphalt platform with a glass shelter, a sausage stall, a rusty water crane and a train that comes when waited for. Frame: the middle of the platform, +z along the rails, the rails at x +3.4.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TU = 0x2c3036, VA = 0xe9e8e2, KL = 0x6a92a4, RO = 0x8a4a2a;
  Koht({
    id: 'vohma_raudteejaam', nimi: 'Võhma raudteejaam', x: 48704.1, z: 88099, a: .2377, r: 45, kaugus: 400, etak: [], takso: [48682, 88092, 0.9],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const kast = (c, x, y, z, w, h, d, s = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), s);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const P = z => maa(0, z) + .25;
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: P(z), r, label, fn });
      const jutud = (k, l, p, t) => () => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
      for (let z = -24; z < 24; z += 6) { const b = P(z + 3); kast(0x6a6a68, 0, b - 1.2, z + 3, 3.2, 1.2, 6); K.pind(-1.6, z, 1.6, z + 6, b); kast(VA, 1.3, b, z + 3, .18, .02, 6); }
      for (const z of [-19, 19]) { const b = P(z); for (const s of [-.8, .8]) kast(TU, -1.1, b, z + s, .1, 2.5, .1, true); for (const [x, ry] of [[-1.04, H2], [-1.16, -H2]]) silt('VÕHMA', 2, .6, x, b + 2.3, z, ry, '#f4f4f0', '#1c1c20'); }
      { const z = -6, b = P(z); kast(KL, -1.5, b + .2, z, .08, 2.1, 3.6); for (const s of [-1.8, 1.8]) kast(KL, -1, b + .2, z + s, 1, 2.1, .08, true); K.takista(-1.6, b - .3, z - 1.8, -1.4, b + 2.3, z + 1.8); kast(0x2a6a4a, -.9, b + 2.35, z, 1.6, .14, 4); for (const s of [-1.8, 1.8]) kast(TU, -.45, b, z + s, .1, 2.4, .1, true);
        kast(0x9a6a3c, -1.2, b + .42, z, .45, .08, 2.8); for (const s of [-.8, .8]) K.iste(-1.15, z + s, H2, { h: .5, y: b });
        silt('rong → Tallinn\nrong → Viljandi\nvorst → siin', 1.3, .7, -1.42, b + 1.6, z, H2); }
      { const z = 8, b = P(z); kast(0xc0463a, -.9, b, z, .9, 1, 1.8, true); kast(VA, -.9, b + 1, z, 1.1, .08, 2); for (const s of [-.9, .9]) kast(TU, -1.45, b, z + s, .08, 2.3, .08); kast(0xe8b42a, -1.1, b + 2.3, z, 1.3, .1, 2.2); for (let i = 0; i < 6; i++) K.mesh(K.cyl(.055, .055, .35, 6), M(0xa0503a), -.75, b + 1.14, z - .7 + i * .25).rotation.z = H2;
        silt('VÕHMA VORST\nsama hea kui enne', 1.7, .55, -.4, b + 2.6, z, H2, '#f0e6cc', '#7a1a10');
        K.inimene({ x: -2, z: z + .2, y: b, a: H2, nimi: 'vorstimüüja Ülle', pose: 'seisab', jutt: ['töötasin kombinaadis. sõrmed loetud', 'vorst on soe, rong külm', 'ära küsi mis sees on', 'siin lõhnas kunagi terve linn'], look: { top: 0xf0ece0, hair: 0x8a5a3a, age: 58, female: 1 } });
        K.pind(-2.4, z - 1, -1.6, z + 1.4, b);
        tegu('vorst', .1, z, 'Osta vorsti (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'isegi vorstiraha pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['krõbe nahk', 'sinep ninas', 'võtaks veel. ei']), 2.4); punkt('vorst', 40, 'sõid jaamas Võhma vorsti'); }); }
      { const z = 15, b = P(z); K.mesh(K.cyl(.18, .24, 3.6, 10), M(RO), -1, b + 1.8, z); K.ring(-1, z, .26, b - .5, b + 3.6); kast(RO, -.2, b + 3.4, z, 1.8, .2, .2); kast(TU, .65, b + 2.6, z, .14, .8, .14); K.mesh(new T.TorusGeometry(.3, .05, 6, 12), M(TU), -.72, b + 1.2, z).rotation.y = H2;
        tegu('kraan', -.2, z, 'Keera veekraani ratast', jutud('kraan', ['kriiiks', 'rooste võitis', 'tuli üks tilk aastast 1968'], 30, 'keerasid vana veekraani')); }
      { const g = new T.Group(), kk = (c, x, y, z, w, h, d) => K.mesh(new T.BoxGeometry(w, h, d), M(c), x, y, z, g); kk(0xd8a060, 0, .2, 0, .24, .22, .5); kk(0xd8a060, 0, .4, .28, .22, .2, .2); for (const s of [-.07, .07]) kk(0xd8a060, s, .53, .28, .05, .08, .05); kk(0xd8a060, 0, .34, -.34, .06, .3, .06);
        K.g.add(g); K.lahti(g); g.position.set(.4, P(4), 4); g.rotation.y = -.7; let h = 0; K.tick(dt => { h = Math.max(0, h - dt); g.position.y = P(4) + Math.abs(Math.sin(h * 8)) * .25; });
        tegu('kass', .4, 4.7, 'Silita jaamakassi', () => { h = 1; const s = G(); s.say(s.P, K.pick(['nurr', 'ta nuusutas vorstinäppe', 'jaamaülem. ilmselgelt']), 2.4); punkt('kass', 30, 'silitasid jaamakassi'); }); }
      const rong = new T.Group(), kk = (c, x, y, z, w, h, d) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); rong.add(m); };
      kk(0xe8e8e4, 0, 2.3, 0, 2.9, 2.6, 22); kk(0xd8601a, 0, 1.35, 0, 2.94, .7, 22.04); kk(0x22303a, 0, 2.7, 0, 2.96, .9, 20); kk(TU, 0, .65, 0, 2.4, .7, 20); kk(0xd8601a, 0, 2.3, -11.05, 2.9, 2.6, .1); kk(0x22303a, 0, 2.8, -11.12, 2.3, 1, .04); kk(0x8c887a, 0, 3.75, 0, 2.2, .3, 18);
      for (let i = -2; i <= 2; i++) kk(0xd8601a, 0, 2, i * 4.2, 2.97, 2.1, 1); K.g.add(rong); K.lahti(rong); rong.position.set(3.4, maa(3.4, 0), 0); rong.visible = false; let t0 = -1;
      K.tick(dt => { if (t0 < 0) return; t0 += dt; rong.visible = t0 < 24; rong.position.z = t0 < 8 ? 90 * (1 - t0 / 8) ** 2 : t0 < 16 ? 0 : -1.4 * (t0 - 16) ** 2; if (t0 >= 24) t0 = -1; });
      tegu('rong', .8, 0, 'Oota rongi', () => { const g = G(); if (t0 >= 0) return g.say(g.P, 'no tuleb ju', 1.6); t0 = 0; g.say(g.P, 'ootan. nina punane', 2); g.hiljem?.(8.5, () => { g.toast?.('TSUHH TSUHH'); g.say(g.P, K.pick(['vorsti lõhn läks kaasa', 'uksed kinni mu nina ees', 'ilus rong. jään ikka siia']), 2.6); punkt('rong', 60, 'ootasid Võhmas rongi ära'); }); }, 1.6);
      for (const z of [-22, 1.5, 22]) { const b = P(z); K.mesh(K.cyl(.06, .08, 4, 6), M(TU), -1.4, b + 2, z); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7a40 }), -1.4, b + 4.1, z); K.ring(-1.4, z, .12, b - .3, b + 4); }
    }, tapp: []
  });
}
