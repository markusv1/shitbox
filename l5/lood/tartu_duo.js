// "Öine trenn Duos": drunk lifting at night in the loft gym of Lai 29 while the residents sleep. A noise meter, squeaky boards, a bar to be lowered by holding and letting go, a smart speaker, a neighbour in a bathrobe, old phones that ring, one last lift together.
// State: S.lugu.o = { myra, vahele, kohal, alla, vait, lainud, tel, valmis, viga: { step: fails } }. The room is l5/kohad/tartu_duo.js, it lends G.varu.tartu_duo.
Lugu(G => {
  const M = Samm.lovi_mang(G), { W, P, pick, clamp, T } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {}), say = M.say, D = () => G.varu.tartu_duo, op = (id, l, fn) => G.op('duo:' + id, l, fn), opS = (id, l, fn) => ({ ...op(id, l, fn), sc: 1 });
  const tuba = () => P.f?.koht == 'tartu_duo' ? G.kus.sees?.room : null, sees = () => tuba() == 'trenn' && !!D();
  // the frame of the room into the city
  const L = (x, z) => D().linn(x, z), Y = () => W.tuba?.y ?? P.p.y, nurk = () => { const a = L(0, 0), b = L(0, 1); return Math.atan2(b[0] - a[0], b[1] - a[1]); }, koht = (x, z, h = 0) => { const [X, Z] = L(x, z); return [X, Y() + h, Z]; }, kaug = (x, z) => { const [X, Z] = L(x, z); return Math.hypot(P.p.x - X, P.p.z - Z); }, mk = (x, z, h, t) => [...koht(x, z, h), t];
  // the player in the metres of the room, and the next corner on the way round the taped boards
  const toas = () => { const [ax, az] = L(0, 0), a = nurk(), dx = P.p.x - ax, dz = P.p.z - az; return [dx * Math.cos(a) - dz * Math.sin(a), dx * Math.sin(a) + dz * Math.cos(a)]; };
  const ule = (p, q, m) => D().LAUAD.some(r => { let a = 0, b = 1; for (const i of [0, 1]) { const d = q[i] - p[i], lo = r[i] - m, hi = r[i + 2] + m; if (Math.abs(d) < 1e-6) { if (p[i] <= lo || p[i] >= hi) return false; continue; } const u = (lo - p[i]) / d, v = (hi - p[i]) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } return a < b; });
  const ringi = (x, z) => { const s = toas(), N = [s, [x, z]]; for (const [a, b, c, d] of D().LAUAD) for (const q of [[a - .4, b - .4], [c + .4, b - .4], [a - .4, d + .4], [c + .4, d + .4]]) if (Math.abs(q[0]) < 5.6 && Math.hypot(q[0] - s[0], q[1] - s[1]) > .45) { const [X, Z] = L(...q); if (!W.hits(X, Y() + .1, Z, .28, 1.4)) N.push(q); } const d = N.map((_, i) => i ? 1e9 : 0), eel = [], tehtud = []; for (;;) { let i = -1; N.forEach((_, j) => { if (!tehtud[j] && d[j] < 1e9 && (i < 0 || d[j] < d[i])) i = j; }); if (i < 0 || i == 1) break; tehtud[i] = 1; N.forEach((q, j) => { const l = d[i] + Math.hypot(q[0] - N[i][0], q[1] - N[i][1]); if (l < d[j] && !ule(N[i], q, .2)) { d[j] = l; eel[j] = i; } }); } let k = 1; while (eel[k] > 0) k = eel[k]; return eel[k] === 0 && k != 1 ? N[k] : null; };
  const tee = (x, z, h, t) => { if (sees()) { const q = ringi(x, z); return q ? mk(q[0], q[1], .6, 'RINGI: ' + t) : mk(x, z, h, t); } if (tuba() == 'keskjaam' && D()) return mk(-6, -8, 2, 'JÕUSAAL'); const m = G.W.meta.kohad.find(k => k.id == 'tartu_duo'); return m ? [m.x, (W.on(m.x, m.z) ? W.ground(m.x, m.z) : P.p.y) + 3, m.z, 'DUO JÕUSAAL'] : null; }, todo = t => tuba() == 'trenn' ? t : 'mine Duo jõusaali tagasi';
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const viga = k => { const v = o().viga ||= {}; return v[k] = (v[k] || 0) + 1; }, vigu = k => o().viga?.[k] || 0;

  // ---------- the noise meter
  let el = null, liistud = null, laud = -1, krigin = 0;
  const moodik = () => { if (!el) { el = M.el('div', 'tdM'); const st = M.el('style', 'tdS', document.head); st.textContent = `#tdM{position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:30%;width:20px;height:30%;background:#17120dcc;border:2px solid #fff6df;border-radius:10px;overflow:hidden;pointer-events:none;z-index:2}@media(orientation:landscape) and (max-height:500px){#tdM{top:33%;height:22%;left:env(safe-area-inset-left,0px);width:12px;border-width:1px}}#tdM i{position:absolute;left:0;bottom:0;width:100%;height:var(--v)}@media(orientation:portrait){body.lm #tdM{left:12px;right:12px;width:auto;height:12px;top:calc(132px + env(safe-area-inset-top,0px) + min(94vw,400px) * .4723)}body.lm #tdM i{width:var(--v);height:100%}body.lm #tdM b{display:none}}body.tduo.lm #says{position:fixed;left:0;right:0;top:calc(152px + env(safe-area-inset-top,0px) + min(94vw,400px) * .4723);display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;z-index:4}body.tduo.lm #says div{position:static!important;transform:none!important}@media(orientation:landscape) and (max-height:500px){body.tduo.lm #says{top:calc(16px + env(safe-area-inset-top,0px) + min(44vw,318px) * .4723)}}#tdM b{position:absolute;left:0;right:0;top:4px;text-align:center;font:700 9px/1 "PT Sans",Arial,sans-serif;color:#fff;writing-mode:vertical-rl;margin:auto;width:100%;text-shadow:0 0 3px #000}#tdL{position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,#0000 0 9vh,#140c06f2 9vh 16vh)}body:not(.playing) :is(#tdM,#tdL){display:none}`; el.style.display = 'none'; el.append(document.createElement('i'), Object.assign(document.createElement('b'), { textContent: 'MÜRA' })); } const v = o().myra || 0; el.style.display = tuba() ? '' : 'none'; el.firstChild.style.setProperty('--v', v + '%'); document.body.classList.toggle('tduo', !!tuba()); el.firstChild.style.background = v > 70 ? '#d3452f' : v > 40 ? '#e8a52e' : '#5aa84a'; };
  const lisa = (n, kuni = 101) => { const x = o(), v = x.myra || 0; x.myra = clamp(v + (v + n > kuni ? Math.max(0, kuni - v) : n * (n > 0 && (x.vahele || 0) >= 3 ? .5 : 1)), 0, 100); if (x.myra >= 100) vahele(); };
  const vahele = () => { const x = o(); x.myra = 25; x.vahele = (x.vahele || 0) + 1; M.lopp(); jaam = 0; if (tee4) valja(); pysti(); M.toon(70, .5, .25, 'sawtooth'); G.fx('hit'); G.toast(x.vahele > 3 ? 'naaber pani kõrvatropid. jätka' : uus('vahele', ['ÜLEVALT: KES SEAL ON', 'LAEST: MA HELISTAN ÜHISTULE', 'SEINA TAGANT: LAPS MAGAB. kass, aga magab', 'ÜLEVALT: MUL ON HOMME KOOSOLEK']), 'bad'); if (sees()) { const [X, , Z] = koht(0, -1.1); P.p.set(X, Y(), Z); P.v.set(0, 0, 0); say('P', uus('oota', ['ma olen tool. ma ei tee häält', 'see ei olnud meie', 'hiilime uuesti, seekord päriselt']), 2.6); } };
  // walking: a squeaky board gives it away, running too
  const sammud = dt => { if (!sees() || P.sc) return; const v = Math.hypot(P.v.x, P.v.z), [x, z] = toas(), i = D().LAUAD.findIndex(q => x > q[0] && x < q[2] && z > q[1] && z < q[3]); if (i >= 0 && v > .4) { if (i != laud) { lisa(16); M.toon(200 + Math.random() * 60, .35, .12, 'sawtooth', 0, 520); if (krigin <= 0) { krigin = 6; say('P', uus('krigin', ['KRIIIKS', 'see laud on minu vastu', 'põrand räägib', 'iseloomuga põrand, ütles maakler', 'see oli mu põlv. ei olnud']), 2); } } lisa(dt * (P.jooks ? 60 : 30)); M.toon(150 + Math.random() * 90, .08, .02, 'sawtooth'); } else if (v > 6) lisa(dt * 9); laud = v > .4 ? i : -1; };

  // ---------- the boys: along the walls while they are in the gym, and along when one leaves
  const SEIN = [[2.6, -3.3, -1.2], [-2.2, -1.6, .9], [2.8, -7, -.9], [-2.9, -8, 1.2], [4.2, -5, -1.6]];
  let peidus = 0, ring = 0;
  const poisid = () => { if (!sees()) return G.crew.forEach(g => M.vabaks(g)); G.crew.forEach((g, i) => { if (peidus) { if (g.own !== M.peidus) M.peida(g); return; } if (g.own?.lm || g.own && g.own !== M.peidus) return; const [x, z, a] = SEIN[i % 5], [X, , Z] = koht(x, z); M.laval(g, { x: X, y: Y(), z: Z, face: nurk() + a, pose: (m, t) => { m.head.rotation.x = .12 + Math.sin(t * .7 + i) * .08; m.torso.rotation.z = Math.sin(t * 1.1 + i * 2) * .06; } }); }); };
  const pysti = () => { if (P.sc && P.sc.duo) { const g = P.sc.kapp; G.pysti(); if (g) { peidus = 0; } } const m = G.ALL[G.who]?.m; if (m) m.g.visible = true; if (liistud) liistud.style.display = 'none'; D()?.kangKodu?.(); };
  const tikk = (dt, t) => { krigin -= dt; M.tick(dt, t); poisid(); sammud(dt); lisa(-dt * 2.5); moodik(); };

  // ---------- lowering the bar: hold the stick down (S) to let it sink, let go to brake it. n reps, lopp()
  const hoiab = () => (G.inp?.y || 0) < -.35;
  const langeta = (nimi, n, lopp) => {
    let h = 1, v = 0, w = 0, k = 0, ule = 0, c = null; const raske = () => (.33 - .08 * G.jaks().raud + M.purju() * .03) * (vigu('kang') >= 3 ? .75 : 1), piir = () => vigu('kang') >= 3 ? .55 : .42;
    const bang = () => { const n = viga('kang'); h = 1; v = w = 0; ule = .9; M.toon(60, .6, .3, 'square'); G.fx('clank'); G.fx('hit'); say('P', uus('bang', ['KÕMM. ups', 'see kukkus ise', 'gravitatsioon pole minu töö', 'ribid võtsid vastu, põrand ka']), 2.4); if (n == 3) G.toast('käed said aru. läheb kergemaks'); lisa(45); };
    M.alusta({ nimi: 'langeta', joon: 1, get v() { return v; }, get h() { return h; }, get w() { return w; }, tick(dt) {
      if (ule > 0) ule -= dt; else if (h <= 0) { h = Math.min(1, h); if (++k >= n) { M.lopp(); return lopp(); } ule = .01; h = .001; v = -.9; } else if (v < 0) { h -= v * dt; if (h >= 1) { h = 1; v = w = 0; say('P', 'üles sai. keegi ei näinud kuidas', 2.2); } } else {
        v = hoiab() ? v + raske() * dt : Math.max(0, v - 1.1 * dt); h -= v * dt; w = clamp(w + dt * (v < .03 && h < .98 ? .26 : -.3), 0, 1);
        if (v > piir() || w >= 1) { bang(); if (!M.nyyd) return; } else if (h <= 0) { if (v > .24) { lisa(18); say('P', 'kling. peaaegu', 1.8); G.fx('clank'); } else { say('P', uus('vaikne', ['nagu sulg', 'nagu vargus', 'keegi ei kuulnud mitte midagi']), 2.2); M.toon(520, .2, .08); } h = 0; v = 0; } }
      D()?.kang.position.set(-1 + Math.sin(performance.now() / 45) * .012 * w, .78 + .4 * h, -8.6); D()?.kang.rotation.set(0, 0, Math.sin(h * 9) * .05 * (1 + w));
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; const f = '700 14px "PT Sans",Arial,sans-serif', R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, S = (t, x, y, col = '#fff6df', al = 'left') => { c.font = f; c.fillStyle = col; c.textAlign = al; c.fillText(t, x, y); };
      c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); S(nimi, 180, 20, '#ffd23f', 'center');
      R(20, 30, 44, 128, '#3f2e21'); R(24, 142, 36, 12, '#5aa84a'); R(22, 36 + (1 - h) * 108, 40, 9, '#d5d9dd');
      S('kiirus', 84, 46); R(84, 52, 256, 24, '#5b4a3a'); R(84 + 256 * .66, 52, 256 * .34, 24, '#c2413a'); R(84, 52, 256 * clamp(v / piir() * .66, 0, 1), 24, v > .24 ? '#e8a52e' : '#5aa84a');
      S('käed värisevad', 84, 98); R(84, 104, 256, 12, '#5b4a3a'); R(84, 104, 256 * w, 12, w > .7 ? '#c2413a' : '#e8c52e');
      const oht = v > piir() * .65; S(ule > 0 || v < 0 ? 'hinga...' : oht ? 'LASE LAHTI, KOHE KUKUB' : (G.touch ? 'hoia pulk all, kollase juures lase lahti' : 'hoia S, kollase juures lase lahti'), 84, 138, oht ? '#ff8a70' : '#fff6df'); S(`${Math.min(n, k + 1)} / ${n}`, 340, 160, '#ffd23f', 'right'); if (hoiab()) S('LASEB', 84, 160, '#b8ff9a');
    }, nupud: () => [['Pane kang tagasi', () => { M.lopp(); pysti(); }]] });
  };
  // on his back on the bench, under the bar
  const pingile = () => { const [X, , Z] = koht(-1, -8.15), m0 = D(), out = [...koht(-1, -6.9), nurk() + PI]; P.sc = { duo: 1, x: X, y: Y() + .46, z: Z, face: nurk(), out, eye: 1, pose: m => { const q = 1 - (((m0.kang.position.y - .78) / .4) || 0); m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); for (const a of [m.armL, m.armR]) { a.rotation.x = -PI / 2 + clamp(q, 0, 1) * 1.1; a.userData.k.rotation.x = -clamp(q, 0, 1) * 2; } m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = 1.4; }, vaade: M.vaade(koht(1.7, -6.5, 2), koht(-1, -8.55, .75), [70, 46]) }; };

  // ---------- the neighbour in a bathrobe
  let naaber = null;
  const naabriks = (x, z) => { naaber?.ara(); const [X, , Z] = koht(x, z); naaber = M.inimene({ x: X, z: Z, y: Y(), a: nurk(), nimi: 'naaber', look: { top: 0x7a2a4a, pyksid: 0xc8b8a0, age: 61, hair: 0xb8b4ac, hairStyle: 'short', stache: true, belly: .7 } }); naaber.ise = 1; const q = G.mat(0x7a2a4a), g = naaber.g; G.mesh(new T.CylinderGeometry(.2, .29, .62, 10), q, 0, .62, 0, g); G.mesh(new T.CylinderGeometry(.215, .215, .07, 10), G.mat(0xe8dcc0), 0, .94, 0, g); for (const u of [-.1, .1]) G.mesh(new T.BoxGeometry(.13, .08, .28), G.mat(0x5aa0c0), u, .04, .06, g); return naaber; };
  const naabriAra = () => { if (naaber) { M.rahvasAra(naaber); naaber = null; } };
  const koni = (x, z, dt) => { const [X, , Z] = koht(x, z), dx = X - naaber.p.x, dz = Z - naaber.p.z, d = Math.hypot(dx, dz); if (d < .1) return true; const s = Math.min(d, dt * 1.5); naaber.p.x += dx / d * s; naaber.p.z += dz / d * s; naaber.g.rotation.y = Math.atan2(dx, dz); return false; };

  // ---------- the steps
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); if (D()) q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });
  let jaam = 0, kt = 0, tee4 = null, koputab = 0, kolar = 0;

  const hiili = samm({
    id: 'hiili', todo: () => todo('hiili kangi juurde, kollase teibiga laudadele ära astu'), mark: () => tee(-1, -7.1, 2, 'KANG'),
    start() { Object.assign(o(), { myra: 0, vahele: 0, viga: {}, tel: 0 }); G.S.drunk = Math.max(G.S.drunk, 48); this.cont(); if (G.kell >= 4 && G.kell < 23) { G.kell = 2.2; G.varu.magas = 1; } G.toast('kell 2 öösel. naabrid magavad', 'huge'); G.hiljem(2.5, () => G.toast('KOLLASE TEIBIGA LAUAD KRIIKSUVAD. käi ringi', 'huge')); M.jutt([['habe', 'kes ütles et purjus peaga ei tohi. arst v'], ['boge', 'mina olen arst. tohib, tasa'], ['kerb', 'siin seinas on 1975. aasta juhtmed, ära hinga'], ['vargas', 'jorr, põrand krigiseb nagu mobokas'], ['euro', 'kui ma kukun, las ma olen vaip']]); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; },
    opts(l) { if (sees() && !P.sc && kaug(-1, -7.4) < 1.5) l.push(op('kang', 'Võta kang', () => { o().kohal = 1; G.fx('pick'); say('P', 'tsss. kang magab ka', 2.2); })); },
    ok: () => !!o().kohal, skip() { o().kohal = 1; }
  });
  const alla = samm({
    id: 'langeta', todo: () => todo('lase kang tasa alla, ära pillu'), mark: () => P.sc ? null : tee(-1, -7.4, 2, 'PINK'),
    cont() { G.varu.rahu = G.varu.kellSeis = true; },
    tick() { if (P.sc?.duo == 1 && !M.nyyd && !o().alla) pysti(); },
    opts(l) { if (sees() && !P.sc && !o().alla && kaug(-1, -7.4) < 1.7) l.push(op('pingile', 'Heida pingile', () => { pingile(); langeta('LASE TASA ALLA', 2, () => { o().alla = 1; pysti(); G.add(60, 'kang käis alla ja üles, keegi ei ärganud'); }); })); },
    ok: () => !!o().alla, skip() { o().alla = 1; M.lopp(); pysti(); }
  });
  const vait = samm({
    id: 'kolar', todo: () => todo('nutikõlar ärkas, sosista ta vait'), mark: () => M.nyyd ? null : tee(-2.6, -1.3, 2, 'KÕLAR'),
    start() { this.cont(); G.hiljem(.2, () => G.toast('KÕLAR: HOMMIKUVÕIMLEMINE, KÄED ÜLES', 'bad')); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; kt = 0; kolar = 0; },
    tick(dt, t) { if (o().vait) return D().ring.material.color.setHex(0x30586a); D().ring.material.color.setHex(t % 1.2 < .6 ? 0x40e0ff : 0x2080a0); lisa(dt * 5, 82); if ((kt -= dt) < 0) { kt = .34; if (tuba()) { const n = kolar++; M.toon(M.noot([60, 64, 67, 72, 67, 64, 62, 65][n % 8]), .2, .05, 'square'); if (n % 22 == 8) G.toast(uus('laul', ['KÕLAR: JA ÜKS JA KAKS', 'KÕLAR: MAHT KAHEKSAKÜMMEND', 'KÕLAR: HEA TÖÖ, NAABRID', 'KÕLAR: kas soovite karjumist juurde']), 'bad'); } } },
    opts(l) { if (sees() && !P.sc && !o().vait && kaug(-2.6, -1.3) < 1.5) l.push(op('sosista', 'Sosista kõlarile', () => { const n = vigu('kolar'); M.noel({ joon: hingab, nimi: 'SOSISTA SIIS KUI TA HINGAB', nupp: 'Ššš', mitu: 6, vaja: 3, laius: n ? .34 : .26, kiirus: .95, valja: 'Jäta ta laulma', teeb(ok) { if (ok) { M.toon(300, .2, .05, 'sine'); say('P', uus('sss', ['ššš, kullake', 'ole vait, ma maksan', 'vaikus. palun. emme ütles']), 1.6); } else { lisa(9, 90); G.toast(uus('valesti', ['KÕLAR: SAIN ARU, VALJEMAKS', 'KÕLAR: salvestan selle su emale', 'KÕLAR: helistan Sassile', 'KÕLAR: mängin "vaikus", maht sada']), 'bad'); } }, lopp(h, i, ara) { if (h >= 3) { o().vait = 1; G.toast('KÕLAR: (sosinal) head ööd, tõstjad'); G.add(50, 'uinutasid kõlari ära'); } else if (!ara) { if (viga('kolar') >= 3) { o().vait = o().juhe = 1; say('P', 'tõmbasin juhtme seinast. tehnoloogia', 2.8); G.add(20, 'võitsid kõlari juhtmega'); } else say('P', 'ta ei kuula. nagu eks', 2.4); } } }); })); },
    ok: () => !!o().vait && !M.nyyd, skip() { o().vait = 1; M.lopp(); }
  });

  const hingab = () => { const q = M.nyyd, c = document.getElementById('lmP')?.getContext('2d'); if (!q || !c) return; const h = clamp(1 - Math.abs(q.x - q.z) * 2.6, 0, 1), sees = Math.abs(q.x - q.z) < .12; c.fillStyle = '#2c2f34'; c.beginPath(); c.ellipse(46, 140, 14 + h * 13, 12 + h * 13, 0, 0, 7); c.fill(); c.strokeStyle = '#40e0ff'; c.lineWidth = 2 + h * 3; c.beginPath(); c.arc(46, 140, 5 + h * 11, 0, 7); c.stroke(); c.font = '700 14px "PT Sans",Arial,sans-serif'; c.textAlign = 'left'; c.fillStyle = sees ? '#b8ff9a' : '#a89a88'; c.fillText(sees ? 'hingab sisse' : '...', 266, 146); D().ring.scale.setScalar(1 + h * .35); };

  // the neighbour comes to look: into a cabinet, hold the hiccup
  const RADA = [[-4.6, -8], [-2, -7], [1, -4.6], [4.1, -4]], KAPIST = i => { const [x, z, a] = D().KAPID[i]; return { x, z, a, ex: x + Math.sin(a) * .95, ez: z + Math.cos(a) * .95 }; };
  const valja = () => { tee4 = null; naabriAra(); pysti(); peidus = 0; };
  const poe = i => {
    const k = KAPIST(i), [X, , Z] = koht(k.x, k.z), out = [...koht(k.ex, k.ez), nurk() + k.a];
    peidus = 1; P.sc = { duo: 1, kapp: 1, x: X, y: Y(), z: Z, face: nurk() + k.a, out, eye: 1, pose: m => { m.g.visible = false; }, vaade: M.vaade(koht(k.x + Math.sin(k.a) * .45, k.z + Math.cos(k.a) * .45, 1.5), koht(k.x + Math.sin(k.a) * 4, k.z + Math.cos(k.a) * 4 - 1.5, 1), [78, 62]) };
    if (!liistud) { liistud = M.el('div', 'tdL'); G.R.domElement.after(liistud); } liistud.style.display = ''; G.fx('clank'); naabriks(-5.6, -8); tee4 = { i, n: 0, t: 0, st: 'tuleb' };
    say('P', uus('kapis', ['siin haiseb nagu telefonioperaator', 'kõik kappi. KÕIK', 'ma olen nüüd kõne. ära võta vastu']), 2.6); G.toast(uus('kylg', ['kõrvalkapist: "mul on jalg ukse vahel"', 'kõrvalkapist: "keegi hingab mulle kõrva. ma loodan"', 'kõrvalkapist: "siin on sai. ma söön"']));
  };
  const NAABER = ['halloo. ma kuulsin raudu', 'kes jättis tule põlema', 'mul on hommikumantel ja õigused', 'siin lõhnab liköör ja jalad'];
  const hommik = samm({
    id: 'hommik', todo: () => tee4 ? 'ole vait, naaber on toas' : todo('keegi tuleb trepist, peitu vanasse kappi'), mark: () => tee4 ? null : tee(4.5, -4, 2.2, 'KAPP'),
    start() { this.cont(); G.toast('trepil: sussid. LAKS LAKS', 'huge'); M.jutt([['boge', 'tsss. keegi tuleb'], ['vargas', 'kappi jorr'], ['euro', 'olen väiksemas kapis maganud. see ei olnud kapp']]); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; valja(); koputab = 0; },
    tick(dt, t) {
      if (o().lainud) return; if (!tee4) { if (sees() && (koputab += dt) > 40) { koputab = 0; lisa(30); G.toast('trepil: "ma tulen nüüd päriselt"', 'bad'); } return; }
      if (!sees() || !naaber) return valja(); const q = tee4; q.t += dt;
      if (q.st == 'tuleb' || q.st == 'kaib') { const k = KAPIST(q.i), r = [...RADA.slice(0, 3), [k.ex - .6, k.ez]]; if (koni(...r[q.n], dt)) { say(naaber, NAABER[(q.n + vigu('kapp')) % 4], 2); if (++q.n >= r.length) { q.st = 'ukse'; q.t = 0; } } }
      else if (q.st == 'ukse') { const k = KAPIST(q.i), [X, , Z] = koht(k.x, k.z); naaber.g.rotation.y = Math.atan2(X - naaber.p.x, Z - naaber.p.z); if (q.t > 1.4 && !M.nyyd) { q.st = 'luks'; say('P', '*luks*', 1.2); M.noel({ nimi: 'LUKS TULEB. NEELA ALLA', nupp: 'Neela', mitu: 4, vaja: 2, laius: vigu('kapp') ? .34 : .28, kiirus: .9, valja: '', teeb(ok) { if (ok) M.toon(200, .15, .08, 'sine'); else { M.toon(520, .18, .14, 'square', 0, 300); say(naaber, uus('kuulis', ['mis see oli', 'kapp luksub', 'halloo, kapp']), 1.6); } }, lopp(h) { const n = h >= 2 ? 0 : viga('kapp'); q.t = 0; if (!n) { q.st = 'laheb'; say(naaber, uus('lahkub', ['vanad juhtmed. luksuvad jälle', 'ei kedagi. ma joon liiga vähe', 'kummitus. ühistule ei räägi']), 3); } else if (n >= 3) { q.st = 'laheb'; say(naaber, 'te olete unenägu. ma lähen magama tagasi', 3.4); G.add(10, 'naaber loobus sind uskumast'); } else { q.st = 'avab'; say(naaber, 'MAGAD SA KAPIS V', 2.4); G.fx('clank'); } } }); } }
      else if (q.st == 'avab') { if (q.t > 2.2) { valja(); o().myra = 25; G.toast('naaber läks ühistule kirjutama. tuleb tagasi', 'bad'); } }
      else if (q.st == 'laheb' && q.t > 1.6 && koni(-5.6, -8, dt)) { valja(); o().lainud = 1; G.add(70, 'kapp pidas saladust'); M.jutt([['kerb', 'see kapp on parem kui mu korter'], ['habe', 'ma oleks ta kinni võtnud. ja siis kallistanud']]); }
    },
    opts(l) { if (!sees() || o().lainud) return; if (tee4) { if (tee4.st != 'laheb') l.push({ ...opS('valja', 'Roni kapist välja', () => { M.lopp(); valja(); say('P', 'vara veel. ta vaatab', 2); }), lopp: 1 }); return; } if (P.sc) return; D().KAPID.forEach((k, i) => { const [x, z, a] = k; if (kaug(x + Math.sin(a) * .9, z + Math.cos(a) * .9) < .95) l.push(op('kappi', 'Poe kappi', () => poe(i))); }); },
    ok: () => !!o().lainud && !M.raagib, skip() { o().lainud = 1; M.lopp(); valja(); }
  });

  // old phones: the call jumps from one to another
  const KUTSE = [['toru: "keskjaam v. ühendage mind saunaga"', 'toru: "vale aparaat, suunan edasi"'], ['toru: "siin korter 1984. kes tõstab raskusi"', 'toru: "liin on katki, proovige teist"'], ['toru: "noormees, te hingate. ÜHENDAGE MIND VOODIGA"']];
  const TVASTUS = [['keskjaam', 'Ütle "keskjaam kuuleb"', 'ühendan. palun oodake kaheksa aastat'], ['vale', 'Ütle "vale number"', 'siin ei ole valesid numbreid, ainult valed inimesed'], ['pitsa', 'Telli pitsa', 'aasta on 1983. pitsat ei ole veel leiutatud']];
  const tel = i => { const [x, z, a] = D().TEL[i]; return [x + Math.sin(a) * .7, z + Math.cos(a) * .7]; }, torud = i => D()?.tel.forEach((q, j) => { q.h.position.y = .16; q.h.rotation.z = 0; if (j === i) { const t = performance.now() / 1000; if (t % 1.6 < .9) { q.h.position.y = .17 + Math.abs(Math.sin(t * 40)) * .03; q.h.rotation.z = Math.sin(t * 47) * .25; } } });
  const helin = samm({
    id: 'telefon', todo: () => todo(jaam ? 'vasta torusse midagi' : 'vana telefon heliseb, võta toru enne kui maja ärkab'), mark: () => { if (jaam) return null; const i = Math.min(2, o().tel || 0); return D() ? tee(...tel(i), 2, 'HELISEB') : tee(0, 0, 2, 'DUO'); },
    start() { this.cont(); G.toast('TRRRRRIN. 1975. aasta helistab', 'huge'); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; jaam = 0; kt = 0; },
    tick(dt) { const i = o().tel || 0; if (i > 2 || jaam) return torud(-1); torud(i); lisa(dt * 4, 84); if ((kt -= dt) < 0) { kt = 1.6; if (tuba()) for (let k = 0; k < 10; k++) M.toon(k % 2 ? 1180 : 940, .06, .07, 'square', k * .07); } },
    opts(l) { const i = o().tel || 0; if (!sees() || i > 2 || P.sc) return; if (jaam) return void TVASTUS.forEach(([id, t, vastu]) => { if (!(o().valed ||= []).includes(id)) l.push(op('t_' + id, t, () => { say('P', t.replace(/^Ütle "(.*)"$/, '$1').replace('Telli pitsa', 'üks pepperoni palun'), 2); G.toast('toru: "' + vastu + '"'); if (id == 'keskjaam') { jaam = 0; o().tel = 3; G.add(60, 'olid öö läbi keskjaama preili'); M.jutt([2.4, ['euro', 'kas see kõne läheb kuludesse v'], ['habe', 'mina olen IT-mees. tõmbasin juhtme ära']]); } else { o().valed.push(id); lisa(10, 90); } })); });
      if (kaug(...tel(i)) < 1.3) l.push(op('toru', 'Tõsta toru', () => { G.fx('clank'); if (i < 2) { G.toast(KUTSE[i][0]); o().tel = i + 1; kt = 1.4; lisa(-15); M.siis(1.8, () => G.toast(KUTSE[i][1], 'bad')); } else { jaam = 1; G.toast(KUTSE[2][0], 'huge'); } })); },
    ok: () => (o().tel || 0) > 2 && !M.raagib, skip() { o().tel = 3; jaam = 0; }
  });

  // load the bar for the last one: the plates live by the door, of course, and go over one at a time
  let kettad = null;
  const ketas = col => { const g = new T.Group(); G.mesh(new T.CylinderGeometry(.2, .2, .05, 14), G.mat(col), 0, 0, 0, g).rotation.z = PI / 2; G.mesh(new T.CylinderGeometry(.045, .045, .06, 8), G.mat(0x8a9298), 0, 0, 0, g).rotation.z = PI / 2; return g; }, VARV = [0xe2b01b, 0x2f8b45, 0xe2b01b, 0x2f8b45];
  const ketasAra = () => { if (kettad) for (const g of [...kettad.hunnik, ...kettad.kangil, kettad.kaes]) g.removeFromParent(); kettad = null; };
  const kettadPilt = () => { if (!D()?.kang) return; if (!kettad || kettad.kang !== D().kang) { ketasAra(); kettad = { kang: D().kang, hunnik: VARV.map((c, i) => { const g = ketas(c), [X, , Z] = koht(2.4, -.75); g.position.set(X, Y() + .04 + i * .055, Z); g.rotation.z = PI / 2; G.scene.add(g); return g; }), kangil: VARV.map((c, i) => { const g = ketas(c); g.position.x = (i % 2 ? 1 : -1) * (.57 - (i > 1 ? .06 : 0)); D().kang.add(g); return g; }), kaes: ketas(0xe2b01b) }; G.scene.add(kettad.kaes); } const n = o().kettad || 0, k = o().kaes || 0; kettad.hunnik.forEach((g, i) => g.visible = i < 4 - n - k); kettad.kangil.forEach((g, i) => g.visible = i < n); kettad.kaes.visible = !!k && sees(); if (k) { kettad.kaes.position.set(P.p.x + Math.sin(P.face) * .15 - Math.cos(P.face) * .48, P.p.y + .85, P.p.z + Math.cos(P.face) * .15 + Math.sin(P.face) * .48); kettad.kaes.rotation.y = P.face; } };
  const lae = samm({
    id: 'kettad', todo: () => todo(o().kaes ? 'vii ketas kangile. ära jookse, ta kõliseb' : `lae kang: too ukse juurest ketas, ${o().kettad || 0} / 4 peal`), mark: () => M.nyyd ? null : o().kaes ? tee(-1, -7.4, 1.8, 'KANG') : tee(2.4, -1, 1.6, 'KETTAD'),
    start() { Object.assign(o(), { kettad: 0, kaes: 0 }); this.cont(); M.jutt([['habe', 'viimane tõste tuleb raske. neli ketast juurde'], ['boge', 'kettad on ukse juures. muidugi']]); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; krigin = 0; },
    tick(dt) { kettadPilt(); P.kiirus = o().kaes && tuba() ? .7 : 1; if (o().kaes && sees() && P.jooks && (kt -= dt) < 0) { kt = 1.5; G.fx('clank'); lisa(12); say('P', uus('kolin', ['ketas laulab', 'aeglaselt, see on malm', 'kõlks. keegi ei kuulnud. keegi']), 1.8); } },
    opts(l) { if (!sees() || P.sc) return; if (!o().kaes) { if (kaug(2.4, -1) < 1.2) l.push(op('votaketas', 'Võta ketas', () => { o().kaes = 1; G.fx('pick'); say('P', uus('votan', ['uhh. raske nagu otsus', 'see on mu selja viimane päev', 'tasa, malm']), 2); })); return; } if (kaug(-1, -7.4) < 1.6) l.push(op('peale', 'Lükka ketas peale', () => M.noel({ nimi: 'LÜKKA TASA PEALE', nupp: 'Lükka', mitu: 3, vaja: 1, laius: .3, kiirus: .8, valja: '', teeb(ok) { M.toon(ok ? 420 : 900, .12, .1, ok ? 'sine' : 'square'); if (!ok) { lisa(9, 90); G.toast('KLÕNKS', 'bad'); } }, lopp() { o().kaes = 0; o().kettad = (o().kettad || 0) + 1; G.fx('clank'); if (o().kettad >= 4) G.add(50, 'kang on täis ja maja magab'); else G.toast(`${o().kettad} / 4 peal`); } }))); if (kaug(2.4, -1) < 1.6) l.push({ ...op('tagasi', 'Pane ketas tagasi', () => { o().kaes = 0; }), lopp: 1 }); },
    ok: () => (o().kettad || 0) >= 4, skip() { o().kettad = 4; o().kaes = 0; M.lopp(); P.kiirus = 1; }
  });

  // the last one, all together
  const ymber = () => { if (!sees() || peidus) return; [[-2.2, -8.7, PI / 2], [-.1, -9.45, -.3], [-1.9, -9.45, .4], [-1, -9.5, 0], [-2.5, -7.9, 1.9]].slice(0, G.crew.length).forEach(([x, z, a], i) => { const g = G.crew[i], [X, , Z] = koht(x, z); if (g.own && !g.own.lm && g.own !== M.peidus) return; M.laval(g, { x: X, y: Y(), z: Z, face: nurk() + a, pose: m => { for (const b of [m.armL, m.armR]) { b.rotation.x = -1.3; b.userData.k.rotation.x = -.3; } } }); }); };
  let jargus = 0, lopus = 0;
  const viimane = samm({
    id: 'viimane', todo: () => todo(o().valmis ? 'naaber tahab midagi öelda' : 'viimane tõste, kõik koos ja vaikselt'), mark: () => P.sc || o().valmis && sees() ? null : tee(-1, -7.4, 2, o().valmis ? 'NAABER' : 'KÕIK KOOS'),
    start() { this.cont(); M.jutt([['habe', 'viimane. kõik koos. sosinal'], ['boge', 'kes karjub, see saab süsti'], ['kerb', 'ma hoian kaabut, see on ka raskus']]); },
    cont() { G.varu.rahu = G.varu.kellSeis = true; jargus = 0; lopus = 0; },
    tick(dt) { P.kiirus = 1; kettadPilt(); if (jargus) ymber(); if (P.sc?.duo == 1 && !M.nyyd) pysti(); if (!o().valmis || !sees()) return; if (!lopus) { lopus = 1; naabriks(.4, -5); M.jutt([1, () => o().juhe ? say(naaber, 'UUS REKORD!!! PALJU ÕNNE!!!', 2.6) : G.toast('KÕLAR: UUS REKORD!!! PALJU ÕNNE!!!', 'huge'), () => M.toon(M.noot(72), .8, .15, 'square'), 1.6, ['habe', 'KES SELLE ÄRATAS'], () => say(naaber, 'ma olen terve aeg siin olnud', 2.8), 3, () => say(naaber, 'terve kamba peale üks latt. ma nägin kõike', 3), 3.2, () => say(naaber, 'andke pits, siis ma ei mäleta', 3), 3, ['boge', 'retsept: kaks pitsi enne magamaminekut'], ['vargas', 'pits ja sai, siis on ta meie oma'], () => { o().lopp = 1; }]); } if (naaber) naaber.g.rotation.y = Math.atan2(P.p.x - naaber.p.x, P.p.z - naaber.p.z); },
    opts(l) { if (!sees() || o().valmis || P.sc || kaug(-1, -7.4) > 1.9) return; l.push(op('koos', 'Haara kangist', () => { jargus = 1; const k = D().kang; P.sc = { duo: 1, x: koht(-1, -8)[0], y: Y(), z: koht(-1, -8)[2], face: nurk() + PI, out: [...koht(-1, -6.9), nurk() + PI], eye: 1.5, pose: (m, t) => { for (const b of [m.armL, m.armR]) { b.rotation.x = -1.2 - (k.position.y - 1.12) * 1.5; b.userData.k.rotation.x = -.4; } }, vaade: M.vaade(koht(2.4, -7.3, 2.8), koht(-1, -8.65, .85), [72, 48]) }; let q = 0; M.vahel({ nimi: 'TÕSTKE KOOS, VASAK JA PAREM', nupud: ['Vasak ots', 'Parem ots'], mitu: 8, teeb(p) { q = 1 - q; k.position.set(-1, 1.12 + p * .25, -8.72); k.rotation.z = (q ? .08 : -.08) * (1 - p); }, lopp() { G.toast('kõik hoiavad. nüüd koos alla'); pingile(); langeta('KOOS ALLA, SOSINAL', 1, () => { o().valmis = 1; pysti(); G.add(120, 'terve kamba lamades surumine, täiesti hääletult'); }); } }); })); },
    ok: () => !!o().lopp && !M.raagib, skip() { o().valmis = o().lopp = 1; M.lopp(); pysti(); }
  });

  return {
    id: 'tartu_duo', nimi: 'Öine trenn Duos',
    sammud: [hiili, alla, vait, hommik, helin, lae, viimane],
    lopp() { M.kinni(); peidus = 0; tee4 = null; naaber = null; pysti(); torud(-1); D()?.ring.material.color.setHex(0x30586a); el?.remove(); liistud?.remove(); document.getElementById('tdS')?.remove(); el = liistud = null; document.body.classList.remove('tduo'); P.kiirus = 1; ketasAra(); G.varu.rahu = G.varu.kellSeis = false; }
  };
});
