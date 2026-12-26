// "Kus on auto, paat ja üks king": the phone is full of last night's selfies and a memory comes back only when the picture is taken again, in the same spot, facing the same way, in the same pose. Who saw it has a version of his own.
// S.lugu.o: { yles, tel, f: { silt, paat, kemps, auto, king: retaken }, t: { the witness's part done }, paber, kukk, koer: jumps of the dog, a: [where the Opel stood] }. The phone mode and the games are not saved.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, clamp, pick, wrap } = G, H = Math.PI, { sin, cos, min, abs, hypot } = Math, o = () => (G.S.lugu.o ||= {}), F = () => o().f ||= {}, K = () => o().t ||= {};
  const A = -.405, linn = (O, x, z) => [O[0] + x * cos(A) + z * sin(A), O[1] - x * sin(A) + z * cos(A)], rand = (x, z) => linn([-12950, 117520], x, z), fest = (x, z) => linn([-13064, 117479], x, z);
  const maa = (x, z) => W.support(x, z, W.ground(x, z) + 1.5), valmis = () => ['parnu_rand', 'parnu_festival'].every(id => W.kohtS.get(id)?.f);
  let veepiir = null; const vz = () => { if (veepiir != null) return veepiir; let z = 16; while (z < 60 && W.vesi(...rand(4, z)) == null) z += .5; return z < 60 ? (veepiir = z) : 30; };

  // ---------- the pictures: where (a function: the waterline is only known on the spot), which way, which pose
  const PILT = {
    silt: { p: () => rand(-3, -11.4), a: A, poos: 'kaed', kell: '23:41', t: 'silt ja mina. keegi oli uhke', meenub: 'meenub: sa vandusid sellele sildile et ei joo. siis jõid sildiga' },
    paat: { p: () => rand(4, vz() - 4), a: A + H, poos: 'kykk', kell: '01:12', t: 'paat veel meie oma. vist', meenub: 'meenub: sa müüsid paadi kahe vorsti eest. vorstid olid sinu omad' },
    kemps: { p: () => fest(27.3, -16.9), a: A - H / 2, poos: 'pikali', kell: '02:30', t: 'kemmergu nr 3 juures. puhkan', meenub: 'meenub: sa magasid kemmergu ees ja järjekord läks sinust üle' },
    auto: { p: () => fest(-22.4, 8.2), a: A + H / 2, poos: 'vim', kell: '03:05', t: 'AUTO ON LAVAL', meenub: 'meenub: sa panid auto loosi. müüsid ühe pileti ja sõid raha ära', D: 3.4 },
    king: { p: () => fest(18.2, -23.2), a: A, poos: 'kapuli', kell: '04:48', t: 'mina ja sõber. tal on ilusam king', meenub: 'meenub: sa panid oma kinga koerale jalga ja nutsid, kui ilus', koer: 1 }
  };
  const POOSID = ['kaed', 'kykk', 'pikali', 'vim', 'kapuli'], PNIMI = { kaed: 'käed taevas', kykk: 'kükk', pikali: 'pikali', vim: 'musklid', kapuli: 'käpuli' };
  const kaed = (m, lx, lz, rx, rz) => { m.armL.rotation.set(lx, 0, lz); m.armR.rotation.set(rx, 0, rz); };
  const POOS = {
    kaed: m => kaed(m, -2.8, .35, -2.8, -.35),
    kykk: m => { m.body.position.y -= .5; for (const l of [m.legL, m.legR]) { l.rotation.x = -1.35; l.userData.k.rotation.x = 1.9; } kaed(m, -1.45, -.15, -1.45, .15); m.torso.rotation.x = .25; },
    pikali: m => { m.body.rotation.x = -H / 2; m.body.position.set(0, .17, .85); kaed(m, 0, 1.2, -2.8, -.4); m.legL.rotation.x = -.4; m.legL.userData.k.rotation.x = .8; },
    vim: m => { kaed(m, 0, 1.65, 0, -1.65); m.armL.userData.k.rotation.z = 1.7; m.armR.userData.k.rotation.z = -1.7; },
    kapuli: m => { m.body.position.y -= .42; m.torso.rotation.x = 1.3; for (const l of [m.legL, m.legR]) { l.rotation.x = 0; l.userData.k.rotation.x = 1.55; } kaed(m, -1.3, 0, -1.3, 0); m.head.rotation.x = -1; }
  };
  const poosita = (m, p) => { for (const q of [m.armL, m.armR, m.legL, m.legR]) q.userData.k?.rotation.set(0, 0, 0); POOS[p](m); };
  // the lens of the selfie: in front of him, looking back
  const lääts = (f, p) => { const [x, z] = f.p(), y = maa(x, z), D = f.D || (p == 'pikali' ? 3.1 : 2.7); return { x, y, z, c: [x + sin(f.a) * D, y + (p == 'pikali' ? 2.1 : 1.55), z + cos(f.a) * D], v: [x, y + (p == 'pikali' ? .7 : p == 'kykk' || p == 'kapuli' ? .85 : 1.2), z] }; };
  const pildid = {};
  function renderda(f) {
    let d = ''; try {
      const c = G.cam, R = G.R, s = R.domElement, m = G.ALL[G.who].m, l = lääts(f, f.poos), su = R.getSize(new T.Vector2()), pr = R.getPixelRatio(), cp = c.position.clone(), cq = c.quaternion.clone(), cf = c.fov, ca = c.aspect, mp = m.g.position.clone(), mr = m.g.rotation.clone(), mv = m.g.visible;
      const teised = [...Object.entries(G.ALL).filter(([k, g]) => k != G.who && g.m?.g.visible).map(([, g]) => g.m.g), ...G.scene.children.filter(c => c.children[0]?.isInstancedMesh && hypot(c.position.x + 13064, c.position.z - 117479) < 1)]; /* and the dancers, they stand in the lens */ for (const g of teised) g.visible = false;
      const k = f.koer ? G.varu.virsik?.o : null, kp = k?.g.position.clone(), kr = k?.g.rotation.y, kv = k?.g.visible; if (k) { kinga(); const x = l.x + cos(f.a) * .85, z = l.z - sin(f.a) * .85; k.g.position.set(x, maa(x, z), z); k.g.rotation.y = f.a; k.g.visible = true; }
      G.pose(m, 0, 0); m.g.visible = true; m.g.scale.setScalar(1); m.g.position.set(l.x, l.y, l.z); m.g.rotation.set(0, f.a, 0); poosita(m, f.poos);
      c.position.set(...l.c); c.lookAt(...l.v); c.fov = 48; c.aspect = 4 / 3; c.updateProjectionMatrix(); c.updateMatrixWorld(true); R.setPixelRatio(1); R.setSize(320, 240, false); W.joonista(R, c);
      const u = document.createElement('canvas'), g = (u.width = 320, u.height = 240, u.getContext('2d')); g.drawImage(s, 0, 0, 320, 240); g.fillStyle = 'rgba(255,140,40,.14)'; g.fillRect(0, 0, 320, 240); d = u.toDataURL('image/jpeg', .7);
      R.setPixelRatio(pr); R.setSize(su.x, su.y, false); c.position.copy(cp); c.quaternion.copy(cq); c.fov = cf; c.aspect = ca; c.updateProjectionMatrix(); G.pose(m, 0, 0); m.g.position.copy(mp); m.g.rotation.copy(mr); m.g.visible = mv; for (const g of teised) g.visible = true; if (k) { k.g.position.copy(kp); k.g.rotation.y = kr; k.g.visible = kv; }
    } catch (e) { G.viga('parnu_hommik pilt', e); }
    return d.length > 1500 ? d : '';
  }
  const pilt = id => pildid[G.who + id] ||= valmis() ? renderda(PILT[id]) : '';

  // ---------- the card of the phone: the old picture and how close one is
  let kaart = null, kpilt = null, kread = null, stiil = null, viim = '', suletud = null;
  const kastKinni = id => { const c = document.getElementById('todo').classList; if (c.contains('open') && (kaamera || suletud != id)) { c.remove('open'); suletud = id; } };
  const kaardiAra = () => { kaart?.remove(); stiil?.remove(); kaart = stiil = null; viim = ''; };
  function kaardil(id, q) {
    if (!kaart) { stiil = M.el('style', 'phS', document.head); stiil.textContent = '#phK{position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(196px + env(safe-area-inset-top,0px));width:min(44vw,200px);background:#17120d;border-radius:14px;padding:7px 7px 6px;box-shadow:0 5px 18px #000a;color:#fff6df;font:700 13px/1.35 "PT Sans",Arial,sans-serif;pointer-events:none;z-index:2}#phK img{display:block;width:100%;aspect-ratio:4/3;background:#2a3140;border-radius:6px;margin-bottom:4px}#phK b{color:#ff9a8a}#phK i{color:#b8ff9a;font-style:normal}body:not(.playing) #phK,body.lm #phK{display:none}body.playing:has(#phK:not([hidden])) #toasts{max-width:46vw!important}@media(orientation:landscape) and (max-height:500px){#phK{left:auto;right:calc(74px + env(safe-area-inset-right,0px));top:calc(62px + env(safe-area-inset-top,0px));width:min(22vw,165px);font-size:11px}#phK span{display:none}}'; kaart = M.el('div', 'phK'); kpilt = document.createElement('img'); kread = document.createElement('div'); kaart.append(kpilt, kread); }
    const d = pilt(id); if (d && kpilt.getAttribute('src') != d) kpilt.src = d;
    const rida = (ok, t) => ok ? `<i>✓ ${t}</i>` : `<b>✗ ${t}</b>`, h = `${PILT[id].kell}<span> · ${PILT[id].t}</span><br>` + [rida(q.koht, q.koht ? 'koht' : `koht ${q.d.toFixed(q.d < 5 ? 1 : 0)} m`), rida(q.suund, q.suund ? 'suund' : `suund ${Math.round(abs(q.da) * 180 / H)}° ${q.da > 0 ? 'vasakule' : 'paremale'}`), rida(q.poos, `poos: ${PNIMI[PILT[id].poos]}`)].join('<br>');
    if (h != viim) kread.innerHTML = viim = h;
  }

  // ---------- the car on the stage, the boat that is a hot tub, the dog with the shoe, the people who saw it
  const opel = () => G.autod.find(c => c.id == 'opel'), PARKLA = () => [...fest(12, -40), A + H / 2];
  let auto0 = null;
  function autoLaval() { const c = opel(); if (!c || !G.varu.festival) return; const [x, z] = fest(-28.6, 7), y = G.varu.festival.punkt('lava')[1]; c.oma = true; c.s = 0; c.p.set(x, y, z); c.yy = y; c.face = A; c.g.visible = true; c.g.position.set(x, y, z); c.g.rotation.set(0, A, 0); }
  const autoVabaks = k => { const c = opel(); if (!c?.oma) return; c.oma = false; G.kutsu('opel', ...k); };
  let paat = null;
  const paadiAra = () => { paat?.g.removeFromParent(); paat = null; };
  function teePaat() {
    const [x, z] = rand(4, vz() - .8), y = maa(x, z), g = new T.Group(); g.position.set(x, y, z); g.rotation.y = A + .5;
    const kollane = G.mat(0xe9a91e), sinine = G.mat(0x23507f); for (const [r, h, m] of [[.2, .22, kollane], [.05, .42, sinine]]) G.mesh(new T.TorusGeometry(1, r, 8, 26).rotateX(H / 2).scale(1, 1, 1.35), m, 0, h, 0, g);
    G.mesh(new T.CircleGeometry(1, 26).rotateX(-H / 2).scale(1, 1, 1.35), G.mat(0x6fb6c4), 0, .36, 0, g);
    const inim = [[-.45, -.55, .7, { top: 0xe0a98a, hair: 0xd8d8d8, age: 74, belly: 1.3, hairStyle: 'bald' }], [.4, .6, -2.5, { top: 0xd85a8a, female: 1, hair: 0xd8d4cc, age: 71, glasses: 1, hairStyle: 'bun' }]].map(([u, v, a, look]) => { const q = G.kuju({ look, pose: 'istub' }, Math.random); q.position.set(u, -.22, v); q.rotation.y = a; g.add(q); return q; });
    G.scene.add(g); paat = { g, p: G.V(x, y + .5, z), elmar: { g: inim[0], p: G.V(x - .5, y, z - .6), nimi: 'pensionär Elmar' }, silvi: { g: inim[1], p: G.V(x + .4, y, z + .6), nimi: 'pensionär Silvi' } };
  }
  let kingaM = null;
  function kinga() { const d = G.varu.virsik?.o, kp = d?.m.jalad[0].kp; if (!kp || kingaM?.parent === kp) return; kingaM?.removeFromParent(); kingaM = new T.Group(); G.mesh(new T.BoxGeometry(.11, .085, .18), G.mat(0xf2efe6), 0, .025, .02, kingaM); G.mesh(new T.BoxGeometry(.12, .025, .19), G.mat(0xc2413a), 0, -.012, .02, kingaM); G.mesh(new T.BoxGeometry(.09, .05, .07), G.mat(0x2a5d8f), 0, .08, -.03, kingaM); kp.add(kingaM); }
  const KOHAD = [[19.4, -23.4], [11, -18], [22, -13]];
  const koerKus = () => { if (!F().king) { const f = PILT.king, [x, z] = f.p(); return [x + cos(f.a) * .85, z - sin(f.a) * .85]; } return fest(...KOHAD[min(2, o().koer || 0)]); };
  const juhib = (dt, t, d) => { const [x, z] = koerKus(), dx = x - d.p.x, dz = z - d.p.z, l = hypot(dx, dz); d.f = null; d.g.visible = true; d.lebo = 0; if (l > 12 || !F().king) { d.p.set(x, maa(x, z), z); d.sp = 0; d.face = A; d.poos = 'ootab'; } else if (l > .15) { const s = min(l, dt * 6); d.p.x += dx / l * s; d.p.z += dz / l * s; d.p.y = maa(d.p.x, d.p.z); d.face = Math.atan2(dx, dz); d.sp = 6; } else { d.sp = 0; d.face = Math.atan2(P.p.x - d.p.x, P.p.z - d.p.z); d.poos = 'naerab'; } };
  const koeraks = () => { const V = G.varu.virsik; if (!V) return; V.tooma(); if (V.o.juhib !== juhib) V.juhi(juhib); kinga(); };
  const koerAra = () => { kingaM?.removeFromParent(); kingaM = null; const V = G.varu.virsik; if (V?.o?.juhib === juhib) { V.juhi(null); V.o.sp = 0; if (V.s.st == 'kodus') V.o.g.visible = false; else V.juurde(); } };

  const TUNN = { endel: () => ({ p: rand(-6, -10.4), a: A, nimi: 'onu Endel', look: { top: 0xe0a98a, pants: 0x2a5d8f, age: 58, belly: 1.5, hairStyle: 'bald', beard: 1 } }), paber: () => ({ p: fest(28.1, -13.6), a: A - H / 2, nimi: 'mees kemmergust', look: { top: 0xd8d4cc, pants: 0xe0a98a, age: 45, belly: 1.2 } }), ylle: () => ({ p: fest(-22.6, 10.8), a: A + H / 2, nimi: 'Ülle Kiluvõimust', look: { top: 0xc8463c, female: 1, age: 49, glasses: 1, hairStyle: 'bun' } }) };
  const tunn = {}; const inim = k => { if (!tunn[k]) { const q = TUNN[k](); tunn[k] = M.inimene({ x: q.p[0], z: q.p[1], a: q.a, nimi: q.nimi, look: q.look }); } return tunn[k]; };

  // ---------- taking the picture
  let kaamera = null, tol = 0, lukus = 0, sammu = null;
  const seis = id => { const f = PILT[id], [x, z] = f.p(), d = hypot(P.p.x - x, P.p.z - z), da = wrap(f.a - (kaamera ? kaamera.face : P.face)), poos = kaamera?.poos ?? null, l = tol > 45 ? 1.5 : 1; return { x, z, d, da, koht: d < 1.2 * l, suund: abs(da) < .3 * l, poos: poos == f.poos }; };
  const sobrad = peida => { for (const g of Object.values(G.ALL)) if (g !== G.ALL[G.who]) peida ? (g.own !== M.peidus && M.peida(g)) : (g.own === M.peidus && M.vabaks(g)); };
  const pane = () => { if (!kaamera) return; kaamera = null; M.lase(); sobrad(0); };
  function tosta() {
    const y = P.p.y, q = { poos: null }; kaamera = M.hold({ x: P.p.x, y, z: P.p.z, face: P.face, eye: 1.4, pose: m => { if (kaamera?.poos) poosita(m, kaamera.poos); else kaed(m, 0, .1, -1.5, -.2); }, vaade: (cam) => { const s = kaamera; if (!s) return; const l = s.poos == 'pikali', püst = cam.aspect < 1, D = püst ? 3.1 : 2.8; cam.position.set(s.x + sin(s.face) * D, y + (l ? 2.3 : 1.55), s.z + cos(s.face) * D); cam.lookAt(s.x, y + (l ? .1 : s.poos == 'kykk' || s.poos == 'kapuli' ? .8 : püst ? 1.35 : 1.2), s.z); if (püst) cam.rotateY(.17); /* the card of the phone is on the left */ const fov = püst ? 66 : 50; if (abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); } } }); Object.assign(kaamera, q); sobrad(1); G.fx('pick'); G.toast(G.touch ? 'keera end pulgaga, vali poos, tee pilt' : 'A ja D keeravad, vali poos, tee pilt');
  }
  function klõps(id) {
    const q = seis(id); if (!q.koht || !q.suund || !q.poos) { M.toon(130, .15, .1, 'square'); G.say(P, !q.koht ? pick(['ei olnud siin. taust on vale', 'natuke mujal seisin']) : !q.suund ? pick(['taust ei klapi. keeran end', 'teistpidi vist']) : pick(['ma ei seisnud nii igavalt', 'poos on vale. ma olin loovam']), 2.2); return; }
    M.toon(2200, .05, .1, 'square'); M.toon(900, .08, .1, 'square', .07); F()[id] = 1; lukus = 1; G.add(15, 'pilt klapib. kahjuks'); G.save();
    M.pime(1, PILT[id].meenub); M.siis(2.8, () => { M.pime(0); pane(); lukus = 0; VERSIOON[id]?.(); });
  }
  const vaata = q => { if (q && !P.sc) P.face = G.cv.yaw = Math.atan2(q.p.x - P.p.x, q.p.z - P.p.z); };
  const VERSIOON = {
    silt: () => (vaata(tunn.endel), M.jutt([[tunn.endel && tunn.endel, 'see ei olnud nii. sa vandusid MULLE'], [tunn.endel, 'määri mu selg ära, räägin oma versiooni']])),
    paat: () => (vaata(paat), M.jutt([() => paat && G.say(paat.silvi, 'see on nüüd meie mullivann', 2.4), 2.5, () => paat && G.say(paat.elmar, 'aga ta ei mullita. sa lubasid mullid', 2.8), 2.9])),
    kemps: () => (vaata(tunn.paber), M.jutt([[tunn.paber, 'ma nägin kõike. kemmergust, augu kaudu'], [tunn.paber, 'paberit too, siis räägin']])),
    auto: () => (vaata(tunn.ylle), M.jutt([[tunn.ylle, 'auto on nüüd Kiluvõimu peaauhind'], [tunn.ylle, 'tagasi saad siis kui poseerid katusel'], ['P', 'see on minu auto. vist']])),
    king: () => M.jutt([['P', 'KING. seal. koera jalas'], ['habe', 'Virsik ütleb et see on nüüd tema oma'], () => { G.varu.virsik?.haugu(.8); }])
  };

  // ---------- what the witnesses want
  function selg() {
    const e = inim('endel'), x = e.p.x - sin(A) * .75, z = e.p.z - cos(A) * .75; e.ise = 1; e.g.rotation.y = A; sobrad(1);
    M.hold({ x, y: maa(x, z), z, face: A, eye: 1.4, pose: (m, t) => kaed(m, -1.4 + sin(t * 7) * .4, 0, -1.4 - sin(t * 7) * .4, 0), vaade: M.vaade([x - sin(A) * 2.2 + cos(A) * 1.8, maa(x, z) + 1.9, z - cos(A) * 2.2 - sin(A) * 1.8], [e.p.x, e.p.y + 1.1, e.p.z], [70, 50]), out: [x, maa(x, z), z, A] });
    M.vahel({ nimi: 'MÄÄRI SELGA', nupud: ['Määri vasakult', 'Määri paremalt'], mitu: 8, teeb: k => { G.fx('slap'); if (k == .5) G.say(e, 'karvade vahelt ka', 2); }, lopp: () => { M.lase(); sobrad(0); e.ise = 0; K().silt = 1; G.add(20, 'selg läigib, käed ei unusta'); M.jutt([[e, 'nii. sa ei vandunud. sa KOSISID seda silti'], [e, 'silt ütles ei']]); G.save(); } });
  }
  function mullid() {
    const [x, z] = rand(4, vz() - 2.35), y = maa(x, z);
    M.hold({ x, y, z, face: A, eye: 1, pose: (m, t) => { POOS.kapuli(m); m.head.rotation.x = -.5 + sin(t * 3) * .1; }, vaade: M.vaade([x + cos(A) * 3.2, y + 2, z - sin(A) * 3.2], [paat.p.x, paat.p.y, paat.p.z], [74, 52]), out: [x, y, z, A] });
    const v = o().mull || 0; sobrad(1);
    M.noel({ nimi: 'PUHU VETTE MULLE', nupp: 'Puhu', mitu: 7, vaja: 3, laius: .28 + v * .1, teeb(ok) { if (ok) { G.fx('splash'); G.puff(paat.p.clone(), 14, 0xe8f6fa, { sp: .9, up: 1.2, g: -.2, s: .07, life: 1.1 }); G.say(paat.silvi, pick(['oi see jõudis kohale', 'vot see on spaa', 'Elmar, see ei ole sina v']), 1.6); } else G.say(P, pick(['jõin vett', 'see vesi on soe. MIKS see on soe', 'mull läks ninast välja']), 1.8); }, lopp(h, i, ara) { M.lase(); sobrad(0); if (h >= 3 || !ara && v >= 1) { K().paat = 1; G.add(20, h >= 3 ? 'mullivann mullitab, sina mitte' : 'Elmar tegi ise mulle, parem kui sina'); M.jutt([() => G.say(paat.elmar, 'paat jääb meile. vorstid olid head', 2.8), 2.9, () => G.say(paat.silvi, 'sa hüppasid siit auto loosi tegema', 2.8), 2.9]); G.save(); } else o().mull = v + 1; } });
  }
  function katus() {
    const c = opel(), [x, z] = [c.p.x, c.p.z], y = c.p.y + 1.45, v = o().kukk || 0; const [u, w] = fest(-21.8, 7); sobrad(1); if (!G.touch) G.toast('A ja D hoiavad püsti');
    M.hold({ x, y, z, face: A + H / 2, eye: 1.4, pose: (m, t) => { const q = M.nyyd, L = q?.L || 0; m.body.rotation.z = -L * .5; if (q?.tegu == 0) kaed(m, -2.8, .4 + sin(t * 9) * .3, -2.8, -.4 - sin(t * 9) * .3); else if (q?.tegu == 1) { m.torso.rotation.x = 1; m.head.rotation.x = .4; } else kaed(m, 0, 1.2 + L * .4, 0, -1.2 + L * .4); }, vaade: cam => M.vaade([u, y + 1.2, w], [x, y + (cam.aspect < 1 ? .9 : 1), z], [72, 54])(cam, 0), out: [u, maa(u, w), w, A + H / 2] });
    M.tasakaal({ nimi: 'POSEERI KATUSEL', aeg: 14, raskus: .75 - v * .2, kutsed: ['Lehvita', 'Suudle katust'], kutse: i => G.say(tunn.ylle, ['LEHVITA rahvale', 'SUUDLE katust, see müüb'][i], 1.8), valja: 'Roni alla', lopp(t, oige, kukkus, loobus) { M.lase(); sobrad(0); if (loobus) return; if (kukkus && v < 2) { o().kukk = v + 1; G.fx('ow'); G.say(P, pick(['katus oli libe. mina ka', 'selg, palun anna andeks']), 2.4); return; } K().auto = 1; autoVabaks(PARKLA()); G.fx('cash'); G.add(30, kukkus ? 'kukkusid kolm korda, anti kaastundest tagasi' : 'poseerisid auto tagasi'); M.jutt([[tunn.ylle, 'võti. auto on värava taga'], [tunn.ylle, 'pilet oli ainult üks. ja võitis koer'], ['P', 'koer. mis koer']]); G.save(); } });
  }
  const paber = () => { o().paber = 1; G.fx('pick'); const t = [...fest(32.2, 6.5)]; const tiina = { g: { position: G.V(t[0], 0, t[1]) }, p: G.V(t[0], maa(...fest(29.6, 6.5)), t[1]), nimi: 'baarmen Tiina' }; M.jutt([['P', 'paberit. küsimusteta'], () => G.say(tiina, 'üks rull. eile küsisid sa viis', 2.8), 2.9]); G.save(); };
  const annaPaber = () => { K().kemps = 1; G.fx('pick'); G.add(20, 'päästsid võõra tagumiku'); M.jutt([[tunn.paber, 'sa lamasid siin ja ütlesid et auto on turvalises kohas'], [tunn.paber, 'siis näitasid näpuga lavale']]); G.save(); };
  const haara = () => { const n = o().koer || 0; if (n < 2) { o().koer = n + 1; G.fx('ow'); G.varu.virsik?.haugu(.7); G.say(P, ['SEIS. SEE ON MU KING', 'ma maksan. ma anun'][n], 2.4); G.save(); return; } K().king = 1; koerAra(); M.sokk(0); G.fx('big'); G.add(30, 'king tagasi, seest märg'); M.jutt([['P', 'king jalas. see lirtsub'], ['boge', 'see ei ole vesi'], ['kerb', 'auto, paat, king. kaks kolmest on päris hea'], ['vargas', 'mu saiast pole ühtegi pilti. järelikult sõin']]); G.save(); };

  // ---------- the steps
  const uus = () => { G.varu.rahu = G.varu.vait = G.varu.kellSeis = true; G.varu.festival?.muusika(.3); };
  const tiks = (dt, t, id) => {
    sammu = id; const [x, z] = rand(-3, -11); if (!W.on(x, z)) return; M.tick(dt, t); if (kaamera && !M.hoiab) pane();
    auto0 = o().a; if (!K().king) M.sokk(1);
    if (valmis()) { if (!K().auto) autoLaval(); if (!paat) teePaat(); inim('endel'); inim('paber'); inim('ylle'); if (paat) for (const k of ['elmar', 'silvi']) paat[k].g.rotation.z = sin(t * 1.3 + (k == 'silvi')) * .04; }
    if (id == 'king' && !K().king && valmis()) koeraks();
    if (!id || !PILT[id] || F()[id]) return kaardiAra();
    const f = PILT[id], [px, pz] = f.p(); if (kaamera) { if (!lukus) kaamera.face = wrap(kaamera.face - (G.inp?.x || 0) * dt * 1.3); P.face = kaamera.face; }
    if (hypot(P.p.x - px, P.p.z - pz) < 12) { tol += dt; G.varu.festival?.lykka(px, pz, 2); G.varu.festival?.lykka(px + sin(f.a) * 2.8, pz + cos(f.a) * 2.8, 2.4); }
    if (lukus || M.raagib) kaardiAra(); else { kaardil(id, seis(id)); kastKinni(id); }
  };
  const tagasi = l => { const [x, z] = rand(-3, -5); if (!P.sc && hypot(P.p.x - x, P.p.z - z) > 220) { l.unshift(M.op('tagasi', 'Lohise tagasi randa', () => { if (P.car) G.autost(); G.tele(x, z, A); }, 0)); return 1; } };
  const pildiNupud = (l, id) => {
    if (kaamera) { l.unshift(M.op('klops', 'Tee pilt', () => klõps(id)), M.op('poos', 'Vaheta poosi', () => { kaamera.poos = POOSID[(POOSID.indexOf(kaamera.poos) + 1) % POOSID.length]; G.fx('swing'); }), { ...M.op('alla', 'Pane kaamera ära', pane), lopp: 1 }); return; }
    const q = seis(id); if (!P.sc && !P.car && q.d < 2.5) l.unshift(M.op('tosta', 'Tõsta kaamera', tosta, 0));
  };
  const ligi = (x, z, r = 2.2) => !P.sc && !P.car && hypot(P.p.x - x, P.p.z - z) < r, nool = (p, name, h = 2.2) => [p[0], maa(p[0], p[1]) + h, p[1], name];
  // the festival is fenced but for the sea: from outside the arrow goes round to the gate (l5/kohad/parnu_festival.js: fence at x +-36, z -32)
  const fLoc = (x, z) => [(x + 13064) * cos(A) - (z - 117479) * sin(A), (x + 13064) * sin(A) + (z - 117479) * cos(A)], sees = ([x, z]) => abs(x) < 36 && z > -32;
  const varavast = q => { if (!q || !sees(fLoc(q[0], q[2]))) return q; const [x, z] = fLoc(P.p.x, P.p.z); if (sees([x, z])) return q; return nool(abs(x) > 36 && z > -33.5 ? fest(x > 0 ? 38.5 : -38.5, -34.5) : abs(x) > 1.6 || z < -35.5 ? fest(0, -34) : fest(0, -29), 'värav'); };
  const samm = (id, q) => ({
    id, todo: () => !F()[id] ? q.leia : q.todo() /* the words do not change with the phone up: new words open the box, over the card */,
    mark: () => M.nyyd ? null /* the chip of the arrow would lie over the game */ : varavast(!F()[id] ? nool(PILT[id].p(), 'pildi koht') : q.mark()),
    start() { uus(); tol = 0; lukus = 0; G.say(P, q.alguses, 2.8); }, cont() { uus(); pane(); tol = 0; lukus = 0; M.pime(0, '', true); },
    ok: () => !!K()[id] && !M.raagib && !M.nyyd, tick: (dt, t) => tiks(dt, t, id),
    opts(l) { if (M.opts(l) || lukus) return; if (M.raagib) return; if (tagasi(l) || K()[id]) return; if (!F()[id]) return pildiNupud(l, id); q.opts(l); }
  });
  let pikali = 0;
  const voodi = () => { const [x, z] = rand(0, 6), y = maa(x, z); M.hold({ x, y, z, face: A, eye: .5, pose: M.lamab, vaade: M.vaade([x + sin(A) * 2.6, y + 3.2, z + cos(A) * 2.6], [x - sin(A) * .2, y, z - cos(A) * .2], [70, 50]), out: [x, y, z, A] }); pikali = 1; };
  const arkamine = {
    id: 'arkamine', todo: () => !o().yles ? 'sa lamad Pärnu rannas. aja end püsti' : 'vaata eilseid pilte. mälu pole, telefon mäletab',
    mark: () => M.nyyd ? null : nool(rand(0, 6), 'pildid', 1.8),
    start() { const c = opel(); o().a = c ? [c.p.x, c.p.z, c.face] : null; auto0 = o().a; uus(); G.varu.magas = 1; G.kell = 7.7; M.pime(1, 'pärnu. hommik. kahjuks', true); M.siis(2.2, () => M.pime(0)); if (!P.car) { const [x, z] = rand(0, 6); G.tele(x, z, A); voodi(); } M.siis(3, () => G.say(P, 'mul on üks king. ja liiv kohas kuhu liiv ei käi', 3.2)); },
    cont() { auto0 = o().a; uus(); M.pime(0, '', true); pikali = 0; }, ok: () => !!o().tel && !M.nyyd && !M.raagib, tick: (dt, t) => tiks(dt, t),
    opts(l) {
      if (M.opts(l)) return; if (tagasi(l)) return;
      if (!o().yles) { l.push(M.op('yles', 'Aja end püsti', () => { o().yles = 1; pikali = 0; M.lase(); G.fx('ow'); M.jutt([['P', 'kus auto on'], ['habe', 'kus paat on'], ['vargas', 'kus su king on, jorr'], ['kerb', 'telefonis on pilte. ma ei taha vaadata']]); G.save(); }, pikali && M.hoiab ? 1 : 0)); return; }
      if (!P.sc && !P.car && !M.raagib) l.unshift(M.op('telefon', 'Vaata eilseid pilte', () => M.telefon([{ t: '5 pilti eilsest. ühtegi ei mäleta', d: pilt('silt'), kell: PILT.silt.kell }, { t: 'seisa samas kohas, samas poosis, siis meenub', d: pilt('auto'), kell: PILT.auto.kell }], () => { o().tel = 1; G.save(); }), 0));
    }
  };
  const sammud = [arkamine,
    samm('silt', { leia: 'esimene pilt: rannasildi juures. tee samasugune', alguses: 'see silt on kuskil siinsamas', todo: () => 'onu Endel tahab et sa määriks ta selga', mark: () => nool(TUNN.endel().p, 'onu Endel'), opts: l => { const e = inim('endel'); if (ligi(e.p.x, e.p.z, 2.4)) l.unshift(M.op('maari', 'Määri Endli selg', selg, 0)); } }),
    samm('paat', { leia: 'teine pilt: veepiiril, meri selja taga', alguses: 'järgmine pilt on märg', todo: () => 'pensionärid tahavad mulle. puhu', mark: () => nool(rand(4, vz() - 2.4), 'mullivann', 1.8), opts: l => { const [x, z] = rand(4, vz() - 2); if (paat && ligi(x, z, 3)) l.unshift(M.op('mull', 'Põlvita ja puhu', mullid, 0)); } }),
    samm('kemps', { leia: 'kolmas pilt: festivalil, sinised kemmergud selja taga', alguses: 'haisu järgi leian selle koha', todo: () => o().paber ? 'vii paber mehele kemmergu juurde' : 'too mehele paberit. küsi mere poolsest baarist', mark: () => o().paber ? nool(TUNN.paber().p, 'mees kemmergust') : nool(fest(29.4, 6.5), 'baar'), opts: l => { if (!o().paber) { const [x, z] = fest(29.4, 6.5); if (ligi(x, z, 2.6)) l.unshift(M.op('paber', 'Virise Tiinalt paber', paber, 0)); } else { const p = inim('paber').p; if (ligi(p.x, p.z, 2.4)) l.unshift(M.op('anna', 'Anna paber', annaPaber, 0)); } } }),
    samm('auto', { leia: 'neljas pilt: lava ees. seal laval on midagi tuttavat', alguses: 'AUTO ON LAVAL', todo: () => 'poseeri katusel, muidu auto jääb Kiluvõimule', mark: () => nool(TUNN.ylle().p, 'Ülle'), opts: l => { const p = inim('ylle').p; if (opel()?.oma && ligi(p.x, p.z, 2.6)) l.unshift(M.op('katus', 'Roni auto katusele', katus, 0)); } }),
    samm('king', { leia: 'viimane pilt: saiavankri ees. ja su king', alguses: 'sellel pildil on koer. ja king', todo: () => `püüa koer kinni ja võta king ära (${o().koer || 0}/3)`, mark: () => nool(koerKus(), 'king', 1.2), opts: l => { const [x, z] = koerKus(), d = G.varu.virsik?.o; if (ligi(x, z, 2.2) && (!d || hypot(d.p.x - x, d.p.z - z) < .8)) l.unshift(M.op('haara' + (o().koer || 0), ['Haara kingast', 'Viska end koerale järele', 'Paku koerale sokki'][o().koer || 0], haara, 0)); } })];
  G.varu.parnu_hommik = { seis: () => { const id = lukus ? null : sammu; return PILT[id] && !F()[id] ? { ...seis(id), üles: !!kaamera, tahab: PILT[id].poos } : null; } };
  return {
    id: 'parnu_hommik', nimi: 'Kus on auto, paat ja üks king', sammud,
    lopp() { kaamera = null; lukus = 0; kaardiAra(); M.kinni(); for (const k in tunn) delete tunn[k]; paadiAra(); koerAra(); const c = opel(); if (c?.oma) autoVabaks(auto0 || PARKLA()); G.varu.festival?.muusika(1); G.varu.rahu = G.varu.vait = G.varu.kellSeis = false; delete G.varu.parnu_hommik; }
  };
});
