// Rakvere linnakodaniku majamuuseum on Pikk tn 50: a low old wooden house with white windows and a steep red tile roof; inside a parlour with a gramophone and a wood-stove kitchen of a hundred years ago. Frame: the middle of the street front, +z out to Pikk tn.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'virumaa_muuseum', nimi: 'linnakodaniku majamuuseum', x: 91973.2, z: 7127.3, a: 1.344, r: 18, kaugus: 300, etak: [278999], takso: [91981, 7122, 0], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), SE = M(0xc9a45a), VA = M(0xf0ead8), KL = M(0x35404c), KA = M(0x9e4632), KI = M(0x8a857a);
      const all = Math.min(0, maa(-10, 0), maa(10, 0), maa(-10, -10.5), maa(10, -10.5)) - .3;
      K.box(-10, all, -10.5, 10, .45, 0, KI); K.box(-10, .45, -10.5, 10, 3.5, 0, SE);
      // windows with white frames and open green shutters
      const aken = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), k = (u, y0, y1, w, d, m) => K.kastR(x + u * c + d * s, z - u * s + d * c, a, w / 2, .03, y0, y1, m, false); k(0, 1.2, 2.8, 1.25, .02, VA); k(0, 1.3, 2.7, 1.05, .04, KL); k(0, 1.3, 2.7, .08, .07, VA); k(0, 2.2, 2.28, 1.05, .07, VA); for (const u of [-.9, .9]) k(u, 1.2, 2.8, .46, .04, M(0x3f6a4a)); };
      for (const x of [-8, -5, -2.5, 2.5, 5, 8]) { aken(x, 0, 0); aken(x, -10.5, PI); }
      for (const z of [-3, -7.5]) { aken(10, z, H2); aken(-10, z, -H2); }
      for (const x of [-10, -.0, 10]) for (const z of [0, -10.5]) if (x) K.box(x - .12, .45, z - .12, x + .12, 3.5, z + .12, VA, false);
      K.box(-10.15, 3.4, -10.65, 10.15, 3.6, .15, VA, false);
      // the roof: two slopes and boarded gables
      const tri = (m, ...p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, m); };
      const E = [-10.4, 3.55, .5], F = [10.4, 3.55, .5], H = [10.4, 7.6, -5.25], I = [-10.4, 7.6, -5.25], J = [-10.4, 3.55, -11], L = [10.4, 3.55, -11];
      tri(KA, E, F, H, E, H, I); tri(KA, L, J, I, L, I, H);
      tri(SE, [10, 3.5, 0], [10, 3.5, -10.5], [10, 7.45, -5.25]); tri(SE, [-10, 3.5, -10.5], [-10, 3.5, 0], [-10, 7.45, -5.25]);
      for (const x of [-4.5, 4]) { K.box(x - .35, 5.5, -5.6, x + .35, 8.3, -4.9, M(0x9a5a48), false); K.box(x - .45, 8.3, -5.7, x + .45, 8.45, -4.8, KI, false); }
      // door, step and sign
      K.box(-.75, .45, 0, .75, 2.75, .05, VA, false); K.box(-.62, .45, .04, .62, 2.62, .08, M(0x5a3420), false); K.box(.3, 1.45, .08, .4, 1.55, .13, M(0xc8a030), false);
      const h = maa(0, 1); for (let i = 0; i < 3; i++) K.box(-1, h - .3, 0, 1, Math.max(h + .05, .45 - i * .15 - .0), .4 + i * .35, KI, false);
      K.pind(-1, 0, 1, 1.1, (x, z) => z < .4 ? Math.max(maa(x, z), .45) : z < .75 ? Math.max(maa(x, z), .3) : Math.max(maa(x, z), .15));
      K.silt('LINNAKODANIKU\nMAJAMUUSEUM', 2.6, .75, { bg: '#2a3a30', fg: '#f0e8d0' }).position.set(0, 3.05, .17);
      K.uks(0, .35, 0, { to: 'tuba', label: 'Astu muuseumi', w: 1.3, y: .45 });
    },
    sees: {
      tuba: { h: 2.8, valgus: { taevas: 0xfff0d0, maa: 0x6a5040 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), TA = M(0x9a8a62), KO = M(0xd8d0bc), PU = M(0x4a2a18), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id: 'vmuus_' + id, x, z, r, label, fn });
        K.pind(-8, -6, 4.5, 0, 0); K.box(-8, -.1, -6, 4.5, 0, 0, M(0x8a6038), false); K.box(-8, 2.8, -6, 4.5, 2.9, 0, M(0xe8e2d0), false);
        K.box(-8.2, 0, -6.2, -8, 2.8, .2, KO); K.box(4.5, 0, -6.2, 4.7, 2.8, .2, TA); K.box(-8, 0, -6.2, -3, 2.8, -6, KO); K.box(-3, 0, -6.2, 4.5, 2.8, -6, TA); K.box(-8, 0, 0, -3, 2.8, .2, KO); K.box(-3, 0, 0, 4.5, 2.8, .2, TA);
        K.box(-3.06, 0, -6, -2.94, 2.8, -3.6, TA); K.box(-3.06, 0, -2.2, -2.94, 2.8, 0, TA); K.box(-3.06, 2.2, -3.6, -2.94, 2.8, -2.2, TA);
        K.box(-.65, 0, -.06, .65, 2.2, -.01, PU, false); K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.3 });
        for (let x = -2.4; x < 4.4; x += .75) for (const z of [-5.98, -.02]) if (z < -1 || Math.abs(x) > 1) K.box(x, .9, z - .01, x + .1, 2.8, z + .01, M(0xb8a878), false);
        // the gramophone on a chest of drawers
        K.asi('kummut', 1.6, -5.6, 0);
        const g0 = new T.Group(), lisa = (geo, c, x, y, z, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, 0, rz); g0.add(m); return m; };
        lisa(new T.BoxGeometry(.5, .18, .5), 0x5a3018, 0, .09, 0); lisa(new T.CylinderGeometry(.03, .03, .35, 6), 0xc8a030, -.15, .35, -.12, 0, .3); lisa(new T.CylinderGeometry(.36, .04, .55, 12, 1, true).translate(0, .27, 0), 0xc8a030, -.2, .5, -.1, .9, -.4); lisa(new T.BoxGeometry(.03, .03, .18), 0xc8a030, .32, .12, 0);
        const plaat = new T.Group(); for (const [geo, c, x, y] of [[new T.CylinderGeometry(.21, .21, .02, 16), 0x141416, 0, 0], [new T.CylinderGeometry(.07, .07, .025, 10), 0xb03a30, 0, .003], [new T.BoxGeometry(.04, .03, .04), 0xf0e8d0, .1, .005]]) { const m = K.mesh(geo, M(c), x, y, 0); plaat.add(m); } plaat.position.set(.04, .2, .02); g0.add(plaat);
        g0.position.set(1.6, .9, -5.6); K.g.add(g0); K.lahti(g0);
        let kaib = 0; K.tick(dt => { if (kaib > 0) { kaib -= dt; plaat.rotation.y += dt * 4; } });
        tegu('gramm', 1.6, -4.6, 'Keera grammofoni', () => { const g = G(), n = o.gramm = (o.gramm || 0) + 1; kaib = 8; g.fx?.('crank'); for (const s of [1, 2.4, 3.8]) g.hiljem?.(s, () => g.fx?.('accordion')); g.say(g.P, ['krr... valss aastast ammu', 'nõel hüppab, laul kordab', 'vanaema plaat. vist'][(n - 1) % 3], 2.8); if (n == 1) { g.cheer?.(g.P); g.add(80, 'keerasid grammofoni käima'); } });
        const preili = K.inimene({ x: -1.6, z: -4.6, a: .6, nimi: 'preili Alma', pose: 'seisab', jutt: ['näppudega ei katsu. noh, natuke võib', 'nii elati sada aastat tagasi', 'telekat ei olnud. vaadati naabrit', 'samovar on siiamaani kuum. nali'], look: { top: 0x2a2a34, hair: 0x6a4a2a, female: 1, glasses: 1, age: 48 } });
        K.asi('laud_ymar', 2.6, -2.4); for (const [x, z, a] of [[1.7, -2.4, H2], [3.5, -2.4, -H2]]) { K.asi('tool', x, z, a); K.iste(x, z, a); }
        K.mesh(new T.CylinderGeometry(.16, .13, .34, 10), M(0xc89040), 2.6, .93, -2.4); K.mesh(new T.SphereGeometry(.09, 8, 6), M(0xf0ece0), 2.6, 1.17, -2.4);
        tegu('tee', 2.6, -1.3, 'Vala teed', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['kuum. näpud põlesid', 'moosiga, nagu kord ette näeb', 'väike sõrm püsti']), 2.4); });
        K.asi('pilt', -.4, -5.96, 0, { y: 1.4 }); K.asi('lamp', 4, -5.4);
        // the kitchen
        K.asi('pliit', -6.4, -5.55, 0); K.asi('laud', -5.6, -1.6); K.asi('taburet', -5.6, -2.6); K.iste(-5.6, -2.6, 0); K.asi('riiul', -7.8, -3.4, H2);
        K.mesh(new T.CylinderGeometry(.2, .2, .25, 10), M(0x2a2a2e), -6.6, 1.02, -5.5);
        tegu('pliit', -6.4, -4.6, 'Pane puu pliiti', () => { const g = G(), n = o.puu = (o.puu || 0) + 1; g.fx?.('sizzle'); g.say(g.P, n < 3 ? 'praksub. mõnus' : 'köök on nagu saun', 2.4); if (n == 3) g.add(50, 'kütsid muuseumi kuumaks'); });
        K.box(-4.1, 0, -5.9, -3.5, .7, -5.3, M(0x7a5a38)); K.mesh(new T.CylinderGeometry(.24, .24, .03, 10), M(0x6a8aa0), -3.8, .71, -5.6);
        tegu('pesu', -3.8, -4.6, 'Pese nägu', () => { const g = G(); g.fx?.('splash'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); g.say(g.P, 'KÜLM. kraani siin pole', 2.2); });
        K.valgus(1, 2.4, -3, 0xffd8a0, 7, 9); K.valgus(-5.5, 2.3, -3.5, 0xffc080, 5, 7);
      } }
    }
  });
}
