// "Simman ja Uno käsi": a village party in front of Rapla culture house. Uno (74) has beaten the whole county at arm wrestling: the gang loses one by one, trains on potatoes, a jar and a granny's bag, butters Uno, and his mother calls him home to eat soup.
// State: S.lugu.o = { jarg, mina, ambris, purk, trenn, kott, kx, kz, pandud, kukk, vili, voi, maaritud, naha, vasak, vahele, seis, kutsutud, supp, kaotus, valmis, lopp }. Places are in the metres of the culture house's door: x south, z out to the road.
Lugu(G => {
  const M = Samm.lovi_mang(G), { W, P, T, V, clamp, pick } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {}), say = M.say, op = (id, l, fn) => G.op('simman:' + id, l, fn);
  const A = -1.676, C = Math.cos(A), Sn = Math.sin(A), L = (x, z) => [3626.4 + x * C + z * Sn, 47085.4 - x * Sn + z * C], Y = (x, z) => { const [X, Z] = L(x, z); return W.support(X, Z, W.ground(X, Z) + 1.2); };
  const koht = (x, z, h = 0) => { const [X, Z] = L(x, z); return [X, Y(x, z) + h, Z]; }, suund = (x, z, u, v) => { const [a, b] = L(x, z), [c, d] = L(u, v); return Math.atan2(c - a, d - b); }, kaug = (x, z) => { const [X, Z] = L(x, z); return P.f ? 1e9 : Math.hypot(P.p.x - X, P.p.z - Z); };
  const mk = (x, z, h, t) => P.f ? null : [...koht(x, z, h), t], M4 = (g, geo, c, x, y, z) => G.mesh(geo, G.mat(c), x, y, z, g);
  const LAUD = [-5, 6], UNO = [-5.47, 6], VASTANE = [-4.53, 6], JUHENDAJA = [-4.2, 7.3], AMBER = [6, 4.2], MEMM = [6.2, 8.4], KOTT = [12, 10.6], PINK = [5.4, 8.9], EMA = [3.6, 3], SUPP = [2.8, 3.7], SELG = [-6.5, 6], ALGUS = [-11.5, 6.2];
  const ABI = G.varu.rapla_simman = { L, vaatab: 0, mang: null };

  // ---------- the party: things, villagers, Uno and his mother
  let seinad = [], pidu = null, uno = null, ema = null, U = null, E = null, rahvas = [], ambr, purk, kott, voi, pann, lauluT = 0, noot = 0, hoia = 0;
  const kuju = (x, z, a, look, pose = 'seisab', h = 0) => { const g = G.kuju({ look, pose }, Math.random); g.position.set(...koht(x, z, h)); g.rotation.y = a; G.scene.add(g); rahvas.push(g); return g; };
  const lauake = (g, x, z, w, d, h, c) => { const q = new T.Group(); q.position.set(...koht(x, z)); q.rotation.y = A; g.add(q); M4(q, new T.BoxGeometry(w, .07, d), c, 0, h, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) M4(q, new T.BoxGeometry(.07, h, .07), 0x5a3a20, a * (w / 2 - .08), h / 2, b * (d / 2 - .08)); return q; };
  const ehita = () => {
    if (pidu) return; pidu = new T.Group(); G.scene.add(pidu); const puit = new T.Group(); pidu.add(puit);
    seinad = [[...LAUD, .85, .48], [MEMM[0] + .55, MEMM[1], .36, .36], [PINK[0], PINK[1] + .5, .65, .2], [EMA[0] - .7, EMA[1], .23, .23]].map(([x, z, w, l]) => ({ p: V(...koht(x, z)), face: A, w, l, v: 0, liik: 'sein' })); for (const q of seinad) W.liikuv.add(q);
    lauake(puit, ...LAUD, .5, .95, .8, 0x9a6a3a); for (const s of [-1, 1]) lauake(puit, LAUD[0] + s * .62, LAUD[1], .42, .42, .45, 0x7a4a2a);
    lauake(puit, MEMM[0] + .55, MEMM[1], .7, .7, .74, 0xd8cfc0); lauake(puit, PINK[0], PINK[1] + .5, 1.3, .4, .45, 0x7a4a2a); lauake(puit, EMA[0] - .7, EMA[1], .45, .45, .5, 0x7a4a2a);
    pann = new T.Group(); pann.position.set(...koht(EMA[0] - .7, EMA[1], .54)); pidu.add(pann); M4(pann, new T.CylinderGeometry(.19, .17, .2, 14), 0xb0b8c0, 0, .1, 0); M4(pann, new T.CylinderGeometry(.17, .17, .02, 14), 0xd88a30, 0, .2, 0);
    ambr = new T.Group(); M4(ambr, new T.CylinderGeometry(.2, .15, .32, 12), 0x8a949c, 0, .16, 0); for (let i = 0; i < 9; i++) M4(ambr, new T.SphereGeometry(.07, 7, 5), 0xa88450, Math.cos(i * 2.4) * .1, .33 + (i % 3) * .03, Math.sin(i * 2.4) * .1); G.scene.add(ambr);
    purk = new T.Group(); M4(purk, new T.CylinderGeometry(.11, .11, .26, 12), 0x9ab070, 0, .13, 0); for (let i = 0; i < 4; i++) M4(purk, new T.CylinderGeometry(.03, .03, .2, 6), 0x3a6a2a, Math.cos(i * 1.6) * .08, .13, Math.sin(i * 1.6) * .08); M4(purk, new T.CylinderGeometry(.115, .115, .05, 12), 0xc2413a, 0, .28, 0); pidu.add(purk); purk.position.set(...koht(MEMM[0] + .55, MEMM[1], .78));
    kott = new T.Group(); M4(kott, new T.BoxGeometry(.46, .34, .22), 0x6a2a4a, 0, .17, 0); M4(kott, new T.TorusGeometry(.13, .022, 6, 12, PI), 0x3a1a2a, 0, .34, 0); M4(kott, new T.BoxGeometry(.2, .1, .1), 0xc8b060, .06, .37, 0); G.scene.add(kott);
    voi = new T.Group(); M4(voi, new T.BoxGeometry(.2, .09, .12), 0xf4d860, 0, .045, 0); M4(voi, new T.BoxGeometry(.21, .02, .13), 0xe8e8e0, 0, .01, 0); pidu.add(voi);
    for (const g of [puit, pann, ambr, purk, kott, voi]) W.sulata(g);
    // strings of bulbs and flags over the yard
    const n = 44, pirn = new T.InstancedMesh(new T.SphereGeometry(.07, 6, 5), new T.MeshBasicMaterial(), n), lipp = new T.InstancedMesh(new T.ConeGeometry(.13, .28, 3), G.mat(0xffffff), n), m4 = new T.Matrix4(), col = new T.Color();
    for (let i = 0; i < n; i++) { const r = i < 22 ? 0 : 1, k = (i % 22) / 21, x = -8 + 16 * k, z = r ? 10.8 : 4.6, h = 4.9 - Math.sin(k * PI * 2) ** 2 * .45, p = koht(x, z, h); pirn.setMatrixAt(i, m4.makeTranslation(...p)); pirn.setColorAt(i, col.setHex([0xffe08a, 0xff8a70, 0x9ae0ff, 0xb8ff9a][i % 4])); lipp.setMatrixAt(i, m4.makeRotationX(PI).setPosition(p[0], p[1] - .26, p[2])); lipp.setColorAt(i, col.setHex([0xc2413a, 0xffd23f, 0x3a7ac0, 0x5aa84a][(i + 1) % 4])); }
    for (const x of [-8, 8]) for (const z of [4.6, 10.8]) M4(puit, new T.CylinderGeometry(.06, .08, 5, 7), 0x8a6a4a, ...koht(x, z, 2.5)); pidu.add(pirn, lipp);
    uno = G.build({ skin: 0xe8a888, hair: 0xd8d4cc, hairStyle: 'short', stache: true, belly: 1, height: 1.04 }, m => { G.top(m, 0x4a6a3a, { big: 1 }); G.pants(m, 0x4a4238); }); uno.g.visible = true; for (const a of [uno.armL, uno.armR]) { const s = G.mesh(new T.SphereGeometry(.088, 10, 8), G.mat(0xdf9478), 0, -.12, 0, a.userData.k); s.scale.set(1.05, 1.9, 1.05); }
    U = { g: uno.g, p: V(), jutt: 1, sy: -.3 };
    ema = kuju(...EMA, suund(...EMA, ...LAUD), { top: 0x3a3a6a, hair: 0xe8e8e8, woman: true, age: 97, height: .86, hairStyle: 'bun' }); E = { g: ema, p: ema.position, jutt: 1, sy: 0 };
    M4(ema, new T.CylinderGeometry(.015, .015, .5, 5), 0xb0b8c0, .3, 1.05, .15); M4(ema, new T.SphereGeometry(.07, 8, 6), 0xb0b8c0, .3, .78, .15);
    kuju(...MEMM, suund(...MEMM, ...LAUD), { top: 0x8a4a6a, hair: 0xd8d4cc, woman: true, age: 81, height: .9 });
    for (const [x, z, top, woman] of [[-6.8, 7.9, 0x6a3b3b, 0], [-7.4, 4.8, 0x44546a, 1], [-3.6, 4, 0x7a6a4a, 1]]) kuju(x, z, suund(x, z, ...LAUD), { top, woman, age: 60 });
    const pill = kuju(-2.4, 3.8, suund(-2.4, 3.8, -2.4, 9), { top: 0xc9b8a0, stache: true, age: 66 }); M4(pill, new T.BoxGeometry(.44, .3, .2), 0xc2413a, 0, 1.08, .24); M4(pill, new T.BoxGeometry(.08, .32, .22), 0xf4f0e4, .2, 1.08, .24);
  };
  const lammuta = () => { for (const q of seinad) W.liikuv.delete(q); seinad = []; if (!pidu) return; pidu.removeFromParent(); ambr.removeFromParent(); kott.removeFromParent(); uno.g.removeFromParent(); for (const g of rahvas) g.removeFromParent(); rahvas = []; pidu = uno = ema = U = E = null; };

  // ---------- the clasp: the wrestling arms of both reach the same point over the table, the elbows on it
  const sirge = m => { for (const a of [m.armL, m.armR]) { a.rotation.y = 0; a.userData.k.rotation.y = a.userData.k.rotation.z = 0; } };
  const haare = (m, k) => {
    const a = o().vasak ? m.armL : m.armR, e = a.userData.k, th = (clamp(k, 0, 1) - .5) * 2.6, f = suund(...UNO, ...VASTANE), kylg = Math.sin(th) * (o().vasak ? -.24 : .24), [x, z] = L(...LAUD), H = V(x - Math.cos(f) * kylg, Y(...LAUD) + .865 + .21 * Math.cos(th), z + Math.sin(f) * kylg);
    m.torso.rotation.x = .2; m.g.updateMatrixWorld(true); const O = a.getWorldPosition(V()), K = e.getWorldPosition(V()), L1 = O.distanceTo(K), L2 = K.distanceTo(e.localToWorld(V(0, -.33, 0))), suunas = H.clone().sub(O), d = Math.min(suunas.length(), L1 + L2 - .002); suunas.normalize();
    const piki = (d * d + L1 * L1 - L2 * L2) / (2 * d), alla = V(0, -1, 0).addScaledVector(suunas, suunas.y).normalize(), kyy = O.clone().addScaledVector(suunas, piki).addScaledVector(alla, Math.sqrt(Math.max(0, L1 * L1 - piki * piki)));
    a.quaternion.setFromUnitVectors(V(0, -1, 0), kyy.clone().sub(O).normalize().applyQuaternion(a.parent.getWorldQuaternion(new T.Quaternion()).invert())); a.updateMatrixWorld(true); e.quaternion.setFromUnitVectors(V(0, -1, 0), H.sub(kyy).normalize().applyQuaternion(a.getWorldQuaternion(new T.Quaternion()).invert()));
  };

  // ---------- after dark the bulbs light the yard: two of the city's lamps, which stand idle outdoors
  const lambid = G.scene.children.filter(q => q.isPointLight).slice(0, 2), valgus = on => { if (!W.tuba) lambid.forEach((l, i) => { if (on) l.position.set(...koht(i ? 2.8 : -4.8, i ? 6.5 : 7.4, 2.9)); l.intensity = on ? 9 : 0; l.distance = on ? 13 : 10; }); };

  // ---------- Uno: at his table, at his mother's soup, or walking between. k = the arm, 1 = he is beaten
  let kus = 0, surub = 0, k = .5;
  const unoPoos = (dt, t) => {
    const kodus = o().kutsutud && !o().supp, siht = kodus ? 1 : 0; kus += clamp(siht - kus, -dt * .45, dt * .45); const m = uno, istub = kus == 0, x = UNO[0] + (SUPP[0] - UNO[0]) * kus, z = UNO[1] + (SUPP[1] - UNO[1]) * kus;
    G.pose(m, t, 0); sirge(m); m.g.scale.setScalar(1.06); m.g.position.set(...koht(x, z, istub ? .45 : 0)); U.p.copy(m.g.position);
    if (istub) { m.g.rotation.set(0, suund(...UNO, ...VASTANE), 0); G.sit(m, t); if (surub) { haare(m, k); m.head.rotation.z = Math.sin(t * 2) * .03; } if (ABI.vaatab) m.head.rotation.y = ABI.vaatab == 2 ? 2.3 : 1; else if (ABI.mang == 'voi') { const b = o().vasak ? m.armR : m.armL; b.rotation.set(-1.2, 0, 0); b.userData.k.rotation.x = -1.6; m.head.rotation.x = -.15; } }
    else { m.g.rotation.set(0, kus == siht ? suund(x, z, ...EMA) : suund(x, z, ...(siht ? SUPP : UNO)), 0); if (kus != siht) { const s = Math.sin(t * 7) * .5; m.legL.rotation.x = s; m.legR.rotation.x = -s; } }
  };

  // ---------- the boys: round the table
  const RING = [[-2.6, 6.4], [-2.4, 7.8], [-7.4, 6.4], [-7.2, 8.8], [-2.6, 5.1]];
  let matx = null, seisab = 0;
  const seltsi = () => G.crew.filter(g => ['habe', 'boge', 'vargas', 'euro', 'kerb'].includes(g.id)).slice(0, 4);
  const poisid = () => { if (!seisab || P.f) return G.crew.forEach(g => M.vabaks(g)); G.crew.forEach((g, i) => { if (g.own && (!g.own.lm || g.own.id == (matx?.g === g ? 'm' : 's'))) return; const lauas = matx?.g === g, [x, z] = lauas ? VASTANE : RING[i % 5]; M.laval(g, { x: L(x, z)[0], z: L(x, z)[1], y: Y(x, z) + (lauas ? .45 : 0), face: suund(x, z, ...(lauas ? UNO : LAUD)), pose: (m, t) => { if (lauas) return lauaPoos(m, t); sirge(m); if (surub) { m.armL.rotation.set(-2.5 + Math.sin(t * 5 + i) * .4, 0, .3); } } }); g.own.id = lauas ? 'm' : 's'; }); };
  // the comic ends of the four bouts, b = seconds since the arm went down
  const lauaPoos = (m, t) => { const q = matx; sirge(m); G.sit(m, t); const a = o().vasak ? m.armL : m.armR, b = clamp((q.t - 3) / .7, 0, 1); if (!b) haare(m, k); else { a.rotation.set(-1.05, 0, (k - .5) * 1.5); a.userData.k.rotation.x = -1.35; }
    if (q.g.id == 'kerb') { m.armL.rotation.set(-1.1, 0, -.6); m.armL.userData.k.rotation.x = -1.3; if (b) { m.body.position.y += b * 1.1; m.legL.rotation.x = -.2 + Math.sin(t * 9) * .5; m.legR.rotation.x = -.2 - Math.sin(t * 9) * .5; a.rotation.x = -2.6; m.body.rotation.z = Math.sin(t * 4) * .2; } }
    else if (q.g.id == 'habe') { if (b) { m.body.position.y += Math.sin(b * PI / 2) * .7; m.body.rotation.z = -b * 1.2; a.rotation.x = -2.4; } }
    else if (q.g.id == 'vargas') { m.armL.rotation.set(-1.6, 0, .2); m.armL.userData.k.rotation.x = -1.9; if (b) { m.torso.rotation.x = b * .95; m.head.rotation.x = b * .5; } }
    else if (b) { m.body.rotation.z = b * 1.45; m.body.position.y -= b * .2; }
  };
  const PAARID = {
    habe: [['uno', 'sina oled suur poiss. tule'], ['habe', 'ma teen selle enne pitsi ära'], 'SURU', ['habe', 'ma panen terve keha peale'], ['uno', 'pane jah, mul on hea tõsta'], 'MATS', ['habe', 'ta tõstis mu toolilt üles. ühe käega'], ['uno', 'sa oled kerge kui sul tuju on']],
    boge: [['boge', 'ma olen arst. teie eas peaks ettevaatlik olema'], ['uno', 'peaks jah. anna käsi'], 'SURU', ['uno', 'mul on vererõhk üleval, mõõda ära senikaua'], ['boge', 'sada kakskümmend. ta ei pinguta üldse'], 'MATS', ['boge', 'diagnoos: põrand'], ['uno', 'retsept: rohkem kartulit']],
    vargas: [['vargas', 'ma söön samal ajal, jorr. saiata pole jõudu'], ['uno', 'söö aga, poiss'], 'SURU', ['vargas', 'oota, mul on suu täis'], ['uno', 'mul on ka käsi täis'], 'MATS', ['vargas', 'nina on saia sees. hea sai'], ['uno', 'seal sinep ka, ära aita']],
    euro: [['euro', 'ta on seitsekümmend neli. statistika on minu poolel'], ['uno', 'väga tore'], 'SURU', ['euro', 'arvutuste järgi ta väsib kohe'], ['uno', 'ma arvutasin ka'], 'MATS', ['euro', 'rup'], ['uno', 'kanna see käsi kuludesse, sellest enam tulu ei tule']],
    kerb: [['kerb', 'ma tulen kahe käega, see on projektis ette nähtud'], ['uno', 'võta jalad ka kaasa'], 'SURU', ['uno', 'kas sa juba alustasid v'], ['kerb', 'MA OLEN TÄIE JÕU PEAL'], 'MATS', ['kerb', 'ma näen siit kirikutorni'], ['uno', 'vaata rahulikult, ma ei väsi']]
  };
  const paar = g => { matx = { g, t: 0 }; surub = 1; k = .5; vaatama(); G.fx('pick'); M.jutt(PAARID[g.id].flatMap(q => q === 'SURU' ? [() => { matx.suru = 1; }] : q === 'MATS' ? [() => { matx.t = 3; matx.lai = 1; G.fx('hit'); G.fx('cheer'); if (g.id == 'kerb') G.fx('swing'); }, .9] : [[q[0] == 'uno' ? U : g, q[1], .8 + q[1].length * .036]]), () => { o().jarg = (o().jarg || 0) + 1; matx = null; surub = 0; k = .5; tousen(); G.add(15, 'üks sõber vähem järjekorras'); }); };

  // ---------- the player on the chair opposite
  // the view of the table; lying sideways the panel is high, so the heads are let down below it
  const lauavaade = () => { const v = M.vaade(koht(-5, 8.8, 1.85), koht(-5, 6, 1.05), [62, 52]); return (c, dt) => { v(c, dt); if (M.nyyd && c.aspect > 1) c.rotateX(.11); }; };
  // while a friend is at the table the player looks on from the same side, out of the picture
  const vaatama = () => M.hold({ x: L(-3.4, 10.6)[0], y: Y(-3.4, 10.6), z: L(-3.4, 10.6)[1], face: suund(-3.4, 10.6, ...LAUD), vaatan: 1, vaade: lauavaade() }, { out: [...koht(...JUHENDAJA), suund(...JUHENDAJA, ...LAUD)] });
  const istuLauda = () => M.hold({ x: L(...VASTANE)[0], y: Y(...VASTANE) + .45, z: L(...VASTANE)[1], face: suund(...VASTANE, ...UNO), eye: 1, simman: 1, pose: (m, t) => { sirge(m); G.sit(m, t); haare(m, k); if (k > .7) m.torso.rotation.z = Math.sin(t * 17) * .02; }, vaade: lauavaade() }, { out: [...koht(...JUHENDAJA), suund(...JUHENDAJA, ...LAUD)] });
  const tousen = () => { hoia = 0; if (P.sc?.simman || P.sc?.vaatan) { G.pysti(); const m = G.ALL[G.who]?.m; if (m) sirge(m); } surub = 0; k = .5; };

  // ---------- a small bar for the tired hand
  let riba = null; const vasimus = v => { if (v === null) { riba?.remove(); riba = null; return; } if (!riba) { riba = M.el('div', 'rsR'); riba.style.cssText = 'position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:32%;width:14px;height:26%;background:#17120dcc;border:2px solid #fff6df;border-radius:8px;overflow:hidden;pointer-events:none;z-index:2'; riba.append(document.createElement('i')); riba.firstChild.style.cssText = 'position:absolute;left:0;bottom:0;width:100%'; } riba.firstChild.style.height = (v * 100).toFixed(0) + '%'; riba.firstChild.style.background = v > .7 ? '#c2413a' : '#e8c52e'; };

  // ---------- the real match: read Uno. rahu: push, punn: hold, jutt: push twice as hard
  const KAVA = [['rahu', 1.7], ['rahu', 1.4], ['punn', 1.8], ['rahu', 1.6], ['jutt', 2.2], ['punn', 1.6]], LUGUD = ['uno räägib kartulivõtust', 'uno meenutab 1976. aasta talve', 'uno küsib kas su emal on kõik hästi', 'uno seletab kuidas räime soolata'];
  const maadle = ({ nimi, algus, kergem = 0, vaata, lopp }) => {
    let t = 0, i = 0, ft = 0, hoiad = 0, luk = 0, tekst = '', tt = 0, jt = 0, c = null; k = algus; surub = 1; const j = G.jaks(), samm = .04 * j.kasi * (1 + kergem * .25), vastu = .042 * (o().vasak ? .75 : 1) * (kergem ? .55 : 1);
    const q = M.alusta({ nimi: 'maadle', joon: 1, get faas() { return KAVA[i % 6][0]; }, get k() { return k; }, get hoiad() { return hoiad; }, get ft() { return ft; }, get luk() { return luk; }, tick(dt) {
      t += dt; ft += dt; luk -= dt; tt -= dt; if (ft > KAVA[i % 6][1]) { i++; ft = 0; hoiad = 0; if (KAVA[i % 6][0] == 'jutt') jt++; if (KAVA[i % 6][0] == 'punn') { M.toon(140, .4, .1, 'sawtooth'); } }
      const f = KAVA[i % 6][0]; if (f == 'punn') { if (ft > .6 && !hoiad) k -= dt * .2 * (kergem ? .6 : 1); } else k -= dt * vastu; k = clamp(k, 0, 1); if (vaata?.(k, t)) return;
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, S = (s, x, y, col = '#fff6df', sz = 14, al = 'center') => { c.font = `700 ${sz}px "PT Sans",Arial,sans-serif`; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
      c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); S(nimi, 180, 22, '#ffd23f', 17); R(20, 34, 320, 34, f == 'punn' ? '#8a2a20' : f == 'jutt' ? '#3a6a2a' : '#4a3a2a'); S(f == 'punn' ? 'NINA LÄHEB PUNASEKS: HOIA' : f == 'jutt' ? LUGUD[jt % 4] + ': SURU' : 'uno hingab rahulikult: suru', 180, 56, '#fff6df', f == 'jutt' ? 13 : 15);
      R(40, 84, 280, 26, '#5b4a3a'); R(40, 84, 280 * k, 26, k > .5 ? '#5aa84a' : '#e8a52e'); R(179, 80, 2, 34, '#fff6df'); S('sina', 40, 128, '#fff6df', 13, 'left'); S('uno', 320, 128, '#fff6df', 13, 'right'); if (tt > 0) S(tekst, 180, 152, '#ffd23f', 16); else if (hoiad) S('hoiad kinni', 180, 152, '#b8ff9a');
    }, nupud: () => [['Suru', () => { if (luk > 0) return; luk = .3; const f = KAVA[i % 6][0]; if (f == 'punn' && ft > .6) { k = clamp(k - .12, 0, 1); hoiad = 0; tekst = 'vale aeg'; tt = .7; G.fx('hit'); return; } if (f == 'punn') return; k = clamp(k + samm * (f == 'jutt' ? 2 : 1), 0, 1); G.fx('swing'); }], ['Hoia', () => { if (KAVA[i % 6][0] == 'punn') { hoiad = 1; M.toon(330, .15, .08); } else { tekst = 'pole midagi hoida'; tt = .7; } }], ['Tõuse püsti', () => { M.lopp(); tousen(); }]] });
  };

  // ---------- the steps
  const tikk = (dt, t) => {
    ehita(); valgus(G.kell >= 18.5 || G.kell < 7.5); M.tick(dt, t); poisid(); unoPoos(dt, t); if (matx) { if (matx.lai) matx.t += dt; if (matx.suru) k = matx.lai ? Math.max(0, k - dt * 3) : .5 + Math.sin(matx.tt = (matx.tt || 0) + dt * 9) * .05; }
    if (o().pandud) kott.position.set(...koht(PINK[0], PINK[1] + .5, .48)); else if (!o().kott) kott.position.set(...koht(...KOTT, 0)); const d = Math.hypot(P.p.x - L(...LAUD)[0], P.p.z - L(...LAUD)[1]); if (d < 30 && !M.nyyd && (lauluT -= dt) < 0) { lauluT = .34; const n = noot++; if (n % 48 < 24) M.toon(M.noot([67, 71, 74, 71, 72, 76, 74, 71, 69, 72, 76, 72][n % 12]), .25, .035); }
  };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; if (!P.f) q.opts?.(l); } });
  const algus = () => { matx = null; surub = 0; k = .5; ABI.vaatab = 0; ABI.mang = null; seisab = 0; ehita(); };

  const jarjekord = samm({
    id: 'jarjekord', todo: () => (o().jarg || 0) < seltsi().length ? `saada poisid ükshaaval Uno vastu, ${o().jarg || 0} / ${seltsi().length} on läbi` : 'nüüd on sinu kord: istu Uno vastu', mark: () => M.nyyd || M.raagib || matx ? null : mk(...JUHENDAJA, 1.7, (o().jarg || 0) < seltsi().length ? 'UNO LAUD' : 'SINU KORD'),
    start() { Object.assign(o(), { jarg: 0, trenn: 0 }); this.cont(); G.toast('SIMMAN. UNO ON 74 JA KAOTAMATA', 'huge'); M.jutt([[U, 'tere, poisid. ma olen tasase häälega, tulge lähemale'], ['vargas', 'vaata seda käsivart. see on sink'], ['euro', 'see sink on maakonna meister'], [U, 'järjekord on siin. keegi ei trügi']]); },
    cont() { algus(); G.varu.rahu = true; },
    tick() { seisab = 1; if (P.sc?.simman && !M.nyyd && !hoia) tousen(); },
    opts(l) {
      if (matx || M.raagib || P.sc || kaug(...JUHENDAJA) > 2.2) return; const s = seltsi(), n = o().jarg || 0;
      if (n < s.length) return void l.push(op('saada', 'Saada ' + ({ habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' })[s[n].id] + ' lauda', () => paar(s[n])));
      l.push(op('istu', 'Istu ise Uno vastu', () => { istuLauda(); surub = 1; let n = 0; M.noel({ nimi: 'ESIMENE KATSE', nupp: 'SURU', mitu: 3, laius: .3, valja: '', teeb(ok, i) { n = i; k = ok ? .5 + i * .09 : .5; G.fx('swing'); }, lopp() { hoia = 1; k = 0; G.fx('hit'); G.fx('cheer'); say(U, 'see oli soojendus v', 3); M.siis(1.5, () => { tousen(); M.jutt([['P', 'käsi on alles, au ei ole'], [U, 'mine tee trenni. ämber on seal, purk on memmel, kott on tee ääres'], () => { o().mina = 1; }]); }); } }); }));
    },
    ok: () => !!o().mina && !M.raagib, skip() { M.lopp(); tousen(); o().mina = 1; o().jarg = 4; }
  });

  // potatoes: curls with a full bucket
  let tostab = 0;
  const kartul = samm({
    id: 'kartul', todo: () => 'trenn 1: tõsta kartuliämbrit, kuni biitseps nutab', mark: () => M.nyyd || M.raagib ? null : mk(...AMBER, 1.3, 'KARTULIÄMBER'),
    start() { this.cont(); G.toast('TRENN: ÄMBER, PURK, MEMME KOTT', 'huge'); },
    cont() { algus(); tostab = 0; G.varu.rahu = true; },
    tick() { if (!M.nyyd) { tostab = 0; if (P.sc?.amber) M.lase(); } if (!tostab) ambr.position.set(...koht(...AMBER, 0)); },
    opts(l) { if (!P.sc && !o().ambris && kaug(...AMBER) < 2.1) l.push(op('amber', 'Tõsta ämbrit', () => { let h = 0; tostab = 1; const f = suund(...AMBER, AMBER[0], AMBER[1] + 5), X = P.p.x, y = P.p.y, Z = P.p.z; P.face = f; M.hold({ x: X, y, z: Z, face: f, amber: 1, pose: m => { for (const a of [m.armL, m.armR]) { a.rotation.x = -.35 - h; a.userData.k.rotation.x = -.3 - h * .6; } m.torso.rotation.x = h ? -.08 : .2; }, vaade: M.vaade([X + Math.sin(f + .75) * 3.9, y + 2, Z + Math.cos(f + .75) * 3.9], [X, y + 1.05, Z], [62, 46]) }); const pane = () => ambr.position.set(P.p.x + Math.sin(P.face) * .42, P.p.y + .55 + h * .6, P.p.z + Math.cos(P.face) * .42); pane(); M.vahel({ nimi: 'TÕSTA JA LASE, TÕSTA JA LASE', nupud: ['Tõsta', 'Lase'], mitu: 8, teeb(p) { h = 1 - h; pane(); G.fx('swing'); if (p == .5) say('P', 'kartul vaatab mind', 2); }, lopp() { tostab = 0; M.lase(); o().ambris = 1; o().trenn = (o().trenn || 0) + 1; G.fx('cheer'); G.add(30, 'kümme kilo kartulit on nüüd sinu vaenlane'); say('P', 'käsi on nagu keedetud vorst', 2.6); } }); })); },
    ok: () => !!o().ambris && !M.nyyd, skip() { o().ambris = 1; M.lopp(); M.lase(); }
  });

  // the jar of cucumbers
  const purgi = samm({
    id: 'purk', todo: () => 'trenn 2: memm Leida kurgipurk on kinni, keera lahti', mark: () => M.nyyd || M.raagib ? null : mk(MEMM[0] + .55, MEMM[1] + .9, 1.4, 'KURGIPURK'),
    start() { this.cont(); },
    cont() { algus(); G.varu.rahu = true; },
    tick() { if (!M.nyyd) { if (P.sc?.purk) M.lase(); purk.rotation.y = 0; purk.position.set(...koht(MEMM[0] + .55, MEMM[1], .78)); } },
    opts(l) { if (!P.sc && !o().purk && kaug(MEMM[0] + .55, MEMM[1] + .9) < 2.1) l.push(op('purk', 'Keera purki', () => { const n = o().vili || 0, [x, y, z] = koht(MEMM[0] + .55, MEMM[1] + .75), f = suund(MEMM[0] + .55, MEMM[1] + .75, MEMM[0] + .55, MEMM[1] + 3), X = x + Math.sin(f) * .42, Z = z + Math.cos(f) * .42; M.hold({ x, y, z, face: f, purk: 1, pose: m => { for (const a of [m.armL, m.armR]) { a.rotation.x = -.9; a.userData.k.rotation.x = -.8; } }, vaade: M.vaade([x + Math.sin(f - .7) * 2.3, y + 1.8, z + Math.cos(f - .7) * 2.3], [X, y + .9, Z], [62, 46]) }); purk.position.set(X, y + .95, Z); say('P', 'see on keevitatud, mitte keeratud', 2); M.noel({ nimi: 'KEERA KUI PURK ANNAB JÄRELE', nupp: 'Keera', mitu: 4, vaja: 2, laius: n > 1 ? .4 : .26, kiirus: .95, valja: 'Pane maha', teeb(ok) { if (ok) { purk.rotation.y += .6; M.toon(380, .12, .1); } else { G.fx('hit'); say('P', pick(['ai, sõrm', 'keerasin ennast, mitte kaant', 'see purk naerab', 'veen läks otsa ette']), 1.6); } }, lopp(h, i, ara) { M.lase(); if (ara) return; if (h >= 2) { o().purk = 1; o().trenn = (o().trenn || 0) + 1; G.fx('open'); G.add(30, 'PLOPP. purk andis alla'); } else if ((o().vili = (o().vili || 0) + 1) >= 3) { o().purk = 1; G.fx('open'); G.toast('memm tegi kaane ühe näpuga lahti'); say('P', 'ma olin selle enne lahti keeranud', 2.6); } else G.toast('purk võitis. proovi veel', 'bad'); } }); })); },
    ok: () => !!o().purk && !M.nyyd, skip() { o().purk = 1; M.lopp(); }
  });

  // granny's bag: heavy, the hand tires, change hands in time
  let vas = 0, hoiat = 0;
  const kotiga = samm({
    id: 'kott', magama: false, todo: () => o().pandud ? 'kott on kohal. kuula Uno ära' : o().kott ? 'vii kott memmele. kui käsi väsib, vaheta kätt' : o().kx !== undefined ? 'võta kott maast üles' : 'trenn 3: memme kott on tee ääres, too see ära', mark: () => o().pandud ? null : o().kott ? mk(...PINK, 1.3, 'MEMME PINK') : o().kx !== undefined ? [o().kx, W.ground(o().kx, o().kz) + 1.2, o().kz, 'KOTT'] : mk(...KOTT, 1.2, 'MEMME KOTT'),
    start() { Object.assign(o(), { kott: 0 }); delete o().kx; this.cont(); M.jutt([[U, 'memm jättis koti bussist tulles tee äärde. seal on trenn sees']]); },
    cont() { algus(); G.varu.rahu = true; vas = 0; hoiat = 0; },
    tick(dt) {
      const q = o(); if (!q.kott) { if (q.kx !== undefined) kott.position.set(q.kx, W.support(q.kx, q.kz, W.ground(q.kx, q.kz) + 1.2), q.kz); vasimus(null); P.kiirus = 1; return; }
      const v = Math.hypot(P.v.x, P.v.z), s = (q.vahele || 0) % 2 ? -1 : 1; P.kiirus = .75; vas = clamp(vas + dt * (v > .5 ? (q.kukk >= 3 ? .07 : .2) : -.1), 0, 1); vasimus(vas);
      kott.position.set(P.p.x - Math.cos(P.face) * .42 * s, P.p.y + .42 - vas * .3, P.p.z + Math.sin(P.face) * .42 * s); kott.rotation.y = P.face + PI / 2;
      if (vas > .7 && !hoiat) { hoiat = 1; G.toast('käsi annab järele. VAHETA KÄTT', 'bad'); }
      if (vas >= 1 || P.sc || P.car) { q.kott = 0; q.kukk = (q.kukk || 0) + 1; q.kx = P.p.x; q.kz = P.p.z; vas = 0; G.fx('clank'); P.kiirus = 1; say('P', pick(['kotis oli tellis', 'midagi läks katki. loodetavasti mitte kass', 'see kott tahab maas elada']), 2.4); if (q.kukk == 3) G.toast('memm võttis tellise välja. läheb kergemaks'); }
    },
    opts(l) {
      const q = o(); if (P.sc || q.pandud) return; if (!q.kott) { const d = q.kx !== undefined ? Math.hypot(P.p.x - q.kx, P.p.z - q.kz) : kaug(...KOTT); if (d < 2.1) l.push(op('votakott', 'Võta kott', () => { q.kott = 1; vas = 0; hoiat = 0; G.fx('pick'); say('P', 'uhh. mida vana inimene kaasas kannab', 2.4); })); return; }
      l.push(op('vaheta', 'Vaheta kätt', () => { q.vahele = (q.vahele || 0) + 1; vas = Math.max(0, vas - .75); hoiat = 0; G.fx('pick'); }));
      if (kaug(...PINK) < 2.2) l.push(op('pane', 'Pane kott pingile', () => { q.pandud = 1; q.kott = 0; delete q.kx; q.trenn = (q.trenn || 0) + 1; P.kiirus = 1; vasimus(null); G.fx('clank'); G.add(30, 'memme kott jõudis kohale, sina enam-vähem'); M.jutt([[U, 'tubli. seal oli ainult tellis, kass ja mu vana proteesihari']]); }));
    },
    ok: () => !!o().pandud && !M.raagib, skip() { o().pandud = 1; o().kott = 0; vasimus(null); P.kiirus = 1; }
  });

  // cheating: butter. He drinks coffee and looks back now and then; move only while he does not
  let vt = 0;
  const sohk = samm({
    id: 'sohk', magama: false, todo: () => o().maaritud ? 'või on peal. kuula, mis ta ütleb' : !o().voi ? 'sohk: võta memme laualt või' : (o().naha || 0) >= 3 ? 'Uno tukastab. määri rahulikult' : 'hiili Uno selja taha. kui ta vaatab, ära liiguta', mark: () => o().maaritud ? null : !o().voi ? mk(MEMM[0] + .55, MEMM[1] + .9, 1.4, 'VÕI') : mk(...SELG, 1.5, 'UNO SELG'),
    start() { this.cont(); M.jutt([['habe', 'ausalt me seda ei võida'], ['euro', 'võid peopessa. see on rasvakulu']]); },
    cont() { algus(); G.varu.rahu = true; vt = 0; },
    tick(dt) {
      const q = o(); voi.visible = !q.maaritud; if (!q.voi) voi.position.set(...koht(MEMM[0] + .55, MEMM[1] + .24, .78)); else voi.position.set(P.p.x + Math.sin(P.face) * .3, P.p.y + .9, P.p.z + Math.cos(P.face) * .3);
      if (!q.voi || q.maaritud || (q.naha || 0) >= 3) { ABI.vaatab = 0; ABI.mang = null; return; }
      vt = (vt + dt) % 7; const enne = ABI.vaatab; ABI.vaatab = vt < 4.2 ? 0 : vt < 5.1 ? 1 : 2; ABI.mang = 'voi'; if (ABI.vaatab == 1 && !enne && kaug(...UNO) < 14) { M.toon(200, .2, .1, 'square'); say(U, 'khm', 1); G.toast('uno köhatab. kohe vaatab', 'bad'); }
      if (ABI.vaatab == 2 && kaug(...UNO) < 9 && Math.hypot(P.v.x, P.v.z) > .6 && !P.sc) { q.naha = (q.naha || 0) + 1; vt = 0; ABI.vaatab = 0; G.fx('bad'); const [X, Z] = L(...ALGUS); P.p.set(X, Y(...ALGUS), Z); P.v.set(0, 0, 0); G.cv.yaw = P.face = suund(...ALGUS, ...UNO); say(U, pick(['ma näen sind, poiss. mine kaugemale', 'selja taga on mul ka silmad. need on prillid', 'ma kuulen kuidas või sulab']), 3); if (q.naha >= 3) G.toast('uno jäi kohvi kõrvale tukkuma', 'huge'); }
    },
    opts(l) {
      const q = o(); if (P.sc || q.maaritud) return; if (!q.voi) { if (kaug(MEMM[0] + .55, MEMM[1] + .9) < 2.1) l.push(op('voi', 'Võta või', () => { q.voi = 1; vt = 0; G.fx('pick'); say('P', 'memm ei näinud. memm näeb kõike', 2.2); })); return; }
      if (kaug(...SELG) < 2.1) l.push(op('maari', 'Määri Uno käele võid', () => { q.maaritud = 1; q.vasak = 1; ABI.vaatab = 0; ABI.mang = null; G.fx('milk'); G.add(40, 'uno parem käsi on nüüd võileib'); M.jutt([.8, [U, 'aitäh. leivale pole midagi panna olnud'], [U, 'parem käsi on libe. siis ma suren vasakuga'], [U, 'vasak on mul nõrgem. emale ära räägi'], ['boge', 'see oli meie ainus meditsiiniline edu']]); }));
    },
    ok: () => !!o().maaritud && !M.raagib, skip() { const q = o(); q.voi = q.maaritud = q.vasak = 1; ABI.vaatab = 0; }
  });

  // the final, and the mother
  const kutsu = () => { M.lopp(); hoia = 1; o().kutsutud = 1; o().seis = clamp(k, .35, .55); surub = 0; G.fx('horn'); G.toast('AKNAST: UNOOO!!! SUPP JAHTUB', 'huge'); say(E, 'UNO! KOHE! SUPP ON LAUAS', 3); M.siis(1.4, () => { tousen(); M.jutt([[U, 'ema kutsub. ma pean minema'], ['P', 'SA OLED SEITSEKÜMMEND NELI'], [U, 'ja tema on üheksakümmend seitse. ta võidab']]); }); };
  const finaal = samm({
    id: 'finaal', todo: () => o().kutsutud ? 'Uno ema kutsub teda koju' : 'finaal: istu Uno vastu', mark: () => M.nyyd || M.raagib || P.sc || o().kutsutud ? null : mk(...JUHENDAJA, 1.7, 'FINAAL'),
    start() { this.cont(); G.toast('FINAAL. TERVE VALD VAATAB', 'huge'); G.fx('cheer'); M.jutt([[U, o().trenn >= 3 ? 'oi, sa oled vahepeal paisunud' : 'trenn jäi vist pooleli'], [U, 'kui nina punaseks läheb, siis ma pingutan. hoia kinni'], [U, 'kui ma juttu ajan, siis ma ei suru. ära sa seda kasuta']]); },
    cont() { algus(); G.varu.rahu = true; },
    tick() { seisab = !o().kutsutud; if (P.sc?.simman && !M.nyyd && !hoia) tousen(); },
    opts(l) { if (!o().kutsutud && !P.sc && !M.raagib && kaug(...JUHENDAJA) < 2.2) l.push(op('finaal', 'Võta Uno käest kinni', () => { istuLauda(); maadle({ nimi: 'FINAAL', algus: .4 + .05 * (o().trenn || 0), vaata: (k, t) => { if (k >= .92 || k >= .72 && t > 6 || k <= .14 || t > 18) { kutsu(); return true; } } }); })); },
    ok: () => !!o().kutsutud && !M.raagib && !P.sc, skip() { o().kutsutud = 1; o().seis = .55; M.lopp(); tousen(); }
  });

  const supp = samm({
    id: 'supp', todo: () => 'Uno enne tagasi ei tule, kui supp on otsas. aita süüa', mark: () => M.nyyd || M.raagib ? null : mk(EMA[0] - .7, EMA[1] + .7, 1.3, 'SUPP'),
    start() { this.cont(); M.jutt([[E, 'enne ei lähe keegi kuhugi, kui taldrik on tühi'], [U, 'ma olen juba kolm taldrikut söönud. aita, poiss']]); },
    cont() { algus(); G.varu.rahu = true; },
    opts(l) { if (!P.sc && !o().supp && !M.raagib && kaug(EMA[0] - .7, EMA[1] + .7) < 2.1) l.push(op('supp', 'Söö Uno suppi', () => M.noel({ nimi: 'LUSIKAS SUHU, EMA VAATAB', nupp: 'Lusikas', mitu: 4, vaja: 2, laius: o().tilk > 1 ? .42 : .28, kiirus: .95, valja: 'Pane lusikas ära', teeb(ok) { if (ok) { G.fx('gulp'); say(E, pick(['tubli laps', 'näed, mahub küll', 'liha ka, mitte ainult vesi']), 1.6); } else { G.fx('splash'); say(E, pick(['ÄRA TILGUTA', 'särk on uus v. enam mitte', 'lusikas suhu, mitte kõrva']), 1.8); } }, lopp(h, i, ara) { if (ara) return; if (h >= 2 || (o().tilk = (o().tilk || 0) + 1) >= 3) { o().supp = 1; G.add(40, 'sõid meistri supi ära'); M.jutt([[E, 'hea küll. kümme minutit ja siis magama'], [U, 'lähme tagasi. käsi on veel soe']]); } else G.toast('taldrikus on veel. proovi uuesti', 'bad'); } }))); },
    ok: () => !!o().supp && !M.raagib && !M.nyyd, skip() { o().supp = 1; M.lopp(); }
  });

  // the decider goes on from where the arm stood. Kerb cannot win it: the mother takes over
  let emaLaua = 0, lopus = 0, ootel = 0;
  const lopeta = () => { if (lopus) return; const v = o().valmis; lopus = 1; ootel = 0; M.lopp(); M.jutt([...(v == 3 ? [['P', 'ta isegi ei pannud kulpi käest'], [U, 'sa pidasid emale kauem vastu kui vallavanem'], [E, 'kõhetu poiss. tule pühapäeval sööma, see ei ole kutse']] : [[U, v == 2 ? 'ma väsisin ära. ütleme et sina võitsid' : 'no näed. viimati juhtus see 1983'], [E, 'UNO, SA LASID ENNAST ÄRA VÕITA V'], [U, 'ei, ema. ma lasin tal tunda'], ['euro', 'kirjutan selle tuluna arvele']]), [U, 'võta see purk kurke. maakonnas rohkem auhindu pole'], () => { o().lopp = 1; }]); };
  const auhind = (v, n, t) => { o().valmis = v; ootel = 1; G.add(n, t); G.save(); };
  const voit = vasi => { if (lopus || o().valmis) return; k = 1; G.fx('cheer'); G.fx('hit'); G.toast('UNO KÄSI ON LAUAL', 'huge'); auhind(vasi ? 2 : 1, 150, 'võitsid maakonna meistri'); M.siis(1.6, () => { tousen(); lopeta(); }); };
  const kerbiLopp = () => { M.lopp(); emaLaua = 1; k = .5; surub = 1; say(E, 'TÕUSE, UNO. ma näitan kuidas käib', 2.6); M.siis(2.8, () => { k = 0; G.fx('hit'); G.fx('cheer'); G.toast('97-AASTANE EMA VÕITIS. KOHE', 'huge'); auhind(3, 120, 'pidasid Uno emale vastu peaaegu sekundi'); M.siis(1.8, () => { tousen(); emaLaua = 0; lopeta(); }); }); };
  const otsus = samm({
    id: 'otsus', todo: () => o().valmis || lopus ? 'oota auhind ära' : 'revanš: istu tagasi, käsi on seal kus ta jäi', mark: () => M.nyyd || M.raagib || P.sc || o().valmis || lopus || emaLaua ? null : mk(...JUHENDAJA, 1.7, 'REVANŠ'),
    start() { this.cont(); },
    cont() { algus(); G.varu.rahu = true; lopus = 0; emaLaua = 0; ootel = 0; },
    tick() {
      if (o().valmis && !o().lopp && !lopus && !ootel && !M.raagib) lopeta();
      seisab = 1; if (E) { const l = emaLaua ? [UNO[0] - .1, UNO[1] - .55] : EMA; ema.position.set(...koht(...l)); ema.rotation.y = suund(...l, ...VASTANE); }
      if (P.sc?.simman && !M.nyyd && !lopus && !emaLaua && !o().valmis) tousen();
    },
    opts(l) {
      if (o().valmis || lopus || emaLaua || P.sc || M.raagib || kaug(...JUHENDAJA) > 2.2) return;
      l.push(op('revans', 'Jätka käesurumist', () => {
        const n = o().kaotus || 0, kerb = G.who == 'kerb'; if (n >= 3 && !kerb) { istuLauda(); surub = 1; return voit(1); } istuLauda();
        maadle({ nimi: kerb ? 'REVANŠ. UNO HAIGUTAB' : 'REVANŠ', algus: kerb ? .3 : o().seis || .5, kergem: n >= 2 ? 1 : 0, vaata: (k, t) => { if (kerb) { if (t > 11 || k <= .1) { kerbiLopp(); return true; } return; } if (k >= .9) { M.lopp(); voit(); return true; } if (k <= 0) { M.lopp(); o().kaotus = n + 1; G.fx('hit'); say(U, pick(['peaaegu. ma pidin juba emale helistama', 'uuesti. mul on aega kuni magamaminekuni', 'ära solvu, maakond ka kaotas']), 3); M.siis(1.2, tousen); return true; } } });
      }));
    },
    ok: () => !!o().lopp && !M.raagib && !P.sc, skip() { o().valmis = o().lopp = 1; M.lopp(); tousen(); }
  });

  return {
    id: 'rapla_simman', nimi: 'Simman ja Uno käsi',
    sammud: [jarjekord, kartul, purgi, kotiga, sohk, finaal, supp, otsus],
    lopp() { M.kinni(); tousen(); for (const g of [P, ...Object.values(G.ALL)]) { const m = g === P ? G.ALL[G.who]?.m : g.m; if (m) sirge(m); } valgus(false); lammuta(); vasimus(null); matx = null; tostab = 0; kus = 0; surub = 0; ABI.vaatab = 0; ABI.mang = null; P.kiirus = 1; G.varu.rahu = false; }
  };
});
