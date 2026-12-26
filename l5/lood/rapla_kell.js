// "Kell lööb valel ajal": wake the sleeper, follow the shoe and the glass, catch the bell rope in its rhythm, untie the friend in the right order, lie to each person of the town, howl after Virsik.
// State: S.lugu.o = { kes: the one on the rope, mag: the sleeper, arkvel, king, tops, leitud, vaikne, k: {kapuuts, pael, rihm}, maas, v: wrong knots, u: {person: 1}, uv: {person: wrong lies}, ulg }. Games, rope, figures and the dog are made again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {});
  const OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' };
  const op = (id, l, fn) => G.op('kel:' + id, l, fn);
  // a friend's line: when that friend is the player, somebody else says it
  const muu = (k, t, t2) => { const ei = q => q == G.who || q == o().kes || !o().arkvel && q == o().mag; return !ei(k) ? [k, t] : t2 === 0 ? null : [['habe', 'vargas', 'kerb', 'boge', 'euro'].find(q => !ei(q)), t2 || t]; };
  // church metres (the frame of the place: +z to the road, +x south) to the world
  const A = -1.549, C = Math.cos(A), S = Math.sin(A), lin = (x, z) => [3655.8 + x * C + z * S, 46751.4 - x * S + z * C], maa = (x, z) => W.ground(...lin(x, z));
  const wp = (x, z, h = 0) => { const [X, Z] = lin(x, z); return V(X, W.ground(X, Z) + h, Z); }, naha = (x, z) => W.on(...lin(x, z));
  const kaugus = (x, z) => { const [X, Z] = lin(x, z); return Math.hypot(P.p.x - X, P.p.z - Z); }, lahi = (x, z, r) => !P.sc && !P.car && kaugus(x, z) < r, mk = (x, z, h, t) => { const [X, Z] = lin(x, z); return [X, (W.on(X, Z) ? W.ground(X, Z) : P.p.y) + h, Z, t]; };
  // the rope hangs down the north wall of the north tower: nobody at the gate sees who is on it
  const KOIS = [-11.9, -3.9], SEIS = [-13.4, -3.9], MAGAB = [2.6, 7.5], KING = [-2.6, 2], TOPS = [-11.8, 1.4];

  // ---------- props
  const mm = {}, mesh = (g, geo, c, x = 0, y = 0, z = 0) => G.mesh(geo, G.mat(c), x, y, z, g);
  const asi = (k, x, z, tee) => { if (!mm[k]) { if (!naha(x, z)) return null; const g = new T.Group(); tee(g); W.sulata(g); g.position.copy(wp(x, z)); g.rotation.y = A; if (k == 'king' || k == 'tops') g.scale.setScalar(2.6); G.scene.add(g); mm[k] = g; } return mm[k]; };
  const ara = k => { mm[k]?.removeFromParent(); delete mm[k]; };
  const kingA = () => asi('king', ...KING, g => { mesh(g, new T.BoxGeometry(.34, .035, .15), 0xf2efe6, 0, .018, 0); mesh(g, new T.SphereGeometry(.078, 10, 6, 0, 2 * PI, 0, PI * .5), 0xd8261c, .09, .035, 0).scale.set(1.25, 1, .95); mesh(g, new T.BoxGeometry(.2, .09, .145), 0xd8261c, -.07, .08, 0); mesh(g, new T.CylinderGeometry(.07, .074, .06, 10), 0xd8261c, -.1, .145, 0); mesh(g, new T.CylinderGeometry(.052, .052, .012, 10), 0x241811, -.1, .178, 0); for (const x of [0, .045, .09]) mesh(g, new T.BoxGeometry(.018, .012, .09), 0xf2efe6, x, .128 - x * .25, 0); });
  const topsA = () => asi('tops', ...TOPS, g => { mesh(g, new T.CylinderGeometry(.09, .065, .22, 8), 0xbfeaff, 0, .11, 0); mesh(g, new T.CylinderGeometry(.06, .06, .3, 8), 0x1fa83a, .25, .15, .05); mesh(g, new T.CylinderGeometry(.025, .025, .12, 6), 0x1fa83a, .25, .35, .05); });
  // the rope: from the belfry window down to a red grip; y moves with the bell
  const koisA = () => {
    if (mm.kois || !naha(...KOIS)) return mm.kois; const g = new T.Group(), [X, Z] = lin(...KOIS), y0 = maa(...KOIS), yla = V(...[0, 0, 0]); const [ux, uz] = lin(-10.45, -3.9); yla.set(ux, y0 + 21.6, uz);
    const n = new T.Group(), toru = G.mesh(new T.CylinderGeometry(.07, .07, 1, 6), G.mat(0xc8b184), 0, 0, 0, n), kahv = G.mesh(new T.CylinderGeometry(.14, .14, .7, 8), G.mat(0xa03c32), 0, 0, 0, g), tups = G.mesh(new T.SphereGeometry(.17, 8, 6), G.mat(0xc8b184), 0, 0, 0, g); g.add(n); G.scene.add(g);
    mm.kois = g; g.userData.sea = h => { const a = V(X, y0 + h, Z), d = yla.clone().sub(a), L = d.length(); toru.position.copy(a).addScaledVector(d, .5); toru.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); toru.scale.y = L; kahv.position.set(X, y0 + h - .2, Z); tups.position.set(X, y0 + h - .6, Z); }; g.userData.sea(3.2); return g;
  };
  // the three things that hold him
  const SOLM = { kapuuts: [0x2a6ab0, 1.62, 'kapuuts'], pael: [0xf4f2e8, .12, 'kingapael'], rihm: [0x6a3a1c, .98, 'püksirihm'] };
  const solmed = y => { const x = o(); for (const [k, [c, h]] of Object.entries(SOLM)) { if (!mm.kois || x.k?.[k]) { ara('s_' + k); continue; } const g = asi('s_' + k, -11.55, KOIS[1], g => { if (k == 'kapuuts') mesh(g, new T.SphereGeometry(.21, 10, 6, 0, 2 * PI, 0, PI * .5), c, 0, .03, 0); else { const q = mesh(g, new T.TorusGeometry(k == 'pael' ? .19 : .25, k == 'pael' ? .03 : .045, 6, 14), c); q.rotation.x = PI / 2; } mesh(g, new T.BoxGeometry(.36, k == 'rihm' ? .07 : .035, .05), c, -.18, k == 'kapuuts' ? .2 : 0, 0); }); if (g) g.position.y = maa(...KOIS) + y + (pilt > 0 ? 2.2 - h * 1.25 : h * 1.25); g.scale.setScalar(1.25); } };

  // a sign over somebody one has to find, seen over heads and things
  const margid = {}, mark = (k, t, x, y, z) => { if (!margid[k]) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#ffd23f'; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill(); q.fillStyle = '#241811'; q.font = `${t.length > 2 ? 52 : 80}px "Lilita One","Arial Black",sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, 64, 68); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const m = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: false })); m.scale.setScalar(.7); m.renderOrder = 20; G.scene.add(m); margid[k] = m; } margid[k].position.set(x, y + Math.sin(G.t * 2) * .08, z); }, margita = k => { margid[k]?.removeFromParent(); delete margid[k]; };

  // ---------- the friends: the one on the rope, the sleeper
  let korgus = 1.2, pilt = 0, tommatud = 0, loo = 0;
  const rippuma = () => { const g = G.ALL[o().kes], x = o(); if (!g || !naha(...KOIS)) return; if (g.own?.koht == 'nöör') return; if (g.own?.lm) M.vabaks(g); const [X, Z] = lin(-11.55, -3.9), y0 = maa(...KOIS); M.laval(g, { x: X, y: y0, z: Z, face: A - PI / 2, pose: (m, t) => {
    const x = o(), tagurpidi = pilt > 0, kl = Math.sin(t * 2.1) * .08; m.armL.rotation.set(-2.9 + Math.sin(t * 3) * .15, 0, .2); m.armR.rotation.set(tagurpidi ? -.3 : -2.9, 0, -.2); m.legL.rotation.x = Math.sin(t * 2.6) * .4; m.legR.rotation.x = -Math.sin(t * 2.6) * .4; m.head.rotation.z = x.vaikne ? .3 : Math.sin(t * 5) * .25;
    m.g.rotation.set(tagurpidi ? PI : 0, A - PI / 2 + Math.sin(t * .9) * (x.vaikne ? .5 : .2), kl); m.g.position.y = y0 + korgus + (tagurpidi ? 2.2 : 0); m.g.scale.setScalar(1.25); } }); g.own.koht = 'nöör'; };
  const magama = () => { const g = G.ALL[o().mag]; if (!g || !naha(...MAGAB) || g.own?.koht == 'magab') return; if (g.own?.lm) M.vabaks(g); const [X, Z] = lin(...MAGAB); M.laval(g, { x: X, z: Z, y: maa(...MAGAB), face: A + .8, pose: (m, t) => { M.lamab(m, t); m.g.scale.setScalar(1.3); } }); g.own.koht = 'magab'; };
  const vabaks = k => { const g = G.ALL[k]; if (g?.own?.lm) M.vabaks(g); margita('z'); };

  // ---------- the bell: it strikes until somebody has stopped it
  let lookT = 1, lookN = 13;
  const bimm = (v = .7) => { const [X, Z] = lin(-7.4, -3); if (G.varu.helid) G.varu.helid.mangi('kell', X, Z, v, { R: 190, dur: 5, f: (t, o, k) => k.kell(233, 4, .3, t, o) }); else { M.toon(196, 1.6, .09 * v, 'sine'); M.toon(466, 1, .05 * v, 'sine'); } };
  const helisema = dt => { if (o().vaikne || M.nyyd || kaugus(0, 0) > 120 || (lookT -= dt) > 0) return; lookT = 3.4; bimm(); lookN++; if (!M.raagib && lookN % 3 == 0) G.toast(`BIMM. see on ${lookN}. löök`); };

  // a game one has walked or flown away from closes itself
  let mangKoht = null;
  const eemal = () => { if (!M.nyyd) { mangKoht = null; return; } mangKoht ||= [P.p.x, P.p.z]; if (Math.hypot(P.p.x - mangKoht[0], P.p.z - mangKoht[1]) > 5) { M.lopp(); lase(); } };
  const tikk = (dt, t) => { M.tick(dt, t); if (!G.S.lugu || !o().kes) return; eemal(); helisema(dt); koisA(); if (!o().maas) { rippuma(); solmed(korgus); } if (o().tops && !o().maas && !M.nyyd && naha(...KOIS)) { const [X, Z] = lin(-11.9, -3.9); mark('k', 'ABI', X, maa(...KOIS) + korgus + 3.2, Z); } else margita('k'); };
  let kaartT = '', kaartA = 0; const kaartKinni = dt => { const t = document.getElementById('todoMain')?.textContent.replace(/\d+([:.,]\d+)*/g, ''); if (t != kaartT) { kaartT = t; kaartA = 3; } const q = document.getElementById('todo')?.classList; if ((kaartA -= dt) <= 0 && document.body.classList.contains('touch') && q?.contains('ise')) q.remove('open'); };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); kaartKinni(dt); q.tick?.(dt, t); }, mark: () => M.raagib ? null : q.mark(), opts(l) { if (M.opts(l)) return; const n = l.length; q.opts?.(l); if (M.raagib && l.length == n) l.push(op('edasi', 'Edasi', () => M.kiirusta())); }, ok: () => !M.nyyd && !M.raagib && q.ok() });

  // ---------- 1. somebody is missing
  const loe = samm({
    id: 'loe',
    todo: () => `kell lööb ja ${NIMI[o().kes]} on puudu. raputa ${OMA[o().mag]} üles, tema nägi midagi`,
    mark: () => M.nyyd || o().arkvel ? null : mk(...MAGAB, 1.8, NIMI[o().mag].toUpperCase() + ' magab'),
    start() { const x = o(), kes = ['euro', 'kerb', 'boge', 'vargas', 'habe'].find(k => k != G.who), mag = ['boge', 'vargas', 'kerb', 'euro', 'habe'].find(k => k != G.who && k != kes); Object.assign(x, { kes, mag, k: {}, u: {}, uv: {}, v: 0 }); this.cont(); G.toast('BIMM. BAMM. kell ei ole see kell', 'huge'); bimm(1); M.jutt([muu('habe', 'kell lööb. see ei ole tema aeg'), muu('boge', 'loeme pead. üks on puudu'), muu('vargas', `jorr ${NIMI[kes]} on puudu. ja õlu ka`, `${NIMI[kes]} on puudu`), muu('kerb', `${NIMI[mag]} nägi. ta magab murul`, `${NIMI[mag]} magab murul. tema nägi`)]); },
    cont() { G.varu.rahu = true; },
    tick() { if (!M.nyyd && M.hoiab) lase(); if (o().arkvel) return; magama(); const [X, Z] = lin(...MAGAB); if (naha(...MAGAB)) mark('z', 'ZZZ', X, maa(...MAGAB) + 2.5, Z); },
    opts(l) { if (o().arkvel || !lahi(...MAGAB, 2.6)) return; l.push(op('rapu', `Raputa ${OMA[o().mag]} üles`, () => { const [x, z] = MAGAB; vaatle([x + 1.5, z - .4], [x, z], [x - .4, z - 3.6, 2.5], [x, z, .3]); const q = M.vahel({ nimi: 'ÄRATA: raputa ja karju vaheldumisi', nupud: ['Raputa', 'Karju kõrva'], mitu: 10, teeb() { G.fx('hit'); if (Math.random() < .3) say(o().mag, pick(['mitte praegu, ma olen altaris', 'viis minutit veel', 'ema, ma olen juba riides']), 1.6); }, lopp() { lase(); o().arkvel = 1; vabaks(o().mag); G.fx('boing'); G.add(30, 'magaja on püsti, pooleldi'); M.jutt([[o().mag, 'ta ütles et kell on valesti'], [o().mag, 'läks parandama. ühe kingaga'], muu('habe', 'kus teine king on'), [o().mag, 'ukse ees. mina ei puutunud']]); } }), n = q.nupud; q.nupud = () => [...n(), ['Lase magada', () => { M.lopp(); lase(); }]]; })); },
    ok: () => !!o().arkvel, skip() { o().arkvel = 1; vabaks(o().mag); M.lopp(); lase(); }
  });

  // ---------- 2. the shoe, the glass, the rope
  const jalg = samm({
    id: 'jalg',
    todo: () => !o().king ? 'kiriku ukse ees vedeleb king. vaata seda' : !o().tops ? 'põhjatorni nurgas on klaas. sealtpoolt ta läks' : 'mine põhjatorni külje taha, seal liigub midagi',
    mark: () => !o().king ? mk(...KING, 1, 'KING') : !o().tops ? mk(...TOPS, 1, 'PITS') : mk(...SEIS, 2.2, 'NÖÖR'),
    start() { this.cont(); },
    cont() { G.varu.rahu = true; },
    tick() {
      const x = o(); if (x.king) ara('king'); else kingA(); if (x.tops) ara('tops'); else topsA();
      if (!x.leitud && !M.raagib && !P.sc && kaugus(...SEIS) < 4.5) { x.leitud = 1; x.king = x.tops = 1; G.fx('big'); G.toast('LEITUD. ta on nööri küljes', 'huge'); G.add(30, 'leidsid kellamehe'); say(x.kes, 'ma ei helista. ma ripun', 3); M.jutt([2.6, muu('vargas', 'jorr ta käib üles alla nagu lift', 'käib üles alla nagu lift'), [x.kes, 'iga kord kui ma alla jõuan, tõmbab üles tagasi'], muu('boge', 'haara nöörist siis, kui ta all on', 'haaran siis, kui ta all on')]); }
      if (!x.vaikne) korgus = .7 + (1 - Math.cos(G.t * 2.6)) * .75, mm.kois?.userData.sea(korgus + 2.7);
    },
    opts(l) {
      const x = o();
      if (!x.king && lahi(...KING, 2.2)) l.push(op('king', 'Korja king üles', () => { x.king = 1; G.fx('pick'); say('P', `${NIMI[x.kes]} king. soe ja süüdi`, 2.6); }));
      if (x.king && !x.tops && lahi(...TOPS, 2.2)) l.push(op('tops', 'Nuusuta pitsi', () => { x.tops = 1; G.fx('pick'); say('P', 'Vana Tallinn. ta läks torni poole julgelt', 2.8); }));
    },
    ok: () => !!o().leitud, skip() { Object.assign(o(), { king: 1, tops: 1, leitud: 1 }); }
  });

  // ---------- 3. stop the bell: grab the rope when it comes down
  let tomme = 0;
  const lase = () => { M.lase(); tagasi(); tomme = 0; };
  // a camera on the thing itself; lying phones get it beside the panel, standing ones under it
  const vaade = (a, b, f, yles = .15, alla) => (c, dt) => { c.position.copy(wp(a[0], a[1], a[2])); c.lookAt(wp(b[0], b[1], b[2])); const p = document.getElementById('lmP'); if (p && !p.hidden) c.aspect < 1 ? c.rotateX(yles) : alla ? c.rotateX(alla) : c.rotateY(innerHeight <= 500 ? .48 : .32); const v = c.aspect < 1 ? f[0] : f[1]; if (Math.abs(c.fov - v) > .1) { c.fov = v; c.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
  // the others step out of the picture while somebody hangs on a rope or sings with a dog
  const eest = () => { for (const g of G.crew) if (g !== G.ALL[o().kes] && !g.own) { M.peida(g); g.koht_kel = 1; } }, tagasi = () => { for (const g of G.crew) if (g.koht_kel) { g.koht_kel = 0; if (g.own === M.peidus) M.vabaks(g); } };
  const vaatle = (mina, tema, kaamera, sihik) => { const [X, Z] = lin(...mina), [tx, tz] = lin(...tema), y = maa(...mina); eest(); M.hold({ kel: 3, x: X, y, z: Z, face: Math.atan2(tx - X, tz - Z), vaade: vaade(kaamera, sihik, [62, 46], .2, .1) }, { out: [X, y, Z, Math.atan2(tx - X, tz - Z)] }); };
  const hoia = () => { const [X, Z] = lin(-13, -3.9), y = maa(-13, -3.9), [ux, uz] = lin(...SEIS); eest(); M.hold({ kel: 1, x: X, y, z: Z, face: A + PI / 2, pose: (m, t) => { const u = 1 - tomme; m.armL.rotation.set(-1.7 - u, 0, .1); m.armR.rotation.set(-1.7 - u, 0, -.1); m.g.position.y = y + Math.sin(Math.min(1, tomme) * PI) * .9; }, vaade: vaade([-16.6, -.6, 1.9], [-11.8, -3.9, 2.6], [72, 58], .2) }, { out: [ux, y, uz, A + PI / 2] }); };
  const kisu = () => {
    let t = 0, n = o().haarded || 0, mooda = 0, luk = 0, h = 1, loi = 0; hoia();
    M.alusta({ nimi: 'noor', joon: 1, get h() { return h; }, get luk() { return luk; }, tick(dt) {
      t += dt; if (luk > 0) luk -= dt; if (tomme > 0) tomme = Math.max(0, tomme - dt * 1.3);
      const amp = 1.7 * (1 - n * .14), w = 2.5 + n * .1; h = (1 - Math.cos(t * w)) / 2; korgus = .5 + h * amp; mm.kois?.userData.sea(korgus + 2.7);
      if (h < .08) { if (!loi) { loi = 1; bimm(.5); } } else loi = 0;
      const c = document.getElementById('lmP')?.getContext('2d'); if (!c) return; const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, K = (s, x, y, n, col = '#fff6df') => { c.font = `400 ${n}px "Lilita One","Arial Black",sans-serif`; c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y, 300); };
      const lai = mooda >= 3 ? .36 : .2; c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); R(20, 22, 26, 134, '#5b4a3a'); R(20, 156 - 134 * lai, 26, 134 * lai, '#5aa84a'); R(14, 150 - h * 128, 38, 10, '#ffd23f');
      K('HAARA KUI TA ON ALL', 205, 40, 22, '#ffd23f'); K(h < lai ? 'NÜÜD' : 'oota', 205, 92, 34, h < lai ? '#b8ff9a' : '#fff6df'); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(145 + i * 30, 136, 9, 0, 7); c.fillStyle = i < n ? '#5aa84a' : '#5b4a3a'; c.fill(); }
    }, nupud: () => [['Haara', () => {
      if (luk > 0) return; luk = .8; if (h < (mooda >= 3 ? .36 : .2) + .02) { n++; o().haarded = n; tomme = .6; G.fx('swing'); say(o().kes, ['AI', 'OI', 'tasa', 'peaaegu', 'jalad maas'][n - 1] || 'ok', 1.4); if (n >= 5) { M.lopp(); lase(); korgus = .8; mm.kois?.userData.sea(3.5); o().vaikne = 1; G.fx('pick'); G.add(80, 'Rapla sai une tagasi'); M.jutt([1, muu('habe', 'vaikus. ilus vaikus'), [o().kes, 'ma olen kinni. kapuuts, kingapael ja rihm'], muu('boge', 'lahti tuleb harutada. ja ettevaatlikult', 'harutame ta lahti')]); } } else { mooda++; tomme = 1; G.fx('hit'); say('P', pick(['AI mu õlg', 'nöör vedas mind', 'see oli vale hetk', 'ma lendasin korraks']), 1.8); if (mooda == 3) M.siis(1.4, () => say(o().kes, 'olgu, ma ripun aeglasemalt. proovi nüüd', 2.6)); }
    }], ['Lase lahti', () => { M.lopp(); lase(); }]] });
  };
  const noor = samm({
    id: 'noor',
    todo: () => M.nyyd ? 'haara nöörist siis, kui ta on all' : 'peata kell: mine nööri juurde ja haara',
    mark: () => M.nyyd ? null : mk(...SEIS, 2.2, 'NÖÖR'),
    start() { o().haarded = 0; this.cont(); },
    cont() { G.varu.rahu = true; tomme = 0; },
    tick() { if (!M.nyyd) { if (M.hoiab) lase(); korgus = .7 + (1 - Math.cos(G.t * 2.5)) * .75 * (1 - (o().haarded || 0) * .14); mm.kois?.userData.sea(korgus + 2.7); } },
    opts(l) { if (!o().vaikne && lahi(...SEIS, 3)) l.push(op('haara', 'Haara nöörist', kisu)); },
    ok: () => !!o().vaikne, skip() { o().vaikne = 1; M.lopp(); lase(); }
  });

  // ---------- 4. untie him: head first, belt last
  const JARG = ['kapuuts', 'pael', 'rihm'];
  const harutad = k => {
    const x = o(), oige = JARG.find(q => !x.k[q]); if (k != oige && x.v < 3) { x.v++; G.fx('hit'); if (k == 'rihm') { pilt = 4; say(x.kes, pick(['rihm ON see mis mind hoiab. nüüd ma olen tagurpidi', 'mu püksid läksid minema mõttes ja ma ka']), 3); M.siis(1.2, () => say('P', 'viimaseks. rihm jääb viimaseks', 2.4)); } else { say(x.kes, 'jalad vabad ja pea kapuutsis. ma ei näe midagi ja ripun', 3); M.siis(1.2, () => say('P', 'pea enne. muidu ta lämbub enda dressi sisse', 2.4)); } return; }
    x.k[k] = 1; G.fx('pick'); say(x.kes, { kapuuts: 'ma näen! ma näen Raplat! paneme kapuutsi tagasi', pael: 'mu teine king nutab', rihm: 'OOT MA KUKUN' }[k], 2.4);
    if (JARG.every(q => x.k[q])) maha(); G.save();
  };
  const maha = () => { const x = o(); x.maas = 1; pilt = 0; korgus = 0; for (const q of JARG) ara('s_' + q); vabaks(x.kes); G.fx('smash'); G.puff(wp(-11.6, -3.9, .3), 20, 0xb9ab92, { sp: 2, up: 2, s: .1 }); G.add(60, 'kellamees on maa peal'); M.jutt([1, [x.kes, 'ma helistasin Raplale tere öelda'], muu('habe', 'sa helistasid kolmteist korda'), muu('euro', 'kellamehe palk on null. sina oled ülemakstud'), muu('kerb', 'värava juures on rahvas. ja nad on riides nagu kaklus', 'värava juures on rahvas')]); };
  const lahti = samm({
    id: 'lahti',
    todo: () => `harutage ta lahti: ${JARG.filter(q => o().k?.[q]).length}/3`,
    mark: () => mk(...SEIS, 2.2, NIMI[o().kes].toUpperCase()),
    start() { this.cont(); },
    cont() { G.varu.rahu = true; pilt = 0; },
    tick(dt) { if (o().maas) return; if (pilt > 0) pilt -= dt; korgus = 1.3; mm.kois?.userData.sea(4); },
    opts(l) { const x = o(); if (x.maas || !lahi(...SEIS, 3)) return; for (const q of ['rihm', 'kapuuts', 'pael']) if (!x.k[q]) l.push(op(q, 'Päästa ' + SOLM[q][2], () => harutad(q))); },
    ok: () => !!o().maas, skip() { o().k = { kapuuts: 1, pael: 1, rihm: 1 }; o().maas = 1; vabaks(o().kes); }
  });

  // ---------- 5. the town wants to know
  const VALE = { kell: ['Äratuskell', 'see oli teie äratuskell. ise tellisite, me toome kohale'], suvi: ['Suveaeg', 'uus suveaeg. nüüd on ööpäevas üks tund rohkem'], koor: ['Koerte koor', 'see oli koorilaul koertele. esimene proov on tasuta'], oppus: ['Õppus', 'tuletõrje õppus. te tulite välja, palju õnne, te jäite ellu'] };
  const RAHVAS = [
    ['signe', 'hommikumantlis Signe', 'Signega', [-6, 8.5], { top: 0xd88aa8, female: 1, age: 47, hairStyle: 'bun' }, 'kell kuus on mul vahetus. kes mind üles ajas', 'kell', 'ah jaa, ma panin ta ise. kell kolm. kuldne'],
    ['arvi', 'pensionär Arvi', 'Arviga', [4.8, 10.5], { top: 0x6a6a58, age: 74, glasses: 1, hairStyle: 'bald' }, 'ma lugesin. kolmteist lööki. mis aeg see on', 'suvi', 'Brüsseli värk. teadsin. kirjutan kohe lehte'],
    ['maie', 'taksiga Maie', 'Maiega', [-3.6, 13], { top: 0x2f7a5a, female: 1, age: 58, hair: 0x9a4a2a }, 'mu taks ulub siiamaani. kes selle kinni maksab', 'koor', 'no tal on hääl küll. ma toon ta neljapäeval'],
    ['toivo', 'vallaametnik Toivo', 'Toivoga', [7.4, 7], { top: 0x2c3a68, age: 41, belly: 1.3, glasses: 1 }, 'mul on vaja protokolli. kelle loal see toimus', 'oppus', 'õppus. väga hea. panen linnukese kirja']];
  let inim = {};
  const rahvas = () => { for (const [k, nimi, , [x, z], look] of RAHVAS) { if (inim[k] || !naha(x, z)) continue; const [X, Z] = lin(x, z); inim[k] = M.inimene({ x: X, z: Z, y: maa(x, z), nimi, look, a: A + PI }); } };
  const rahvasAra = () => { for (const [k, q] of Object.entries(inim)) { M.rahvasAra(q); margita(k); } inim = {}; };
  let vaatab = 0;
  // ---------- Virsik comes to see; howls when the story says
  let ulu = 0, uluT = 5;
  const KOER = [.5, 9.5], juhib = (dt, t, d) => { if (!naha(...KOER)) return; const p = wp(...KOER); d.f = null; d.g.visible = true; d.lebo = 0; d.p.copy(p); d.sp = 0; d.face = A; d.poos = ulu > 0 ? 'haugub' : 'istub'; };
  const koer = () => { const q = G.varu.virsik; if (!q) return; q.tooma(); if (q.o.juhib !== juhib) q.juhi(juhib); };
  const koerAra = () => { const q = G.varu.virsik; if (q?.o?.juhib === juhib) { q.juhi(null); q.o.sp = 0; if (q.s.st == 'kodus') q.o.g.visible = false; else q.juurde(); } };
  const auu = pikk => { const d = G.varu.virsik?.o, l = pikk ? 1.1 : .25; ulu = l; M.toon(pikk ? 420 : 560, l, .13, 'sawtooth', 0, pikk ? 720 : 480); if (d) G.say({ g: d.g, p: d.p, jutt: 1 }, pikk ? 'AUUUUUUU' : 'au', pikk ? 1.2 : .6, .8); };
  const kysi = q => {
    const [k, nimi, , , , mure, oige] = q, i = RAHVAS.indexOf(q), x = o(); let c = null;
    const teised = Object.keys(VALE).filter(v => v != oige).slice(i % 3, i % 3 + 2), valik = (x.uv[k] || 0) >= 2 ? [oige] : [oige, ...teised].sort((a, b) => Object.keys(VALE).indexOf(a) - Object.keys(VALE).indexOf(b));
    { const [x, z] = q[3]; vaatab = 0; vaatle([x + 1.2, z - .9], [x, z], [x - .3, z - 3.5, 1.9], [x, z, 1.1]); }
    M.alusta({ nimi: 'vale', joon: 1, oige: valik.indexOf(oige), tick() { c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.fillStyle = '#ffd23f'; c.font = '400 20px "Lilita One","Arial Black",sans-serif'; c.fillText(nimi.toUpperCase(), 180, 34, 340); c.fillStyle = '#fff6df'; c.font = '700 18px "PT Sans",Arial,sans-serif'; const s = mure.split('. '); s.forEach((r, j) => c.fillText(r, 180, 76 + j * 26, 340)); c.fillStyle = '#c8b8a0'; c.font = '700 14px "PT Sans",Arial,sans-serif'; c.fillText('mis vale sa talle paned?', 180, 148); },
      nupud: () => [...valik.map(v => [VALE[v][0], () => { M.lopp(); vaatab = 3.4; say('P', VALE[v][1], 3); if (v != oige) { x.uv[k] = (x.uv[k] || 0) + 1; M.siis(2.6, () => { G.fx('hit'); say(inim[k], pick(['mis jama. ma ei ole loll, ma olen Raplast', 'see ei puutu minusse üldse', 'proovi uuesti, aga näoga mis usub']), 2.6); }); return; } x.u[k] = 1; G.save(); M.siis(2.6, () => { say(inim[k], q[7], 2.8); G.fx('pick'); G.add(25, 'üks usub'); }); }]), ['Astu eemale', () => { M.lopp(); lase(); }]] });
  };
  const jargmine = () => RAHVAS.filter(q => !o().u?.[q[0]]).sort((a, b) => kaugus(...a[3]) - kaugus(...b[3]))[0];
  const uks = samm({
    id: 'rahvas',
    todo: () => `igaühele oma vale: ${RAHVAS.filter(q => o().u?.[q[0]]).length}/4 usub`,
    mark: () => { const q = M.nyyd ? null : jargmine(); return q ? mk(...q[3], 2.3, q[1]) : null; },
    start() { this.cont(); G.toast('RAPLA TULI VAATAMA. neil on küsimused ja sussid', 'huge'); M.jutt([muu('habe', 'ainult ära ütle tõtt'), muu('vargas', 'jorr ma ütlen et sõin saia', 'ma ütleks et sõin saia'), muu('boge', 'kuula enne mis neil viga on, siis valeta')]); },
    cont() { G.varu.rahu = true; uluT = 4; },
    tick(dt) { rahvas(); for (const [k, , , [x, z]] of RAHVAS) { if (o().u?.[k] || !inim[k] || M.nyyd) margita(k); else mark(k, '?!', inim[k].p.x, inim[k].p.y + 2.4, inim[k].p.z); } if (M.hoiab && !M.nyyd && (vaatab -= dt) <= 0) lase(); koer(); ulu = Math.max(0, ulu - dt); if ((uluT -= dt) < 0 && kaugus(...KOER) < 30 && !M.nyyd && !M.raagib) { uluT = 9; auu(true); } },
    opts(l) { if (M.raagib) return; for (const q of RAHVAS) if (!o().u[q[0]] && lahi(...q[3], 2.4)) l.push(op('raagi', 'Räägi ' + q[2], () => kysi(q))); },
    ok: () => RAHVAS.every(q => o().u?.[q[0]]), skip() { o().u = { signe: 1, arvi: 1, maie: 1, toivo: 1 }; M.lopp(); lase(); }
  });

  // ---------- 6. howl after the dog, the same way
  const LAUL = [[1, 0], [0, 1, 1], [1, 0, 0, 1]];
  const duett = () => {
    let r = o().voor || 0, i = 0, t = 1.4, kord = 0, kuula = 1, c = null, vead = 0;
    const uuesti = (s = 1) => { kuula = 1; i = 0; kord = 0; t = s; };
    { const [X, Z] = lin(-1.1, 10.4), [ux, uz] = lin(.5, 12); eest(); M.hold({ kel: 2, x: X, y: maa(-1.1, 10.4), z: Z, face: A + PI * .65, vaade: vaade([2.9, 13.5, 1.5], [-.3, 9.9, .7], [68, 50], .07, .17) }, { out: [ux, maa(.5, 12), uz, A + PI] }); }
    M.alusta({ nimi: 'duett', joon: 1, get kuula() { return kuula; }, get jargmine() { return LAUL[r][i]; }, tick(dt) {
      if (kuula && (t -= dt) <= 0) { if (i < LAUL[r].length) { auu(!!LAUL[r][i]); t = LAUL[r][i] ? 1.6 : .9; i++; } else { kuula = 0; i = 0; } }
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.fillStyle = '#ffd23f'; c.font = '400 20px "Lilita One","Arial Black",sans-serif'; c.fillText(`VOOR ${r + 1}/3: ${kuula ? 'Virsik laulab' : 'sinu kord'}`, 180, 34, 340);
      const L = LAUL[r], n = kuula ? i : kord, lai = (q, j) => j < n ? q ? 74 : 34 : 46; let x = 180 - L.reduce((s, q, j) => s + lai(q, j) + 10, -10) / 2; L.forEach((q, j) => { const w = lai(q, j); c.fillStyle = j < n ? (kuula ? '#ffd23f' : '#5aa84a') : '#5b4a3a'; c.fillRect(x, 70, w, 30); if (j >= n) { c.fillStyle = '#c8b8a0'; c.fillText('?', x + w / 2, 92); } x += w + 10; }); c.fillStyle = '#fff6df'; c.font = '700 16px "PT Sans",Arial,sans-serif'; c.fillText(kuula ? 'kuula ja jäta meelde: lühike või pikk' : 'ulu täpselt nagu koer', 180, 138, 340);
    }, nupud: () => kuula ? [['Sega vahele', () => say('P', 'oota, ta pole lõpetanud', 1.6)]] : [...[['Lühike au', 0], ['Pikk auuuu', 1]].map(([l, p]) => [l, () => {
      M.toon(p ? 220 : 300, p ? .8 : .2, .11, 'sawtooth', 0, p ? 330 : 240); say('P', p ? 'AUUUUU' : 'au', p ? 1 : .6);
      if (p != LAUL[r][kord] && vead < 3) { vead++; G.fx('hit'); say(G.who == 'habe' ? 'boge' : 'habe', pick(['Virsik vaatab sind nagu võõrast', 'see oli kass', 'koer häbeneb su pärast']), 2.2); return uuesti(2.2); }
      if (++kord < LAUL[r].length) return; G.fx('pick'); o().voor = ++r; G.add(20, pick(['koer võttis su kampa', 'duett'])); if (r >= 3) { M.lopp(); lase(); o().ulg = 1; bimm(.6); M.jutt([1.4, ['P', 'see oli üks löök. üksainus. nöör on vaba'], muu('habe', `see oli ${NIMI[o().mag]}. ta jäi köie peale magama`, 'keegi jäi köie peale magama'), muu('boge', 'las magab. ärme enam ärata'), muu('euro', 'lähme enne kui õpetaja arve esitab')]); return; } uuesti(1.6); }]), ['Lõpeta', () => { M.lopp(); lase(); }]] });
  };
  const ulg = samm({
    id: 'ulg',
    todo: () => 'Virsik ulub endiselt. ulu talle vastu, muidu tuleb rahvas tagasi',
    mark: () => M.nyyd || o().ulg ? null : mk(...KOER, 1.6, 'Virsik'),
    start() { o().voor = 0; this.cont(); auu(true); M.jutt([muu('habe', 'Virsik ei lõpeta enne kui keegi vastu ulub'), ['P', 'miks mina'], muu('habe', 'sa oled juba häälestatud', 0)]); },
    cont() { G.varu.rahu = true; uluT = 4; },
    tick(dt) { for (const q of RAHVAS) margita(q[0]); koer(); ulu = Math.max(0, ulu - dt); if (!M.nyyd && M.hoiab) lase(); if (!M.nyyd && !M.raagib && (uluT -= dt) < 0 && !o().ulg && kaugus(...KOER) < 30) { uluT = 7; auu(true); } },
    opts(l) { if (!o().ulg && !M.raagib && lahi(...KOER, 3)) l.push(op('ulu', 'Ulu koos Virsikuga', duett)); },
    ok: () => !!o().ulg, skip() { o().ulg = 1; M.lopp(); lase(); }
  });

  return {
    id: 'rapla_kell', nimi: 'Kell lööb valel ajal',
    sammud: [loe, jalg, noor, lahti, uks, ulg],
    lopp() { tagasi(); M.kinni(); koerAra(); rahvasAra(); margita('z'); margita('k'); G.varu.rahu = false; for (const k of Object.keys(mm)) ara(k); }
  };
});
