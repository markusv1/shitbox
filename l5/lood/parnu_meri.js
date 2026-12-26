// "Kuni keegi ujuda saab": a stick, a nordic walking pensioner, a metal detector, Latvia, a floating drinks tray, a café of one plastic chair, swimming in ten centimetres, the hole, and the walk back.
// S.lugu.o: { jutt (the talk still to be said), kus, kaugele, kepp, kond, leid, mooda, lati, haare, kandik, jook, tool, voor, vead, ujus, proov, auk, hype, rand, hyy }. The games, the tray and the jump are not saved: their button starts them again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, V, P, W, clamp, pick } = G, H = Math.PI, { sin, cos, min, max, abs, hypot, atan2, sqrt, floor, round } = Math, o = () => (G.S.lugu.o ||= {}), K = () => G.varu.parnu_meri;
  const VIIS = ['habe', 'kerb', 'euro', 'vargas', 'boge'], muud = () => VIIS.filter(q => q != G.who);
  const pt = (u, d) => K().pt(u, d), minu = () => K().ud(P.p.x, P.p.z), kaugel = (u, d) => { const [x, z] = pt(u, d); return hypot(P.p.x - x, P.p.z - z); };
  const mark = (u, d, nimi, y = 1.3) => { const [x, z] = pt(u, d); return [x, d > 20 ? y : (W.on(x, z) ? max(0, W.ground(x, z)) : 0) + y, z, nimi]; };
  const KOHT = { kepp: [12, 7], helju: [14, 62], arvo: [4, 110], lati: [16, 150], tool: [30, 184], rand: [12, 9] };
  const nupp = (l, id, label, fn, x) => l.push({ ...M.op(id, label, fn, P.sc ? 1 : 0), ...x });
  const soida = l => { if (!P.sc && minu()[1] < -500 || !P.sc && kaugel(12, 9) > 600) nupp(l, 'soida', 'Sõida randa', () => { const [x, z] = pt(2, -40); G.kiirsoit(x, z, K().A)?.then(() => { if (P.car) G.autost(); }); }, { lopp: 1 }); };

  G.item.parnu_meri_pits = { n: 'pits viina', joob: 14, make: () => { const g = new T.Group(); G.mesh(new T.CylinderGeometry(.035, .027, .08, 8), G.mat(0xdfeef4), 0, .04, 0, g); return g; } };

  // talk line by line; what is still to be said is saved, so closing the page in the middle loses nothing. Speakers: 'P', a friend's id, or helju, arvo, oie
  const jutt = l => { o().jutt = l; M.jutt(l.flatMap((q, i) => [() => { o().jutt = l.slice(i); }, Array.isArray(q) && rahvas[q[0]] ? [rahvas[q[0]], q[1]] : q]), () => { delete o().jutt; }); };

  // ---------- things that stand in the sea; everything is made when needed and taken away at the end
  const asjad = {};
  const asi = (nimi, teeb) => asjad[nimi] || (asjad[nimi] = (() => { const g = new T.Group(); teeb(g); G.scene.add(g); return g; })());
  const ara = nimi => { asjad[nimi]?.removeFromParent(); delete asjad[nimi]; };
  const paneU = (g, u, d, y = 0, a = 0) => { const [x, z] = pt(u, d); g.position.set(x, y, z); g.rotation.y = K().A + a; return g; };
  const kepp = () => { const g = new T.Group(); G.mesh(new T.CylinderGeometry(.025, .03, 1.7, 6), G.mat(0x9a6a3a), 0, 0, 0, g); for (let i = 0; i < 4; i++) G.mesh(new T.CylinderGeometry(.033, .033, .03, 6), G.mat(0xc8463c), 0, -.6 + i * .4, 0, g); return g; };
  let kaes = null, kaesK = '';
  const katte = k => { const m = G.ALL[G.who]?.m; if (k == kaesK && (!k || kaes?.parent === m?.hand)) return; kaes?.removeFromParent(); kaes = null; kaesK = k; if (!k || !m) return; if (k == 'kepp') { kaes = kepp(); kaes.position.set(0, -.3, .03); } else { kaes = new T.Group(); G.mesh(new T.CylinderGeometry(.018, .018, 1, 6).translate(0, -.5, 0), G.mat(0x33363c), 0, 0, 0, kaes); G.mesh(new T.CylinderGeometry(.17, .17, .045, 12), G.mat(0xe0b02a), 0, -1, .05, kaes); G.mesh(new T.BoxGeometry(.1, .09, .14), G.mat(0x33363c), 0, -.06, .05, kaes); kaes.rotation.x = -.6; } m.hand.add(kaes); };
  const ringid = (u, d, r, c, a, y) => { const m = new T.Mesh(new T.CircleGeometry(r, 36).rotateX(-H / 2), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false })); m.renderOrder = 4; const g = new T.Group(); g.add(m); paneU(g, u, d, y); return g; };
  function meri() {
    K().MADALAD.forEach((q, i) => { if (!asjad['madal' + i]) { asjad['madal' + i] = ringid(q.u, q.d, q.r, 0xd9c48f, .3, .012); G.scene.add(asjad['madal' + i]); } });
    // ripples in the sand: rings around the hole, broken, the nearer the clearer
    asi('lained', g => { const A = K().AUK, N = 520, m = new T.InstancedMesh(new T.BoxGeometry(1, .012, .11), new T.MeshBasicMaterial({ color: 0xf0dda8, transparent: true, opacity: .5, depthWrite: false }), N), D = new T.Object3D(); let n = 0; for (let k = 0; k < 9 && n < N; k++) { const r = A.r + 1.3 + k * 3.3, tk = round(2 * H * r / 1.7); for (let i = 0; i < tk && n < N; i++) { if ((i * 7 + k * 3) % 11 < 4) continue; const a = i / tk * 2 * H, rr = r + sin(a * 9 + k) * .25, [x, z] = pt(A.u + sin(a) * rr, A.d + cos(a) * rr); D.position.set(x, .02, z); D.rotation.y = K().A + a; D.scale.set(1.25, 1, 1); D.updateMatrix(); m.setMatrixAt(n++, D.matrix); } } m.count = n; m.frustumCulled = false; m.renderOrder = 5; g.add(m); });
  }
  const meriAra = () => { for (const k of Object.keys(asjad)) ara(k); katte(''); };

  // ---------- the friends follow in the water, or stand where the story puts them
  const kus = {}, oma = {};
  const sea = (id, u, d, a, pose, y) => { const [x, z] = pt(u, d); kus[id] = { x, z, a: K().A + a, pose, y }; };
  const jargi = () => { for (const id of muud()) delete kus[id]; };
  const KOHAD = [[-1.5, -1.3], [1.5, -1.6], [-.9, -3], [1.1, -3.3], [.1, -4.6]];
  function sobrad() {
    // Greg wades along too when he is with them, else the hole would throw him back to the beach
    [...muud(), ...(G.ALL.geg && G.crew.includes(G.ALL.geg) ? ['geg'] : [])].forEach((id, i) => {
      const g = G.ALL[id], fn = oma[id] ||= Object.assign((dt, t) => {
        const q = kus[id], m = g.m, f = P.face, j = id == 'geg' ? 4 : muud().indexOf(id), [a, b] = KOHAD[j] || KOHAD[0];
        let x = q ? q.x : P.p.x + cos(f) * a + sin(f) * b, z = q ? q.z : P.p.z - sin(f) * a + cos(f) * b, face = q ? q.a : f, sp = 0;
        const dx = x - g.p.x, dz = z - g.p.z, l = hypot(dx, dz);
        if (!q && l < 25) { if (l > .7 && !(P.sc) && g.liigub !== 0) { sp = min(7, l * 1.7); const k = min(1, sp * dt / l); x = g.p.x + dx * k; z = g.p.z + dz * k; face = atan2(dx, dz); } else { x = g.p.x; z = g.p.z; face = g.face + G.wrap(atan2(P.p.x - x, P.p.z - z) - g.face) * min(1, dt * 2); } }
        const y = q?.y ?? max(-1.1, W.support(x, z, max(P.p.y, 0) + 1.2));
        g.f = P.f; g.st = ''; g.p.set(x, y, z); g.face = face; g.v.set(0, 0, 0); m.g.visible = true; if (m.kered && m.keha.geometry !== m.kered[0]) m.keha.geometry = m.kered[0];
        G.pose(m, t + j, sp); m.g.scale.setScalar(1); m.g.position.set(x, y, z); m.g.rotation.set(0, face, 0); q?.pose?.(m, t + j * 1.7, g);
        if (sp > 1.5 && y < 0 && Math.random() < dt * 3) G.puff(V(x, 1.22, z), 2, 0xdceaf0, { sp: .7, up: 1.4, s: .05 });
      }, { lm: 1 });
      if (g.own !== fn) { const [x, z] = [P.p.x + KOHAD[i][0], P.p.z + KOHAD[i][1]]; if (hypot(g.p.x - P.p.x, g.p.z - P.p.z) > 12) g.p.set(x, P.p.y, z); g.own = fn; g.job = null; g.peidus = 0; }
    });
  }

  // ---------- the depth: it stays at the knee. A small card at the side
  let silt = null, siltT = '';
  const sygavus = () => { const g = W.support(P.p.x, P.p.z, P.p.y + .4); return g > -.02 ? 'kuiv' : g > -.2 ? 'pahkluu' : g > -.7 ? 'põlv' : 'ÜLE PEA'; };
  function moot(tekst) {
    if (!silt) { silt = document.createElement('div'); silt.id = 'pmS'; silt.style.cssText = 'position:fixed;left:8px;top:calc(44% + env(safe-area-inset-top,0px));pointer-events:none;background:#17323ecc;color:#fff6df;border-radius:8px;padding:5px 7px;font:700 12px/1.35 "PT Sans",Arial,sans-serif;white-space:pre;z-index:1'; document.body.append(silt); siltT = ''; }
    const off = !document.body.classList.contains('playing') || !!M.nyyd; silt.style.display = off ? 'none' : ''; if (tekst != siltT) silt.textContent = siltT = tekst;
  }
  const HYY = [['P', 'põlv'], ['boge', 'põlv'], ['vargas', 'mobokas, jälle põlv'], ['euro', 'põlv. olen arvele võtnud'], ['kerb', 'PÕLV'], ['habe', 'meri on katki'], ['boge', 'arstina: see on ikka põlv'], ['P', 'põlv põlv põlv']];
  const hyy = () => { const i = floor((minu()[1] - 25) / 27); if (minu()[1] > 266 && !o().kaugele && !M.raagib && !M.nyyd) { o().kaugele = 1; M.say('P', 'see sügav ei loe. see on üldine', 2.6); } if (i >= 0 && i < HYY.length && i >= (o().hyy || 0) && !M.raagib && !M.nyyd) { o().hyy = i + 1; M.say(HYY[i][0], HYY[i][1], 2.2); } };

  // ---------- the people out there
  const rahvas = {};
  const inimene = (k, u, d, a, q) => { if (rahvas[k]) return rahvas[k]; const [x, z] = pt(u, d); return rahvas[k] = M.inimene({ x, z, y: K().PAHK, a: K().A + a, ...q }); };
  function koik() {
    const h = inimene('helju', KOHT.helju[0], KOHT.helju[1], H, { nimi: 'kepikõndija Helju', look: { top: 0xd85a8a, female: 1, age: 72, glasses: 1 } });
    inimene('arvo', KOHT.arvo[0], KOHT.arvo[1], H, { nimi: 'detektorimees Arvo', look: { top: 0x5a6a3a, age: 61 } });
    inimene('oie', KOHT.tool[0] + 2.6, KOHT.tool[1] + 1, -H / 2 - .5, { nimi: 'kohvikupidaja Õie', look: { top: 0x2a7f8a, female: 1, age: 55 } });
    asi('tool', g => { const v = G.mat(0xf2f2ee); G.mesh(new T.BoxGeometry(.5, .06, .48), v, 0, .46, 0, g); G.mesh(new T.BoxGeometry(.5, .5, .05), v, 0, .75, -.23, g); for (const x of [-.22, .22]) for (const z of [-.2, .2]) G.mesh(new T.BoxGeometry(.06, .46, .06), v, x, .23, z, g); });
    paneU(asjad.tool, KOHT.tool[0], KOHT.tool[1], K().PAHK);
    asi('menuu', g => { G.mesh(new T.CylinderGeometry(.035, .035, 1.5, 6), G.mat(0x9a6a3a), 0, .75, 0, g); const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#f4efe2'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#241a12'; q.textAlign = 'center'; q.font = '700 30px Arial'; q.fillText('KOHVIK MADAL', 128, 40); q.font = '700 22px Arial'; q.fillText('1 tool. 0 kohvi', 128, 78); q.fillText('wc: kogu meri', 128, 108); const m = new T.Mesh(new T.PlaneGeometry(1.2, .6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), side: T.DoubleSide })); m.position.y = 1.5; m.rotation.y = H; g.add(m); });
    paneU(asjad.menuu, KOHT.tool[0] - 2.5, KOHT.tool[1] + 2, K().PAHK);
    return h;
  }
  // the stick on the beach
  const rannakepp = on => { if (!on) return ara('kepp'); const g = asi('kepp', g => { const k = kepp(); k.position.y = .7; k.rotation.z = .12; g.add(k); }), [x, z] = pt(...KOHT.kepp); g.position.set(x, W.ground(x, z), z); };

  let mang = null;
  const lahti = () => { M.lopp(); M.lase(); mang = null; };

  // ---------- 2. her sticks, left and right
  const kond = () => { const x = P.p.x, y = P.p.y, z = P.p.z, q = rahvas.helju.p, f = atan2(q.x - x, q.z - z); M.hold({ x, y, z, face: f, out: [x, y, z, f], pose: (m, t) => G.pose(m, t, 1.6), vaade: M.vaade([x - sin(f) * 4.5 + cos(f), 2.4, z - cos(f) * 4.5 - sin(f)], [q.x, .5, q.z]) }); M.vahel({ nimi: 'Helju tempos', nupud: ['Vasak kepp', 'Parem kepp'], mitu: 20, teeb() { G.fx('swing'); if (Math.random() < .3) G.puff(V(P.p.x, 1.22, P.p.z), 6, 0xdceaf0, { sp: 1.2, up: 2, s: .05 }); }, lopp() { lahti(); o().kond = 1; G.add(30, 'kõndisid pensionäriga sammu'); jutt([['helju', 'noh. peaaegu nagu inimene'], ['P', 'kus siin sügav on'], ['helju', 'sügav? ma käin siin 1987. aastast'], ['helju', 'ühe korra oli vöökohani. ma pidasin pidu'], ['helju', 'Arvo teab. tal on masin'], ['boge', 'teil pulss on 40'], ['helju', 'see on hea. surnutel on null']]); } }); mang = 'kond'; };

  // ---------- 3. the metal detector: beeps faster when near, dig when it screams
  const LEIUD = [[-3, 116, 'sent aastast 1993', 'arvo', 'see on mu pension'], [11, 108, 'pudeliavaja. töötab', 'vargas', 'jorr, lõpuks midagi kasulikku'], [2, 103, 'Arvo abielusõrmus', 'arvo', 'ära naisele ütle et leidsime']];
  let piiks = 0;
  const siht = () => LEIUD[o().leid || 0];
  function detektor(dt) {
    const q = siht(); if (!q || !o().det) return; const l = kaugel(q[0], q[1]), k = clamp(1 - l / 14, 0, 1);
    if ((piiks -= dt) <= 0) { piiks = l < 1.8 ? .14 : .2 + (1 - k) * 1.4; M.toon(380 + k * k * 900, .07, .05, 'square'); }
  }
  const kaeva = () => {
    const q = siht(); if (!q) return; const l = kaugel(q[0], q[1]); G.fx('splash'); G.puff(V(P.p.x + sin(P.face) * .6, 1.22, P.p.z + cos(P.face) * .6), 16, 0xc9b48a, { sp: 1.4, up: 2.6, s: .07 });
    if (l < 2) { o().leid = (o().leid || 0) + 1; o().mooda = 0; G.add(15, q[2]); M.say(q[3] == 'arvo' ? rahvas.arvo : q[3], q[4], 2.6); if (o().leid >= 3) { jutt([2.6, ['arvo', 'sügavat auku ma ei ole leidnud. ainult sõrmuseid'], ['arvo', 'mine Läti poole. seal on kohvik'], ['euro', 'mis kohvik'], ['arvo', 'üks tool. väga hea tool']]); } }
    else { o().mooda = (o().mooda || 0) + 1; M.say('P', l < 5 ? pick(['soe. liiv', 'peaaegu. kivi', 'siin kuskil, raisk']) : pick(['liiv', 'veel liiva', 'karp. tühi', 'kellegi plaaster']), 1.8); }
  };

  // ---------- 4. the tray that floats away
  let kandik = null, kt = 0;
  const kandikKoht = () => { const h = o().haare || 0; return [[22, 156], [10, 166], [24, 170]][h % 3]; };
  function kandikTick(dt, t) {
    if (!o().lati || o().kandik) return ara('kandik');
    const g = asi('kandik', g => { G.mesh(new T.BoxGeometry(.85, .05, .55), G.mat(0x9a6a3a), 0, 0, 0, g); for (const x of [-.25, 0]) { G.mesh(new T.CylinderGeometry(.06, .06, .22, 10), G.mat(0xe09a24), x, .14, .08, g); G.mesh(new T.CylinderGeometry(.062, .062, .04, 10), G.mat(0xfdf6e0), x, .27, .08, g); } G.mesh(new T.CylinderGeometry(.04, .03, .09, 8), G.mat(0xdfeef4), .25, .07, -.08, g); });
    if (!kandik) { const [x, z] = pt(...kandikKoht()); kandik = { x, z }; }
    const dx = kandik.x - P.p.x, dz = kandik.z - P.p.z, l = hypot(dx, dz) || 1; kt += dt;
    if (l < 6 && l > 1.4) { const v = .8 - min(.5, (o().haare || 0) * .25); kandik.x += dx / l * v * dt; kandik.z += dz / l * v * dt; }
    const [u, d] = K().ud(kandik.x, kandik.z), u2 = clamp(u, -10, 40), d2 = clamp(d, 135, 200); if (u2 != u || d2 != d) [kandik.x, kandik.z] = pt(u2, d2);
    g.position.set(kandik.x, .06 + sin(t * 2.2) * .03, kandik.z); g.rotation.set(sin(t * 1.7) * .06, t * .2, cos(t * 1.9) * .06);
  }
  const lahiKandik = () => kandik && hypot(P.p.x - kandik.x, P.p.z - kandik.z) < 1.9;
  const haara = () => {
    if (!lahiKandik()) return; o().haare = (o().haare || 0) + 1; G.fx('splash'); G.puff(V(kandik.x, 1.25, kandik.z), 18, 0xdceaf0, { sp: 1.8, up: 2.6, s: .06 });
    if (o().haare < 3) { const [x, z] = pt(...kandikKoht()); kandik.x = x; kandik.z = z; M.say('P', o().haare == 1 ? 'laine viis ära. täiesti meelega' : 'TULE SIIA sa kuradi laud', 2.4); if (o().haare == 1) M.say(pick(muud()), 'kandik ujub paremini kui sina', 2.4); }
    else { o().kandik = 1; kandik = null; ara('kandik'); G.add(30, 'püüdsid kandiku kinni'); jutt([['P', 'KÄES. keegi kaotas ja mina leidsin'], ['boge', 'võõras jook merest. arstina ütlen: jah']]); }
  };
  const joo = () => {
    const torja = G.who == 'habe'; o().jook = 1; G.drink(torja ? 'parnu_meri_pits' : 'beer'); for (const id of muud()) G.cheer(G.ALL[id]);
    jutt([torja ? ['P', 'üks pits terve mere kohta. JAA'] : ['habe', 'kus mu shot on. ahsoo. JAA'], ['vargas', 'saia ei olnud v'], ['euro', 'see oli tasuta. ma ei usalda seda'], ['kerb', 'mul läks juba põhja alla. põhja ei ole']]);
  };

  let suur = null;
  const seis = on => { if (!on) { suur?.remove(); suur = null; return; } if (!suur) { suur = document.createElement('div'); suur.id = 'pmSeis'; suur.textContent = 'SEIS!'; suur.style.cssText = 'position:fixed;left:50%;top:27%;transform:translate(-50%,-50%) rotate(-3deg);pointer-events:none;background:#c2413a;color:#fff6df;border-radius:12px;padding:4px 22px;font:400 clamp(40px,11vmin,84px)/1.2 "Lilita One","Arial Black",sans-serif;box-shadow:0 4px 18px #000a;z-index:3'; document.body.append(suur); } };

  // ---------- 5. one chair, five people: walk round while the tune plays, sit when it stops
  let tool = null;
  const toolid = () => {
    const [cx, cz] = pt(...KOHT.tool), y = K().PAHK; let a = 0, t = 0, stopp = 2.5 + Math.random() * 3, noot = 0, ni = 0, tulem = 0;
    const paik = (i, x) => [cx + sin(a + i * 2 * H / 5 * x) * 1.6, cz + cos(a + i * 2 * H / 5 * x) * 1.6];
    const sc = M.hold({ x: cx, y, z: cz + 1.6, face: 0, out: [...((q) => [q[0], y, q[1]])(pt(KOHT.tool[0], KOHT.tool[1] - 2.4)), K().A], eye: 1.3, pose: (m, tt) => { if (tulem > 0) G.sit(m, tt, 0); else if (tulem < 0) { m.body.rotation.x = -H / 2; m.body.position.set(0, .15, .8); } else G.pose(m, tt, t < stopp ? 2.2 : 0); }, vaade: M.vaade([cx + 1.2, 6.4, cz - 3.4], [cx, 0, cz], [70, 56]) });
    const uus = () => { t = 0; stopp = 2 + Math.random() * 3; tulem = 0; };
    const aken = () => (o().vead || 0) >= 3 ? 9 : 1.3;
    const kaib = () => {
      M.alusta(tool = { nimi: 'tool', joon: 0, get seis() { return tulem ? 0 : t >= stopp ? 2 : 1; }, tick(dt) {
        const all = t >= stopp; seis(all && !tulem); if (!tulem) t += dt; if (!all && !tulem) { a += dt * 1.25; if ((noot -= dt) <= 0) { noot = .24; M.toon(M.noot([72, 76, 79, 76, 74, 77, 81, 77][ni++ % 8]), .18, .07); } }
        if (!tulem && t >= stopp + aken()) kaotus(pick(['liiga aeglane. istus tuul', 'toolil istub juba õhk']));
        if (tulem > 0) { sc.x = cx; sc.z = cz + .02; sc.face = K().A; } else { const [x, z] = paik(0, 1); sc.x = x; sc.z = z; sc.face = tulem < 0 ? sc.face : a + H / 2; }
        muud().forEach((id, i) => { const [x, z] = paik(i + 1, 1), q = kus[id] ||= {}; q.x = x; q.z = z; q.a = a + (i + 1) * 2 * H / 5 + (all ? H : H / 2); q.y = y; q.pose = all || tulem ? null : (m, tt) => G.pose(m, tt, 2.2); });
      }, nupud: () => [['ISTU', () => vajuta()], ['Jäta toolid', () => { seis(false); lahti(); tool = null; jargi(); }]] }); mang = 'tool';
    };
    const uuesti = () => G.hiljem(1.5, () => { if (mang == 'tool' && tool && M.nyyd === tool) uus(); });
    const kaotus = txt => { tulem = -1; seis(false); o().vead = (o().vead || 0) + 1; G.fx('splash'); G.puff(V(sc.x, 1.25, sc.z), 24, 0xdceaf0, { sp: 2, up: 3, s: .07 }); M.say('P', txt, 2); if (o().vead == 3) M.say(rahvas.oie, 'ma panen aeglasema muusika. haledusest', 2.6); uuesti(); };
    const vajuta = () => {
      if (tulem) return; if (t < stopp) return kaotus(pick(['istusid merre', 'muusika alles käis, geenius', 'see ei olnud tool']));
      tulem = 1; seis(false); o().voor = (o().voor || 0) + 1; G.fx('hit'); G.add(10, 'tool on sinu');
      if (o().voor >= 3) { o().tool = 1; M.say('P', 'KOLM KORDA. ma olen selle tooli kuningas', 2.6); G.hiljem(2, () => { if (!tool) return; seis(false); lahti(); tool = null; jargi(); jutt([['oie', 'võitja saab istuda. kaotajad ka, aga vette'], ['P', 'kus siin ujuda saab'], ['oie', 'kaugemal on auk. liivalained lähevad selle ümber ringi'], ['oie', 'aga enne proovite siin. ma tahan naerda']]); }); }
      else { M.say(pick(muud()), pick(['SOHK', 'see oli minu pool tooli', 'ta istus enne muusikat', 'ma nõuan kordust']), 2); uuesti(); }
    };
    kaib();
  };

  // ---------- 6. swimming in ten centimetres
  const kõhuli = (kate, ujub) => (m, t) => { m.body.rotation.x = H / 2; m.body.position.set(0, ujub ? .2 + sin(t * 1.3) * .025 : .17, -.85); const k = kate ? sin(t * 8) : 0; m.armL.rotation.set(-2.6 + k * .5, 0, .35); m.armR.rotation.set(-2.6 - k * .5, 0, -.35); m.legL.rotation.set(k * .25, 0, 0); m.legR.rotation.set(-k * .25, 0, 0); m.head.rotation.x = -1; };
  const UJU = [[24, 180], [27, 176], [34, 179], [35, 188]];
  const ujuma = () => {
    const kerb = G.who == 'kerb', [x, z] = pt(30, 178), y = K().PAHK; let n = 0, lops = 0;
    const sc = M.hold({ x, y, z, face: K().A, out: [x, y, z, K().A], eye: .5, pose: (m, t) => kõhuli(lops < 1, kerb && lops > 0)(m, t), vaade: M.vaade(((q) => [q[0], 2.2, q[1]])(pt(35, 174.5)), ((q) => [q[0], 0, q[1]])(pt(29, 181)), [72, 52]) });
    muud().forEach((id, i) => sea(id, UJU[i][0], UJU[i][1], [.4, -.3, -.8, -1.6][i], kõhuli(true, false), y));
    M.vahel({ nimi: 'ujumine 10 cm vees', nupud: ['Vasak käsi', 'Parem käsi'], mitu: 16, teeb(k) { const [a, b] = pt(30, 178 + k * 3); sc.x = a; sc.z = b; G.puff(V(a, 1.22, b), 5, 0xdceaf0, { sp: 1.2, up: 1.8, s: .05 }); M.toon(90 + Math.random() * 40, .12, .09, 'sawtooth'); if (++n % 5 == 0) M.say(kerb ? pick(muud()) : 'P', kerb ? pick(['KRRR mu naba', 'miks TEMA liigub', 'põhi on liivapaber']) : pick(['KRRRR', 'AI mu kõht', 'ma künnan põldu', 'nibu jäi maha']), 1.6); },
      lopp() {
        lops = 1; o().ujus = 1; mang = 'ujus'; const [a, b] = pt(30, 181); sc.x = a; sc.z = b;
        muud().forEach((id, i) => sea(id, UJU[i][0], UJU[i][1], [.4, -.3, -.8, -1.6][i], kõhuli(false, id == 'kerb'), y));
        G.add(40, kerb ? 'ujusid kümnes sentimeetris' : 'kõht on nüüd riiv');
        jutt(kerb ? [['P', 'ma HÕLJUN. poisid, ma ujun'], ['habe', 'see pole ujumine, see on kondid'], ['vargas', 'jorr, ta on nagu vahvel vee peal'], ['boge', 'arstina: söö midagi'], ['P', 'kadedad paksud kalad']] : [['P', 'kõht on kriimuline nagu vana pann'], ['kerb', 'ma HÕLJUN. vaadake, ma ujun'], ['vargas', 'jorr, ta on nagu vahvel vee peal'], ['euro', 'ta ei kaalu midagi. see on pettus'], ['boge', 'üks ujub. neli vajab plaastrit']]);
      } }); mang = 'uju';
  };
  const pysti2 = () => { lahti(); jargi(); };

  // ---------- 7. the hole: the stick says how near, the ripples go around it
  let torge = 9, viimane = '';
  const augus = () => { const A = K().AUK; return kaugel(A.u, A.d); }, sees = () => augus() < K().AUK.r + 1;
  const torka = () => {
    const l = augus(), n = o().proov = (o().proov || 0) + 1; torge = 0; G.fx('splash'); G.puff(V(P.p.x + sin(P.face) * .9, 1.22, P.p.z + cos(P.face) * .9), 10, 0xdceaf0, { sp: 1, up: 2, s: .05 });
    const [s, t] = l < 7.5 ? ['KEPP EI LEIA PÕHJA', 'SIIN. SIIN ON MÄRG ILMARUUM'] : l < 13 ? ['reis', 'REIS. ajalooline hetk'] : l < 21 ? ['põlv ja natuke', 'natuke märjem põlv'] : l < 32 ? ['põlv', 'põlv. aga lained lähevad kaarde'] : ['põlv', 'põlv. täielik põlv'];
    viimane = s; M.say('P', t, 2.4); G.toast(`kepp: ${s}`);
    if (l < 7.5) { o().auk = 1; G.add(50, 'leidsid sügava koha'); jutt([2.4, ['euro', 'ma ei suuda. sügavus'], ['habe', 'kes leidis, see hüppab. reegel'], ['boge', 'mis reegel'], ['habe', 'mu reegel. nüüd']]); }
    else if (n == 4) { G.toast(G.who == 'kerb' ? 'liivalained on ringis. keskel on auk' : 'Kerb: liivalained on ringis. keskel on auk'); M.say('kerb', 'arhitektina: keskel on auk', 3.4); }
  };

  // ---------- 8. the dive
  let hype = null;
  const AUGUS = [[-2.4, 0], [2.4, .6], [-.8, 2.4], [1, -2.4]];
  const augupidu = () => { const A = K().AUK; muud().forEach((id, i) => sea(id, A.u + AUGUS[i][0], A.d + AUGUS[i][1], i * 1.7, (m, t) => { for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) a.rotation.set(-2.7, 0, s * (.3 + sin(t * 4) * .25)); m.g.position.y += sin(t * 2.4) * .1; }, -1.05)); };
  const hyppa = () => {
    const A = K().AUK, [x, z] = pt(A.u, A.d), a = [P.p.x, P.p.y, P.p.z], f = atan2(x - a[0], z - a[2]);
    hype = { t: 0, a, x, z, sc: M.hold({ x: a[0], y: a[1], z: a[2], face: f, out: [x, -1.2, z, f], eye: 1.2, pose: (m, tt) => { const k = clamp((hype?.t - .7) / 1.1, 0, 1); G.pose(m, tt, 0); for (const q of [m.armL, m.armR]) q.rotation.set(-2.9, 0, 0); m.body.rotation.x = k * 2.5; m.legL.rotation.x = m.legR.rotation.x = -k * .5; }, vaade: M.vaade([(a[0] + x) / 2 + cos(f) * 7, 2.6, (a[2] + z) / 2 - sin(f) * 7], [(a[0] + x) / 2, .6, (a[2] + z) / 2], [70, 52]) }) };
    M.say('P', 'KOHVER MERRE', 1.6);
  };
  function hypeTick(dt) {
    if (!hype) return; if (P.sc !== hype.sc) { hype = null; return; } const q = hype; q.t += dt; const k = clamp((q.t - .7) / 1.1, 0, 1), s = q.sc;
    s.x = q.a[0] + (q.x - q.a[0]) * k; s.z = q.a[2] + (q.z - q.a[2]) * k; s.y = q.a[1] + sin(k * H) * 2.6 - 1.4 * k * k;
    if (q.t >= 1.8) {
      hype = null; o().hype = 1; G.fx('splash'); G.puff(V(q.x, 1.3, q.z), 60, 0xe8f8ff, { sp: 4, up: 7, s: .14 }); lahti(); P.p.set(q.x, -1.2, q.z); P.v.set(0, 0, 0); augupidu(); G.add(120, 'UJUSID PÄRNUS');
      jutt([1.5, ['P', 'MA UJUN. PÄRIS. PÕHJA POLE'], ['habe', 'JAAAA'], ['vargas', 'MOBOKAS ta ujub'], ['euro', 'ma nutan. see on merevesi'], ['boge', 'arstina keelan välja tulla'], ['kerb', 'ajalooline auk. ma joonistan selle üles'], ['P', 'jalg puudutas midagi. see liigutas'], ['habe', 'see olin mina'], ['habe', 'ei olnud']]);
    }
  }
  const valja = () => { const A = K().AUK, [x, z] = pt(A.u, A.d - A.r - 3); P.p.set(x, K().POLV, z); P.v.set(0, 0, 0); o().hype = 2; jargi(); jutt([['P', 'nii. kodu poole'], ['euro', 'kui kaugel kodu on'], ['boge', 'ära küsi']]); };

  // ---------- 9. the way back is as long as the way out, and then some
  const TAGASI = [[200, 'boge', 'kas me tulime tõesti nii kaugele'], [170, 'vargas', 'jorr, rand läheb eest ära'], [140, 'euro', 'mõõn. rand on nüüd Rootsis'], [105, 'kerb', 'mul on uued lestad. need on mu jalad'], [70, 'habe', 'kandke mind'], [40, 'P', 'ma näen liiva. või on see vale']];
  const kodu = () => { M.pime(1, 'kolm tundi hiljem. ikka põlvini'); const must = document.getElementById('lmM'); must.style.zIndex = 6; G.hiljem(1.2, () => { G.kell += 3; const [x, z] = pt(...KOHT.rand); delete o().kus; P.p.set(x, W.support(x, z, W.ground(x, z) + 1.5), z); P.v.set(0, 0, 0); for (const id of muud()) G.ALL[id].p.set(x + Math.random() * 2 - 1, P.p.y, z - 1); G.hiljem(1, () => M.pime(0)); G.hiljem(2.5, () => { must.style.zIndex = ''; }); }); };

  const talu = {
    kinni() { const must = document.getElementById('lmM'); if (must) must.style.zIndex = ''; seis(false); hype = null; tool = null; mang = null; kandik = null; kt = 0; for (const k of Object.keys(rahvas)) delete rahvas[k]; jargi(); M.kinni(); meriAra(); silt?.remove(); silt = null; }
  };

  // the clock stands still for the mission (a minute a second would make it night by the café); only the way back takes its three hours
  const paevaks = () => { G.varu.kellSeis = true; const h = G.kell; if (!o().kell) { o().kell = 1; if (h < 8.5 || h > 15.5) G.kell = 14; } };

  // while somebody talks the arrow shows who
  const kuulab = id => { const q = rahvas[{ minek: 'helju', detektor: 'arvo', kohvik: 'oie' }[id]], p = q?.p || G.ALL[muud()[0]].p; return [p.x, p.y + 2, p.z, q ? q.nimi.split(' ')[1] : 'kamp']; };
  const samm = (id, q) => ({
    id, todo: q.todo, mark: () => mang || hype ? null : q.mark?.() || (M.raagib && !P.sc ? kuulab(id) : null),
    start() { G.varu.parnu_meri_siin = 1; talu.kinni(); paevaks(); q.start?.(); }, cont() { talu.kinni(); paevaks(); const k = !G.varu.parnu_meri_siin && o().kus; G.varu.parnu_meri_siin = 1; if (k && !P.car && !P.sc && hypot(P.p.x - k[0], P.p.z - k[2]) < 90) { P.p.set(...k); P.v.set(0, 0, 0); } q.cont?.(); },
    tick(dt, t) {
      G.varu.rahu = true; if (!G.varu.kellSeis) paevaks(); if (!P.sc && !P.car && !mang && !hype && minu()[1] > 15) o().kus = [round(P.p.x * 10) / 10, round(P.p.y * 100) / 100, round(P.p.z * 10) / 10]; M.tick(dt, t); if (mang && !P.sc && !M.nyyd) mang = null; if ((mang == 'ujus') && !M.hoiab) mang = null;
      meri(); koik(); sobrad(); torge += dt; if (o().jutt && !M.raagib && !M.nyyd && !hype) jutt(o().jutt);
      const [, d] = minu(); if (!['tagasi'].includes(id)) { moot(`sügav: ${sygavus()}\nrannast: ${max(0, round(d - 20))} m${viimane && id == 'auk' ? `\nkepp: ${viimane}` : ''}${id == 'auk' && o().proov >= 4 && !o().auk ? `\n${G.who == 'kerb' ? 'ringide' : 'Kerb: ringide'}\nkeskel on auk` : ''}`); if (id != 'hype') hyy(); }
      if (P.sc == null && P.p.y < -.02 && hypot(P.v.x, P.v.z) > 1.5 && Math.random() < dt * 4) G.puff(V(P.p.x, 1.22, P.p.z), 2, 0xdceaf0, { sp: .8, up: 1.5, s: .05 });
      const k = id == 'detektor' && o().det ? 'detektor' : (o().kepp && ['minek', 'auk', 'ujumine'].includes(id) && !mang && !P.sc && !hype) ? 'kepp' : ''; katte(k);
      if (k == 'kepp' && torge < .7) { const m = G.ALL[G.who].m; m.armR.rotation.x = -1.3 + torge * 1.3; }
      q.tick?.(dt, t);
    },
    opts(l) { if (M.opts(l) || hype) return; q.opts?.(l); soida(l); },
    ok: () => !M.raagib && !o().jutt && !mang && !hype && !!q.ok()
  });
  const lahel = (k, r = 4) => kaugel(...KOHT[k]) < r;

  return {
    id: 'parnu_meri', nimi: 'Kuni keegi ujuda saab',
    lopp() { talu.kinni(); siltT = ''; G.varu.kellSeis = false; },
    sammud: [
      samm('minek', {
        todo: () => !o().kepp ? 'võta rannast sügavuskepp' : !o().kond ? 'kahla merre, kuni on sügav. seal kepib keegi' : 'kuula Helju ära',
        mark: () => !o().kepp ? mark(...KOHT.kepp, 'kepp') : !o().kond ? mark(...KOHT.helju, 'Helju') : null,
        start() { jutt([['habe', 'täna keegi ujub. ma keelan koju minna enne'], ['boge', 'vesi on siin põlvini kuni Gotlandini'], ['euro', 'võtame kepi. mõõdame'], ['kerb', 'ma ei tea kas ma tahan ujuda'], ['habe', 'sa tahad']]); },
        tick() { rannakepp(!o().kepp); },
        opts(l) { if (!o().kepp) { if (lahel('kepp', 2.5)) nupp(l, 'kepp', 'Võta kepp', () => { o().kepp = 1; rannakepp(0); G.fx('pick'); jutt([['P', 'ametlik kepp. ma olen nüüd kapten'], ['vargas', 'see on oks'], ['P', 'kapteni oks']]); }); } else if (!o().kond && lahel('helju', 4)) nupp(l, 'kond', 'Kõnni temaga', kond); },
        ok: () => o().kond
      }),
      samm('detektor', {
        todo: () => !o().det ? 'detektorimees Arvo teab midagi. leia ta' : (o().leid || 0) < 3 ? `otsi detektoriga, kaeva kui kriiskab. ${o().leid || 0}/3` : 'kuula Arvo ära',
        mark: () => { if (!o().det) return mark(...KOHT.arvo, 'Arvo'); const q = siht(); return q && (o().mooda >= 3 || kaugel(q[0], q[1]) > 18) ? mark(q[0], q[1], 'piiks', .8) : null; },
        tick(dt) { if (o().det && !M.raagib) detektor(dt); if (o().det && siht()) { const l = kaugel(siht()[0], siht()[1]), n = clamp(round(6 - l / 2.2), 0, 6); moot(`piiks ${'▮'.repeat(n)}${'▯'.repeat(6 - n)}\nleitud ${o().leid || 0}/3`); } },
        opts(l) { if (!o().det) { if (lahel('arvo', 4)) nupp(l, 'det', 'Võta detektor', () => { o().det = 1; G.fx('pick'); jutt([['arvo', 'ettevaatlikult. see on kallim kui mu auto'], ['arvo', 'piiksub tihedalt, kaeva'], ['P', 'ma olen nüüd teadlane']]); }); } else if ((o().leid || 0) < 3) nupp(l, 'kaeva', 'Kaeva', kaeva); },
        ok: () => (o().leid || 0) >= 3
      }),
      samm('lati', {
        todo: () => !o().lati ? 'kahla edasi. kuskil peab sügav olema' : !o().kandik ? 'merel hõljub kandik. haara see' : !o().jook ? 'joo kandik tühjaks' : 'neelake alla',
        mark: () => !o().lati ? mark(...KOHT.lati, 'sügavam v') : !o().kandik && kandik ? [kandik.x, .9, kandik.z, 'kandik'] : null,
        tick(dt, t) {
          if (!o().lati && minu()[1] > 140 && !M.nyyd && !P.sc) { M.telefon([{ t: 'tere tulemast Lätti! andmeside 7 € megabait', kell: '14:02', joon: (g, w, h) => { g.fillStyle = '#7a2a34'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4efe2'; g.fillRect(0, h * .4, w, h * .2); } }, { t: 'ema: kus te olete. Läti helistas', kell: '14:03', joon: (g, w, h) => { g.fillStyle = '#22303c'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0a98a'; g.beginPath(); g.arc(w / 2, h * .38, h * .2, 0, 7); g.fill(); g.strokeStyle = '#9a9a9a'; g.lineWidth = h * .09; g.beginPath(); g.arc(w / 2, h * .36, h * .21, Math.PI * .95, Math.PI * 2.05); g.stroke(); g.fillStyle = '#241a12'; for (const x of [-1, 1]) g.fillRect(w / 2 + x * h * .08 - 3, h * .35, 7, 5); g.fillRect(w / 2 - h * .07, h * .48, h * .14, 4); g.textAlign = 'center'; g.fillStyle = '#fff6df'; g.font = `700 ${h * .14}px Arial`; g.fillText('EMA', w / 2, h * .76); g.fillStyle = '#ff9a8a'; g.font = `700 ${h * .09}px Arial`; g.fillText('17 vastamata kõnet', w / 2, h * .9); } }], () => { o().lati = 1; jutt([['euro', 'LÄTI. ja ikka põlvini'], ['habe', 'see on Läti põlv. teine asi'], ['boge', 'vaata, kandik ujub']]); }, 'Loe edasi'); mang = 'telefon'; }
          if (mang == 'telefon' && o().lati) mang = null; kandikTick(dt, t);
        },
        opts(l) { if (o().lati && !o().kandik && lahiKandik()) nupp(l, 'haara', 'Haara kandik', haara); else if (o().kandik && !o().jook) nupp(l, 'joo', 'Joo kandik tühjaks', joo); },
        ok: () => o().jook && !P.drink
      }),
      samm('kohvik', {
        todo: () => !o().tool ? `ühe tooliga kohvik. istu toolile, kui muusika jääb seisma. ${o().voor || 0}/3` : 'kuula kohvikupidaja ära',
        mark: () => !o().tool ? mark(...KOHT.tool, 'kohvik') : null,
        opts(l) { if (!o().tool && lahel('tool', 6)) nupp(l, 'tool', 'Mängige tooli peale', () => { if (!o().voor) { M.say(rahvas.oie, 'tool on üks. teid on viis. matemaatika', 2.8); } toolid(); }); },
        ok: () => o().tool
      }),
      samm('ujumine', {
        todo: () => !o().ujus ? 'proovi ujuda. siin on kümme senti vett' : 'tõuse püsti, kui kõht lubab',
        mark: () => !o().ujus && !lahel('tool', 8) ? mark(...KOHT.tool, 'madal') : null,
        cont() { viimane = ''; },
        opts(l) { if (mang == 'ujus') { if (!M.raagib) nupp(l, 'pysti', 'Tõuse püsti', pysti2, { lopp: 1 }); else nupp(l, 'kiiresti', 'Aitab hõljumisest', () => { M.jutt([]); delete o().jutt; pysti2(); }, { lopp: 1 }); } else if (!o().ujus && lahel('tool', 10)) nupp(l, 'kohuli', 'Heida kõhuli', ujuma); },
        ok: () => o().ujus
      }),
      samm('auk', {
        todo: () => !o().auk ? o().proov >= 4 ? 'auk on liivaringide keskel. mine noole järgi' : 'leia auk: torka kepiga. liivalained käivad selle ümber ringis' : 'kuula sõbrad ära',
        mark: () => !o().auk && (o().proov || 0) >= 4 ? mark(K().AUK.u, K().AUK.d - 5.5, 'vist auk', .9) : null,
        start() { viimane = ''; jutt([['habe', 'nüüd teaduslikult. kepp ette'], ['kerb', 'vaadake liiva. lained käivad ringis']]); },
        tick() { if (!o().auk && augus() < K().AUK.r && !M.raagib) torka(); },
        opts(l) { if (!o().auk) nupp(l, 'torka', 'Torka kepiga', torka); },
        ok: () => o().auk
      }),
      samm('hype', {
        todo: () => !o().hype ? 'hüppa auku. sina leidsid' : o().hype == 1 ? sees() ? 'uju ja juubelda. siis roni välja' : 'auk jäi maha. mine tagasi ujuma' : 'kuula ära',
        mark: () => !o().hype && augus() > 9 ? mark(K().AUK.u, K().AUK.d - 6, 'auk', .9) : o().hype == 1 && !sees() ? mark(K().AUK.u, K().AUK.d, 'auk', .9) : null,
        cont() { if (o().hype == 1) augupidu(); },
        tick(dt) { hypeTick(dt); const A = K().AUK; if (!o().hype) asi('auk', g => { g.add(ringid(A.u, A.d, A.r, 0x0b2330, .55, .025)); }); else { asi('auk', g => { g.add(ringid(A.u, A.d, A.r, 0x0b2330, .55, .025)); }); if (o().hype == 1 && !kus[muud()[0]]) augupidu(); } },
        opts(l) { if (!o().hype && !hype) { if (augus() < 10) nupp(l, 'hyppa', 'Hüppa auku', hyppa); } else if (o().hype == 1 && sees()) { nupp(l, 'karju', 'Karju rõõmust', () => { M.say('P', pick(['MA OLEN KALA', 'ÜLE PEA VESI', 'ema vaata']), 2); G.cheer(P); G.fx('splash'); G.puff(V(P.p.x, 1.3, P.p.z), 30, 0xe8f8ff, { sp: 3, up: 4, s: .09 }); }); nupp(l, 'valja', 'Roni välja', valja, { lopp: 1 }); } },
        ok: () => o().hype == 2
      }),
      samm('tagasi', {
        todo: () => !o().rand ? 'kõnni randa tagasi. jah, terve tee' : 'viimased sõnad',
        mark: () => !o().rand ? mark(...KOHT.rand, 'rand') : null,
        tick() {
          const [, d] = minu(), m = max(0, round(d - 20)); moot(`randa: ${m} m\nsügav: ${sygavus()}${d > 90 && d < 170 ? '\nrand taganeb' : ''}`);
          const q = TAGASI[o().tg || 0]; if (q && d < q[0] + 20 && !M.raagib && !o().rand) { o().tg = (o().tg || 0) + 1; M.say(q[1], q[2], 2.6); }
          if (!o().rand && d < 18) { o().rand = 1; G.add(40, 'jõudsid randa tagasi'); jutt([['P', 'MAA. ma suudleks seda, aga koer on siin käinud'], ['habe', 'homme uuesti'], ['boge', 'ei'], ['vargas', 'jorr, lähme saia ostma'], ['euro', 'mul on Läti roaming kakssada eurot. rip']]); }
        },
        opts(l) { if (!o().rand && minu()[1] > 30) nupp(l, 'vahele', 'Jäta kõndimine vahele', kodu, { lopp: 1 }); },
        ok: () => o().rand
      })
    ]
  };
});
