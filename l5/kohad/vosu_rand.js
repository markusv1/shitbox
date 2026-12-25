// Võsu rand ja sild: the sandy beach of the summer town with a long wooden pier into the bay, an ice cream kiosk, changing cabins, a lifeguard chair, volleyball, loungers and a sand castle. Frame: on the sand by the water, +z out to sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot, floor } = Math;
  const VA = 0xf4f0e6, PUIT = 0x9a7a52, TUME = 0x5a4028, SIN = 0x2f6f9a, PUN = 0xc23a30, LIIV = 0xe2cc92;
  Koht({
    id: 'vosu_rand', nimi: 'Võsu rand', x: 68993, z: -18403, a: -2.466, r: 80, kaugus: 400, takso: [69004, -18278, -2.466], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, f = K.raam;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s);
      const C = (x, y, z, r0, r1, h, col, n = 8) => K.mesh(new T.CylinderGeometry(r0, r1, h, n), typeof col == 'number' ? c(col) : col, x, y + h / 2, z);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - f.y : 0;
      const meri = -f.y; // the sea is at height 0
      const hoia = (x, z, a, y, pose, q = {}) => { const g = G(), P = g.P, k = g.koht(K, x, z, a, y); return P.sc = { ...k, pose, cam: [k.face + PI, .3, 3.8], eye: 1, out: [P.p.x, P.p.y, P.p.z, P.face], ...q }; };
      const valja = (id, kes, label) => K.tegu({ id, x: 0, z: 20, r: 99, y: 0, sc: 1, label, on: () => !!kes() && G().P.sc === kes(), fn: () => G().pysti() });
      let kallas = 4; while (kallas < 60 && maa(0, kallas) > meri + .05) kallas += 1;
      // ---- the pier: from the sand far out, on posts
      const Z0 = 8, Z1 = kallas + 46, Y = max(maa(0, Z0) + .25, meri + 1);
      for (let z = Z0; z < Z1; z += .6) B(-1.4, Y - .1, z, 1.4, Y, z + .53, floor(z) % 3 ? PUIT : 0x8a6c46);
      B(-4.5, Y - .1, Z1, 4.5, Y, Z1 + 6, PUIT);
      K.pind(-1.4, Z0, 1.4, Z1, Y); K.pind(-4.5, Z1, 4.5, Z1 + 6, Y);
      { const h = maa(0, Z0 - 1); K.pind(-1.4, Z0 - 2, 1.4, Z0, (x, z) => h + (Y - h) * (z - Z0 + 2) / 2); for (let i = 0; i < 3; i++) B(-1.4, h - .2, Z0 - 2 + i * .66, 1.4, h + (Y - h) * (i + 1) / 3, Z0 - 2 + (i + 1) * .66, TUME); }
      for (let z = Z0 + 1; z < Z1 + 6; z += 3.5) for (const x of [-1.25, 1.25]) C(x, -2.4, z, .13, .13, Y + 2.3, TUME, 6);
      const piire = (x0, z0, x1, z1) => { const L = hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2.2); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; B(x - .06, Y, z - .06, x + .06, Y + 1, z + .06, VA); } B(min(x0, x1) - .05, Y + .95, min(z0, z1) - .05, max(x0, x1) + .05, Y + 1.03, max(z0, z1) + .05, VA); K.takista(min(x0, x1) - .07, Y, min(z0, z1) - .07, max(x0, x1) + .07, Y + 1.1, max(z0, z1) + .07); };
      for (const s of [-1, 1]) { piire(s * 1.38, max(Z0 + 1, kallas - 4), s * 1.38, Z1); piire(s * 1.38, Z1, s * 4.45, Z1); piire(s * 4.45, Z1, s * 4.45, Z1 + 5.95); }
      piire(1.6, Z1 + 5.95, 4.45, Z1 + 5.95); piire(-4.45, Z1 + 5.95, -1.6, Z1 + 5.95);
      // a bench, a lifebuoy and a fisherman at the end
      B(-4, Y + .4, Z1 + 1.2, -3.5, Y + .47, Z1 + 4, TUME); for (const z of [1.4, 3.7]) B(-3.95, Y, Z1 + z, -3.55, Y + .4, Z1 + z + .1, TUME); K.takista(-4, Y, Z1 + 1.2, -3.5, Y + .46, Z1 + 4); for (const z of [2, 3.2]) K.iste(-3.72, Z1 + z, H2, { h: .47, y: Y });
      K.mesh(new T.TorusGeometry(.33, .09, 6, 14), c(PUN), 4.45, Y + .65, Z1 + 1.5).rotation.y = H2;
      const kalur = K.inimene({ x: 3.6, z: Z1 + 4.4, y: Y, a: 0.6, pose: 'seisab', nimi: 'kalamees Olev', look: { age: 70, hair: 0xcfcfc8, beard: true, top: 0x4a5a3a }, jutt: ['ahven ei võta, suvitaja võtab', 'vanasti sild läks talveks ära', 'ära solista, kala kuuleb', 'kolm tundi, üks särg'] });
      B(3.9, Y + 1.25, Z1 + 4.9, 3.93, Y + 1.28, Z1 + 7.8, TUME); B(3.91, meri, Z1 + 7.75, 3.92, Y + 1.26, Z1 + 7.76, 0xd8d8d8);
      K.tegu({ id: 'ong', x: 1.8, z: Z1 + 4.6, y: Y, r: 1.3, label: 'Viska õng vette', fn: () => { const g = G(), n = o.ong = (o.ong || 0) + 1; g.say(g.P, 'oota. oota...', 1.6); g.hiljem(2, () => { g.say(g.P, K.pick(['AHVEN', 'vana saabas', 'mitte midagi, jälle', 'adru, kilo', 'räim, ja väga solvunud']), 2.4); if (n == 3) { g.add(40, 'püüdsid sillalt midagi'); g.say(kalur, 'algaja õnn', 2.4); } }); } });
      // jump in off the end, swim, climb out
      let ujub = null, faas = 0;
      const UJU = (m, t) => { m.body.rotation.x = 1.25; m.body.position.set(0, .55, -.8); const k = sin(t * 3); m.armL?.rotation.set(-2.6 + k * .9, 0, .3); m.armR?.rotation.set(-2.6 - k * .9, 0, -.3); m.legL?.rotation.set(k * .25, 0, 0); m.legR?.rotation.set(-k * .25, 0, 0); };
      let kus = [0, 0];
      const vette = (x, z, hype) => { const g = G(); kus = [x, z]; faas = 0; ujub = hoia(x, z, 0, meri - .45, UJU, { cam: [f.a + PI - .5, .4, 4.6], eye: .7 }); g.fx?.('splash'); g.say(g.P, hype ? K.pick(['PLARTS', 'JUHHEI', 'põhi oli seal lähedal']) : K.pick(['KÜLM RAISK', 'vesi on 17 kraadi. väidetavalt', 'ui ui ui, pükstesse']), 2.4); g.varu.elu?.lahe?.(20); if (g.S) g.S.drunk = max(0, (g.S.drunk || 0) - 20); if (!o.uju) { o.uju = 1; g.add(90, 'ujusid Võsu lahes'); } };
      K.tegu({ id: 'hyppa', x: 0, z: Z1 + 5.2, y: Y, r: 1.3, label: 'Hüppa sillalt vette', on: () => !G().P.sc, fn: () => vette(0, Z1 + 9, 1) });
      K.tegu({ id: 'uju', x: -9, z: kallas - 2, y: maa(-9, kallas - 2), r: 2.4, label: 'Mine ujuma', on: () => !G().P.sc, fn: () => vette(-9, kallas + 10) });
      valja('kaldale', () => ujub, 'Tule veest välja');
      K.tick((dt) => { if (!ujub || G()?.P.sc !== ujub) return; faas += dt * .4; const q = G().koht(K, kus[0] + sin(faas) * 2.5, kus[1] + (1 - cos(faas)) * 2, faas + H2 * 0, meri - .45); ujub.x = q.x; ujub.z = q.z; ujub.face = f.a + H2 - faas; });
      // buoys that mark the swimming area
      for (let x = -18; x <= 18; x += 6) if (abs(x) > 4) K.mesh(new T.SphereGeometry(.22, 8, 6), c(x % 12 ? 0xe06a2a : VA), x, meri + .08, kallas + 16);
      // ---- the ice cream kiosk
      { const x = -10, z = -2, h = maa(x, z);
        B(x - 1.7, h - .3, z - 1.5, x + 1.7, h + .15, z + 1.5, TUME); B(x - 1.6, h, z - 1.4, x + 1.6, h + 2.5, z - 1.2, 0x8fd0c8); for (const s of [-1, 1]) B(x + s * 1.5 - .1, h, z - 1.2, x + s * 1.5 + .1, h + 2.5, z + 1.2, 0x8fd0c8);
        B(x - 1.4, h, z + 1, x + 1.4, h + 1.05, z + 1.3, VA); B(x - 1.5, h + 1.05, z + .95, x + 1.5, h + 1.12, z + 1.55, PUIT); B(x - 1.9, h + 2.5, z - 1.7, x + 1.9, h + 2.65, z + 1.9, VA);
        for (let i = 0; i < 10; i++) B(x - 1.9 + i * .38, h + 2.28, z + 1.86, x - 1.52 + i * .38, h + 2.5, z + 1.9, i % 2 ? PUN : VA);
        K.takista(x - 1.6, h - .3, z - 1.4, x + 1.6, h + 2.5, z + 1.3);
        const s = K.silt('JÄÄTIS', 1.8, .5, { bg: '#c23a30', fg: '#fff4e0' }); s.position.set(x, h + 2.95, z + 1.8);
        K.mesh(new T.ConeGeometry(.28, .8, 8), c(0xd8a050), x + 2.4, h + .9, z + 1.3).rotation.x = PI; K.mesh(new T.SphereGeometry(.34, 10, 8), c(0xf4b8c8), x + 2.4, h + 1.45, z + 1.3); K.mesh(new T.SphereGeometry(.26, 10, 8), c(0xfff0c8), x + 2.4, h + 1.85, z + 1.3); B(x + 2.35, h, z + 1.25, x + 2.45, h + .55, z + 1.35, TUME);
        const myyja = K.inimene({ x: x, z: z + .2, y: h + .15, a: 0, pose: 'seisab', nimi: 'jäätisemüüja Kätu', look: { age: 19, female: 1, hair: 0xe0c060, top: 0xf06a8a }, jutt: ['vanilli on, teisi enam mitte', 'sulab kiiremini kui palk', 'kajakas on siin juhataja'] });
        K.tegu({ id: 'jaatis', x: x, z: z + 2.4, y: h, r: 1.3, label: 'Osta jäätis (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(myyja, 'kolm eurot, muidu vaata niisama', 2.4); g.fx?.('gulp'); const n = o.jaatis = (o.jaatis || 0) + 1; g.say(g.P, ['mmm, sulab', 'kajakas vaatab mind', 'ajju külm', 'neljas. enam ei mahu'][(n - 1) % 4], 2.4); g.varu.elu?.soo?.(8); if (n == 1) g.add(30, 'sõid rannas jäätist'); if (n == 3) { g.say(myyja, 'kajakas viis ära', 2.4); } } }); }
      // ---- the changing cabins
      for (const [i, x] of [[0, 9], [1, 11.4]]) { const z = -1, h = maa(x, z), col = i ? SIN : PUN;
        for (const s of [-1, 1]) B(x + s * .9 - .05, h + .35, z - .9, x + s * .9 + .05, h + 2, z + .9, col, true); B(x - .9, h + .35, z - .95, x + .9, h + 2, z - .85, col, true); B(x - .95, h + .35, z + .85, x - .1, h + 2, z + .95, VA, true);
        for (const u of [-.9, .9]) for (const v of [-.9, .9]) B(x + u - .05, h - .2, z + v - .05, x + u + .05, h + 2.1, z + v + .05, TUME);
        K.tegu({ id: 'kabiin' + i, x, z: z + 1.6, y: h, r: 1.1, label: i ? 'Piilu kabiini' : 'Vaheta püksid', fn: () => { const g = G(); if (i) return g.say(g.P, K.pick(['seal oli ainult liiv', 'keegi jättis ühe soki', 'ära piilu, loll']), 2.2); g.say(g.P, K.pick(['ujukad tagurpidi', 'tuul viis rätiku', 'kogu rand nägi']), 2.4); if (!o.kabiin) { o.kabiin = 1; g.add(20, 'vahetasid rannas püksid'); } } }); }
      // ---- the lifeguard chair
      { const x = 12, z = kallas - 7, h = maa(x, z);
        for (const u of [-.8, .8]) for (const v of [-.7, .7]) { const m = K.mesh(new T.BoxGeometry(.11, 2.5, .11), c(VA), x + u, h + 1.15, z + v); m.rotation.z = u * .12; }
        B(x - .75, h + 2.3, z - .65, x + .75, h + 2.42, z + .65, VA); B(x - .75, h + 2.42, z - .65, x + .75, h + 3.2, z - .55, PUN); B(x - .5, h + 2.42, z - .4, x + .5, h + 2.75, z + .1, VA);
        for (let i = 0; i < 6; i++) B(x - .35, h + .35 * i + .25, z - .95 - (5 - i) * .06, x + .35, h + .35 * i + .31, z - .85 - (5 - i) * .06, TUME);
        B(x + .9, h, z, x + .96, h + 4.4, z + .06, VA); B(x + .96, h + 3.9, z, x + 1.6, h + 4.35, z + .03, PUN); K.ring(x, z, .95, h - .5, h + 2);
        let toolis = null;
        K.tegu({ id: 'valve', x, z: z - 1.7, y: h, r: 1.3, label: 'Roni vetelpääste tooli', on: () => !G().P.sc, fn: () => { const g = G(); toolis = hoia(x, z - .15, 0, h + 2.65, g.sit, { cam: [f.a + PI, .15, 5], out: [...(q => [q.x, q.y, q.z, q.face])(g.koht(K, x, z - 1.8, 0, h))] }); g.say(g.P, K.pick(['mina valvan. täiesti kaine', 'keegi upub. ei, ujub', 'siit näeb kõiki kõhte']), 2.6); if (!o.valve) { o.valve = 1; g.add(40, 'olid Võsu vetelpäästja'); } } });
        K.tegu({ id: 'vile', x, z, y: h, r: 9, sc: 1, on: () => !!toolis && G().P.sc === toolis, label: 'Vilista', fn: () => { const g = G(); g.fx?.('beep'); g.say(g.P, K.pick(['VÄLJA VEEST', 'EI JOOSTA', 'SINA JAH']), 2.2); } });
        valja('toolist', () => toolis, 'Roni alla'); }
      // ---- volleyball
      { const x = -24, z = 6, h = maa(x, z); for (const s of [-1, 1]) { C(x + s * 4, h - .2, z, .08, .08, 2.7, VA); K.ring(x + s * 4, z, .12, h - .5, h + 2.4); } for (const y of [1.45, 1.7, 1.95, 2.2, 2.42]) B(x - 4, h + y, z - .01, x + 4, h + y + .025, z + .01, VA); for (let u = -3.6; u < 4; u += .5) B(x + u, h + 1.45, z - .008, x + u + .015, h + 2.42, z + .008, VA);
        const pall = K.lahti(new T.Mesh(new T.SphereGeometry(.16, 10, 8), c(0xf4d03a))); K.g.add(pall); let lend = 0, lok = 0; pall.position.set(x + 1, h + .16, z - 2);
        K.tick(dt => { if (lend <= 0) return; lend = max(0, lend - dt); const t = 1 - lend / 1.4; pall.position.set(x + 1, h + .16 + sin(PI * t) * 3.6, z - 2 + (lok % 2 ? 1 - t : t) * 4); if (!lend) lok++; });
        K.tegu({ id: 'vorkpall', x: x + 1, z: z - 2.6, y: h, r: 2, label: 'Löö palli', on: () => !lend, fn: () => { const g = G(), n = o.pall = (o.pall || 0) + 1; lend = 1.4; g.fx?.('swing'); g.say(g.P, K.pick(['SEE OLI SEES', 'aut. vist', 'käsi on punane', 'võrku, nagu alati']), 2); if (n == 5) g.add(50, 'mängisid rannavõrkpalli'); } }); }
      // ---- loungers, umbrellas, a sunbather and a sand castle
      for (const [i, x] of [[0, -4.5], [1, 5]]) { const z = kallas - 9, h = maa(x, z);
        B(x - .4, h + .25, z - .9, x + .4, h + .33, z + .9, VA); B(x - .4, h + .33, z - .9, x + .4, h + .75, z - .7, VA); for (const v of [-.8, .7]) B(x - .35, h - .1, z + v, x + .35, h + .25, z + v + .1, TUME); K.takista(x - .4, h, z - .9, x + .4, h + .33, z + .9);
        C(x + 1, h - .1, z - .4, .04, .04, 2.3, VA, 6); K.mesh(new T.ConeGeometry(1.3, .5, 10), c(i ? SIN : PUN), x + 1, h + 2.35, z - .4); K.ring(x + 1, z - .4, .08, h - .5, h + 2);
        if (i) K.inimene({ x, z: z + .1, y: h + .33, a: PI, pose: 'magab', nimi: 'päevitaja Peeter', look: { age: 48, top: 0xd87a60, hair: 0x6a4a2a }, jutt: ['ära varja päikest', 'ma olen kana grillis', 'keera mind kui kell lööb'] });
        else { let lamas = null; K.tegu({ id: 'paevita', x: x - 1.1, z, y: h, r: 1.2, label: 'Päevita', on: () => !G().P.sc, fn: () => { const g = G(); lamas = hoia(x, z + .1, PI, h + .36, (m, t) => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, { cam: [f.a + H2, .7, 3.4], eye: .5 }); g.say(g.P, K.pick(['pruun nagu vorst', 'detsembris ka päike v', 'liiv on püksis']), 2.6); g.varu.elu?.lahe?.(20); if (!o.paev) { o.paev = 1; g.add(25, 'päevitasid Võsus'); } } }); valja('pysti', () => lamas, 'Tõuse püsti'); } }
      { const x = -3, z = kallas - 4, h = maa(x, z), torn = K.lahti(new T.Group()); torn.position.set(x, h, z); K.g.add(torn); const tk = (geo, u, y, v) => { const m = new T.Mesh(geo, c(0xc8ae72)); m.position.set(u, y, v); torn.add(m); };
        tk(new T.BoxGeometry(1, .22, 1), 0, .11, 0); for (const u of [-.45, .45]) for (const v of [-.45, .45]) { tk(new T.CylinderGeometry(.14, .17, .5, 8), u, .25, v); tk(new T.ConeGeometry(.17, .25, 8), u, .62, v); } tk(new T.CylinderGeometry(.22, .26, .65, 8), 0, .5, 0); tk(new T.ConeGeometry(.27, .35, 8), 0, 1, 0); K.ring(x, z, .6, h - .3, h + .5);
        let katki = 0; K.tegu({ id: 'loss', x: x - 1.1, z, y: h, r: 1.2, label: () => katki ? 'Ehita liivaloss' : 'Trambi loss laiali', fn: () => { const g = G(); katki = !katki; torn.scale.y = katki ? .18 : 1; g.say(g.P, katki ? K.pick(['GODZILLA', 'kellegi laps nutab', 'ups']) : K.pick(['arhitekt', 'ilusam kui mu korter', 'tuletõrje ei luba']), 2.2); if (!katki && !o.loss) { o.loss = 1; g.add(35, 'ehitasid liivalossi'); } } }); }
      // ---- the sign, a bin, beach grass and stones
      { const x = 3.4, z = -5, h = maa(x, z); for (const s of [-1, 1]) B(x + s * .9 - .06, h - .2, z - .06, x + s * .9 + .06, h + 2, z + .06, TUME, true); const s = K.silt('VÕSU RAND', 2, .6, { bg: '#2f6f9a', fg: '#fff4e0' }); s.position.set(x, h + 1.7, z - .09); s.rotation.y = PI; const s2 = K.silt('VÕSU RAND', 2, .6, { bg: '#2f6f9a', fg: '#fff4e0' }); s2.position.set(x, h + 1.7, z + .09); C(x + 1.8, h, z, .3, .25, .8, 0x4a6a4a); K.ring(x + 1.8, z, .3, h, h + .8); }
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 90; i++) { const x = (r() - .5) * 80, z = -8 - r() * 16; K.mesh(new T.ConeGeometry(.09 + r() * .1, .35 + r() * .4, 4), c(i % 3 ? 0x8a9a5a : 0xa8a868), x, maa(x, z) + .18, z); }
      for (const [x, z] of [[16, 3], [19, 8], [-32, 12], [26, -2], [-16, -10]]) K.mesh(new T.IcosahedronGeometry(.5, 0), c(0x8a8880), x, maa(x, z) + .1, z);
      // gulls
      const kajakad = []; for (let i = 0; i < 4; i++) { const d = K.lahti(new T.Group()); for (const s of [-1, 1]) { const t = new T.Mesh(new T.BoxGeometry(.5, .03, .16), c(VA)); t.position.x = s * .25; t.rotation.z = s * .25; d.add(t); } K.g.add(d); kajakad.push(d); }
      K.tick((dt, t) => kajakad.forEach((d, i) => { const a = t * (.25 + i * .03) + i * 1.7; d.position.set(cos(a) * (9 + i * 4), 7 + i + sin(t * 2 + i), kallas + sin(a) * (7 + i * 3)); d.rotation.y = -a; }));
      K.tegu({ id: 'kajakas', x: 1.5, z: 3, y: maa(1.5, 3), r: 1.8, label: 'Sööda kajakat', fn: () => { const g = G(); g.say(g.P, K.pick(['ta võttis terve saia', 'nüüd on neid sada', 'AI näpp', 'see vaatab mu rahakotti']), 2.4); } });
    },
    sees: {}
  });
}
