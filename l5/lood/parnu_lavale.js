// "Lavale!": the barrier, an endless cable plugged into the sausage van, a dance-off, crowd surfing over right and wrong hands, a set on DJ Liivakott's deck with your face on the big screen, the stage dive nobody catches, Kerb taken by the wind.
// State: S.lugu.o = { a: at the barrier, k: cable phase, m: metres of cable, s: snags done, t: pulls, d: dance won, v: {fails}, x, z: on the hands, visked, h: dive, alla, pits }. Positions of figures, flights and games are not saved.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {}), F = () => G.varu.festival;
  const op = (id, l, fn) => G.op('lav:' + id, l, fn), sop = (id, l, fn) => ({ ...op(id, l, fn), sc: 1 });
  const vead = k => (o().v ||= {})[k] || 0, viga = k => { o().v ||= {}; o().v[k] = vead(k) + 1; };
  // festival metres to the world
  const A = () => F().a, lin = (x, z) => F().linna(x, z), maa = (x, z) => W.ground(...lin(x, z)), wp = (x, z, h = 0) => { const [X, Z] = lin(x, z); return V(X, W.ground(X, Z) + h, Z); }, LY = () => maa(-30, 0) + 1.3;
  const koh = () => F().kohalik(P.p.x, P.p.z), kaugus = (x, z) => { const [X, Z] = lin(x, z); return Math.hypot(P.p.x - X, P.p.z - Z); }, lahi = (x, z, r) => !P.sc && !P.car && kaugus(x, z) < r, mk = (x, z, h, t) => { const [X, Z] = lin(x, z); return [X, (W.on(X, Z) ? W.ground(X, Z) : P.p.y) + h, Z, t]; };
  const paigale = (x, z, y) => { const [X, Z] = lin(x, z); P.p.set(X, y ?? W.ground(X, Z) + .05, Z); P.v.set(0, 0, 0); };
  const NIMI = { habe: 'TORJA', boge: 'BOGE', vargas: 'ALX', euro: 'KAK', kerb: 'KERB' }, kerbIse = () => G.who == 'kerb', kerb = () => G.ALL.kerb;

  // ---------- people of the story
  let inim = {};
  const mees = (k, nimi, look, x, z, y) => { if (inim[k]) return inim[k]; const [X, Z] = lin(x, z); if (!W.on(X, Z)) return null; const q = M.inimene({ x: X, z: Z, y: y ?? W.ground(X, Z), nimi, look, a: A() + PI / 2 }); return inim[k] = q; };
  const ara = k => { if (inim[k]) { M.rahvasAra(inim[k]); delete inim[k]; } };
  const jyrgen = (x = -22.5, z = 2.4, y) => mees('jyrgen', 'turvamees Jürgen', { top: 0x1c1c20, pants: 0x1c1c20, belly: 1.5, muscle: 1, hairStyle: 'bald', stache: 1, height: 1.1 }, x, z, y);
  const rainer = () => mees('rainer', 'tantsukuningas Rainer', { top: 0xd85a8a, pants: 0xf2efe6, age: 49, belly: 1.1, hairStyle: 'mullet', stache: 1 }, 2.2, -3);
  const dj = (x, z) => mees('dj', 'DJ Liivakott', { top: 0x2a7f8a, age: 41, belly: .9, hair: 0x2a2a2e }, x, z, LY());
  const liiguta = (q, x, z, dt, v = 1.4) => { if (!q) return true; const [X, Z] = lin(x, z), dx = X - q.p.x, dz = Z - q.p.z, d = Math.hypot(dx, dz); if (d < .1) return true; const s = Math.min(d, v * dt); q.p.x += dx / d * s; q.p.z += dz / d * s; q.g.rotation.y = Math.atan2(dx, dz); q.ise = 1; return false; };

  // a line said to the player is left out when the friend who says it is the player
  const teistele = l => l.filter(q => !(q[2] === 1 && q[0] == G.who)).map(q => q[2] === 1 ? [q[0], q[1]] : q);

  // ---------- friends: stand where the step wants them
  const hoog = (m, t, g) => { m.body.position.y += Math.abs(Math.sin(t * 6.3 + (g.ph || 0))) * .07; m.torso.rotation.z = Math.sin(t * 3.1 + (g.ph || 0)) * .12; };
  const sobrad = (key, spots, face, pose = hoog, valja) => { let i = 0; for (const g of G.crew) { if (g === valja) continue; const s = spots[i++ % spots.length]; if (g.own && g.own.koht != key) { if (g.own.lm) M.vabaks(g); else continue; } if (g.own) continue; const [X, Z] = lin(...s); if (!W.on(X, Z)) continue; M.laval(g, { x: X, z: Z, y: W.ground(X, Z), face: A() + face, pose }); g.own.koht = key; } };
  const vabasta = () => { for (const g of G.crew) if (g.own?.lm) M.vabaks(g); };

  // ---------- flights (thrown back, off the stage, on the wind): not saved, the state is set when they start
  let lend = null;
  const lenda = (a, b, dur, kyngas, fn) => { lend = { a, b, dur, kyngas, fn, t: 0 }; };
  const lennuTikk = dt => { if (!lend) return; lend.t += dt / lend.dur; const u = Math.min(1, lend.t), q = lend; P.p.lerpVectors(q.a, q.b, u); P.p.y += Math.sin(u * PI) * q.kyngas; P.v.set(0, 0, 0); if (u >= 1) { lend = null; q.fn?.(); } };
  // holds the player in one pose of the story; made again when the key changes or after a load
  const poos = (k, pose, vaade, out) => { if (M.hoiab && P.sc.k == k) return P.sc; const [X, Z] = lin(...out); return M.hold({ k, pose, vaade, x: P.p.x, y: P.p.y, z: P.p.z, face: P.face }, { out: [X, W.ground(X, Z) + .05, Z, A() + PI / 2] }); };
  // the core puts the player where the pose says, so the pose follows him
  const sync = () => { if (M.hoiab) Object.assign(P.sc, { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face }); };
  const lahti = () => { if (P.sc && M.hoiab) M.lase(); };
  // camera in festival metres: a from, b at, the heights over the sand
  const kaamera = (fa, fb, fov = [74, 56]) => (cam, dt) => { const a = fa(), b = fb(); cam.position.copy(wp(a[0], a[1], a[2])); cam.lookAt(wp(b[0], b[1], b[2])); if (M.nyyd) cam.rotateX(cam.aspect < 1 ? .2 : .13); const q = cam.aspect < 1 ? fov[0] : fov[1]; if (Math.abs(cam.fov - q) > .05) { cam.fov = q; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
  // the same from the side, between two places in the world
  const kaameraW = (p, q) => (cam, dt) => { const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1, m = V((p.x + q.x) / 2, W.ground((p.x + q.x) / 2, (p.z + q.z) / 2) + .9, (p.z + q.z) / 2), k = cam.aspect < 1 ? 7.6 : 5; cam.position.set(m.x - dz / d * k, m.y + 2.3, m.z + dx / d * k); cam.lookAt(m); cam.rotateX(cam.aspect < 1 ? .2 : .13); const f = cam.aspect < 1 ? 70 : 52; if (Math.abs(cam.fov - f) > .05) { cam.fov = f; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
  const lendab = (m, t) => { m.body.rotation.x = 1.25 + Math.sin(t * 5) * .2; m.body.position.y += .5; m.armL.rotation.set(-2.8 + Math.sin(t * 14) * .5, 0, .6); m.armR.rotation.set(-2.8 - Math.sin(t * 14) * .5, 0, -.6); m.legL.rotation.x = Math.sin(t * 11) * .7; m.legR.rotation.x = -Math.sin(t * 11) * .7; };

  // ---------- the big screen: the face of the player
  let ekraanil = 0, energia = 0, pilt = null;
  const nagu = () => pilt ||= document.querySelector(`#who [data-w="${G.who}"] img`);
  const ekraan = (g, w, h) => { const t = G.t || performance.now() / 1000, gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, `hsl(${(t * 14) % 360},60%,24%)`); gr.addColorStop(1, `hsl(${(t * 14 + 130) % 360},70%,18%)`); g.fillStyle = gr; g.fillRect(0, 0, w, h); const i = nagu(); g.save(); g.translate(w / 2, 150); g.rotate(Math.sin(t * 2) * .07); if (i?.naturalWidth) g.drawImage(i, -130, -150, 260, 260); g.restore(); g.textAlign = 'center'; g.font = '46px "Lilita One","Arial Black",sans-serif'; g.fillStyle = '#ffe27a'; g.strokeStyle = '#241a12'; g.lineWidth = 8; const s = ekraanil == 2 ? NIMI[G.who] + ' MAAS' : 'DJ ' + NIMI[G.who]; g.strokeText(s, w / 2, 250, w - 20); g.fillText(s, w / 2, 250, w - 20); g.fillStyle = '#5aa84a'; g.fillRect(20, 268, (w - 40) * clamp(energia, 0, 1), 12); };
  const naita = n => { ekraanil = n; const f = F(); if (n && f.joonis !== ekraan) f.ekraan(ekraan); if (!n && f.joonis === ekraan) f.ekraan(null); };

  // the task card stays off "Kurat!" sideways, and away altogether while somebody talks
  if (!document.getElementById('lavS')) M.el('style', 'lavS', document.head).textContent = 'body.lavj #todoBox{display:none!important}@media(orientation:landscape) and (max-height:500px){body.lav #todoMain :is(.hd,li:last-child){display:none}}';
  const kaart = on => { document.body.classList.toggle('lav', on); document.body.classList.toggle('lavj', on && !!M.raagib); };
  const tikk = (dt, t) => { M.tick(dt, t); kaart(!!G.S.lugu); if (!G.lugu1 || !G.S.lugu) return; lennuTikk(dt); };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); if (G.S.lugu) { q.tick?.(dt, t); sync(); } }, opts(l) { if (M.opts(l)) { for (const b of l) if (/Lahku|Anna alla/.test(b.label)) b.lopp = 1; return; } if (!lend) q.opts?.(l); } });
  const alus = () => { G.varu.rahu = true; lend = null; };

  // ---------- 1. the barrier
  // while he talks the picture turns to the guard and the crowd opens
  const juttPilt = on => { if (!on) { if (M.hoiab && P.sc.k == 'jutt') lahti(); return; } poos('jutt', () => { }, kaamera(() => [-19.3, .2, 2.7], () => [-22.1, 2.8, 1.3]), koh()); paigale(-21.4, 3.8); const [a, b] = lin(-22.5, 2.4); P.face = Math.atan2(a - P.p.x, b - P.p.z); for (const [u, v] of [[-20.4, 1.6], [-18.4, .2]]) F().lykka(...lin(u, v), 2.6); };
  // the crowd makes room, so the guard is seen over the player's shoulder
  const ruumi = () => { if (kaugus(-22.5, 2.4) < 6) for (const u of [-20.4, -17.6]) F().lykka(...lin(u, 1.6), 2.6); };
  const aed = samm({
    id: 'aed',
    todo: () => !o().a ? 'mine lava ette ja vaata kuidas üle saab' : 'räägi turvamehega',
    mark: () => o().a == 2 ? null : o().a ? mk(-22.5, 2.4, 2.4, 'JÜRGEN') : mk(-22.6, 0, 2.2, 'TÕKE'),
    start() { Object.assign(o(), { a: 0, k: 0, m: 0, s: 0, t: 0, d: 0, v: {}, x: -1.5, z: 0, visked: 0, h: 0, alla: 0, pits: 0 }); this.cont(); M.jutt(teistele([['habe', 'see lugu käib juba kolmandat korda'], ['boge', 'arstina: keegi peab ta puldist eemaldama'], ['vargas', 'jorr mine lavale, sul on nägu millele ei julge ei öelda', 1], ['euro', 'ainult ära osta midagi. rup', 1], ['P', 'okei. ma lähen lavale']])); },
    cont() { alus(); },
    tick() {
      jyrgen(); sobrad('ees', [[-19.5, -4.5], [-20.2, 4.8], [-18.5, -6], [-19, 6]], -PI / 2);
      if (lend) poos('visk', lendab, null, [-17, 0]); else if (M.hoiab && P.sc.k == 'visk') lahti();
      ruumi(); if (!lend) juttPilt(o().a == 1.5);
    },
    opts(l) {
      const x = o();
      if (!x.a && lahi(-22.6, 0, 4.5)) l.push(op('roni', 'Roni üle tõkke', () => { x.a = 1; G.fx('swing'); say(jyrgen(), 'JA KUHU SINA', 2); M.siis(.5, () => { G.fx('boing'); poos('visk', lendab, null, [-17, 0]); lenda(P.p.clone(), wp(-17, 0), 1.3, 3, () => { lahti(); paigale(-17, 0); G.fx('hit'); G.puff(P.p.clone(), 14, 0xd8c89a, { sp: 2.5, up: 1.5, s: .12 }); G.varu.elu?.viga?.(4, 'turvamees viskas'); say('P', 'ta viskas mind nagu eilset saia', 2.6); }); }); }));
      if (x.a == 1 && lahi(-22.5, 2.4, 3.5)) l.push(op('jutt', 'Räägi turvamehega', () => { x.a = 1.5; M.jutt([['P', 'ma olen artist'], [jyrgen(), 'ei ole. artistil on kurb nägu ja oma vesi'], ['P', 'ma olen artisti ema'], [jyrgen(), 'ema käis juba. nuttis ja läks koju'], [jyrgen(), 'üle tõkke saab ainult tehnik kaabliga. reegel'], ['P', 'mis kaabliga'], [jyrgen(), 'ükskõik. peaasi et pikk ja must']], () => { x.a = 2; }); }));
    },
    ok: () => o().a == 2 && !M.raagib && !lend, skip() { o().a = 2; lend = null; lahti(); }
  });
  // a talk that was cut off by closing the page is told again
  const aedCont = aed.cont; aed.cont = () => { aedCont(); if (o().a == 1.5) o().a = 1; };

  // ---------- 2. the endless cable
  const RULL = [-9, -17], PIST = [18.2, -25.9];
  let kaabel = null, jalg = [], rull = null;
  const N = 420, dm = () => kaabel.userData.o ||= new T.Object3D();
  const kaabliPilt = () => {
    const x = o();
    if (!rull && W.on(...lin(...RULL))) { rull = new T.Group(); const c = G.mat(0x9a6a3a); for (const s of [-.22, .22]) G.mesh(G.cyl(.42, .42, .06, 14), c, s, .42, 0, rull).rotation.z = PI / 2; G.mesh(G.cyl(.3, .3, .4, 14), G.mat(0x141416), 0, .42, 0, rull).rotation.z = PI / 2; rull.position.copy(wp(...RULL)); rull.rotation.y = A(); G.scene.add(rull); }
    if (!x.k) return;
    if (!kaabel) { kaabel = new T.InstancedMesh(new T.BoxGeometry(.09, .09, 1), G.mat(0x0c0c0e), N); kaabel.frustumCulled = false; kaabel.castShadow = false; kaabel.count = 0; G.scene.add(kaabel); jalg = [wp(...RULL, .06)]; }
    const u = x.k >= 3 ? wp(18.2, -27.6, .9) : V(P.p.x, W.ground(P.p.x, P.p.z) + .06, P.p.z), v = jalg[jalg.length - 1], d = Math.hypot(u.x - v.x, u.z - v.z);
    if (x.k < 3 && d > .45) { const n = Math.min(60, Math.ceil(d / 1.2)), a = v.clone(); for (let i = 1; i <= n; i++) { const q = a.clone().lerp(u, i / n); q.y = W.ground(q.x, q.z) + .06 + (i % 2) * .04; q.x += Math.sin(jalg.length * 1.7) * .12; jalg.push(q); } while (jalg.length > N) jalg.shift(); x.m += d < 4 ? d : 0; }
    const l = [...jalg, u], o3 = dm(); let n = 0; for (let i = 1; i < l.length && n < N; i++) { const a = l[i - 1], b = l[i], len = a.distanceTo(b); if (len < .02) continue; o3.position.lerpVectors(a, b, .5); o3.lookAt(b); o3.scale.set(1, 1, len); o3.updateMatrix(); kaabel.setMatrixAt(n++, o3.matrix); } kaabel.count = n; kaabel.instanceMatrix.needsUpdate = true;
  };
  const kaabelAra = () => { kohtAra(); kaabel?.removeFromParent(); rull?.removeFromParent(); kaabel = rull = null; jalg = []; };
  const kinni = () => o().k == 1 && o().t > 0;
  const SNAG = [[8, 'kaabel jäi kellegi jala taha. see jalg ei taha lahti'], [18, 'kaabli küljes on nüüd lamamistool koos naisega']];
  // whoever is on the cable: pull only while his attention is elsewhere, or he pulls back. Three times pulled back and you eat sand
  const KINNI = [
    { kes: 'jalg', nimi: 'jalaomanik Margus', millal: 'tõmba siis kui ta JOOB', ootab: 'ta vaatab sind', teeb: 'ta joob. NÜÜD', look: { top: 0xe8e2d0, pants: 0x2f7fb0, belly: 1.5, age: 44, hairStyle: 'bald', stache: 1 }, vastu: ['oota oma järge', 'see on MINU jalg', 'ma joon ja mäletan'], lahti: 'jalg tuli ära. omanik ka', ise: ['vabandust. see on töö', 'su jalg on tööpiirkonnas'] },
    { kes: 'naine', nimi: 'päevitaja Õie', millal: 'tõmba siis kui ta NORSKAB', ootab: 'ta piilub ühe silmaga', teeb: 'KHRRRR. NÜÜD', look: { top: 0xd85a8a, female: 1, age: 63, hairStyle: 'bun' }, vastu: ['ma ei maga. ma päevitan', 'see tool on broneeritud', 'käpad eemale, ma olen pensionil'], lahti: 'naine jäi maha, tool tuli kaasa', ise: ['proua, tõuske palun. või tulge kaasa', 'magage edasi, ma võtan ainult tooli'] }
  ];
  let kohal = null, tool = null;
  const kohtAra = () => { ara('jalg'); ara('naine'); tool?.removeFromParent(); tool = null; kohal = null; };
  // where on the cable it happened: a few metres back along it
  const snagKoht = () => { let i = jalg.length - 1; while (i > 0 && Math.hypot(jalg[i].x - P.p.x, jalg[i].z - P.p.z) < 3.2) i--; let q = jalg[i] || wp(...RULL); if (Math.hypot(q.x - P.p.x, q.z - P.p.z) < 2) q = V(P.p.x - Math.sin(P.face) * 3.2, 0, P.p.z - Math.cos(P.face) * 3.2); return [q.x, q.z]; };
  const tirib = (m, t) => { m.torso.rotation.x = -.35 + Math.sin(t * 3) * .05; m.armL.rotation.set(-1.3, 0, -.25); m.armR.rotation.set(-1.3, 0, .25); m.legL.rotation.x = -.45; m.legR.rotation.x = .35; };
  const sikuta = () => {
    const x = o(), K = KINNI[x.s], vea = vead('kaabel'), aken = 1.1 + vea * .35; let faas = 0, t = 1.2, tt = 0, tekst = '', puhka = 0, q;
    const [sx, sz] = snagKoht(), p0 = P.p.clone(), a = Math.atan2(sx - p0.x, sz - p0.z), Y = W.ground(sx, sz);
    kohtAra(); kohal = M.inimene({ x: sx, z: sz, y: Y + (x.s ? .42 : 0), nimi: K.nimi, look: K.look, a: a + PI }); inim[K.kes] = kohal; kohal.ise = 1;
    if (x.s) { tool = new T.Group(); G.mesh(new T.BoxGeometry(.8, .14, 1.9), G.mat(0xe0b02a), 0, .26, 0, tool); for (const [u, v] of [[-.3, -.8], [.3, -.8], [-.3, .8], [.3, .8]]) G.mesh(new T.BoxGeometry(.08, .26, .08), G.mat(0x9a6a3a), u, .13, v, tool); tool.position.set(sx, Y, sz); tool.rotation.y = a; G.scene.add(tool); kohal.p.set(sx + Math.sin(a) * .8, Y + .5, sz + Math.cos(a) * .8); }
    const pudel = x.s ? null : G.mesh(G.cyl(.045, .05, .3, 8), G.mat(0x8a5a1a), .22, 1.05, .32, kohal.g);
    const kaota = () => { viga('kaabel'); M.lopp(); x.t = 2; G.fx('hit'); G.puff(P.p.clone(), 16, 0xd8c89a, { sp: 2.5, up: 1.5, s: .12 }); G.varu.elu?.viga?.(3, 'kaabel'); if (vead('kaabel') >= 3) { x.t = 0; x.s++; G.toast('tal hakkas sinust hale. lasi ise lahti', 'huge'); lahti(); kohtAra(); } else G.toast('TA TÕMBAS SU PIKALI. uuesti', 'bad'); };
    const tomba = () => {
      if (puhka > 0) return; puhka = .5; G.fx('swing');
      if (faas) { x.t--; tekst = x.t > 0 ? 'ANNAB. veel kord' : 'LAHTI'; tt = 1; faas = 0; t = 1 + Math.random(); G.fx('pick'); say('P', pick(['HÕÕ', 'tuleb tuleb', 'mu selg on raamatupidaja selg']), 1.4); if (x.t <= 0) { x.t = 0; M.lopp(); lahti(); G.add(15, K.lahti); say('P', K.ise[vead('kaabel') % 2], 2.6); if (x.s) { kohal.p.set(sx, Y, sz); if (tool) { const [X, Z] = [p0.x - Math.sin(a) * .2 + Math.cos(a) * 1.3, p0.z - Math.cos(a) * .2 - Math.sin(a) * 1.3]; tool.position.set(X, W.ground(X, Z), Z); } } x.s++; } }
      else { q.vigu++; tekst = 'TA TÕMBAB VASTU'; tt = 1; x.t = 2; G.fx('boing'); say(kohal, K.vastu[(q.vigu - 1) % 3], 1.8); if (q.vigu >= 3) kaota(); }
    };
    q = M.alusta({ nimi: 'sikuta', joon: 1, vigu: 0, get vaja() { return faas && puhka <= 0 ? 0 : -1; },
      tick(dt) {
        const c = document.getElementById('lmP')?.getContext('2d'); if (!c) return; puhka -= dt; tt -= dt;
        if ((t -= dt) <= 0) { faas = 1 - faas; t = faas ? aken : .9 + Math.random() * 1.6; if (faas) M.toon(x.s ? 70 : 300, x.s ? .7 : .12, .12, x.s ? 'sawtooth' : 'sine', 0, x.s ? 45 : 180); }
        if (pudel) { pudel.position.set(faas ? .03 : .22, faas ? 1.52 : 1.05, faas ? .2 : .32); pudel.rotation.x = faas ? -1.9 : 0; kohal.g.rotation.x = faas ? -.14 : 0; }
        else if (x.s == 1 && kohal) { kohal.g.rotation.set(-PI / 2, a, 0, 'YXZ'); kohal.g.scale.y = 1 + (faas ? Math.sin(t * 14) * .03 : 0); }
        if (!x.s && kohal) kohal.g.rotation.y = a + PI;
        c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; const F1 = '"Lilita One","Arial Black",sans-serif';
        c.font = '400 19px ' + F1; c.fillStyle = '#ffd23f'; c.fillText(K.millal, 180, 25, 344);
        // his head: looking at you, or busy
        c.beginPath(); c.arc(72, 82, 34, 0, 7); c.fillStyle = '#e2b18a'; c.fill(); c.strokeStyle = '#241a12'; c.lineWidth = 4;
        for (const e of [60, 84]) { c.beginPath(); if (faas) { c.moveTo(e - 7, 76); c.lineTo(e + 7, 76); c.stroke(); } else { c.fillStyle = '#fff6df'; c.arc(e, 76, 8, 0, 7); c.fill(); c.beginPath(); c.fillStyle = '#241a12'; c.arc(e + 3, 76, 4, 0, 7); c.fill(); } }
        c.beginPath(); c.moveTo(60, 100); c.lineTo(84, faas ? 100 : 96); c.stroke();
        if (faas) { if (x.s) { c.font = '400 26px ' + F1; c.fillStyle = '#9fd0e0'; c.fillText('Zzz', 122, 62 + Math.sin(t * 9) * 4); } else { c.save(); c.translate(84, 102); c.rotate(-.9); c.fillStyle = '#8a5a1a'; c.fillRect(-7, -4, 14, 44); c.fillRect(-4, -14, 8, 12); c.restore(); } }
        // the cable between you
        c.strokeStyle = '#0c0c0e'; c.lineWidth = 7; c.beginPath(); c.moveTo(112, 98); c.quadraticCurveTo(208, faas ? 124 : 98, 304, 98); c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(312, 98, 11, 0, 7); c.fill(); c.font = '700 12px "PT Sans",Arial,sans-serif'; c.fillStyle = '#fff6df'; c.fillText('sina', 312, 124);
        c.font = '400 21px ' + F1; c.fillStyle = faas ? '#b8ff9a' : '#ff9a8a'; c.fillText(tt > 0 ? tekst : faas ? K.teeb : K.ootab, 210, 66, 190);
        c.font = '700 14px "PT Sans",Arial,sans-serif'; c.fillStyle = '#fff6df'; c.fillText('lahti: ' + (2 - x.t) + '/2    tema tõmbas: ' + q.vigu + '/3', 180, 153, 344);
      }, nupud: () => [['Tõmba kaablit', tomba]] });
    poos('jalg' + x.s, tirib, kaameraW(p0, V(sx, Y, sz)), koh()); P.face = a; sync();
  };
  const kaabelS = samm({
    id: 'kaabel',
    todo: () => ['võta kaablirull. sa oled nüüd tehnik', kinni() ? 'kaabel on kinni. ' + KINNI[o().s].millal : 'pista kaabli ots kuhugi. saiavankris on pistik', 'vool on grillis. tõmba juhe tagasi välja', 'näita end Jürgenile'][o().k],
    mark: () => M.nyyd || o().jj == 2 ? null : o().k == 0 ? mk(...RULL, 1.8, 'KAABLIRULL') : o().k == 1 ? mk(...PIST, 2.4, 'PISTIK') : o().k == 2 ? mk(...PIST, 2.4, 'JUHE') : mk(-22.5, 2.4, 2.4, 'JÜRGEN'),
    start() { this.cont(); say(jyrgen() || 'P', 'rull on seal. ära küsi kelle oma', 3); },
    cont() { alus(); o().jj = 0; },
    tick() {
      const x = o(); jyrgen(); sobrad('ees', [[-19.5, -4.5], [-20.2, 4.8], [-18.5, -6], [-19, 6]], -PI / 2); kaabliPilt(); if (x.k == 3) ruumi(); juttPilt(x.jj == 1);
      P.kiirus = kinni() ? .12 : x.k == 1 ? .85 : 1;
      if (x.k == 1 && !x.t && x.s < 2 && !P.lend && !P.car && x.m > SNAG[x.s][0]) { x.t = 2; G.fx('boing'); G.toast(SNAG[x.s][1], 'bad'); }
      if (kinni() && M.nyyd?.nimi != 'sikuta' && !P.lend && !P.car && (!P.sc || M.hoiab) && jalg.length && W.on(P.p.x, P.p.z)) sikuta();
      F().muusika(x.k == 2 ? 0 : 1);
      if (rull) rull.rotation.x = x.m * 2;
    },
    opts(l) {
      const x = o();
      if (x.k == 0 && lahi(...RULL, 2.5)) l.push(op('rull', 'Võta kaablirull', () => { x.k = 1; x.m = 0; G.fx('clank'); say('P', 'sellel pole teist otsa', 2.4); }));
      if (x.k == 1 && !kinni() && lahi(...PIST, 3)) l.push(op('pista', 'Pista kaabel saiavankrisse', () => { x.k = 2; G.fx('smash'); G.puff(wp(18.2, -27.6, 1.6), 24, 0x6a6a6a, { sp: 1.4, up: 2.4, s: .2 }); F().muusika(0); G.toast('MUUSIKA KADUS. kogu vool läks vorstidesse', 'huge'); M.jutt([[dum(18.2, -27.2), 'MU GRILL TEEB SEITSET TUHAT KRAADI', 2.6], [dum(-19, 0), 'KES SELLE VAIKSEKS PANI', 2.4], ['vargas', 'jorr kõige parem sai mida ma olen näinud']]); }));
      if (x.k == 2 && lahi(...PIST, 3.5)) l.push(op('valja', 'Tõmba juhe välja', () => { x.k = 3; G.fx('pick'); F().muusika(1); F().hyppa(3); G.add(30, 'päästsid festivali. enda käest'); say(dum(18.2, -27.2), 'kaabel jääb mulle. sina mine', 2.4); }));
      if (x.k == 3 && !x.jj && !M.raagib && lahi(-22.5, 2.4, 3.5)) l.push(op('naita', 'Näita end Jürgenile', () => { x.jj = 1; M.jutt([[jyrgen(), 'sa tapsid muusika'], ['P', 'palun'], [jyrgen(), 'tõsi. reegel nr 2: lavale saab ka see kes võidab tantsukuninga'], [jyrgen(), 'ta on seal rahva taga. ta on alati seal'], ['kerb', 'miks sa seda kohe ei öelnud'], [jyrgen(), 'ma tahtsin kaablit näha']], () => { x.jj = 2; }); }));
    },
    ok: () => o().jj == 2 && !M.raagib, skip() { o().k = 3; o().t = 0; o().jj = 2; M.lopp(); lahti(); kohtAra(); }
  });
  const dum = (x, z, h = 1.6) => ({ p: wp(x, z, h - 1.6), jutt: 1 });

  // ---------- 3. the dance-off: he shows on the beat, you give it back on the beat
  const LIIK = ['Puus', 'Käsi', 'Jalg'], VARV = ['#ff7ab8', '#ffd23f', '#5aa0e0'], BIIT = .7;
  let samT = [-1, -9], minuT = [-1, -9], tantsin = 0;
  const liigutus = (m, k) => { if (k == 0) { m.torso.rotation.z = .4; m.body.position.x += .1; m.armL.rotation.set(-.3, 0, 1.3); m.armR.rotation.set(-.3, 0, -1.3); } else if (k == 1) { m.armL.rotation.set(-2.9, 0, .5); m.armR.rotation.set(-2.9, 0, -.5); m.head.rotation.x = -.3; } else if (k == 2) { m.legR.rotation.x = -1.4; m.armL.rotation.z = 1.5; m.armR.rotation.z = -1.5; m.torso.rotation.x = -.25; } };
  const minuPoos = (m, t) => { m.body.position.y += Math.abs(Math.sin(t * PI / BIIT)) * .06; if (t - minuT[1] < .45) liigutus(m, minuT[0]); else m.torso.rotation.z = Math.sin(t * 4.5) * .1; };
  const duelli = () => {
    let voor = 0, voite = 0, kaotusi = 0, seq, hit, t, faas = 0, eel = -1, q, tekst = '', tt = 0;
    const lai = () => .24 + vead('duell') * .08, uus = () => { seq = Array.from({ length: 3 + voor }, () => Math.random() * 3 | 0); hit = seq.map(() => 0); t = -BIIT; eel = -1; }; uus();
    const lopp = ok => { M.lopp(); tantsin = 0; if (ok || vead('duell') >= 2) { o().d = 1; G.fx('big'); F().hyppa(4); G.add(60, 'tantsukuningas on maha tantsitud'); M.jutt([[rainer(), ok ? 'sul on puus mida ma pole 1998 aastast näinud' : 'sa oled nii halb et mul on sinust kahju. võta kroon'], [rainer(), 'mine. rahvas kannab sind'], ['habe', 'see oli kõige hullem asi mida ma kainelt näinud olen']]); } else { viga('duell'); G.fx('hit'); say(rainer(), pick(['mu vanaema tantsib paremini ja ta on urnis', 'see oli krambihoog, mitte tants']), 3); } };
    const aeg = i => i * BIIT + (faas ? 0 : .2);
    q = M.alusta({ nimi: 'duell', joon: 1, get vaja() { if (!faas) return -1; for (let i = 0; i < seq.length; i++) if (!hit[i] && Math.abs(t - aeg(i)) < .12) return seq[i]; return -1; }, vajuta(k) { if (!faas) { say('P', 'enne näitab tema', 1.2); return; } let i = -1; for (let j = 0; j < seq.length; j++) if (!hit[j] && Math.abs(t - aeg(j)) < lai() && (i < 0 || Math.abs(t - aeg(j)) < Math.abs(t - aeg(i)))) i = j; minuT = [k, tantsin]; if (i < 0 || seq[i] != k) { if (i >= 0) hit[i] = -1; tekst = 'MÖÖDA'; tt = .5; M.toon(110, .15, .1, 'square'); return; } hit[i] = 1; tekst = pick(['JAA', 'ILUS', 'PUUS TÖÖTAB']); tt = .5; M.toon(M.noot(64 + k * 5), .2, .12); G.fx('pick'); },
      tick(dt) {
        const c = document.getElementById('lmP')?.getContext('2d'); if (!c) return; t += dt; tantsin += dt; tt -= dt;
        const b = Math.floor(t / BIIT); if (b != eel) { eel = b; M.toon(80, .16, .2, 'sine', 0, 40); if (!faas && seq[b] !== undefined) { samT = [seq[b], tantsin + .2]; M.toon(M.noot(52 + seq[b] * 5), .3, .1, 'sawtooth', .2); } }
        if (faas) for (let i = 0; i < seq.length; i++) if (!hit[i] && t > aeg(i) + lai()) hit[i] = -1;
        if (t > aeg(seq.length - 1) + BIIT * 1.2) { if (!faas) { faas = 1; t = -BIIT * 2; eel = -3; } else { if (hit.filter(h => h == 1).length >= seq.length - 1) voite++; else kaotusi++; if (voite >= 2) return lopp(true); if (kaotusi >= 2) return lopp(false); voor++; faas = 0; uus(); } }
        c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.font = '400 19px "Lilita One","Arial Black",sans-serif'; c.fillStyle = '#ffd23f'; c.fillText(faas ? 'SINU KORD: tee järele, löögi peal' : 'RAINER NÄITAB: jäta meelde', 180, 26, 344);
        const w = Math.min(62, 330 / seq.length); seq.forEach((k, i) => { const X = 180 + (i - (seq.length - 1) / 2) * w, nyyd = Math.abs(t - aeg(i)) < .2, nah = faas ? hit[i] : t >= aeg(i) - .1; c.beginPath(); c.arc(X, 82, nyyd ? 25 : 21, 0, 7); c.fillStyle = faas ? hit[i] == 1 ? '#5aa84a' : hit[i] < 0 ? '#c2413a' : '#5b4a3a' : nah ? VARV[k] : '#5b4a3a'; c.fill(); if (nyyd) { c.lineWidth = 4; c.strokeStyle = '#fff6df'; c.stroke(); } c.fillStyle = '#241a12'; c.font = '700 13px "PT Sans",Arial,sans-serif'; c.fillText(!faas && nah || faas && hit[i] ? LIIK[k] : '?', X, 87); });
        c.fillStyle = '#fff6df'; c.font = '700 15px "PT Sans",Arial,sans-serif'; c.fillText(tt > 0 ? tekst : `voor ${voor + 1}/3    sina ${voite} : ${kaotusi} Rainer`, 180, 132); c.fillStyle = '#5b4a3a'; c.fillRect(30, 148, 300, 7); c.fillStyle = '#ffd23f'; c.fillRect(30, 148, 300 * clamp((t + BIIT) / (seq.length * BIIT + BIIT), 0, 1), 7);
      }, nupud: () => [...LIIK.map((n, i) => [n, () => q.vajuta(i)]), ['Anna alla', () => lopp(false)]] });
  };
  const duell = samm({
    id: 'duell',
    todo: () => 'võida tantsukuningas Rainer tantsuduellis',
    mark: () => M.nyyd || o().d ? null : mk(2.2, -3, 2.4, 'RAINER'),
    start() { this.cont(); },
    cont() { alus(); },
    tick(dt, t) {
      ara('jyrgen'); const r = rainer(); sobrad('duell', [[1.6, 1.8], [3, 2.6], [1.2, -6.4], [3.2, -6.8]], -PI * .6);
      const on = M.nyyd?.nimi == 'duell';
      if (on) { poos('tants', minuPoos, kaamera(() => [6.2, -2.2, 2.7], () => [1.2, -2.2, 1.25]), [4, -3]); paigale(2.2, -1.4); P.face = A() + PI / 2; }
      else if (M.hoiab && P.sc.k == 'tants') { lahti(); paigale(4, -3); }
      if (r) { r.ise = 1; r.g.rotation.y = A() + PI / 2; const hit = on && tantsin - samT[1] < .5 && tantsin >= samT[1], k = hit ? samT[0] : -1; r.g.rotation.z = k == 0 ? .35 : 0; r.g.rotation.x = k == 2 ? -.3 : 0; r.g.scale.y = k == 1 ? 1.18 : 1; r.g.position.y = r.p.y + Math.abs(Math.sin(t * PI / BIIT)) * .12 + (k == 1 ? .15 : 0); }
    },
    opts(l) { if (!o().d && lahi(2.2, -3, 4)) l.push(op('duell', 'Astu tantsuduelli', () => { say(rainer(), pick(['sina v. olgu', 'mu põlved on kindlustatud, alusta', 'rahvas, vaadake kuidas üks sureb']), 2.2); duelli(); })); },
    ok: () => o().d == 1 && !M.nyyd && !M.raagib, skip() { o().d = 1; M.lopp(); }
  });

  // ---------- 4. on the hands of the crowd
  const LAPID = [[-6, 1.6, 2.3, 'KÄEKELL KADUS'], [-10.5, -3, 2.6, 'BAARI SÕBRAD'], [-14.5, 2.8, 2.6, 'ROHKEM ÕLUT'], [-18, -2.6, 2.2, 'BAARMENI ONU']];
  let lapp = null, boost = 0;
  const raadius = l => l[2] * (o().visked >= 5 ? 0 : o().visked >= 3 ? .55 : 1);
  const lapidPilt = t => {
    if (!lapp) { if (!W.on(...lin(-12, 0))) return; lapp = LAPID.map(l => { const g = new T.Group(), r = G.mesh(new T.TorusGeometry(1, .09, 6, 24), G.mat(0xe0322a), 0, 0, 0, g); r.rotation.x = PI / 2; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; G.mesh(G.cyl(.06, .08, .55, 6), G.mat(0xe0322a), Math.cos(a) * .6, .1, Math.sin(a) * .6, g); G.mesh(G.sph(.13, 7, 5), G.mat(0xe0322a), Math.cos(a) * .6, .45, Math.sin(a) * .6, g); } g.position.copy(wp(l[0], l[1], 2.1)); G.scene.add(g); return g; }); }
    lapp.forEach((g, i) => { const r = raadius(LAPID[i]); g.visible = r > 0; g.scale.set(r || 1, 1, r || 1); g.rotation.y = t * .7 + i; g.position.y = maa(LAPID[i][0], LAPID[i][1]) + 2 + Math.sin(t * 3 + i) * .15; });
  };
  const lapidAra = () => { lapp?.forEach(g => g.removeFromParent()); lapp = null; };
  const katel = (m, t) => { m.body.rotation.x = -PI / 2 + Math.sin(t * 2.3) * .08; m.body.position.set(Math.sin(t * 3.1) * .08, .1, .85); m.body.rotation.z = Math.sin(t * 1.9) * .18; m.armL.rotation.set(-.4, 0, 1.4 + Math.sin(t * 5) * .2); m.armR.rotation.set(-.4, 0, -1.4 - Math.sin(t * 4) * .2); m.legL.rotation.x = -.2 + Math.sin(t * 6) * .25; m.legR.rotation.x = -.2 - Math.sin(t * 6) * .25; };
  const kanneKaart = () => {
    let q; q = M.alusta({ nimi: 'kanne', joon: 1, lapid: LAPID, get x() { return o().x; }, get z() { return o().z; }, raadius: i => raadius(LAPID[i]),
      tick() {
        const c = document.getElementById('lmP')?.getContext('2d'); if (!c) return; const X = z => 180 - z * 14, Y = x => 42 + (x + 23) / 23 * 116;
        c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.font = '400 16px "Lilita One","Arial Black",sans-serif'; c.fillStyle = '#ffd23f'; c.fillText((G.touch ? 'juhi pulgaga' : 'juhi klahvidega WASD') + ' lavale. punased on valed käed', 180, 22, 344);
        // the map lies as the camera looks: the stage ahead, left is left
        c.fillStyle = '#6a3a8a'; c.fillRect(20, 30, 320, 14); c.fillStyle = '#9a6a3a'; c.fillRect(20, 158, 320, 8);
        LAPID.forEach((l, i) => { const r = raadius(l); if (!r) return; c.beginPath(); c.ellipse(X(l[1]), Y(l[0]), r * 14, r * 5.6, 0, 0, 7); c.fillStyle = '#c2413a'; c.fill(); });
        c.beginPath(); c.arc(X(o().z), Y(o().x), 7, 0, 7); c.fillStyle = '#ffd23f'; c.fill(); c.fillStyle = '#fff6df'; c.font = '700 12px "PT Sans",Arial,sans-serif'; c.fillText('LAVA', 180, 41); c.fillText('BAAR', 40, 154);
      }, nupud: () => [['Karju: LAVALE', () => { boost = 1.5; F().hyppa(2); say('P', pick(['LAVALE TE SEAD', 'EDASI, MA MAKSAN', 'MITTE SINNA']), 1.6); }]] });
  };
  const kanne = samm({
    id: 'kanne',
    todo: () => o().kk ? 'surfa rahva peal lavale' : 'viska end rahva kätele',
    mark: () => o().kk ? mk(-24, 0, 3, 'LAVA') : mk(-.5, 0, 2.4, 'RAHVAS'),
    start() { this.cont(); say('P', 'nad peavad mind kandma. reegel', 2.4); },
    cont() { alus(); boost = 0; },
    tick(dt, t) {
      const x = o(); ara('rainer'); naita(1); energia = .25; if (x.kk) lapidPilt(t); sobrad('kanne', [[1, -4], [1.6, 3.6], [2.4, -2], [2.6, 2]], -PI / 2);
      if (!x.kk || x.x <= -21.3) return;
      poos('kanne', katel, kaamera(() => [x.x + 6.5, x.z * .7, 7], () => [x.x - 4, x.z, 1.5]), [-1, 0]); if (M.nyyd?.nimi != 'kanne') kanneKaart();
      if (lend) return; boost = Math.max(0, boost - dt); F().hyppa(.5);
      const ix = G.inp?.x || 0, iy = G.inp?.y || 0; x.x = clamp(x.x - (.55 + Math.max(-.9, iy * 1.7) + boost * .9) * dt, -21.4, -.5); x.z = clamp(x.z + (-ix * 2.6 + Math.sin(t * .8) * .45 + Math.sin(t * 2.1) * .2) * dt, -11, 11);
      const [X, Z] = lin(x.x, x.z); P.p.set(X, W.ground(X, Z) + 1.95 + Math.abs(Math.sin(t * 4)) * .12, Z); P.v.set(0, 0, 0); P.face = A() + PI / 2; F().lykka(X, Z, .7);
      const i = LAPID.findIndex(l => Math.hypot(x.x - l[0], x.z - l[1]) < raadius(l));
      if (i >= 0) { const a = P.p.clone(); x.visked++; x.x = Math.min(-1, x.x + 7.5); x.z = clamp(x.z + (x.z > LAPID[i][1] ? 1.5 : -1.5), -11, 11); G.fx('boing'); G.toast(LAPID[i][3] + ': tagasi baari poole', 'bad'); say('P', pick(['VALED KÄED', 'ma ei taha baari. või tahan. EI', 'keegi näppis mu rahakotti']), 2.2); const b = wp(x.x, x.z, 1.95); lenda(a, b, 1.1, 2.2); if (x.visked == 3) M.siis(1.5, () => say(dum(x.x, x.z, 3), 'meil on käed väsinud, lähme otsemaks', 2.6)); }
      if (x.x <= -21.3) { M.lopp(); lahti(); paigale(-28.4, 3, LY()); G.fx('big'); G.add(60, 'kätel lavale. keegi ei küsinud piletit'); }
    },
    opts(l) { const x = o(); if (!x.kk && lahi(-.5, 0, 4)) l.push(op('viska', 'Viska end rahva kätele', () => { x.kk = 1; x.x = -1.5; x.z = 0; G.fx('swing'); })); },
    ok: () => o().x <= -21.3 && !lend, skip() { o().x = -21.4; lend = null; M.lopp(); lahti(); paigale(-28.4, 3, LY()); }
  });

  // ---------- 5. the set
  let setis = 0, djAeg = 3, djNr = 0, lask = 0;
  const DJ_ = ['see on MINU pult', 'ma õppisin seda nupuvajutamist neli aastat', 'ta keerab helinuppu mida pole ühendatud', 'mu ema on rahva seas. ära alanda mind', 'USB pulk on minu eraomand', 'ta paneb rohkem näppe peale kui mina. see on solvav', 'ma lähen Lätti. seal on austus'];
  const mangib = (m, t) => { m.body.position.y += Math.abs(Math.sin(t * 6.4)) * .06; const s = Math.sin(t * 12.8); m.armR.rotation.set(-1.15 + s * .12, 0, -.15); m.armL.rotation.set(t - minuT[1] < .5 ? -2.9 : -1.15 - s * .12, 0, .2); m.head.rotation.x = Math.sin(t * 6.4) * .18; };
  const ketas = () => {
    const KIIR = 2.3, N = []; let a = 2.6, n = 0; while (N.length < 18) { N.push({ t: a, r: (n * 7 + (n / 3 | 0)) % 2, h: 0 }); n++; a += n % 6 == 0 ? 1.6 : 1.05; }
    const vaja = () => Math.max(5, 10 - vead('ketas') * 3), lai = () => .22 + vead('ketas') * .08; let t = 0, hits = 0, drop = 0, q, b = -1, tekst = '', tt = 0;
    const lopeta = ok => { M.lopp(); setis = 0; if (ok || vead('ketas') >= 2) { o().set = 1; G.fx('big'); F().hyppa(8); F().lugu(); F().muusika(1.5); energia = 1; lask = 6; for (const [x, z, c] of [[-27, -7, 0xff7ab8], [-27, 7, 0xffd23f], [-28, 0, 0x5aa0e0], [-12, 0, 0x5aa84a]]) G.puff(wp(x, z, 5), 30, c, { sp: 3.5, up: 2, s: .14 }); G.add(120, ok ? 'DROP. liivakast plahvatas' : 'vajutasid punast nuppu. rahvas andestas'); M.jutt([[dum(-14, 0, 3), 'PARIM SETT SEL AASTAL', 2], [dj(-28.3, 3.2), 'ta mängis MINU loo uuesti. sama loo', 3], [dj(-28.3, 3.2), 'ma helistan advokaadile. ta on siinsamas. täis', 3]]); } else { viga('ketas'); G.fx('hit'); energia = 0; say(dum(-14, 0, 3), 'BUUU. PANE LIIVAKOTT TAGASI', 2.6); G.puff(wp(-27.5, -1, 3), 12, 0xe8c860, { sp: 2, up: 1, s: .1 }); say('P', 'see oli soundcheck', 2.2); } };
    setis = 1; q = M.alusta({ nimi: 'ketas', joon: 1, get vaja() { if (drop) return 2; const n = N.find(n => !n.h && Math.abs(n.t - t) < .1); return n ? n.r : -1; },
      vajuta(r) { if (drop) return; const n = N.filter(n => !n.h && Math.abs(n.t - t) < lai()).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0]; minuT = [r, G.t || 0]; if (!n || n.r != r) { if (n) n.h = -1; tekst = 'KRRRK'; tt = .5; M.toon(90, .2, .1, 'sawtooth'); return; } n.h = 1; hits++; energia = hits / vaja(); tekst = pick(['JAA', 'RAHVAS ELAB', 'MAHL']); tt = .5; if (r) { M.toon(M.noot(69), .25, .12, 'sawtooth', 0, M.noot(76)); F().hyppa(1.2); } else M.toon(500, .14, .1, 'square', 0, 1500); },
      tick(dt) {
        const c = document.getElementById('lmP')?.getContext('2d'); if (!c) return; t += dt; tt -= dt;
        const nb = Math.floor(t / .48); if (nb != b) { b = nb; M.toon(90, .18, .22, 'sine', 0, 42); if (nb % 4 == 2) M.toon(M.noot([45, 45, 48, 41][(nb >> 3) % 4]), .3, .1); }
        for (const n of N) if (!n.h && t > n.t + lai()) n.h = -1; if (!drop && t > N[N.length - 1].t + .7) { if (hits >= vaja()) { drop = 1; G.fx('clank'); say(dj(-28.3, 3.2), 'MITTE PUNAST', 2.4); } else return lopeta(false); }
        c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center';
        const cx = 108, cy = 92, r = 62; c.beginPath(); c.arc(cx, cy, r + 10, 0, 7); c.fillStyle = '#111114'; c.fill(); c.lineWidth = 1; c.strokeStyle = '#333'; for (let i = 20; i < r; i += 9) { c.beginPath(); c.arc(cx, cy, i, 0, 7); c.stroke(); }
        c.fillStyle = '#fff6df'; c.beginPath(); c.moveTo(cx - 9, 8); c.lineTo(cx + 9, 8); c.lineTo(cx, 30); c.fill();
        for (const n of N) { const d = n.t - t; if (d > 2.3 || d < -.4) continue; const an = -PI / 2 - d * KIIR, X = cx + Math.cos(an) * r, Y = cy + Math.sin(an) * r; c.beginPath(); c.arc(X, Y, Math.abs(d) < lai() ? 12 : 9, 0, 7); c.fillStyle = n.h == 1 ? '#5aa84a' : n.h < 0 ? '#6a5a50' : n.r ? '#ff7ab8' : '#ffd23f'; c.fill(); }
        c.font = '400 18px "Lilita One","Arial Black",sans-serif'; c.fillStyle = '#ffd23f'; c.fillText('kollane: KRAABI', 268, 30, 170); c.fillStyle = '#ff7ab8'; c.fillText('roosa: KARJU', 268, 54, 170);
        c.fillStyle = drop ? '#ff6a5a' : '#fff6df'; c.font = '400 22px "Lilita One","Arial Black",sans-serif'; c.fillText(drop ? 'PUNANE NUPP!' : tt > 0 ? tekst : t < 2 ? 'valmis...' : '', 268, 96, 170);
        c.fillStyle = '#5b4a3a'; c.fillRect(196, 120, 148, 16); c.fillStyle = hits >= vaja() ? '#5aa84a' : '#f0a83a'; c.fillRect(196, 120, 148 * clamp(hits / vaja(), 0, 1), 16); c.fillStyle = '#fff6df'; c.font = '700 13px "PT Sans",Arial,sans-serif'; c.fillText('rahva tuju', 270, 154);
      }, nupud: () => drop ? [['VAJUTA PUNAST', () => lopeta(true)]] : [['Kraabi', () => q.vajuta(0)], ['Karju mikrisse', () => q.vajuta(1)], ['Lahku puldist', () => { M.lopp(); setis = 0; }]] });
  };
  const PULT = [-30.2, -1];
  const laval = () => { const [u, v] = koh(); return u > -34 && u < -26.4 && Math.abs(v) < 10 && P.p.y > LY() - .4; };
  const lavaPoisid = () => sobrad('lava', [[-22.2, -3.4], [-22.4, 2.6], [-21.6, -.8], [-22, 4.8]], -PI / 2, (m, t) => G.cheer(m, t));
  const lava = samm({
    id: 'lava',
    todo: () => 'võta pult üle ja pane sett',
    mark: () => M.nyyd || o().set ? null : [...((p) => [p.x, p.y + 1.9, p.z])(wp(...PULT, LY() - maa(...PULT))), 'PULT'],
    start() { this.cont(); paigale(-28.4, 3, LY()); M.jutt([[dj(-30.3, -1), 'sa ei tohi siin olla'], ['P', 'rahvas kandis mind siia. see on demokraatia'], [dj(-30.3, -1), 'ma olen ARTIST']]); },
    cont() { alus(); setis = 0; minuT = [-1, -9]; if (!laval()) paigale(-28.4, 3, LY()); },
    tick(dt) {
      const x = o(); F().djKuju(false); naita(1); lapidAra(); lavaPoisid(); if (M.nyyd?.nimi != 'ketas') setis = 0; energia = x.set ? 1 : M.nyyd ? energia : .15; lask = Math.max(0, lask - dt); if (lask) F().hyppa(.5);
      const d = setis || x.set ? dj(-28.3, 3.2) : dj(-30.3, -1); if (d && (setis || x.set)) liiguta(d, -28.3, 3.2, dt, 2);
      if (setis) { poos('pult', mangib, kaamera(() => [-22.3, -1.6, 3.6], () => [-31, -.6, 3.5], [78, 54]), [-28.4, -1]); paigale(...PULT, LY()); P.sc.out = [...wp(-28.4, 3, LY() - maa(-28.4, 3)).toArray(), A() + PI / 2]; P.face = A() + PI / 2; if ((djAeg -= dt) <= 0) { djAeg = 3.6; if (djNr < DJ_.length) say(d, DJ_[djNr++], 3); } }
      else if (M.hoiab && P.sc.k == 'pult') { lahti(); paigale(-28.4, -1, LY()); }
    },
    opts(l) { if (o().set || P.sc) return; if (!laval()) l.push(op('roni', 'Roni lavale tagasi', () => paigale(-28.4, 3, LY()))); else if (kaugus(...PULT) < 5) l.push(op('pult', 'Võta pult üle', () => { ara('dj'); djAeg = 1; ketas(); })); else l.push(op('puldi', 'Mine puldi juurde', () => paigale(-28.4, -1, LY()))); },
    ok: () => o().set == 1 && !M.nyyd && !M.raagib, skip() { o().set = 1; M.lopp(); setis = 0; }
  });

  // ---------- 6. security, the dive, nobody catches
  const TORN = [14, 21.4], TORNY = 5.2;
  let kerbLend = null, lamab = 0;
  const kerbOhus = (m, t) => { m.body.rotation.z = Math.sin(t * 1.1) * .5; m.body.rotation.x = .5 + Math.sin(t * .8) * .3; m.armL.rotation.set(-1.2 + Math.sin(t * 6) * .9, 0, 1); m.armR.rotation.set(-1.2 - Math.sin(t * 6) * .9, 0, -1); m.legL.rotation.x = Math.sin(t * 5) * .6; m.legR.rotation.x = -Math.sin(t * 5) * .6; };
  // Kerb as a friend in the air: k 0..1 from the stage to over the tower
  const kerbPos = (k, t) => { const u = [-25 + (TORN[0] + 25) * k, TORN[1] * k], h = 2.5 + (TORNY - 2.5) * k + Math.sin(k * PI) * 7 + Math.sin(t * 1.3) * .25; return [u, h]; };
  const kerbTaevas = (k, t) => { const g = kerb(); if (!g || kerbIse()) return; const [u, h] = kerbPos(k, t), [X, Z] = lin(...u); if (!W.on(X, Z)) return; if (g.own?.koht != 'ohus') { M.vabaks(g); g.own = null; M.laval(g, { x: X, z: Z, y: W.ground(X, Z) + h, face: A(), pose: kerbOhus }); g.own.koht = 'ohus'; g.ohk = V(); const f = g.own, fn = (dt, tt) => { f(dt, tt); g.m.g.position.copy(g.ohk); g.p.copy(g.ohk); }; fn.lm = 1; fn.koht = 'ohus'; g.own = fn; } g.ohk.set(X, W.ground(X, Z) + h, Z); };
  const maas = () => { poos('maas', M.lamab, kaamera(() => [-16.6, 5.4, 6], () => [-19.8, 3.4, 0]), [-19.5, 4.2]); paigale(-19.5, 3.4); P.face = A() + PI / 2; F().lykka(...lin(-19.5, 3.4), 3); F().lykka(...lin(-19.5, 5), 2.5); };
  const hyppa = () => {
    const x = o(); x.h = 1; G.fx('swing'); say('P', 'PÜÜDKE MIND', 2); F().muusika(.2); const a = P.p.clone();
    if (kerbIse()) { naita(2); lenda(a, wp(...TORN, TORNY), 10, 7, () => G.fx('pick')); M.jutt([[dum(-20, 0, 3), 'ta ei tule alla', 2], 1, ['P', 'TUUL. tuul võttis mu'], ['habe', 'ma ütlesin et söö midagi'], ['boge', 'ravikindlustus lendu ei kata']]); }
    else { lenda(a, wp(-19.5, 3.4, .1), 1.1, 1.6, () => { G.fx('smash'); G.fx('hit'); G.puff(wp(-19.5, 3.4, .3), 40, 0xd8c89a, { sp: 3.5, up: 2.5, s: .18 }); G.varu.elu?.viga?.(8, 'keegi ei püüdnud'); G.toast('KEEGI EI PÜÜDNUD', 'huge'); naita(2); G.add(40, 'lavahüpe. liiv püüdis'); M.jutt([[dum(-19, 6), 'ma arvasin et keegi teine püüab', 2.6], ['P', 'mu selg on nüüd kaks selga'], [kerb(), 'MA KA. PÜÜDKE', 1.8], () => { kerbLend = 0; G.fx('swing'); }, 3, [kerb(), 'MA EI TULE ALLA', 2], ['vargas', 'jorr ta lendab nagu saiakott'], ['habe', 'tuul võttis Kerbi. jälle']]); }); }
  };
  const hype = samm({
    id: 'hype',
    todo: () => !o().h ? 'TURVA TULEB. jookse lava serva ja hüppa' : kerbIse() ? 'tuul viib sind' : 'tõuse püsti',
    mark: () => o().h ? null : [...((p) => [p.x, p.y + 1.6, p.z])(wp(-27, 0, LY() - maa(-27, 0))), 'LAVA SERV'],
    start() { this.cont(); say(jyrgen(-28, 8.5, LY()) || 'P', 'SINA. PULDIST EEMALE. ma nägin seda kaablit', 3); },
    cont() { alus(); kerbLend = null; if (!o().h && !laval()) paigale(-28.4, -1, LY()); if (o().h == 1 && kerbIse()) hyppa(); if (o().h == 1 && !kerbIse()) M.jutt([[kerb(), 'MA KA. PÜÜDKE', 1.8], () => { kerbLend = 0; G.fx('swing'); }, 3, [kerb(), 'MA EI TULE ALLA', 2]]); },
    tick(dt, t) {
      const x = o(); F().djKuju(false); const d = dj(-28.3, 3.2); if (d && !x.h) d.ise = 0;
      if (!x.h) { lavaPoisid(); naita(1); const j = jyrgen(-28, 8.5, LY()); if (j && !M.nyyd) { const [u, v] = koh(); if (kaugus(...F().kohalik(j.p.x, j.p.z)) > 1.6) liiguta(j, clamp(u, -33, -27), clamp(v, -9, 9), dt, .7); else if ((djAeg -= dt) <= 0) { djAeg = 3; say(j, pick(['veel üks samm ja ma kallistan sind kõvasti', 'mul on käed lahti, hüppa või tule', 'ma loen kolmeni. ma oskan kaheni']), 2.6); } } return; }
      ara('jyrgen'); naita(2); sobrad('serv', [[-18, -3], [-18.2, 3.4], [-17, -1], [-17.2, 1.8]], -PI / 2, (m) => { m.head.rotation.x = .25; }, kerbIse() ? null : kerb());
      if (kerbIse()) { poos('tuul', kerbOhus, kaamera(() => { const [u, v] = koh(); return [u + 8, v - 6, 6]; }, () => { const [u, v] = koh(); return [u, v, P.p.y - maa(u, v) + .8]; }), [TORN[0], TORN[1] - 3]); P.face = A(); return; }
      if (x.h == 1) { if (lend) { poos('lend', lendab, kaamera(() => [-14.5, 6, 3.4], () => [-24, 0, 1.6]), [-19.5, 1]); P.face = A() + PI / 2; } else maas(); }
      if (kerbLend != null) { kerbLend = Math.min(1, kerbLend + dt / 9); kerbTaevas(kerbLend, t); }
    },
    opts(l) {
      const x = o();
      if (!x.h) { if (!laval()) l.push(op('roni', 'Roni lavale tagasi', () => paigale(-28.4, -1, LY()))); else if (kaugus(-27, 0) < 2.6) l.push(op('hyppa', 'Hüppa rahva sekka', hyppa)); else l.push(op('serv', 'Jookse lava serva', () => paigale(-27.2, 0, LY()))); return; }
      if (!kerbIse() && x.h == 1 && !M.raagib) l.push(sop('pysti', 'Tõuse püsti', () => { x.h = 2; lahti(); paigale(-19.5, 4.2); F().muusika(1); G.fx('pick'); }));
    },
    ok: () => kerbIse() ? o().h == 1 && !lend && !M.raagib : o().h == 2, skip() { o().h = kerbIse() ? 1 : 2; lend = null; M.lopp(); lahti(); if (!kerbIse()) paigale(-19.5, 4.2); }
  });

  // ---------- 7. Kerb comes down
  let laskub = 0, koidik = null;
  const noor = (dy) => { if (!koidik) { koidik = new T.Group(); G.mesh(G.cyl(.015, .015, 1, 5), G.mat(0xf0ead8), 0, .5, 0, koidik); G.scene.add(koidik); } koidik.position.copy(wp(...TORN, 2.7)); koidik.scale.y = Math.max(.1, dy - 2.7); };
  const alla = samm({
    id: 'alla',
    todo: () => kerbIse() ? 'ripud vetelpäästja torni kohal. saa kuidagi alla' : 'Kerb ripub vetelpäästja torni kohal. too ta alla',
    mark: () => M.nyyd || o().alla ? null : kerbIse() ? [P.p.x, P.p.y + 1.6, P.p.z, 'SINA'] : mk(...TORN, TORNY + 1.4, 'KERB'),
    start() { this.cont(); },
    cont() { alus(); laskub = 0; },
    tick(dt, t) {
      const x = o(); ara('dj'); F().djKuju(true); naita(0); const k = x.alla ? 1 : laskub, h = TORNY + (.1 - TORNY) * Math.max(0, k);
      if (kerbIse()) {
        if (x.alla) return;
        sobrad('torn', [[11.6, 19.8], [16.4, 19.6], [12.4, 18], [15.8, 17.6]], 0, (m, t) => { m.head.rotation.x = -.6; });
        const [u, v] = TORN, hh = h + Math.sin(t * 1.4) * .2; poos('ripub', kerbOhus, kaamera(() => [u + 5, v - 8, 4], () => [u, v, hh + .6]), [u, v - 3]); const [X, Z] = lin(u, v); P.p.set(X, W.ground(X, Z) + hh, Z); P.v.set(0, 0, 0); P.face = A() + PI; noor(hh);
      } else {
        sobrad('torn', [[11.6, 19.8], [16.4, 19.6], [12.4, 18], [15.8, 17.6]], 0, (m) => { m.head.rotation.x = -.6; }, kerb());
        // the picture steps back while pulling, so he is seen under the panel
        if (M.nyyd?.nimi == 'vahel') { poos('veab', tirib, kaamera(() => [TORN[0] + 8, TORN[1] - 12, 2.4], () => [TORN[0], TORN[1], 4.3]), koh()); { const [a, b] = lin(...TORN); P.face = Math.atan2(a - P.p.x, b - P.p.z); } } else if (M.hoiab && P.sc.k == 'veab') lahti();
        const g = kerb(); if (!g) return; const [X, Z] = lin(...TORN); if (!W.on(X, Z)) return;
        if (x.alla) { if (g.own?.koht != 'all') { M.vabaks(g); g.own = null; const [a, b] = lin(TORN[0] - 1.5, TORN[1] - 1); M.laval(g, { x: a, z: b, y: W.ground(a, b), face: A() + PI, pose: hoog }); g.own.koht = 'all'; } return; }
        if (g.own?.koht != 'ohus') kerbTaevas(1, t); g.ohk?.set(X, W.ground(X, Z) + h + Math.sin(t * 1.4) * .2, Z); noor(h);
      }
    },
    opts(l) {
      const x = o(); if (x.alla) return;
      const tee = () => { M.vahel({ nimi: kerbIse() ? 'SAA RASKEMAKS' : 'TÕMBA KERB ALLA', nupud: kerbIse() ? ['Siputa jalgu', 'Mõtle võlgadele'] : ['Tõmba nöörist', 'Hüüa Kerbi'], mitu: 14, teeb(k) { laskub = k * .9; G.fx('pick'); }, lopp() { x.alla = 1; laskub = 1; G.fx('hit'); koidik?.removeFromParent(); koidik = null; if (kerbIse()) { lahti(); paigale(TORN[0] - 1.5, TORN[1] - 3); } G.add(40, 'Kerb on jälle maa küljes'); M.jutt([['boge', 'retsept: kaks kivi taskusse, hommikul ja õhtul'], ['kerb', 'ma nägin sealt Kihnut. Kihnu nägi mind'], ['habe', 'pits. kohe'], ['euro', 'kes maksab. rup']]); } }); };
      if (kerbIse()) l.push(sop('sipu', 'Saa raskemaks', tee)); else if (lahi(...TORN, 5)) l.push(op('tomba', 'Tõmba Kerb alla', tee));
    },
    ok: () => o().alla == 1 && !M.nyyd && !M.raagib, skip() { o().alla = 1; M.lopp(); koidik?.removeFromParent(); koidik = null; lahti(); paigale(TORN[0] - 1.5, TORN[1] - 3); }
  });

  // ---------- 8. the shot after
  const BAAR = [28.6, 6.5];
  const pits = samm({
    id: 'pits',
    todo: () => G.who == 'habe' ? 'mine mere poolsesse letti. pits ei joo ennast ise' : 'mine mere poolsesse letti. Torja ootab pitsi',
    mark: () => o().pits ? null : mk(...BAAR, 2.4, 'PITS'),
    start() { this.cont(); },
    cont() { alus(); o().pits = 0; },
    tick() { koidik?.removeFromParent(); koidik = null; sobrad('baar', [[27.6, 4.6], [27.4, 8.4], [26.2, 5.6], [26.2, 7.6]], PI / 2, hoog); },
    opts(l) { const x = o(); if (!x.pits && lahi(...BAAR, 3.2)) l.push(op('pits', 'Tee pits', () => { x.pits = 1; G.fx('gulp'); G.S.drunk = Math.min(100, G.S.drunk + 8); G.puff(P.p.clone().setY(P.p.y + 1.5), 6, 0xdfeef4, { sp: .8, up: .6, s: .05 }); M.jutt(teistele([['habe', 'lõpuks ometi midagi kasulikku'], G.who == 'habe' ? null : ['P', 'kas te nägite mind ekraanil v'], ['vargas', 'jorr nägin. sul oli sai hamba vahel. 9 meetrit lai', 1], ['boge', 'selle näo vastu rohtu ei ole. ma vaatasin', 1], ['kerb', 'mind nägi ainult kajakas', 1], [dum(30.5, 6.5), 'DJ Liivakott küsis su numbrit. tal on arve']].filter(Boolean)), () => { x.pits = 2; }); })); },
    ok: () => o().pits == 2 && !M.raagib, skip() { o().pits = 2; }
  });

  return {
    id: 'parnu_lavale', nimi: 'Lavale!',
    sammud: [aed, kaabelS, duell, kanne, lava, hype, alla, pits],
    lopp() {
      lend = null; M.kinni(); kaart(false); naita(0); const f = F(); if (f) { f.djKuju(true); f.muusika(1); } kaabelAra(); lapidAra(); koidik?.removeFromParent(); koidik = null; inim = {}; P.kiirus = 1; G.varu.rahu = false;
      // never left up on the stage or in the air
      if (f && !P.car && !W.tuba && kaugus(0, 0) < 70) { const [u, v] = koh(), [X, Z] = [P.p.x, P.p.z]; if (W.on(X, Z) && (P.p.y > W.ground(X, Z) + .6 || u < -23.3)) paigale(u < -23.3 ? -22.4 : u, v); }
    }
  };
});
