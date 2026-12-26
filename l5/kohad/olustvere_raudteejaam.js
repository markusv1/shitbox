// Olustvere raudteejaam: a small country halt, a gravel platform with a wooden waiting shed, name boards, old milk churns and a train that comes when waited for. Frame: the middle of the platform, +z along the rails, the rails at x -3.4.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TU = 0x2c3036, PU = 0x8a5a34, VA = 0xe9e8e2, PN = 0x9a3a2a;
  Koht({
    id: 'olustvere_raudteejaam', nimi: 'Olustvere raudteejaam', x: 48047.9, z: 97507, a: -.12, r: 45, kaugus: 400, etak: [], takso: [48075, 97500, -1.29],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const kast = (c, x, y, z, w, h, d, s = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), s);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#f4f4f0', fg = '#1c1c20') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: P(z), r, label, fn });
      const jutud = (k, l, p, t) => () => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
      const P = z => maa(0, z) + .25;
      for (let z = -24; z < 24; z += 6) { const b = P(z + 3); kast(0xa89c84, 0, b - 1.2, z + 3, 3.2, 1.2, 6); K.pind(-1.6, z, 1.6, z + 6, b); kast(0xe8c030, -1.3, b, z + 3, .2, .02, 6); }
      for (const z of [-19, 19]) { const b = P(z); for (const s of [-.9, .9]) kast(TU, 1.1, b, z + s, .1, 2.5, .1, true); for (const [x, ry] of [[1.04, -H2], [1.16, H2]]) silt('OLUSTVERE', 2.3, .55, x, b + 2.3, z, ry); }
      { const z = 5, b = P(z); kast(PU, 2.5, b - .3, z, .15, 2.7, 4); for (const s of [-2, 2]) kast(PU, 1.8, b - .3, z + s, 1.5, 2.7, .15, true); K.takista(2.4, b - .5, z - 2, 2.6, b + 2.4, z + 2); kast(PN, 1.7, b + 2.4, z, 2.3, .15, 4.6); kast(0xa89c84, 2, b - 1, z, 1, 1, 4); K.pind(1.5, z - 2, 2.45, z + 2, b);
        kast(PU, 2.15, b + .42, z, .45, .08, 3.2); for (const s of [-1, 1]) K.iste(2.15, z + s * .9, -H2, { h: .5, y: b });
        silt('TERE TULEMAST\nmõis on 1 km, jala', 1.7, .7, 2.4, b + 1.6, z, -H2, '#f0e6cc', '#3a2010'); }
      { const z = 9.6, b = P(z); for (const [dx, dz] of [[.9, 0], [1.25, .4], [1.2, -.35]]) { K.mesh(K.cyl(.17, .17, .55, 8), M(0xa8b0b4), dx, b + .28, z + dz); K.mesh(K.cyl(.09, .09, .16, 8), M(0x8a9296), dx, b + .63, z + dz); K.ring(dx, z + dz, .18, b - .3, b + .7); }
        tegu('lypsik', .3, z, 'Koputa piimanõu', jutud('nou', ['kõmm. tühi', 'kõmm. ka tühi', 'kolmandas on õlu. ei, vihmavesi'], 30, 'koputasid kõik piimanõud läbi')); }
      { const z = -7, b = P(z); kast(TU, 1.2, b, z, .12, 2.1, .12, true); silt('VÄLJUMISED\nTallinn   06:40\nViljandi  18:55\nhilineb   alati', 1.5, 1.1, 1.1, b + 1.7, z, -H2, '#111418', '#ffb830'); tegu('plaan', .3, z, 'Loe sõiduplaani', jutud('plaan', ['rong tuleb. kunagi', 'Viljandisse saab ka jala', 'see on eelmise aasta oma'], 20, 'uurisid sõiduplaani')); }
      K.inimene({ x: .9, z: 1.6, y: P(1.6), a: -H2, nimi: 'käsitööline Maie', pose: 'seisab', jutt: ['küpsetasin mõisas leiba, kott on soe', 'pardid ootavad, mina ka', 'jaanalind sülitas. päriselt', 'rong on punktuaalne kui tuleb'], look: { top: 0x4a6a3a, hair: 0xb0b0b0, age: 61, female: 1 } });
      tegu('leib', .2, 1.6, 'Osta sooja leiba (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(g.P, 'taskud tühjad', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['koorik KRÕMPS', 'sõin terve pätsi', 'vanaema tasemel']), 2.4); punkt('leib', 40, 'sõid Olustvere leiba'); });
      const rong = new T.Group(), kk = (c, x, y, z, w, h, d) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); rong.add(m); };
      kk(0xe8e8e4, 0, 2.3, 0, 2.9, 2.6, 22); kk(0xd8601a, 0, 1.35, 0, 2.94, .7, 22.04); kk(0x22303a, 0, 2.7, 0, 2.96, .9, 20); kk(TU, 0, .65, 0, 2.4, .7, 20); kk(0xd8601a, 0, 2.3, 11.05, 2.9, 2.6, .1); kk(0x22303a, 0, 2.8, 11.12, 2.3, 1, .04); kk(0x8c887a, 0, 3.75, 0, 2.2, .3, 18);
      for (let i = -2; i <= 2; i++) kk(0xd8601a, 0, 2, i * 4.2, 2.97, 2.1, 1); K.g.add(rong); K.lahti(rong); rong.position.set(-3.4, maa(-3.4, 0), 0); rong.visible = false; let t0 = -1;
      K.tick(dt => { if (t0 < 0) return; t0 += dt; rong.visible = t0 < 24; rong.position.z = t0 < 8 ? -90 * (1 - t0 / 8) ** 2 : t0 < 16 ? 0 : 1.4 * (t0 - 16) ** 2; if (t0 >= 24) t0 = -1; });
      tegu('rong', -.7, -1, 'Oota rongi', () => { const g = G(); if (t0 >= 0) return g.say(g.P, 'no tuleb ju', 1.6); t0 = 0; g.say(g.P, 'ootan. seisan sirgelt', 2); g.hiljem?.(8.5, () => { g.toast?.('TUUUT'); g.say(g.P, K.pick(['piletit pole. jään maha', 'juht lehvitas. vist', 'Opel kadestab']), 2.6); punkt('rong', 60, 'ootasid Olustveres rongi ära'); }); }, 1.6);
      for (const z of [-22, 0, 22]) { const b = P(z); K.mesh(K.cyl(.06, .08, 4, 6), M(TU), 1.4, b + 2, z); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7a40 }), 1.4, b + 4.1, z); K.ring(1.4, z, .12, b - .3, b + 4); }
    }, tapp: []
  });
}
