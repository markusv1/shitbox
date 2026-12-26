// Pärnu rand öösel: lõke, valvetorn, täispumbatav luik, liivaloss, liiva maetud sõber, lipumast ja muu lollus parnu_rand.js kõrval. Frame: sama mis rannal, +z merele.
{
  const PI = Math.PI, H2 = PI / 2, X = -12950, Z = 117520, A = -.405;
  Koht({
    id: 'parnu_rand_oo', nimi: 'Öine rand', x: X, z: Z, a: A, r: 45, kaugus: 250, jata: true, etak: [], takso: [-12891, 117424, 0],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, Q = Samm.parnu_oo(K), { maa, utle, hiljem, pt, vorm, viska, hoia, tegu, inim, jook } = Q, P = () => G().P;
      const puit = 0x8a6038, tume = 0x26262a, valge = 0xf2efe6, punane = 0xc8463c, liiv = 0xd8c08a;

      // lõke
      const lx = 22, lz = 3, ly = maa(lx, lz), L = vorm(lx, ly, lz);
      for (let i = 0; i < 8; i++) L.s(.14, Math.sin(i * PI / 4) * .6, .07, Math.cos(i * PI / 4) * .6, 0x77736c);
      for (let i = 0; i < 4; i++) L.k(.9, .1, .12, 0, .04, 0, 0x4a2e18).rotation.y = i * PI / 4;
      const leek = vorm(lx, ly, lz, 0, true), tuli = [0xff7a1c, 0xffb52e, 0xffe27a].map((c, i) => leek.pane(new T.ConeGeometry(.26 - i * .07, .8 - i * .18, 7), K.mat(c, { emissive: c }), 0, .4 - i * .05, i * .03));
      let suur = 0; K.tick((dt, t) => { suur = Math.max(0, suur - dt * .25); leek.g.scale.setScalar(1 + suur + Math.sin(t * 1.7) * .08); tuli.forEach((m, i) => m.rotation.z = Math.sin(t * (1.1 + i * .4)) * .09); });
      K.ring(lx, lz, .7, ly - 1, ly + 1); K.valgus(lx, ly + 1, lz, 0xff9a40, 8, 9);
      for (const [dx, dz, a] of [[-1.6, 0, H2], [0, 1.6, PI]]) { const h = maa(lx + dx, lz + dz), p = vorm(lx + dx, h, lz + dz, a); p.t(.2, .2, 1.3, 0, 0, 0, puit, 8).rotation.z = H2; p.g.children[0].position.y = .2; K.iste(lx + dx, lz + dz, a, { h: .4, y: h }); }
      tegu('puu', lx + 1.3, lz - .9, 'Viska halg lõkkesse', () => { suur = .9; G().fx?.('hit'); utle(0, 'puu', ['lõke ütles aitäh', 'see oli kellegi aiapink', 'nüüd näeb neid nägusid. paha', 'kulmud läksid ära']); pt('halg', 20, 'toitsid lõket'); });
      tegu('sai', lx - .2, lz - 1.6, 'Küpseta vorsti', () => { utle(0, 'sai0', ['keeran... keeran...', 'üks külg on süsi']); hiljem(2.4, () => { G().fx?.('gulp'); utle(0, 'sai', G().who == 'vargas' ? ['jorr, küpsesai', 'liivaga sai, parim sai'] : ['seest külm, väljast tuhk', 'sõin pulga ka peaaegu ära', 'liivaga, nagu kokk mõtles']); pt('vorst', 40, 'küpsetasid rannas vorsti'); }); });
      inim(lx + 1.7, lz + .5, -H2, 'lõkkevaht Ott', ['mina vastutan tule eest. tuli minu eest mitte', 'viimane lõke oli telk', 'kitarri pole. jumal tänatud'], { top: 0x3a5a3a, hair: 0x8a5a2a, age: 29 });

      // valvetorn
      const vx = 24, vz = 16, vy = maa(vx, vz), V = vorm(vx, vy, vz);
      for (const a of [-.6, .6]) for (const b of [-.6, .6]) V.k(.1, 1.9, .1, a, -.3, b, valge);
      V.k(1.4, .1, 1.4, 0, 1.6, 0, punane); V.k(1.4, .7, .08, 0, 1.7, -.66, punane); for (let k = 0; k < 5; k++) V.k(.5, .05, .08, -.95, .25 + k * .32, .3, puit);
      K.takista(vx - .7, vy - .3, vz - .7, vx + .7, vy + 1.6, vz + .7);
      tegu('torn', vx - 1.4, vz + .3, 'Roni valvetorni', () => { if (!hoia({ x: vx, z: vz, a: 0, h: 1.72, y: vy, pose: (m, t) => G().sit(m, t), cam: [2.4, .35, 4.6], out: [vx - 1.5, vz + .3], kestus: 25, nupp: 'Roni alla' })) return; utle(0, 'torn', ['VEEST VÄLJA. seal pole kedagi', 'näen Lätit. ta ei lehvita', 'ma olen nüüd amet']); pt('torn', 40, 'valvasid öist merd'); });

      // täispumbatav luik vee ääres
      let meri = 20; while (meri < 60 && K.G?.W.vesi(...K.linna(14, meri)) == null) meri += .5;
      const ux = 14, uz = meri - 1.6, uy = maa(ux, uz), U = vorm(ux, uy, uz, -H2, true);
      { const r = U.pane(new T.TorusGeometry(.55, .24, 8, 16), K.mat(0xffffff), 0, .24, 0); r.rotation.x = H2; U.t(.14, .1, .9, 0, .3, .66, valge).rotation.x = .25; U.s(.2, 0, 1.32, .84, valge); U.k(.1, .09, .26, 0, 1.22, 1.06, 0xf08020); for (const s of [-.08, .08]) U.s(.035, s, 1.38, 1, tume); U.k(.3, .06, .3, 0, .3, -.75, valge).rotation.x = -.6; U.sula(); }
      tegu('luik', ux - 1.4, uz - .6, 'Ratsuta luigel', () => { const s = hoia({ x: ux, z: uz, a: -H2, h: .45, y: uy, pose: (m, t) => G().sit(m, t, 1), cam: [1.2, .35, 4.8], out: [ux - 1.6, uz - .8], kestus: 14, nupp: 'Hüppa luigelt maha',
        tiks: (t, sc) => { const u = ux + Math.sin(t * .7) * 4, w = uz + (1 - Math.cos(t * .7)) * 1.6, f = Math.atan2(Math.cos(t * .7) * 2.8, Math.sin(t * .7) * 1.12), y = maa(u, w) + Math.abs(Math.sin(t * 3)) * .07, c = G().koht(K, u, w, f, y + .42); U.g.position.set(u, y, w); U.g.rotation.set(0, f, Math.sin(t * 3) * .06); sc.x = c.x; sc.y = c.y; sc.z = c.z; sc.face = c.face; },
        lopp: () => { U.g.position.set(ux, uy, uz); U.g.rotation.set(0, -H2, 0); G().puff?.(P().p.clone(), 12, 0xcfe4ee, { sp: 2, up: 2, s: .08 }); G().fx?.('splash'); utle(0, 'luigelt', ['luik viskas maha. isiklik', 'märg aga õnnelik', 'see lind vihkab mind']); } }); if (!s) return; utle(0, 'luik', ['HOPP, luik, HOPP', 'ma olen kuninganna', 'sõidupaber on tal olemas v']); pt('luik', 60, 'ratsutasid luigel'); });

      // liivaloss
      const ax = -23, az = 9, ay = maa(ax, az), loss = vorm(ax, ay, az, 0, true);
      loss.k(1.3, .35, 1.3, 0, 0, 0, liiv); for (const a of [-.55, .55]) for (const b of [-.55, .55]) { loss.t(.18, .15, .75, a, 0, b, liiv); loss.pane(new T.ConeGeometry(.2, .3, 8), K.mat(0xc8a868), a, .9, b); } loss.t(.28, .24, 1, 0, 0, 0, liiv); loss.k(.02, .4, .02, 0, 1, 0, tume); loss.k(.24, .14, .02, .12, 1.26, 0, punane); loss.sula();
      let katki = 0; K.tick(dt => { if (!katki) return; katki -= dt; loss.g.scale.y += ((katki > 4 ? .12 : 1) - loss.g.scale.y) * Math.min(1, dt * (katki > 4 ? 9 : 1)); if (katki <= 0) { katki = 0; loss.g.scale.y = 1; } });
      tegu('loss', ax, az - 1.4, 'Löö liivaloss maha', () => { katki = 24; G().fx?.('hit'); G().puff?.(P().p.clone(), 18, liiv, { sp: 2.5, up: 2, s: .08 }); utle(0, 'loss', ['ajalugu on tehtud', 'see oli kellegi elutöö. nelikümmend minutit', 'kuningas on liiva all']); hiljem(1.4, () => G().say(naine, 'ma ehitasin seda kella neljast', 2.6)); pt('loss', 30, 'vallutasid liivalossi'); }, { on: () => !katki });
      const naine = inim(ax + 2.4, az + .8, -H2 - .4, 'liivaehitaja Pille', ['see loss oli laenuga', 'homme ehitan betoonist', 'su sõber istus vallikraavis. pükstega'], { top: 0x2a7f8a, female: 1, age: 34 });

      // uinunud sõber, keda saab liiva alla matta
      const mx = -27, mz = 0, my = maa(mx, mz), M = vorm(mx, my, mz);
      M.s(.17, 0, .17, -.95, 0xe0b090); M.s(.18, 0, .22, -1.02, 0x4a3018); for (const s of [-.07, .07]) M.k(.06, .012, .02, s, .31, -.9, tume);
      const keha = vorm(mx, my, mz, 0, true); keha.k(.5, .22, .7, 0, 0, -.45, 0x3a5a9a); for (const s of [-.13, .13]) { keha.k(.18, .16, .85, s, 0, .3, 0x2a3040); keha.k(.16, .2, .12, s, 0, .78, 0xe0b090); } keha.sula();
      const kuhi = vorm(mx, my, mz, 0, true), kg = kuhi.pane(new T.SphereGeometry(.7, 10, 6, 0, PI * 2, 0, H2), K.mat(liiv), 0, -.02, -.1); kg.scale.set(.75, .01, 1.5);
      const koon = vorm(mx, my + .28, mz - 1.02, 0, true); koon.pane(new T.ConeGeometry(.15, .45, 9), K.mat(0xf07020), 0, .24, 0); koon.g.visible = false;
      const kate = () => { const n = o.liiv || 0; kg.scale.y = .01 + n * .17; keha.g.visible = n < 3; }; kate();
      const uni = () => ({ p: new T.Vector3(...((c => [c.x, c.y, c.z])(G().koht(K, mx, mz - 1, 0, my)))) });
      tegu('mata', mx - 1.1, mz, () => (o.liiv || 0) < 3 ? 'Kühvelda talle liiva peale' : 'Kaeva ta välja', () => { o.liiv = ((o.liiv || 0) + 1) % 4; kate(); G().fx?.('hit'); G().puff?.(P().p.clone(), 10, liiv, { sp: 1.5, up: 1.5, s: .07 }); G().say(uni(), ['lahti... ma magan...', 'soe tekk, aitäh', 'ma ei tunne jalgu. hea', 'ma olen nüüd rand'][o.liiv], 2.6); if (o.liiv == 3) pt('mata', 60, 'matsid sõbra elusalt. osaliselt'); });
      tegu('koon', mx - .4, mz - 1.9, () => koon.g.visible ? 'Võta koonus ära' : 'Pane talle koonus pähe', () => { koon.g.visible = !koon.g.visible; G().fx?.('boing'); G().say(uni(), koon.g.visible ? 'ma olen majakas' : 'mu kroon. MU KROON', 2.4); });

      // lipumast: trussikud heiskamiseks
      const fx = -26, fz = -9, fy = maa(fx, fz), F = vorm(fx, fy, fz); F.t(.07, .05, 5, 0, -.3, 0, valge); K.ring(fx, fz, .12, fy - 1, fy + 4);
      const pyks = vorm(fx + .45, fy + .9, fz, 0, true); pyks.k(.8, .2, .04, 0, .25, 0, 0xe0559a); for (const s of [-.24, .24]) pyks.k(.3, .28, .04, s, 0, 0, 0xe0559a); pyks.k(.06, .06, .05, 0, .33, .01, valge); pyks.sula();
      let siht = o.lipp ? fy + 3.9 : fy + .9; pyks.g.position.y = siht; K.tick((dt, t) => { pyks.g.position.y += (siht - pyks.g.position.y) * Math.min(1, dt * 1.6); pyks.g.rotation.y = Math.sin(t * 1.4) * .3 * (o.lipp ? 1 : .2); });
      tegu('lipp', fx + 1.1, fz + .6, () => o.lipp ? 'Lange lipp' : 'Heiska trussikud', () => { o.lipp = o.lipp ? 0 : 1; siht = o.lipp ? fy + 3.9 : fy + .9; G().fx?.('swing'); utle(0, 'lipp', o.lipp ? ['valvel. käsi südamel', 'riik on asutatud', 'kelle omad need on. ära küsi'] : ['leinaseisak', 'keegi tahab neid tagasi']); pt('lipp', 40, 'heiskasid trussikud'); });

      // pudelpost
      const bx = -29, bz = 15, by = maa(bx, bz), B = vorm(bx, by, bz, .6); B.t(.09, .09, .34, 0, -.08, 0, 0x3a7a4a).rotation.z = 1.2; B.t(.035, .035, .14, -.2, .1, 0, 0x3a7a4a).rotation.z = 1.2; B.k(.14, .06, .06, .02, .05, 0, 0xf0e8d0);
      tegu('pudel', bx + .9, bz, 'Loe pudelposti', () => { G().fx?.('pick'); utle(0, 'kiri', ['"kes leiab, võlgneb mulle 5 €"', '"olen saarel. saar on Kihnu. tooge õlut"', '"Kerb, see olid sina"', '"sisu jõin ära"'], 3); pt('pudel', 20, 'said kirja'); });

      // külmakast, lamamistool, megafon, taldrik
      { const x = 28, z = 1, y = maa(x, z), C = vorm(x, y, z); C.k(.8, .4, .5, 0, 0, 0, 0x2f7fb0); C.k(.84, .08, .54, 0, .4, 0, valge); K.takista(x - .4, y, z - .25, x + .4, y + .5, z + .25);
        tegu('kast', x, z - 1, () => G().who == 'habe' ? 'Otsi kastist pits (2 €)' : 'Võta kastist õlu (2 €)', () => jook(P(), 2, 'viimane külm. ülejäänud on supp')); }
      { const x = 29, z = 8, y = maa(x, z), S = vorm(x, y, z); S.k(.75, .08, 1.9, 0, .34, 0, valge); S.k(.75, .08, .7, 0, .5, -.95, valge).rotation.x = -.7; for (const a of [-.32, .32]) for (const b of [-.8, .8]) S.k(.07, .34, .07, a, 0, b, puit); K.takista(x - .4, y, z - .95, x + .4, y + .35, z + .95);
        tegu('lamas', x - 1.1, z, 'Heida kuuvalgesse', () => { if (!hoia({ x, z: z + .1, a: 0, y, h: .44, pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, eye: .4, cam: [1.4, .55, 3.6], out: [x - 1.2, z] })) return; utle(0, 'kuu', ['kuupäevitus. nahk on juba sinine', 'tähed liiguvad. või mina', 'äratage suvel']); pt('kuu', 30, 'päevitasid kuu all'); }); }
      { const x = 19, z = 10, y = maa(x, z), H = vorm(x, y, z); H.k(.5, .7, .5, 0, 0, 0, puit); H.pane(new T.ConeGeometry(.17, .5, 10, 1, true), K.mat(punane, { side: T.DoubleSide }), 0, .84, 0).rotation.x = -H2; K.takista(x - .25, y, z - .25, x + .25, y + .7, z + .25);
        tegu('mega', x, z - 1, 'Karju megafoni', () => { G().fx?.('horn'); utle(0, 'mega', ['KELLE OPEL SEISAB LIIVAS', 'VÕRKPALL ON TÜHISTATUD', 'ALX, SINU SAI ON VALMIS', 'KES VÕTTIS MU PÜKSID'], 3); hiljem(2.6, () => G().say(naine, K.pick(['mine magama', 'kurtidele ka kuulda', 'me kõik ärkasime, aitäh']), 2.4)); pt('mega', 30, 'äratasid terve ranna'); }); }
      { const x = 19, z = -4, y = maa(x, z), D = vorm(x, y + .06, z, 0, true); D.t(.18, .15, .05, 0, -.02, 0, 0xe0b02a, 14);
        tegu('frisbee', x - .7, z, 'Viska taldrikut', () => { const tagasi = K.rnd() < .5; viska(D.g, x + (tagasi ? 1 : 13), y + .06, z + (tagasi ? .2 : -5), { korgus: tagasi ? 3 : 1.8, kestus: 1.4, tagasi: 5 }); G().fx?.('swing'); hiljem(1.4, () => { if (tagasi) { G().fx?.('hit'); utle(0, 'tagasi', ['AI. otse ninna', 'bumerang, mitte taldrik', 'ta armastab mind']); } else utle(0, 'kaugele', ['läks. keegi ei too', 'Lätti välja', 'koer oleks toonud']); }); pt('frisbee', 20, 'viskasid taldrikut'); }, { on: () => !D.g.userData.lendab }); }

      // kaasavõetavad asjad: koonus pähe, pink sõbraga kanda, käru sõiduks
      for (const [x, z, a] of [[18, -9, 0], [18.8, -9.4, 1], [-20, -7, .4]]) K.asi('koonus', x, z, a, { y: maa(x, z) });
      K.asi('pink', 27, -7, -.3, { y: maa(27, -7) }); K.asi('kary', -21, 4, 1.1, { y: maa(-21, 4) }); K.asi('tool', -20.5, 14, 2.4, { y: maa(-20.5, 14) });
      inim(30, -4, -2.2, 'öine suvitaja Raul', ['ma tulin ujuma. kolm tundi tagasi', 'mu prillid on kuskil liivas. koos minuga', 'telefon on vees, ta tahtis ise'], { top: 0xd8582e, hair: 0x5a4a3a, age: 46 });
    }
  });
}
