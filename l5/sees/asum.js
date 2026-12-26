// Rooms behind the doors of the resort villas, allotment cottages, Old Believer houses and the towers of level 5.
(() => {
  const PI = Math.PI, H2 = PI / 2, { min, max, abs, floor } = Math;
  // things along the walls ('v' x0, 'p' x1, 't' the back wall) that never stand on each other, in the doorway or on the stairs
  function tuba(K, o) {
    K.valis(o); const { x0, x1, z1 } = K, kinni = [[-.75, -.1, .75, 1.5]];
    if (K.nmax) { const suur = x1 - x0 > 3.4 && z1 > 4.8; if (suur) { K.trepp(x1 - .75, z1 - 2.5, 0); kinni.push([x1 - 1.5, z1 - 3.6, x1, z1]); } else { K.lift((x0 + x1) / 2, z1 - .12, PI); kinni.push([(x0 + x1) / 2 - .9, z1 - 1.2, (x0 + x1) / 2 + .9, z1]); } }
    const vaba = (a, b, c, d) => a >= x0 - .01 && c <= x1 + .01 && b >= -.01 && d <= z1 + .01 && !kinni.some(q => a < q[2] && c > q[0] && b < q[3] && d > q[1]);
    const votta = (x, z, w, d) => { if (!vaba(x - w / 2, z - d / 2, x + w / 2, z + d / 2)) return false; kinni.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]); return true; };
    // the first free stretch of that wall, else of another one
    const sein = (s, w, d) => { for (const q of [s, ...['v', 't', 'p'].filter(k => k != s)]) { const L = q == 't' ? x1 - x0 : z1; for (let u = w / 2 + .05; u <= L - w / 2; u += .2) { const x = q == 'v' ? x0 + d / 2 + .02 : q == 'p' ? x1 - d / 2 - .02 : x1 - u, z = q == 't' ? z1 - d / 2 - .02 : u; if (votta(x, z, q == 't' ? w : d, q == 't' ? d : w)) return { x, z, a: q == 'v' ? H2 : q == 'p' ? -H2 : PI, ees: k => [x + (q == 'v' ? k : q == 'p' ? -k : 0), z - (q == 't' ? k : 0)] }; } } return null; };
    const asi = (s, nimi, w, d, opt) => { const p = sein(s, w, d); if (p) K.asi(nimi, p.x, p.z, p.a, opt); return p; };
    // the middle of the floor, if there is room to walk round
    const kesk = (w, d) => { for (const z of [z1 / 2, z1 / 2 + 1, z1 / 2 - .6]) for (const x of [(x0 + x1) / 2, (x0 + x1) / 2 - .8, (x0 + x1) / 2 + .8]) if (vaba(x - w / 2 - .6, z - d / 2 - .6, x + w / 2 + .6, z + d / 2 + .6) && votta(x, z, w, d)) return { x, z }; return null; };
    K.valgus((x0 + x1) / 2, K.h - .35, min(z1 / 2, 5), o.tuli || 0xffe2b0, 9, 12);
    return { sein, asi, kesk, votta, vaba };
  }
  const utle = (K, t) => K.G.say?.(K.G.P, t, 2.8), loe = (K, id) => K.o[id] = (K.o[id] || 0) + 1;
  // a button whose answers come in turn and pay once
  const nupp = (K, id, p, label, read, o = {}) => { if (!p) return; const [x, z] = p.ees ? p.ees(o.k || .7) : [p.x, p.z]; K.tegu({ id: id + K.n, x, z, r: o.r || 1.3, label, fn: () => { const i = loe(K, id) - 1; K.G.fx?.(o.fx || 'pick'); utle(K, read[i % read.length]); if (!i && o.punkt) K.G.add?.(o.punkt, o.miks); o.veel?.(i); } }); };
  const rahvas = (K, q) => K.inimene({ pose: 'seisab', ...q });
  // a small thing of one colour
  const karp = (K, x, y, z, w, h, d, c, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, K.mat(c), solid);
  const pall = (K, x, y, z, r, h, c, n = 7) => K.mesh(K.cyl(r, r, h, n), K.mat(c), x, y, z);
  // shelves full of jars, standing against a wall
  function purgid(K, p, w) {
    if (!p) return; const c = Math.cos(p.a), s = Math.sin(p.a), at = (u, v) => [p.x + u * c + v * s, p.z - u * s + v * c], riiul = (u, y, lai, sygav, h, col) => { const [x, z] = at(u, 0), risti = abs(s) > .5; karp(K, x, y, z, risti ? sygav : lai, h, risti ? lai : sygav, col); };
    for (const u of [-w / 2 + .03, w / 2 - .03]) riiul(u, 0, .05, .34, 1.85, 0x6a4a30); const V = [0x9a2f28, 0x6f8a2c, 0xd08a20, 0x5a2440, 0xc8b040];
    for (let j = 0; j < 4; j++) { const y = .25 + j * .46; riiul(0, y, w, .34, .04, 0x8a6a44); for (let i = 0, n = floor((w - .12) / .2); i < n; i++) { const [x, z] = at(-w / 2 + .16 + i * .2, 0), col = V[floor(K.rnd() * V.length)], h = .18 + K.rnd() * .09; pall(K, x, y + .04 + h / 2, z, .075, h, col); pall(K, x, y + .05 + h, z, .06, .025, 0xd8d2c4); } }
    K.takista(p.x - (abs(s) > .5 ? .18 : w / 2), 0, p.z - (abs(s) > .5 ? w / 2 : .18), p.x + (abs(s) > .5 ? .18 : w / 2), 1.85, p.z + (abs(s) > .5 ? w / 2 : .18));
  }

  // ---------- a veranda room of a resort villa
  function villa(b, n, K) {
    const valge = K.mat(0xf2efe4), T = tuba(K, { aken: 'reas', m: K.mat(K.pick([0xdfe8da, 0xe9e2cc, 0xd8e4ea, 0xf0dccc])), porand: K.M.parkett, lagi: valge, samm: 1.7, aw: 1.35, ay: .7, ah: 1.6 });
    if (n) { // upstairs one sleeps off the sea air
      const v = T.asi('v', 'voodi', 2.05, 1.6); nupp(K, 'uinak', v, 'Tee uinak', ['magasid nagu kuurordis', 'keegi jättis padja alla proteesid', 'unes olid sa krahv. lühikest aega'], { fx: 'heart', k: 1.2, punkt: 60, miks: 'tegid kuurordiund' });
      T.asi('p', 'kapp', 1.2, .6); const t = T.asi('v', 'tugitool', .85, .85); if (t) K.iste(t.x, t.z, t.a); T.asi('t', 'peegel', .7, .08, { y: 1 }); const k = T.asi('t', 'kummut', 1, .45); nupp(K, 'kiri', k, 'Loe postkaarti', ['"ilm on ilus, raha otsas"', '"muda aitas. mees ei aidanud"', '"tule järele, ma olen rannas 1938-st"']); return;
    }
    const m = T.kesk(1, 1); if (m) { K.asi('laud_ymar', m.x, m.z, 0); karp(K, m.x, .78, m.z, .5, .02, .5, 0xf6f2e6); for (const s of [-.22, .2]) { pall(K, m.x + s, .85, m.z - .1, .045, .09, 0xf4f4f0); } pall(K, m.x, .9, m.z + .1, .1, .2, 0xb8d8e0);
      for (const [dx, a] of [[-.85, H2], [.85, -H2]]) if (T.votta(m.x + dx, m.z, .5, .5)) { K.asi('tool', m.x + dx, m.z, a); K.iste(m.x + dx, m.z, a); }
      K.tegu({ id: 'limps', x: m.x, z: m.z - .9, r: 1.2, label: 'Joo limonaadi', fn: () => { K.G.fx?.('gulp'); utle(K, K.pick(['maitseb nagu 1936', 'kihiseb rohkem kui mina', 'väike sõrm läks ise püsti'])); if (!K.o.limps) { K.o.limps = 1; K.G.add?.(75, 'jõid verandal limonaadi'); } } });
    } else { const t = T.asi('v', 'tool', .5, .5); if (t) K.iste(t.x, t.z, t.a); }
    for (let z = 2.6; z < K.z1 - 1; z += 3.6) K.asi('vaip', (K.x0 + K.x1) / 2, z, 0, { w: min(2.2, K.x1 - K.x0 - .6), d: 1.6 });
    const g = T.sein('v', .8, .5); if (g) { karp(K, g.x, 0, g.z, .45, .75, .45, 0x6a4228, true); karp(K, g.x, .75, g.z, .42, .22, .42, 0x8a5a34); const h = K.mesh(K.cyl(.34, .04, .4, 10), K.mat(0xc8a040), g.x, 1.3, g.z); h.rotation.z = -.9;
      nupp(K, 'gramm', g, 'Keera grammofoni', ['KRRR... armastus on meres', 'nõel hüppab: meres meres meres', 'see oli valss. või küte', 'plaadi teine pool on kriimud'], { fx: 'clank', punkt: 40, miks: 'keerasid grammofoni' }); }
    const r = T.asi('p', 'riiul', .9, .32); nupp(K, 'raamat', r, 'Võta raamat', ['"Kuidas supelda sündsalt"', 'mudaravi, 400 lehte mudast', 'vahele on pandud kuivatatud kilu']);
    T.asi('t', 'lill', .45, .45); T.asi('v', 'lill', .45, .45); const d = T.asi('t', 'diivan', 2, .9); if (d) K.iste(d.x, d.z - .05, d.a);
    const p = T.sein('p', .7, .7); if (p) { rahvas(K, { x: p.x, z: p.z, a: p.a, nimi: 'Perenaine', look: { age: 72, hair: 0xd8d4cc, hairStyle: 'bun' }, jutt: ['jalad puhtaks, siin on veranda', 'ma üürin tuba suvel ja talvel kahetsen', 'see klaas on originaal, ära hinga', 'keiser käis siin. pissil'] }); }
  }

  // ---------- an allotment cottage: jars to the ceiling
  function aia(b, n, K) {
    const T = tuba(K, { aken: 'reas', m: K.mat(K.pick([0xc8a878, 0xb8c4a0, 0xd8b890])), porand: K.M.wood, samm: 2.4, aw: .9, ay: .95, ah: .9 });
    const w = min(1.5, max(.9, (K.x1 - K.x0) - 1.2)), r = T.sein('t', w, .36) || T.sein('v', .9, .36); purgid(K, r, w);
    nupp(K, 'moos', r, 'Võta purk', ['moos aastast 2003. elab', 'see oli kurk. kunagi', 'silt: ÄRA AVA ENNE PULMI. avasid', 'maasikas, hallituse kasukas'], { fx: 'gulp', k: .65, punkt: 75, miks: 'sõid suvilas hoidist' });
    purgid(K, T.sein('v', 1, .36), 1);
    const v = T.asi('p', 'voodi', 1.6, 1.6, { w: 1.6 }) || T.asi('p', 'tool', .5, .5); nupp(K, 'maga', v, 'Viska pikali', ['vedru ütles tere otse neerudesse', 'tekk lõhnab nagu tomatitaim', 'tund möödas. või suvi'], { fx: 'heart', k: 1.1 });
    const p = T.asi('t', 'pliit', .6, .6) || T.asi('v', 'pliit', .6, .6); nupp(K, 'pliit', p, 'Sega potti', ['seitsmes purgitäis keeb', 'vahu sõid ära, õige', 'põhi kõrbes. ütle et suitsumaitse'], { fx: 'sizzle' });
    const l = T.asi('v', 'laud', 1, .7, { w: 1, d: .7 }); if (l) { karp(K, l.x, .76, l.z, .3, .05, .3, 0xe8e4d8); for (let i = 0; i < 3; i++) pall(K, l.x - .1 + i * .1, .85, l.z, .045, .11, 0x5f8a30); }
    const t = T.asi('p', 'taburet', .4, .4); if (t) K.iste(t.x, t.z, t.a, { h: .45 });
    K.asi('vaip', (K.x0 + K.x1) / 2, min(2.4, K.z1 / 2), 0, { w: 1.4, d: 1.8 }); if (K.z1 > 5) { T.asi('p', 'puuriit', 1.2, .5); T.asi('v', 'kasvukast', 1.2, .6); T.asi('p', 'kast', .6, .6); }
    const q = T.sein('t', .7, .7) || T.sein('p', .7, .7); if (q) rahvas(K, { x: q.x, z: q.z, a: q.a, nimi: 'Aiamees', look: { age: 68, belly: 1 }, jutt: ['kurki on sel aastal nii et põge', 'võta purk kaasa. VÕTA', 'naabril on suurem kõrvits. ajutiselt', 'ma ei joo, ma maitsen veini. ämbrist'] });
  }

  // ---------- a kitchen by Lake Peipsi: stove, samovar, onions
  function peipsi(b, n, K) {
    const T = tuba(K, { aken: 'reas', m: K.mat(K.pick([0xd8c4a0, 0xbfd0d4, 0xd4c8b0])), porand: K.M.parkett, samm: 2.1, aw: .95, ay: .85, ah: 1.15 }), { x0, x1, z1 } = K;
    const ahi = T.sein('t', 1.5, 1) || T.sein('v', 1.5, 1); if (ahi) { const { x, z } = ahi, kylg = abs(Math.sin(ahi.a)) > .5, w = kylg ? 1 : 1.5, d = kylg ? 1.5 : 1; karp(K, x, 0, z, w, 1, d, 0xeeeae0, true); karp(K, x, 1, z, w * .9, .12, d * .9, 0xd8d2c4); karp(K, x, 1.12, z, w * .45, K.h - 1.12, d * .45, 0xeeeae0); const [a, c] = ahi.ees(.51); karp(K, a, .35, c, kylg ? .02 : .4, .4, kylg ? .4 : .02, 0x2a2420); const [e, f] = ahi.ees(.52); karp(K, e, .4, f, kylg ? .02 : .2, .12, kylg ? .2 : .02, 0xff8a30);
      nupp(K, 'ahi', ahi, 'Soojenda käsi', ['ahi on soojem kui su eks', 'ahju peal norskab keegi', 'sisse pandi pirukas, aastal teadmata'], { fx: 'sizzle', k: 1 }); }
    const l = T.asi('v', 'laud', .8, 1.3, { w: 1.3 }); if (l) { const y = .76; karp(K, l.x, y, l.z, .5, .015, .9, 0xc04438); pall(K, l.x, y + .05, l.z, .13, .07, 0xc89830, 10); pall(K, l.x, y + .24, l.z, .17, .32, 0xe0b040, 10); pall(K, l.x, y + .42, l.z, .12, .05, 0xc89830, 10); pall(K, l.x, y + .5, l.z, .07, .12, 0xe8e4da); for (const s of [-.3, .3]) { pall(K, l.x + .1, y + .07, l.z + s, .045, .1, 0x9a5a24); K.mesh(K.cyl(.09, .07, .015, 10), K.mat(0xf2efe8), l.x + .1, y + .025, l.z + s); }
      nupp(K, 'tee', l, 'Joo teed', ['keev, keel läks ära', 'kümnes tass. aken on udus', 'suhkrutükk hamba vahele, nii käib', 'samovar podiseb su kohta'], { fx: 'gulp', punkt: 75, miks: 'jõid samovarist teed' }); }
    // onion braids from the beams
    for (let i = 0; i < 5; i++) { const x = x0 + .25 + i * min(.45, (x1 - x0 - .5) / 4), z = z1 - 1.25 - (i % 2) * .15; karp(K, x, K.h - .75, z, .03, .75, .03, 0x8a7a50); for (let j = 0; j < 4; j++) pall(K, x + (j % 2 ? .07 : -.07), K.h - .35 - j * .13, z, .075, .12, j % 3 ? 0xc87a30 : 0xa85a40); }
    const s = T.sein('p', .9, .5); if (s) { karp(K, s.x, 0, s.z, .5, .4, .8, 0x8a6a40, true); for (let i = 0; i < 9; i++) pall(K, s.x + (K.rnd() - .5) * .3, .45, s.z + (K.rnd() - .5) * .6, .08, .11, 0xc87a30);
      nupp(K, 'sibul', s, 'Söö sibul', ['nutsid nagu pulmas', 'magus sibul, ütlesid nad. PÕLEB', 'nüüd ei tule keegi ligi', 'teine läks juba kergemalt'], { fx: 'gulp', punkt: 60, miks: 'sõid terve sibula' }); }
    const t = T.asi('v', 'taburet', .4, .4); if (t) K.iste(t.x, t.z, t.a, { h: .45 }); const u = T.asi('p', 'taburet', .4, .4); if (u) K.iste(u.x, u.z, u.a, { h: .45 });
    T.asi('p', 'vaip', 1.4, .06); const k = T.asi('v', 'kummut', 1, .45); nupp(K, 'kell', k, 'Keera kella', ['kägu tuli välja ja läks tagasi', 'kell on alati tee aeg'], { fx: 'clank' });
    if (z1 > 5) { const m = T.kesk(1.1, 1.1); if (m) { K.asi('laud_ymar', m.x, m.z, 0); pall(K, m.x, .83, m.z, .16, .12, 0xd8c8a0, 10); for (const [dx, a] of [[-.85, H2], [.85, -H2]]) if (T.votta(m.x + dx, m.z, .5, .5)) { K.asi('tool', m.x + dx, m.z, a); K.iste(m.x + dx, m.z, a); } } }
    const q = T.sein('t', .7, .7) || T.sein('p', .7, .7); if (q) rahvas(K, { x: q.x, z: q.z, a: q.a, nimi: 'Sibulamemm', look: { age: 76, hair: 0xd8d4cc, hairStyle: 'bun' }, jutt: ['istu, tee on kuum', 'sibul ravib kõike. ka sind', 'järv andis kala, mees andis alla', 'võta kott kaasa, viis eurot, ei kauple', 'kurk, sibul, tsikoorium. rohkem pole vaja'] });
  }

  // the view from the top: the camera goes over the roof and turns slowly round
  function ylevalt(K, b) {
    const G = K.G, P = G.P; let x = 0, z = 0; for (const p of b.pts) { x += p[0] / b.pts.length; z += p[1] / b.pts.length; } x += b.t.x; z += b.t.z; let r = 0; for (const p of b.pts) r = max(r, Math.hypot(p[0] + b.t.x - x, p[1] + b.t.z - z));
    const y = b.y + b.h + 2.5; let a = null, t0 = 0;
    P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, out: [P.p.x, P.p.y, P.p.z, P.face], pose() { }, vaade(cam, dt) { a ??= P.face; t0 += dt || 0; const q = a + t0 * .18; cam.position.set(x + Math.sin(q) * (r + 1), y, z + Math.cos(q) * (r + 1)); cam.lookAt(x + Math.sin(q) * 60, y - 9, z + Math.cos(q) * 60); } };
  }
  function alla(K) { K.tegu({ id: 'alla' + K.n, sc: 1, label: 'Tule alla', on: () => !!K.G.P.sc?.vaade, fn: () => { const P = K.G.P, o = P.sc?.out; P.sc = null; if (o) { P.p.set(o[0], o[1], o[2]); P.v.set(0, 0, 0); P.wasG = true; } } }); }

  // ---------- the inside of a tower: ladders, crates, and from the top a view
  function torn(b, n, K) {
    const liik = b.s, kivi = liik == 'tuulik' ? 0x9a7a58 : liik == 'veetorn' ? 0xa86048 : 0xe4e0d4, ylal = K.nmax && n == K.nmax;
    const T = tuba(K, { aken: ylal || !K.nmax ? 'reas' : 0, m: K.mat(kivi), porand: K.M.wood, samm: ylal ? 1.7 : 2.6, aw: ylal ? 1.4 : .8, ay: ylal ? .7 : 1.1, ah: ylal ? 1.5 : .8, tuli: 0xffd8a0 }), { x0, x1, z1 } = K;
    for (let z = 1.6; z < z1 - .3; z += 2.2) karp(K, (x0 + x1) / 2, K.h - .2, z, x1 - x0, .2, .2, 0x5a3e28);
    const katus = (p) => { if (p && !K.kinni) nupp(K, 'katus', p, n ? 'Astu rõdule' : 'Roni katusele', ['tuul viis mütsi', 'siit näeb kuni järgmise õlleni', 'ära vaata alla. vaatasid'], { k: .7, punkt: 150, miks: 'käisid torni tipus', veel: () => ylevalt(K, b) }); };
    if (!K.kinni) alla(K);
    const r = T.sein('v', .7, .25); if (!K.nmax && b.h >= 6) katus(r && { x: r.x, z: r.z, ees: r.ees });
    if (r) { for (const s of [-.25, .25]) karp(K, r.x, 0, r.z + s, .05, K.h, .05, 0x6a4a30); for (let y = .3; y < K.h; y += .32) karp(K, r.x, y, r.z, .04, .04, .5, 0x8a6a44); }
    if (ylal) {
      const kaugele = T.sein('t', .8, .5) || T.sein('p', .8, .5); if (kaugele) { const { x, z } = kaugele; karp(K, x, 0, z, .08, 1.1, .08, 0x3a3a3c); const t = K.mesh(K.cyl(.07, .1, .6, 10), K.mat(0xb08a3a), x, 1.2, z); t.rotation.x = H2; K.ring(x, z, .25);
        nupp(K, 'vaade', kaugele, 'Vaata kaugele', ['näen oma maja. kardin on ees', 'seal on Soome. või pilv', 'keegi pissib põõsas, tere talle', 'maa on lame, kinnitan', 'alla on pikk maa. põlved teavad'], { k: .7, punkt: 150, miks: 'käisid torni tipus', veel: K.kinni ? null : () => ylevalt(K, b) }); }
      const t = T.asi('p', 'taburet', .4, .4); if (t) K.iste(t.x, t.z, t.a, { h: .45 });
      return;
    }
    for (let i = 0; i < 2; i++) { const p = T.sein(i ? 't' : 'p', .7, .7); if (p) K.asi('kast', p.x, p.z, p.a); }
    if (n) { const p = T.sein('v', .9, .5); nupp(K, 'korrus', p && { ...p }, 'Puhka jalgu', [`${n}. korrus, hing on kinni`, 'keegi kirjutas seinale: VEEL VÕID TAGASI', 'trepp läks üles ilma sinuta'], { fx: 'heart' }); if (p) K.asi('kast', p.x, p.z, p.a); return; }
    const M = {
      tuletorn: ['Majakavaht', ['lamp põleb, mina ka', 'viimane laev käis teisipäeval. vist', 'üles on palju astmeid, alla üks kukkumine', 'ma räägin kajakatega. nad vastavad roppusi'], 'Poleeri läätse', ['läikis nii et jäid pimedaks', 'sõrmejälg jäi. nüüd on see meres näha']],
      tuulik: ['Mölder', ['jahu on kõrvas, leib on peas', 'tiivad seisavad, tuul streigib', 'kivi jahvatab kõike, ka võtmed', 'ma olen üleni valge ja see pole lumi'], 'Lükka veskikivi', ['kivi ei liikunud. selg liikus', 'krigises. sina või kivi']],
      veetorn: ['Torumees', ['paak on tühi, mina ka', 'siin oli vesi. nüüd on tuvid', 'ma tulin kraani vaatama aastal 1987', 'ära koputa torule, ta vastab'], 'Keera kraani', ['tuli pruuni. tervisele', 'koriseb kuskil kõrgel. jookse v']]
    }[liik] || ['Vaht', ['siin on torn'], 'Koputa seina', ['kumiseb']];
    const q = T.sein('p', .7, .7) || T.sein('t', .7, .7); if (q) rahvas(K, { x: q.x, z: q.z, a: q.a, nimi: M[0], look: { age: 61, stache: true }, jutt: M[1] });
    const s = T.sein('t', .9, .9) || T.sein('v', .9, .9); if (s) { const { x, z } = s; if (liik == 'tuulik') { pall(K, x, .25, z, .42, .5, 0x9a958a, 12); pall(K, x, .58, z, .4, .14, 0xb8b2a4, 12); pall(K, x, 1, z, .07, .75, 0x6a4a30); } else if (liik == 'veetorn') { pall(K, x, K.h / 2, z, .16, K.h, 0x6a7a6a, 10); pall(K, x, 1.1, z, .3, .05, 0xb8362c, 10); } else { pall(K, x, .4, z, .25, .8, 0x4a4a4c); pall(K, x, 1.05, z, .3, .5, 0x9fd0e0, 10); pall(K, x, 1.05, z, .1, .3, 0xfff2a8); pall(K, x, 1.34, z, .34, .08, 0xb8362c, 10); } K.ring(x, z, .42); nupp(K, 'masin', s, M[2], M[3], { fx: 'clank', k: .8 }); }
    const u = T.sein('v', .5, .5); if (u) { K.asi('tynn', u.x, u.z, u.a); nupp(K, 'tynn', u, 'Proovi tünni', ['meremehe rumm. või diisel', 'põhjas oli ainult lõhn'], { fx: 'gulp', punkt: 60, miks: 'jõid tornis tünnist' }); }
  }

  const K_ = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
  Sisu({ k: K_, s: ['suvila_vana'], korrus: villa }); Sisu({ k: K_, s: ['aiamaja'], korrus: aia }); Sisu({ k: K_, s: ['peipsi'], korrus: peipsi }); Sisu({ k: K_, s: ['tuletorn', 'tuulik', 'veetorn'], korrus: torn });
})();
