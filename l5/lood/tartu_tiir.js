// "Koiduvõidujooks": a bet against the sunrise. Five proofs (the Möku spoon under the barman's nose, a chalk hand on a friend at Veeriku, a bathrobe belt unwound off a Duo neighbour, a sausage thrown over a dog, the fountain photo), then Kerb on somebody's back over the arch of Kaarsild.
// S.lugu.o: { aeg, kihl, lus, kriit: kuivanud 0..3, kj, jalg: kelle seljas, voo: turns done, voo_v, vorst: 0|1|2, visked, foto, selg, n: kukkumisi, vees: [x, z], tipp, paike, voit, kokku, all }
Lugu(G => {
  const { T, W, P, V, mat, mesh, scene, clamp, wrap, pick, op, toast, add, puff } = G, M = Samm.lovi_mang(G), say = M.say, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot, atan2 } = Math;
  const o = () => G.S.lugu?.o || {}, NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' }, muud = () => Object.keys(NIMI).filter(k => k != G.who), F_ = id => G.ALL[id];
  const vaba = () => !M.nyyd && !M.raagib && !P.sc, ALA = { habe: 'Torjale', boge: 'Bogele', vargas: 'Alxile', euro: 'Kakile', kerb: 'Kerbile' };
  const raam = (x, z, a) => (lx, lz) => [x + lx * cos(a) + lz * sin(a), z - lx * sin(a) + lz * cos(a)];
  const PL = raam(117211.3, 113700.7, 2.048), DUO = raam(117064.5, 113371.1, .436), SILD = raam(117421, 113615, 2.034), SA = 2.034;
  const maa = (x, z, y) => W.support(x, z, y ?? W.ground(x, z) + 1.5), nool = (x, z, nimi, h = 2.2) => [x, maa(x, z) + h, z, nimi];
  const ligi = (x, z, r) => hypot(P.p.x - x, P.p.z - z) < r, toas = id => G.kus?.sees?.id == id;
  const asjad = new Set(), lisa = g => { scene.add(g); asjad.add(g); return g; }, ara = g => { if (g) { g.removeFromParent(); asjad.delete(g); } return null; };
  const kast = (g, w, h, d, c, x, y, z) => mesh(new T.BoxGeometry(w, h, d), mat(c), x, y, z, g);
  // somebody of the crew somewhere in a pose, put there again every frame
  const sea = (id, x, y, z, face, pose) => M.laval(F_(id), { x, y, z, face, pose });
  const sobrad = l => { for (const id of l) M.vabaks(F_(id)); };

  // ---------- the night runs out by itself: 1.00 at the fountain, the sun is up eleven minutes later
  const HAWN = 660, ooKell = () => 1 + min(6.1, (o().aeg || 0) * 5.6 / HAWN);
  let el = null, koer = null, naaber = null, vyo = null, vorstiM = null, vend = null, jalgM = null, lend = null, ujub = 0, kaik = 0, liug = 0, foto = null, silm = null, hoidis = 0, tombas = 0;
  const tiks = (dt, t) => { M.tick(dt, t); const q = o(); if (!q.kihl) return; if (!q.paike && !koit) { q.aeg = (q.aeg || 0) + dt; G.varu.kellSeis = true; const k = ooKell(); if (abs(G.kell - k) > .004) G.kell = k; if (!q.hil && q.aeg > HAWN) { q.hil = 1; toast('taevas läheb heledaks. kihlvedu on läbi, uhkus mitte', 'bad'); } } if (q.jalg) kasi(); };
  const soida = (l, x, z, nimi, a = 0) => { if (!P.sc && !(P.car && ligi(x, z, 25)) && !ligi(x, z, 70)) l.push(op('soida', nimi, () => G.kiirsoit(x, z, a)?.then(() => { if (P.car) G.autost(); }))); };
  // a mini game's buttons; the one that leaves it stands apart
  const mang = l => { if (!M.opts(l)) return false; for (const q of l) if (/^(Aitab küll|Lase käed|Roni tagasi)/.test(q.label)) q.lopp = 1; return true; };
  const jarg = (n, x) => `tõend ${n}/5: ${x}`;

  // ---------- 0. the bet, at the fountain
  const PURSK = PL(0, 5);
  const kihlvedu = {
    id: 'kihlvedu', todo: () => M.raagib ? 'kuula tingimusi' : 'löö Gregiga purskkaevu ääres käed', mark: () => nool(...PURSK, 'KIHLVEDU'),
    start() { G.varu.rahu = true; }, cont() { this.start(); }, tick: tiks,
    opts(l) { if (M.opts(l)) return; soida(l, ...PURSK, 'Sõida Raekoja platsile'); if (vaba() && !o().kihl && ligi(...PURSK, 7)) l.unshift(op('kihl', 'Kuula Gregi tingimusi', () => M.jutt([['geg', 'te ei jõua päikesetõusuks ühtegi asja valmis'], ['P', 'me oleme Tartus. siin ei tõuse midagi enne lõunat'], ['geg', 'viis tõendit ja siis üle Kaarsilla kaare. enne päikest'], ['boge', 'meditsiiniliselt on see lollus'], ['geg', 'Möku lusikas, kriidikäsi, hommikumantli vöö, vorst koerast mööda, purskkaevu pilt'], ['vargas', 'mis kurat, see on ju tööpäev'], ['geg', 'kaotaja sööb ära, mida koer on lakkunud'], ['habe', 'PITS peale ja läheb'], ['euro', 'ma panen selle kirja. lepinguna']], () => { o().kihl = 1; o().aeg = 0; G.S.drunk = max(G.S.drunk, 34); G.fx('cash'); toast('KELL JOOKSEB. päike tuleb', 'huge'); G.save(); }))); },
    ok: () => !!o().kihl && !M.raagib
  };

  // a game inside a room has its own eye: the man out of the way, the camera past him at what matters
  const kinniTodo = () => document.getElementById('todo')?.classList.remove('open');
  const silmad = (cam0, siht, x, z, face, pose) => kinniTodo() || M.hold({ x, y: P.p.y, z, face, pose, vaade: M.vaade(cam0, siht, [70, 48]) });
  let kitsas = null; const tubaTagasi = () => { if (kitsas) { kitsas[0].kitsas = kitsas[1]; kitsas = null; } };
  const vabaSilm = () => { if (M.hoiab && !M.nyyd && !M.raagib) M.lase(); if (!M.hoiab) tubaTagasi(); };

  // ---------- 1. the spoon: take it while Ülo does not look
  const MOKU = [117137.3, 113481.4], moku = () => toas('tartu_moku') && G.varu.tartu_moku, mk = (x, z) => G.koht(moku().K, x, z, 0);
  function hiili() {
    if (!moku()) return;
    let p = 0, faas = 'selg', kell = 2.4, vahel = 0; const vaja = () => (o().vah || 0) >= 3 ? 3 : 6;
    { const K = W.tuba?.K; if (K?.kitsas) { kitsas = [K, K.kitsas]; K.kitsas = null; } const e = mk(-2.4, -6.75), v = mk(-3.3, -8.85), y = W.tuba.y; /* in front of the vault rib, not behind it */ silmad([e.x, y + 1.85, e.z], [v.x, y + 1.25, v.z], P.p.x, P.p.z, P.face, m => { m.g.visible = false; }); }
    M.alusta({ nimi: 'hiili', joon: 1, get naeb() { return faas == 'naeb'; }, get p() { return p; }, tick(dt) {
      const k = (o().vah || 0) >= 3 ? 1.5 : 1, a = moku(); if (!a) return M.lopp(); vahel -= dt;
      if ((kell -= dt) <= 0) { if (faas == 'selg') { faas = 'kohe'; kell = .9 * k; } else if (faas == 'kohe') { faas = 'naeb'; kell = 1.4 + Math.random(); } else { faas = 'selg'; kell = (2 + Math.random() * 1.4) * k; } }
      a.baar.g.rotation.y = faas == 'naeb' ? 0 : faas == 'kohe' ? PI / 2 : PI;
      const g = document.getElementById('lmP')?.getContext('2d'); if (!g) return; const t = (s, y, px, c) => { g.font = `400 ${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, 180, y); };
      g.clearRect(0, 0, 360, 170); g.fillStyle = faas == 'naeb' ? '#7a1f17ee' : faas == 'kohe' ? '#8a6a10ee' : '#241811ee'; g.fillRect(0, 0, 360, 170); t(faas == 'naeb' ? 'ÜLO VAATAB. KUJU' : faas == 'kohe' ? 'ta hakkab keerama' : 'Ülo puhub klaasi', 48, 26, '#ffd23f'); g.fillStyle = '#5b4a3a'; g.fillRect(24, 80, 312, 20); g.fillStyle = '#c8ccd4'; g.fillRect(24, 80, 312 * p / vaja(), 20); g.beginPath(); g.ellipse(24 + 312 * p / vaja(), 90, 14, 19, 0, 0, 7); g.fill(); t('nihuta lusikat ainult siis kui selg on ees', 146, 14, '#fff6df');
    }, nupud: () => [['Nihuta lusikat', () => { if (vahel > 0) return; vahel = .35; const a = moku(); if (!a) return; if (faas == 'naeb') { p = 0; o().vah = (o().vah || 0) + 1; G.fx('boing'); say(a.baar, pick(['PANE KÄSI TAGASI', 'ma näen sind. ma näen kahte sind', 'see lusikas on vanem kui su diplom']), 2.2); if (o().vah >= 5) { M.lopp(); say(a.baar, 'jumal küll. võta ja mine', 2.4); saadud(); } G.save(); return; } G.fx('pick'); if (++p >= vaja()) { M.lopp(); saadud(); } }], ['Aitab küll', () => M.lopp()]] });
  }
  function saadud() { const a = moku(); o().lus = 1; a?.vota(1); if (a) a.baar.g.rotation.y = 0; G.fx('cash'); add(60, 'varastasid peldiku võtme ausalt'); M.jutt([['P', 'lusikas on käes. võti ka'], ['geg', 'võti on päris. ära lusikat suhu pane'], ['vargas', 'sellega saab saia süüa']]); G.save(); }
  const lusikas = {
    id: 'lusikas', todo: () => M.nyyd ? 'nihuta ainult siis, kui Ülo ei vaata' : !moku() ? jarg(1, 'mine Mökusse') : jarg(1, 'peldiku võtmega suur lusikas on leti taga'),
    mark() { if (!moku()) return [MOKU[0], maa(...MOKU) + 2.4, MOKU[1], 'Möku']; const c = mk(-2.1, -7.3); return [c.x, c.y + 1.9, c.z, 'LUSIKAS']; },
    start() { if (G.varu.tartu_moku) G.varu.tartu_moku.lugu = true; }, cont() { }, tick(dt, t) { tiks(dt, t); vabaSilm(); const a = moku(); if (a) { a.lugu = true; if (o().lus) a.vota(1); } },
    opts(l) { if (mang(l)) return; if (!moku()) return soida(l, MOKU[0], MOKU[1] + 6, 'Sõida Möku juurde'); const c = mk(-2.1, -7.3); if (vaba() && !o().lus && ligi(c.x, c.z, 1.6)) l.unshift(op('lusikas', 'Küsi lusikat tõendiks', () => { say(moku().baar, 'tõendiks ei anna. kui näen, siis ei anna', 2.6); M.jutt([['geg', 'aga kui ta ei näe, on see tõend']], hiili); })); },
    ok: () => !!o().lus && !M.raagib && !M.nyyd
  };

  // ---------- 2. a chalk hand, on somebody
  const VEER = [115489.3, 114355.5], veer = () => toas('tartu_veeriku') && G.varu.veeriku, sihtm = () => o().kj ||= muud()[1];
  const kasi = () => { const q = o().jalg, m = G.ALL[q]?.m; if (!m || jalgM?.parent === m.body) return; ara(jalgM); const g = jalgM = new T.Group(), v = new T.MeshBasicMaterial({ color: 0xf4f2ea }); mesh(new T.BoxGeometry(.13, .15, .012), v, 0, 0, 0, g); for (let i = 0; i < 4; i++) mesh(new T.BoxGeometry(.026, .11, .012), v, -.052 + i * .035, .135 - abs(i - 1.5) * .012, 0, g); mesh(new T.BoxGeometry(.028, .085, .012), v, .095, .03, 0, g).rotation.z = -.8; g.position.set(.02, 1.18, -.245); g.scale.setScalar(1.9); m.body.add(g); asjad.add(g); };
  const lajata = () => { const id = sihtm(), v = veer(); if (v) { const c = v.tee(-.9, -2.7), e = v.tee(.75, -1.7), s = v.tee(0, -3.4); silmad([e.x, e.y + 1.75, e.z], [s.x, s.y + 1.2, s.z], c.x, c.z, atan2(s.x - c.x, s.z - c.z), (m, t) => { G.pose(m, t, 0); m.armR.rotation.set(-2.3, 0, -.25); }); } M.noel({ nimi: 'LAJATA ' + ALA[id].toUpperCase() + ' SELGA', nupp: 'LAJATA', mitu: 1, laius: .26 + (o().mooda || 0) * .2, kiirus: .9, valja: 'Pühi käsi', lopp(h, n, katki) { if (katki) { o().kriit = 0; return; } const v = veer(); if (!h && (o().mooda || 0) < 2) { o().mooda = (o().mooda || 0) + 1; o().kriit = 0; G.fx('swing'); toast('pool kätt ja õhku. kasta uuesti', 'bad'); say(id, 'sa lõid mind vist armastusega', 2.2); return; } G.fx('hit'); if (v) { const c = v.tee(0, -3.4); puff(V(c.x, c.y + 1.3, c.z), 18, 0xffffff, { sp: 1, up: .6, s: .035, life: .9, g: 1, grow: 1.3 }); } o().jalg = id; add(60, 'jätsid sõbrale kriidist allkirja'); M.jutt([[id, 'AI. kopsud liikusid kohalt'], ['geg', 'viis sõrme, kontrollitud. tõend kõnnib ise kaasa'], ['P', 'ära pese enne koitu']]); G.save(); } }); };
  const kriit = {
    id: 'kriit', todo: () => M.nyyd ? 'vajuta rohelises' : o().jalg ? 'imetle oma kätetööd' : !veer() ? jarg(2, 'kriidist käejälg Veeriku Gymist') : (o().kriit || 0) < 3 ? jarg(2, `pane käele kriiti, ${o().kriit || 0}/3`) : jarg(2, `${NIMI[sihtm()]} näitab selga. LAJATA`),
    mark() { if (!veer()) return [VEER[0], maa(...VEER) + 2.4, VEER[1], 'Veeriku Gym']; const c = (o().kriit || 0) < 3 ? veer().tee(-1.7, -4) : veer().tee(.1, -2.5); return [c.x, c.y + 1.7, c.z, (o().kriit || 0) < 3 ? 'KRIIT' : 'SELG']; },
    start() { o().kriit ||= 0; sihtm(); }, cont() { this.start(); },
    tick(dt, t) { tiks(dt, t); vabaSilm(); const v = veer(), id = sihtm(); if (!v) return M.vabaks(F_(id)); if (!o().jalg) { const c = v.tee(.1, -3.4, PI); sea(id, c.x, c.y, c.z, c.face, (m, t) => { m.torso.rotation.x = .12; m.armR.rotation.z = -.5 - sin(t * 2) * .05; m.armL.rotation.z = .5; }); } else if (!M.raagib) M.vabaks(F_(id)); },
    opts(l) {
      if (M.opts(l)) return; const v = veer(); if (!v) return soida(l, VEER[0] + 6, VEER[1], 'Sõida Veeriku Gymi'); if (!vaba() || o().jalg) return; const k = v.tee(-1.7, -4), s = v.tee(.1, -2.5);
      if ((o().kriit || 0) < 3) { if (ligi(k.x, k.z, 1.4)) l.unshift(op('kasta', 'Pane kriiti' /* the gym's own words, so its own button of the same name stays away */, () => { o().kriit = (o().kriit || 0) + 1; G.fx('pick'); const q = v.tee(-1.7, -4.6); puff(V(q.x, q.y + 1, q.z), 22, 0xffffff, { sp: 1.1, up: 1.2, s: .07, life: 1.2, g: 1, grow: 1.4 }); say(P, ['üks kiht', 'nüüd küünarnukini', 'ma olen jahu'][o().kriit - 1], 1.8); G.save(); })); }
      else if (ligi(s.x, s.z, 1.5)) l.unshift(op('lajata', `Lajata ${ALA[sihtm()]} käsi selga`, lajata));
    },
    ok: () => !!o().jalg && !M.raagib && !M.nyyd
  };

  // ---------- 3. the belt: walk round the man until it is off him
  const NA = DUO(0, 4.2), TIIR = 4 * PI;
  const naaberT = () => { if (naaber && M.rahvas.includes(naaber)) return; naaber = M.inimene({ x: NA[0], z: NA[1], a: .436, nimi: 'naaber Uudo', look: { age: 52, top: 0xe8e4da, pyksid: 0xe8e4da, hair: 0x9a8a70, hairStyle: 'short', belly: .8, stache: true } }); naaber.ise = true; const g = naaber.g; helenda(g, .5); vyo = new T.Group(); const r = mesh(new T.TorusGeometry(.19, .032, 6, 18), mat(0xb0262a), 0, .93, 0, vyo); r.rotation.x = H2; r.scale.set(1.12, .9, 1); kast(vyo, .06, .26, .03, 0xb0262a, .07, .8, .19); helenda(vyo, .6); g.add(vyo); };
  // at four in the night a dark street swallows a man: what has to be seen gives a little light of its own
  const helenda = (g, k) => g.traverse(q => { if (!q.isMesh || !q.material?.emissive) return; const m = q.material = q.material.clone(); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${k.toFixed(2)};`); }; m.customProgramCacheKey = () => 'ttH' + k; });
  let pael = null;
  const paelT = () => { pael ||= lisa(mesh(new T.BoxGeometry(.05, .035, 1), new T.MeshBasicMaterial({ color: 0xc8323a }), 0, 0, 0)); const y = naaber.p.y + .82, a = V(naaber.p.x, y, naaber.p.z), b = V(P.p.x, P.p.y + .85, P.p.z), d = b.distanceTo(a); pael.position.lerpVectors(a, b, .5); pael.scale.z = max(.1, d); pael.lookAt(b); };
  let ennA = null;
  const vabastaVoo = () => { o().voo_v = 1; o().voo = TIIR; hoidis = 0; pael = ara(pael); if (vyo) vyo.visible = false; G.fx('swing'); add(70, 'kerisid naabri hommikumantli vöö lahti'); if (naaber) { const c = DUO(1.5, 7); silmad([c[0], naaber.p.y + 1.9, c[1]], [naaber.p.x, naaber.p.y + 1.1, naaber.p.z], P.p.x, P.p.z, P.face, m => { m.g.visible = false; }); } M.jutt([['P', 'käes. ära lahti lase'], ['geg', 'vöö on vöö. tõend'], () => say(naaber, 'ÄRGE VAADAKE. mul on all ainult põhimõtted', 2.8), 3, () => say(naaber, 'tooge vähemalt puhtana tagasi', 2.4)]); G.save(); };
  const voo = {
    id: 'voo', todo: () => o().voo_v ? 'kuula, mis tal öelda on' : !naaber ? jarg(3, 'hommikumantli vöö Duo loftidest') : !hoidis ? jarg(3, 'haara naabri vööst kinni') : jarg(3, `käi ümber tema, vöö kerib lahti, ${min(2, Math.floor((o().voo || 0) / (2 * PI)))}/2 tiiru`),
    mark() { if (!hoidis || !naaber) { const q = DUO(1.3, 5.1); return [q[0], maa(...q) + 2.4, q[1], naaber ? 'VÖÖ' : 'DUO']; } /* in front of him, not inside him */ const a = atan2(P.p.x - NA[0], P.p.z - NA[1]) + (o().kn < 0 ? -1 : 1); /* on the way he has begun */ return nool(NA[0] + sin(a) * 1.7, NA[1] + cos(a) * 1.7, 'TIIRUTA', 1.2); },
    start() { hoidis = 0; tombas = 0; ennA = null; o().voo ||= 0; }, cont() { this.start(); },
    tick(dt, t) {
      tiks(dt, t); vabaSilm(); if (o().voo_v || W.tuba) return; if (!ligi(...NA, 45)) { if (naaber) { M.rahvasAra(naaber); naaber = null; } hoidis = 0; pael = ara(pael); return; } naaberT(); naaber.p.y = maa(...NA); if (!hoidis) return; const d = hypot(P.p.x - NA[0], P.p.z - NA[1]);
      if (d > 4.2) { hoidis = 0; pael = ara(pael); toast('vöö libises käest. tema püsib veel koos', 'bad'); return; }
      const a = atan2(P.p.x - NA[0], P.p.z - NA[1]); tombas += dt; if (ennA != null && d > .5) { const k = wrap(a - ennA); const q = o(), e = q.voo; q.kn = (q.kn || 0) + k; q.voo = abs(q.kn); /* either way round, back unwinds */ naaber.g.rotation.y += k; if (Math.floor(e / PI) < Math.floor(q.voo / PI)) { G.fx('swing'); say(naaber, pick(['oi. maailm keerleb', 'mis te teete, mul on kohv pliidil', 'ma helistan ühistule', 'see on mu ainus vöö', 'ma olen nagu vurr']), 2); } } ennA = a; paelT(); if (o().voo >= TIIR) vabastaVoo();
    },
    opts(l) { if (M.opts(l)) return; soida(l, 117072.4, 113402.8, 'Sõida Duo juurde'); if (W.tuba) return; if (!vaba() || o().voo_v || !naaber) return; if (!hoidis && ligi(...NA, 2.6)) l.unshift(op('vyo', 'Haara vööotsast', () => { hoidis = 1; tombas = 0; ennA = null; G.fx('pick'); say(naaber, 'ma tulin ainult prügi viima', 2.4); })); else if (hoidis && tombas > 25) l.unshift(op('sikuta', 'Sikuta lihtsalt kõvasti', vabastaVoo)); },
    ok: () => !!o().voo_v && !M.raagib
  };

  // ---------- 4. the sausage and the dog
  const LETT = PL(5, 21.5), MULL = () => [PL(-2.8, 16.5), PL(2.8, 13)];
  const koeraKuju = () => { const g = new T.Group(), c = 0xb8753a, t = 0x5a3820; g.scale.setScalar(1.9); kast(g, .24, .24, .52, c, 0, .34, 0); kast(g, .2, .19, .2, c, 0, .53, .32); kast(g, .11, .09, .13, t, 0, .5, .46); kast(g, .05, .04, .02, 0x14100c, 0, .53, .53); for (const s of [-1, 1]) { kast(g, .06, .16, .09, t, s * .13, .55, .3); kast(g, .03, .03, .02, 0x14100c, s * .05, .58, .43); } const saba = kast(g, .06, .06, .26, t, 0, .48, -.34); saba.rotation.x = .9; const j = [[-.08, .18], [.08, .18], [-.08, -.18], [.08, -.18]].map(([x, z]) => kast(g, .07, .24, .07, t, x, .12, z)); g.userData = { j, saba }; return g; };
  const vorstKuju = () => { const g = new T.Group(), a = mesh(new T.CylinderGeometry(.05, .05, .34, 8), mat(0xb0442a), 0, 0, 0, g); a.rotation.z = H2; for (const s of [-1, 1]) mesh(new T.SphereGeometry(.05, 7, 5), mat(0x9a3a22), s * .17, 0, 0, g); return g; };
  const MURI_KOHT = () => PL(-1.3, 12), VISKE = PL(.8, 20.5), ONU = PL(3.9, 20.6);
  // the throwing is watched from the side of the square, so that the dog and all three are in the picture
  let korvale = false, karu = null;
  const nupudSelged = on => { if (on && !document.getElementById('ttS')) { const q = document.createElement('style'); q.id = 'ttS'; q.textContent = 'body.ttK #use button:not(.jahtub):not(.lopp){background:#fff6df!important;color:#241a12!important;text-shadow:none!important}'; document.head.append(q); } document.body.classList.toggle('ttK', on); };
  const vaatepilt = () => { kinniTodo(); const [x, z] = VISKE, e = PL(.6, 26), s = PL(.8, 17.2), y = maa(x, z); M.hold({ x, y, z, face: atan2(s[0] - x, s[1] - z), pose: m => { G.pose(m, G.t, 0); if (koer?.kes == 'P') { m.armR.rotation.set(-2.6, 0, 0); m.armL.rotation.z = .9; } else m.armR.rotation.x = m.armL.rotation.x = -.9; }, vaade: M.vaade([e[0], y + 9, e[1]], [s[0], y, s[1]], [68, 56]) }, { out: [x, y, z, G.cv.yaw] }); };
  const hoidja = id => id == 'P' ? [P.p.x, P.p.z, P.p.y] : [F_(id).p.x, F_(id).p.z, F_(id).p.y];
  const nupuga = () => { const q = muud(); return [q[0], q[1]]; };
  function visata(id) {
    const q = koer; if (!q || q.lend) return; const h = hoidja(q.kes), d = hypot(q.x - h[0], q.z - h[1]), aken = (o().puri || 0) >= 3 ? 4.6 : 3.2;
    if (d > aken) { G.fx('boing'); toast('liiga vara. ta nägi ära, kuhu see läheb', 'bad'); return viga(); }
    G.fx('swing'); q.lend = { a: V(h[0], h[2] + 1.3, h[1]), id, t: 0 }; q.paus = .9;
  }
  function viga() { const q = koer; o().puri = (o().puri || 0) + 1; o().visked = 0; q.kes = 'P'; q.lend = null; const [x, z] = MURI_KOHT(); q.x = x; q.z = z; q.paus = 2.6; say(P, pick(['ta lakkus seda', 'anna siia, see on tõend mitte lõuna', 'nüüd on sellel koera maitse', 'vorst on veel terve. enamvähem']), 2.2); if (o().puri >= 5) { o().visked = 5; toast('Nässu leidis maast kebabi ja unustas teid', 'huge'); } G.save(); }
  function koerTick(dt, t) {
    const q = koer, g = q.g, magab = o().visked >= 5; let lahku = 0;
    if (!magab) {
      const h = hoidja(q.kes), dx = h[0] - q.x, dz = h[1] - q.z, d = hypot(dx, dz); if (q.paus > 0) q.paus -= dt; else if (!q.lend) { if (korvale) { } else if (d < .55) { G.fx('hit'); toast('Nässu sai hambad taha', 'bad'); viga(); } else { const v = (o().puri || 0) >= 3 ? 1.9 : 2.7; q.x += dx / d * v * dt; q.z += dz / d * v * dt; lahku = 1; } }
      g.rotation.y = atan2(dx, dz);
    }
    g.position.set(q.x, maa(q.x, q.z) + (magab ? -.14 : lahku ? abs(sin(t * 11)) * .09 : 0), q.z); g.userData.j.forEach((j, i) => j.rotation.x = lahku ? sin(t * 14 + (i % 3 ? PI : 0)) * .7 : magab ? 1.4 : 0); g.userData.saba.rotation.y = sin(t * (magab ? 1 : 9)) * .5;
    if (q.lend) { const L = q.lend; L.t += dt / .7; const h = hoidja(L.id), k = min(1, L.t); vorstiM.position.set(L.a.x + (h[0] - L.a.x) * k, L.a.y + (h[2] + 1.2 - L.a.y) * k + sin(PI * k) * 1.6, L.a.z + (h[1] - L.a.z) * k); vorstiM.rotation.set(k * 9, k * 4, 0); if (k >= 1) { q.kes = L.id; q.lend = null; o().visked = (o().visked || 0) + 1; G.fx('pick'); if (o().visked >= 5) { q.kes = 'P'; add(70, 'koer jäi vorstist ilma'); M.jutt([['geg', 'Nässu loobus. ma pole teda kunagi loobumas näinud'], ['P', 'vii purskkaevuni ja tõend on käes'], ['vargas', 'see sai tuleb pärast minule']]); } else if (L.id != 'P') say(L.id, pick(['MUL ON', 'miks mina', 'ta vaatab mulle otsa', 'kuum ja rasvane', 'kohe visake edasi öelge']), 1.6); G.save(); } }
    else { const h = hoidja(q.kes), f = q.kes == 'P' ? P.face : F_(q.kes).face || 0; vorstiM.position.set(h[0] + sin(f) * .35, h[2] + 1.15, h[1] + cos(f) * .35); vorstiM.rotation.set(0, f, 0); }
  }
  // what one step put on the street goes when the next one begins
  const puhas = () => { tubaTagasi(); nupudSelged(false); if (koer) ara(koer.g); koer = null; korvale = false; karu = ara(karu); vorstiM = ara(vorstiM); pael = ara(pael); silm = ara(silm); vend = naaber = null; M.rahvasAra(); sobrad([...muud(), 'geg']); };
  const vorst = {
    id: 'vorst', todo: () => !o().ost ? jarg(4, 'osta platsi otsast öine vorst') : (o().visked || 0) < 5 ? jarg(4, `loobi vorsti üle koera, ${o().visked || 0}/5. viska siis, kui ta on kohe kohal`) : jarg(4, 'vii vorst purskkaevu juurde'),
    mark: () => !o().ost ? nool(...ONU, 'VORSTIONU') : (o().visked || 0) < 5 ? (koer ? [koer.x, maa(koer.x, koer.z) + 1.4, koer.z, 'NÄSSU'] : nool(...LETT, 'NÄSSU')) : nool(...PURSK, 'PURSKKAEV'),
    start() { koer = null; korvale = false; }, cont() { this.start(); },
    tick(dt, t) {
      tiks(dt, t); if (W.tuba || !ligi(...LETT, 90)) return; if (!karu) { karu = lisa(new T.Group()); const y = maa(...LETT); kast(karu, 1.3, .9, .7, 0xc2413a, 0, .55, 0); kast(karu, 1.45, .08, .85, 0xffd23f, 0, 2.05, 0); for (const k of [-.62, .62]) kast(karu, .05, 1.1, .05, 0x3a3a40, k, 1.5, 0); for (const k of [-.45, .45]) { const w = mesh(new T.CylinderGeometry(.18, .18, .08, 10), mat(0x1c1c20), k, .18, .38, karu); w.rotation.x = H2; } for (let i = 0; i < 4; i++) kast(karu, .22, .07, .07, 0xb0442a, -.4 + i * .27, 1.04, .1); helenda(karu, .55); karu.position.set(LETT[0], y, LETT[1]); karu.rotation.y = atan2(ONU[0] - LETT[0], ONU[1] - LETT[1]); }
      if (vend && !M.rahvas.includes(vend)) vend = null; if (!vend) { const b = PL(5.2, 22.6); vend = M.inimene({ x: b[0], z: b[1], a: -1.1, nimi: 'vorstionu Kalle', look: { age: 61, top: 0xd8d4c8, stache: true, belly: .9, hair: 0x8a8a84 } }); helenda(vend.g, .45); } vend.p.y = maa(vend.p.x, vend.p.z); karu.position.y = maa(...LETT); if (!o().ost) return;
      if (!koer) { const [x, z] = MURI_KOHT(); koer = { g: lisa(koeraKuju()), x, z, kes: 'P', paus: 4, lend: null }; vorstiM = lisa(vorstKuju()); helenda(koer.g, .7); helenda(vorstiM, .8); }
      const mangib = (o().visked || 0) < 5; nupudSelged(mangib && M.hoiab); if (mangib && !korvale && !P.sc && !P.car && !M.raagib && ligi(...VISKE, 9)) vaatepilt(); else if (M.hoiab && !mangib) M.lase();
      const kohad = MULL(); nupuga().forEach((id, i) => { const [x, z] = kohad[i]; sea(id, x, maa(x, z), z, atan2(koer.x - x, koer.z - z), m => { if (koer?.kes == id) { m.armR.rotation.set(-2.6, 0, 0); m.armL.rotation.z = .9; } else m.armR.rotation.x = m.armL.rotation.x = -.9; }); });
      koerTick(dt, t); if ((o().visked || 0) >= 5 && !o().vorst && ligi(...PURSK, 4)) { o().vorst = 1; G.fx('pick'); add(30, 'vorst jõudis kohale, ainult kergelt lakutud'); G.save(); }
    },
    opts(l) {
      if (M.opts(l)) return; if (W.tuba) return; soida(l, ...LETT, 'Sõida Raekoja platsile');
      if (o().ost && (o().visked || 0) < 5 && koer) { if (M.hoiab) { for (const id of ['P', ...nupuga()]) l.push(G.jahe(id == koer.kes || !!koer.lend, M.op('viska_' + id, id == 'P' ? 'Viska mulle' : `Viska ${ALA[id]}`, () => visata(id)))); l.push({ ...M.op('lahku', 'Lase koeral oodata', () => { korvale = true; M.lase(); }), lopp: 1 }); } else if (vaba() && korvale && ligi(...VISKE, 9)) l.unshift(op('jatka_vorst', 'Viska edasi', () => { korvale = false; koer.kes = 'P'; koer.paus = 4; [koer.x, koer.z] = MURI_KOHT(); })); return; }
      if (!o().ost) { if (vaba() && ligi(...LETT, 3)) l.unshift(op('vorst', 'Osta vorst, 2 €', () => { G.fx('cash'); o().ost = 1; const oli = G.maksa(2); if (vend) say(vend, oli ? 'hoia kõrgel. Nässu pole õhtust söönud' : 'võlgu. Nässu võtab nagunii intressi', 2.8); G.save(); })); return; }
    },
    ok: () => !!o().vorst && !M.raagib
  };

  // ---------- 5. the photo: the fountain once more, with two of our own
  const paar = () => muud().slice(0, 2), PX = (lx, lz) => PL(lx, lz), PY = () => maa(...PL(0, 4.4)) + .48;
  const paarPoos = () => { const y = PY(), [a, b] = paar(); for (const [id, lx, s] of [[a, -.34, 1], [b, .34, -1]]) { const [x, z] = PX(lx, 2.95); sea(id, x, y, z, 2.048 + s * H2, (m, t) => { m.torso.rotation.x = .2 + sin(t * 1.3 + s) * .025; m.head.rotation.z = .2; if (s > 0) { m.armR.rotation.set(-2.5, 0, .25); m.armL.rotation.set(-1.2, 0, -.4); } else { m.armL.rotation.set(-1.3, 0, .35); m.armR.rotation.set(-1.1, 0, -.3); } }); }
    if (!silm) { const g = silm = lisa(new T.Group()), v = mesh(new T.CylinderGeometry(.015, .015, 1.2, 5), mat(0x2a2a2e), 0, .6, 0, g); const k = mesh(new T.ConeGeometry(.85, .34, 10, 1, true), new T.MeshLambertMaterial({ color: 0x23508a, side: T.DoubleSide }), 0, 1.25, 0, g); v.castShadow = k.castShadow = false; const L = new T.PointLight(0xffd9a0, 1.6, 7); L.position.set(.2, .7, 1.1); g.add(L); const [x, z] = PX(-.14, 2.95); g.position.set(x, y + 1.15, z); } };
  const sihik = () => { if (el) return; el = document.createElement('div'); el.id = 'ttV'; el.style.cssText = 'position:fixed;left:50%;top:50%;width:min(56vw,56vh,300px);aspect-ratio:4/3;transform:translate(-50%,-50%);pointer-events:none;z-index:1;border:3px solid #fff8;border-radius:8px;box-shadow:0 0 0 100vmax #0005'; el.innerHTML = '<div style="position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-10px;border:2px solid #fff;border-radius:50%"></div>'; document.body.append(el); }, sihikAra = () => { el?.remove(); el = null; };
  function pildistama() {
    const [cx, cz] = PX(0, 7.2), y = maa(...PL(0, 4.4)), r = () => (Math.random() < .5 ? -1 : 1) * (.9 + Math.random() * .7); let ox = r(), oy = r() * .5, t = 0; const siht = (dx, dy) => { const [x, z] = PX(dx, 2.95); return V(x, y + 1.3 + dy, z); };
    for (const id of [...muud().slice(2), 'geg']) M.peida(F_(id));
    kinniTodo(); M.hold({ x: cx, y, z: cz, face: atan2(PL(0, 0)[0] - cx, PL(0, 0)[1] - cz), pose: m => { m.armR.rotation.set(-1.9, 0, -.3); m.armL.rotation.set(-1.9, 0, .3); m.g.visible = false; }, vaade: cam => { cam.position.set(cx, y + 1.7, cz); cam.lookAt(siht(ox, oy)); const f = cam.aspect < 1 ? 62 : 44; if (abs(cam.fov - f) > .05) { cam.fov = f; cam.updateProjectionMatrix(); } G.cv.cur = 3; } }, { out: [cx, y, cz, G.cv.yaw] });
    M.alusta({ nimi: 'pilt', get ox() { return ox; }, get oy() { return oy; }, tick(dt) { t += dt; const d = .25 + M.purju() * .5; ox += (sin(t * 1.7) * .3 * d + (G.inp.x || 0) * 1.3) * dt; oy += (cos(t * 2.3) * .25 * d + (G.inp.y || 0) * .9) * dt; ox = clamp(ox, -2.6, 2.6); oy = clamp(oy, -1.4, 1.4); sihik(); el.style.borderColor = hypot(ox, oy) < .4 ? '#7ee06a' : '#fff8'; }, nupud: () => [['Pildista', () => { const h = hypot(ox, oy); G.fx('pick'); if (h < .4 || (o().udu || 0) >= 3) { M.lopp(); sihikAra(); M.lase(); sobrad([...muud().slice(2), 'geg']); o().foto = 1; G.fx('cash'); add(70, 'tegid suudlevate tudengite uusversiooni'); M.jutt([[paar()[0], 'me ei suudle. me hingame üksteisele näkku'], [paar()[1], 'sa haised nagu vorst'], ['geg', 'kunst. kahjuks'], ['P', 'viis käes. KAARSILLALE']]); } else { o().udu = (o().udu || 0) + 1; toast(pick(['pildil on pool kõrva ja palju Tartut', 'ilus pilt raekojast. neid pole seal', 'sõrm, taevas, kellegi küünarnukk']), 'bad'); } G.save(); }], ['Lase käed alla', () => { M.lopp(); sihikAra(); M.lase(); sobrad([...muud().slice(2), 'geg']); }]] });
  }
  const pilt = {
    id: 'foto', todo: () => o().foto ? 'kuula kriitikat' : M.nyyd ? 'sea pulgaga paar keset pilti ja pildista' : !o().sea ? jarg(5, 'sea kaks sõpra vihmavarjuga purskkaevule') : jarg(5, 'tee neist pilt'), mark: () => nool(...(o().sea ? PL(0, 8.6) : PURSK), o().sea ? 'FOTOGRAAF' : 'PURSKKAEV'),
    start() { }, cont() { }, tick(dt, t) { tiks(dt, t); if (M.nyyd?.nimi != 'pilt') sihikAra(); if (W.tuba || !o().sea || !ligi(...PURSK, 40)) { sobrad(paar()); silm = ara(silm); return; } if (!(o().foto && !M.raagib)) paarPoos(); },
    opts(l) {
      if (mang(l)) return; if (W.tuba) return; soida(l, ...PL(0, 14), 'Sõida Raekoja platsile'); if (!vaba() || o().foto) return;
      if (!o().sea) { if (ligi(...PURSK, 6)) l.unshift(op('sea', 'Sea sõbrad purskkaevule', () => { o().sea = 1; G.fx('splash'); M.jutt([['P', `${NIMI[paar()[0]]}, sina oled tüdruk`], [paar()[0], 'jälle'], [paar()[1], 'vihmavari on katki'], ['P', 'see on autentne']]); G.save(); })); }
      else if (ligi(...PL(0, 8.6), 2.5)) l.unshift(op('foto', 'Kükita fotograafiks', pildistama));
    },
    ok: () => !!o().foto && !M.raagib && !M.nyyd
  };

  // ---------- 6. the arch. z runs along the bridge from the west end, the arch stands on it from -29 to 29
  const S29 = 29, deki = z => { const a = W.ground(...SILD(0, -40)), b = W.ground(...SILD(0, 40)); return a + .08 + (b - a) * (z + 40) / 80 + .5 * (1 - z * z / 1600); }, kaar = z => deki(z) + 8 * (1 - z * z / (S29 * S29)), sp = (x, y, z) => { const q = SILD(x, z); return V(q[0], y, q[1]); };
  const ALGUS = SILD(-1.4, -31), kandja = () => G.who == 'kerb' ? 'euro' : G.who, KANNAB = { habe: .75, euro: .75, vargas: .95, boge: .95 };
  const vaataja = () => muud().filter(k => k != 'kerb' && k != kandja()).concat('geg');
  const valvurid = () => vaataja().forEach((id, i) => { const [x, z] = SILD(i % 2 ? 2.2 - (i > 1) : -3 + (i > 1) * .6, -33 - i * .9); sea(id, x, deki(-33 - i * .9), z, SA, (m, t) => { m.head.rotation.x = -.45; if (i == 0) m.armR.rotation.set(-2.6 + sin(t * 2) * .2, 0, 0); }); });
  // the two on the arch: whoever carries, and Kerb on his back
  const ratsu = { x: 0, y: 0, z: 0, f: 0, L: 0, kond: 0 }, enneP = V();
  const kahekesi = (x, y, z, f, L = 0, kond = 0) => {
    const k = kandja(), kand = (m, t) => { pose0(m); m.g.rotation.set(0, f, L * .38, 'YXZ'); m.torso.rotation.x = .3; m.armL.rotation.set(.5, 0, .5 - L * .3); m.armR.rotation.set(.5, 0, -.5 - L * .3); if (kond) { m.legL.rotation.x = sin(t * 5) * .4; m.legR.rotation.x = -sin(t * 5) * .4; } }, seljas = (m, t) => { pose0(m); const s = sin(L * .38); m.g.position.set(x - sin(f) * .3 - cos(f) * s * 1.2, y + .48, z - cos(f) * .3 + sin(f) * s * 1.2); m.g.rotation.set(.12, f, L * .45 + sin(t * 1.7) * .04, 'YXZ'); m.armL.rotation.set(-1.35, 0, .2); m.armR.rotation.set(-1.35, 0, -.2); m.legL.rotation.set(-1.25, 0, .3); m.legR.rotation.set(-1.25, 0, -.3); m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = 1.3; };
    Object.assign(ratsu, { x, y, z, f });
    if (G.who == 'kerb') { sea(k, x, y, z, f, kand); if (M.hoiab) Object.assign(P.sc, { x, y, z, face: f, pose: seljas }); } else { if (M.hoiab) Object.assign(P.sc, { x, y, z, face: f, pose: kand }); sea('kerb', x, y, z, f, seljas); }
  };
  const pose0 = m => { G.pose(m, G.t, 0); };
  const sildVaade = () => (cam, dt, t) => { const d = M.purju(), r = ratsu, ex = r.x - sin(SA) * 4.6 + cos(SA) * 1.5, ez = r.z - cos(SA) * 4.6 - sin(SA) * 1.5; cam.position.set(ex, r.y + 2.7, ez); cam.lookAt(r.x + sin(SA) * 3, r.y + 1.1, r.z + cos(SA) * 3); if (M.nyyd) cam.rotateX(cam.aspect < 1 ? .14 : .06); cam.rotateZ(ratsu.L * .12 + sin(t * .8) * d * .06); const f = cam.aspect < 1 ? 72 : 55; if (abs(cam.fov - f) > .05) { cam.fov = f; cam.updateProjectionMatrix(); } G.cv.cur = 3; };
  const HADA = () => G.who == 'kerb' ? [['SA VAATAD ALLA', 'Pigista silmad kinni'], ['TUULEHOOG', 'Suru end ligi'], ['SUL TULEB AEVASTUS', 'Hoia nina kinni']] : [['KERB VAATAB ALLA', 'Kata Kerbi silmad'], ['TUULEHOOG', 'Kükita'], ['KERB AEVASTAB', 'Haara paremini']];
  function kond() {
    let z = -28.6, L = .04, v = 0, t = 0, kt = 4, h = -1, ht = 0; const n = o().n || 0, rask = n >= 5 ? 0 : (KANNAB[kandja()] || .9) * [1, .75, .55, .4, .3][n], f = Math.random() * 6;
    M.hold({ x: 0, y: 0, z: 0, face: SA, eye: 1.5, pose() { }, vaade: sildVaade() }, { out: [ALGUS[0], deki(-31), ALGUS[1], SA] });
    const paiga = (k = 0) => { const [x, zz] = SILD(0, z); ratsu.L = L; kahekesi(x, kaar(z) + .04, zz, SA, L, k); };
    paiga(); M.alusta({ nimi: 'kaar', joon: 1, get L() { return L; }, get z() { return z; }, get hada() { return h; }, tick(dt) {
      t += dt; const d = M.purju(), ix = G.inp.x || 0, iy = max(0, G.inp.y || 0);
      v += ((L * 1.05 + sin(t * .9 + f) * (.3 + d * .25) + sin(t * 2.2 + f) * .14) * rask * min(1, .3 + t / 4) * (1 + iy * .25) + ix * 3.2) * dt; v *= 1 - dt * 1.1; L += v * dt; if (!rask) L *= 1 - dt * 2;
      z = min(0, z + dt * 1.25 * iy * (abs(L) < .6 ? 1 : .35) + (n >= 5 ? dt * .8 : 0));
      if (h < 0) { if ((kt -= dt) < 0 && z < -3) { h = Math.random() * 3 | 0; ht = 3.6; say(G.who == 'kerb' ? 'euro' : 'kerb', pick(G.who == 'kerb' ? ['ära rabele seal seljas', 'sa oled kergem kui mu lootus'] : ['ma näen kalu. suuri', 'pane mind maha. MITTE SIIA', 'ma olen arhitekt, see kaar on liiga kitsas', 'mu müts']), 2.2); } } else if ((ht -= dt) < 0) { v += (Math.random() < .5 ? -1 : 1) * .9 * rask; G.fx('boing'); h = -1; kt = 4; }
      paiga(iy > .2);
      const g = document.getElementById('lmP')?.getContext('2d'); if (g) { const kiri = (s, x, y, px, c) => { g.font = `400 ${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, x, y); }; g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811dd'; g.fillRect(0, 0, 360, 170); kiri(h >= 0 ? HADA()[h][0] + '!' : 'üles: kõnni. küljele: tasakaal', 180, 30, h >= 0 ? 24 : 17, h >= 0 ? '#ffd23f' : '#fff6df'); for (const [a, b, c] of [[0, .2, '#c2413a'], [.2, .8, '#5aa84a'], [.8, 1, '#c2413a']]) { g.fillStyle = c; g.fillRect(30 + 300 * a, 62, 300 * (b - a), 22); } g.fillStyle = '#ffd23f'; g.fillRect(177 + clamp(L, -1, 1) * 150, 52, 7, 42); kiri('harjani', 60, 128, 15, '#fff6df'); g.fillStyle = '#5b4a3a'; g.fillRect(110, 118, 210, 12); g.fillStyle = '#7ab0e0'; g.fillRect(110, 118, 210 * (z + 28.6) / 28.6, 12); kiri(n ? `kukkumisi ${n}` : 'all on Emajõgi', 180, 156, 14, '#fff6df'); }
      if (abs(L) > 1) { M.lopp(); kukkus(z, L > 0 ? -1 : 1); } else if (z >= 0) { M.lopp(); tippu(); }
    }, nupud: () => [...HADA().map(([, nupp], i) => [nupp, () => { if (h == i) { h = -1; kt = 3 + Math.random() * 3; G.fx('pick'); } else { v += (Math.random() < .5 ? -1 : 1) * .35 * rask; G.fx('boing'); } }]), ['Roni tagasi alla', () => { M.lopp(); M.lase(); sobrad(['kerb', 'euro']); }]] });
  }
  // over the rail and down: the side is where he leaned
  function kukkus(z, pool) { o().n = (o().n || 0) + 1; const [x, zz] = SILD(pool * 7.5, z), y = W.vesi(x, zz); lend = { t: 0, a: [ratsu.x, ratsu.y, ratsu.z], b: [x, y ?? W.ground(x, zz), zz], vesi: y != null, z, pool }; G.fx('boing'); say('P', pick(['AI KURAAAAT', 'EMAAA', G.who == 'kerb' ? 'see oli Kaki süüüüü' : 'see oli Kerbi süüüüü']), 1.6); }
  function maandus() { const q = lend; lend = null; G.fx(q.vesi ? 'splash' : 'hit'); puff(V(q.b[0], q.b[1] + .2, q.b[2]), q.vesi ? 60 : 20, q.vesi ? 0xcfe6ee : 0x8a7a5a, { sp: 3, up: 4, g: 9, s: .14 }); toast(q.vesi ? 'PLÄRTS' : 'maandusid kaldale. muru oli kõva', 'bad'); if (q.vesi) { o().vees = [q.z, q.pool]; G.save(); ujuma(); } else { M.lase(); sobrad(['kerb', 'euro']); G.save(); } }
  function ujuma() {
    const [z0, pool] = o().vees, algx = pool * 7.5; let zk = z0; while (zk > -44 && W.vesi(...SILD(algx, zk)) != null) zk -= 1;
    const veeY = k => { const [x, zz] = SILD(algx, z0 + (zk - z0) * k); return [x, W.vesi(x, zz) ?? W.ground(x, zz), zz]; }; let k = 0, siin = 0; ujub = 1;
    const paiga = () => { const [x, y, zz] = veeY(min(k, .96)), f = SA + PI; ratsu.L = 0; kahekesi(x, y - 1.15 + sin(G.t * 4) * .06, zz, f, 0, 0); };
    const cam = c => { const [x, y, zz] = veeY(min(k, .96)), [ex, ez] = SILD(algx + pool * 6, z0 + (zk - z0) * k + 3); c.position.set(ex, y + 3.4, ez); c.lookAt(x, y + 2.4, zz); if (abs(c.fov - 65) > .05) { c.fov = 65; c.updateProjectionMatrix(); } G.cv.cur = 3; };
    if (M.hoiab) P.sc.vaade = cam; else M.hold({ x: 0, y: 0, z: 0, face: SA + PI, pose() { }, vaade: cam }, { out: [ALGUS[0], deki(-31), ALGUS[1], SA] }); paiga();
    M.jutt([[G.who == 'kerb' ? 'euro' : 'kerb', pick(['ma ei oska ujuda. ma ütlesin seda kunagi', 'vesi on KÜLM', 'jõgi maitseb nagu Supilinn'])], ['geg', pick(['üheksa punkti sukeldumise eest', 'kaldale ja uuesti', 'ma filmisin. ei filminud'])]]);
    M.vahel({ nimi: 'UJU KALDALE', nupud: ['Vasak käsi', 'Parem käsi'], mitu: 8, teeb(q) { k = q; G.fx('splash'); }, lopp() { o().vees = 0; ujub = 0; M.lase(); sobrad(['kerb', 'euro']); G.save(); toast(o().n >= 5 ? 'edasi lubatakse ainult käekõrval' : o().n >= 3 ? 'külm vesi tegi kaineks. nüüd läheb kergemini' : 'uuesti kaare algusest', 'huge'); } }); M.nyyd.paiga = paiga;
  }
  function tippu() { o().tipp = 1; o().voit = (o().aeg || 0) < HAWN ? 1 : 0; G.fx('cash'); add(120, G.who == 'kerb' ? 'sind kanti kaare harjale. ka saavutus' : 'kandsid mehe kaare harjale'); istu(); G.save(); }
  // sitting on the top with Kerb beside, faces to the east
  function istu() {
    const y = kaar(0) + .02, [x, z] = SILD(0, .3), [kx, kz] = SILD(-.1, -.75);
    M.hold({ x, y, z, face: SA, eye: 1.1, pose: (m, t) => G.sit(m, t), vaade: (cam, dt, t) => { const [ex, ez] = SILD(2.7, -5.8); cam.position.set(ex, y + 2.3, ez); const [lx, lz] = SILD(-2.6, 5); /* the sun comes up to the right of the deck */ cam.lookAt(lx, y + 2.2, lz); const f = cam.aspect < 1 ? 70 : 55; if (abs(cam.fov - f) > .05) { cam.fov = f; cam.updateProjectionMatrix(); } cam.rotateZ(sin(t * .7) * M.purju() * .04); G.cv.cur = 3; } }, { out: [SILD(-1.4, 31)[0], deki(31), SILD(-1.4, 31)[1], SA] });
    const k = G.who == 'kerb' ? 'euro' : 'kerb'; sea(k, kx, kaar(-.75) - .48, kz, SA, (m, t) => { G.sit(m, t); m.head.rotation.z = .2; });
  }
  const kaarS = {
    id: 'kaar', todo: () => M.nyyd?.nimi == 'kaar' ? 'kõnni üles, hoia tasakaalu' : lend ? 'oi' : o().vees ? 'uju kaldale' : !o().selg ? (G.who == 'kerb' ? 'Kaarsilla juurde. Kak võtab su selga' : 'Kaarsilla juurde. Kerb tuleb selga') : G.who == 'kerb' ? 'astu kaarele ja sõida Kaki seljas harjani' : 'astu kaarele ja kanna Kerb harjani',
    mark: () => [ALGUS[0], deki(-31) + 2.2, ALGUS[1], 'KAARSILD'],
    start() { lend = null; ujub = 0; }, cont() { this.start(); if (o().vees) kaik = 1; },
    tick(dt, t) {
      tiks(dt, t); if (W.tuba) return; if (!ligi(...ALGUS, 130) && !P.sc) return sobrad(vaataja()); valvurid();
      if (kaik && o().vees && W.ground(...SILD(0, 0))) { kaik = 0; ujuma(); }
      if (lend) { lend.t += dt / 1.2; const k = min(1, lend.t), q = lend, x = q.a[0] + (q.b[0] - q.a[0]) * k, z = q.a[2] + (q.b[2] - q.a[2]) * k, y = q.a[1] + (q.b[1] - q.a[1]) * k * k + sin(PI * k) * 2; ratsu.L = 0; kahekesi(x, y, z, SA + k * 7 * q.pool, k * 2.4 * q.pool); if (k >= 1) maandus(); }
      else if (ujub && M.nyyd?.nimi == 'vahel') M.nyyd.paiga?.();
      else if (!M.hoiab && o().selg && !o().tipp) { const [x, z] = SILD(.2, -30.2), seis = G.who == 'kerb'; if (seis) sea('euro', x, deki(-30.2), z, SA, m => { m.torso.rotation.x = .25; }); else sea('kerb', P.p.x, P.p.y, P.p.z, P.face, m => { pose0(m); m.g.position.set(P.p.x - sin(P.face) * .32, P.p.y + .48, P.p.z - cos(P.face) * .32); m.g.rotation.set(.12, P.face, 0, 'YXZ'); m.armL.rotation.set(-1.35, 0, .2); m.armR.rotation.set(-1.35, 0, -.2); m.legL.rotation.set(-1.25, 0, .3); m.legR.rotation.set(-1.25, 0, -.3); m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = 1.3; if (P.lend) { const c = G.ALL[G.who].m.g; m.g.quaternion.copy(c.quaternion); m.g.position.set(0, .48, -.32).applyQuaternion(c.quaternion).add(c.position).add(P.p).sub(enneP); } enneP.copy(P.p); }); }
    },
    opts(l) {
      if (mang(l) || lend) return; if (W.tuba || P.sc) return; soida(l, 117376.8, 113641.6, 'Sõida Kaarsilla juurde'); if (!vaba() || !ligi(...ALGUS, 5)) return;
      if (!o().selg) l.unshift(op('selg', G.who == 'kerb' ? 'Roni Kaki selga' : 'Võta Kerb selga', () => { o().selg = 1; G.fx('swing'); M.jutt(G.who == 'kerb' ? [['euro', 'roni. ära kägista'], ['P', 'ma kägistan ainult hirmust'], ['geg', 'vana tudengite komme: üle kaare või häbisse']] : [['kerb', 'ma ei taha'], ['P', 'sa ei taha ka jalgsi'], ['geg', 'vana tudengite komme: üle kaare või häbisse'], ['boge', 'ma ootan all. arstina. kuivana']]); G.save(); }));
      else l.unshift(op('kaarele', 'Astu kaarele', kond));
    },
    ok: () => !!o().tipp
  };

  // ---------- 7. the sun
  const NUPP = () => !o().paike ? 'Vaata päikesetõusu' : 'Lase tagumikuga alla';
  let koit = null, liu = null;
  const paikeS = {
    id: 'paike', todo: () => liu ? 'hoia kinni' : koit ? 'vaata. päike' : !o().paike ? (o().voit ? 'istu kaare harjal ja oota päike ära' : 'päike sai ette. vaata see ikka ära') : M.raagib ? 'kuula Gregi' : 'lase kaart mööda alla',
    mark: () => { const [x, z] = SILD(0, 0); return [x, kaar(0) + 2, z, 'KAARE HARI']; },
    start() { koit = liu = null; G.varu.taevas?.sea?.('selge', 3); }, cont() { this.start(); },
    tick(dt, t) {
      tiks(dt, t); if (!M.hoiab && !o().all && !W.tuba) { if (W.ground(...SILD(0, 0))) istu(); } else if (!liu && !o().all) { const k = G.who == 'kerb' ? 'euro' : 'kerb', [kx, kz] = SILD(-.1, -.75); sea(k, kx, kaar(-.75) - .48, kz, SA, (m, t) => { G.sit(m, t); m.head.rotation.z = .2; }); } valvurid();
      if (o().paike && !o().kokku && !o().all && !koit && !M.raagib && M.hoiab) kokku();
      if (koit) { koit.t += dt; const k = min(1, koit.t / 9); G.kell = koit.a + (koit.b - koit.a) * k; if (k >= 1) { koit = null; o().paike = 1; G.save(); kokku(); } }
      if (liu) { liu.t += dt / 3.2; const k = min(1, liu.t), z = .3 + 29.5 * k * k, [x, zz] = SILD(0, z), [kx, kz] = SILD(0, z - .9); if (M.hoiab) Object.assign(P.sc, { x, y: kaar(min(29, z)), z: zz }); sea(G.who == 'kerb' ? 'euro' : 'kerb', kx, kaar(min(29, max(-29, z - .9))) - .48, kz, SA, (m, t) => { G.sit(m, t); m.armL.rotation.z = 2.4; m.armR.rotation.z = -2.4; }); ratsu.x = x; ratsu.y = kaar(min(29, z)); ratsu.z = zz; ratsu.L = 0; if (k >= 1) { liu = null; o().all = 1; G.fx('hit'); M.lase(); sobrad(['kerb', 'euro', ...vaataja()]); puff(V(x, deki(29) + .2, zz), 16, 0xc8c0b0, { sp: 2, up: 1, s: .08 }); toast('püksid jäid kaare külge. peaaegu', 'huge'); G.save(); } }
    },
    opts(l) {
      if (M.opts(l) || koit || liu || M.raagib || !M.hoiab || o().paike && !o().kokku) return;
      if (!o().paike) l.push(M.op('koit', NUPP(), () => { const k = ooKell(); koit = { t: 0, a: k, b: max(k + .4, 7.7) }; M.jutt([[G.who == 'kerb' ? 'euro' : 'kerb', 'ära liiguta. siit näeb kogu Tartut'], 1.2, ['P', 'ja Tartu näeb meid. paraku']]); }));
      else l.push({ ...M.op('liug', NUPP(), () => { liu = { t: 0 }; G.fx('swing'); if (M.hoiab) P.sc.vaade = sildVaade(); say('P', 'JUHHEI. AI. JUHHEI', 2.6); }), lopp: 1 });
    },
    ok: () => !!o().all && !M.raagib
  };
  function kokku() { G.varu.kellSeis = true; const v = o().voit; M.jutt(v ? [['geg', 'päike. ja te olete üleval. ma ei usu'], ['habe', 'usu. ja nüüd PITS'], ['geg', 'olgu, ma söön selle vorsti'], ['vargas', 'see oli MINU sai'], ['euro', 'leping täidetud. viivist ei arvesta']] : [['geg', 'päike tõusis enne. kihlvedu läks mulle'], ['P', 'päike ei küsi kellaaega'], ['geg', 'sööge siis vorst. koos'], ['boge', 'ma lõikan viieks. skalpell on kaasas'], ['habe', 'kaotus on kaotus, aga vaade on meil']], () => { o().kokku = 1; add(v ? 150 : 60, v ? 'jõudsid enne päikest' : 'jõudsid pärast päikest, aga jõudsid'); G.save(); }); }

  G.varu.tiir = { koer: () => koer && { lend: !!koer.lend, d: hypot(koer.x - hoidja(koer.kes)[0], koer.z - hoidja(koer.kes)[1]) } };
  return {
    id: 'tartu_tiir', nimi: 'Koiduvõidujooks',
    sammud: [kihlvedu, lusikas, kriit, voo, vorst, pilt, kaarS, paikeS].map(q => ({ ...q, start() { M.lopp(); sihikAra(); puhas(); G.varu.rahu = true; q.start.call(q); }, cont() { G.varu.rahu = true; q.cont.call(q); } })),
    lopp() { M.kinni(); tubaTagasi(); nupudSelged(false); sihikAra(); for (const g of asjad) g.removeFromParent(); asjad.clear(); koer = vorstiM = jalgM = silm = pael = naaber = vend = null; lend = koit = liu = null; ujub = 0; const a = G.varu.tartu_moku; if (a) { a.vota(0); a.lugu = false; } G.varu.rahu = G.varu.kellSeis = false; }
  };
});
