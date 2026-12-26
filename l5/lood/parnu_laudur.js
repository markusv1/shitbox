// "Laudur läbi turva": an honest try, a plaster cast (walk without clinking), a crate as a twin belly with Boge as midwife, a speaker full of bottles walked in on the beat, bottles thrown over the fence, and the guards who drank the rest.
// S.lugu.o: f phase of the step, n steps walked, v fails of the step, k clinks, konf bottles the guards got, c caught throws, m missed ones, D distance of the catcher, s the guards are drunk. A running game is never saved: its button is there again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, P, V, clamp, pick } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {});
  const X = -13064, Z = 117479, A = -.405, C = Math.cos(A), Si = Math.sin(A);
  // metres of the festival (+z to the sea, the gate at 0, -32) into the city
  const xz = (x, z) => [X + x * C + z * Si, Z - x * Si + z * C], w = (x, z, h = 0) => { const [u, v] = xz(x, z); return [u, G.W.ground(u, v) + h, v]; };
  const kaugus = (x, z) => { const [u, v] = xz(x, z); return Math.hypot(P.p.x - u, P.p.z - v); }, mark = (x, z, nimi) => [...w(x, z, 2.3), nimi, 30]; // 30: no floating label close by, it lies on the bars of a phone held sideways
  const op = (id, l, fn) => G.op('plaud:' + id, l, fn), F = () => G.varu.festival;
  const KAST = [-9.5, -38], uus = (k, l) => { const q = uus[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const amm = () => 'boge', ema = () => G.who == 'boge' ? 'kerb' : 'P', viskaja = () => G.who == 'vargas' ? 'euro' : 'vargas';

  // ---------- own things
  const kuubik = (g, w, h, d, c, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c), x, y, z, g);
  const pudel = (g, x, y, z) => { G.mesh(G.cyl(.04, .04, .18, 8), G.mat(0xdfeff2), x, y, z, g); G.mesh(G.cyl(.016, .03, .07, 6), G.mat(0xdfeff2), x, y + .12, z, g); G.mesh(G.cyl(.019, .019, .03, 6), G.mat(0xd8302c), x, y + .17, z, g); G.mesh(G.cyl(.041, .041, .07, 8), G.mat(0xd8302c), x, y, z, g); return g; };
  G.item.plaud_pudel = { n: 'Lauduri pudel', jaab: 1, make: () => pudel(new T.Group(), 0, .05, 0) };

  // ---------- the crate outside, the two guards with arms of their own (the place's ones are hidden)
  let kast = null, turvad = null, kips = null, koht = null, kolar = null, lend = null, joodud = [], klirrT = 0;
  function kastm() { if (kast) return; const g = kast = new T.Group(); kuubik(g, .8, .08, .55, 0x9a6a3a, 0, .04, 0); for (const [x, z, a, b] of [[-.39, 0, .04, .55], [.39, 0, .04, .55], [0, -.26, .8, .04], [0, .26, .8, .04]]) kuubik(g, a, .26, b, 0x9a6a3a, x, .17, z); for (let i = 0; i < 8; i++) pudel(g, -.27 + (i % 4) * .18, .2, -.11 + (i / 4 | 0) * .22); G.W.sulata?.(g); g.position.set(...w(...KAST)); g.rotation.y = A + .3; G.scene.add(g); }
  const VALVUR = [['turvamees Tümps', [-2.1, -31], { hairStyle: 'bald', beard: true, belly: 1.4, muscle: 1, height: 1.08 }], ['turvamees Aili', [2.1, -31], { woman: true, hairStyle: 'bun', belly: .2, height: .97 }]];
  function valvurid() {
    F()?.valvurid(false); if (turvad) return;
    turvad = VALVUR.map(([nimi, q, look]) => { const m = G.build(look, m => { G.top(m, 0x1c1c20, { long: 1, big: !look.woman }); G.pants(m, 0x26262c); kuubik(m.torso, .22, .09, .02, 0xf2d23a, 0, .38, .27); }), p = V(...w(...q)); m.g.visible = true; return { nimi, m, p, koht: q, joob: 0, jutt: 1, pudel: null }; });
  }
  const tumps = () => turvad?.[0] || P, aili = () => turvad?.[1] || P;
  // the guards stand elsewhere for a game, to be in the picture; nothing: back to the posts
  const paiguta = siin => (turvad || []).forEach((q, i) => { q.siin = siin?.[i]; q.p.set(...w(...(q.siin || q.koht))); });
  function joob(q) { if (!q?.m) return; if (!q.pudel) { q.pudel = pudel(new T.Group(), 0, -.02, .03); q.m.hand.add(q.pudel); } q.joob = 3.2; G.fx('gulp'); G.hiljem(1.2, () => G.fx('gulp')); }
  function konfiskeeri(q = tumps(), n = 1) { o().konf = (o().konf || 0) + n; joob(q); G.add(-5, 'turva sai pudeli'); }
  function valvurPilt(dt, t) {
    for (const q of turvad || []) { const m = q.m, purjus = o().s; G.pose(m, t, 0); m.g.position.copy(q.p); m.g.rotation.set(0, A + (q.siin ? q.siin[2] : purjus ? 0 : PI) + (purjus ? Math.sin(t * .8 + q.koht[0]) * .5 : 0), purjus ? Math.sin(t * 1.3 + q.koht[0]) * .14 : 0); m.g.visible = true;
      if (q.pudel) { const k = q.joob > 0 ? clamp((3.2 - q.joob) * 3, 0, 1) * clamp(q.joob * 3, 0, 1) : purjus ? .5 + Math.sin(t * .7 + q.koht[0]) * .5 : 0; q.joob -= dt; m.armR.rotation.set(-.3 - 1.45 * k, 0, .5 * k); m.armR.userData.k.rotation.x = -.6 - .75 * k; q.pudel.rotation.x = .1 - k * .3; m.head.rotation.x = -.42 * k; } }
  }
  // the cast on both legs, with bottle necks looking out of the top
  function kipsi() { const m = G.ALL[G.who].m; if (kips?.m === m) return; kipsmaha(); const l = [m.legL, m.legR].flatMap((j, i) => { const a = new T.Group(), b = new T.Group(); G.mesh(G.cyl(.14, .125, .34, 10), G.mat(0xf1eee2), 0, -.24, 0, a); for (const x of [-.05, .06]) { G.mesh(G.cyl(.018, .028, .09, 6), G.mat(0xdfeff2), x, -.05, .11, a); G.mesh(G.cyl(.02, .02, .03, 6), G.mat(0xd8302c), x, .005, .11, a); } G.mesh(G.cyl(.15, .17, .4, 10), G.mat(0xf1eee2), 0, -.21, .02, b); kuubik(b, .2, .11, .32, 0xf1eee2, 0, -.39, .07); if (!i) kuubik(b, .09, .09, .01, 0x3a6ac0, 0, -.18, .185); j.add(a); j.userData.k.add(b); return [a, b]; }); kips = { m, l }; }
  const kipsmaha = () => { kips?.l.forEach(g => g.removeFromParent()); kips = null; };
  // the belly: a crate under a shirt. k 0..1, how high it sits
  function koht_(keha, k) { const m = G.ALL[keha].m; if (koht?.m !== m) { kohtmaha(); const g = new T.Group(), s = G.mesh(G.sph(.27), G.mat(0xd85a8a), 0, 0, 0, g); s.scale.set(1.05, .95, .95); kuubik(g, .36, .24, .2, 0xd85a8a, 0, -.02, .12); G.mesh(G.cyl(.02, .03, .1, 6), G.mat(0xdfeff2), .12, .2, .2, g).rotation.x = .7; G.mesh(G.cyl(.022, .022, .03, 6), G.mat(0xd8302c), .12, .24, .25, g); m.torso.add(g); koht = { m, g }; } koht.g.position.set(0, -.12 + k * .34, .24); }
  const kohtmaha = () => { koht?.g.removeFromParent(); koht = null; };
  function kolari() { const m = G.ALL[G.who].m; if (kolar?.m === m) return; kolarmaha(); const g = new T.Group(); kuubik(g, .52, .34, .24, 0x17171b, 0, 0, 0); for (const x of [-.13, .13]) { G.mesh(G.cyl(.1, .1, .03, 12), G.mat(0x8a9098), x, 0, .13, g).rotation.x = PI / 2; G.mesh(G.cyl(.04, .04, .04, 8), G.mat(0x17171b), x, 0, .14, g).rotation.x = PI / 2; } G.mesh(G.cyl(.016, .026, .08, 6), G.mat(0xdfeff2), .18, .2, 0, g); G.mesh(G.cyl(.02, .02, .025, 6), G.mat(0xd8302c), .18, .25, 0, g); g.position.set(.2, .62, .1); g.rotation.z = -.15; m.torso.add(g); kolar = { m, g }; }
  const kolarmaha = () => { kolar?.g.removeFromParent(); kolar = null; };

  // ---------- the panel of my own games, on the one the kit opens (360 x 170)
  const FONT = '"Lilita One","Arial Black",sans-serif', leht = () => document.getElementById('lmP').getContext('2d');
  const kiri = (g, t, x, y, s, c = '#fff6df', al = 'center') => { g.font = `400 ${s}px ${FONT}`; const l = g.measureText(t).width; if (l > 340) g.font = `400 ${(s * 340 / l).toFixed(1)}px ${FONT}`; g.textAlign = al; g.fillStyle = c; g.fillText(t, x, y); }, kast_ = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, taust = (nimi) => { const g = leht(); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.beginPath(); g.roundRect ? g.roundRect(0, 0, 360, 170, 9) : g.rect(0, 0, 360, 170); g.fill(); kiri(g, nimi, 180, 26, 19, '#ffd23f'); return g; };
  const klirr = () => { klirrT = 1; M.toon(1900, .09, .08, 'square'); M.toon(2500, .12, .07, 'triangle', .05); M.toon(1500, .2, .07, 'triangle', .11); };
  // the camera follows from the side and behind
  const jalgi = (dx, dz, h = 2.4) => cam => { const k = P.p.x - X, l = P.p.z - Z, lx = k * C - l * Si, lz = k * Si + l * C, [u, v] = xz(lx + dx, lz + dz), [a, b] = xz(lx, lz + .3), q = cam.aspect < 1 ? 70 : 52; cam.position.set(u, P.p.y + h, v); cam.lookAt(a, P.p.y + 1.1, b); cam.rotateX(.07); cam.rotateZ(Math.sin(performance.now() / 1000) * M.purju() * .05); if (Math.abs(cam.fov - q) > .05) { cam.fov = q; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
  const seisa = (x, z, face, pose, vaade, eye = 1.5) => { const [u, y, v] = w(x, z), out = P.sc?.out || (() => { const q = w(x, z - 1.2); return [q[0], q[1], q[2], A]; })(); return M.hold({ x: u, y, z: v, face: A + face, eye, pose, vaade }, { out }); };
  const lahti = () => { M.lopp(); M.lase(); for (const g of G.crew || []) M.vabaks(g); paiguta(); }, eest = (...jaab) => { for (const g of G.crew || []) if (!jaab.includes(g.id)) M.peida(g); };

  // ---------- the guard at the gate speaks, then something follows. Started again after "Jätka" because the phase is saved
  // the one who talks has to be seen: the camera turns to the gate
  const vaata = () => { const [u, v] = xz(0, -31.6); if (Math.hypot(u - P.p.x, v - P.p.z) > 1.5) G.cv.yaw = P.face = Math.atan2(u - P.p.x, v - P.p.z); };
  const VARAV = [0, -31.6], jutuks = (f, lines, fn, kus = VARAV) => { const siin = () => kaugus(...kus) < 9; if (o().f == f && !M.raagib && !M.nyyd && siin()) { if (kus === VARAV) vaata(); M.jutt(lines(), () => { if (o().f == f && siin()) fn(); }); } };
  // nobody walks in through the gate before a trick has worked
  let enne = null;
  const tagasi = id => { const dx = P.p.x - X, dz = P.p.z - Z, x = dx * C - dz * Si, z = dx * Si + dz * C, lubatud = id == 'pidu' || id != 'ausalt' && /^(sees|valmis)$/.test(o().f); if (P.sc || P.car) return void (enne = null); if (!lubatud && enne && enne[1] <= -32 && z > -32 && Math.abs(x) < 2.8 && Math.hypot(x - enne[0], z - enne[1]) < 1.5) { P.p.set(...w(x, -33)); P.v.set(0, 0, 0); G.cv.yaw = P.face = A + PI; say(tumps(), uus('tagasi', ['kuhu. käepael', 'tagasi. jalad ka', 'niisama ei saa. mõtle midagi lollimat', 'sinu nägu ei ole pilet']), 2.4); enne = null; return; } enne = [x, z]; };
  const alusta = () => { Object.assign(o(), { f: '', n: 0, v: 0, k: 0 }); }, pilt = (dt, t) => { M.tick(dt, t); if (!F()) return; G.varu.kellSeis = true; if (G.kell < 9 || G.kell > 16) G.kell = 14; /* a day of a festival, not the dark */ kastm(); valvurid(); valvurPilt(dt, t); klirrT -= dt; };
  const samm = (id, q) => ({ id, start() { alusta(); kipsmaha(); kohtmaha(); kolarmaha(); P.kiirus = 1; q.start?.(); }, cont() { lahti(); q.cont?.(); }, todo: q.todo, mark: () => M.nyyd || P.sc ? null : q.mark() || (/^(konf|vahele|sees|lopp)$/.test(o().f) ? mark(...VARAV, 'turva') : null), tick(dt, t) { pilt(dt, t); tagasi(id); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) { if (M.nyyd?.nimi == 'vise') for (const b of l) if (b.id == 'lm:g0') b.kohe = 1; /* lock and throw are two presses in a row */ return; } if (!M.raagib && !P.sc) q.opts?.(l); }, ok: q.ok || (() => o().f == 'valmis' && !M.raagib && !M.nyyd) });
  const votaKast = (l, id, nimi, fn) => { if (kaugus(...KAST) < 3) l.push(op(id, nimi, fn)); };

  // ========== 1: honestly
  const ausalt = samm('ausalt', {
    start() { M.jutt([['habe', 'kakskend eurot pudel seal sees. ma ei maksa'], ['euro', 'meil on terve kast. viieteist euro eest, rup'], ['boge', 'turvad võtavad ära'], ['vargas', 'proovime ausalt. ühe pudeliga, jorr'], ['kerb', 'ausus on mul alati hästi läinud. ei ole']]); },
    todo: () => !o().f ? 'võta kastist pudel' : o().f == 'kaes' ? 'kõnni pudeliga väravast sisse. ausalt' : 'vaata kuidas turva joob su pudelit',
    mark: () => !o().f ? mark(...KAST, 'kast') : o().f == 'kaes' ? mark(0, -32.6, 'värav') : null,
    tick() {
      if (o().f == 'kaes' && G.S.hand != 'plaud_pudel') G.setHand('plaud_pudel');
      jutuks('konf', () => [[tumps(), 'mis see on'], ['P', 'silmatilgad'], [tumps(), 'pool liitrit silmatilku'], ['P', 'suured silmad'], () => { if (!o().konf) konfiskeeri(tumps()); say(tumps(), 'konfiskeeritud', 2); }, 2.6, [tumps(), 'ahh. kontrollisin. oli Laudur'], [aili(), 'jäta mulle ka'], ['boge', 'nii ei lähe. vaja on lollimat plaani'], ['habe', 'mul on lollimaid terve pea täis']], () => { o().f = 'valmis'; });
    },
    opts(l) { const s = o(); if (!s.f) votaKast(l, 'vota', 'Võta pudel kastist', () => { s.f = 'kaes'; G.setHand('plaud_pudel'); G.fx('pick'); }); else if (s.f == 'kaes' && kaugus(0, -32.6) < 3.5) l.push(op('aus', 'Kõnni väravast sisse', () => { G.setHand(null); s.f = 'konf'; })); }
  });

  // ========== 2: the plaster cast
  const SAMME = 10, KIPSZ = -37.5;
  function konnik() {
    const s = o(), kergem = Math.min(2, s.v); let t = 0, jalg = 0, luk = 0, nq = 0, faas = 0; const la = () => .15 + .06 * kergem - M.purju() * .03, x = () => Math.sin(t * (2.3 - kergem * .35)) * .47;
    const siht = () => KIPSZ + s.n * 1.05;
    eest();
    seisa(0, siht(), 0, (m, tt) => { const k = Math.max(0, nq); for (const [j, i] of [[m.legL, 0], [m.legR, 1]]) { j.rotation.set(faas == i ? -.45 * Math.sin(k * PI) : 0, 0, (i ? .05 : -.05)); j.userData.k.rotation.x = 0; } m.torso.rotation.z = (faas ? -1 : 1) * Math.sin(k * PI) * .16; m.armL.rotation.set(0, 0, .5); m.armR.rotation.set(0, 0, -.5); if (klirrT > 0) m.torso.rotation.x = Math.sin(tt * 30) * .05; }, jalgi(-3.2, -5));
    const astu = i => { if (luk > 0) return; const vale = i != jalg, ok = !vale && Math.abs(x()) < la() + .02; luk = .55; if (vale) { klirr(); say('P', uus('vale', ['see jalg just käis', 'kips ei hüppa', 'kumb mul vasak on']), 1.8); s.k++; } else { jalg = 1 - jalg; faas = i; nq = 1; s.n++; const q = w(0, siht()); Object.assign(P.sc, { z: q[2], x: q[0], y: q[1] }); if (ok) M.toon(150, .12, .1); else { klirr(); s.k++; say('P', uus('kl', ['see oli mu luu', 'jalg heliseb, see on normaalne', 'kips on täna kõlav', 'ma ei kuulnud midagi']), 1.8); } if (s.n == 6) say(aili(), 'miks sul põlv ei käi', 2.6); if (s.n == 7) say(amm(), 'mõlemad jalad. rattaga. tigu sõitis otsa', 3); }
      if (s.k >= 3 && s.v < 3) { s.v++; s.k = 0; s.n = 0; lahti(); konfiskeeri(aili()); s.f = 'vahele'; } else if (s.n >= SAMME) { lahti(); P.p.set(...w(0, KIPSZ + SAMME * 1.05)); s.f = 'sees'; G.add(60, 'kips läks läbi'); } };
    M.alusta({ nimi: 'kips', joon: 1, get x() { return x(); }, get la() { return la(); }, get jalg() { return jalg; }, get luk() { return luk; },
      tick(dt) { luk -= dt; nq = Math.max(0, nq - dt * 2.4); t += luk > 0 ? 0 : dt; const g = taust('astu siis kui kriips on rohelises'); kast_(g, 24, 58, 312, 34, '#5b4a3a'); kast_(g, 180 - 312 * la(), 58, 624 * la(), 34, '#5aa84a'); kast_(g, 176 + 312 * x(), 48, 8, 54, klirrT > 0 ? '#ff9a8a' : '#ffd23f'); kiri(g, klirrT > 0 ? 'KLIRR' : (jalg ? 'parem' : 'vasak') + ' jalg', 180, 126, 24, klirrT > 0 ? '#ff9a8a' : '#fff6df'); kiri(g, `samm ${s.n}/${SAMME}`, 16, 156, 15, '#fff6df', 'left'); kiri(g, s.v < 3 ? 'kahtlus ' + '!'.repeat(s.k) : 'turva ei viitsi enam', 344, 156, 15, '#ff9a8a', 'right'); },
      nupud: () => [['Vasak jalg', () => astu(0)], ['Parem jalg', () => astu(1)], ['Astu kõrvale', () => { s.n = 0; s.k = 0; lahti(); }]] });
  }
  const kipsS = samm('kips', {
    start() { M.jutt([['boge', 'kips. mõlemale jalale. sees kaheksa pudelit'], ['vargas', 'kipsis inimest ei katsuta'], ['habe', 'kipsis inimene ei käi ka']]); },
    todo: () => !o().f ? 'kasti juures: lase jalad kipsi panna' : o().f == 'kips' ? 'kõnni kipsiga väravast läbi. ära kõlise' : o().f == 'vahele' ? 'turva joob su jalga tühjaks' : 'kips on sees',
    mark: () => !o().f ? mark(...KAST, 'kast') : o().f == 'kips' ? mark(0, KIPSZ, 'alusta siit') : null,
    tick() {
      const s = o(); if (s.f && s.f != 'valmis') { kipsi(); P.kiirus = s.f == 'kips' && !M.nyyd ? .55 : 1; } /* 'valmis' is still this step for one tick: nothing goes back on */
      jutuks('vahele', () => [[aili(), uus('v', ['su kips joob mulle', 'kipsil on kork küljes', 'ma tegin kipsi lahti. terviseks'])], 1.4, ['boge', s.v < 3 ? 'uus kips. mul on neid autos rohkem kui plaastreid' : 'viimane kips. turval hakkab juba halb'], ['P', s.v > 1 ? 'seekord ma ei hinga' : 'jalad olid niikuinii külmad']], () => { s.f = 'kips'; });
      jutuks('sees', () => [[tumps(), 'terveks saamist'], ['P', 'aitäh, juba tunnen kuidas soojaks läheb'], ['habe', 'ta kõlises terve tee. turvad on kurdid'], ['boge', 'kips maha. ravi on lõppenud']], () => { kipsmaha(); s.f = 'valmis'; });
    },
    opts(l) { const s = o(); if (!s.f) votaKast(l, 'kips', 'Pane jalad kipsi', () => { s.f = 'kips'; G.fx('pick'); say(amm(), 'ära liiguta. ma olen päris arst, peaaegu', 3); }); else if (s.f == 'kips' && kaugus(0, KIPSZ) < 3) l.push(op('konni', 'Alusta kõndimist', konnik)); }
  });

  // ========== 3: twins
  const KUS = [0, -32.9], KUSIMUS = [
    ['mitmes kuu sul on', 'kolmas kuu', 'eile poest'],
    ['miks su kõht kõliseb', 'lapsed löövad kokku', 'seal on klaas'],
    ['kes isa on', 'isa ootab autos', 'mina, ämmaemand'],
    ['poiss v tüdruk', 'kaksikud. mõlemad 40 kraadi', 'üks kork, teine pudel']
  ];
  const paneEma = (k, poos) => { if (ema() == 'P') return; const g = G.ALL[ema()], q = w(...KUS); M.laval(g, { x: q[0], y: q[1], z: q[2], face: A, pose: (m, t) => { m.armL.rotation.set(-.6, 0, .3); m.armR.rotation.set(-.6, 0, -.3); m.torso.rotation.x = -.12; poos?.(m, t); } }); };
  function arstid() {
    const s = o(), kergem = Math.min(2, s.v); let k = .9, i = 0, aeg = 0, vaatab = 0, sus = 0, rida = null, jutt = '';
    const poos = (m, t) => { m.armL.rotation.set(-.55, 0, -.25); m.armR.rotation.set(-.55, 0, .25); m.armL.userData.k.rotation.x = m.armR.userData.k.rotation.x = -.9; m.torso.rotation.x = -.14; m.head.rotation.x = Math.sin(t * 5) * (k < .35 ? .2 : .03); };
    const boge = G.who == 'boge';
    eest(boge ? ema() : 'boge');
    if (boge) { paneEma(k); seisa(KUS[0] - .9, KUS[1], PI / 2, (m, t) => { m.armR.rotation.set(-1.2, 0, 0); m.head.rotation.y = -.5; }, null); } else { seisa(...KUS, 0, poos, null); const q = w(KUS[0] - .9, KUS[1]); M.laval(G.ALL.boge, { x: q[0], y: q[1], z: q[2], face: A + PI / 2, pose: (m, t) => { m.armR.rotation.set(-1.2 + Math.sin(t * 2) * .1, 0, 0); m.torso.rotation.x = .1; } }); }
    paiguta([[-1.85, -33.1, PI / 2], [1.05, -32.5, -PI / 2]]);
    P.sc.vaade = cam => { const q = cam.aspect < 1 ? 68 : 50; cam.position.set(...w(1.3, -28.2, 2.3)); cam.lookAt(...w(-.35, -33, 1.1)); cam.rotateX(.04); if (cam.fov != q) { cam.fov = q; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
    const kysi = () => { const q = KUSIMUS[i], e = Math.random() < .5; rida = { q: q[0], v: e ? [q[1], q[2]] : [q[2], q[1]], oige: e ? 0 : 1 }; jutt = q[0]; aeg = 9 + kergem * 3; say(aili(), q[0] + ' v', 3); };
    const lopp = ok => { lahti(); M.vabaks(G.ALL.boge); if (boge) M.vabaks(G.ALL[ema()]); if (ok) { s.f = 'sees'; G.add(70, 'sünnitasid kaksikud sisse'); } else { s.v++; konfiskeeri(tumps(), 2); s.f = 'vahele'; } };
    const karista = t => { sus++; say(tumps(), t, 2.4); if (sus >= 2 && s.v >= 2) sus = 1; };
    const vasta = n => { if (!rida) return; const ok = n == rida.oige; say(amm(), rida.v[n], 2.8); M.toon(ok ? 520 : 140, .18, .1); rida = null; vaatab = 1.7; if (!ok) karista(uus('vale', ['see ei klapi', 'ma olen ise sünnitanud. ei ole, aga kuulsin', 'kirjutan üles'])); };
    kysi();
    M.alusta({ nimi: 'kaksikud', joon: 1, get k() { return k; }, get oige() { return rida ? rida.oige : -1; }, get sus() { return sus; },
      tick(dt) {
        k = Math.max(0, k - dt * (.085 - kergem * .022) * (1 + M.purju() * .3)); koht_(G.who == 'boge' ? ema() : G.who, k); if (boge) paneEma(k);
        if (rida && (aeg -= dt) <= 0) { rida = null; vaatab = 1.2; karista('miks ta ei vasta'); }
        if (vaatab > 0 && (vaatab -= dt) <= 0) { if (k < .35) { klirr(); karista(uus('pol', ['su kaksikud on põlvede juures', 'laps kukub. ja kõliseb', 'miks sul kõht reie küljes on'])); } if (sus >= 2) return lopp(false); if (++i >= KUSIMUS.length) return lopp(true); kysi(); }
        const g = taust(rida ? 'turva: ' + jutt : 'turva vaatab kõhtu'); kast_(g, 24, 42, 312, 22, '#5b4a3a'); kast_(g, 24, 42, 312 * k, 22, k < .35 ? '#c2413a' : '#5aa84a'); kast_(g, 24 + 312 * .35, 38, 3, 30, '#ffd23f'); kiri(g, k < .35 ? 'KÕHT VAJUB' : 'kõht on kohal', 180, 90, 21, k < .35 ? '#ff9a8a' : '#fff6df'); kiri(g, `küsimus ${Math.min(i + 1, 4)}/4`, 16, 156, 15, '#fff6df', 'left'); kiri(g, 'kahtlus ' + '!'.repeat(sus), 344, 156, 15, '#ff9a8a', 'right'); if (rida) kiri(g, 'ämmaemand, vasta kohe', 180, 124, 17, '#ffd23f');
      },
      nupud: () => [...rida ? rida.v.map((v, n) => [v[0].toUpperCase() + v.slice(1), () => vasta(n)]) : [], ['Tõsta kõhtu', () => { k = Math.min(1, k + .3); G.fx('pick'); if (k >= 1) say(amm(), 'nii kõrgel lapsed ei käi', 1.6); }], ['Katkesta sünnitus', () => { lahti(); M.vabaks(G.ALL.boge); if (boge) M.vabaks(G.ALL[ema()]); }]] });
  }
  const kaksikud = samm('kaksikud', {
    start() { M.jutt([['boge', 'uus plaan. kast särgi alla, mina olen ämmaemand'], ['kerb', 'ja kes on rase'], ['boge', G.who == 'boge' ? 'sina, Kerb' : 'see kes praegu kõige paksem välja näeb'], ['P', 'tore. ma olen alati tahtnud kasti saada']]); },
    cont() { M.vabaks(G.ALL.boge); },
    todo: () => !o().f ? 'kasti juures: pane kast särgi alla' : o().f == 'koht' ? 'vii kaksikud väravasse turva ette' : o().f == 'vahele' ? 'turva joob su lapsi' : 'ema ja lapsed on sees',
    mark: () => !o().f ? mark(...KAST, 'kast') : o().f == 'koht' ? mark(...KUS, 'turva') : null,
    tick() {
      const s = o(); if (s.f && s.f != 'valmis' && !M.nyyd) { koht_(G.who == 'boge' ? ema() : G.who, .9); if (G.who == 'boge') paneEma(.9); P.kiirus = G.who == 'boge' ? 1 : .7; }
      jutuks('vahele', () => [[tumps(), 'ma võtan lapsed hoiule'], 1.6, [aili(), 'väga armsad. 40 kraadi'], ['boge', 'proovime uuesti, teine rasedus läheb libedamalt'], ['P', 'ma alles toibun esimesest']], () => { s.f = 'koht'; });
      jutuks('sees', () => [[aili(), 'palju õnne. telk on seal kui veed tulevad'], ['boge', 'veed tulid juba. 40 kraadi'], ['euro', 'see on mu elu ilusaim sünd. odav ka']], () => { kohtmaha(); if (G.who == 'boge') M.vabaks(G.ALL[ema()]); s.f = 'valmis'; });
    },
    opts(l) { const s = o(); if (!s.f) votaKast(l, 'koht', 'Pane kast särgi alla', () => { s.f = 'koht'; G.fx('pick'); say(ema(), 'ta on raske ja külm. nagu päris', 2.6); }); else if (s.f == 'koht' && kaugus(...KUS) < 3.5) l.push(op('arst', 'Astu turva ette', arstid)); }
  });

  // ========== 4: the speaker
  const MUSTER = 'BBB.BB.BBB..BBBB.B.BB..BBB.', KOLZ = -37.5, KSAMM = 12;
  function rytm() {
    const s = o(), kergem = Math.min(2, s.v), vahe = .72 + kergem * .08, aken = .19 + kergem * .04, loe = i => MUSTER[i % MUSTER.length], ajaks = i => 2.2 + i * vahe; let t = 0, kl = -1, seen = new Set(), jalg = 0, nq = 0;
    const siht = () => KOLZ + s.n * .9;
    eest();
    seisa(.2, siht(), 0, (m, tt) => { const k = Math.max(0, nq); m.legL.rotation.x = jalg ? -.6 * Math.sin(k * PI) : 0; m.legR.rotation.x = jalg ? 0 : -.6 * Math.sin(k * PI); m.armR.rotation.set(-2.6, 0, .2); m.armR.userData.k.rotation.x = -1.1; m.head.rotation.x = Math.max(0, Math.sin(t / vahe * 2 * PI)) * .18; }, jalgi(-3.4, -4.8));
    const astu = () => { const i = Math.round((t - 2.2) / vahe), d = Math.abs(t - ajaks(i)); if (t < 1.6) return; if (i >= 0 && d <= aken && loe(i) == 'B' && !seen.has(i)) { seen.add(i); s.n++; jalg = 1 - jalg; nq = 1; const q = w(.2, siht()); Object.assign(P.sc, { x: q[0], y: q[1], z: q[2] }); if (s.n == 5) say(tumps(), 'hea bass. natuke klaasine', 2.4); if (s.n == 9) say('P', 'see on uus stiil, klaasitekno', 2.4); } else { klirr(); s.k++; say(tumps(), uus('kl', ['mis see helises', 'su kõlaril on korgid', 'see ei olnud muusika', 'kõlar kõliseb kahtlaselt kainelt']), 1.8); }
      if (s.k >= 4 && s.v < 3) { s.v++; s.k = 0; s.n = 0; lahti(); konfiskeeri(tumps(), 2); s.f = 'vahele'; } else if (s.n >= KSAMM) { lahti(); P.p.set(...w(.2, siht())); s.f = 'sees'; G.add(70, 'kõlar mängis sisse kaheksa pudelit'); } };
    M.alusta({ nimi: 'rytm', joon: 1, get t() { return t; }, get jargmine() { let i = Math.max(0, Math.ceil((t - 2.2 - aken) / vahe)); while (loe(i) != 'B' || seen.has(i)) i++; return ajaks(i); },
      tick(dt) {
        t += dt; nq = Math.max(0, nq - dt * 2.6); const b = Math.round((t - 2.2) / vahe); if (b >= 0 && b != kl && t >= ajaks(b)) { kl = b; if (loe(b) == 'B') { M.toon(95, .22, .22, 'sine', 0, 45); } }
        const g = taust('astu ainult bassi peal'); kast_(g, 10, 52, 340, 46, '#33241a'); kast_(g, 66 - aken / vahe * 62, 52, aken / vahe * 124, 46, '#5b4a3a'); g.lineWidth = 3; g.strokeStyle = '#ffd23f'; g.beginPath(); g.arc(66, 75, 19, 0, 7); g.stroke(); g.save(); g.beginPath(); g.rect(10, 40, 340, 70); g.clip();
        for (let i = 0; i < b + 8; i++) { const x = 66 + (ajaks(i) - t) / vahe * 62; if (x < 0 || x > 380) continue; if (loe(i) == 'B') { g.globalAlpha = seen.has(i) ? .25 : 1; g.fillStyle = '#d85a8a'; g.beginPath(); g.arc(x, 75, 15, 0, 7); g.fill(); g.globalAlpha = 1; } else kiri(g, 'tsss', x, 80, 13, '#8a7a68'); }
        g.restore(); kiri(g, klirrT > 0 ? 'KLIRR' : loe(Math.max(0, b)) == 'B' ? 'BUM' : 'vaikus, turva kuulab', 180, 124, 22, klirrT > 0 ? '#ff9a8a' : '#fff6df'); kiri(g, `samm ${s.n}/${KSAMM}`, 16, 156, 15, '#fff6df', 'left'); kiri(g, s.v < 3 ? 'kahtlus ' + '!'.repeat(s.k) : 'turva tantsib ise', 344, 156, 15, '#ff9a8a', 'right');
      },
      nupud: () => [['Astu', astu], ['Pane kõlar maha', () => { s.n = 0; s.k = 0; lahti(); }]] });
  }
  const kolarS = samm('kolar', {
    start() { M.jutt([['vargas', 'mul on kõlar. seest tühi, müüsin valjuhääldid maha'], ['kerb', 'kui sees on klaas, siis see kõliseb'], ['vargas', 'bassi peal ei kuule keegi midagi, jorr']]); },
    todo: () => !o().f ? 'kasti juures: topi kõlar pudeleid täis' : o().f == 'kolar' ? 'kanna kõlar väravast läbi. astu bassi peal' : o().f == 'vahele' ? 'turva kuulab su kõlarit. suuga' : 'kõlar on sees',
    mark: () => !o().f ? mark(...KAST, 'kast') : o().f == 'kolar' ? mark(.2, KOLZ, 'alusta siit') : null,
    tick() {
      const s = o(); if (s.f && s.f != 'valmis') { kolari(); F()?.muusika(M.nyyd ? 0 : 1); }
      jutuks('vahele', () => [[tumps(), 'kontrollin kõlarit'], 1.6, [tumps(), 'väga hea heli. kaks pudelit heli'], ['vargas', 'see oli mu vasak kanal'], ['boge', 'topime uued sisse']], () => { s.f = 'kolar'; });
      jutuks('sees', () => [[aili(), 'mängi midagi head'], ['P', 'klõmm'], [aili(), 'see on mu lemmik'], ['euro', 'kaheksa pudelit sees ja turva tahab veel lugu']], () => { kolarmaha(); s.f = 'valmis'; });
    },
    opts(l) { const s = o(); if (!s.f) votaKast(l, 'kolar', 'Topi kõlar pudeleid täis', () => { s.f = 'kolar'; G.fx('pick'); say('P', 'kaheksa pudelit. diskor', 2.4); }); else if (s.f == 'kolar' && kaugus(.2, KOLZ) < 3) l.push(op('rytm', 'Astu rütmis sisse', rytm)); }
  });

  // ========== 5: over the fence
  const VX = -9, VZ0 = -37, AED = 5, KORGUS = 2.1, lennuk = () => { if (!lend) { lend = pudel(new T.Group(), 0, 0, 0); lend.scale.setScalar(1.5); G.scene.add(lend); } return lend; };
  const uusD = () => { o().D = 8 + Math.random() * 3.5; }, puudub = () => o().m >= 4 ? 2.1 : 1;
  const pyydja = (t, pose) => { const g = G.ALL[viskaja()], q = w(VX, VZ0 + (o().D || 9)); M.laval(g, { x: q[0], y: q[1], z: q[2], face: A + PI, pose: pose || ((m, t) => { m.armL.rotation.set(-1.9 + Math.sin(t * 2) * .2, 0, .4); m.armR.rotation.set(-1.9 + Math.sin(t * 2) * .2, 0, -.4); }) }); return g; };
  function visked() {
    const s = o(); let t = 0, faas = 'nurk', nurk = 45, joud = 0, lu = null, teade = '', hoog = 0;
    eest(viskaja());
    const v = p => 6 + p * 7, kohal = (a, p, x) => 1.6 + x * Math.tan(a) - 9.8 * x * x / (2 * (v(p) * Math.cos(a)) ** 2);
    // the power that lands in the hands at this angle
    const vajalik = (deg, D) => { const a = deg * PI / 180, r = (1.6 - 1.2 + D * Math.tan(a)) * 2 * Math.cos(a) ** 2; return r > 0 ? (Math.sqrt(9.8 * D * D / r) - 6) / 7 : 1; };
    seisa(VX, VZ0, 0, (m, tt) => { const k = hoog > 0 ? hoog : 0; m.armR.rotation.set(faas == 'lend' ? -1 - k * 2 : -2.7, 0, -.2); m.armR.userData.k.rotation.x = faas == 'lend' ? -.2 : -1.2; m.armL.rotation.set(-1.2, 0, .2); }, null, 1.6);
    P.sc.vaade = cam => { const kits = cam.aspect < 1, q = kits ? 72 : 48; cam.position.set(...w(VX - (kits ? 11 : 8), -31.2, kits ? 10.5 : 8)); cam.lookAt(...w(VX, -31.6, 1.1)); cam.rotateX(kits ? .02 : .09); if (cam.fov != q) { cam.fov = q; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
    const viska = () => { const a = nurk * PI / 180, p = joud; faas = 'lend'; hoog = 1; G.fx('swing'); lu = { a, p, x: 0, t: 0 }; };
    const tulemus = () => {
      const D = s.D, L = lu.x; let ok = !lu.aed && (Math.abs(L - D) <= puudub() || s.m >= 7);
      if (ok) { s.c++; teade = 'PÜÜDIS'; M.toon(700, .2, .12); say(viskaja(), uus('p', ['käes', 'jorr, nagu titt sülle', 'mul on see. mobokas kukkus maha', 'veel. mul on särk juba märg']), 2); uusD(); } else { s.m++; const kauge = !lu.aed && L > D; teade = lu.aed ? 'vastu aeda' : kauge ? 'üle pea' : 'liiga lühike'; klirr(); if (kauge) { konfiskeeri(aili()); say(aili(), uus('k', ['taevast sajab', 'see oli mulle', 'ma ei küsinud, aga aitäh']), 2.4); } else { konfiskeeri(tumps()); say(tumps(), lu.aed ? 'jäi aeda kinni. nüüd on minu' : 'terveks jäi. konfiskeeritud', 2.4); } }
      lu = null; faas = 'vahe'; t = 0; if (s.c >= 3) G.hiljem(1.3, () => { if (s.f != 'vise' || !M.nyyd) return; lahti(); lend?.removeFromParent(); lend = null; s.f = 'sees'; G.add(80, 'kolm pudelit lendas üle aia'); });
    };
    M.alusta({ nimi: 'vise', joon: 1, get faas() { return faas; }, get nurk() { return nurk; }, get joud() { return joud; }, get vajalik() { return vajalik(nurk, s.D); },
      tick(dt) {
        t += dt; hoog = Math.max(0, hoog - dt * 3);
        if (faas == 'nurk') nurk = 46 + Math.sin(t * 1.5) * 24; else if (faas == 'joud') joud = .5 - Math.cos(t * 1.6) * .5; else if (faas == 'vahe' && t > 1.2 && s.c < 3) { faas = 'nurk'; t = 0; teade = ''; }
        if (lu) { lu.t += dt * 1.1; const x = v(lu.p) * Math.cos(lu.a) * lu.t, y = kohal(lu.a, lu.p, x); if (x >= AED && !lu.yle) { lu.yle = 1; if (kohal(lu.a, lu.p, AED) < KORGUS) lu.aed = 1; } lu.x = lu.aed ? AED - .1 : x; const q = w(VX, VZ0 + lu.x), g0 = G.W.ground(...xz(VX, VZ0)); lennuk().position.set(q[0], g0 + Math.max(.1, y), q[2]); lend.rotation.x += dt * 9; if (lu.aed || y < 1.2 && x > 2 && lu.t > .2 && x >= v(lu.p) * Math.cos(lu.a) * v(lu.p) * Math.sin(lu.a) / 9.8) tulemus(); }
        const g = taust(`visked aiast üle: ${s.c}/3`), px = x => 40 + x * 22, py = y => 128 - y * 16; kast_(g, 14, 128, 332, 3, '#c9a86a'); kast_(g, px(AED) - 2, py(KORGUS), 4, KORGUS * 16, '#8a9098'); kast_(g, px(s.D - puudub()), 128, puudub() * 44, 5, '#5aa84a'); for (const [x, c] of [[0, '#ffd23f'], [s.D, '#d85a8a']]) { kast_(g, px(x) - 3, py(1.3), 6, 20, c); g.fillStyle = c; g.beginPath(); g.arc(px(x), py(1.6), 5, 0, 7); g.fill(); }
        const a = nurk * PI / 180; g.strokeStyle = '#fff6df'; g.lineWidth = 3; g.beginPath(); g.moveTo(px(0), py(1.6)); g.lineTo(px(0) - Math.cos(a) * 36, py(1.6) - Math.sin(a) * 36); g.stroke();
        if (lu) { g.fillStyle = '#dfeff2'; g.beginPath(); g.arc(px(lu.x), py(Math.max(0, kohal(lu.a, lu.p, lu.x))), 5, 0, 7); g.fill(); }
        if (faas == 'joud') { kast_(g, 30, 140, 280, 12, '#5b4a3a'); kast_(g, 30, 140, 280 * joud, 12, '#ffd23f'); kast_(g, 30 + 280 * clamp(vajalik(nurk, s.D), 0, 1) - 2, 136, 4, 20, '#5aa84a'); kiri(g, 'jõud', 340, 151, 12, '#fff6df'); }
        kiri(g, teade || (faas == 'nurk' ? `nurk ${Math.round(nurk)}°` : faas == 'joud' ? 'lase roheliselt' : 'lendab'), 180, faas == 'joud' ? 50 : 52, 21, teade && teade != 'PÜÜDIS' ? '#ff9a8a' : '#fff6df'); if (faas == 'nurk') kiri(g, 'roheline on tema käed', 180, 158, 13, '#fff6df');
      },
      nupud: () => [[faas == 'joud' ? 'Viska' : 'Lukusta nurk', () => { if (faas == 'nurk') { faas = 'joud'; t = 0; G.fx('pick'); } else if (faas == 'joud') viska(); }], ['Lõpeta viskamine', () => { lahti(); lend?.removeFromParent(); lend = null; }]] });
  }
  const viseS = samm('vise', {
    start() { Object.assign(o(), { c: 0, m: 0 }); uusD(); M.jutt([['euro', 'loogiline on ju üle aia'], [viskaja(), 'mina lähen sisse püüdma. mul on pilet, ma ei tea kust'], ['habe', 'viska nagu sa vihkad seda pudelit'], ['P', 'ma armastan seda pudelit']]); },
    todo: () => !o().f ? 'kasti juures: võta pudelid kaasa' : o().f == 'vise' ? `viska aiast üle, püütud ${o().c}/3` : 'kõik on üle aia',
    mark: () => !o().f ? mark(...KAST, 'kast') : o().f == 'vise' ? mark(VX, VZ0, 'viska siit') : o().f == 'sees' ? mark(VX, VZ0, 'siia') : null,
    cont() { M.vabaks(G.ALL[viskaja()]); },
    tick() {
      const s = o(); if (s.f && s.f != 'valmis') { if (!s.D) uusD(); pyydja(); }
      jutuks('sees', () => [[viskaja(), s.m > 3 ? 'turvad said rohkem kui mina. aga kolm on käes' : 'kolm tükki käes, jorr'], ['P', 'õlg on maas'], ['boge', 'paneme kipsi. nali']], () => { M.vabaks(G.ALL[viskaja()]); s.f = 'valmis'; }, [VX, VZ0]);
    },
    opts(l) { const s = o(); if (!s.f) votaKast(l, 'vise', 'Võta pudelid kaasa', () => { s.f = 'vise'; G.fx('pick'); }); else if (s.f == 'vise' && kaugus(VX, VZ0) < 3) l.push(op('viskama', 'Hakka viskama', visked)); }
  });

  // ========== 6: what is left, and what the guards did with the rest
  const BAAR = [-17, -24], TURV = [0, -28.5];
  const piduS = samm('pidu', {
    start() { const n = o().konf || 0; o().s = 1; for (const q of turvad || []) joob(q); M.jutt([['euro', `inventuur. turvad said ${n} ${n == 1 ? 'pudeli' : 'pudelit'}. meie saime ülejäänu`], ['boge', 'see on kõrgem maks kui poes'], ['vargas', 'leti juurde. seal võib lahtiselt, keegi ei vaata, saia kõrvale']]); },
    todo: () => !o().f ? 'mine baari juurde ja vala pitsid' : o().f == 'joo' ? 'pitsid lähevad alla' : o().f == 'turvad' ? 'mine vaata mis turvad teevad' : o().f == 'lopp' && kaugus(...VARAV) >= 9 ? 'turvad on tööl. mine tagasi nende juurde' : 'turvad on tööl. omamoodi',
    mark: () => !o().f || o().f == 'joo' ? mark(...BAAR, 'baar') : o().f == 'turvad' ? mark(...TURV, 'turvad') : null,
    tick() {
      const s = o(); o().s = 1; for (const q of turvad || []) if (!q.pudel) joob(q);
      jutuks('joo', () => [['habe', 'SEE ON SHOT'], ['kerb', 'maitseb nagu kips'], ['euro', 'see oli kõhu oma, ma tunnen ära'], ['boge', 'arstina: joo veel']], () => { s.f = 'turvad'; }, BAAR);
      jutuks('lopp', () => [[tumps(), 'SEIS. käed ette. mitte need, teised'], [aili(), 'me oleme kained kui aed'], [tumps(), 'aed liigub'], ['P', 'kas me võime oma kasti tagasi saada'], [tumps(), 'mis kast. ma olen kast'], [aili(), 'võta üks. ära ütle et mina andsin'], () => { G.take('laua'); }, ['boge', 'oma Laudur tagasi turva käest. ravi õnnestus']], () => { G.add(150, 'turvad on täis, sina oled sees'); s.f = 'valmis'; });
    },
    opts(l) { const s = o(); if (!s.f && kaugus(...BAAR) < 4) l.push(op('vala', 'Vala pitsid', () => { s.f = 'joo'; G.fx('gulp'); G.S.drunk = Math.min(100, G.S.drunk + 12); G.cheer(P); })); else if (s.f == 'turvad' && kaugus(...TURV) < 4) l.push(op('vaata', 'Vaata mida turvad teevad', () => { s.f = 'lopp'; })); }
  });

  return {
    id: 'parnu_laudur', nimi: 'Laudur läbi turva',
    sammud: [ausalt, kipsS, kaksikud, kolarS, viseS, piduS],
    lopp() { M.kinni(); P.kiirus = 1; kipsmaha(); kohtmaha(); kolarmaha(); lend?.removeFromParent(); kast?.removeFromParent(); for (const q of turvad || []) q.m.g.removeFromParent(); lend = kast = turvad = null; F()?.valvurid(true); F()?.muusika(1); G.varu.kellSeis = false; if (String(G.S.hand).startsWith('plaud_')) G.setHand(null); }
  };
});
