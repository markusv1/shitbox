// Who else lives at Alxi juures (l4/kohad/alxkodu.js): Elukaaslane, a tall man with thin legs and a belly, who never puts down his KAPTEN MOKI, and two cats, Kanss 1 (a grey ball) and Kanss 2 (a small black kitten).
// Ask him to the sofa, sit down, and he takes a case of beer out of his pocket. Everybody here sleeps while a story is on. S.elukas = { olut, pai: [n1, n2] }. All places are metres of the flat, y counts from its floor.
{
  const T = THREE, PI = Math.PI, H = PI / 2, ID = 'alxkodu', F = 1, SEIS = [-3, -5.3], IST = [-3.98, -6.58], KAST = [-5.2, .4, -6.95], ENNE = [-4.62, -6.45], N = 20;
  const JUTT = ['tao pihku', 'mul ei ole kõht, mul on kapten', 'ma maksan üüri kohalolekuga', 'kanss üks sõi eile külmiku käepideme', 'kas sina oled uus boiler', 'ma võtsin täna vabaks. tööst mida mul pole', 'arst ütles üks klaas päevas. klaasi mul ei ole', 'mu jalad on kahekümneaastased, kõht on kolmekuningapäevast', 'kanss kaks on väike, aga ta on SIIN PEREMEES', 'püksid on laste osakonnast, särk ka'],
    DIIVAN = ['tao pihku', 'oot ma joon kasti ära siis lähme baneme bemarile hääled sisse', 'tao pihku', 'bemar on hoovis. ratast ei ole aga isu on', 'võta veel, taskus on ruumi', 'see tasku on mul vanaisalt', 'oot ma joon kasti ära siis lähme baneme bemarile hääled sisse', 'kas sul on ka see diivan märg', 'kanss üks istus korra bemaris. nüüd on see kabriolett'],
    OOTAB = ['istu maha, ma ei hammusta', 'no kus sa jääd, õlu läheb soojaks', 'tao pihku, istu'], TUHI = ['kast on tühi. OOT, teises taskus on ka', 'see kast oli katkine. võtan uue', 'bemar ootab. aga kast ei oota'],
    MJAU = [['MÖÖÖ', 'prrr. põrand väriseb', 'mjäu. ta ei tõuse, ta veereb', 'PRRRRRR'], ['mjä', 'prr prr prr', 'miu', 'ta hammustab õrnalt']];
  Osa(G => {
    const { P, W, V, mesh, cyl, sph, mat, clamp, pick, rnd, wrap } = G, S = () => G.S.elukas, sile = q => { q = clamp(q, 0, 1); return q * q * (3 - 2 * q); }, box = (x, y, z) => new T.BoxGeometry(x, y, z);
    let f = null, e = null, kassid = null, kast = null, pai = null, siin = false, sildid = 0, rahu = 0;

    // ---------- the bottle: a litre of light brown KAPTEN MOKI, half a head taller than a beer. Its origin is where the hand holds it
    let siltM = null; const silt = () => { if (siltM) return siltM; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), t = (s, y, px, k) => { g.fillStyle = k; g.font = `bold ${px}px "Lilita One",Impact,"Arial Black",sans-serif`; g.fillText(s, 256, y, 172); }; g.fillStyle = '#f3e6c4'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#7c1f1a'; g.fillRect(0, 0, 512, 16); g.fillRect(0, 240, 512, 16); g.textAlign = 'center'; g.textBaseline = 'middle';
      // the captain: a hat too big, one eye shut, a belly
      g.fillStyle = '#7c1f1a'; g.beginPath(); g.ellipse(256, 108, 38, 14, 0, 0, 7); g.fill(); g.fillStyle = '#e8b48e'; g.beginPath(); g.arc(256, 78, 24, 0, 7); g.fill(); g.fillStyle = '#1d2433'; g.beginPath(); g.moveTo(204, 66); g.quadraticCurveTo(256, 14, 308, 66); g.quadraticCurveTo(256, 50, 204, 66); g.fill(); g.fillRect(240, 74, 13, 9); g.fillStyle = '#111'; g.fillRect(263, 76, 6, 6); g.fillRect(242, 91, 28, 6); g.fillStyle = '#f2c230'; for (const x of [240, 256, 272]) { g.beginPath(); g.arc(x, 110, 4, 0, 7); g.fill(); }
      t('KAPTEN', 146, 46, '#1d2433'); t('MOKI', 189, 50, '#7c1f1a'); t('rumm. 1 L. ühele', 225, 20, '#1d2433'); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; return siltM = new T.MeshLambertMaterial({ map: x }); };
    const pudel = () => { const g = new T.Group(), v = [[0, -.17], [.05, -.17], [.054, -.155], [.054, .035], [.05, .06], [.026, .095], [.0175, .115], [.0165, .17], [.02, .172], [.02, .18]].map(q => new T.Vector2(...q)); g.add(new T.Mesh(new T.LatheGeometry(v, 14), mat(0xb9803c, { flatShading: false }))); const s = new T.Mesh(new T.CylinderGeometry(.0553, .0553, .13, 16, 1, true, 0, PI * 2), silt()); s.position.y = -.07; s.rotation.y = PI; g.add(s); mesh(cyl(.021, .021, .032, 10), mat(0x2a1712), 0, .185, 0, g); mesh(cyl(.0195, .024, .03, 10), mat(0x7c1f1a), 0, .115, 0, g); return g; };

    // ---------- Elukaaslane
    const mees = () => G.build({ skin: 0xe6b690, hair: 0x4a3524, hairStyle: 'short', belly: -.3, height: 1.34, stache: false }, m => {
      const sark = mat(0xc9a23a), teksa = mat(0x2c4a78), oml = mat(0x223a60), nahk = mat(0xe6b690), sp = (r, k, x, y, z, a, b, c, p = m.torso) => mesh(new T.SphereGeometry(r, 14, 10), k, x, y, z, p).scale.set(a, b, c); G.top(m, 0xc9a23a);
      // the belly: a ball in front of a thin man, the shirt ends too early
      sp(.27, sark, 0, .16, .17, .93, .98, 1.06); sp(.262, nahk, 0, .115, .17, .92, .98, 1.06); mesh(sph(.017, 6, 5), mat(0xa9694c), 0, .055, .443, m.torso); mesh(box(.15, .025, .01), mat(0x6a4a1c), 0, .235, .444, m.torso).rotation.x = -.25;
      // skinny jeans: his own legs go, thinner ones come
      for (const s of [-1, 1]) sp(.14, teksa, s * .085, -.05, -.092, 1, 1, 1); const w = mesh(cyl(.205, .175, .19, 12), teksa, 0, -.035, -.01, m.torso); w.scale.z = .9; mesh(cyl(.194, .194, .03, 12), mat(0x2a1a10), 0, .045, .01, m.torso).scale.z = .92;
      for (const p of [m.legL, m.legR]) { const n = p.userData.k; for (const q of [p, n]) for (const c of [...q.children]) if (c.isMesh) q.remove(c); mesh(sph(.083), teksa, 0, -.01, 0, p); mesh(cyl(.08, .054, .42, 9), teksa, 0, -.2, 0, p); mesh(sph(.055), teksa, 0, 0, 0, n); mesh(cyl(.054, .041, .36, 9), teksa, 0, -.18, 0, n); mesh(cyl(.045, .045, .03, 9), oml, 0, -.345, 0, n); mesh(box(.1, .075, .25), mat(0xe9e6dc), 0, -.4, .055, n); mesh(box(.104, .025, .256), mat(0xb8323c), 0, -.43, .055, n); }
    });

    // the arm that drinks: k 0 the bottle upright at the belly, 1 its mouth at his mouth
    const JOOB = [[-1.92, -.03, .66, -.95, .29, -.53], [-1.63, -.13, .8, -1.07, .23, -.51]], KOHUL = [-.5, 0, -.12, -1.05, 1.5, 0], kasi = (m, k, o, olu) => { const q = KOHUL.map((v, i) => v + (JOOB[+!!olu][i] - v) * k); m.armR.rotation.set(q[0], q[1], q[2]); m.armR.userData.k.rotation.x = q[3]; o.position.set(0, olu ? -.1 : -.03, .04); o.rotation.set(q[4], 0, q[5]); };

    // ---------- the cats, each one skin over bones. Kanss 1 is wider than long
    function kass(o) {
      const g = new T.Group(), keha = new T.Group(), pea = new T.Group(), C = mat(o.c, { flatShading: false }), D = mat(o.d, { flatShading: false }), L = mat(o.l, { flatShading: false }), R = mat(0xd99a90), s1 = (r, k, x, y, z, a, b, c, p) => { const q = mesh(new T.SphereGeometry(r, o.paks ? 18 : 12, o.paks ? 13 : 9), k, x, y, z, p); q.scale.set(a, b, c); return q; }; g.add(keha); keha.add(pea); const saba = [], jalad = [];
      if (o.paks) {
        s1(.3, C, 0, .3, -.06, 1.42, 1, 1.3, keha); s1(.25, L, 0, .23, .14, 1.4, .88, .95, keha); s1(.19, C, 0, .42, .18, 1.45, .8, .85, keha); for (const s of [-1, 1]) { s1(.17, C, s * .32, .165, -.2, 1, .93, 1.15, keha); s1(.12, C, s * .345, .2, .12, .85, 1.05, 1, keha); } for (let i = 0; i < 4; i++) { const z = -.3 + i * .1, q = Math.sqrt(1 - ((z + .06) / .39) ** 2), t = mesh(new T.TorusGeometry(.3 * q, .012, 5, 24, PI * .7), D, 0, .3, z, keha); t.rotation.z = PI * .15; const w = new T.Group(); w.scale.set(1.42, 1, 1); keha.add(w); w.add(t); }
        pea.position.set(0, .53, .27);
      } else { s1(.075, C, 0, .15, 0, .85, .88, 1.6, keha); s1(.05, C, 0, .175, .08, .9, 1, 1, keha); pea.position.set(0, .222, .125); }
      const r = o.paks ? .118 : .066, W1 = o.paks ? 1.22 : 1.05; s1(r, C, 0, 0, 0, W1, .92, .95, pea); s1(r * .48, L, 0, -r * .32, r * .74, 1.3, .8, .8, pea); if (o.paks) for (const s of [-1, 1]) s1(.058, C, s * .078, -.045, .05, 1, .9, 1, pea);
      for (const s of [-1, 1]) { const k = o.paks ? .038 : .034, h = o.paks ? .058 : .072; let q = mesh(new T.ConeGeometry(k, h, 4), C, s * r * .66, r * .98, -.01, pea); q.rotation.set(0, .78, s * -.22); q = mesh(new T.ConeGeometry(k * .6, h * .68, 4), R, s * r * .66, r * .96, .006, pea); q.rotation.set(0, .78, s * -.22); const b = o.paks ? .019 : .0185, z = r * .84; s1(b, mat(o.silm), s * r * .43, r * .16, z, 1, 1, .7, pea); s1(b * .5, G.M.black, s * r * .43, r * .16, z + b * .52, .6, 1.4, .6, pea); if (o.paks) mesh(box(.046, .02, .02), C, s * r * .45, r * .3, z + .008, pea).rotation.z = s * .12; for (const v of [-.16, .1]) { q = mesh(box(r * 1.15, .003, .003), mat(0xf6f4ec), s * r, -r * .3 + v * .06, r * .84, pea); q.rotation.set(0, s * -.25, s * v); } } s1(r * .12, R, 0, -r * .12, r * 1.12, 1.2, .8, .8, pea);
      for (const [s, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const j = new T.Group(); keha.add(j); jalad.push(j); if (o.paks) { j.position.set(s * .24, .07, z * .2 + .03); mesh(cyl(.05, .045, .09), C, 0, -.02, 0, j); s1(.052, L, 0, -.045, .03, 1, .5, 1.3, j); } else { j.position.set(s * .036, .125, z * .08); mesh(cyl(.0185, .014, .11, 7), C, 0, -.055, 0, j); s1(.018, C, 0, -.113, .008, 1, .7, 1.3, j); } }
      let p = keha; for (let i = 0; i < 4; i++) { const q = new T.Group(); q.position.set(0, i ? o.paks ? .06 : .065 : o.paks ? .33 : .17, i ? 0 : o.paks ? -.43 : -.11); p.add(q); mesh(cyl((o.paks ? .034 : .0125) - i * .002, (o.paks ? .036 : .014) - i * .002, o.paks ? .075 : .07, 7), i % 2 ? D : C, 0, .033, 0, q); saba.push(q); p = q; }
      G.yheks({ g, head: g, armL: null, armR: null }); g.visible = false; g.rotation.order = 'YXZ'; if (o.paks) g.scale.setScalar(1.22); G.scene.add(g); return { ...o, g, keha, pea, jalad, saba, p: V(), sy: 0, n: 0, h: o.paks ? .92 : .4, x: 0, z: 0, a: 0, tee: [], st: 'istub', t: 1, samm: 0, v: 0 };
    }
    const KASSID = () => [kass({ nimi: 'Kanss 1', paks: 1, c: 0x8b9096, d: 0x6a6f76, l: 0xb9bdc1, silm: 0xd8c04a, kiirus: .32 }), kass({ nimi: 'Kanss 2', c: 0x1d1e24, d: 0x17181d, l: 0x2a2b33, silm: 0xbfe04a, kiirus: 1 })];

    // ---------- the case: 20 bottles, those left are drawn
    const kastG = () => { const g = new T.Group(), k = mat(0xd9a01e), [w, h, d] = [.44, .2, .35]; for (const s of [-1, 1]) { mesh(box(w, h, .016), k, 0, h / 2, s * d / 2, g); mesh(box(.016, h, d), k, s * w / 2, h / 2, 0, g); mesh(box(.13, .03, .02), mat(0x7a5510), 0, h - .035, s * (d / 2 + .003), g); } mesh(box(w, .015, d), k, 0, .008, 0, g); W.bake?.(g); const v = [[0, 0], [.031, 0], [.031, .13], [.013, .18], [.0125, .225], [0, .225]].map(q => new T.Vector2(...q)), M4 = new T.Matrix4(), a = new T.InstancedMesh(new T.LatheGeometry(v, 8), mat(0x5a3414), N), b = new T.InstancedMesh(cyl(.0155, .0155, .014, 7), mat(0xe2d9b8), N); for (let i = 0; i < N; i++) { const x = -.16 + i % 5 * .08, z = -.12 + (i / 5 | 0) * .08; a.setMatrixAt(i, M4.makeTranslation(x, .016, z)); b.setMatrixAt(i, M4.makeTranslation(x, .244, z)); } a.frustumCulled = b.frustumCulled = false; g.add(a, b); return { g, a, b, n: N, sea(n) { this.n = n; a.count = b.count = n; } }; };

    // ---------- small tools
    const linna = (x, y, z) => { const [X, Z] = W.linna(f, x, z); return V(X, f.y + F + y, Z); }, kohal = () => W.kohalik(f, P.p.x, P.p.z), kaug = q => { const [x, z] = kohal(); return Math.hypot(q.x - x, q.z - z) + (Math.abs(P.p.y - f.y - F) > 1.3 ? 9 : 0); }, varu = () => G.varu.alxkood;
    const utle = (s, t) => G.say(e, s, t || 1.7 + s.length * .055), istub = () => { if (!P.sc?.iste) return false; const [x, z] = kohal(); return Math.abs(x + 3.95) < .5 && z > -8.6 && z < -6; }, jarjest = (l, k) => { const s = e.jrk ||= {}; s[k] = ((s[k] ?? -1) + 1) % l.length; return l[s[k]]; };
    const rahulik = on => { if (on && !G.varu.rahu) { G.varu.rahu = true; rahu = 1; } else if (!on && rahu) { G.varu.rahu = false; rahu = 0; } }; // nothing of the flat starts while they sit
    function sisse(r) {
      f = r; if (!e) { const m = mees(), pd = pudel(), ol = Drinks.make('beer', 1.5); pd.rotation.set(0, 0, 0); m.hand.add(pd); ol.position.set(0, -.12, .03); ol.visible = false; m.hand.add(ol); e = { nimi: 'Elukaaslane', m, pd, ol, p: V(), h: 2, sy: 0, n: 0 }; kassid = KASSID(); }
      if (!sildid) { sildid = 1; G.tagOf(e, 'Elukaaslane'); for (const k of kassid) G.tagOf(k, k.nimi); }
      Object.assign(e, { x: SEIS[0], z: SEIS[1], a: -.95, st: 'seis', tee: [], t: rnd(0, 2), rt: 0, lt: rnd(5, 9), n: 2.2 }); Object.assign(kassid[0], { x: -2.6, z: -8.6, a: -2, st: 'istub', t: 5, tee: [], n: 1 }); Object.assign(kassid[1], { x: -4.3, z: -5.6, a: .4, st: 'istub', t: 2, tee: [], n: .46 }); for (const s of f.istmed || []) if (Math.abs(s.x + 3.95) < .1 && Math.abs(s.z - IST[1]) < .1 && !s.elukas) { const v = s.kinni; s.elukas = 1; const oma = () => e && f && e.st != 'seis' && e.st != 'tagasi'; Object.defineProperty(s, 'kinni', { configurable: true, get: () => () => oma() || !!s.muu?.(), set: q => { s.muu = q; } }); s.muu = v; }
      for (const s of f.istmed || []) if (Math.abs(s.x + 3.95) < .1 && !Object.getOwnPropertyDescriptor(s, 'jrk')) Object.defineProperty(s, 'jrk', { configurable: true, get: () => e && f && e.st == 'istub' ? -2 : undefined });
      siin = true; for (const o of [e.m, ...kassid]) o.g.visible = true;
    }
    function valja() { if (!siin) return; siin = false; rahulik(false); if (pai && P.sc === pai.sc) P.sc = null; pai = null; kast?.g.removeFromParent(); kast = null; for (const o of [e.m, ...kassid]) o.g.visible = false; e.n = 0; e.p.y = -999; for (const k of kassid) { k.n = 0; if (k.p) k.p.y = -999; } f = null; }

    // ---------- walking along the ways of the flat (l4/lood/alxkodu.js)
    const teele = (q, x, z) => { q.tee = varu()?.tee(q.x, q.z, x, z) || [[x, z]]; }, astu = (q, dt, v) => { const w = q.tee[0]; if (!w) return true; const dx = w[0] - q.x, dz = w[1] - q.z, d = Math.hypot(dx, dz); if (d > .01) q.a += wrap(Math.atan2(dx, dz) - q.a) * Math.min(1, dt * 7); if (d <= v * dt) { [q.x, q.z] = w; q.tee.shift(); } else { q.x += dx / d * v * dt; q.z += dz / d * v * dt; } return !q.tee.length; };

    // ---------- his day. Drinking goes on and on: up 0.6 s, gulps 3 s, down 0.6 s, a breath
    const YMBER = 5; function eluE(dt, t) {
      const m = e.m, vaatab = kaug(e) < 4, raagib = e.rt > 0; e.rt = Math.max(0, e.rt - dt); e.t += dt; let sp = 0;
      if (e.st == 'seis') { if (vaatab) { const [x, z] = kohal(); e.a += wrap(Math.atan2(x - e.x, z - e.z) - e.a) * Math.min(1, dt * 3); } if (vaatab && !raagib && !P.sc && !G.varu.vait && (e.lt -= dt) < 0) { e.lt = rnd(16, 26); utle('tao pihku'); } }
      else if (e.st == 'laheb') { sp = 1.7; if (astu(e, dt, sp)) { e.st = 'istub'; e.i = 0; e.oT = 6; e.uT = 0; G.fx('hit'); } }
      else if (e.st == 'tagasi') { sp = 1.5; if (astu(e, dt, sp)) { e.st = 'seis'; e.lt = 8; } }
      const it = e.st == 'istub'; e.i = clamp((e.i || 0) + (it ? dt * 2.2 : -dt * 3), 0, 1); if (it) { e.x += (IST[0] - e.x) * Math.min(1, dt * 6); e.z += (IST[1] - e.z) * Math.min(1, dt * 6); e.a += wrap(-H - e.a) * Math.min(1, dt * 7); diivanil(dt); if (!siin) return; }
      m.g.position.copy(linna(e.x, 0, e.z)); m.g.rotation.set(0, f.a + e.a, 0); G.pose(m, t, sp); if (e.i > .5) { G.sit(m, t); m.legL.rotation.z = .2; m.legR.rotation.z = -.2; m.torso.rotation.x = -.12; m.g.position.y += .42; }
      e.p.copy(m.g.position); if (e.i > .5) e.p.y -= .42; e.sy = e.i > .5 ? -.42 : 0;
      // the right arm: the bottle at the belly, at the mouth, or a hand in the pocket
      const c = e.t % YMBER, juua = raagib || kast?.t < 2.6 || e.kokku > 0 ? 0 : sile(Math.min(c / .6, (4 - c) / .6)); e.j = (e.j || 0) + (juua - (e.j || 0)) * Math.min(1, dt * 9); const k = e.j, olu = !!kast && kast.t > 2.6; e.pd.visible = !olu; e.ol.visible = olu;
      kasi(m, k, olu ? e.ol : e.pd, olu); m.head.rotation.x = -.42 * k + (raagib ? Math.sin(t * 7) * .04 : 0); if (!sp) m.armL.rotation.set(-.35, 0, .25), m.armL.userData.k.rotation.x = -1.35;
      if (k > .8) { m.head.rotation.z = 0; if ((e.gT = (e.gT || 0) - dt) < 0 && vaatab) { e.gT = rnd(5, 9); G.fx('gulp'); } } if (e.kokku > 0) { e.kokku -= dt; const q = Math.sin(clamp(1 - e.kokku / 1, 0, 1) * PI); m.armR.rotation.set(-.5 - .9 * q, 0, -.1); m.armR.userData.k.rotation.x = -1.05 + .6 * q; }
      if (kast && kast.t < 2.6) { m.armL.rotation.set(kast.t < .9 ? .35 : -.9, 0, .25); m.armL.userData.k.rotation.x = kast.t < .9 ? -1.1 : -.4; }
    }
    // on the sofa: he waits for the player, then the case comes out of the pocket
    function diivanil(dt) {
      const koos = istub(); rahulik(koos); if (koos) e.uT = 0; else e.uT += dt;
      if (koos && !kast) { kast = kastG(); kast.t = 0; kast.jT = 3; G.scene.add(kast.g); G.fx('swing'); utle('oot, mul on taskus midagi', 2.4); }
      if (!koos && !kast && (e.oT -= dt) < 0) { e.oT = 11; if (kaug(e) < 7) utle(jarjest(OOTAB, 'o')); }
      if (kast) { const v = kast.t; kast.t += dt; const q = sile((kast.t - .9) / 1.5), a = linna(IST[0] - .12, .5, IST[1] + .28), b = linna(...KAST); kast.g.visible = kast.t > .9; kast.g.position.lerpVectors(a, b, q); kast.g.position.y += Math.sin(q * PI) * .45; kast.g.scale.setScalar(.08 + .92 * q); kast.g.rotation.set(0, f.a + H + (1 - q) * 2.4, 0); if (v < 2.4 && kast.t >= 2.4) { G.fx('clank'); G.toast('KAST ÕLUT TASKUST', 'huge'); if (!S().olut) G.add(40, 'kast tuli taskust'); }
        if (koos && kast.t > 4 && (kast.jT -= dt) < 0) { kast.jT = rnd(9, 14); utle(jarjest(DIIVAN, 'd')); } if (kast.t > 3 && (kast.omaT = (kast.omaT ?? 9) - dt) < 0) { kast.omaT = 13; vota(); } }
      if (e.uT > (kast ? 14 : 60)) tousta();
    }
    const vota = () => { if (!kast) return; if (kast.n > 0) kast.sea(kast.n - 1); G.fx('open'); if (kast.n < 1) { utle(jarjest(TUHI, 't')); kast.t = 0; kast.sea(N); } }, tousta = () => { if (kast) { kast.g.removeFromParent(); kast = null; if (kaug(e) < 8) utle('kast läheb taskusse tagasi, muidu varastatakse ära'); } rahulik(false); e.st = 'tagasi'; e.x = ENNE[0]; e.z = ENNE[1]; teele(e, ...SEIS); };
    const kutsu = () => { e.st = 'laheb'; e.rt = 1.6; for (const g of G.crew) if (g.job?.seat && g.p.distanceTo(linna(-3.95, 0, -7.3)) < 1.8) G.vaba(g, g.job.by); utle('davaj. ma juba lähen', 2.2); teele(e, -4.4, -5.6); e.tee.push(ENNE); };

    // ---------- the cats' day
    const KUHU = [[-4, -5.4], [-2.5, -6.4], [-2.5, -9.1], [-6, -5.4], [-4.4, -9.1], [-.6, -6.4], [-.35, -5.3], [-5.1, -3.4], [-2.5, -3.8], [-5.9, -8.4]];
    function eluK(k, dt, t) {
      k.t -= dt; const P1 = k.paks; let kiire = 0; if (k.st == 'pai') { /* pettings() leads */ } else if (k.st == 'konnib') { kiire = k.hull ? 3 : k.kiirus; if (astu(k, dt, kiire)) { k.st = P1 && Math.random() < .6 ? 'lamab' : 'istub'; k.t = P1 ? rnd(12, 24) : rnd(2.5, 7); if (P1 && kaug(k) < 6) { G.fx('hit'); G.puff(linna(k.x, .08, k.z), 8, 0xb9ae98, { sp: 1.1, up: .4, s: .06 }); } k.hull = 0; } } else if (k.t < 0) { const l = KUHU.filter(q => Math.hypot(q[0] - k.x, q[1] - k.z) > 1.2 && (!P1 || Math.hypot(q[0] - k.x, q[1] - k.z) < 4.5)), q = pick(l.length ? l : KUHU); k.st = 'konnib'; k.hull = !P1 && Math.random() < .3; teele(k, q[0] + rnd(-.25, .25), q[1] + rnd(-.25, .25)); }
      k.samm += kiire * dt * (P1 ? 13 : 17); const s = Math.sin(k.samm), on = kiire ? 1 : 0, ist = k.st == 'istub' && !P1, lam = k.st == 'lamab', p1 = k.st == 'pai';
      k.g.position.copy(linna(k.x, 0, k.z)); k.g.rotation.y = f.a + k.a; k.p.copy(k.g.position);
      if (P1) { const hing = Math.sin(t * 1.7) * .02; k.keha.rotation.set(0, 0, on * s * .09); k.keha.position.y = lam ? -.055 : on * Math.abs(s) * .012; k.keha.scale.set(1 + hing + (lam ? .1 : 0), 1 - hing - (lam ? .1 : 0), 1 + hing * .5 + (p1 ? Math.sin(t * 24) * .006 : 0)); }
      else { k.keha.rotation.set(ist ? -.5 : 0, 0, p1 ? Math.sin(t * 9) * .12 : 0); k.keha.position.y = ist ? -.012 : on * Math.abs(s) * .012; k.keha.scale.setScalar(1); }
      k.jalad.forEach((j, i) => { j.rotation.x = on * Math.sin(k.samm + (i == 0 || i == 3 ? 0 : PI)) * (P1 ? .45 : .7) + (ist ? i < 2 ? .5 : -.75 : 0); }); k.pea.rotation.set((ist ? .5 : 0) + (p1 ? -.25 : 0) + (lam ? .12 : 0), on || p1 ? 0 : Math.sin(t * .7 + k.kiirus * 5) * .5, p1 ? Math.sin(t * 2.4) * .22 : 0);
      k.saba.forEach((q, i) => { q.rotation.x = P1 ? i ? .12 : -.95 : i ? .13 * Math.sin(t * 2 + i) + (ist ? .3 : .12) : ist ? -1.3 : -.45; q.rotation.z = Math.sin(t * (p1 ? 5 : 1.6) + i * .7) * (P1 ? .12 : .18); });
    }
    // petting: the player goes down on his knees, the cat comes under the hand
    function ahista(k) {
      const [x, z] = kohal(), a = Math.atan2(k.x - x, k.z - z), i = kassid.indexOf(k), s = S(), D = k.paks ? .98 : .56, face = f.a + a; k.st = 'pai'; k.tee = []; k.hull = 0;
      const sc = { x: P.p.x, y: P.p.y, z: P.p.z, face, kinni: 1, eye: .75, cam: [face - 1.15, .3, 2.5], out: null, pose: (m, t) => { m.body.position.y = -.4; m.legL.rotation.set(-1.75, 0, .12); m.legL.userData.k.rotation.x = 1.95; m.legR.rotation.set(-.25, 0, -.08); m.legR.userData.k.rotation.x = 1.75; const q = Math.sin(t * 5); m.torso.rotation.x = k.paks ? .5 : .85; m.head.rotation.x = -.05; m.armR.rotation.set((k.paks ? -1.25 : -1.15) + q * .16, 0, .22); m.armR.userData.k.rotation.x = -.18 - q * .12; m.armL.rotation.set(-.55, 0, .25); m.armL.userData.k.rotation.x = -.9; } };
      pai = { k, sc, t: 0, T: 3.6, tx: x + Math.sin(a) * D, tz: z + Math.cos(a) * D, ta: a + (wrap(k.a - a) < 0 ? -H : H), h: 0 }; P.sc = sc; G.setHand && P.v.set(0, 0, 0); s.pai[i]++; G.varu.helid?.mangi?.('kass', k.p.x, k.p.z, .6); G.say(k, jarjest(MJAU[i], 'k' + i), 2.6, k.h + .1); G.add(s.pai[i] > 3 ? 2 : 20, `ahistasid kassi: ${k.nimi}`); G.S.stress = Math.max(0, (G.S.stress || 0) - 8);
    }
    function paitamine(dt) { const { k } = pai; if (P.sc !== pai.sc) { k.st = 'istub'; k.t = 3; pai = null; return; } pai.t += dt; const q = Math.min(1, dt * 6); k.x += (pai.tx - k.x) * q; k.z += (pai.tz - k.z) * q; k.a += wrap(pai.ta - k.a) * q; if ((pai.h -= dt) < 0) { pai.h = .4; G.puff(linna(k.x, k.h, k.z), 1, pick([0xff8fa8, 0xffb3c4]), { sp: .25, up: .7, g: -.3, s: .035, life: 1.1 }); } if (pai.t > pai.T) { P.sc = null; k.st = k.paks ? 'lamab' : 'istub'; k.t = k.paks ? 14 : 1.5; pai = null; } }

    G.varu.elukaaslane = { mudelid: { kasi, mees, pudel, kassid: KASSID, kast: kastG }, kutsu, ahista, get e() { return e; }, get kassid() { return kassid; }, get kast() { return kast; }, get siin() { return siin; } };
    return {
      id: 'elukas', fresh: () => ({ olut: 0, pai: [0, 0] }), seesKa: true, start: valja, cont: valja, valja,
      tick(dt, t) {
        const r = W.tuba, on = !!r && r.r?.id == ID && !!r.K && !G.S.lugu && !G.kus?.maailm; if (siin && (!on || r !== f)) valja(); if (!on) return; if (!siin) { if (!varu()) return; sisse(r); }
        if (pai) paitamine(dt); eluE(dt, t); if (!siin) return; for (const k of kassid) eluK(k, dt, t);
      },
      opts(o) {
        if (!siin || P.car) return; if (istub() && kast?.t > 2.6 && e.st == 'istub') { if (!P.drink && !G.S.hand) o.push({ ...G.opS('el_olu', 'Võta kastist õlu', () => { G.drink('beer'); if (P.drink) { vota(); const s = S(); s.olut++; if (s.olut == 5) G.add(50, 'viies õlu, bemar ootab'); if (s.olut == 20) G.add(200, 'KAST ON SEES'); } }), oma: 1 }); o.push(G.opS('el_kokku', 'Löö Elukaaslasega kokku', () => { e.kokku = 1; G.fx('clank'); utle('TAO PIHKU', 1.6); }), G.opS('el_jutt', 'Räägi Elukaaslasega', () => { e.rt = 3; utle(jarjest(JUTT, 'j')); })); return; }
        if (P.sc) return; const k = kassid.filter(q => kaug(q) < (q.paks ? 1.6 : 1.15)).sort((a, b) => kaug(a) - kaug(b))[0]; if (k) o.push({ ...G.op('el_kass', 'Ahista kassi', () => ahista(k)), oma: 1 });
        if (e.st == 'seis' && kaug(e) < 1.9) { o.push(G.op('el_jutt', 'Räägi Elukaaslasega', () => { e.rt = 3.4; utle(jarjest(JUTT, 'j')); })); if (!(f.istmed || []).some(s => Math.abs(s.x + 3.95) < .1 && (s.elukas ? s.muu : s.kinni)?.())) o.push(G.op('el_diivan', 'Davaj istume diivanile, joome õlle', kutsu)); }
      }
    };
  });
}
