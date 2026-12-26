// Insides of the old farm: the barn-dwelling (stove room with drying poles, threshing floor, chamber), the log sauna (anteroom and steam room, some full of soot), granary, cellar and hay barn.
{
  const PI = Math.PI, H2 = PI / 2, max = Math.max, min = Math.min, abs = Math.abs;
  const KOIK = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
  const utle = (K, o, t) => K.G.say?.(o, t, 3), teade = (K, t) => K.G.toast?.(t), heli = (K, n) => K.G.fx?.(n), punktid = (K, n, t) => K.G.add?.(n, t);
  // an action that says its lines one after another and pays once
  const tegu = (K, p, id, label, lines, o = {}) => { let i = K.rnd() * lines.length | 0; K.tegu({ id, x: p.fx, z: p.fz, r: 1.15, label, fn: () => { teade(K, lines[i++ % lines.length]); if (o.heli) heli(K, o.heli); if (o.p && !K.o[id]) { K.o[id] = 1; punktid(K, o.p, o.why); } o.fn?.(); } }); };
  const olu = (K, id, t) => { const G = K.G; if (K.o[id] || !G.item?.beer || G.S?.hand) return teade(K, K.o[id] ? 'tühi. ise jõid' : 'käed on juba täis'); K.o[id] = 1; G.take?.('beer'); teade(K, t); };
  // log walls: the grooves between the logs, the windows stay free
  function seinad(K, col, soon, porand, lagi, korg = 3.1) {
    K.h = min(K.h, korg);
    const { x0, x1, z1, h } = K, g = K.mat(soon), ay = 1.1, ah = .62;
    K.valis({ m: K.mat(col), porand: K.mat(porand), lagi: K.mat(lagi), aken: 'reas', aw: .7, ay, ah, samm: 3.4 });
    for (let y = .27; y < h - .08; y += .27) { if (y > ay - .06 && y < ay + ah + .06) continue; for (const x of [x0 + .006, x1 - .006]) K.box(x - .006, y, 0, x + .006, y + .025, z1, g, false); K.box(x0, y, z1 - .012, x1, y + .025, z1, g, false); for (const [a, b] of [[x0, -.62], [.62, x1]]) if (b > a) K.box(a, y, 0, b, y + .025, .012, g, false); }
    for (const x of [x0 + .08, x1 - .08]) for (const z of [.08, z1 - .08]) K.box(x - .08, 0, z - .08, x + .08, h, z + .08, g, false);
  }
  // furniture against the walls of a zone: never on a doorway, a lane of .8 m between things of different walls
  function ruum(K, z) {
    const on = [], keela = (x0, z0, x1, z1) => on.push({ x0, z0, x1, z1, s: -1 });
    const vaba = (q, s) => on.every(o => { const m = o.s == s || o.s < 0 ? .03 : .8; return q.x1 + m <= o.x0 || q.x0 - m >= o.x1 || q.z1 + m <= o.z0 || q.z0 - m >= o.z1; });
    // walls: 0 front (z0), 1 at x1, 2 back (z1), 3 at x0
    const koht = (w, d, seinad = [2, 1, 3, 0]) => { for (const s of seinad) { const pikk = s % 2 ? z.z1 - z.z0 : z.x1 - z.x0, sygav = s % 2 ? z.x1 - z.x0 : z.z1 - z.z0; if (w > pikk - .1 || d > sygav - .8) continue;
      for (let i = 0, n = Math.ceil((pikk - w - .1) / .25); i <= n; i++) { const k = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * .25, t = pikk / 2 + k; if (t - w / 2 < .04 || t + w / 2 > pikk - .04) continue;
        const x = s == 1 ? z.x1 - d / 2 - .03 : s == 3 ? z.x0 + d / 2 + .03 : z.x0 + t, zz = s == 0 ? z.z0 + d / 2 + .03 : s == 2 ? z.z1 - d / 2 - .03 : z.z0 + t, hw = (s % 2 ? d : w) / 2, hd = (s % 2 ? w : d) / 2, q = { x0: x - hw, x1: x + hw, z0: zz - hd, z1: zz + hd, s };
        if (!vaba(q, s)) continue; on.push(q); const a = [0, -H2, PI, H2][s]; return { x, z: zz, a, fx: x + Math.sin(a) * (d / 2 + .45), fz: zz + Math.cos(a) * (d / 2 + .45), w, d }; } }
      return null; };
    const asi = (nimi, w, d, seinad, o = {}) => { const p = koht(w, d, seinad); if (p) K.asi(nimi, p.x, p.z, p.a, { ...o, w, d }); return p; };
    return { ...z, keela, koht, asi, W: z.x1 - z.x0, D: z.z1 - z.z0, cx: (z.x0 + z.x1) / 2, cz: (z.z0 + z.z1) / 2 };
  }
  // cuts the free rectangle into zones with a doorway between each two; the zone of the outer door comes first
  function tsoonid(K, osad, vahesein) {
    const { x0, x1, z1 } = K, W = x1 - x0, pikuti = W >= z1 ? 0 : 1, L = pikuti ? z1 : W, a = pikuti ? 0 : x0, L1 = a + L, cuts = [];
    for (const f of osad) { let c = a + L * f; if (pikuti) c = max(c, 2.3); else if (abs(c) < 1.35) c = c < 0 ? -1.35 : 1.35; if (c - (cuts.at(-1) ?? a) >= 1.9 && L1 - c >= 1.9) cuts.push(c); }
    const m = K.mat(vahesein), l = [a, ...cuts, L1], Z = l.slice(0, -1).map((v, i) => pikuti ? { x0, x1, z0: v + (i ? .07 : 0), z1: l[i + 1] - (i < cuts.length ? .07 : 0) } : { x0: v + (i ? .07 : 0), x1: l[i + 1] - (i < cuts.length ? .07 : 0), z0: 0, z1 }), R = Z.map(z => ruum(K, z));
    cuts.forEach((c, i) => { const at = pikuti ? max(.75, min(W - .75, -x0)) : min(z1 - .75, max(.75, min(z1 / 2, 3))), U = [[at, 1.15]];
      if (pikuti) K.sein(x0, c, x1, c, { m, uks: U }); else K.sein(c, 0, c, z1, { m, uks: U });
      for (const r of [R[i], R[i + 1]]) pikuti ? r.keela(x0 + at - .7, c - 1.05, x0 + at + .7, c + 1.05) : r.keela(c - 1.05, at - .7, c + 1.05, at + .7); });
    const E = R.findIndex(r => r.x0 <= 0 && r.x1 >= 0 && r.z0 <= .5); const sisse = R[max(0, E)]; sisse.keela(-.8, 0, .8, 1.5);
    if (K.nmax) { const p = sisse.koht(2.4, 1.2, [1, 3]); if (p) K.trepp(p.x, p.z - 1.2, 0); else K.lift(min(1.2, x1 - .8), .12, 0); }
    return [sisse, ...R.filter(r => r != sisse).sort((p, q) => q.W * q.D - p.W * p.D)];
  }
  const tuli = (K, r, col = 0xffb060, p = 7) => K.valgus(r.cx, min(K.h - .35, 2.4), r.cz, col, p, max(7, r.W, r.D) + 2);
  const suits = b => (+b.id || 0) * 7919 % 100 < 28; // the same houses as outside have no chimney

  // ---------- the barn-dwelling
  function rehetuba(K, r) {
    tuli(K, r, 0xff9a48, 9);
    const w = min(r.W * r.D > 40 ? 3.2 : 2.3, r.W - .3, max(1.4, r.D - 1.2)), a = r.asi('talu_reheahi', w, min(w > 2.5 ? 2.1 : 1.7, r.D - 1, r.W - 1), [2, 3, 1], { h: min(K.h - .5, w > 2.5 ? 2.5 : 2.1) });
    if (a) { tegu(K, a, 'ahi', 'Küta ahju', ['viskasid halu sisse. ahi ei märganud', 'ahju peal magab keegi aastast 1987', 'suits läheb kõikjale peale välja', 'siin küpses leib ja üks vanaonu'], { heli: 'sizzle', p: 60, why: 'kütsid reheahju' }); const k = a.d / 2 + .75; K.asi('talu_parred', a.x + Math.sin(a.a) * k, a.z + Math.cos(a.a) * k, a.a, { y: K.h - .55, w: min(a.w + .3, r.W - .2), d: 1.3 }); }
    const l = r.asi('laud', 1.5, .8, [1, 3, 0, 2]); if (l) { tegu(K, l, 'leib', 'Söö leiba', ['leib on kõva nagu talumehe arvamus', 'kama. kurku kinni, hinge sisse', 'silgusoolvesi kaussi. kastsid sisse', 'keegi on kooriku ära söönud. vana komme'], { heli: 'gulp', p: 40, why: 'sõid talu leiba' }); r.asi('talu_pink', min(1.6, l.w + .1), .36, [1, 3, 0, 2]); }
    const h = r.asi('talu_hall', 1, .6); if (h) tegu(K, h, 'hall', 'Kiigu hälli', ['häll kriuksub. sees on kurk', 'laulsid unelaulu, häll jäi kuulama', 'laps kasvas suureks ja kolis Soome', 'kiikusid liiga kõvasti, kurk lendas'], { p: 30, why: 'kiigutasid kurki' });
    const k = r.asi('talu_kirst', 1.15, .55); if (k) tegu(K, k, 'kirst', 'Tee kirst lahti', ['seitse paari villaseid sokke, kõik vasakud', 'rahvariided. vöö on pikem kui tuba', 'kaasavara: lusikas ja solvumine', 'kirstus on väiksem kirst. selles on nööp'], { heli: 'open', p: 30, why: 'tuhlasid kaasavaras' });
    r.asi('talu_pang', .45, .45); r.asi('talu_pink', 1.4, .36);
    if (r.W * r.D > 40) { r.asi('talu_pink', 1.8, .36); r.asi('talu_kott', 1.1, .6); r.asi('puuriit', 1.6, .45); r.asi('talu_purgid', 1.4, .36); r.asi('talu_riistad', 1.4, .2, [3, 1, 2, 0]); }
    if (r.W * r.D > 9) K.inimene({ x: r.cx, z: max(2.2, r.cz - .3), a: PI, pose: 'seisab', nimi: K.pick(['vanaema', 'peremees', 'perenaine']), jutt: ['uks kinni, soe läheb õue', 'kas sa oled rehel käinud v', 'mina seda telefoni ei usu', 'korsten on uhkuse asi', 'söö, sa oled nagu reha', 'sauna küttis keegi eile. vist'] });
  }
  function rehealune(K, r) {
    tuli(K, r, 0xffd8a0, 7);
    const h = r.asi('talu_heinad', min(1.9, r.W - .2), 1.3, [2, 1, 3]); if (h) tegu(K, h, 'hein', 'Hüppa heina', ['nõel leitud. ribide vahelt', 'heinas magas kass, enam ei maga', 'hein on pükstes nädala', 'pehme maandumine, kõva aevastus'], { heli: 'hit', p: 50, why: 'hüppasid heina' });
    r.asi('talu_heinad', 1.5, 1.1, [2, 3, 1]);
    const t = r.asi('talu_riistad', 1.4, .2, [3, 1, 2, 0]); if (t) tegu(K, t, 'koot', 'Peksa rehte', ['peksid tund aega õhku', 'koot tuli tagasi. otsmikku', 'kolm tera tuli kätte. saak', 'vanaisa oleks nutnud'], { heli: 'hit', p: 60, why: 'peksid reht' });
    const v = r.asi('talu_veski', .8, .8); if (v) tegu(K, v, 'veski', 'Jahvata', ['jahvatasid oma küünt', 'jahu tuli peotäis, higi ämbritäis', 'kivi käib ringi, mõte ka'], { heli: 'clank', p: 40, why: 'jahvatasid käsikiviga' });
    r.asi('talu_kott', 1.1, .6); r.asi('talu_ratas', 1.2, .35); r.asi('talu_kott', 1.1, .6);
    const o = r.asi('tynn', .7, .7); if (o) K.tegu({ id: 'kali', x: o.fx, z: o.fz, r: 1.15, label: 'Vaata tünni', fn: () => olu(K, 'tynn', 'tünni taga oli peremehe õlu') });
    if (r.W * r.D > 40) { r.asi('talu_heinad', 1.9, 1.4); r.asi('talu_heinad', 1.6, 1.2); r.asi('talu_ratas', 1.2, .35); r.asi('talu_salv', 1.4, .7, [2, 3, 1], { v: 1 }); r.asi('redel', .6, .3); r.asi('puuriit', 1.8, .45); }
    if (r.W > 3.2 && r.D > 3.2) K.inimene({ x: r.cx, z: r.cz, a: K.rnd() * 6, pose: 'tootab', nimi: 'rehepapp', jutt: ['vanakurat võlgneb mulle', 'mis siit kaob, see on minu', 'ära seda kotti puutu', 'ma ei varasta, ma hoian', 'kratt on remondis'] });
  }
  function kamber(K, r) {
    tuli(K, r, 0xffcf90, 5);
    const v = r.asi('voodi', min(1.3, r.W - .3), 2, [2, 1, 3]); if (v) tegu(K, v, 'voodi', 'Viska pikali', ['õlgkott torgib igast küljest', 'voodi on 1,5 m. sina ei ole', 'magasid minuti, lutikas terve öö'], { heli: 'heart', p: 30, why: 'magasid õlgkotil' });
    const k = r.asi('talu_kirst', 1.15, .55); if (k) tegu(K, k, 'kirst2', 'Tee kirst lahti', ['kiri: tule koju, kartul tahab võtta', 'pudel villase sokis. tühi', 'hõbesõlg. ei, pudelikork'], { heli: 'open', p: 30, why: 'tuhlasid kirstus' });
    r.asi('talu_pink', 1.4, .36); r.asi('nagi', .95, .34);
  }
  function rehi(b, n, K) {
    seinad(K, 0x8a6a48, 0x4a3624, 0x75624a, 0x2e241c);
    if (n) { const r = tsoonid(K, [], 0x6a5036)[0]; tuli(K, r, 0xffd8a0, 6); const h = r.asi('talu_heinad', 1.8, 1.3); if (h) tegu(K, h, 'lakk', 'Heida heina', ['lakas lõhnab nagu suvi ja hiir', 'keegi norskab siin juba'], { heli: 'heart' }); r.asi('talu_heinad', 1.7, 1.2); r.asi('talu_kott', 1.1, .6); return; }
    const l = tsoonid(K, K.x1 - K.x0 >= 9 || K.z1 >= 9 ? [.37, .7] : [.55], 0x74583c);
    rehetuba(K, l[0]); if (l[1]) rehealune(K, l[1]); if (l[2]) kamber(K, l[2]); else if (!l[1]) { rehealune(K, l[0]); kamber(K, l[0]); }
    for (const r of l.slice(3)) kamber(K, r);
  }

  // ---------- the sauna
  function aur(K, x, z) { const T = THREE, m = new T.MeshBasicMaterial({ color: 0xf4f2ee, transparent: true, opacity: 0, depthWrite: false }), g = new T.IcosahedronGeometry(.2, 1), l = []; for (let i = 0; i < 9; i++) { const k = K.lahti(K.mesh(g, m, x, 1, z)); k.visible = false; l.push(k); }
    let t = 9; K.tick(dt => { if (t > 3.5) return; t += dt; m.opacity = max(0, .5 - t * .15); l.forEach((k, i) => { k.visible = t < 3.4; k.position.set(x + Math.sin(i * 2.4) * t * .28, .9 + t * (.25 + (i % 3) * .18), z + Math.cos(i * 2.4) * t * .28); k.scale.setScalar(.5 + t * .55); }); }); return () => { t = 0; }; }
  function saun(b, n, K) {
    const s = suits(b); if (s) seinad(K, 0x3e332a, 0x1c1612, 0x4a3c30, 0x17120e, 2.6); else seinad(K, 0xc49a64, 0x8a6438, 0x9a7a54, 0x8a6a46, 2.6);
    const W = K.x1 - K.x0, kaks = max(W, K.z1) >= 4.2, l = tsoonid(K, kaks ? [W >= K.z1 ? (K.x0 + K.x1 > 0 ? .34 : .66) : .42] : [], s ? 0x32281f : 0xa8804e), ees = l[0], leil = l[1] || l[0];
    tuli(K, leil, s ? 0xff6a2a : 0xffa858, 6); if (leil != ees) tuli(K, ees, 0xffd8a0, 5);
    const lw = min(2, max(leil.W, leil.D) - .3, max(1.2, min(leil.W, leil.D) - .2)), lv = leil.asi('talu_lava', lw, min(1.1, max(.8, min(leil.W, leil.D) - 1.1)), [2, 1, 3, 0]);
    const ke = leil.asi('talu_keris', .9, .8, [1, 3, 0, 2]);
    if (ke) { const loo = aur(K, ke.x, ke.z); let n = 0; K.tegu({ id: 'leil', x: ke.fx, z: ke.fz, r: 1.2, label: 'Viska leili', fn: () => { loo(); heli(K, 'sizzle'); teade(K, ['AI KURAT', 'kõrvad käisid rulli', 'leil on pehme nagu telliskivi', 'keris ütles TŠŠŠ, sina ütlesid AI', s ? 'tahm läks silma, teise ka' : 'vesi oli õlu. lõhnab nagu pagar'][n++ % 5]); if (!K.o.leil) { K.o.leil = 1; punktid(K, 80, 'viskasid leili'); } K.G.varu.elu?.lahe?.(12); } }); }
    if (lv) { tegu(K, lv, 'lava', 'Koputa lava', ['ülemisel astmel on 110, mõistus 0', 'lauale on lõigatud: KERB OLI SIIN', s ? 'käsi on must. istumise all ka' : 'pirrud on, istu õrnalt']); if (K.rnd() < .7 && lw > 1.6) { const u = .45, c = Math.cos(lv.a), sn = Math.sin(lv.a); K.inimene({ x: lv.x + c * -u + sn * (-lv.d / 2 + .3), z: lv.z - sn * -u + c * (-lv.d / 2 + .3), y: .5, a: lv.a, pose: 'istub', nimi: 'saunamees', look: { clothes: 0xe8e4da }, jutt: ['uks kinni, KURAT', 'viska veel, ma veel näen', 'mul on rätik. usu mind', 'naine arvab et ma pesen', 'kolmas tund, nime ei mäleta'] }); } }
    leil.asi('talu_pang', .45, .45, [1, 3, 0, 2]);
    const vi = ees.asi('talu_vihad', 1.1, .25, [3, 1, 2, 0]); if (vi) tegu(K, vi, 'viht', 'Vihtle ennast', ['kaseviht. lehed jäid kuhugi alles', 'peksid selga kuni selg andis alla', 'see viht oli nõgesest. NÕGESEST', 'vihtlesid, keegi ei küsinud miks'], { heli: 'hit', p: 50, why: 'vihtlesid ennast' });
    ees.asi('talu_pink', min(1.5, ees.W - .2), .36, [1, 3, 2, 0]);
    const t = ees.asi('tynn', .7, .7, [2, 1, 3, 0]); if (t) K.tegu({ id: 'saunaolu', x: t.fx, z: t.fz, r: 1.15, label: 'Võta saunaõlu', fn: () => olu(K, 'olu', 'külm saunaõlu. elu mõte') });
    ees.asi('nagi', .95, .34); if (ees.W * ees.D > 7) ees.asi('puuriit', 1.2, .45);
  }

  // ---------- granary, cellar, hay barn
  function ait(K) {
    seinad(K, 0xa8845a, 0x6a4c30, 0x7a6248, 0x4a3826); const l = tsoonid(K, max(K.x1 - K.x0, K.z1) > 9 ? [.5] : [], 0x8a6a48);
    l.forEach((r, i) => { tuli(K, r, 0xffd8a0, 6);
      const s = r.asi('talu_salv', min(1.5, r.W - .2), .7, [2, 1, 3], { v: 0 }); if (s) tegu(K, s, 'salv' + i, 'Torka käsi salve', ['vili on jahe. üks tera jäi küüne alla', 'salvest leidsid kingapaela ja hiire arvamuse', 'käsi jäi kinni. ei jäänud. jäi küll', 'all on pudel. pudelis on kiri: EI OLE'], { p: 30, why: 'kobasid viljasalves' });
      r.asi('talu_salv', 1.3, .7, [1, 3, 2], { v: 1 }); r.asi('talu_kott', 1.1, .6); r.asi('talu_riistad', 1.4, .2, [3, 1, 2, 0]);
      const t = r.asi('tynn', .7, .7); if (t) K.tegu({ id: 'aidaolu' + i, x: t.fx, z: t.fz, r: 1.15, label: 'Piilu tünni', fn: () => olu(K, 'olu' + i, 'aidas laagerdunud õlu, aastakäik eile') });
      const v = r.asi('talu_veski', .8, .8); if (v) tegu(K, v, 'veski' + i, 'Keera kivi', ['kivi käis, jahu ei tulnud', 'keegi on siin pipart jahvatanud. AEVASTUS'], { heli: 'clank' }); });
    hiir(K, l[0]);
  }
  function hiir(K, r) { const G = K.lahti(new THREE.Group()), m = K.mat(0x8a8078), saba = K.mat(0xc89090); K.g.add(G); K.mesh(K.sph(.07, 7, 5), m, 0, .06, 0, G).scale.set(1, .85, 1.6); K.mesh(K.sph(.042, 6, 5), m, 0, .085, .12, G); K.mesh(new THREE.BoxGeometry(.016, .016, .2), saba, 0, .035, -.21, G);
    let t = K.rnd() * 9; K.tick(dt => { t += dt * .5; const a = max(.2, r.W / 2 - .5), c = max(.2, r.D / 2 - .5); G.position.set(r.cx + Math.sin(t) * a, 0, r.cz + Math.sin(t * 1.7) * c); G.rotation.y = Math.atan2(Math.cos(t) * a, Math.cos(t * 1.7) * 1.7 * c); }); }
  function kelder(K) {
    seinad(K, 0x9a948a, 0x5c564c, 0x5a4a3a, 0x6a645a); const r = tsoonid(K, [], 0x8a847a)[0]; tuli(K, r, 0xffc880, 4);
    const p = r.asi('talu_purgid', min(1.4, r.W - .2), .36); if (p) tegu(K, p, 'moos', 'Võta moosi', ['moos 1987, hästi hoitud viha', 'kurk oli targem kui sina', 'purgil on silt EI TOHI. tohtis', 'see polnud moos. see oli eelmise aasta seen'], { heli: 'gulp', p: 40, why: 'sõid keldrist moosi' });
    r.asi('talu_purgid', 1.3, .36, [3, 1, 2]);
    const s = r.asi('talu_salv', 1.2, .7, [1, 3, 2], { v: 2 }); if (s) tegu(K, s, 'kartul', 'Sorteeri kartuleid', ['kartulil oli idu pikem kui sinu CV', 'leidsid porgandi. vale salv', 'üks vaatas sulle otsa. viiekümne silmaga'], { p: 30, why: 'sorteerisid kartuleid' });
    const t = r.asi('tynn', .7, .7); if (t) K.tegu({ id: 'keldriolu', x: t.fx, z: t.fz, r: 1.15, label: 'Tuhla tünni taga', fn: () => olu(K, 'olu', 'keegi oli õlle jahedasse peitnud') });
    r.asi('talu_kott', 1.1, .6); hiir(K, r);
  }
  function kyyn(K) {
    seinad(K, 0x8c7458, 0x3a2c1e, 0x6a5a40, 0x4a3a2a); const l = tsoonid(K, max(K.x1 - K.x0, K.z1) > 9 ? [.5] : [], 0x6a5036);
    l.forEach((r, i) => { tuli(K, r, 0xffe0b0, 6);
      const h = r.asi('talu_heinad', min(1.8, r.W - .2), 1.3); if (h) tegu(K, h, 'hein' + i, 'Viska heina pikali', ['magasid heinas, ärkasid heinana', 'heinas oli reha. reha võitis', 'siin on juba keegi käinud, kaks lohku'], { heli: 'heart', p: 30, why: 'pikutasid heinas' });
      r.asi('talu_heinad', 1.5, 1.1, [1, 3, 2]); const w = r.asi('talu_ratas', 1.2, .35); if (w) tegu(K, w, 'ratas' + i, 'Keeruta ratast', ['vanker on kuskil mujal. ainult ratas', 'ratas veeres, sina mitte'], { heli: 'clank' });
      r.asi('talu_riistad', 1.4, .2, [3, 1, 2, 0]); r.asi('redel', .6, .3); r.asi('puuriit', 1.4, .45); r.asi('talu_kott', 1.1, .6); });
  }
  Sisu({ k: KOIK, s: ['rehi'], korrus: rehi });
  Sisu({ k: KOIK, s: ['saun'], korrus: saun });
  Sisu({ k: KOIK, s: ['palk'], korrus(b, n, K) { const q = (+b.id || 0) * 13 % 10; if (!n && b.k == 'kuur' && q < 2) kelder(K); else if (b.f > 1 || q < 8) ait(K); else kyyn(K); } });
}
