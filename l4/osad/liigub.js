// Buttons that used to only say a line now also move something. One place for it: a table "place:action id" -> what happens, played after the button's own fn.
// Another file adds its own rows with G.varu.liigub.lisa({ 'place:id': 'spec' }); a build step of a place may also call G.varu.liigub.tee(spec, K or null, { x, z, y }).
// spec: words joined with '+'. kind.arg.colour
//   v.shape  into the hand, looked at, put back        a.item  given (stays in the hand if it is empty)    s.item  eaten or drunk
//   l.shape  kicked away        h.shape  thrown        t.shape  tips over and stands up      r.shape  shaken      k.shape  spins     o.shape  swings
//   u  a door opens            d  a drawer slides out  w water   z steam   c confetti/crumbs   m notes   g a lamp glows
//   p.move   only him: katsu koputa tants kummardus kaed hupe piilu lehvita pildista katekoverdus jalg tirib
Osa(G => {
  const T = G.T, W = G.W, P = G.P, PI = Math.PI, MAT = {}, GEO = {};
  const mat = c => MAT[c] ||= new T.MeshLambertMaterial({ color: c }), box = (w, h, d) => GEO[`b${w},${h},${d}`] ||= new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 10) => GEO[`c${a},${b},${h},${n}`] ||= new T.CylinderGeometry(a, b, h, n), ball = r => GEO['s' + r] ||= new T.SphereGeometry(r, 9, 7), tor = (r, t) => GEO[`t${r},${t}`] ||= new T.TorusGeometry(r, t, 6, 16);
  const m = (g, geo, c, x = 0, y = 0, z = 0, rz = 0, rx = 0) => { const q = new T.Mesh(geo, mat(c)); q.position.set(x, y, z); q.rotation.set(rx, 0, rz); g.add(q); return q; };

  // shapes, about hand size, centred. c: colour of the main part
  const KUJU = {
    klaas: (g, c = 0x8a1830) => { m(g, cyl(.045, .02, .07), c, 0, .06); m(g, cyl(.006, .006, .08, 6), 0xd8e8f0); m(g, cyl(.035, .035, .008), 0xd8e8f0, 0, -.04); },
    kauss: (g, c = 0xd08830) => { m(g, cyl(.11, .06, .07, 14), 0xf0ece0); m(g, cyl(.098, .098, .012, 14), c, 0, .034); m(g, box(.02, .02, .16), 0xb0b4b8, .07, .06); },
    banaan: (g, c = 0xf0d030) => { for (let i = -1; i <= 1; i++) m(g, cyl(.028, .028, .085, 7), c, i * .07, -Math.abs(i) * .025, 0, PI / 2 + i * .45); },
    porgand: (g, c = 0xe87820) => { m(g, cyl(.035, .006, .2, 8), c); m(g, cyl(.02, .004, .07, 6), 0x3a8a3a, 0, .13); },
    muna: (g, c = 0xf4ecd8) => { m(g, ball(.05), c).scale.set(1, 1.3, 1); },
    asi: (g, c = 0x8a6a4a) => m(g, box(.14, .12, .12), c),
    raamat: (g, c = 0x8a2f28) => { m(g, box(.18, .24, .04), c); m(g, box(.165, .22, .044), 0xf0ead8, .012); },
    paber: (g, c = 0xf2eede) => { m(g, box(.2, .27, .006), c); for (let i = 0; i < 5; i++) m(g, box(.14, .008, .008), 0x555a60, 0, .08 - i * .038, .001); },
    kivi: (g, c = 0x8b8b86) => { m(g, ball(.09), c).scale.set(1.2, .8, 1); },
    pudel: (g, c = 0x2f6a3c) => { m(g, cyl(.045, .045, .17), c); m(g, cyl(.016, .03, .08), c, 0, .12); m(g, cyl(.018, .018, .02), 0xd8b040, 0, .165); },
    tops: (g, c = 0xf0f0f0) => { m(g, cyl(.05, .038, .11), c); m(g, cyl(.043, .043, .012), 0x5a3418, 0, .052); },
    purk: (g, c = 0xc03a2a) => { m(g, cyl(.05, .05, .13), c); m(g, cyl(.052, .052, .014), 0xd0d0d0, 0, .072); },
    pall: (g, c = 0xe0e0e0) => { m(g, ball(.12), c); m(g, tor(.12, .012), 0x222222); },
    vorst: (g, c = 0x9a4a32) => { m(g, cyl(.028, .028, .2, 8), c, 0, 0, 0, PI / 2); for (const s of [-1, 1]) m(g, ball(.028), c, s * .1); },
    sai: (g, c = 0xd99a4a) => { m(g, ball(.08), c).scale.set(1.5, .75, .9); for (const x of [-.04, .02, .08]) m(g, box(.015, .01, .1), 0xf2d8a0, x - .02, .058); },
    kook: (g, c = 0x6a3a22) => { m(g, cyl(.1, .1, .06, 12), c); m(g, cyl(.102, .102, .016, 12), 0xf6e6d0, 0, .036); m(g, ball(.022), 0xc02a3a, 0, .065); },
    jaatis: (g, c = 0xf4c6d0) => { m(g, cyl(.045, .006, .13, 8), 0xc8904a, 0, -.04); m(g, ball(.055), c, 0, .05); },
    kala: (g, c = 0x8aa0ae) => { m(g, ball(.06), c).scale.set(2, .8, .6); m(g, cyl(.001, .055, .08, 4), c, -.14, 0, 0, -PI / 2); m(g, ball(.012), 0x101010, .075, .012, .034); },
    oun: (g, c = 0xc0392b) => { m(g, ball(.065), c); m(g, cyl(.006, .006, .04, 5), 0x4a3018, 0, .075); },
    lill: (g, c = 0xe85a8a) => { m(g, cyl(.007, .007, .28, 5), 0x3a7a3a); for (let i = 0; i < 5; i++) m(g, ball(.028), c, Math.cos(i * 1.26) * .035, .15 + Math.sin(i * 1.26) * .035); m(g, ball(.022), 0xf0d030, 0, .15, .015); },
    myts: (g, c = 0x3a4a7a) => { m(g, ball(.12), c).scale.set(1, .6, 1); m(g, box(.14, .015, .1), c, 0, -.03, .13); },
    kiiver: (g, c = 0xe8c020) => { m(g, ball(.14), c).scale.set(1, .75, 1); m(g, cyl(.165, .165, .018, 14), c, 0, -.04); },
    telefon: (g, c = 0x20242a) => { m(g, box(.08, .16, .018), c); m(g, box(.068, .13, .02), 0x6aa8d8); },
    voti: (g, c = 0xc8a030) => { m(g, tor(.04, .012), c); m(g, box(.14, .018, .012), c, .11); m(g, box(.018, .04, .012), c, .16, -.02); },
    mynt: (g, c = 0xd8b040) => m(g, cyl(.05, .05, .01, 14), c, 0, 0, 0, 0, PI / 2),
    kast: (g, c = 0xa07848) => { m(g, box(.36, .26, .28), c); m(g, box(.37, .03, .06), 0x70502c); },
    pang: (g, c = 0x8a96a0) => { m(g, cyl(.13, .1, .22), c); m(g, tor(.11, .008), 0x444444, 0, .11); },
    haamer: (g, c = 0x8a6a40) => { m(g, cyl(.018, .018, .32, 7), c); m(g, box(.14, .06, .06), 0x50545a, 0, .17); },
    ratas: (g, c = 0x7a5a38) => { m(g, tor(.26, .028), c); for (let i = 0; i < 4; i++) m(g, box(.52, .025, .025), c, 0, 0, 0, i * PI / 4); m(g, ball(.05), 0x303030); },
    kell: (g, c = 0xb8902c) => { m(g, cyl(.07, .16, .22, 12), c, 0, -.14); m(g, tor(.15, .016), c, 0, -.25, 0, 0, PI / 2); m(g, ball(.04), 0x3a3020, 0, -.27); m(g, box(.05, .05, .05), 0x50402a); },
    kang: (g, c = 0x303236) => { m(g, cyl(.016, .016, .8, 8), 0xb8bcc0, 0, 0, 0, PI / 2); for (const s of [-1, 1]) m(g, cyl(.11, .11, .06, 14), c, s * .32, 0, 0, PI / 2); },
    tool: (g, c = 0x7a5432) => { m(g, box(.4, .05, .4), c, 0, -.05); m(g, box(.4, .45, .05), c, 0, .2, -.18); for (const x of [-.16, .16]) for (const z of [-.16, .16]) m(g, box(.05, .42, .05), c, x, -.28, z); },
    part: (g, c = 0xf0d040) => { m(g, ball(.1), c).scale.set(1.3, .85, 1); m(g, ball(.06), c, .1, .1); m(g, box(.06, .02, .04), 0xe07020, .17, .09); m(g, ball(.012), 0x101010, .12, .125, .05); },
    lipp: (g, c = 0x2a6ac0) => { m(g, cyl(.012, .012, .7, 6), 0x8a8a8a); m(g, box(.3, .07, .008), c, .16, .3); m(g, box(.3, .07, .008), 0x111111, .16, .23); m(g, box(.3, .07, .008), 0xf4f4f4, .16, .16); },
  };
  const uus = (k, c) => { const g = new T.Group(); (KUJU[k] || KUJU.asi)(g, c); return g; }, suur = (k, c) => { const g = uus(k, c); g.scale.setScalar(k == 'tool' || k == 'ratas' || k == 'kang' ? 1.15 : 1.7); return g; };

  // things one can eat or be given
  const SOOK = { vein: ['klaas veini', 'klaas', 0x8a1830], supp: ['supp', 'kauss', 0xd08830], banaan: ['banaan', 'banaan'], sai: ['saia', 'sai'], kook: ['kooki', 'kook'], jaatis: ['jäätist', 'jaatis'], vorst: ['vorsti', 'vorst'], kala: ['kala', 'kala'], oun: ['õun', 'oun'], kohv: ['kohv', 'tops', 0xf0f0f0], vesi: ['klaas vett', 'tops', 0xbfe0f0], piim: ['piim', 'pudel', 0xf4f4f0], kali: ['kali', 'pudel', 0x6a3414], rohi: ['rohulonks', 'pudel', 0x3a5a8a] },
    ASJAD = { porgand: ['porgand', 'porgand'], maasikas: ['karp maasikaid', 'oun', 0xe0303a], pakk: ['pakk', 'asi', 0xc8a878], sidrun: ['sidrun', 'oun', 0xf0d830], muna: ['muna', 'muna'], tops: ['tops', 'tops', 0xf0f0f0], pudel: ['pudel', 'pudel'], purk: ['purk', 'purk'], kivi2: ['asi', 'asi'], lill: ['lill', 'lill'], raamat: ['raamat', 'raamat'], paber: ['paber', 'paber'], kivi: ['kivi', 'kivi'], pall: ['pall', 'pall'], voti: ['võti', 'voti'], myts: ['müts', 'myts'], kiiver: ['kiiver', 'kiiver'], haamer: ['haamer', 'haamer'], part: ['kummipart', 'part'], lipp: ['lipuke', 'lipp'], mynt: ['münt', 'mynt'] };
  const KEY = k => G.item[k] && !SOOK[k] && !ASJAD[k] ? k : 'lg_' + k;
  for (const [k, [n, kuju, c]] of Object.entries({ ...SOOK, ...ASJAD })) G.item['lg_' + k] ||= { n, joob: 0, ...(/^(supp|banaan|sai|kook|jaatis|vorst|kala|oun|porgand|maasikas|sidrun|muna)$/.test(k) ? { sook: 1 } : {}), make: () => uus(kuju, c) };

  // ---------- what is moving right now
  const kaib = [];
  const lisa = (sec, g, step, lopp) => { const e = { t: 0, T: sec, g, step, lopp }; if (g) G.scene.add(g); step?.(0, e); kaib.push(e); while (kaib.length > 12) ara(kaib.shift()); return e; };
  const ara = e => { e.g?.removeFromParent(); e.lopp?.(); };
  let zest = null; const sin = Math.sin, k01 = v => Math.max(0, Math.min(1, v)), kumer = u => sin(PI * k01(u)), sisse = u => k01(u * 4) * k01((1 - u) * 4);
  // him: arms, head, body. Runs after the game's own pose
  const ZEST = {
    katsu: [.9, (m, u) => { const e = sisse(u); m.armR.rotation.set(-1.35 * e, 0, .1); m.armR.userData.k.rotation.x = -.25 * e; m.head.rotation.x = .12 * e; }],
    votab: [1.6, (m, u) => { const e = sisse(u); m.armR.rotation.set(-1.15 * e, 0, .1); m.armR.userData.k.rotation.x = -.85 * e; m.head.rotation.x = .3 * e; }],
    koputa: [1.1, (m, u) => { m.armR.rotation.set(-1.4, 0, .15); m.armR.userData.k.rotation.x = -.7 - Math.abs(sin(u * PI * 4)) * .6; }],
    viskab: [1, (m, u) => { m.armR.rotation.set(u < .35 ? -2.9 * (u / .35) : -2.9 + (u - .35) * 3.6, 0, .2); m.armR.userData.k.rotation.x = u < .35 ? -1.2 : -.2; m.torso.rotation.x = u < .35 ? -.14 : .16; }],
    jalg: [.8, (m, u, body) => { m.legR.rotation.x = -1.35 * kumer(u * 1.4) + (u < .2 ? .5 : 0); m.armL.rotation.z = .7 * kumer(u); m.armR.rotation.z = -.7 * kumer(u); }],
    tirib: [1.3, (m, u) => { const e = sisse(u); for (const a of [m.armL, m.armR]) { a.rotation.x = -1.5 * e; a.userData.k.rotation.x = -.9 * e * kumer(u); } m.torso.rotation.x = -.22 * kumer(u); }],
    piilu: [1.6, (m, u) => { const e = sisse(u); m.torso.rotation.x = .5 * e; m.head.rotation.x = -.2 * e; }],
    kummardus: [1.8, (m, u) => { const e = sisse(u); m.torso.rotation.x = .9 * e; m.head.rotation.x = .25 * e; }],
    kaed: [1.6, (m, u) => { const e = sisse(u); m.armL.rotation.z = 2.6 * e; m.armR.rotation.z = -2.6 * e; m.head.rotation.x = -.35 * e; }],
    lehvita: [1.6, (m, u) => { m.armR.rotation.set(0, 0, -2.5 * sisse(u)); m.armR.userData.k.rotation.x = 0; m.armR.userData.k.rotation.z = sin(u * 16) * .7 * sisse(u); }, m => { m.armR.userData.k.rotation.z = 0; }],
    pildista: [1.5, (m, u) => { const e = sisse(u); for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-1.45 * e, 0, -.3 * s * e); a.userData.k.rotation.x = -.5 * e; } }],
    hupe: [.9, (m, u, body) => { if (body) m.g.position.y += kumer(u) * .55; m.armL.rotation.z = 2 * kumer(u); m.armR.rotation.z = -2 * kumer(u); m.legL.rotation.x = -.5 * kumer(u); }],
    tants: [3, (m, u, body) => { const s = sin(u * 30); m.armL.rotation.set(-.6 + s * .6, 0, 1.2); m.armR.rotation.set(-.6 - s * .6, 0, -1.2); m.legL.rotation.x = Math.max(0, s) * -.5; m.legR.rotation.x = Math.max(0, -s) * -.5; if (body) { m.g.position.y += Math.abs(s) * .07; m.g.rotation.y += sin(u * 8) * .6; } }],
    katekoverdus: [3.2, (m, u, body) => { if (!body) return; const s = Math.abs(sin(u * PI * 4)); m.g.rotation.x = 1.38; m.g.position.y += .2 + s * .22; for (const a of [m.armL, m.armR]) { a.rotation.set(-1.4, 0, 0); a.userData.k.rotation.x = -(1 - s) * 1.1; } }],
  };
  const poosid = () => { const n = G.varu.nupud ||= {}; if (n.lgPoos) return; const vana = n.poos; n.lgPoos = 1; n.poos = (m, t) => { vana?.call(n, m, t); if (zest) { const [, f] = ZEST[zest.k]; f(m, zest.t / ZEST[zest.k][0], !P.sc && !P.car); } }; };
  const liigu = k => { if (zest) zest.lopp?.(ALLM()); if (ZEST[k]) zest = { k, t: 0, lopp: ZEST[k][2] }; };
  const ALLM = () => G.ALL[G.who].m;

  // where the thing is: in front of him, towards the spot of the button, at y above the floor
  const koht = (f, q) => { let dx = 0, dz = 0; if (q && f) { const [x, z] = W.linna(f, q.x, q.z); dx = x - P.p.x; dz = z - P.p.z; } else if (q) { dx = q.x - P.p.x; dz = q.z - P.p.z; }
    const d = Math.hypot(dx, dz), a = d > .25 ? Math.atan2(dx, dz) : P.face, r = Math.max(.55, Math.min(1, d || .7)); if (!P.sc && !P.car) P.face = a; return { a, x: P.p.x + sin(a) * r - Math.cos(a) * .42, y: P.p.y, z: P.p.z + Math.cos(a) * r + sin(a) * .42, r }; };
  const kaes = () => ({ x: P.p.x + sin(P.face) * .38 - Math.cos(P.face) * .2, y: P.p.y + 1.12, z: P.p.z + Math.cos(P.face) * .38 + sin(P.face) * .2 });
  const sega = (o, a, b, u) => o.position.set(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.z + (b.z - a.z) * u);
  const pritsi = (p, c, n, o) => G.puff(new T.Vector3(p.x, p.y, p.z), n, c, o);

  const FX = {
    v(p, k, c) { const g = suur(k, c), a = { x: p.x, y: p.y + 1, z: p.z }; liigu('votab'); lisa(2, g, u => { const b = kaes(); b.x -= Math.cos(P.face) * .3; b.z += sin(P.face) * .3; b.y += .32; const e = u < .25 ? u / .25 : u > .75 ? (1 - u) / .25 : 1; sega(g, a, b, k01(e)); g.rotation.y = p.a + PI + (u > .25 && u < .75 ? sin((u - .25) * 12) * .7 : 0); }); },
    a(p, k, c) { const key = KEY(k), it = G.item[key]; if (!it) return FX.v(p, k, c); const g = it.make(), a = { x: p.x, y: p.y + .95, z: p.z }; liigu('votab'); lisa(.8, g, u => sega(g, a, kaes(), k01(u)), () => { if (!G.S.hand && !P.drink) G.take(key); }); },
    s(p, k, c) { const key = KEY(k), it = G.item[key]; if (!it) return FX.v(p, k, c); const g = it.make(), a = { x: p.x, y: p.y + .95, z: p.z }; liigu('votab'); lisa(.6, g, u => sega(g, a, kaes(), k01(u)), () => { zest = null; if (!P.drink) G.drink(key, () => { if (SOOK[k] && k != 'vesi') pritsi(kaes(), 0xe0c080, 6, { sp: .5, up: .6, s: .02, life: .6 }); }); }); },
    l(p, k, c) { const g = suur(k, c), v = { x: sin(p.a), z: Math.cos(p.a) }, x0 = P.p.x + v.x * .5, z0 = P.p.z + v.z * .5; liigu('jalg'); G.hiljem(.25, () => G.fx('swing')); lisa(2.2, g, (u, e) => { const t = Math.max(0, e.t - .25), d = Math.min(2.6, t * 3.2), h = .12 + Math.abs(sin(t * 4.2)) * 1.1 * Math.exp(-t * 1.6); let x = x0 + v.x * d, z = z0 + v.z * d; if (d > .5 && W.hits(x, P.p.y + .3, z, .1, .3, P.f)) { x = x0 + v.x * Math.max(0, 1.2 - d * .3); z = z0 + v.z * Math.max(0, 1.2 - d * .3); } g.position.set(x, P.p.y + h, z); g.rotation.set(d * 4, p.a, d * 2); }); },
    h(p, k, c) { const g = suur(k, c), a = kaes(), b = { x: P.p.x + sin(p.a) * (p.r + 1.1), y: P.p.y + .25, z: P.p.z + Math.cos(p.a) * (p.r + 1.1) }; liigu('viskab'); lisa(1.8, g, (u, e) => { const t = k01((e.t - .35) / .8); sega(g, a, b, t); g.position.y += sin(PI * t) * 1.2; g.rotation.set(t * 9, p.a, t * 5); if (t == 1 && !e.maas) { e.maas = 1; pritsi(b, 0xd0c8b0, 8, { sp: .7, up: 1, s: .03, life: .5 }); G.fx('hit'); } }); },
    t(p, k, c) { const g = new T.Group(), q = suur(k, c); q.position.y = .2; g.add(q); g.position.set(p.x, p.y + .72, p.z); g.rotation.y = p.a; liigu('katsu'); lisa(2.4, g, u => { g.rotation.x = u < .15 ? 0 : u < .45 ? (u - .15) / .3 * 1.55 : u < .75 ? 1.55 : (1 - u) / .25 * 1.55; }); G.hiljem(.9, () => G.fx('hit')); },
    r(p, k, c) { const g = suur(k, c); g.position.set(p.x, p.y + 1.05, p.z); liigu('tirib'); lisa(1.4, g, u => { const e = 1 - u; g.position.x = p.x + sin(u * 70) * .06 * e; g.rotation.set(sin(u * 53) * .25 * e, p.a, sin(u * 61) * .4 * e); }); G.hiljem(.4, () => pritsi({ x: p.x, y: p.y + 1.1, z: p.z }, 0xc8b890, 10, { sp: .6, up: .5, s: .025, life: .8 })); },
    k(p, k, c) { const g = new T.Group(), q = suur(k, c); g.add(q); g.position.set(p.x, p.y + 1.15, p.z); g.rotation.y = p.a + PI; liigu('katsu'); lisa(2.6, g, (u, e) => { q.rotation.z = 16 * (1 - (1 - u) ** 3); g.scale.setScalar(k01(e.t * 6) * k01((e.T - e.t) * 4)); }); G.fx('pick'); },
    o(p, k, c) { const g = suur(k, c); g.position.set(p.x, p.y + 1.6, p.z); g.rotation.y = p.a; liigu('tirib'); lisa(3, g, u => { g.rotation.z = sin(u * 22) * .7 * (1 - u); g.scale.setScalar((k == 'haamer' ? 1.3 : 2.1) * k01(u * 8) * k01((1 - u) * 6)); }); G.fx('ring'); },
    u(p, k, c) { const colour = k ? parseInt(k, 16) : 0x8a6038, g = new T.Group(), leht = new T.Group(), uks = m(leht, box(.56, .9, .04), colour, .28); m(leht, ball(.03), 0xd0c060, .48, 0, -.04); g.add(leht); leht.position.set(-.28, 0, 0); m(g, box(.56, .9, .02), 0x14100c, 0, 0, .08); for (const [x, y, cc] of [[-.12, -.2, 0x6a8a4a], [.13, -.22, 0xc08030], [0, .14, 0x80a0c0]]) m(g, box(.13, .16, .05), cc, x, y, .05); g.position.set(p.x, p.y + .95, p.z); g.rotation.y = p.a; liigu('tirib'); lisa(3, g, u => { leht.rotation.y = 1.9 * sisse(u); g.scale.setScalar(k01(u * 12) * k01((1 - u) * 12)); }); G.fx('open'); },
    d(p) { const g = new T.Group(), s = new T.Group(); m(g, box(.56, .24, .04), 0x5a4028); for (const [w, h, d, x, y, z] of [[.5, .02, .4, 0, -.08, -.2], [.02, .14, .4, -.25, -.01, -.2], [.02, .14, .4, .25, -.01, -.2], [.54, .2, .03, 0, 0, -.41]]) m(s, box(w, h, d), 0x9a7448, x, y, z); m(s, box(.14, .025, .02), 0xd0d0d0, 0, .02, -.44); m(s, box(.14, .03, .2), 0xe8e0c8, -.08, -.05, -.22); m(s, ball(.04), 0xc04030, .12, -.04, -.18); g.add(s); g.position.set(p.x, p.y + .9, p.z); g.rotation.y = p.a; liigu('tirib'); lisa(3, g, u => { s.position.z = -.3 * sisse(u) + .3 * (1 - sisse(u)); g.scale.setScalar(k01(u * 12) * k01((1 - u) * 12)); }); G.fx('open'); },
    w(p, k) { liigu('katsu'); G.fx('splash'); for (let i = 0; i < 5; i++) G.hiljem(.15 + i * .22, () => pritsi({ x: p.x, y: p.y + .85, z: p.z }, 0x9fd4ee, 14, { sp: .9, up: 2.2, s: .035, life: .8 })); },
    z(p) { for (let i = 0; i < 6; i++) G.hiljem(i * .28, () => pritsi({ x: p.x, y: p.y + 1.1, z: p.z }, 0xeeeeee, 4, { sp: .15, up: .5, g: -.3, s: .06, life: 1.3, grow: 2 })); },
    c(p, k) { const cs = k ? [parseInt(k, 16)] : [0xf05050, 0xf0d040, 0x40a0f0, 0x60d060]; for (const c of cs) pritsi({ x: p.x, y: p.y + 1.3, z: p.z }, c, cs.length > 1 ? 8 : 22, { sp: 1.1, up: 1.8, s: .03, life: 1.1 }); },
    m(p) { G.fx('ring'); const cs = [0xf0c040, 0x60b0f0, 0xf07090, 0x80d080]; for (let i = 0; i < 5; i++) { const g = new T.Group(); m(g, ball(.05), cs[i % 4]).scale.set(1.2, .85, 1); m(g, box(.012, .18, .012), cs[i % 4], .052, .09); m(g, box(.08, .035, .012), cs[i % 4], .09, .17); g.visible = false; lisa(2.2, g, (u, e) => { const t = e.t - i * .25; g.visible = t > 0 && t < 1.2; g.position.set(p.x + sin(t * 6 + i) * .18 + (i - 2) * .12, p.y + 1.1 + t * .8, p.z); g.rotation.y = p.a + PI; }); } },
    g(p, k) { const g = new T.Group(), c = k ? parseInt(k, 16) : 0xffe08a, a = new T.Mesh(ball(.09), new T.MeshBasicMaterial({ color: c })), b = new T.Mesh(ball(.22), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .3, depthWrite: false })); g.add(a, b); g.position.set(p.x, p.y + 1.55, p.z); liigu('katsu'); lisa(3, g, u => { const e = sisse(u); a.scale.setScalar(.2 + e); b.scale.setScalar(.2 + e * (1 + sin(u * 9) * .08)); }, () => { a.material.dispose(); b.material.dispose(); }); G.fx('pick'); },
    p(p, k) { liigu(k); if (k == 'pildista') { G.fx('pick'); G.hiljem(.6, () => pritsi({ x: P.p.x + sin(P.face) * .5, y: P.p.y + 1.45, z: P.p.z + Math.cos(P.face) * .5 }, 0xffffff, 10, { sp: .3, up: .3, s: .03, life: .35 })); } if (k == 'koputa') G.fx('hit'); if (k == 'tants') G.fx('ring'); },
  };

  // somebody near turns to look and gives a little hop
  function vaata(f) { let b = null, bd = 6; for (const i of f?.inimesed || []) { if (i.pose == 'magab' || i.lgOn || !i.g.visible) continue; const d = Math.hypot(i.p.x - P.p.x, i.p.z - P.p.z); if (d < bd && Math.abs(i.p.y - P.p.y) < 2) { bd = d; b = i; } } if (!b) return; const ry = b.g.rotation.y, y = b.y, a = Math.atan2(P.p.x - b.p.x, P.p.z - b.p.z) - (f.a || 0), istub = b.pose == 'istub'; b.lgOn = 1;
    lisa(2.2, null, u => { if (!istub) b.g.rotation.y = ry + G.wrap(a - ry) * sisse(u); b.y = (y || 0) + (u > .15 && u < .4 ? kumer((u - .15) * 4) * .12 : 0); }, () => { b.g.rotation.y = ry; b.y = y; b.lgOn = 0; }); }

  function tee(spec, f, q) { poosid(); const p = koht(f, q); for (const s of spec.split('+')) { const [k, arg, c] = s.split('.'); if (q?.moob && (k == 'u' || k == 'd')) continue; /* moobel.js opens the real one */ FX[k]?.(p, arg, c ? parseInt(c, 16) : undefined); } vaata(f); }

  // the places a..l (and the burger kiosks): "spec:id id;spec:id"
  const READ = {
    ahvid: "s.banaan:ah_banaan ag_osta ah_soo;p.lehvita:ag_hinda;h.kala:ah_viska;p.viskab:ah_rusikas;v.paber+h.mynt:ag_kaardid;h.voti:ag_pogene",
    alxkodu: "s.beer:alx_olu alx_laualt alx_laualt2;m:alx_muss;p.piilu:alx_aken alx_aken2 alx_sitt;p.hupe+c.c8b8e0:alx_king;t.tool:alx_uks;t.purk+t.pudel:alx_purgid;w:alx_pott alx_nousid;p.lehvita:alx_jutt alx_vann;u+p.piilu:alx_post alx_arvuti alx_kuur;p.kaed:alx_jalka;p.viskab+c:alx_kokku;p.piilu+z:alx_voodi;p.koputa+c.d8c8a0:alx_kopli alx_naaber;p.katsu+c.e8c8a0:alx_kass2",
    audi: "d+a.paber:printer;v.haamer+p.tirib+c:exel",
    bk_balti: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    bk_centrum: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    bk_laagri: "w+p.piilu:kuse;w:rahus",
    bk_rocca: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    bk_viru: "w+p.piilu:kuse;t.pang+c.e8c050:leek;w:rahus;t.pang+c.8a8a70:prygi",
    bk_ylemiste: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    bogekodu: "p.piilu+c.d0c8b0:kii_jutt;g.ff5040+p.katsu:fono;u+p.piilu:vana post;p.pildista:peegel;p.hupe+c.c8b8e0:kingad;c.d0c090+p.kummardus:liiv;t.pudel:tyhjad;s.rohi:rohi;p.lehvita:luu;p.kaed:karju;m:muss",
    bussijaam: "s.sai:kebab pirukas;p.lehvita:lehvita soida;p.hupe:koputa;d+a.paber:pilet;u+d:kapp;z:maga;s.beer:olu;w:wc;a.muna:muna;m+p.kaed:laula;u+w:vets",
    elevandid: "a.porgand:ev_porgand;p.piilu:ev_pikk em_madu em_suri;t.kast+p.piilu:ev_kaal;p.tirib+c.5a4020:em_kyhvel;p.piilu+z:em_nuusuta;h.mynt:em_sober;p.hupe:ev_maha;p.kaed:ev_sarvik;p.lehvita:em_hobu",
    harkurand: "p.piilu+c.d0c8b0:flamingo",
    hcgym: "u+d:riietu;d+p.piilu:leitud;d+a.paber:pilet;s.vesi:vesi seik;s.kohv:kohv;p.koputa+c.d8c8a0:duss",
    he_arsenal: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_centrum: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_jarve: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_jazz: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_kristiine: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_laagri: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_magistral: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_merimetsa: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_mustamae: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_nautica: "w+p.piilu:kuse;w:rahus",
    he_nurmenuku: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_oismae: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_paldiski: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_peetri: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_punane: "w+p.piilu:kuse;w:rahus",
    he_sikupilli: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_smuuli: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_solaris: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_sole: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_sopruse: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_t1: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    he_viru: "w+p.piilu:kuse;w:rahus;t.pang+c.e8c050:majo;t.pang+c.8a8a70:prygi",
    he_ymera: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    hotellviru: "o.kell+p.tirib:kell;p.lehvita:voti teksad laud arata;p.kaed:spioon rodu;u+p.piilu:kohver;h.mynt:masin;s.vein:viski;u+d:minibaar;v.telefon+m:mikrofon;p.piilu:vaade;v.paber:kindral;p.hupe+c.c8b8e0:kuula;v.asi:telefon;g.ff5040+p.katsu:nupud",
    itk: "h.mynt:tiik;d+a.paber:number;p.piilu+c.d0c8b0:nagemine;s.supp:supp",
    jaahall: "p.hupe:jaale0;p.katsu+c.e8c8a0:karikas;l.pall:varav;p.tants+m:piruett;h.mynt+v.asi:uisud;p.kaed:mikker;s.vein:glogi;s.sai:viiner;l.kivi.8a9098:kivi",
    jaakarud: "a.kala:jk_kala;s.kala:jk_soo;p.katsu+v.paber:kb_teip;p.piilu:kb_ohk;h.kala:jk_viska;p.kaed:jk_karju;p.hupe:jk_aeda;p.piilu+z:jk_laku;p.koputa+c.d8c8a0:kb_koputa;p.tants:kb_nagu",
    jaamaturg: "a.maasikas:maasik;p.lehvita:kauple pea jous;o.kell:putka;a.pakk:sokk pyks2 kauplev;p.hupe:pall;s.sai:liha pelm burk wokk hapu;t.kast+p.piilu:kaal;p.piilu+c.d0c8b0:kala;t.pall.3a8a3a:arbuus;h.mynt:mang akordion;p.hupe+c.c8b8e0:pyks gaas;s.beer:olu;v.myts.4a5a3a:muts;h.purk+h.mynt:taara;u+p.piilu:viin;s.vesi:kassa",
    jalgpallihall: "p.koputa+c.d8c8a0:jh_kumise;t.asi+c.d0c090:jh_graanul;l.pall:jh_loo jh_too jh_sein jh_lapsed",
    jalgpallikyla: "l.pall:jk_koksi jk_loo jk_ule;s.sai:jk_kiosk;s.laua:jk_nuuska;p.tants+l.pall:jk_koonus;p.kaed:jk_isa",
    jarve: "h.pudel+a.paber:taara;v.haamer+p.tirib:kapp;v.telefon+m:mikker;s.beer:olu;p.lehvita:taim;d+p.piilu:pallid",
    kakikodu: "w:puu pott;u+p.piilu:trahv;p.piilu+c.d0c8b0:ylikond kelk voodi ekraanid pada diivan vann;p.piilu+g.fff0c0:portree;p.pildista:peegel;m:jukebox;p.koputa+c.d8c8a0:naabriuks",
    kakikontor: "s.kohv:kohv;p.pildista:koopia;s.vesi:vesi;w+p.kummardus:nutt;v.paber+p.katsu:tahvel",
    kalevihall: "p.piilu+g.fff0c0:kh_pannoo;p.tirib+d:kh_tribuun;h.pall.d0701c:kh_duell;s.sai:kh_pirukas;s.kohv:kh_kohv;d+p.piilu:kh_nagi",
    kalevstaadion: "p.lehvita:ks_elmar;p.kummardus+c.a06040:ks_katki;s.vesi:ks_vesi;k.ratas:ks_stopper;s.kohv:ks_kohv;p.viskab+h.kivi.404448:ks_kuul;p.kaed:ks_tribuun;v.telefon+m:ks_ruupor",
    kalma: "k.ratas.e060a0:ratas;u.d0d8e0+z:ohk;d+a.paber:pilet ratik;a.kivi:vihtost;t.kast+p.piilu:naiste kaal;u+d:kobasid kapp;p.koputa+c.d8c8a0:kopp",
    kaubamaja: "p.kaed:kreem;s.sai:vorst;v.paber+p.katsu:kaebus;p.hupe+c.c8b8e0:kabiin;p.lehvita:nukk;v.myts:kybar;v.telefon+m:mikker;p.hupe:madrats",
    keskturg: "s.sai:kurk sylt;p.lehvita:kauple;p.hupe+c.c8b8e0:sussid;p.katsu+c.e8c8a0:kass siga;t.kast+p.piilu:kaal;v.haamer+p.viskab+c.f0e0d0:raiu;a.pudel:aken;p.tants+m:tants;m+p.koputa:klaver;p.kaed:kone",
    kiirestikuulja: "p.hupe+c.c8b8e0:ratik;t.kast+p.piilu:vait;s.sai:pirukas;g.ffb040:kyynal kyynal2;p.lehvita:raagi;o.kell+p.tirib:kell;p.kaed:laul",
    kitsemagi: "a.pakk:km_pellet;s.sai:km_syy kl2_juust;h.sai.d9b060+vaata:km_toida;p.kaed:km_puksi;o.kell+p.tirib:km_kell;d+p.piilu:km_leo;p.tirib+w:kl2_lypsa;h.asi+c.d8c050:kl2_uni;p.kummardus+l.pall.f0e8d8:kl2_tited",
    kohtuotsa: "s.sai:pannkook soo;d+a.paber:magnet;p.pildista:poos sein;p.piilu:toru0 toru1",
    kolmlovi: "s.sai:kl_kilu kl_kurk kl_liha;s.kala:kl_koogis;v.asi.f0ead8:kl_male;s.vesi:kl_vaat kl_moob;p.koputa+c.d8c8a0:kl_tiks;m:kl_muss;h.mynt:kl_tarn",
    kristiine: "p.kaed:linn;p.pildista:kott;s.sai:taldrik pasta kohuke;p.lehvita:automaat;l.kivi.303236:kuul;p.piilu:katuselt liikuv;d+a.paber:piljet ulev;s.beer:baar;s.supp:supp;p.hupe+c.c8b8e0:pyksid;r.kast:karu",
    laevatehas: "o.haamer.606870:tehas_konks;v.paber:tehas_joonis;s.laua:tehas_kompott;k.ratas.b08848:tehas_kruvi;p.koputa+c.d8c8a0:tehas_kere;p.lehvita:tehas_valvur;k.ratas+m:tehas_sild;p.viskab+c:tehas_prop;s.supp:tehas_supp tehas_eile;v.vorst:tehas_kott",
    lasnacentrum: "v.telefon:telefon;p.hupe+c.c8b8e0:proovi;r.kast:karud;p.kaed:kuuluta;s.sai:burks;k.ratas:hiir;s.beer:kassa;h.mynt:masin;g.40e060+a.paber:isekassa",
    lasnakool: "k.ratas:ratas;d+p.piilu:pink;s.supp:puder;o.kell+p.tirib:kell",
    lasnaturg: "u+p.piilu:ambrid;d+p.piilu:kirp;s.sai:tsebu;a.kivi:vhs;p.kaed:karju;p.lehvita:lind",
    lennusulps: "h.kivi:ankur;u+p.piilu:taskud;h.mynt:kast unusta;p.katsu+c.e8c8a0:varvas;p.lehvita:joriin;z:nurk kerisel all jope;h.vesi+w+z:leil;h.purk.70b0c0+z:olu;p.hupe:maha;p.hupe+c.c8b8e0:ujukad riided",
    lindakivi: "o.asi+p.tirib:poora;p.katsu+c.e8c8a0:roosa puutu;p.kaed:laul;m:lugu;s.vein:vein;v.myts+u:jope;k.ratas.9a8a70:keeruta;p.piilu+c.d0c8b0:vaata",
    loomaaed: "d+a.paber:zoo_pilet;p.lehvita:zoo_laps;p.hupe:zoo_habe;p.piilu+c.d0c8b0:zoo_kaart;p.kaed:zk_kuuluta;d+p.piilu:zk_leitud;s.sai:zk_leib;s.jaatis:zoo_jaatis;p.lehvita+c:zoo_lind",
    mc_mahtra: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    mc_mustamae: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    mc_paldiski: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    mc_rocca: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    mc_smuuli: "w+p.piilu:kuse;w:rahus;t.pang+c.8a8a70:prygi",
    aegna: "g.ff6a20+z:tuli;h.purk+h.pudel:prygi;s.kohv:kohv;s.sai:pirukas;s.beer:olu;a.kivi:kivi;v.paber+p.katsu:raamat;p.hupe:yles;h.sai.d9b060+vaata:rebane;p.viskab+c.303030:saask",
    aegnalaev: "s.kala:raim kajakas;p.lehvita:lohe laev;p.piilu+z:ahi;h.kivi.cfe8ee+w:kai",
    aegnapatarei: "k.ratas+p.tirib:vanker;p.kummardus+v.lill.b08050:seen;r.kast:mursk;u+d:kast;s.vesi:joo;p.kaed:tipp kaja;t.part+p.piilu:part",
    aegnasadam: "v.haamer+w:ong;p.hupe+k.ratas:karu",
    alajaam143: "p.kaed+m:teine;g.ff5040+p.katsu:nupp;p.lehvita:trafo",
    alajaam191: "p.katsu+c.e8c8a0:vaata;d+p.piilu:teine;g.ff5040+p.katsu:nupp;p.lehvita:trafo",
    alajaam33: "p.piilu+c.d0c8b0:vaata;p.lehvita:teine trafo;g.ff5040+p.katsu:nupp",
    alajaam58a: "p.piilu+c.d0c8b0:vaata;p.lehvita:teine trafo;g.ff5040+p.katsu:nupp",
    aterminal: "p.hupe:giid piir;p.lehvita:mees leid;o.lipp:lipp;p.lehvita+d:kassa;d+a.paber:pilet;s.sai:kotlet sylt;s.laua:sada;h.mynt+d:kroon;u+d:kohver",
    baltijaam: "k.ratas.d8d8d8:kell;s.kohv:sai;v.telefon:putka;d+a.paber:pilet masin;v.telefon+m:mikker;w:wc;d+p.piilu:leitud;p.koputa+c.d8c8a0:selver;s.sai:burks;v.asi+p.piilu:ketsup;s.jaatis:jaatis;p.kaed:voodi",
    botaanikaaed: "p.piilu+p.hupe:laby;a.lill:roos;s.beer:tee;p.kaed:vaata;d+a.paber:pilet;p.lehvita:kilp;a.sidrun:sidrun;s.banaan:banaan;p.piilu+z:orh",
    cityalko: "d+a.paber:kraabi;v.kast.8a2f28+p.tirib:kast",
    cityplaza: "p.lehvita:kiiver torge;g.ff5040+p.katsu:kood;s.kohv:kohv;p.piilu:vaade serv;v.paber+p.katsu:jalg;v.paber:vile;s.sai:voi",
    depoo: "p.koputa:d3;p.tirib+c:pidur;p.piilu:aken;s.sai:sash burks pelm;s.kala:kala;a.voti+c:karp",
    dterminal: "w:vesi;p.lehvita:takso;s.beer:karu olu;v.paber:chk;p.jalg+r.kast.70747a:rike;v.telefon+m:mikk;p.hupe:hype;s.sai:pirukas sok;p.katsu+c.e8c8a0:viiger;v.pudel.d090d0+z:parf;s.laua:viin;p.piilu:vaade;s.kohv:kohv;u+d:kapp",
    estonia: "v.asi:mantel;s.sai:kilu;p.lehvita:kuju yrata;d+a.paber:kava;s.vein:vahu;o.kell+p.tirib:kell;p.tirib+d:eesriie;h.mynt:soov vota;s.kohv:kohv",
    fhoone: "t.kast+p.piilu:jarjek;t.pang+c.e8c050:praad;w:taim;o.kell+p.tirib:kell;p.lehvita:pea;s.sai:toit",
    fotografiska: "t.lill:lill;p.piilu+g.fff0c0:p_kajakas p_sokk p_udu p_radi p_ema p_opel p_poial p_poder p_pudel;p.katsu+c.e8c8a0:katsu;h.sai.d9b060+vaata:kajak;p.kaed:karju;p.piilu:alla;d+a.paber:pilet post;s.sai:soo",
    glehniloss: "p.kaed:ribid koorilaul ulu;d+p.piilu:palm kruvi;w:koobas;p.koputa+c:koputa;h.mynt:volli;v.kook:tort;s.laua:shott;p.piilu+c.d0c8b0:kava;p.piilu+g.fff0c0:foto;h.kivi.cfe8ee+w:sulita;p.piilu:vaade;s.vesi:vaat;p.lehvita:luukere",
    haabersti: "h.mynt:valdo;p.kaed:karju",
    haigla: "p.tirib+o.pudel.d0e8f0:h_tilk;g.ff3030+m:h_auto;d+a.paber:h_nr;p.lehvita:h_tri h_info h_nupp h_arvo h_suits;z+g.ff4040:h_puhu;g.a0c8ff+v.paber:h_ront;s.sai:h_aut;r.kast.b03a3a+s.sai:h_autl;s.kohv:h_kohv;s.supp:h_puder;p.piilu:h_vaade;p.kaed:h_karju",
    harju: "s.vein:glogi;d+p.piilu:sokid;v.asi+z:nuusuta",
    hiiujaam: "p.kaed:toke;d+p.piilu:prygi;v.telefon:paranda;p.jalg+r.kast.70747a:printer;p.lehvita:parool;p.piilu+c.d0c8b0:seinad",
    jaani: "h.mynt:munt;o.kell+p.tirib:kellad suurkell;p.kaed:vaata laula;s.vein:vein",
    kaarli: "p.kummardus:jah;p.piilu+c.d0c8b0:leida;p.tirib+c.d8c8a0:sormus;p.kaed:aamen;k.ratas.b8902c:keera;p.katsu+c.e8c8a0:olita;s.laua:viin",
    kadriorg: "h.mynt:kl_munt;p.kummardus+a.lill:kl_peenar;p.hupe:kl_foto;p.kummardus:kl_ees;w:kl_sylita;d+a.paber:kl_pilet;v.myts+u:kl_jope;p.hupe+c.c8b8e0:kl_suss;p.piilu:kl_lagi kl_kamin kl_vaade;p.kaed:kl_toost kl_hyya kl_kuju kl_kaja;s.sai:kl_puu;m+p.koputa:kl_klaver;o.paber:kl_otseks;p.piilu+c.d0c8b0:kl_vaas kl_m_hani kl_m_daam kl_m_korts kl_m_torm kl_m_veski kl_m_koer;v.paber+p.katsu:kl_kiri;p.lehvita:kl_mees kl_neptun kl_lehvita;p.koputa+c.d8c8a0:kl_valve-1 kl_valve1;p.tirib+d:kl_salauks",
    kadrioru_park: "v.asi.f0ead8:kp_male;p.hupe+l.kivi.a0521c:kp_pyya;p.kummardus+a.kivi:kp_kastan;w:kp_vesi;h.mynt:kp_kaart;s.laua:kp_pudel;s.jaatis:kp_jaatis;h.sai.d9b060+vaata:kp_orav;u+d:kp_kapp",
    kadrioru_tramm: "d+a.paber:tr_masin;p.hupe:tr_kontroll;s.sai:tr_vorst;s.beer:tr_olu;s.laua:tr_viin;k.ratas+m:tr_kell;p.kaed:tr_ripu",
    kahro: "p.hupe:viltu;h.mynt:aare;p.lehvita:publik kolju;d+a.paber:pilet;s.vein:vahu;u+p.piilu:nagi;p.kaed:bravo;p.tirib+w:upu",
    kalevipoeg: "p.kaed:kurat;h.mynt:ohver;d+a.paber:toida",
    kalmatuulik: "p.katsu+k.ratas.8b8b86:kivi;p.piilu:aken;g.ff7030+p.kaed:rehi;p.piilu+c.d0c8b0:leid;p.lehvita:kakk;p.kaed:loom",
    kalmistupark: "g.ffb040:kyynal;w:sulps;p.piilu:karju;o.kell+p.tirib:loo",
    kannukukk: "p.kaed+m:k_kire;p.piilu+c.d0c8b0:k_sein;h.mynt:k_port k_lus;s.supp:k_selj;s.laua:k_sada;m:k_lugu;p.hupe+c.c8b8e0:k_mask;p.katsu+r.asi:k_puu",
    kerbikontor: "s.kohv:kohvimasin;v.paber+p.katsu:joonista;g.ff5040+p.katsu:plotter",
    kiek: "t.purk+t.pudel:makett;v.paber:kaart;p.lehvita:arst;v.kivi.303236+p.tirib:viska;v.asi:telefon;v.paber+p.katsu:sein;k.ratas:sireen",
    kolhoosimaja: "p.kummardus+c.e0c880:liiv;u+p.piilu:postkast;s.laua:koputa;m:raadio;s.supp:supp;p.jalg+r.kast.70747a:teler;s.beer:kapp;p.hupe+c.c8b8e0:dress",
    kollanekeskus: "p.tirib+c.8a6a4a:diivan;p.lehvita:kalju wc maitse hind paar;o.kell+p.tirib:kell;a.pakk:sokk;p.hupe+c.c8b8e0:mantel;p.pildista:voti;a.kivi:uss;v.asi:olu;w+v.pang:pudel;u+p.piilu:kapp",
    kolmode: "o.kell+p.tirib:kell;d+a.voti:tuba;p.piilu+g.fff0c0:oed;m+p.koputa:klaver;s.sai:risoto leib;s.vein:vein;p.piilu+c.d0c8b0:all;w:vann;v.asi+p.piilu:mantel;u+d:kirst;p.koputa+c.d8c8a0:koputa;p.hupe:voodi",
    kolukorts: "p.katsu+c.e8c8a0:hobune loom;s.beer:olu;s.laua:pits;s.sai:leib;p.kaed:laul;g.ff7030+p.kaed:rehi;p.piilu+c.d0c8b0:leid;m:raadio",
    kopli: "p.lehvita:liin_hind liin_arvo;s.vein:liin_vein;p.kaed:liin_meri;p.koputa+c.d8c8a0:liin_k2 liin_k3 liin_k4;u+w:liin_wc;v.asi+p.piilu:liin_kartul;m:liin_raadio",
    koplitramm: "s.kohv:ktr_kohv;s.sai:ktr_pirukas;u+d:ktr_juht;h.part.90949c+h.part.90949c+p.kaed:ktr_tuvi;p.lehvita:ktr_arata",
    kruiis: "p.hupe:peale;p.lehvita:giid;p.tants+m:jooks;h.kivi:bass;p.kaed:kone;s.laua:laine;v.asi+p.piilu:vein;p.katsu:koer;p.piilu:kiiker",
    kuiekool: "o.kell+p.tirib:kell;v.paber+p.katsu:tahvel arve;g.ff7030+p.kaed:rehi;p.piilu+c.d0c8b0:leid",
    kultuurikatel: "d+a.paber:silt;r.pall.b03020+p.viskab:pirn;k.ratas.b03a2a+z:vent;g.ff5040+p.katsu:suits;g.60c0ff+c:valgus;s.kohv:kohv",
    kumu: "p.piilu:km_piilu km_kilud;p.lehvita:km_suits km_pilet km_pohm;d+a.paber:km_kassa km_raamat;v.myts+u:km_jope;s.kohv:km_kohv;s.vein:km_vein;s.sai:km_kringel;h.tops+d:km_noud;p.piilu+g.fff0c0:km_klassika0 km_klassika6 km_klassika2 km_klassika4 km_klassika3 km_klassika1 km_klassika5 km_klassika7 km_klassika8 km_nouka0 km_nouka1 km_nouka2 km_nouka6 km_nouka3 km_nouka5 km_nouka4 km_nouka7 km_nouka8 km_uus0 km_uus1 km_uus6 km_uus2 km_uus3 km_uus7 km_uus8;p.piilu+g.d0e8ff:km_vitk km_vitl km_vitn km_vito km_vitu;p.katsu+t.asi.c03a2a:km_torgi;p.kaed:km_kaja2 km_kaja;p.koputa+c.d8c8a0:km_vorst km_suur;v.telefon+m:km_valjuh;v.asi:km_telef;p.kummardus+a.purk:km_purgid",
    kunstihoone: "u.c8a060+v.paber:arvo;d+a.paber:pilet;v.paber+p.katsu:valge;p.pildista:peegel;p.lehvita:vaidle;s.laua:naps;s.vein:varv;h.paber:aken",
    laev: "l.kivi:karu;r.kast.3a8a4a+g.ffaa20:signaal;p.lehvita:suuna;p.tirib+w:ots;s.beer:shot lonk;h.mynt:masin;s.sai:bufee;u+d:aken;p.hupe+c.c8b8e0:vest;o.kell+p.tirib:vile;p.piilu:kiik;p.lehvita+k.ratas.606870:kopter;h.kivi:ankur;v.telefon+m:raadio",
    lastehaigla: "p.koputa+c.d8c8a0:l_kala;h.pall.e04040+m:l_kloun;s.sai:l_pann;d+a.paber:l_kleeps;v.asi.8a5a30+p.katsu+c.f0f0f0:l_karu;p.lehvita:l_voodi",
    laululava: "s.supp:lv_supp;s.vein:lv_jook lk_vein;p.lehvita:lv_alt lv_muru lk_tenor;s.vorst+z:lt_grill;p.piilu:lt_vaata;v.telefon+m:lp_teade;m:lp_nupp;v.lipp:lp_lint;s.sai:lk_pirukas;p.hupe+c.c8b8e0:lk_riie;d+p.piilu:lk_kadunud;p.kaed:lk_juht lt_hyya",
    laupood: "o.kell+p.tirib:haire;s.sai:vahukomm;p.lehvita:viin;t.kast+p.piilu:kaal;v.kiiver:kiiver;p.piilu+c.d0c8b0:leid",
    lennujaam: "p.lehvita:suits takso info neiu kadunud toll rohi piloot pass ohutus;v.myts+u:kott;d+a.paber:kiosk;p.piilu+c.d0c8b0:tahvel;s.kohv:kohv;s.beer:olu julgus;s.sai:viiner;v.raamat.3a7ac0:ajakiri;k.ratas:karu;s.vesi:joo;v.asi:king raamat voor;p.piilu:ekraan vaata aken;v.pudel.d090d0+z:lohn;s.laua:viin jook;u+w:wcl;v.telefon+m:mikrofon;h.mynt+a.paber:raha;p.koputa+c.d8c8a0:wc kapten;s.supp:supp;t.tool:tooli",
    lennujaamaplats: "d+p.piilu:pult;d+a.paber:pilet;p.piilu+c.d0c8b0:plaan;p.lehvita:juht turist nuta;k.ratas+m:rent;g.ff7030+p.kaed:soe",
    lennusadam: "p.koputa+c.d8c8a0:betoon poi;p.kaed:karju kaja;h.sai.d9b060+vaata:kajakas;p.lehvita:riim poiss kala;d+a.paber:pilet;a.kivi:myts;v.asi+p.piilu:magnet;k.ratas+m:paat;k.ratas+p.tirib:propel;g.4080ff+g.ff40a0+m:valgus;p.hupe:sylg;s.supp:supp;s.beer:olu;s.laua:shot;s.sai:kook;h.kivi:lase;s.vein:viin;g.ff5040+p.katsu:nupp;w:vets;g.ff3030+c.303030:miin",
    lennuvali: "p.piilu:mootor;s.vesi:vesi;p.lehvita:valvur;s.vesi+z:kutus;v.telefon:tel",
    linnahall: "p.tirib+d:eesriie;v.myts+u:jope;d+a.paber:pilet;s.sai:sai popkorn;s.kohv:kohv",
    linnamyyr: "h.kivi:kiviheide;p.piilu:laskeava piilu;a.tops:kruus;p.kummardus+a.lill:tulbid;p.kummardus+t.kast:habipost;h.mynt:heino;p.koputa+c.d8c8a0:saunatorn raudmees;p.kaed:varav;d+a.paber:myyripilet;p.hupe:myyrvaru;v.asi:oda;v.kiiver:kiiver;o.kell+p.tirib:hairekell;p.lehvita:tuvid yyr;p.piilu+z:tynnid;w:tornipott",
    linnutorn: "p.piilu:kiiker;p.kaed+m:kutsu;v.paber+p.katsu:sodi;p.kaed+o.lipp:kivi;p.kaed:kari;p.koputa+c.d8c8a0:kapp;p.katsu+c.e8c8a0:lehm",
    loomehoov: "p.piilu+c.d0c8b0:vali konn;p.lehvita:tingi nool;k.ratas+p.tirib:tuuks;s.beer:laager;k.ratas+l.pall:jalka;u+d:kapp",
    luhikejalg: "p.piilu:vapp;p.kaed:auk;p.hupe+c.c8b8e0:hellebard;a.kivi:kass;k.ratas+p.tirib:uks",
    luigetiik: "h.kivi.cfe8ee+w:lt_sylg;p.piilu:lt_kell;p.kaed:lt_laby lt_robin;w:lt_ujuma lt_kringel;m:lt_tuuba;p.piilu+t.part.f4f4f4:lt_muna;s.sai:lt_nap;s.kohv:lt_kohv;s.vein:lt_vein",
    arsenal: "p.lehvita:valvur pakk;s.sai:kebab;g.40e060+a.paber:kassa",
    elevaator: "p.katsu+c.f07090:nagu;p.lehvita+z:vorst;p.kaed:karju;t.kast+p.piilu:kaal;s.sai:maitse telli;h.kivi:kivi;d+p.piilu:soome",
    fahle: "m+p.koputa:torud;p.lehvita:kohtumine;s.sai:liha",
    hirvepark: "s.supp:kiosk;h.kivi:ketas;p.kaed:kitarr",
    iglupark: "k.ratas:ig_vint;p.tirib+w:ig_kork;h.kast.e0e8f0+w:ig_bro;d+a.paber:ig_pilet;h.vesi+w+z:is_leil;h.pudel.2f6a3c+z:is_olu;p.viskab+z+c.4a8a3a:is_viht;s.beer:is_kapp",
    kai: "p.hupe:ka_pilt;h.kivi.6a4a20:ka_homaar;s.vein:ka_vein;s.kala:ka_auster;s.beer:ka_vaht;p.piilu+c.d0c8b0:ka_kalev2;s.sai:ka_taldrik;o.paber:kg_maal",
    kaja: "p.kaed:kaja laula mikker;d+a.paber:number;p.lehvita:luba;v.myts+u:mantel",
    korstenmarja: "h.kivi.cfe8ee+w:syli",
    korstenvinkli: "d+p.piilu:puit;p.kaed:laul",
    lillekylatuletorje: "g.ff5040+p.katsu:sireen;v.kiiver:kiiver;o.kell+p.tirib:kell;d+p.piilu:vaata;w:kuiv",
    lowenruh: "h.sai.d9b060+vaata:orav;s.sai:praad;h.kivi.c03030:nool;p.kaed:urise",
  };
  const TABEL = {}; for (const [p, r] of Object.entries(READ)) for (const q of r.split(';')) { const i = q.indexOf(':'); for (const id of q.slice(i + 1).split(' ')) TABEL[p + ':' + id] = q.slice(0, i); }
  // the button's own fn first, then the movement. Not when the money did not reach, nor when the fn itself posed him or put something in his hand
  function seo(f) { for (const q of f.tegud) { if (q.lg !== undefined) continue; const spec = TABEL[q.id]; q.lg = spec || null; if (!spec || !q.fn) continue; const fn = q.fn; q.fn = function (...a) { const l = typeof q.label == 'function' ? q.label() : q.label, hind = +/(\d+(?:,\d+)?) €/.exec(l)?.[1].replace(',', '.') || 0, raha = G.eur >= hind, sc0 = P.sc, h0 = G.S.hand, d0 = P.drink; const maksa = G.maksa; let vaene = false; G.maksa = function (n) { const ok = maksa.call(this, n); if (!ok) vaene = true; return ok; }; let r; try { r = fn.apply(this, a); } finally { G.maksa = maksa; } if (!vaene && raha && P.sc === sc0 && G.S.hand === h0 && P.drink === d0) try { tee(spec, f, q); } catch (e) { W.viga('liigub ' + q.id, e); } return r; }; } }
  const koik = () => W.tuba ? [W.tuba] : W.lahedal;
  G.varu.liigub = { tee, lisa(o) { Object.assign(TABEL, o); }, TABEL, KUJU, get kaib() { return kaib.length; }, seo: () => { for (const f of koik()) seo(f); } };

  let jalle = 0;
  function tick(dt) {
    if ((jalle -= dt) < 0) { jalle = .25; G.varu.liigub.seo(); poosid(); }
    if (zest && (zest.t += dt) >= ZEST[zest.k][0]) { zest.lopp?.(ALLM()); zest = null; }
    for (let i = kaib.length - 1; i >= 0; i--) { const e = kaib[i]; e.t += dt; if (e.t >= e.T) { kaib.splice(i, 1); ara(e); continue; } e.step?.(e.t / e.T, e); }
  }
  const puhas = () => { while (kaib.length) { const e = kaib.pop(); e.g?.removeFromParent(); e.lopp = null; } zest = null; };
  return { id: 'liigub', seesKa: 1, tick, sisse: puhas, valja: puhas, start: puhas, cont: puhas };
});
