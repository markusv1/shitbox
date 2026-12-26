// "Alx ja lehm": herd the cow off the road (she goes where nobody wants; friends stand as a fence), start Jalmar's tractor with everybody at once, lead her home with saia, get out of the wedding.
// State: S.lugu.o = { l: [x, z, face] the cow, aed: [[id, x, z]] friends as fence, aeg, aias, tr: tractor runs, sai, sodud, h: halt 0..3, pulm 0..2, vead }. Props, timers and the game are made again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {});
  const op = (id, l, fn) => G.op('leh:' + id, l, fn);
  const TEE = [2200, 44487], VARAV = [2204, 44466], TRAKTOR = [2215, 44460], AED = [2229, 44433], ALTAR = [2235, 44437], MAJA = [2243, 44421], JALMAR = [2219, 44464], PIDU = [2237.4, 44435.2], AUTO = [2184, 44490.5];
  const OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb', geg: 'Greg' };
  const muu = (k, t, t2) => k != G.who ? [k, t] : t2 === 0 ? null : [['habe', 'vargas', 'kerb'].find(q => q != G.who), t2 || t];
  const maa = (x, z) => W.on(x, z) ? W.ground(x, z) : P.p.y, vahe = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), kaug = p => Math.hypot(P.p.x - p[0], P.p.z - p[1]);
  const mk = (p, h, t) => [p[0], maa(...p) + h, p[1], t];
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const sobrad = () => Object.keys(NIMI).filter(k => k != 'geg' && k != G.who);
  const ID = g => Object.keys(NIMI).find(k => G.ALL[k] === g), kaaslane = () => pick(sobrad());

  // ---------- own things: the cow, the tractor, the pen, the house, the arch, Jalmar
  let mm = null, jalmar = null, lk = null, seinad = [], hele = null, ph = 0, T1 = 0, soidab = 0, tossT = 0;
  const B = (g, c, w, h, d, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c), x, y, z, g);
  const grupp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  function lehmKuju() {
    const g = new T.Group(), k = grupp(g), VA = 0xeeeae0, MU = 0x1b1b1d, RO = 0xe0a0a0;
    B(k, VA, .8, .8, 1.7, 0, 1.08, 0); B(k, MU, .83, .5, .52, .02, 1.18, .28); B(k, MU, .83, .56, .44, -.05, 1.04, -.5); B(k, MU, .42, .03, .46, .12, 1.49, -.15); B(k, RO, .4, .2, .44, 0, .62, -.42); W.sulata(k);
    const pea = grupp(g, 0, 1.3, .82), a = grupp(pea); B(a, MU, .44, .46, .48, 0, .08, .2); B(a, RO, .36, .27, .22, 0, -.03, .52); B(a, VA, .12, .24, .13, 0, .2, .4); for (const s of [-1, 1]) { B(a, MU, .22, .1, .08, s * .31, .22, .12); B(a, 0xd8cca8, .06, .22, .06, s * .15, .4, .14); B(a, 0x301c10, .06, .06, .02, s * .13, .16, .45); } B(a, 0xe0b02a, .18, .2, .16, 0, -.28, .12); B(a, 0x7a3a2a, .46, .07, .1, 0, -.16, .08); W.sulata(a);
    const jalad = [[.27, .68], [-.27, .68], [.27, -.68], [-.27, -.68]].map(([x, z]) => { const j = grupp(g, x, .72, z), q = grupp(j); B(q, VA, .18, .64, .18, 0, -.32, 0); B(q, 0x2a2420, .2, .1, .21, 0, -.67, 0); W.sulata(q); return j; });
    const saba = grupp(g, 0, 1.4, -.88), s = grupp(saba); B(s, VA, .07, .82, .07, 0, -.4, 0); B(s, MU, .13, .22, .11, 0, -.88, 0); W.sulata(s);
    const loor = grupp(a); B(loor, 0xfaf8f2, .56, .04, .42, 0, .36, .04); B(loor, 0xfaf8f2, .5, .6, .03, 0, .08, -.2); for (let i = -2; i <= 2; i++) B(loor, i % 2 ? 0xe8c030 : 0xd85a8a, .09, .09, .09, i * .11, .4, .24); W.sulata(loor); loor.visible = false;
    G.scene.add(g); return { g, pea, jalad, saba, loor };
  }
  function traktor() {
    const g = new T.Group(), k = grupp(g), PU = 0xb8442a, MU = 0x17181a, HA = 0x6a6c70;
    B(k, PU, .66, .55, 1.3, 0, 1.02, .5); B(k, HA, .7, .5, .08, 0, 1.02, 1.18); B(k, MU, .5, .3, 1.7, 0, .65, .2); B(k, PU, .9, .12, .8, 0, .98, -.55); B(k, MU, .42, .5, .1, 0, 1.5, -.8); B(k, MU, .42, .1, .34, 0, 1.24, -.62); B(k, HA, .09, .75, .09, .2, 1.65, .8); B(k, MU, .06, .5, .06, 0, 1.4, -.15); B(k, MU, .36, .05, .06, 0, 1.66, -.15);
    for (const s of [-1, 1]) B(k, PU, .42, .1, .95, s * .68, 1.52, -.55);
    for (const [s, r, w, z] of [[-1, .72, .34, -.55], [1, .72, .34, -.55], [-1, .38, .2, .85], [1, .38, .2, .85]]) { const x = s * (w > .3 ? .68 : .52), q = G.mesh(new T.CylinderGeometry(r, r, w, 14), G.mat(MU), x, r, z, k); q.rotation.z = PI / 2; const n = G.mesh(new T.CylinderGeometry(r * .45, r * .45, w + .03, 10), G.mat(0xd8c43a), x, r, z, k); n.rotation.z = PI / 2; }
    W.sulata(k); G.scene.add(g); return { g, k };
  }
  function talu() {
    const g = new T.Group(), y0 = maa(...AED), PUU = 0x8a6a44, kohta = (p, a = 0) => { const q = grupp(g, p[0] - AED[0], maa(...p) - y0, p[1] - AED[1]); q.rotation.y = a; return q; };
    g.position.set(AED[0], y0, AED[1]);
    // the pen: open towards the road
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, x = AED[0] + Math.sin(a) * 4.2, z = AED[1] + Math.cos(a) * 4.2; if (Math.abs(wrap(a - Math.atan2(TEE[0] - AED[0], TEE[1] - AED[1]))) < .75) continue; const q = kohta([x, z], a); B(q, PUU, .14, 1.1, .14, 0, .55, 0); B(q, PUU, 1.6, .1, .06, 0, .9, 0); B(q, PUU, 1.6, .1, .06, 0, .5, 0); }
    const h = kohta(MAJA, -.5); B(h, 0x9a4a32, 6, 2.6, 4.4, 0, 1.3, 0); for (const s of [-1, 1]) { const k = B(h, 0x4a4a4e, 6.4, .14, 2.9, 0, 3.3, s * 1.18); k.rotation.x = s * .62; } B(h, 0x9a4a32, 5.9, .7, 2, 0, 2.9, 0); B(h, 0xf2efe6, 1.1, 2, .06, -1.2, 1, 2.22); B(h, 0x5a3a24, .9, 1.85, .08, -1.2, .93, 2.23); for (const x of [.4, 2]) { B(h, 0xf2efe6, 1, .9, .06, x, 1.5, 2.22); B(h, 0x24384a, .84, .74, .08, x, 1.5, 2.22); }
    const v = kohta(ALTAR, .6); for (const s of [-1, 1]) B(v, 0xf2efe6, .12, 2.3, .12, s * 1.1, 1.15, 0); B(v, 0xf2efe6, 2.4, .12, .12, 0, 2.3, 0); for (let i = 0; i < 9; i++) B(v, i % 2 ? 0xe8c030 : 0xd85a8a, .22, .22, .2, -1.1 + i * .275, 2.38 + Math.sin(i * 2) * .05, 0); for (const s of [-1, 1]) B(v, 0xd8b850, .9, .5, .6, s * 1.75, .25, -.1);
    W.sulata(g); G.scene.add(g); return g;
  }
  // own things glow a little in their own colours when it is dark, without a single draw call more
  const helenda = l => { hele = new T.MeshLambertMaterial({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: 0 }); hele.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;'); }; for (const g of l) g.traverse(c => { if (c.isMesh && c.material.vertexColors) c.material = hele; }); };
  const kaar = s => { const x = s * 1.62, z = -.05; return [[ALTAR[0] + x * Math.cos(.6) + z * Math.sin(.6), ALTAR[1] - x * Math.sin(.6) + z * Math.cos(.6)], .58, .33, .6]; };
  const ehita = () => {
    if (mm || !W.on(...TEE) || !W.on(...MAJA)) return mm;
    mm = { lehm: lehmKuju(), tr: traktor(), talu: talu(), kook: null }; helenda([mm.lehm.g, mm.tr.g, mm.talu]);
    jalmar = M.inimene({ x: JALMAR[0], z: JALMAR[1], nimi: 'peremees Jalmar', look: { top: 0x3f5a44, pants: 0x4a4038, age: 61, belly: 1.3, beard: 1, hair: 0xb8b4ac } });
    lk = { p: new T.Vector3(TEE[0], maa(...TEE), TEE[1]), face: 0, w: .5, l: 1.2, v: .15, liik: 'loom', pauk: () => { say(kaaslane(), uus('pauk', ['lehm on terve, stange mitte', 'sa sõitsid lehmale sisse. lehm ei pannud tähele', 'ära müksa, ta mäletab']), 2.6); heli(); } }; W.liikuv.add(lk);
    seinad = [[MAJA, 3, 2.2, -.5], [TRAKTOR, .9, 1.3, -.7], kaar(-1), kaar(1)].map(([[x, z], w, l, face]) => ({ p: new T.Vector3(x, maa(x, z), z), face, w, l, v: 0, liik: 'sein' })); for (const q of seinad) W.liikuv.add(q);
    return mm;
  };
  const koristaKoik = () => { if (mm) { mm.lehm.g.removeFromParent(); mm.tr.g.removeFromParent(); mm.talu.removeFromParent(); mm.kook?.removeFromParent(); mm = null; hele.dispose(); hele = null; } if (lk) { W.liikuv.delete(lk); lk = null; } for (const q of seinad) W.liikuv.delete(q); seinad = []; if (jalmar) { M.rahvasAra(jalmar); jalmar = null; } };
  const heli = () => { M.toon(140, .9, .12, 'sawtooth', 0, 95); };
  const L = () => o().l;
  // the cow goes toward a point (or a heading) at v metres a second
  let kiirus = 0;
  const liigu = (a, v, dt) => { const l = L(); l[2] += wrap(a - l[2]) * Math.min(1, dt * 5); l[0] += Math.sin(a) * v * dt; l[1] += Math.cos(a) * v * dt; kiirus = v; };
  const poole = (p, v, dt) => { const l = L(), d = vahe(l, p); if (d < .2) return true; liigu(Math.atan2(p[0] - l[0], p[1] - l[1]), Math.min(v, d / Math.max(dt, .001)), dt); return false; };
  const pilt = (dt, t) => {
    if (!ehita()) return; hele.emissiveIntensity = .35 * W.U.uOo.value; const x = o(), l = L(), q = mm.lehm; ph += dt * kiirus * 3.4; const a = Math.min(.55, kiirus * .25);
    q.g.position.set(l[0], maa(l[0], l[1]), l[1]); q.g.rotation.y = l[2]; q.jalad.forEach((j, i) => j.rotation.x = Math.sin(ph + (i == 1 || i == 2 ? PI : 0)) * a); q.pea.rotation.x = kiirus < .1 ? .25 + Math.sin(t * 2.2) * .12 : 0; q.pea.rotation.y = poige && !poige.jooks ? -poige.s * 1.25 : kiirus < .1 ? Math.sin(t * .5) * .3 : 0; q.saba.rotation.z = Math.sin(t * 1.9) * .35; q.loor.visible = !!x.pulm;
    lk.p.copy(q.g.position); lk.face = l[2];
    // Jalmar goes home with his cow
    const J = G.S.lugu.i >= 2 ? PIDU : JALMAR, jd = vahe([jalmar.p.x, jalmar.p.z], J); if (jd > .1) { const k = jd > 40 ? 1 : Math.min(1, dt * 2.4 / jd); jalmar.p.x += (J[0] - jalmar.p.x) * k; jalmar.p.z += (J[1] - jalmar.p.z) * k; jalmar.p.y = maa(jalmar.p.x, jalmar.p.z); }
    const tr = mm.tr; tr.g.position.set(TRAKTOR[0], maa(...TRAKTOR), TRAKTOR[1]); tr.g.rotation.y = -.7; tr.k.position.y = x.tr ? Math.sin(t * 17) * .012 : 0;
    if (x.tr && (tossT -= dt) < 0 && kaug(TRAKTOR) < 60) { tossT = .28; const c = Math.cos(-.7), s = Math.sin(-.7); G.puff(G.V(TRAKTOR[0] + .2 * c + .8 * s, maa(...TRAKTOR) + 2.1, TRAKTOR[1] - .2 * s + .8 * c), 2, 0x55585c, { sp: .2, up: 1.2, g: -.6, s: .09, life: 1.4, grow: 2.5 }); if (kaug(TRAKTOR) < 25) M.toon(52, .12, .07, 'square'); }
  };
  // friends who were told to be a fence stand there, arms wide
  const aiaks = () => { for (const [k, x, z] of o().aed || []) { const g = G.ALL[k]; if (k == G.who || g.own || !W.on(x, z)) continue; M.laval(g, { x, z, face: Math.atan2(L()[0] - x, L()[1] - z), pose: (m, t) => { m.armL.rotation.set(0, 0, 1.45 + Math.sin(t * 2.4) * .12); m.armR.rotation.set(0, 0, -1.45 - Math.sin(t * 2.4) * .12); } }); } };
  const utle = (x, s) => say(x.startsWith('jorr') ? 'vargas' : kaaslane(), x, s);
  let jutuAeg = 6;
  const loba = (dt, l) => { if ((jutuAeg -= dt) > 0 || M.nyyd || M.raagib) return; jutuAeg = 8 + Math.random() * 4; utle(uus(l[0], l), 3); };
  const tikk = (dt, t) => { T1 = t; kiirus = 0; M.tick(dt, t); if (!G.lugu1 || !G.S.lugu || !o().l) return; G.varu.rahu = true; };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); if (!o().l) return; q.tick?.(dt, t); pilt(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });

  // ---------- 1. off the road
  let koju = 0, poige = null, surve = 0; // she plans to dodge: a shout in time or a friend on that side stops it
  const aia = samm({
    id: 'aed',
    todo: () => o().aias ? 'vaata kuhu ta läheb' : 'aja lehm teelt põllule: mine tema taha, sõbrad pane aiaks',
    mark: () => { if (o().aias || !o().l) return null; const l = L(), d = vahe(l, VARAV) || 1, p = [l[0] + (l[0] - VARAV[0]) / d * 4, l[1] + (l[1] - VARAV[1]) / d * 4]; return mk(p, 2.3, 'AJA SIIT'); },
    start() {
      poige = null; surve = 0; Object.assign(o(), { poiked: 0, l: [...TEE, -1.2], aed: [], aeg: 0, aias: 0, tr: 0, sai: 0, sodud: 0, h: 0, pulm: 0, vead: 0 });
      if (!P.car && !P.f && W.on(...AUTO)) { G.asemele('opel'); const c = G.car; c.p.set(AUTO[0], maa(...AUTO), AUTO[1]); c.face = 1.79; c.s = c.st = 0; c.ootab = 1; }
      this.cont(); G.toast('LEHM ON TEE PEAL. Opel ei mahu mööda', 'huge'); heli();
      M.jutt([muu('vargas', 'jorr see on saia mis seisab', 'Alx, su saia on veel toores ja vaatab vastu'), muu('boge', 'arstina ütlen: see on lehm', 'see on lehm'), muu('habe', 'aja ta põllule. ta läheb alati sinnapoole kuhu sa ei taha', 'aja ta põllule'), ['P', 'miks mina'], muu('euro', 'sa oled kõige lähemal. rup', 0)]);
    },
    cont() { koju = o().aias ? 1 : 0; },
    tick(dt) {
      const x = o(), l = L(); aiaks(); if (x.aias) { if (M.raagib) return; if (poole(TEE, 2.6, dt)) koju = 2; return; }
      x.aeg += dt; const d = kaug(l); if (!poige) loba(dt, ['ta vaatab sind nagu maksuametnik', 'mitte sinna. SINNA', 'lehm on targem kui sina', 'ta ei lähe, tal on siin hea', 'käed laiali ja tee nägu']);
      if (poige) {
        if ((poige.t -= dt) <= 0 && poige.jooks) poige = null;
        else if (poige.t <= 0) { const ees = x.aed.find(([k, X, Z]) => k != G.who && Math.hypot(X - l[0], Z - l[1]) < 11 && Math.abs(wrap(Math.atan2(X - l[0], Z - l[1]) - poige.a)) < 1.1); if (ees) { poige = null; G.add(10, 'aed pidas vastu'); say(ees[0], uus('pidas', ['EI, siit ei saa', 'ta põrkas vastu mu kõhtu', 'ma vaatasin talle silma. ta andis alla']), 2.4); } else { poige.jooks = 1; poige.t = 1.8; heli(); G.toast('MAASIK PÕIKAS', 'bad'); } }
        else kiirus = 0;
        if (poige?.jooks) liigu(poige.a, 3.4, dt);
      } else if (d < 7) { const kange = x.aeg > 60 ? 0 : Math.max(0, 1.1 - .4 * x.aed.length); liigu(Math.atan2(l[0] - P.p.x, l[1] - P.p.z) + Math.sin(x.aeg * .8) * kange, 1 + (7 - d) * .4, dt);
        if ((surve += dt) > (x.poiked ? 6 : 3.5) && (x.poiked || 0) < 3 && x.aeg < 80 && vahe(l, VARAV) > 6) { surve = 0; x.poiked = (x.poiked || 0) + 1; const s = x.poiked % 2 ? 1 : -1; poige = { a: Math.atan2(VARAV[0] - l[0], VARAV[1] - l[1]) + s * 1.8, t: 3, s }; heli(); G.toast('TA HIILIB MINEMA: KARJU!', 'huge'); say(kaaslane(), uus('hiilib', ['ta vaatab kõrvale. KARJU', 'tal on plaan. karju ruttu', 'ta mõtleb põgenemisest. tee häält']), 2.4); }
      }
      for (const [k, X, Z] of x.aed) { const e = Math.hypot(l[0] - X, l[1] - Z); if (k != G.who && e < 3.5 && e > .01) { l[0] = X + (l[0] - X) / e * 3.5; l[1] = Z + (l[1] - Z) / e * 3.5; } }
      if (vahe(l, VARAV) > 30) { l[0] = TEE[0]; l[1] = TEE[1]; G.toast('lehm kõndis ringiga teele tagasi', 'bad'); heli(); }
      if (vahe(l, VARAV) < 3.5) { x.aias = 1; G.fx('pick'); G.add(40, 'lehm sai teelt maha'); heli(); M.jutt([['P', 'NII. kõik. sõidame'], 1.2, muu('habe', 'ta läheb tagasi'), ['P', 'ei lähe'], muu('boge', 'läheb küll. see on tema tee', 'läheb küll')]); }
    },
    opts(l) {
      const x = o(); if (x.aias) return;
      const vaba = sobrad().filter(k => !x.aed.some(a => a[0] == k));
      if (vaba.length && x.aed.length < 3 && !P.car) l.push(op('aed', `Pane ${OMA[vaba[0]]} siia aiaks`, () => { const k = vaba[0]; x.aed.push([k, P.p.x, P.p.z]); G.ALL[k].own = null; G.fx('pick'); say(k, uus('aiaks', ['ma olen nüüd aed', 'ma ei ole aia tüüpi inimene', 'kui ta mind lakub, ma lähen', 'kaua ma pean nii seisma']), 2.4); }));
      if (x.aed.length) l.push(op('aiad', 'Kutsu aed tagasi', () => { for (const [k] of x.aed) M.vabaks(G.ALL[k]); x.aed = []; G.fx('pick'); }));
      l.push({ ...op('hyya', 'Karju lehma peale', () => { if (poige && !poige.jooks) { poige = null; G.add(15, 'ta häbenes ja jäi'); say('P', uus('stopp', ['EI LÄHE', 'MAASIK. EI', 'ma näen sind']), 2.2); G.cheer(P); return heli(); } say('P', uus('hyya', ['MINE KOJU', 'MUU PÕLLULE', 'mul on load olemas. liigu']), 2.2); G.cheer(P); M.siis(1, () => { heli(); say(kaaslane(), uus('vastus', ['ta vastas. ma ei tõlgi', 'ta ütles sama sulle', 'nüüd ta on solvunud']), 2.4); }); }), pea: poige && !poige.jooks ? 1 : 0 });
    },
    ok: () => koju == 2 && !M.raagib, skip() { o().aias = 1; koju = 2; }
  });

  // ---------- 2. the dinner bell is a tractor, and it starts only when everybody does something at once
  const TOOD = ['lükkab', 'taob mootorit', 'karjub traktorile'], NURK = [[1.7, .2], [-1.5, .6], [.3, 2.3]];
  const kolm = () => sobrad().slice(0, 3);
  const seisa = (mang) => kolm().forEach((k, i) => { const g = G.ALL[k], x = TRAKTOR[0] + NURK[i][0], z = TRAKTOR[1] + NURK[i][1]; if (g.own || !W.on(x, z)) return; M.laval(g, { x, z, face: Math.atan2(-NURK[i][0], -NURK[i][1]), pose: (m, t) => { const q = mang(), a = q ? q.hoiab(i) ? 1.5 : q.nurk(i) : 0; if (i == 0) { m.armL.rotation.x = m.armR.rotation.x = -1.5; m.torso.rotation.x = .25 + Math.max(0, Math.cos(a)) * .25; } else if (i == 1) { m.armR.rotation.x = -1.2 - Math.max(0, Math.cos(a)) * 1.5; } else { m.armL.rotation.set(-2.4 - Math.cos(a) * .4, 0, .4); m.head.rotation.x = -.25; } } }); });
  let kaima = null;
  const kaivitama = () => {
    const x = o(), v = [1.5, 2, 2.6], a = [1.6, 3.4, 5], h = [0, 0, 0], PIIR = .75; let c = null, q;
    const sees = i => Math.cos(a[i]) > Math.cos(PIIR + x.vead * .2);
    q = M.alusta({ nimi: 'kaik', joon: 1, sees, nurk: i => a[i], hoiab: i => h[i] > 0, tick(dt) {
      for (let i = 0; i < 3; i++) if (h[i] > 0) h[i] -= dt; else a[i] += v[i] * dt * (1 + M.purju() * .3);
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; c.clearRect(0, 0, 360, 170); c.fillStyle = '#241811ee'; c.fillRect(0, 0, 360, 170); c.textAlign = 'center'; const F = s => c.font = `700 ${s}px "PT Sans",Arial,sans-serif`; F(18); c.fillStyle = '#ffd23f'; c.fillText('KÕIK KORRAGA: peata rohelises', 180, 26);
      kolm().forEach((k, i) => { const X = 70 + i * 110, Y = 90, R = 36, w = PIIR + x.vead * .2; c.lineWidth = 12; c.strokeStyle = '#5b4a3a'; c.beginPath(); c.arc(X, Y, R, 0, 7); c.stroke(); c.strokeStyle = '#5aa84a'; c.beginPath(); c.arc(X, Y, R, -PI / 2 - w, -PI / 2 + w); c.stroke(); const u = h[i] > 0 ? 0 : a[i]; c.lineWidth = 5; c.strokeStyle = h[i] > 0 ? '#b8ff9a' : '#ffd23f'; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.sin(u) * 44, Y - Math.cos(u) * 44); c.stroke(); F(15); c.fillStyle = '#fff6df'; c.fillText(NIMI[k], X, 148); F(11); c.fillText(h[i] > 0 ? `hoiab ${Math.ceil(h[i])}` : TOOD[i], X, 164); });
    }, nupud: () => [...kolm().map((k, i) => [NIMI[k], () => { if (sees(i) || h[i] > 0) { h[i] = 6 + x.vead * 2; G.fx(i == 1 ? 'hit' : 'pick'); } else { G.fx('hit'); say(k, uus('mooda', ['liiga vara. ma alles venitan', 'ma ei olnud valmis, mul on selg', 'sa karjusid valel ajal', 'oota ma panen õlle käest']), 2); } }]), ['Tõmba nöörist', () => { const koos = h.every(q => q > 0); if (!koos && x.vead < 3) { x.vead++; h.fill(0); M.toon(90, .7, .12, 'sawtooth', 0, 40); G.puff(G.V(TRAKTOR[0], maa(...TRAKTOR) + 1.8, TRAKTOR[1]), 14, 0x222428, { sp: 1, up: 2, g: -.5, s: .12, life: 1.5 }); say(jalmar, uus('koh', ['ta köhatas. see on hea märk', 'kõik KORRAGA, mitte kordamööda', 'ma olen seda teinud üksi. seitse aastat']), 3); return; } M.lopp(); x.tr = 1; G.fx('smash'); G.add(50, koos ? 'traktor käivitus, kõik olid korraga kasulikud' : 'Jalmar lõi haamriga ja traktor käivitus'); M.jutt([['P', koos ? 'TA TÖÖTAB' : 'haamriga oleks saanud kohe'], () => say(jalmar, 'see ongi tema söögikell. nüüd ta tuleb', 3), 3, muu('vargas', 'jorr ta ei tule. ta tahab saia', 'ta ei tule. ta tahab saia'), () => say(jalmar, 'siis anna saia. mul ei ole, teil autos on', 3)]); }], ['Lase mootor olla', () => M.lopp()]] });
  };
  const trak = samm({
    id: 'traktor',
    todo: () => o().tr ? 'traktor töötab' : 'käivita Jalmari traktor: see on lehma söögikell',
    mark: () => o().tr || M.nyyd ? null : mk(TRAKTOR, 2.8, 'TRAKTOR'),
    start() { o().aed = []; for (const k of sobrad()) M.vabaks(G.ALL[k]); o().vead = 0; heli(); M.jutt([['P', 'ta on jälle tee peal'], () => say(jalmar, 'TEREE. see on minu Maasik', 2.6), 2.6, () => say(jalmar, 'ta tuleb koju ainult traktori hääle peale', 3), 3, () => say(jalmar, 'traktor käivitub kui kõik teevad korraga midagi', 3)]); },
    tick() { if (M.nyyd && kaug(TRAKTOR) > 8) M.lopp(); if (!o().tr) seisa(() => M.nyyd?.nimi == 'kaik' ? M.nyyd : null); },
    opts(l) { if (o().tr) return; if (kaug(TRAKTOR) < 5 && !P.car) l.push(op('kaivita', 'Käivita traktor', kaivitama)); },
    ok: () => !!o().tr && !M.raagib, skip() { o().tr = 1; M.lopp(); }
  });

  // ---------- 3. the cow walks only behind saia
  let seis = 0, soi = 0;
  const pagas = () => { const c = G.car; return [c.p.x - Math.sin(c.face) * (c.l + .8), c.p.z - Math.cos(c.face) * (c.l + .8)]; }, kaugel = () => vahe(pagas(), TEE) > 60;
  const saia = samm({
    id: 'sai',
    todo: () => !o().sai ? 'võta Opeli pagasnikust saia' : o().h == 2 ? 'ta tahab suutäit: mine juurde ja anna' : 'vii Maasik saiaga aedikusse. hoia natuke ees',
    mark: () => { const x = o(); if (!x.l) return null; if (!x.sai) return mk(kaugel() ? TEE : pagas(), 2.2, 'SAI'); const l = L(), d = vahe(l, AED); if (x.h == 2) return mk(l, 2.4, 'ANNA SAIA'); if (d < 7) return mk(AED, 2.3, 'AEDIK'); return mk([l[0] + (AED[0] - l[0]) / d * 5, l[1] + (AED[1] - l[1]) / d * 5], 2.3, 'VII SIIA'); },
    start() { for (const k of sobrad()) M.vabaks(G.ALL[k]); seis = soi = 0; },
    cont() { seis = 0; if (o().h == 1) o().h = 1.5; },
    tick(dt) {
      const x = o(), l = L(); soi -= dt; if (!x.sai) return; const d = kaug(l); loba(dt, ['ta armastab saia rohkem kui meid', 'jorr see on minu saia', 'ära anna kõike korraga', 'see on kõige aeglasem rongkäik', 'ma olen lehma taga käinud. halvemaidki', 'ta ila on su seljas']);
      if (seis > 0) { seis -= dt; if (seis <= 0) x.h = 1.5; return; }
      if (x.h == 0 && vahe(l, AED) < 45) { x.h = 1; seis = 6; const k = grupp(G.scene, l[0] - Math.sin(l[2]) * 1.2, maa(l[0], l[1]) + .04, l[1] - Math.cos(l[2]) * 1.2); for (const [r, y] of [[.34, 0], [.25, .06], [.14, .12]]) G.mesh(new T.CylinderGeometry(r * .8, r, .08, 10), G.mat(0x4a3a1c), 0, y, 0, k); W.sulata(k); mm && (mm.kook = k); k.traverse(c => { if (c.isMesh && hele) c.material = hele; }); G.fx('splash'); G.toast('Maasik jäi seisma. ta küpsetab', 'huge'); M.jutt([muu('kerb', 'see auras', 'see aurab'), muu('boge', 'terve soolestik. kadestan', 'terve soolestik'), muu('habe', 'keegi astub sisse. ma tean kes', 0)]); return; }
      if (x.h == 1.5 && vahe(l, AED) < 24) { x.h = 2; heli(); say(kaaslane(), 'ta streigib. anna talle suutäis', 2.8); }
      if (x.h == 2) return;
      if (d > 2.2 && d < 11) poole([P.p.x, P.p.z], 2.5, dt); else if (d <= 1.7 && soi <= 0) { soi = 9; x.sodud++; G.fx('gulp'); utle(uus('soi', ['ta võttis terve viilu. koos käega peaaegu', 'jorr see oli MINU saia', 'hoia kaugemal, ta sööb su ära', 'nüüd on sul ainult ila']), 2.6); }
      if (vahe(l, AED) < 3.5) { x.kohal = 1; G.fx('pick'); G.add(60, x.sodud ? `Maasik on kodus, ${x.sodud} viilu teel kaduma läinud` : 'Maasik on kodus, ühtegi viilu kaduma ei läinud'); heli(); }
    },
    opts(l) {
      const x = o(), vota = t => { x.sai = 1; G.fx('pick'); say('vargas', t, 2.8); };
      if (!x.sai) { if (!kaugel()) { if (kaug(pagas()) < 3.5 || kaug([G.car.p.x, G.car.p.z]) < 4) l.push(op('saiad', 'Võta saiad', () => vota('jorr need on minu saiad. terve pagasnik'))); } else if (kaug(TEE) < 6) l.push(op('saiad', G.who == 'vargas' ? 'Võta taskust saia' : 'Küsi Alxi taskust saia', () => vota('jorr mul on alati taskus saia'))); return; }
      if (x.h == 2 && kaug(L()) < 4) l.push(op('anna', 'Anna suutäis', () => { x.h = 3; x.sodud++; G.fx('gulp'); heli(); say('P', uus('anna', ['söö ja liigu', 'see on viimane. ei ole', 'ära hammusta, ma vajan seda kätt']), 2.4); }));
    },
    ok: () => !!o().kohal && !M.raagib, skip() { o().sai = 1; o().kohal = 1; L()[0] = AED[0]; L()[1] = AED[1]; }
  });

  // ---------- 4. the wedding
  const alx = () => G.who == 'vargas' ? P : G.ALL.vargas;
  const ALX = [ALTAR[0] - 1.1, ALTAR[1] - .5], PRUUT = [ALTAR[0] + .7, ALTAR[1] - .2];
  const vabandused = [['hoivatud', 'Ütle et ta on hõivatud', 'Alx on juba abielus. Volvoga', 'Volvo ei anna piima'], ['kaasavara', 'Küsi kaasavara', 'mis ta kaasa toob', 'kuus hektarit ja traktor. sa nägid teda'], ['usk', 'Ütle et ta on laktoositalumatu', 'ta kõht ei kannata piima', 'siis joob vett. Maasik ka']];
  const viska = () => M.noel({ nimi: 'SÕRMUSEKS ON SAIARÕNGAS: viska sarve otsa', nupp: 'Viska', mitu: 1, laius: .2 + o().vead * .14, kiirus: 1.1, valja: 'Pane rõngas taskusse', lopp(h, i, loobus) { if (loobus) return; const x = o(); G.fx('swing'); if (!h && x.vead < 3) { x.vead++; G.fx('hit'); say(kaaslane(), uus('rongas', ['mööda. sa tabasid Jalmarit', 'see lendas üle pruudi', 'koer oleks ka mööda visanud, aga vähem']), 2.6); return; } x.pulm = 2; M.siis(.6, () => { heli(); G.fx('gulp'); G.toast('Maasik sõi sõrmuse ära', 'huge'); }); M.jutt([2, () => say(jalmar, 'sõrmus söödud. abielu on tühine', 3), 3, muu('vargas', 'jorr ta jättis mu maha saia pärast', 0), ['P', G.who == 'vargas' ? 'ta valis saia. ma saan aru' : 'Alx, ta valis saia. ära nuta'], muu('habe', 'kingime talle pildi ja lähme enne kui ta isa tuleb', 'lähme enne kui ta isa tuleb'), () => { G.add(60, 'Alx on jälle vallaline'); x.lopp = 1; }]); } });
  const pulm = samm({
    id: 'pulm',
    todo: () => !o().pulm ? 'mine pulmakaare juurde, Jalmaril on jutt' : o().pulm == 1 ? 'pääse pulmast: viska sõrmus sarve' : 'vallaline',
    mark: () => M.nyyd || o().pulm == 2 ? null : mk(ALTAR, 3, 'PULMAKAAR'),
    start() { o().vead = 0; o().kysitud = []; o().tr = 0; heli(); M.jutt([() => say(jalmar, 'ta pole kellegi järel nii käinud', 2.8), 2.8, () => say(jalmar, 'see saiapoiss seal. võta ta naiseks', 3), 3, muu('vargas', 'jorr kui pulmalauas on saia, siis võib', 0), muu('euro', 'maksusoodustus on. rup', 'maksusoodustus on')]); },
    cont() { if (o().pulm == 2) o().lopp = 1; },
    tick(dt) {
      const x = o(); if (M.nyyd && kaug(ALTAR) > 9) M.lopp(); if (x.pulm < 2) poole(PRUUT, 1.4, dt); if (vahe(L(), PRUUT) < .3) L()[2] += wrap(Math.atan2(TEE[0] - L()[0], TEE[1] - L()[1]) - L()[2]) * Math.min(1, dt * 3);
      if (G.who != 'vargas') { const g = alx(); if (!g.own && W.on(...ALX)) M.laval(g, { x: ALX[0], z: ALX[1], face: Math.atan2(PRUUT[0] - ALX[0], PRUUT[1] - ALX[1]), pose: (m, t) => { m.head.rotation.y = Math.sin(t * 1.7) * .5; m.armL.rotation.x = m.armR.rotation.x = -.35; } }); }
    },
    opts(l) {
      const x = o(); if (x.pulm == 2 || M.raagib || kaug(ALTAR) > 6 || P.car) return;
      if (!x.pulm) return void l.push(op('altar', 'Astu pulmakaare alla', () => { x.pulm = 1; G.fx('pick'); M.jutt([() => say(jalmar, 'armsad külalised. neli joodikut ja üks lehm', 3), 3, () => say(jalmar, 'kas keegi on selle vastu', 2.6), muu('boge', 'arstina: liigid ei klapi', 'liigid ei klapi'), () => say(jalmar, 'arste ei küsitud', 2.4)]); }));
      for (const [id, nupp, a, b] of vabandused) if (!x.kysitud.includes(id) && x.kysitud.length < 2) l.push(op(id, nupp, () => { x.kysitud.push(id); M.jutt([['P', id == 'hoivatud' && G.who == 'vargas' ? 'ma olen juba abielus. Volvoga' : a], () => say(jalmar, b, 3), 3, () => heli()]); }));
      l.push(op('rongas', 'Viska sõrmus sarve', viska));
    },
    ok: () => !!o().lopp && !M.raagib, skip() { o().pulm = 2; o().lopp = 1; M.lopp(); }
  });

  return {
    id: 'rapla_lehm', nimi: 'Alx ja lehm',
    sammud: [aia, trak, saia, pulm],
    lopp() { M.kinni(); poige = null; koristaKoik(); G.varu.rahu = false; }
  };
});
