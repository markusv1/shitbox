// Things by the country roads worth stopping for: a berry and mushroom seller, a hitchhiker, a broken tractor, a speed camera and a man with a saw. Which tile has what is always the same.
Osa(G => {
  const { T, W, P, pick } = G, PI = Math.PI, rnd = (a, b) => a + Math.random() * (b - a);
  const Z = () => { const q = G.S.teeaared ||= {}; q.voetud ||= []; return q; };
  const LIIK = ['marjad', 'haaletaja', 'traktor', 'kaamera', 'saag'];
  const vaikne = () => !!(G.varu.rahu || G.varu.vait || G.varu.seltskond?.vaikne || G.lugu1);
  const mees = () => { const l = G.crew.filter(g => !g.own && !g.job && (P.car ? g.st == 'sees' : g.m.g.visible)); return l.length ? pick(l) : P; };
  const utle = (t, o, y) => G.say(o || mees(), t, 2.6, y);
  // one picture for every sign: four boards
  const sildid = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; const d = () => ['MARJAD SEENED', 'TRAKTOR KATKI', 'SAETÖÖD ODAVALT', 'TARTU v KUHUGI'].forEach((s, i) => { g.fillStyle = i == 3 ? '#b89a6a' : '#f0e8d0'; g.fillRect(0, i * 64, 256, 64); g.fillStyle = '#2a2018'; g.font = 'bold 28px "Lilita One","Arial Black",sans-serif'; g.fillText(s, 128, i * 64 + 34, 240); }); d(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; document.fonts?.load('28px "Lilita One"', 'ÄÕ').then(() => { d(); t.needsUpdate = true; }, () => {}); return W.vmat({ map: t }); })();
  function silt(i, w, x, y, z) { const h = w / 4, g = new T.PlaneGeometry(w, h), u = g.attributes.uv; for (let k = 0; k < 4; k++) u.setY(k, 1 - (i + (u.getY(k) > .5 ? 0 : 1)) / 4); const m = new T.Mesh(g, sildid); m.position.set(x, y, z); return m; }
  const mat = W.vmat({ vertexColors: true });
  const kast = (x, y, z, w, h, d, c) => ['k', x, y, z, w, h, d, c];
  const ASI = {
    marjad: () => [kast(0, .75, 0, 1.7, .07, .7, 0x8a5a2f), ...[1, -1].flatMap(s => [1, -1].map(q => kast(s * .75, .37, q * .27, .08, .74, .08, 0x6a4420))), ...[[-.65, 0x2a2a6a], [-.4, 0x2a2a6a], [-.15, 0x8a1c2a], [.1, 0xd8a020]].map(([x, c]) => kast(x, .9, .05, .18, .22, .18, c)), kast(.55, .86, 0, .45, .14, .35, 0x9a7a4a), ...[0, 1, 2, 3, 4].map(i => kast(.4 + i % 3 * .14, .96, -.08 + (i % 2) * .14, .11, .09, .11, 0xe0921a)), kast(1.15, .25, .1, .4, .5, .4, 0x9a7a4a), ...[1, -1].map(s => kast(s * .8, 1.1, -.36, .06, 1.5, .06, 0x6a4420))],
    haaletaja: () => [kast(.55, .22, -.1, .5, .44, .3, 0x6a3a2a), kast(.55, .48, -.1, .2, .08, .06, 0x222222), kast(-.75, .5, 0, .05, 1, .05, 0x6a4420)],
    traktor: () => [kast(1.7, .2, .9, .5, .38, .3, 0xb8321c), kast(1.6, .03, .3, .5, .04, .07, 0x9a9da2), kast(1.9, .03, -.1, .07, .04, .4, 0x9a9da2), kast(-1.6, .55, 1.9, .06, 1.1, .06, 0x6a4420), ['r', -1.55, .2, .2, .4, .25, 0x161616]],
    kaamera: () => [kast(0, .9, 0, .16, 1.8, .16, 0x5a5e64), kast(0, 2.1, 0, .6, .75, .5, 0x8a9098), kast(0, 2.52, 0, .66, .08, .56, 0xd8d020), kast(0, 2.25, .27, .26, .26, .06, 0x111111), kast(0, 2.25, .31, .12, .12, .03, 0x3a5a8a), kast(0, 1.88, .27, .34, .14, .04, 0xd8d8d0)],
    saag: () => [...[[-.5, .2], [0, .2], [.5, .2], [-.25, .55], [.25, .55]].map(([x, y]) => ['p', 1.5 + x, y, 0, .22, 2.2, 0x7a5436]), ...[[-.5, .2], [0, .2], [.5, .2], [-.25, .55], [.25, .55]].map(([x, y]) => ['p', 1.5 + x, y, 0, .18, 2.22, 0xd8b070]), kast(-.9, .25, .3, .55, .5, .55, 0x7a5436), kast(-.9, .51, .3, .45, .02, .45, 0xd8b070), kast(0, .9, .42, .34, .24, .3, 0xe0601a), kast(0, .86, .84, .07, .09, .6, 0xb8bcc2), ...[0, 1, 2, 3, 4, 5].map(i => kast(-1.3 + i * .23, .015, -.3 + (i * 7 % 5) * .2, .12, .02, .1, 0xd8b070))]
  };
  const INIM = {
    marjad: { x: 0, z: -.65, o: { naine: true, vanus: 72, muts: 1 }, pose: 'seisab' },
    haaletaja: { x: 0, z: 0, o: { vanus: 28, seljakott: 1 }, pose: null },
    traktor: { x: 1.3, z: .55, a: -1.9, o: { vanus: 55, muts: 1 }, pose: 'seisab' },
    saag: { x: 0, z: 0, o: { vanus: 45, habe: 1, muts: 1 }, pose: 'seisab' }
  };
  const TERE = { marjad: ['vaata, memm müüb', 'seened, peatu'], haaletaja: ['keegi hääletab', 'võtame peale v'], traktor: ['traktor on kutu', 'mees vajab abi v tal on lõbus'], saag: ['seal saetakse', 'mees saega, ära sõida ligi'], kaamera: ['KAAMERA', 'pidur, kaamera'] };
  const rida = new Map(), asjad = new Map(); let T1 = 0, tuulT = 0, vP = null;
  const valk = document.createElement('div'); valk.style.cssText = 'position:fixed;inset:0;z-index:3;background:#fff;pointer-events:none;opacity:0;transition:opacity .35s'; document.body.append(valk);
  const plaksta = () => { valk.style.transition = 'none'; valk.style.opacity = .85; void valk.offsetWidth; valk.style.transition = 'opacity .35s'; valk.style.opacity = 0; }; // one flash, never repeated
  // a place by the road of a tile: x, z, the way the road runs, facing the road
  function paik(t, r) {
    const l = []; for (const q of t.r) if (q.c <= 1 && !q.lvl && q.w >= 4) for (let i = 1; i < q.pts.length; i++) { const [a, b] = q.pts[i - 1], [c, d] = q.pts[i]; if (Math.hypot(c - a, d - b) > 14) l.push([t.x + (a + c) / 2, t.z + (b + d) / 2, Math.atan2(c - a, d - b), q.w]); }
    for (let n = 0; n < 8 && l.length; n++) { const [x, z, h, w] = l[r() * l.length | 0], s = r() < .5 ? 1 : -1, d = w / 2 + 2.6, X = x + Math.cos(h) * d * s, Zz = z - Math.sin(h) * d * s; if (!W.on(X, Zz)) return null; const m = W.mask(X, Zz); if (m == 1 || m == 2 || m == 13 || m > 19 || W.hits(X, W.ground(X, Zz) + .4, Zz, 2, 1.2)) continue; return { x: X, z: Zz, a: Math.atan2(x - X, z - Zz), h }; }
    return null;
  }
  function tee(k, liik, t, q) {
    const y = W.ground(q.x, q.z), g = new T.Group(), M = G.varu.maanteel; g.position.set(q.x - t.x, y, q.z - t.z); g.rotation.y = q.a; t.g.add(g);
    const m = new T.Mesh(M.lame(ASI[liik]()), mat); m.geometry.userData.yhine = 0; g.add(m);
    const e = { k, liik, t, g, x: q.x, y, z: q.z, a: q.a, inim: null, aeg: 0, n: 0 };
    const maha = (lx, lz) => [q.x + lx * Math.cos(q.a) + lz * Math.sin(q.a), q.z - lx * Math.sin(q.a) + lz * Math.cos(q.a)], ring = (lx, lz, rr, h) => { const [X, Z] = maha(lx, lz); t.ring(X - t.x, Z - t.z, rr, h); };
    if (liik == 'marjad') { g.add(silt(0, 1.7, 0, 1.7, -.32)); ring(-.45, 0, .45, 1); ring(.45, 0, .45, 1); }
    if (liik == 'traktor') { const tr = M.traktor(0x3f8a4a); tr.rotation.y = PI / 2; tr.position.set(0, 0, -.6); g.add(tr, silt(1, 1.3, -1.6, 1.25, 1.94)); ring(-.8, -.6, 1, 2); ring(.8, -.6, 1, 2); }
    if (liik == 'kaamera') { g.rotation.y = q.h + (Math.sin(q.a - q.h) > 0 ? PI : 0); ring(0, 0, .25, 2.4); }
    if (liik == 'saag') { const post = new T.Mesh(M.lame([1, -1].map(s => kast(-1.6 + s * .7, .65, -.63, .06, 1.3, .06, 0x6a4420))), mat); post.geometry.userData.yhine = 0; g.add(post, silt(2, 1.6, -1.6, 1.3, -.59)); ring(1.5, -.6, .7, .8); ring(1.5, .6, .7, .8); ring(-.9, .3, .35, .5); }
    if (liik == 'haaletaja') { if (Z().voetud.includes(k) || Z().peal) { g.visible = false; e.tyhi = 1; } else g.add(silt(3, 1, -.75, 1.1, .04)); }
    const I = INIM[liik]; if (I && !e.tyhi && G.varu.rahvas) { const [X, Z2] = maha(I.x, I.z), p = G.varu.rahvas.kuju({ ...I.o, pose: I.pose }, W.juhus(k.length * 977 + Math.abs(Math.round(q.x * 3 + q.z)))); p.g.position.set(X, W.ground(X, Z2), Z2); p.g.rotation.y = q.a + (I.a || 0); G.scene.add(p.g); e.inim = p; e.ip = p.g.position; ring(I.x, I.z, .3, 1.7); if (liik == 'haaletaja') { p.armR.rotation.set(-.15, 0, -1.35); p.armR.userData.k.rotation.x = -.5; } }
    asjad.set(k, e);
  }
  const ara = k => { const e = asjad.get(k); if (!e) return; e.inim?.vaba(); e.g.removeFromParent(); e.g.traverse(c => c.isMesh && c.material === mat && !c.geometry.userData.yhine && c.geometry.dispose()); asjad.delete(k); };
  const koik = () => { for (const k of [...asjad.keys()]) ara(k); };
  function vali(t) { // what this tile has, if anything
    if ((t.b?.length || 0) > 40 || window.TASE?.tallinnas(t.x + 128, t.z + 128)) return null;
    const r = W.juhus(t.i * 7919 + t.j * 104729 + 17); r(); if (r() > .4) return null; return { liik: LIIK[r() * LIIK.length | 0], r };
  }
  const inim = e => ({ p: e.ip });
  function peale(e) { const q = Z(); q.peal = { m: 0, n: 0 }; q.voetud.push(e.k); if (q.voetud.length > 40) q.voetud.shift(); e.inim?.vaba(); e.inim = null; e.tyhi = 1; e.g.visible = false; G.fx('gulp'); utle('aitäh, hea auto', { p: G.car.p, st: 'sees' }, 2.4); G.add(20, 'võtsid hääletaja peale'); G.save(); }
  const PEAL = ['mul on ainult kaks peatust minna, v kakssada', 'see iste on märg', 'mu eks sõitis täpselt samamoodi', 'raadio ei tööta v', 'ma olen tegelikult taimetark', 'kas siin süüa on', 'ma nägin ükskord põtra bussis', 'vaata teed, mitte mind'];
  function soit(dt) {
    const q = Z(), p = q.peal; if (!p) return; const d = vP ? Math.hypot(P.p.x - vP.x, P.p.z - vP.z) : 0; if (!P.car || d > 30 * Math.max(dt, .05)) return; p.m += d; p.aeg = (p.aeg || 0) + dt;
    if (p.aeg > 7 && p.m > 60) { p.aeg = 0; utle(PEAL[p.n++ % PEAL.length], { p: G.car.p, st: 'sees' }, 2.4); }
    if (p.m > 700 && Math.abs(G.car.s) < 14) { delete q.peal; G.eur += 5; G.toast('+5 €  hääletaja maksis ja jooksis', ''); utle('siin maha, aitäh', { p: G.car.p, st: 'sees' }, 2.4); G.hiljem(2, () => utle(pick(['ta jättis oma sokid', 'kus ta nüüd läheb, siin pole midagi', 'viis eurot, me oleme takso']))); G.save(); }
  }
  const osta = (nimi, hind, jutt) => { if (!G.maksa(hind)) return G.toast('raha pole, memm ei anna võlgu', 'bad'); G.fx('gulp'); G.add(10, `sõid ära: ${nimi}`); const e = [...asjad.values()].find(e => e.liik == 'marjad' && e.inim); if (e) utle(jutt, inim(e)); G.hiljem(1.6, () => utle(pick(['see seen vaatas mind', 'hambad on sinised', 'kõht ütles aitäh, v ei', 'memm teab mida müüb']))); G.save(); };
  const jutt = (e, l) => { utle(l[e.n++ % l.length], inim(e)); G.fx('hit'); };
  const NUPUD = {
    marjad: e => [['Osta mustikaid 3 €', () => osta('mustikad', 3, 'ise korjasin, eile v mullu')], ['Osta kukeseeni 4 €', () => osta('toored kukeseened', 4, 'toorelt v. ole siis mees')], ['Räägi müüjaga', () => jutt(e, ['noored ei korja enam midagi', 'see koht on saladus, ära küsi', 'karu aitas korjata, võttis pool', 'ma istun siin üheksakümnendast saati'])]],
    haaletaja: e => e.inim ? [['Räägi hääletajaga', () => jutt(e, ['ma ootan siin teisipäevast', 'sõidad Tartu poole v kuhugi poole', 'autoga tule, jalgsi ma ise ka saan', 'kõik sõidavad mööda, isegi buss'])]] : [],
    traktor: e => [[e.n < 3 ? 'Lükka traktorit' : 'Patsuta traktorit', () => { if (e.n >= 3) return utle('ta magab nüüd', inim(e)); e.n++; G.fx('hit'); G.cheer(P); if (e.n < 3) utle(['veel, ta juba mõtleb', 'peaaegu, puristas'][e.n - 1], inim(e)); else { utle('LÄKS KÄIMA', inim(e)); G.varu.helid?.mangi('romu', e.x, e.z, .8); e.tossab = 20; G.add(40, 'ajasid traktori käima'); G.hiljem(2.5, () => utle('suri ära. aitäh ikka', inim(e))); } }], ['Küsi mis katki', () => jutt(e, ['kõik peale raadio', 'diisel sai otsa, v naine jõi ära', 'mootor on, soovi pole', 'ta on solvunud, ma ütlesin halvasti'])]],
    kaamera: e => [['Naerata kaamerale', () => { plaksta(); G.fx('hit'); G.toast(pick(['ilus pilt, saadame emale', 'kaamera palus uuesti, silmad kinni', 'jalakäija, trahvi pole'])); }]],
    saag: e => [['Küsi saemehelt', () => jutt(e, ['kõik sõrmed alles, üheksa tükki', 'ma saen ainult oma metsa, v naabri oma', 'kett on nüri, mina ka', 'küttepuud on uus pank'])], ['Aita puid tassida', () => { if (e.abi) return utle('aitab küll, sa tassid valesse kohta', inim(e)); e.abi = 1; G.cheer(P); G.fx('hit'); G.add(30, 'tassisid kolm halgu'); utle('tubli, palka ei saa', inim(e)); }]]
  };
  function lahim() { let b = null, bd = P.car ? 9 : 3.6; for (const e of asjad.values()) { if (!e.g.visible) continue; const d = Math.hypot(e.x - P.p.x, e.z - P.p.z); if (d < bd) { bd = d; b = e; } } return b; }
  function tick1(e, dt) {
    const d = Math.hypot(e.x - P.p.x, e.z - P.p.z); e.aeg -= dt;
    const lubatud = (e.t.b?.length || 0) > 15 ? 50 : 90; if (e.liik == 'kaamera' && P.car && d < 11 && Math.abs(G.car.s) * 3.6 > lubatud + 3 && e.aeg < 0) { e.aeg = 30; plaksta(); const v = Math.round(Math.abs(G.car.s) * 3.6); G.toast(`kiiruskaamera: ${v} km/h, lubatud ${lubatud}. ${pick(['pilt läks emale', 'trahv kadus postis ära', 'kaamera naeris', 'järgmine kord naerata'])}`, 'bad'); G.hiljem(.8, () => utle(pick(['sa jäid pildile, suu lahti', 'see oli minu parem külg', 'saada mulle ka koopia', 'ma ütlesin PIDUR']))); }
    if (e.liik == 'saag' && d < 60 && e.aeg < 0) { e.aeg = rnd(5, 11); G.varu.helid?.mangi('saag', e.x, e.z, .7); }
    if (e.liik == 'saag' && e.inim && d < 80) e.inim.g.position.y = W.ground(e.ip.x, e.ip.z) + Math.sin(T1 * 9) * .008;
    if (e.liik == 'traktor' && (tuulT -= dt) < 0 && d < 70) { tuulT = e.tossab > 0 ? .25 : .9; G.puff(new T.Vector3(e.x + Math.cos(e.a) * .1, e.y + 2.5, e.z - Math.sin(e.a) * .1), e.tossab > 0 ? 5 : 2, 0x55555a, { sp: .5, up: 1.6, s: .12 }); } if (e.tossab > 0) e.tossab -= dt;
    if (e.liik == 'haaletaja' && e.inim && d < 40) e.inim.g.rotation.y = Math.atan2(P.p.x - e.ip.x, P.p.z - e.ip.z);
    if (d < (e.liik == 'kaamera' ? 60 : 35) && !e.tervitas && !vaikne() && (rida.get(e.liik) || 0) < T1) { e.tervitas = 1; rida.set(e.liik, T1 + 90); utle(pick(TERE[e.liik])); }
  }
  G.varu.teeaared = { asjad, tee, paik }; // for tests
  return {
    id: 'teeaared', fresh: () => ({ voetud: [] }), start() { koik(); vP = null; }, cont() { koik(); vP = null; }, tileOff(t) { ara(t.i + '_' + t.j); },
    opts(o) {
      if (P.sc || P.f || W.ilm || P.lend) return; const e = lahim(); if (!e) return;
      if (P.car) { if (e.liik == 'haaletaja' && e.inim && Math.abs(G.car.s) < 3) o.push(G.op('tee_peale', 'Võta hääletaja peale', () => peale(e))); return; }
      NUPUD[e.liik](e).forEach(([l, fn], i) => o.push(G.op('tee_' + e.liik + i, l, fn)));
    },
    tick(dt) {
      T1 += dt; soit(dt); vP = (vP || P.p.clone()).copy(P.p); if (W.tuba || W.ilm) return;
      for (const t of W.tiles.values()) { const k = t.i + '_' + t.j, e = asjad.get(k); if (e) { if (e.t !== t) ara(k); continue; } if (!t.r || !t.g || Math.abs(t.x + 128 - P.p.x) > 330 || Math.abs(t.z + 128 - P.p.z) > 330) continue; const v = vali(t); if (!v) continue; const q = paik(t, v.r); if (q) { tee(k, v.liik, t, q); break; } }
      for (const [k, e] of asjad) { if (W.tiles.get(e.t.i * 4096 + e.t.j) !== e.t) { ara(k); continue; } tick1(e, dt); }
    }
  };
});
