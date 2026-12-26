// "Kemmergu järjekord": a queue that moves, a bladder that fills, three broken toilets (a sleeper, no paper, somebody's wardrobe), three ways to get rid of the people ahead, aiming inside loose booth nr 7 while the crowd rocks it, the boys tipping it over, the wash in the sea.
// State: S.lugu.o = { pois, lekked, ees: people ahead, hoidja, magaja, paber, kapp, vest, olu, purk, abi, tants, tyhi: 0..1, maha, umber, hoidis, pestud, vead: {} }. Timers, the queue figures and the games are not saved: they are made again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {}), F = () => G.varu.festival;
  const op = (id, l, fn) => G.op('pel:' + id, l, fn), lahku = q => ({ ...q, lopp: 1 });
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const vead = k => (o().vead ||= {})[k] || 0, viga = k => { o().vead ||= {}; o().vead[k] = vead(k) + 1; };
  // a friend's line: when that friend is the player, somebody else says it (his own words for it), or nobody (0)
  const muu = (k, t, t2) => k != G.who ? [k, t] : t2 === 0 ? null : [['habe', 'vargas', 'kerb'].find(q => q != G.who), t2 || t];
  // festival metres to the world
  const A = () => F().a, lin = (x, z) => F().linna(x, z), maa = (x, z) => W.ground(...lin(x, z)), wp = (x, z, h = 0) => { const [X, Z] = lin(x, z); return V(X, W.ground(X, Z) + h, Z); };
  const kaugus = (x, z) => { const [X, Z] = lin(x, z); return Math.hypot(P.p.x - X, P.p.z - Z); }, lahi = (x, z, r) => !P.sc && !P.car && kaugus(x, z) < r, mk = (x, z, h, t) => { const [X, Z] = lin(x, z); return [X, (W.on(X, Z) ? W.ground(X, Z) : P.p.y) + h, Z, t]; };
  const slot = k => [26 - k * 1.05, -16], uksK = i => [29.2, -21.35 + i * 2.2], VETS7 = [31.4, -8.1], UKS7 = [29.3, -8.1], VESI = [-2, 28], TOOTAB = [0, 2, 5];

  // ---------- the bladder: a bar that stays on the screen
  const riba = M.el('div', 'ppB'), stiil = M.el('style', 'ppS', document.head);
  stiil.textContent = `#ppB{position:fixed;left:22px;bottom:calc(170px + var(--na,0px));translate:var(--nv,0px) 0;width:132px;height:18px;border-radius:10px;background:#241811dd;border:2px solid #fff6df;pointer-events:none;z-index:2;overflow:hidden}#ppB i{position:absolute;left:0;top:0;bottom:0;width:var(--p);background:#ffd23f}#ppB b{position:absolute;inset:0;font:700 12px/18px "PT Sans",Arial,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000;white-space:nowrap;display:flex;justify-content:center}
#ppB[hidden],body:not(.playing) #ppB{display:none}@media(orientation:landscape){#ppB{left:calc(8px + env(safe-area-inset-left,0px));translate:none;top:37%;bottom:auto;width:22px;height:24%}#ppB i{top:auto;right:0;width:auto;height:var(--p)}#ppB b{top:50%;bottom:auto;transform:translateY(-50%) rotate(-90deg)}}@media(orientation:landscape) and (max-height:500px){#ppB{top:30%;height:25%;left:env(safe-area-inset-left,0px);width:12px;border-width:1px}}`;
  // unseen boxes where the panel and the bar are: the core keeps speech bubbles off the children of #moodikud (their own offset there is taken away)
  const tokid = [0, 1].map(() => { const e = M.el('div', 'ppT', document.getElementById('moodikud') || document.body); e.style.cssText = 'position:fixed;display:none'; return e; });
  const tokiPilt = () => [document.getElementById('lmP'), riba].forEach((q, i) => { const e = tokid[i], c = q && !q.hidden && q.getBoundingClientRect(); if (!c || !c.width) return void (e.style.display = 'none'); const d = e.getBoundingClientRect(), dx = e.style.left ? d.left - parseFloat(e.style.left) : 0, dy = e.style.top ? d.top - parseFloat(e.style.top) : 0; e.style.cssText = `position:fixed!important;visibility:hidden;pointer-events:none;margin:0!important;left:${c.left - dx}px!important;top:${c.top - dy}px!important;width:${c.width}px;max-width:none!important;height:${c.height}px`; });
  riba.innerHTML = '<i></i><b></b>'; riba.hidden = true;
  let spasm = 0, spAeg = 9;
  const poisPilt = t => { const p = o().pois || 0; riba.hidden = !!(o().pestud || o().tyhi >= 1); riba.style.setProperty('--p', p + '%'); riba.firstChild.style.background = p > 85 ? '#e0503a' : p > 65 ? '#f0a83a' : '#ffd23f'; riba.lastChild.textContent = 'PÕIS ' + Math.round(p) + '%'; riba.style.transform = p > 75 ? `translateX(${(Math.sin(t * 9) * (p - 75) / 8).toFixed(1)}px)` : ''; };
  // fills by itself; over the top it leaks and somebody gets ahead. After three leaks it fills half as fast
  const poisTikk = dt => {
    const x = o(); x.pois = Math.min(100, x.pois + dt * (x.lekked >= 3 ? .14 : .3));
    if (!M.nyyd && !M.raagib && !P.sc) {
      if (spasm > 0) { if ((spasm -= dt) <= 0) { x.pois = Math.min(100, x.pois + 9); G.fx('hit'); say('P', uus('spf', ['oi ei. oi ei ei', 'paar tilka, kedagi ei huvita', 'jalad risti, liiga hilja']), 2.4); } }
      else if ((spAeg -= dt) <= 0) { spAeg = 17; if (x.pois > 45) { spasm = 5.5; M.toon(220, .4, .1, 'sawtooth', 0, 440); G.toast('PÕIS ANNAB MÄRKU', 'bad'); } }
      if (x.pois >= 100) { x.pois = 68; x.lekked = (x.lekked || 0) + 1; x.ees = Math.min(8, x.ees + (x.ees > 0 ? 1 : 0)); spasm = 0; G.fx('splash'); G.puff(P.p.clone().setY(P.p.y + .4), 14, 0xe8d24a, { sp: 1.4, up: 1, s: .07 }); G.toast('LEKE', 'huge'); G.add(-15, 'põis tegi oma otsuse'); say('P', uus('leke', ['see on merevesi. kõik näevad et on merevesi', 'mul on nüüd soe ja häbi', 'keegi valas õlut. mina valasin']), 2.6); if (x.lekked == 3) M.siis(2, () => say(kaaslane(), 'sul on juba poole tühjem. kannata edasi')); }
    }
    P.kiirus = x.pois > 80 && !P.sc ? .75 : 1;
  };
  const pigista = l => { if (spasm > 0) l.push(op('pigista', 'Pigista jalad risti', () => { spasm = 0; o().pois = Math.max(10, o().pois - 7); G.fx('pick'); G.add(5, 'põis alistus, ajutiselt'); say('P', uus('pig', ['mõtlen kõrbest', 'mõtlen maksudest, kõik tõmbub kinni', 'seisan nagu flamingo', 'hingan läbi kõrvade']), 2.2); })); };

  // ---------- friends
  const sobrad = () => G.crew.filter(g => g !== G.ALL.geg), kaaslane = () => pick(G.crew), hoidja = () => sobrad()[0];
  const SEIS = [[20.5, -13.4], [22.4, -13.1], [24.2, -13.6], [18.8, -13]];
  const seisavad = (seisa, t) => { let i = 0; const x = o(), h = hoidja(); for (const g of G.crew) { if (!seisa || kaugus(24, -14) > 45) { if (g.own?.lm) M.vabaks(g); continue; } if (x.hoidja && g === h) { if (g.own?.koht != 'saba') { const [u, v] = slot(x.ees), [X, Z] = lin(u, v); if (!W.on(X, Z)) continue; M.laval(g, { x: X, z: Z, y: W.ground(X, Z), face: A() + PI / 2, pose: (m, t) => { m.torso.rotation.z = Math.sin(t * 1.3) * .08; m.head.rotation.y = Math.sin(t * .6) * .8; m.armL.rotation.x = m.armR.rotation.x = -.5; } }); g.own.koht = 'saba'; } continue; }
    const k = i++ % 4; if (g.own && g.own.koht != k) { if (g.own.lm) M.vabaks(g); else continue; } if (!g.own) { const [X, Z] = lin(...SEIS[k]); if (!W.on(X, Z)) continue; M.laval(g, { x: X, z: Z, y: W.ground(X, Z), face: A() + PI * .2 * (k - 1), pose: (m, t) => { m.head.rotation.x = Math.sin(t * .9 + k) * .1; if (k == 1) { m.armR.rotation.x = -1.2; m.armR.userData.k.rotation.x = -1.1 - Math.max(0, Math.sin(t * .8)) * .9; } if (k == 2) m.armL.rotation.set(-2.6 + Math.sin(t * 3) * .3, 0, .3); } }); g.own.koht = k; } } };

  // ---------- the people of the queue
  const VALIM = [['froteehommikumantlis mees', { top: 0xd8d4cc, pants: 0xd8d4cc, belly: 1.3, hairStyle: 'bald' }], ['jänesekõrvadega naine', { top: 0xd85a8a, female: 1, age: 26, hairStyle: 'pony' }], ['ujumisrõngaga onu', { top: 0xe0b02a, age: 55, belly: 1.6, beard: 1 }], ['päevitunud Ragnar', { top: 0xc8463c, age: 29, muscle: 1 }], ['maskis tüdruk', { top: 0x8a3ab0, female: 1, age: 24, hair: 0x2a9a9a }], ['kõhukas raamatupidaja', { top: 0x5a6e90, age: 47, belly: 1.4, glasses: 1 }], ['mees kes ei mäleta', { top: 0x2a2a2e, age: 38 }], ['neoonvestiga Kadi', { top: 0x9ae03a, female: 1, age: 33 }]];
  let jono = [], lisad = {}, kaik = null;
  const inim = (k, nimi, look, x, z, pose) => { if (lisad[k]) return lisad[k]; const [X, Z] = lin(x, z); if (!W.on(X, Z)) return null; const q = M.inimene({ x: X, z: Z, y: W.ground(X, Z), nimi, look, pose, a: A() + PI / 2 }); q.ise = 1; return lisad[k] = q; };
  const inimAra = k => { if (lisad[k]) { M.rahvasAra(lisad[k]); delete lisad[k]; } };
  // walks a figure towards a point of the festival
  const kond = (q, x, z, dt, v = 1.8) => { if (!q) return true; const [X, Z] = lin(x, z), dx = X - q.p.x, dz = Z - q.p.z, d = Math.hypot(dx, dz); if (d < .08) { q.g.rotation.y += wrap(A() + PI / 2 - q.g.rotation.y) * Math.min(1, dt * 4); return true; } const s = Math.min(d, v * dt); q.p.x += dx / d * s; q.p.z += dz / d * s; q.p.y = W.ground(q.p.x, q.p.z); q.g.rotation.y += wrap(Math.atan2(dx, dz) - q.g.rotation.y) * Math.min(1, dt * 8); return d - s < .08; };
  // as many in front as the state says, two behind
  const jonoPilt = dt => {
    const x = o(), naha = kaugus(24, -16) < 90; tantsib = Math.max(0, tantsib - dt); if (!naha) return;
    const n = x.ees + (x.ees > 0 ? 2 : 0);
    for (let i = 0; i < 10; i++) { if (i >= n) { if (jono[i]) { M.rahvasAra(jono[i]); jono[i] = null; } continue; } const k = i < x.ees ? i : i + 1, v = VALIM[(i + (x.kaik || 0)) % 8]; if (!jono[i]) { const [X, Z] = lin(...slot(k)); if (!W.on(X, Z)) continue; jono[i] = M.inimene({ x: X, z: Z, y: W.ground(X, Z), nimi: v[0], look: v[1], a: A() + PI / 2 }); jono[i].ise = 1; } if (!(i == 0 && kaik)) kond(jono[i], ...slot(k), dt, 1.6); jono[i].g.rotation.z = tantsib > 0 ? Math.sin(G.t * 7 + i) * .14 : 0; }
    if (kaik) { kaik.t += dt; if (jono[0]) { const [u, v] = uksK(kaik.uks); if (kond(jono[0], u, v, dt, 2.6) || kaik.t > 2.5) jono[0].g.visible = false; } F().uks(kaik.uks, kaik.t < 3 ? Math.min(1, kaik.t * 2) : 0); }
  };
  // the front one has gone in: the figures move up by one, a new one comes to the tail
  const nihe = () => { if (jono[0]) M.rahvasAra(jono[0]); jono.shift(); if (kaik) F().uks(kaik.uks, 0); kaik = null; o().kaik = (o().kaik || 0) + 1; };

  // ---------- own things: booth nr 7, the sleeper, the sock, the wardrobe, the vest
  const mm = {}, B = (g, c, w, h, d, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c), x, y, z, g);
  let kiik = 0, kalle = 0, ukseN = 0;
  const vets = () => {
    if (mm.vets || !W.on(...lin(...VETS7))) return mm.vets; const g = new T.Group(), p = new T.Group(), sein = new T.Group(), [X, Z] = lin(...VETS7); g.position.set(X, maa(...VETS7), Z); g.rotation.y = A(); g.add(p); p.add(sein);
    B(sein, 0x2f7fb0, .08, 2.3, 1.3, -.04, 1.15, 0); for (const s of [-1, 1]) B(sein, 0x2f7fb0, 1.4, 2.3, .06, -.7, 1.15, s * .65); B(sein, 0xe8efe8, 1.5, .1, 1.46, -.7, 2.35, 0); B(sein, 0x6a7078, 1.4, .08, 1.3, -.7, .04, 0);
    B(sein, 0x9aa4ac, .5, .46, 1.2, -.33, .31, 0); const r = G.mesh(new T.TorusGeometry(.19, .045, 6, 16), G.mat(0xf2efe6), -.34, .57, 0, sein); r.rotation.x = PI / 2; G.mesh(new T.CircleGeometry(.17, 16), G.mat(0x10202a), -.34, .545, 0, sein).rotation.x = -PI / 2;
    B(sein, 0xf2efe6, .04, .12, .12, -.1, 1.05, .45); B(sein, 0xffd23f, .02, .3, .4, -.09, 1.5, -.2); W.sulata(sein);
    const uks = new T.Group(); uks.position.set(-1.4, 0, -.62); B(uks, 0xc8782a, .06, 2.15, 1.24, 0, 1.13, .62); B(uks, 0x26282b, .04, .06, .18, -.05, 1.15, 1.08); B(uks, 0xf2efe6, .02, .4, .5, -.04, 1.75, .62); B(uks, 0xc2413a, .022, .08, .4, -.05, 1.75, .62); W.sulata(uks); p.add(uks);
    const loik = G.mesh(new T.CircleGeometry(.4, 14), G.mat(0xd8c43a), -.8, .09, 0, p); loik.rotation.x = -PI / 2; loik.visible = false;
    G.scene.add(g); return mm.vets = { g, p, uks, loik };
  };
  const vetsPilt = (dt, t) => { const q = vets(); if (!q) return; const x = o(); kiik += ((x.umber ? -PI / 2 : kalle) - kiik) * Math.min(1, dt * (x.umber ? 4 : 9)); q.p.rotation.z = kiik; q.p.rotation.x = x.umber ? 0 : Math.sin(t * 1.3) * .006; ukseN += ((x.umber == 2 ? 1 : 0) - ukseN) * Math.min(1, dt * 5); q.uks.rotation.y = -ukseN * 1.9; q.loik.visible = x.maha > .02; q.loik.scale.setScalar(clamp(x.maha || 0, .05, 1.3)); };
  const sokkA = () => mm.sokk ||= (() => { const g = new T.Group(); B(g, 0xf0ead8, .09, .28, .06, 0, 0, 0); B(g, 0xf0ead8, .16, .09, .06, .05, -.14, 0); B(g, 0xc2413a, .095, .05, .065, 0, .13, 0); W.sulata(g); G.scene.add(g); return g; })();
  const kapp = () => { if (mm.kapp) return mm.kapp; if (!W.on(...lin(30.8, -12.55))) return; const g = new T.Group(), [X, Z] = lin(30.8, -12.55); g.position.set(X, maa(30.8, -12.55), Z); g.rotation.y = A(); B(g, 0x8a6238, .05, .05, 1.2, 0, 1.75, 0); [0xc8463c, 0x2a2a2e, 0xe0b02a, 0x3f8a5a, 0xf2efe6, 0x6a3a8a].forEach((c, i) => { B(g, c, .42, .75, .09, 0, 1.3, -.48 + i * .19); B(g, 0x9aa0a6, .02, .1, .02, 0, 1.73, -.48 + i * .19); }); B(g, 0x5a4030, .6, .3, 1, 0, .25, 0); W.sulata(g); G.scene.add(g); return mm.kapp = g; };
  let vest = null, plekk = null;
  const kere = () => G.ALL[G.who]?.m;
  const selga = () => { const m = kere(), x = o(); if (!m) return; if (x.vest && !vest) { vest = new T.Group(); B(vest, 0xd8f02a, .46, .4, .29, 0, .25, 0); B(vest, 0xe8e8e8, .47, .05, .3, 0, .17, 0); B(vest, 0xc2413a, .1, .03, .01, 0, .32, .15); B(vest, 0xc2413a, .03, .1, .01, 0, .32, .15); W.sulata(vest); m.torso.add(vest); } if (x.umber == 2 && !x.pestud && !plekk) { plekk = new T.Group(); for (const [u, v, w, r] of [[.1, .35, .14, .09], [-.13, .15, .14, .07], [.05, .05, -.14, .11], [-.08, .4, -.13, .08]]) G.mesh(new T.SphereGeometry(r, 7, 5), G.mat(0x2a7ad0), u, v, w, plekk).scale.z = .45; W.sulata(plekk); m.torso.add(plekk); } if (x.pestud && plekk) { plekk.removeFromParent(); plekk = null; } };

  // ---------- never quiet: every few seconds somebody says or does something
  let jutuAeg = 4;
  const hulk = () => jono.filter((q, i) => q && !(i == 0 && kaik));
  const LOBA = [['ma olen siin seisnud alates esmaspäevast', 'kas see on õlle saba v', 'kui ma suren, pange mind siia ritta tagasi', 'ma ei pea, ma lihtsalt toetan sõpra', 'keegi ees loeb seal ajalehte', 'mu neer just helistas', 'viimati nägin sellist saba nõukaajal ja siis anti banaani', 'ma lasen varsti püksi ja võidan aja', 'kõik kuus ust, ainult kolm töötab. eesti asi', 'tagumine ots lükkab, esimene kannatab'], ['jorr kas seal sees saia saab süüa', 'ma käisin põõsas. põõsas oli turvamees', 'meri on sealsamas, ma ei ütle midagi', 'kui sa lased püksi, ma teen pildi', 'hoia kinni. mõtle excelile', 'ma ei tunne sind kui sa siin lekid']];
  const loba = dt => { if ((jutuAeg -= dt) > 0 || M.nyyd || M.raagib || kaugus(24, -16) > 25) return; jutuAeg = 5.5 + Math.random() * 2; const q = hulk(); if (Math.random() < .6 && q.length) say(pick(q), uus('loba', LOBA[0]), 3); else say(kaaslane(), uus('sobr', LOBA[1]), 3); };
  const tikk = (dt, t) => { M.tick(dt, t); tokiPilt(); if (!G.lugu1 || !G.S.lugu || o().pois == null) return; F().kemmergud(false); vetsPilt(dt, t); if (o().kapp) kapp(); selga(); poisPilt(t); jonoPilt(dt); };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });
  const kohale = () => { const [u, v] = slot(o().ees), [X, Z] = lin(u, v); P.p.set(X, W.ground(X, Z) + .05, Z); P.v.set(0, 0, 0); G.cv.yaw = A() + PI / 2; };

  // ---------- 1. the queue moves
  let tantsib = 0, ev = 3, nr = 0, auk = 0, trygi = 0, ara = 0, libise = null;
  const RIDA = ['samm', 'trygija', 'samm', 'ime', 'samm', 'trygija'];
  const tantsima = () => !o().tants && o().ees <= 6;
  const tants = () => M.vahel({ nimi: 'KEMMERGUTANTS: vaheta jalgu', nupud: ['Vasak jalg', 'Parem jalg'], mitu: 10, teeb() { tantsib = 1.5; G.cheer(P); G.fx('swing'); }, lopp() { o().tants = 1; o().pois = Math.max(10, o().pois - 12); tantsib = 2.5; ev = 1.5; G.add(25, 'tantsisid põie vaikseks'); M.jutt([muu('boge', 'meditsiinis on selle nimi meeleheide'), () => say(pick(hulk()) || 'P', 'oota, see aitab. kõik teevad', 2.4)]); } });
  const IMED = [['uksest 1 tuleb mees välja. kaasas on part, kummist', 'mees ja part käisid koos. ära mõtle edasi'], ['uksest 3 lendab välja paberirull, tühi', 'edaspidi pühime käepaelaga'], ['uksest 6 tuleb välja kaks meest ja üks tool', 'mõlemad ütlevad et teist ei tunne'], ['uksest 1 tuleb naine ja ütleb: ärge minge', 'keegi läheb kohe'], ['uksest 3 tuleb pasunamängija', 'pasun on märg. vihma ei saja']];
  const saba = samm({
    id: 'saba',
    todo: () => tantsima() ? 'põis keeb: tantsi see vaiksemaks' : o().ees > 4 ? `seisa sabas, ees on ${o().ees}. hoia kohta ja põit` : 'saba jäi seisma',
    mark: () => mk(...slot(o().ees), 2.3, 'SINU KOHT'),
    start() { Object.assign(o(), { pois: 38, lekked: 0, ees: 7, kaik: 0, tants: 0, hoidja: 0, magaja: 0, paber: 0, kapp: 0, vest: 0, olu: 0, purk: 0, abi: 0, tyhi: 0, maha: 0, umber: 0, pestud: 0, vead: {} }); spAeg = 14; this.cont(); G.toast('KEMMERGU JÄRJEKORD. seitse inimest ees ja neli õlut sees', 'huge'); M.jutt([muu('habe', 'ma ütlesin et mine enne ära'), ['P', 'enne ei olnud häda'], muu('boge', 'arstina ütlen: põis on lihas, mitte paak', 'põis on lihas, mitte paak'), muu('vargas', 'jorr see on küll paak', 'see on küll paak')]); },
    cont() { G.varu.rahu = true; ev = 3; auk = trygi = ara = 0; libise = null; kaik = null; },
    tick(dt) {
      const x = o(); seisavad(true); poisTikk(dt); loba(dt);
      if (libise) { libise.t = Math.min(1, libise.t + dt * 2); const [X, Z] = lin(...slot(x.ees)); P.p.x = libise.x + (X - libise.x) * libise.t; P.p.z = libise.z + (Z - libise.z) * libise.t; P.p.y = W.ground(P.p.x, P.p.z) + .03; if (libise.t >= 1) libise = null; }
      // away from his place for too long: it is gone
      ara = lahi(...slot(x.ees), 3.2) || P.sc || libise ? 0 : ara + dt; if (ara > 9) { ara = 0; if (x.ees < 8) { x.ees++; G.toast('koht nihkus. üks ronis ette', 'bad'); } say(kaaslane(), uus('koht', ['tule tagasi, su koht läheb', 'kus sa lähed, sa seisad siin', 'keegi juba seisab su jalajälgedes']), 2.6); }
      if (M.nyyd || M.raagib) return;
      if (auk > 0 && (auk -= dt) <= 0) { auk = 0; nihe(); G.fx('hit'); G.toast('keegi lipsas vahele sinu augu pealt', 'bad'); say('P', uus('lips', ['EI no kuule', 'ma vaatasin korraks pilvi', 'see oli minu auk']), 2.2); ev = 3; }
      if (trygi > 0) { const [u, v] = slot(x.ees); kond(lisad.trygi, u + .55, v - .15, dt, .75); if ((trygi -= dt) <= 0) { trygi = 0; inimAra('trygi'); if (x.ees < 8) x.ees++; G.fx('hit'); G.toast('trügija on nüüd sinu ees', 'bad'); say(pick(hulk()) || 'P', 'ta seisis siin kogu aeg. südames', 2.6); ev = 3; } }
      if (auk || trygi || tantsima() || x.ees <= 4 || (ev -= dt) > 0) return; ev = 2.8;
      const k = RIDA[nr++ % RIDA.length];
      if (k == 'samm' && x.ees > 0 && jono[0]) { kaik = { t: 0, uks: TOOTAB[nr % 3] }; auk = 6.5; G.fx('boing'); G.toast('UKS LAHTI. saba liigub', 'huge'); }
      else if (k == 'trygija') { const [u, v] = slot(x.ees); if (inim('trygi', 'trügija Rando', { top: 0x1c9a8a, pants: 0xb9ab92, age: 27, hair: 0xe8d080 }, u - 1.2, v - 3.4)) { trygi = 6; say(lisad.trygi, uus('try', ['ma ainult küsin midagi', 'mu sõber on seal ees, see heledapäine. või tume', 'mul on meditsiiniline kiirus']), 3); G.toast('TRÜGIJA', 'bad'); } }
      else if (k == 'ime') { const [a, b] = uus('ime', IMED); G.toast(a); M.toon(330, .3, .08, 'square', 0, 220); M.siis(2.2, () => say(kaaslane(), b, 2.8)); }
    },
    opts(l) {
      const x = o();
      if (auk > 0) l.push(op('edasi', 'Astu edasi', () => { if (!lahi(...slot(x.ees), 3.2)) return say('P', 'ma pean enne oma kohal olema'); auk = 0; nihe(); x.ees--; libise = { t: 0, x: P.p.x, z: P.p.z }; G.fx('pick'); G.add(10, 'sammuke kergenduse poole'); ev = 1.5; if (tantsima()) G.toast('PÕIS KEEB', 'bad'); }));
      if (tantsima() && !auk && !trygi && lahi(...slot(x.ees), 3.2)) l.push(op('tants', 'Tantsi kemmergutantsu', tants));
      if (trygi > 0) l.push(op('blokk', 'Blokeeri küünarnukiga', () => { trygi = 0; const q = lisad.trygi; G.fx('hit'); G.cheer(P); say(q, uus('bl', ['AI mu neer', 'ok ok ma ei tahtnudki pissida. nüüd enam ei taha', 'sa oled halb inimene ja mul on juba märg']), 2.8); G.add(20, 'saba kaitstud'); M.siis(2, () => inimAra('trygi')); ev = 2; }));
      pigista(l);
      if (!lahi(...slot(x.ees), 3.2) && !P.sc) l.push(op('kohale', 'Mine oma kohale', kohale));
    },
    ok: () => o().ees <= 4 && !tantsima() && !M.nyyd && !M.raagib && !kaik && !libise, skip() { o().tants = 1; o().ees = 4; kaik = null; inimAra('trygi'); }
  });

  // ---------- 2. three toilets to get back into use
  let igav = 0, igavAeg = 20, lend = null, hingel = 0;
  const dum = (x, z, h = 1.6) => ({ p: wp(x, z, h - 1.6), jutt: 1 });
  const UKSED = [['magaja', 1, 'MAGAJA, uks 2'], ['paber', 3, 'PABERITA, uks 4'], ['kapp', 4, 'KAPP, uks 5']];
  const magaja = () => { const [u, v] = uksK(1); const q = inim('magaja', 'magaja Mairo', { top: 0x5c9a4a, pants: 0x3a4658, age: 34, beard: 1 }, u - .2, v, 'magab'); if (q) q.g.rotation.y = A() + PI / 2 + 1.9; return q; };
  const aratame = () => M.vahel({ nimi: 'ÄRATA: koputus ja karjumine vaheldumisi', nupud: ['Koputa', 'Karju'], mitu: 12, teeb(k) { if (k > .99) return; G.fx('hit'); if (Math.random() < .35) say(dum(30.5, -19.15), uus('unes', ['veel viis minutit', 'ema ma ei lähe kooli', 'kaks friikat palun', 'see on minu maja']), 1.6); }, lopp() { o().magaja = 1; G.fx('smash'); G.add(50, 'uks 2 on vaba. magaja kolis mättale'); magaja(); M.jutt([muu('habe', 'ta magab nüüd õues edasi'), muu('boge', 'küljeasend. ma olen arst, ma kontrollisin eemalt', 'keerake ta küljele. eemalt'), () => say(lisad.magaja || 'P', 'ärge kustutage tuld', 2.4)]); } });
  const viskame = () => M.noel({ nimi: 'VISKA SOKK ÜLE UKSE', nupp: 'Viska', mitu: 1, laius: .2 + vead('sokk') * .14, kiirus: 1.1, valja: 'Pane sokk tagasi', lopp(h, i, loobus) { if (loobus) return; const ok = h > 0 || vead('sokk') >= 3, [u, v] = uksK(3); lend = { t: 0, a: P.p.clone().setY(P.p.y + 1.4), b: ok ? wp(u + 1.4, v, 1) : wp(u - 1.5, v + 1.8, 1.7), ok }; G.fx('swing'); if (!ok) viga('sokk'); M.siis(.9, () => { if (ok) { o().paber = 1; G.add(50, 'uks 4 sai paberit. või umbes'); M.jutt([['P', 'see oli mu parem sokk'], () => say(dum(u + 1, v), 'soe veel. aitäh, inimene', 2.6), 2.8, () => say(dum(u + 1, v), 'kas teist ka on v', 2.4), muu('euro', 'sokk läheb kuludesse', 0)]); } else { G.fx('hit'); say(pick(hulk()) || kaaslane(), uus('mooda', ['see tabas mind. see on märg', 'mul ei ole sokki vaja, mul on häda', 'aitäh, haiseb nagu kingitus']), 2.6); } }); } });
  const KAPIS = [['Ülikond', 'liivakastis ülikonnaga. sa oled haige'], ['Kalipso', ''], ['Üks sokk', 'see on juba kellelgi teisel seljas']];
  const kysib = () => { let c = null; M.alusta({ nimi: 'kapp', joon: 1, tick() { c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.font = '400 20px "Lilita One","Arial Black",sans-serif'; c.fillStyle = '#ffd23f'; c.fillText('KAPIOMANIK VOLLI', 180, 34); c.fillStyle = '#fff6df'; c.font = '700 17px "PT Sans",Arial,sans-serif'; c.fillText('mida ma õhtul selga panen?', 180, 80); c.fillText('õige vastuse eest saad midagi', 180, 108); c.fillText('lavalt tuleb vahtu', 180, 142); }, nupud: () => [...KAPIS.map(([n, ei]) => [n, () => { if (ei && vead('kapp') < 2) { viga('kapp'); G.fx('hit'); say(dum(30.6, -12.55), ei, 2.4); return; } M.lopp(); o().vest = 1; G.fx('pick'); G.add(50, 'said kapist helkurvesti'); M.jutt([muu('kerb', 'ta riidekapp on parem kui minu oma'), () => say(dum(30.6, -12.55), ei ? 'ma ei kuula sind, aga võta see vest ja mine' : 'KALIPSO. geenius. võta vest, ma ei vaja seda enam', 3), muu('habe', 'vestiga oled keegi. ma ei tea kes')]); }]), ['Sulge kapp', () => M.lopp()]] }); };
  const tehtudUksed = () => (o().magaja ? 1 : 0) + (o().paber ? 1 : 0) + (o().vest ? 1 : 0);
  const uksed = samm({
    id: 'uksed',
    todo: () => !o().hoidja ? 'jäta sõber kohta hoidma, kolm ust on kinni' : `tee uksed 2, 4 ja 5 korda: ${tehtudUksed()}/3`,
    mark: () => { if (M.nyyd) return null; const x = o(); if (!x.hoidja) return mk(...slot(x.ees), 2.3, 'SINU KOHT'); if (igav > 0) return mk(...slot(x.ees), 2.3, 'SÕBER LÄHEB'); const l = UKSED.filter(([k]) => k == 'kapp' ? !x.vest : !x[k]).sort((a, b) => kaugus(...uksK(a[1])) - kaugus(...uksK(b[1]))); return l[0] ? mk(...uksK(l[0][1]), 2.3, l[0][2]) : null; },
    start() { this.cont(); G.toast('saba seisab. kolm kemmergut kuuest on kinni jäänud', 'huge'); M.jutt([muu('habe', 'uks 2 norskab, uks 4 nutab, uks 5 on lukus'), muu('vargas', 'jorr keegi peab vaatama', 'keegi peab vaatama'), muu('boge', 'kes häda kannatab, see vaatab', 0)]); },
    cont() { G.varu.rahu = true; igav = 0; igavAeg = 18; lend = null; kaik = null; },
    tick(dt) {
      const x = o(); seisavad(true); poisTikk(dt); loba(dt); if (x.kapp) F().uks(4, 1); F().uks(1, x.magaja ? 1 : 0); F().uks(3, 0); if (x.magaja) magaja();
      if (lend) { lend.t += dt / .8; const g = sokkA(), u = Math.min(1, lend.t); g.position.lerpVectors(lend.a, lend.b, u); g.position.y += Math.sin(u * PI) * 1.9; g.rotation.set(u * 9, u * 4, 0); if (u >= 1) { if (lend.ok) g.removeFromParent(), delete mm.sokk; lend = null; } }
      else if (mm.sokk) { mm.sokk.removeFromParent(); delete mm.sokk; }
      if (!x.paber && (hingel -= dt) <= 0 && kaugus(...uksK(3)) < 12 && !M.nyyd && !M.raagib) { hingel = 9; say(dum(30.2, -14.75), uus('hing', ['PABERIT. keegi. palun', 'ma olen siin teinud eluplaane', 'ma maksan. ma ei maksa', 'kas pangakaart kõlbab v']), 2.8); }
      // the friend who holds the place gets bored
      if (!x.hoidja || M.nyyd || M.raagib) return;
      if (igav > 0) { if ((igav -= dt) <= 0) { igav = 0; igavAeg = 30; if (x.ees < 6) x.ees++; x.hoidja = 0; const h = hoidja(); if (h) M.vabaks(h); G.fx('hit'); G.toast('su sõber läks korraks baari. üks ronis ette', 'bad'); say(h || 'P', 'ma ainult vaatasin lahtist kraani', 2.6); } }
      else if ((igavAeg -= dt) <= 0) { igav = 7; say(hoidja() || 'P', uus('igav', ['mul hakkab igav, baar on sealsamas', 'ma näen õlut. õlu näeb mind', 'kaua veel, ma ei ole post']), 3); G.toast('kohahoidja vaatab baari poole', 'bad'); }
    },
    opts(l) {
      const x = o();
      if (igav > 0) l.push(op('karju', 'Karju: SEISA PAIGAL', () => { igav = 0; igavAeg = 30; G.fx('pick'); say('P', 'SEISA PAIGAL või ma räägin su emale', 2.4); M.siis(1.4, () => say(hoidja() || 'P', 'ok. seisan. vihaga', 2)); G.add(10, 'kohahoidja püsib'); }));
      pigista(l);
      if (!x.hoidja) { if (lahi(...slot(x.ees), 3.5)) l.push(op('hoidja', 'Jäta sõber kohta hoidma', () => { x.hoidja = 1; igavAeg = 22; G.fx('pick'); M.jutt([['P', 'seisa siin ja ära liiguta'], () => say(hoidja() || 'P', 'ma olen sellest paremaid pakkumisi saanud', 2.6)]); })); else if (!P.sc) l.push(op('kohale', 'Mine oma kohale', kohale)); return; }
      if (!x.magaja && lahi(...uksK(1), 2)) l.push(op('magaja', 'Ärata magaja', () => { say(dum(30.5, -19.15), 'khrrr... pfff... khrrr', 2); aratame(); }));
      if (!x.paber && lahi(...uksK(3), 2)) l.push(op('paber', 'Anna paberi asemel sokk', () => { say('P', 'mul on ainult üks asi mida sulle anda', 2.4); viskame(); }));
      if (!x.vest && lahi(...uksK(4), 2)) l.push(op('kapp', x.kapp ? 'Vaata veel kappi' : 'Tee uks 5 lahti', () => { x.kapp = 1; G.fx('clank'); say(dum(30.6, -12.55), 'KOPUTAMA EI ÕPETATUD V. see on mu riidekapp', 3); kysib(); }));
    },
    ok: () => tehtudUksed() == 3 && !M.nyyd && !M.raagib && !lend, skip() { Object.assign(o(), { hoidja: 1, magaja: 1, paber: 1, kapp: 1, vest: 1 }); M.lopp(); }
  });

  // ---------- 3. getting rid of the ones ahead
  let vihane = 0, jookseb = [], abiPooleli = 0, raputan = 0;
  // somebody leaves the queue and walks off
  const minema = (n, x, z) => { for (let i = 0; i < n && o().ees > 0; i++) { const q = jono.shift(); o().ees--; o().kaik = (o().kaik || 0) + 1; if (q) jookseb.push({ q, x, z: z + i, t: 0 }); } };
  const KYS = [['mis juhtus?', 'seal sees on inimene, sinine', 'ma ei tea, ma tulin ise ka pissile'], ['kas te olete üldse arst?', 'ma olen vestiga, küsimusi ei ole', 'ma vaatasin kord ühte sarja'], ['mis diagnoos on?', 'äge kemmerg, nakkav', 'tal on lihtsalt kurb']];
  const vale = () => { let n = 0, c = null, flip = Math.random() < .5 ? 1 : 0; abiPooleli = 1; M.alusta({ nimi: 'abi', joon: 1, get oige() { return flip; }, tick() { c ||= document.getElementById('lmP')?.getContext('2d'); if (!c || n > 2) return; c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; c.fillStyle = '#ffd23f'; c.font = '400 20px "Lilita One","Arial Black",sans-serif'; c.fillText('KIIRABI ' + (n + 1) + '/3', 180, 30); c.fillStyle = '#fff6df'; c.font = '700 19px "PT Sans",Arial,sans-serif'; c.fillText('„' + KYS[n][0] + '“', 180, 66); c.font = '700 14px "PT Sans",Arial,sans-serif'; c.fillText('A: ' + KYS[n][flip ? 2 : 1], 180, 112, 340); c.fillText('B: ' + KYS[n][flip ? 1 : 2], 180, 142, 340); },
    nupud: () => [...['Vasta A', 'Vasta B'].map((t, i) => [t, () => { const ok = i == flip || vead('abi') >= 3; say('P', KYS[n][i == flip ? 1 : 2], 2.2); if (!ok) { viga('abi'); M.lopp(); G.fx('hit'); M.siis(1.5, () => say(dum(24, -17.5, 1.7), uus('maris', ['õde Maris: see ei ole arst, ma õmblesin ta eile kokku', 'keegi saba tagant: vest on seest teistpidi', 'turvamees: näita diplomit']), 3)); return; } G.fx('pick'); flip = Math.random() < .5 ? 1 : 0; if (++n < 3) return; M.lopp(); o().abi = 1; minema(o().ees, 14, -24); G.add(70, 'päästsid elu. enda oma'); M.jutt([['P', 'KÕIK EEST ÄRA, KIIRABI'], G.who == 'boge' ? ['P', 'ma olen päriselt arst ja nüüd nad usuvad. vesti pärast'] : ['boge', 'viis aastat ülikooli ja temal piisab vestist'], muu('vargas', 'jorr ta isegi ei jooksnud õigesti', 0)]); }]), ['Lõpeta', () => M.lopp()]] }); };
  const nipid = samm({
    id: 'nipid',
    todo: () => o().ees > 0 ? `${o().ees} veel ees. saa neist lahti: ${[!o().olu && 'õllevale', !o().purk && 'purk', !o().abi && 'kiirabi'].filter(Boolean).join(', ') || 'trügi'}` : 'saba on sinu',
    mark: () => M.nyyd ? null : mk(...slot(o().ees), 2.3, 'SINU KOHT'),
    start() { this.cont(); o().hoidja = 0; o().ees = Math.max(4, Math.min(5, o().ees)); M.jutt([muu('habe', 'uksed on korras, aga need eespool ei ole'), muu('euro', 'ausalt seista on kõige kallim'), muu('kerb', 'mul on kolm plaani. kaks on kuriteod')]); },
    cont() { G.varu.rahu = true; vihane = 0; raputan = 0; jookseb = []; kaik = null; const h = hoidja(); if (h?.own?.koht == 'saba') M.vabaks(h); },
    tick(dt) {
      const x = o(); seisavad(true); poisTikk(dt); loba(dt); if (x.magaja) magaja(); F().uks(1, 1); F().uks(4, x.kapp ? 1 : 0);
      for (let i = jookseb.length - 1; i >= 0; i--) { const j = jookseb[i]; j.t += dt; if (kond(j.q, j.x, j.z, dt, 3.4) || j.t > 6) { M.rahvasAra(j.q); jookseb.splice(i, 1); } }
      if (vihane > 0 && !M.nyyd) { const [u, v] = slot(x.ees); kond(lisad.vihane, u + .7, v - .4, dt, 1.4); if ((vihane -= dt) <= 0) { vihane = 0; inimAra('vihane'); x.ees++; G.fx('hit'); G.toast('ta võttis oma koha tagasi', 'bad'); } }
    },
    opts(l) {
      const x = o();
      if (vihane > 0) l.push(op('teine', 'Ütle: see oli TEINE baar', () => { vihane = 0; G.fx('pick'); say('P', 'teine baar. mere pool. kiiresti, saab otsa', 2.6); const q = lisad.vihane; if (q) { delete lisad.vihane; jookseb.push({ q, x: 27, z: 5, t: 0 }); } G.add(20, 'valetasid kaks korda järjest, puhtalt'); }));
      pigista(l);
      if (!lahi(...slot(x.ees), 3.5)) { if (!P.sc) l.push(op('kohale', 'Mine oma kohale', kohale)); return; }
      if (vihane > 0 || x.ees <= 0) return;
      if (!x.olu) l.push(op('olu', 'Valeta: baaris tasuta õlu', () => M.noel({ nimi: 'ÜTLE USUTAVA NÄOGA', nupp: 'Karju', mitu: 1, laius: .2 + vead('olu') * .14, valja: 'Ära veel', lopp(h, i, loobus) { if (loobus) return; if (!h && vead('olu') < 3) { viga('olu'); o().pois = Math.min(99, o().pois + 5); say('P', 'baaris... on... midagi... tasuta', 2.4); M.siis(1.5, () => say(pick(hulk()) || kaaslane(), uus('eiusu', ['tasuta asju pole, ma olen abielus', 'su silm tõmbleb', 'kui oleks, siis sa oleks juba seal']), 2.6)); return; } x.olu = 1; say('P', 'BAARIS JAGATAKSE TASUTA ÕLUT', 2.4); G.fx('boing'); minema(2, 27, 5); G.add(50, 'kaks jooksid baari poole'); M.siis(9, () => { if (!G.S.lugu || G.lugu1?.sammud[G.S.lugu.i] !== nipid || x.ees <= 0) return; if (inim('vihane', 'petetud Sass', { top: 0xc8463c, age: 44, belly: 1.3, beard: 1 }, 27, -9)) { vihane = 10; say(lisad.vihane, 'SEAL POLE MIDAGI TASUTA', 3); G.toast('petetud tuleb tagasi', 'bad'); } }); } })));
      if (!x.purk && !raputan) { l.push(op('purk', 'Anna eesmisele terve purk', () => { x.purk = 1; G.fx('pick'); minema(1, 24, -9); G.add(40, 'altkäemaks vastu võetud'); M.jutt([['P', 'purk sulle, koht mulle'], () => say(dum(24, -9.5), 'aus diil. ma pissin purki tagasi', 2.8)]); }));
        l.push(op('raputa', 'Raputa purki enne andmist', () => { raputan = 1; G.fx('swing'); M.toon(200, .8, .12, 'sawtooth', 0, 900); const [u, v] = slot(Math.max(0, x.ees - 1)), ise = Math.random() < .4; M.siis(.8, () => { x.purk = 1; raputan = 0; G.fx('splash'); G.puff(ise ? P.p.clone().setY(P.p.y + 1.4) : wp(u, v, 1.6), 30, 0xf4e8b0, { sp: 3, up: 3, s: .09 }); minema(1, 2, 26); if (ise) x.pois = Math.min(99, x.pois + 12); G.add(ise ? 30 : 60, ise ? 'purk lendas lõhki, mõlema näkku' : 'ta läks merre näost vahtu pesema'); say(dum(u, v, 1.7), 'AI MU SILM. ma lähen merre', 2.6); M.siis(1.8, () => say(ise ? 'P' : kaaslane(), ise ? 'ja nüüd tahan veel rohkem pissida' : 'purk üks, inimene null', 2.4)); G.save(); }); })); }
      if (!x.abi && x.vest) l.push(op('abi', 'Mängi kiirabi', vale));
      if (x.olu && x.purk && x.abi && x.ees > 0) l.push(op('trygi', 'Trügi niisama ette', () => { minema(1, 20, -10); G.fx('hit'); say('P', 'vabandust, ma olen siin sündinud', 2.4); }));
    },
    ok: () => o().ees <= 0 && !M.nyyd && !M.raagib && !jookseb.length && !vihane, skip() { o().ees = 0; inimAra('vihane'); M.lopp(); }
  });

  // ---------- 4. inside booth nr 7: hold the aim while the crowd rocks it
  const sisse7 = () => { if (M.hoiab && P.sc.pel) return; const [X, Z] = lin(...UKS7); M.hold({ pel: 1, x: X, y: maa(...UKS7), z: Z, face: A() + PI / 2, pose() { P.peidus = 1; }, vaade: (c, dt) => { const q = mm.vets; if (!q) return; P.peidus = 1; q.g.updateMatrixWorld(true); const valjas = o().umber || G.lugu1?.sammud[G.S.lugu?.i] === umber; let at, f; if (valjas) { const [u, v] = lin(24.4, -11.4); c.position.set(u, maa(24.4, -11.4) + 3, v); at = wp(31.6, -8.1, 1); f = c.aspect < 1 ? 66 : 48; } else { c.position.copy(q.p.localToWorld(V(-1.3, 1.95, .12))); at = q.p.localToWorld(V(-.55, .55, 0)); f = c.aspect < 1 ? 80 : 68; } c.lookAt(at); if (!valjas) c.rotateZ(kiik * .5); if (Math.abs(c.fov - f) > .1) { c.fov = f; c.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; } }, { out: [X, maa(...UKS7), Z, A() - PI / 2] }); };
  const valja7 = () => { M.lase(); P.peidus = 0; kalle = 0; };
  const sihi = () => {
    const x = o(); let a = .1, v = 0, t = 0, jargmine = 3.5, suund = 1, hoiatus = 0, touge = 0, uks = 0, ukseni = 8, c = null, tilk = 0, ulatus = 0; const kergem = vead('siht') >= 3;
    M.alusta({ nimi: 'siht', joon: 1, get a() { return a; }, get v() { return v; }, get uks() { return uks; }, tick(dt) {
      t += dt; const d = M.purju(), inp = G.inp?.x || 0;
      if ((jargmine -= dt) <= 0 && !hoiatus && !touge) { suund = Math.random() < .5 ? -1 : 1; hoiatus = 1.1; M.toon(140, .25, .1, 'square'); }
      if (hoiatus > 0 && (hoiatus -= dt) <= 0) { hoiatus = 0; touge = .6; G.fx('hit'); jargmine = 2.4 + Math.random() * 1.5; }
      if (touge > 0) touge = Math.max(0, touge - dt);
      v += ((touge > 0 ? suund * 1.7 : 0) + Math.sin(t * 2.1) * (.25 + d * .3) + a * .25 + inp * 2.6) * dt; v *= Math.pow(.3, dt); a += v * dt; if (Math.abs(a) > 1) { a = Math.sign(a); v *= -.4; }
      if (uks > 0) { if ((uks -= dt) <= 0) { uks = 0; x.maha += .15; v += (Math.random() < .5 ? -1 : 1) * .8; G.fx('smash'); say(dum(29.3, -8.1), uus('lahti', ['oi. vabandust. ilus vaade merele pole', 'ma arvasin et siin on saun', 'kas sa lõpetad v']), 2.4); } }
      else if ((ukseni -= dt) <= 0) { ukseni = 8 + Math.random() * 3; uks = 2.6; M.toon(520, .1, .12, 'square'); M.toon(520, .1, .12, 'square', .16); }
      kalle = a * .05 + (touge > 0 ? -suund * .13 * Math.sin(touge / .6 * PI) : 0);
      const sees = Math.abs(a) < (kergem ? .55 : .34); if (sees) x.tyhi = Math.min(1, x.tyhi + dt / 17); else { x.maha += dt / (kergem ? 20 : 8); ulatus += dt; }
      x.pois = Math.max(0, (x.enne || 90) * (1 - x.tyhi)); if ((tilk -= dt) <= 0) { tilk = .12; M.toon(sees ? 900 + Math.random() * 500 : 180 + Math.random() * 80, .07, sees ? .035 : .05, 'sine'); }
      if (ulatus > 3) { ulatus = 0; say(dum(29.3, -8.1), uus('mooda', ['ma kuulen et sa lased mööda', 'see hääl ei ole auk', 'seina peale pole vaja', 'su kingad. mõtle oma kingadele']), 2.4); }
      c ||= document.getElementById('lmP')?.getContext('2d'); if (c) { const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, K = (s, x, y, n, col = '#fff6df', al = 'center') => { c.font = `400 ${n}px "Lilita One","Arial Black",sans-serif`; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y, 340); };
        c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); c.save(); c.translate(180, 92); c.rotate(kalle * 1.4); const el = (y, rx, ry, col) => { c.beginPath(); c.ellipse(0, y, rx, ry, 0, 0, 7); c.fillStyle = col; c.fill(); }; el(-8, 74, 32, '#9aa4ac'); el(-8, 60, 24, '#f2efe6'); el(-6, 49, 17, '#12303c'); c.restore();
        const X = 180 + a * 140, Y = 84 + Math.sin(t * 7) * 2; c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.moveTo(180, 170); c.quadraticCurveTo(180 + a * 40, 40, X, Y); c.stroke(); for (let i = 0; i < 5; i++) R(X - 10 + Math.random() * 20, Y - 6 + Math.random() * 12, 3, 3, sees ? '#fff6a0' : '#ff9a5a');
        R(20, 146, 150, 12, '#5b4a3a'); R(20, 146, 150 * x.tyhi, 12, '#5aa84a'); R(190, 146, 150, 12, '#5b4a3a'); R(190, 146, 150 * Math.min(1, x.maha), 12, '#c8a02a'); K('tühjaks', 95, 141, 12); K('põrandale', 265, 141, 12);
        if (uks > 0) K('KEEGI TÕMBAB UST!', 180, 30, 22, '#ff9a8a'); else if (hoiatus > 0) K(suund > 0 ? 'RAHVAS VASAKULT  >>' : '<<  RAHVAS PAREMALT', 180, 30, 20, '#ffd23f'); else K(sees ? 'potti' : 'MÖÖDA', 180, 30, 20, sees ? '#b8ff9a' : '#ff9a8a'); }
      // the floor is full: out and again; the fourth time it goes through anyway
      if (x.maha >= 1) { x.maha = 1; if (!kergem) { viga('siht'); x.tyhi = x.maha = 0; x.pois = x.enne || 90; M.lopp(); valja7(); G.fx('splash'); G.toast('PÕRAND ON TÄIS. visati välja', 'bad'); G.add(-10, 'uputasid kemmergu'); M.jutt([muu('habe', 'välja. pühi jalad ja uuesti'), ['P', 'see põrand oli juba enne märg']]); return; } x.tyhi = 1; G.toast('põrand on täis, põis on tühi. loeme ära', 'bad'); }
      if (x.tyhi >= 1) { M.lopp(); kalle = 0; G.fx('pick'); G.add(x.maha < .2 ? 120 : 60, x.maha < .2 ? 'kirurgiline täpsus loksuvas kastis' : 'tühi. põrand mitte'); M.jutt([['P', x.maha < .2 ? 'aaaah. see oli mu elu parim hetk' : 'aaaah. põrandast ei räägi me kunagi'], 1.2]); }
    }, nupud: () => [['Kalluta vasakule', () => { v -= .55; G.fx('pick'); }], ['Kalluta paremale', () => { v += .55; G.fx('pick'); }], ['Hoia ust kinni', () => { if (uks > 0) { uks = 0; ukseni = 9; G.fx('clank'); say('P', uus('hoiaust', ['KINNI ON', 'siin sees on inimene ja ta on hõivatud', 'järgmine tund on minu']), 2); } else v += (Math.random() < .5 ? -1 : 1) * .25; }], ['Lõpeta', () => { M.lopp(); valja7(); say('P', 'ei. ei saa veel minna, tuleb tagasi minna', 2.4); }]] });
  };
  const sees = samm({
    id: 'sees',
    todo: () => M.hoiab ? 'sihi potti: kalluta vastu ja hoia ust' : 'ainus vaba on kemmerg nr 7. mine sisse',
    mark: () => M.hoiab ? null : mk(...UKS7, 2.3, 'KEMMERG 7'),
    start() { this.cont(); G.toast('SABA ON SINU. kõik kuus on jälle täis', 'huge'); M.jutt([muu('habe', 'võta seitsmes, seda keegi ei taha'), ['P', 'miks'], muu('vargas', 'jorr see ei ole maa küljes kinni', 'see ei ole maa küljes kinni'), ['P', 'ma ei kuulnud seda, ma lähen']]); },
    cont() { G.varu.rahu = true; kalle = 0; kaik = null; },
    tick() { const x = o(); seisavad(true); if (x.magaja) magaja(); F().uks(1, 1); if (!x.tyhi) { x.enne = Math.max(80, x.pois); x.pois = Math.min(100, x.pois + .002); } if (!M.hoiab && x.tyhi >= 1) sisse7(); },
    opts(l) {
      const x = o(); if (x.tyhi >= 1) return;
      if (!M.hoiab) { if (lahi(...UKS7, 2.6)) l.push(op('sisse', x.tyhi > 0 ? 'Mine tagasi ja lõpeta' : 'Astu kemmergusse nr 7', () => { sisse7(); G.fx('clank'); sihi(); })); else if (!P.sc) l.push(op('juurde', 'Mine seitsmenda ukse juurde', () => { const [X, Z] = lin(...UKS7); P.p.set(X, maa(...UKS7) + .05, Z); P.v.set(0, 0, 0); })); }
      else { l.push({ ...op('aim', 'Sihi edasi', sihi), sc: 1 }); l.push(lahku({ ...op('valja', 'Tule välja', valja7), sc: 1 })); }
    },
    ok: () => o().tyhi >= 1 && !M.nyyd && !M.raagib, skip() { o().tyhi = 1; o().pois = 0; M.lopp(); kalle = 0; sisse7(); }
  });

  // ---------- 5. the boys tip it over
  let kiigub = 0, ut = 0;
  const kummuli = () => { const x = o(); x.umber = 1; kiigub = 0; G.fx('smash'); M.toon(80, 1, .2, 'sawtooth', 0, 40); G.toast('KÜMME. ÜHEKSA. LÄKS', 'huge'); M.siis(.5, () => { G.fx('splash'); G.puff(wp(32.4, -8.1, .6), x.hoidis >= 2 ? 30 : 60, 0x2a7ad0, { sp: 4, up: 5, s: .12 }); }); G.add(40 + (x.hoidis || 0) * 20, x.hoidis >= 2 ? 'hoidsid seintest kinni, ainult pool sinist' : 'lendasid nagu kurk purgis'); M.jutt([1.2, muu('vargas', 'JORR KUKKUS ILUSTI', 'KUKKUS ILUSTI'), () => say(dum(32.6, -8.1, 1.6), 'te olete surnud. kõik. ükshaaval', 3), 2.4, muu('boge', 'liigutab jalgu, seega elab. ravi lõpetatud', 'liigutab jalgu. elab'), muu('euro', 'kemmergu rent läheb sinu nimele')]); };
  const hoidma = () => M.noel({ nimi: 'HOIA SEINTEST KINNI', nupp: 'Haara', mitu: 3, laius: .3, kiirus: 1, valja: null, teeb(ok, i) { kiigub = i; G.fx('swing'); say(dum(29, -8.1, 1.8), ['ÜKS', 'KAKS', 'KOLM'][i - 1], 1.4); }, lopp(h) { o().hoidis = h; kummuli(); } });
  const umber = samm({
    id: 'umber',
    todo: () => o().umber ? 'roni kemmergust välja' : 'midagi kõigutab su kemmergut. hoia kinni',
    mark: () => null,
    start() { this.cont(); M.jutt([muu('habe', 'poisid. vaadake. ta on seal sees'), muu('kerb', 'see kast ei ole millegi küljes'), muu('vargas', 'jorr mina loen', 'mina loen')]); },
    cont() { G.varu.rahu = true; kiigub = 0; ut = 0; kaik = null; },
    tick(dt, t) {
      const x = o(); ut += dt; F().uks(1, 1); if (x.umber == 2) return; sisse7();
      seisavad(false); let i = 0; for (const g of sobrad()) { const k = i++; if (g.own?.koht === 'lykkab') continue; const [X, Z] = lin(29.3, -9 + k * .65); if (!W.on(X, Z)) continue; if (g.own?.lm) M.vabaks(g); M.laval(g, { x: X, z: Z, y: W.ground(X, Z), face: A() + PI / 2, pose: (m, t) => { const s = o().umber ? 0 : Math.max(0, Math.sin(t * 3)); m.torso.rotation.x = .25 + s * .2; m.armL.rotation.x = m.armR.rotation.x = o().umber ? -2.7 : -1.5 - s * .2; } }); g.own.koht = 'lykkab'; }
      kalle = x.umber ? 0 : Math.sin(t * 3) * (.03 + kiigub * .045);
      if (!x.umber && !M.nyyd && !M.raagib && ut > 1) hoidma();
    },
    opts(l) { if (o().umber != 1 || M.raagib) return; l.push({ ...op('roni', 'Roni välja', () => { o().umber = 2; G.fx('clank'); valja7(); const [X, Z] = lin(29.6, -8.1); P.p.set(X, maa(29.6, -8.1) + .05, Z); G.puff(P.p.clone().setY(P.p.y + 1), 20, 0x2a7ad0, { sp: 2, up: 3, s: .1 }); G.cv.yaw = A() - PI / 2; M.jutt([['P', 'ma olen sinine. ma olen üleni sinine'], muu('habe', 'sobib sulle'), muu('kerb', 'mine merre. kaugele')]); }), sc: 1 }); },
    ok: () => o().umber == 2 && !M.raagib, skip() { o().umber = 2; M.lopp(); valja7(); }
  });

  // ---------- 6. the wash
  const loputa = samm({
    id: 'loputa',
    todo: () => 'mine merre ja loputa sinine maha',
    mark: () => M.nyyd || o().pestud ? null : mk(...VESI, 2.5, 'MERI'),
    start() { this.cont(); },
    cont() { G.varu.rahu = true; kaik = null; for (const g of G.crew) if (g.own?.lm) M.vabaks(g); },
    tick() {},
    opts(l) {
      if (o().pestud || P.sc || M.raagib) return;
      if (lahi(...VESI, 7)) l.push(op('pese', 'Loputa ennast', () => M.vahel({ nimi: 'KÜÜRI SININE MAHA', nupud: ['Kasta', 'Küüri'], mitu: 10, teeb() { G.fx('splash'); G.puff(P.p.clone().setY(P.p.y + .9), 8, 0x2a7ad0, { sp: 2, up: 2, s: .08 }); }, lopp() { if (o().pestud) return; o().pestud = 1; G.save(); G.add(40, 'Pärnu laht on nüüd sinisem kui enne'); M.jutt([['P', 'külm. puhas. ja mul on uuesti häda'], muu('habe', 'saba on seal, kus sa jätsid'), muu('boge', 'seekord mine vette ja ole vait')]); } })));
      else if (kaugus(...VESI) > 7) l.push(op('jookse', 'Jookse otse mere äärde', () => { const [X, Z] = lin(VESI[0] + 1, VESI[1] - 4); P.p.set(X, W.ground(X, Z) + .1, Z); P.v.set(0, 0, 0); G.cv.yaw = A(); }));
    },
    ok: () => !!o().pestud && !M.nyyd && !M.raagib, skip() { o().pestud = 1; M.lopp(); }
  });

  return {
    id: 'parnu_peldik', nimi: 'Kemmergu järjekord',
    sammud: [saba, uksed, nipid, sees, umber, loputa],
    lopp() {
      M.kinni(); G.hiljem(5.2, () => { const j = G.varu.juht, q = j?.siht; if (!q) return; for (const d of document.querySelectorAll('#toasts>div')) if (d.textContent.startsWith('järgmine:')) d.textContent = `järgmine: ${q.nimi}, ${j.maaT(q)}`; }); P.peidus = 0; P.kiirus = 1; kalle = kiik = 0; G.varu.rahu = false; riba.remove(); stiil.remove(); tokid.forEach(e => e.remove()); jono = []; lisad = {}; jookseb = []; kaik = null;
      for (const k in mm) { (mm[k].g || mm[k]).removeFromParent(); delete mm[k]; } vest?.removeFromParent(); plekk?.removeFromParent(); vest = plekk = null;
      const f = F(); if (f) { f.kemmergud(true); for (let i = 0; i < 6; i++) f.uks(i, 0); }
    }
  };
});
