// "Opel ei lähe käima": a friend at the key, a push down Pastoraadi tn in rhythm while shouting him when (not) to turn it, a jerrycan of puskar for petrol, and a drunk Opel that has to be run after.
// State: S.lugu.o = { k: 0..2 at the key, m: metres pushed, viga: wrong turns, kaib: the engine caught, kp: 0 can on the road, 1 carried, 2 sniffed, 3 poured, lonks, vv: spills, s: where the car is, d: which way it runs, siht, n: grabs, valmis }.
Lugu(G => {
  const M = Samm.lovi_mang(G), { W, P, T, pick, clamp } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {});
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const op = (id, l, fn) => G.op('op:' + id, l, fn);
  // the one at the key is the doctor, and when the player is the doctor, the IT man
  const V = () => G.who == 'boge' ? 'habe' : 'boge', muud = () => ['vargas', 'euro', 'kerb', 'habe', 'boge'].filter(k => k != G.who && k != V()), muu = i => muud()[i];
  const R = {
    boge: { alg: 'mina keeran. mul on kirurgi käed', surm: 'pulssi ei ole. surmaaeg kümme tundi tagasi', lyke: 'lükake, mina teen talle kunstlikku hingamist', keeran: ['ma nüüd keeran', 'käsi läheb ise', 'ma opereerin. kohe'], vale: ['ma arvasin et juba sobib', 'patsient ütles krõks ja suri uuesti', 'kliiniliselt tegin kõik õigesti', 'ma keerasin valet pidi. juhtub ka haiglas'], oota: ['hea küll, ootan', 'ma ainult katsusin', 'patsient ootab, mina ka'], joob: 'patsiendile tehakse tilguti', minek: 'ta elab. ta lahkub osakonnast omal soovil' },
    habe: { alg: 'mina keeran. ma olen IT-mees', surm: 'kas te proovisite ta välja ja uuesti sisse lülitada', lyke: 'lükake. see on käsitsi taaskäivitus', keeran: ['ma nüüd keeran', 'teen restarti', 'vajutan enterit. ehk võtit'], vale: ['see on kasutaja viga. teie olete kasutajad', 'uuendus tuli vahele', 'minu masinas töötas', 'ticket kinni, ei suuda korrata'], oota: ['hea küll, laen veel', 'ma ainult hoidsin kursorit peal', 'panen ootele'], joob: 'uus draiver läheb peale', minek: 'töötab. ma ei tea miks, ära puutu' }
  }, K = () => R[V()];

  // ---------- the car: it stands and rolls where the story says, along Pastoraadi tn
  const TEE = [[3660, 46797], [3682, 46796], [3716, 46796], [3739, 46794], [3778, 46791]];
  const punkt = m => { let s = m + (o().s0 || 0); if (s < 0) return [TEE[0][0] + s, TEE[0][1]]; for (let i = 1; i < TEE.length; i++) { const [a, b] = TEE[i - 1], [c, d] = TEE[i], l = Math.hypot(c - a, d - b); if (s <= l || i == TEE.length - 1) return [a + (c - a) * s / l, b + (d - b) * s / l]; s -= l; } };
  const maa = (x, z) => W.support(x, z, W.ground(x, z) + 1.5);
  const praegu = () => G.S.lugu.i < 2 ? o().m || 0 : o().s ?? o().m ?? 0;
  const opel = () => G.autod.find(q => q.id == 'opel') || G.car;
  const paika = (dt, kylg = 0) => {
    if (!P.car) G.asemele('opel'); else if (G.car === opel()) G.autost(); const c = opel(); c.oma = true; const s = praegu(), [x, z0] = punkt(s), [x1, z1] = punkt(s + 2), z = z0 + kylg; if (!W.on(x, z)) return;
    for (const w of c.rattad) w.rotation.x += (s - (c.opS ?? s)) * 2.9; c.opS = s; c.p.set(x, maa(x, z), z); c.face = Math.atan2(x1 - x, z1 - z0); c.yy = c.p.y; c.s = c.st = c.nx = c.nz = c.hop = c.vy = 0; c.ootab = 0; c.g.visible = true; if (G.car === c) G.carAt(); else { c.g.position.copy(c.p); c.g.rotation.set(0, c.face, 0, 'YXZ'); c.g.updateMatrixWorld(true); }
  };
  const L = (x, z, y = 0) => G.loc(x, z, opel(), y), mk = (x, z, h, t) => { const q = L(x, z); return [q.x, q.y + h, q.z, t]; }, lahi = (x, z, r) => { const q = L(x, z); return Math.hypot(P.p.x - q.x, P.p.z - q.z) < r; }, jalgsi = () => !P.car && !P.f && !P.sc;
  const UKS = [1.35, .25], NINA = [0, 2.9], TAGA = [0, -3], PAAK = [-1.55, -1.5], KAN = [-1.9, -3.4];
  const kaugel = l => { const c = opel(); if (jalgsi() && Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z) > 45) l.push(op('juurde', 'Mine Opeli juurde', () => { const q = L(2.2, -3.5); P.p.set(q.x, maa(q.x, q.z), q.z); P.v.set(0, 0, 0); })); };

  // ---------- the company: the key and Greg sit in it, the others stand round, push or run along
  const istub = (id, koht) => { const g = G.ALL[id]; if (!g || g.own?.opel) return; g.peidus = 0; g.job = null; g.st = ''; const f = (dt, t) => { G.ride(g, ...koht, .8); const c = opel(); if (G.car !== c) { g.m.g.position.copy(c.g.localToWorld(G.V(...koht))); g.p.copy(g.m.g.position); g.m.g.rotation.set(0, c.face, 0); } g.m.head.rotation.y = Math.sin(t * .9 + koht[0]) * .5; g.m.armR.rotation.x = g.m.armL.rotation.x = -1.1; }; f.lm = f.opel = 1; g.own = f; };
  let lykkab = 0; // how hard they push just now, for the legs
  const seisab = (g, koht, lyke) => { if (g.own?.opel === koht) return; g.peidus = 0; g.job = null; g.st = ''; const f = (dt, t) => {
    const q = L(...koht), y = maa(q.x, q.z), m = g.m, face = lyke ? opel().face - (koht[0] > 1 ? PI / 2 : 0) : Math.atan2(opel().p.x - q.x, opel().p.z - q.z); g.f = P.f; g.p.set(q.x, y, q.z); g.face = face; g.v.set(0, 0, 0); m.g.visible = true; if (m.kered && m.keha.geometry !== m.kered[0]) m.keha.geometry = m.kered[0]; G.pose(m, t, 0); m.g.scale.setScalar(1); m.g.position.set(q.x, y, q.z); m.g.rotation.set(0, face, 0);
    if (lyke) lykkaja(m, t + koht[0] * 3); else m.head.rotation.x = .1 + Math.sin(t * .8 + koht[0]) * .08; }; f.lm = 1; f.opel = koht; g.own = f; };
  const lykkaja = (m, t) => { const a = Math.sin(t * 5) * lykkab; m.torso.rotation.x = .55; m.head.rotation.x = -.35; for (const q of [m.armL, m.armR]) { q.rotation.x = -1.9; q.userData.k.rotation.x = -.15; } m.legL.rotation.x = -.2 + a * .6; m.legR.rotation.x = .45 - a * .6; m.legL.userData.k.rotation.x = .5; m.legR.userData.k.rotation.x = .2; };
  const KOHAD = { seis: [[-2.3, -2.6], [2.5, -2.8], [-2.7, .9]], luke: [[-.66, -2.8], [.66, -2.8], [1.3, -1.45]] };
  const rahvas = mis => { istub(V(), G.ROOL); istub('geg', G.SEAT[0]); muud().forEach((id, i) => { const g = G.ALL[id]; if (mis) seisab(g, KOHAD[mis][i], mis == 'luke'); else if (g.own?.lm) M.vabaks(g); }); };

  // ---------- the wipers Greg finds, and the can
  let koj = null, kan = null;
  const kojad = t => { if (!o().kojad) return; if (!koj) koj = [[-.35, 1.04, 1.07, -.9, .7], [.35, 1.04, 1.07, -.9, .7], [0, 1.08, -2.24, .47, 1.15]].map(([x, y, z, rx, h], i) => { const g = new T.Group(), k = new T.Group(); g.position.set(x, y, z); g.rotation.x = rx; G.mesh(new T.BoxGeometry(i > 1 ? .07 : .045, h, .04), G.mat(0x0b0c0e), 0, h / 2, 0, k); G.mesh(new T.BoxGeometry(i > 1 ? .16 : .1, h * .6, .04), G.mat(0x0b0c0e), 0, h * .7, 0, k); if (i > 1) { G.mesh(new T.BoxGeometry(.2, .34, .08), G.mat(0xd8342a), .02, h + .06, 0, k); G.mesh(new T.BoxGeometry(.34, .14, .08), G.mat(0xd8342a), .1, h - .1, 0, k); G.mesh(new T.BoxGeometry(.21, .07, .09), G.mat(0xf1ead6), .02, h + .2, 0, k); } g.add(k); opel().g.add(g); return g; }); koj.forEach((g, i) => g.children[0].rotation.z = Math.sin(t * 3.2) * (i > 1 ? 1.15 : .9)); };
  const kanister = () => {
    const x = o(); if (x.kp > 2 || x.kp === undefined) { kan?.removeFromParent(); return; } if (!kan) { kan = new T.Group(); const red = G.mat(0xd8342a), B = (c, w, h, d, X, Y, Z) => G.mesh(new T.BoxGeometry(w, h, d), c, X, Y, Z, kan); B(red, .42, .48, .24, 0, .24, 0); B(red, .26, .06, .08, -.04, .53, 0); B(G.mat(0x26282b), .08, .1, .08, .15, .52, 0); B(G.mat(0xf1ead6), .24, .16, .25, 0, .24, 0); W.sulata(kan); }
    if (kan.parent !== G.scene) G.scene.add(kan); if (x.kp) { const f = P.face; kan.position.set(P.p.x + Math.sin(f) * .42, P.p.y + .72, P.p.z + Math.cos(f) * .42); kan.rotation.set(M.nyyd ? .9 : 0, f, 0); } else { const q = L(...KAN); kan.position.set(q.x, maa(q.x, q.z), q.z); kan.rotation.set(0, opel().face + .5, 0); }
  };
  let toss = 0;
  const suits = (dt, c = 0xb4b4b8) => { toss -= dt; if (toss < 0) { toss = .12; G.puff(L(.55, -2.4, .3), 1, c, { sp: .2, up: .4, g: -.2, s: .08, life: 1, grow: 2.5 }); M.toon(52 + Math.random() * 14, .14, .025, 'sawtooth'); } };
  const starter = () => { for (let i = 0; i < 5; i++) M.toon(85 - i * 4, .13, .09, 'sawtooth', i * .17, 60); M.toon(48, .5, .08, 'square', .9, 30); };
  const nahtud = new WeakSet(), SUL = 16;
  const sulge = dt => {
    const [ax, az] = punkt(-24), [bx, bz] = punkt(112), dx = bx - ax, dz = bz - az;
    for (const [c, linn] of [...(G.varu.liiklus?.autod || []).map(c => [c, 1]), ...(G.varu.maanteel?.moot || []).map(c => [c, 0])]) {
      const u = clamp(((c.p.x - ax) * dx + (c.p.z - az) * dz) / (dx * dx + dz * dz), 0, 1), qx = ax + dx * u - c.p.x, qz = az + dz * u - c.p.z, d = Math.hypot(qx, qz), uus = !nahtud.has(c); nahtud.add(c);
      if (d > SUL + 60) continue; if (linn) c.oota = 0; else c.ootab = 0;
      if (uus && d < SUL) { if (linn) c.lopp = 2; else c.p.x += 1000; continue; }
      if (Math.sin(c.face) * qx + Math.cos(c.face) * qz <= 0) continue;
      if (d < SUL + .5) c.v = -dt * (linn ? c.a : 1.4); else c.v = Math.min(c.v, Math.sqrt(10 * (d - SUL)));
    }
  };
  if (!document.getElementById('opS')) M.el('style', 'opS', document.head).textContent = 'body.opl.lm #says{position:fixed;left:0;right:0;top:calc(132px + env(safe-area-inset-top,0px) + min(94vw,400px) * .4723);display:flex;flex-direction:column;align-items:center;gap:4px;z-index:4}body.opl.lm #says div{position:static!important;transform:none!important}@media(orientation:portrait){body.opl.lm #toasts{top:calc(236px + env(safe-area-inset-top,0px) + min(94vw,400px) * .4723)!important}}@media(orientation:landscape) and (max-height:500px){body.opl.lm #says{top:calc(12px + env(safe-area-inset-top,0px) + min(44vw,318px) * .4723)}}';
  const tikk = (dt, t) => { M.tick(dt, t); if (G.S.lugu) { kojad(t); kanister(); sulge(dt); } document.body.classList.toggle('opl', !!M.nyyd); };

  // ---------- the push: a beat to push on, the speed it gives, and the hand on the key that will not wait
  const lykkamang = () => {
    const x = o(), PER = 1.4; let t = 0, v = 0, h = 0, mooda = 0, c = null, vajutas = -1, ai = '', aiT = 0, raakis = 0;
    const kerge = () => (x.viga || 0) >= 3 || mooda >= 6, roh = () => kerge() ? .45 : .62, siht = () => kerge() ? 25 : 45, u = () => t % PER / PER, lai = () => (kerge() ? .23 : .15) - M.purju() * .04, aken = () => Math.abs(u() - .72) < lai();
    const teade = (s, k = 0) => { ai = s; aiT = 1.6; raakis = k; };
    const toimib = () => { x.kaib = 1; M.lopp(); M.lase(); starter(); G.add(60, 'MOOTOR VÕTTIS'); G.fx('big'); M.jutt([['geg', 'töötab. mina tegin kojamehed'], [muu(0), 'ÄRA PUUDUTA MIDAGI'], 1, () => { G.fx('hit'); G.toast('pröks. pröks. vaikus', 'bad'); }, [V(), 'bensiini pole. nagu üldse'], [muu(1), 'ma tankisin kahe euro eest. aprillis'], ['geg', 'mul on pagasnikus kanister. viskasin maha']]); };
    const vale = (ise) => { x.viga = (x.viga || 0) + 1; h = 0; v *= .25; starter(); G.fx('hit'); teade(ise ? 'ta keeras ise' : 'liiga vähe hoogu', 1); M.say(V(), uus('vale', K().vale), 2.4); if (x.viga == 3) M.siis(2.6, () => M.say(muu(0), 'olgu, lükkame vähem ja karjume kõvemini', 2.6)); };
    const keera = () => { if (v >= roh() && (x.m || 0) >= siht() || (x.viga || 0) >= 6) return toimib(); vale(0); };
    M.alusta({ nimi: 'lykka', joon: 1, get hea() { return aken() && vajutas != Math.floor(t / PER); }, get v() { return v; }, get h() { return h; }, get valmis() { return v >= roh() + .03 && (x.m || 0) >= siht() || (x.viga || 0) >= 6; },
      tick(dt) {
        t += dt; aiT -= dt; v = Math.max(0, v - dt * .09); lykkab = Math.min(1, v * 2); x.m = (x.m || 0) + v * 2.6 * dt;
        if (x.m > 82) { x.m = 0; opel().opS = 0; G.toast('tänav sai otsa. Greg vedas tagasi, käsipiduriga', 'bad'); }
        if (x.m > 4) { const enne = h; h += dt / (kerge() ? 11 : 8); if (enne < .6 && h >= .6) { M.say(V(), uus('keeran', K().keeran), 2); G.fx('pick'); } if (h >= 1) vale(1); }
        const kord = (k, m, fn) => { if (x.m > m && !x[k]) { x[k] = 1; fn(); } };
        kord('kojad', 9, () => { G.fx('swing'); M.say('geg', 'panin kojamehed tööle. taga on minu sokk, peseb ka', 2.8); });
        kord('tuut', 22, () => { G.fx('horn'); M.say('geg', 'signaal ka töötab. aku on seega elus, võibolla', 2.8); });
        kord('nali', 34, () => M.say(muu(1), 'mul tuli midagi seljast lahti', 2.4));
        c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return;
        const kast = (X, Y, w, h, col) => { c.fillStyle = col; c.fillRect(X, Y, w, h); }, kiri = (s, X, Y, n, col = '#fff6df', al = 'center', w = 340) => { c.font = `700 ${n}px "PT Sans",Arial,sans-serif`; c.fillStyle = col; c.textAlign = al; c.fillText(s, X, Y, w); };
        c.clearRect(0, 0, 360, 170); kast(0, 0, 360, 170, '#241811ee');
        const q = u(), sona = q < .3 ? 'ÜKS' : q < .57 ? 'KAKS' : 'LÜKKA'; kiri(sona, 180, 26, sona == 'LÜKKA' ? 26 : 20, sona == 'LÜKKA' ? '#ffd23f' : '#fff6df');
        kast(20, 34, 320, 24, '#5b4a3a'); kast(20 + 320 * (.72 - lai()), 34, 320 * Math.min(2 * lai(), .99 - .72 + lai()), 24, '#5aa84a'); kast(20 + 320 * q - 3, 30, 6, 32, '#ffd23f');
        kiri('HOOG', 20, 80, 13, '#cbbfae', 'left'); kast(70, 69, 270, 13, '#5b4a3a'); kast(70, 69, 270 * clamp(v, 0, 1), 13, v >= roh() ? '#b8ff9a' : '#c9862a'); kast(70 + 270 * roh(), 65, 3, 21, '#fff6df');
        kiri('VÕTI', 20, 104, 13, '#cbbfae', 'left'); kast(70, 93, 270, 13, '#5b4a3a'); kast(70, 93, 270 * clamp(h, 0, 1), 13, h > .6 ? '#e0503c' : '#8a7a68');
        const s = aiT > 0 ? ai : h > .6 ? 'TA KOHE KEERAB' : (x.m || 0) < siht() ? `lükka veel ${Math.ceil(siht() - (x.m || 0))} m` : v < roh() ? 'hoog roheliseks' : 'NÜÜD KARJU KEERA'; kiri(s, 180, 132, 19, aiT > 0 ? raakis ? '#ff9a8a' : '#b8ff9a' : '#ffd23f');
        kiri('LÜKKA rohelises. OOTA peatab käe. KEERA kui hoog on üleval', 180, 160, 12, '#cbbfae');
      },
      nupud: () => [['LÜKKA', () => { const n = Math.floor(t / PER); if (vajutas == n) return; vajutas = n; if (aken()) { v = Math.min(1, v + .23); G.fx('swing'); teade('koos'); if (Math.random() < .18) M.say(muu(Math.random() * 3 | 0), uus('koos', ['läheb, läheb', 'ta liigub. ta ise ka ei usu', 'mu kintsud laulavad', 'ma olen elus esimest korda trennis']), 1.8); } else { mooda++; v = Math.max(0, v - .07); M.toon(130, .14, .1, 'square'); teade('lükkasid üksi', 1); if (Math.random() < .3) M.say(muu(Math.random() * 3 | 0), uus('yksi', ['KOOS, mitte nagu tahad', 'sa lükkad kalendri järgi v', 'keegi astus mu king ära', 'see oli minu neer']), 2); } }],
        ['OOTA!', () => { M.say('P', 'OOTA', 1); if (h > .45) { h = 0; M.say(V(), uus('oota', K().oota), 2); } else teade('ta ei teinud veel midagi'); }],
        ['KEERA!', () => { M.say('P', 'KEERA', 1); keera(); }],
        ['Puhka', () => { M.lopp(); M.lase(); }]] });
    const q = L(0, -2.85); M.hold({ x: q.x, y: maa(q.x, q.z), z: q.z, face: opel().face, pose: (m, t) => lykkaja(m, t), vaade: (cam, dt) => { const kitsas = cam.aspect < 1, a = L(2.7, kitsas ? -8.4 : -7.2, 4.7), b = L(0, -.6, .8); cam.position.copy(a); cam.lookAt(b); cam.rotateX(kitsas ? .13 : .2); const f = kitsas ? 66 : 52; if (Math.abs(cam.fov - f) > .1) { cam.fov = f; cam.updateProjectionMatrix(); } G.cv.cur = 3; } });
  };
  // the player goes along with the car, and is let go beside the road
  const kaasas = () => { if (!M.hoiab) return; const q = L(0, -2.85), y = maa(q.x, q.z), sc = P.sc; sc.x = q.x; sc.y = y; sc.z = q.z; sc.face = opel().face; sc.out = [q.x, y, q.z, sc.face]; P.p.set(q.x, y, q.z); P.face = sc.face; };

  // ---------- the steps
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });
  const voti = samm({
    id: 'voti',
    todo: () => !o().k ? 'mine juhiukse juurde ja ütle, et keerataks' : 'mine nina juurde ja löö kapotile',
    mark: () => M.raagib ? mk(0, .5, 2.6, 'OPEL') : !o().k ? mk(...UKS, 2, 'JUHIUKS') : mk(...NINA, 1.6, 'KAPOTT'),
    start() { const c = opel(), s0 = clamp(c.p.x - TEE[0][0], -6, 25); Object.assign(o(), { k: 0, m: 0, viga: 0, s0: Math.hypot(c.p.x - TEE[0][0] - s0, c.p.z - TEE[0][1]) < 7 ? s0 : 0 }); this.cont(); G.fx('crank'); G.puff(G.V(c.p.x, c.p.y + 1, c.p.z), 14, 0x55585e, { sp: 1.2, up: 1.6, g: -.4, s: .14, life: 1.6 }); M.jutt([[V(), K().alg], [muu(0), 'sa said roolis juba eile magada'], ['geg', 'mina istun ees. vajutan asju']]); },
    cont() { G.varu.rahu = G.varu.vait = true; },
    tick(dt) { paika(dt); rahvas('seis'); },
    opts(l) {
      kaugel(l); if (!jalgsi() || M.raagib) return;
      if (!o().k && lahi(...UKS, 2.2)) l.push(op('keera', 'Ütle: keera', () => { o().k = 1; starter(); M.jutt([2, [V(), K().surm], [muu(1), 'see tegi häält nagu vanaisa hommikul'], ['geg', 'raadio töötab. raadio on terve'], [muu(2), 'löö talle. isa lõi alati']]); }));
      if (o().k == 1 && lahi(...NINA, 2.2)) l.push(op('kapott', 'Löö kapotile', () => { o().k = 2; G.fx('smash'); G.add(10, 'kapotis on nüüd su käsi'); M.say('P', 'AI. mootor ei reageerinud, käsi küll', 2); M.jutt([2.2, [V(), K().lyke], [muu(0), 'kui kaugele'], [V(), 'kuni ta häbeneb ja läheb käima']]); }));
    },
    ok: () => o().k == 2 && !M.raagib, skip() { o().k = 2; M.lopp(); }
  });
  const luke = samm({
    id: 'luke',
    todo: () => M.nyyd ? 'lükka rütmis, karju õigel ajal' : 'mine Opeli taha ja lükka mööda Pastoraadi tänavat',
    mark: () => M.nyyd || M.raagib ? mk(0, .5, 2.6, 'OPEL') : mk(...TAGA, 1.6, 'LÜKKA SIIT'),
    start() { this.cont(); },
    cont() { G.varu.rahu = G.varu.vait = true; },
    tick(dt) { if (M.nyyd && !M.hoiab) M.lopp(); paika(dt); kaasas(); rahvas('luke'); if (!M.nyyd) lykkab = 0; if (o().kaib) suits(dt, 0x55585e); },
    opts(l) { if (M.raagib || o().kaib) return; kaugel(l); if (jalgsi() && lahi(...TAGA, 2.6)) l.push(op('lykka', 'Hakka lükkama', lykkamang)); },
    ok: () => !!o().kaib && !M.raagib && !M.nyyd, skip() { o().kaib = 1; o().m = 45; M.lopp(); M.lase(); }
  });
  const vala = () => {
    const x = o();
    M.noel({ nimi: 'VALA PAAKI, MITTE KÕRVALE', nupp: 'VALA', mitu: 3, vaja: 0, laius: .3 + .1 * (x.vv || 0), kiirus: .9, valja: 'Pane kinni', teeb(ok) { G.fx('gulp'); if (!ok) M.say(muu(Math.random() * 3 | 0), uus('maha', ['maha läks. asfalt on nüüd purjus', 'sa valad kingale', 'see oli kellegi terve õhtu', 'ma limpsin selle hiljem ära']), 2); },
      lopp(h, n, ara) { if (ara) return; if (h < 2 && (x.vv || 0) < 2) { x.vv = (x.vv || 0) + 1; M.say(V(), 'paaki jõudis lusikatäis. uuesti', 2.2); return; } x.kp = 3; G.add(50, h < 2 ? 'ülejäänu imbus sisse läbi värvi' : 'paak on täis ja purjus'); M.jutt([[V(), K().joob], [muu(0), 'Opel on nüüd meist kõige kainem. ei, ei ole']]); } });
  };
  const paak = samm({
    id: 'kanister',
    todo: () => { const k = o().kp; return !k ? 'võta kanister auto tagant maast' : k == 1 ? 'nuusuta, mis seal sees on' : 'vala paaki, tagumise ratta juures'; },
    mark: () => M.nyyd || M.raagib ? mk(0, .5, 2.6, 'OPEL') : !o().kp ? mk(...KAN, 1.4, 'KANISTER') : mk(...PAAK, 1.4, 'PAAK'),
    start() { Object.assign(o(), { kp: 0, vv: 0, lonks: 0, s: o().m }); this.cont(); },
    cont() { G.varu.rahu = G.varu.vait = true; o().s ??= o().m; },
    tick(dt) { paika(dt); rahvas('seis'); if (M.nyyd && !lahi(...PAAK, 3)) M.lopp(); },
    opts(l) {
      kaugel(l); if (!jalgsi() || M.raagib) return; const x = o();
      if (!x.kp && lahi(...KAN, 2.2)) l.push(op('kan', 'Võta kanister', () => { x.kp = 1; G.fx('pick'); M.say('P', 'raske. lubav märk', 2); }));
      if (x.kp == 1) l.push(op('nuusuta', 'Nuusuta kanistrit', () => { x.kp = 2; G.fx('gulp'); M.say('P', 'see pole bensiin', 2); M.jutt([2, [muu(1), 'vesi v'], ['P', 'PUSKAR. kakskümmend liitrit'], ['geg', 'see on tagavara. ma ütlesin et kanister on tähtis'], [V(), 'sobib. mootor ei tea, mida ta joob'], [muu(2), 'mina ka mitte, ja vaata kui hästi töötan']]); }));
      if (x.kp == 2 && !x.lonks) l.push(op('lonks', 'Võta enne ise lonks', () => { x.lonks = 1; G.S.drunk = Math.min(100, G.S.drunk + 9); G.fx('gulp'); G.add(15, 'kvaliteedikontroll tehtud'); M.say('P', uus('lonks', ['uhhh. silmad läksid eri suundadesse', 'see võtab värvi maha. seestpoolt', 'ma näen kirikul kahte torni. on kaks v']), 2.6); }));
      if (x.kp == 2 && lahi(...PAAK, 2)) l.push(op('vala', 'Vala paaki', vala));
    },
    ok: () => o().kp == 3 && !M.raagib && !M.nyyd, skip() { o().kp = 3; M.lopp(); }
  });
  const soidab = () => Math.abs((o().siht ?? 0) - (o().s ?? 0)) > .05;
  const jaht = samm({
    id: 'jaht',
    todo: () => soidab() ? 'Opel läks ilma sinuta. JOOKSE' : 'jõua juhiukseni ja haara kinni',
    mark: () => mk(...UKS, 2, 'OPEL'),
    start() { const x = o(); x.n = 0; x.s = x.m; x.d = x.m <= 45 ? 1 : -1; x.samm = x.d > 0 ? 22 : Math.min(22, Math.max(8, x.m / 3)); x.siht = x.s + x.d * x.samm; this.cont(); starter(); G.fx('horn'); G.toast('MOOTOR VÕTTIS. Opel pani minema', 'huge'); M.jutt([[V(), K().minek], ['geg', 'kes pidurit hoiab'], [muu(0), 'PEATU, SA VANA SITT'], x.d < 0 ? [muu(1), 'ta läheb tagurpidi. ta tahab koju'] : [muu(1), 'ta läheb Tallinnasse. ilma meieta']]); },
    cont() { G.varu.rahu = G.varu.vait = true; const x = o(); x.siht ??= x.s; },
    tick(dt) { const x = o(); x.s += clamp(x.siht - x.s, -dt * 4.2, dt * 4.2); paika(dt, soidab() ? Math.sin(x.s * .45) * 1.1 : 0); rahvas(null); suits(dt); },
    opts(l) {
      kaugel(l); if (!jalgsi()) return; const x = o();
      if (soidab() || x.n >= 3 || !lahi(...UKS, 3)) return;
      l.push(op('haara', ['Haara uksest', 'Haara uuesti', 'Viska end uksele'][x.n], () => {
        x.n++; G.add(20, ['link jäi pihku', 'said peegli kätte', 'SAID KÄTTE'][x.n - 1]); G.fx(x.n < 3 ? 'hit' : 'smash');
        if (x.n < 3) { x.siht = x.s + x.d * x.samm; G.puff(L(.55, -2.4, .5), 20, 0x55585e, { sp: 2, up: 2, s: .14 }); M.jutt(x.n == 1 ? [['P', 'mul on ainult uksekäepide'], [V(), 'ära pane taskusse, see on originaal']] : [['P', 'peegel. mul on nüüd peegel'], ['geg', 'ma lehvitan teile'], [muu(2), 'ma ei jookse. mul on põhimõte ja kõht']]); }
        else M.jutt([['P', 'SEIS, purjus lehm'], [V(), 'ta peatus ise. ma ei puutunud midagi']]);
      }));
    },
    ok: () => o().n >= 3 && !M.raagib, skip() { o().n = 3; o().siht = o().s; }
  });
  const sisse = samm({
    id: 'sisse',
    todo: () => o().valmis ? 'kõik on sees ja mootor töötab' : 'istu rooli enne, kui ta jälle läheb',
    mark: () => o().valmis ? mk(0, .5, 2.6, 'OPEL') : mk(...UKS, 2, 'ROOL'),
    start() { this.cont(); },
    cont() { G.varu.rahu = G.varu.vait = true; },
    tick(dt) { if (o().valmis) return; paika(dt); rahvas(null); suits(dt); },
    opts(l) {
      if (o().valmis) return; kaugel(l); if (!jalgsi() || M.raagib || !lahi(...UKS, 3)) return;
      l.push(op('rool', 'Istu rooli, kõik peale', () => { for (const g of Object.values(G.ALL)) M.vabaks(g); opel().oma = false; G.autosse(true, opel()); o().valmis = 1; G.fx('horn'); G.add(80, 'Opel käib ja kõik on sees'); M.jutt([[muu(0), 'ära mootorit välja lülita. mitte kunagi'], [V(), 'me elame nüüd siin autos'], ['geg', 'kojamehi ei saa enam kinni'], [muu(1), 'kus me üldse minema pidime'], ['P', 'ei kuhugi. tahtsime lihtsalt et käivituks']]); }));
    },
    ok: () => !!o().valmis && !M.raagib, skip() { opel().oma = false; o().valmis = 1; }
  });

  return {
    id: 'rapla_opel', nimi: 'Opel ei lähe käima',
    sammud: [voti, luke, paak, jaht, sisse],
    lopp() { M.kinni(); document.body.classList.remove('opl'); lykkab = 0; for (const g of koj || []) g.removeFromParent(); koj = null; kan?.removeFromParent(); kan = null; const c = G.autod.find(q => q.id == 'opel'); if (c) { c.oma = false; c.opS = undefined; } G.varu.rahu = G.varu.vait = false; }
  };
});
