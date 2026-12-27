// "Paadiga Prismasse": wishes shouted on the bank, down the Emajõgi (ducks, a tour barge, a low bridge, swimmers), shopping by memory, a till with opinions, a trolley with a bent wheel, trimming the load, back against the current.
// S.lugu.o: { b: boat, soov: [0|1], kuulnud, e: { events done }, kohal, korv: {}, kas, makstud, karu: { d, s }, laad: ['n'|'a'], laetud, lv, kott: [x, z] | 0, mm, tagasi, maha, sai }
Lugu(G => {
  const { T, W, P, V, mat, mesh, cyl, clamp, wrap, pick, op, say, toast, add, puff } = G, M = Samm.lovi_mang(G), PA = G.varu.paat5, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot } = Math;
  const o = () => G.S.lugu?.o || {}, vaba = () => !M.nyyd && !M.raagib && !P.car;

  // ---------- the river as a line: s metres from its first point, growing downstream
  const EM = PA.EMAJOGI, S0 = [0]; for (let i = 1; i < EM.length; i++) S0[i] = S0[i - 1] + hypot(EM[i][0] - EM[i - 1][0], EM[i][1] - EM[i - 1][1]);
  const sAt = (x, z) => { let best = 1e9, s = 0; for (let i = 1; i < EM.length; i++) { const [ax, az] = EM[i - 1], [bx, bz] = EM[i], dx = bx - ax, dz = bz - az, L = S0[i] - S0[i - 1], u = clamp(((x - ax) * dx + (z - az) * dz) / (L * L), 0, 1), d = hypot(x - ax - dx * u, z - az - dz * u); if (d < best) { best = d; s = S0[i - 1] + u * L; } } return s; };
  const posAt = (s, kylg = 0) => { let i = 1; while (i < EM.length - 1 && S0[i] < s) i++; const [ax, az] = EM[i - 1], [bx, bz] = EM[i], L = S0[i] - S0[i - 1], u = clamp((s - S0[i - 1]) / L, 0, 1), a = Math.atan2(bx - ax, bz - az); return [ax + (bx - ax) * u + cos(a) * kylg, az + (bz - az) * u - sin(a) * kylg, a]; };
  const START = [117470, 113695, 1.08], KAI = [118795.4, 115360], KALLAS = [117466, 113703], UKS = [118535.5, 115297];
  const sS = sAt(...START), sK = sAt(...KAI), sPard = sAt(117640, 113757), sLodi = sAt(117900, 113690), sSild = sAt(118090, 113846), sF0 = sAt(118108, 113960), sF1 = sAt(118480, 114730), sUju = sAt(118720, 114868), sKott = sK - 110, sT0 = sK - 260, sT1 = sAt(117930, 113678);

  // ---------- the boat
  const vesi = () => W.on(o().b.x, o().b.z) ? W.vesi(o().b.x, o().b.z) ?? o().b.y ?? 30.8 : o().b.y ?? 30.8;
  // about two minutes each way: a strong current and a big motor, both calmer where one has to aim
  const aeglaselt = () => { const q = o(), b = q.b; if (!b) return false; if (q.kott || hypot(b.x - KAI[0], b.z - KAI[1]) < 40 || q.kohal && hypot(b.x - START[0], b.z - START[1]) < 40) return true; const d = sSild - sAt(b.x, b.z); return !q.kohal && !q.e?.sild && d > -5 && d < 45; };
  const ongitseb = () => !!o().kott && !!M.nyyd;
  const voi = () => { if (ongitseb()) return { mootor: true, sisend: false, nimi: 'SAIAPAAT' }; const a = aeglaselt(); return { mootor: true, kiirus: a ? 1 : 1.9, vool: PA.joevool(a ? .45 : .9), nimi: 'SAIAPAAT', tabas: () => kaldal() }; };
  let kaldaT = 0; const kaldal = () => { if (G.t < kaldaT) return; kaldaT = G.t + 7; hyyd(['see oli kallas', 'kes roolib. keegi ei rooli', 'parkisid puusse', 'kallas tuli ise meie juurde']); };
  const teised = () => G.crew.filter(g => g.id != 'geg' && g.id != G.who), jarg = {}, hyyd = l => { const q = teised(), i = jarg[l[0]] = (jarg[l[0]] ?? -1) + 1; if (q.length) say(pick(q), l[i % l.length], 2.4); };
  const paat = () => { if (!o().b) (o().b = PA.uus(...START)).kai = [KALLAS[0], KALLAS[1]]; return o().b; };
  const ujuta = (dt, t, koorem) => { const b = paat(); PA.koorem(b, koorem); PA.samm(b, dt, t, voi()); kotid(b, t); return b; };
  const paadiMark = b => b.kai ? [b.kai[0], W.ground(...b.kai) + 2.2, b.kai[1], 'PAAT'] : [b.x, vesi() + 2, b.z, 'PAAT'];
  const paadis = () => !!o().b?.sees && !!P.sc?.paat5;

  // ---------- things on the screen
  const asjad = new Set(), lisa = g => { W.scene.add(g); asjad.add(g); return g; }, ara = g => { if (g) { g.removeFromParent(); asjad.delete(g); } return null; };
  const kast = (g, w, h, d, c, x, y, z) => mesh(new T.BoxGeometry(w, h, d), mat(c), x, y, z, g);
  const part = () => { const g = new T.Group(); kast(g, .3, .2, .5, 0x7a5a3a, 0, .08, 0); kast(g, .18, .18, .18, 0x1f6a46, 0, .27, .24); kast(g, .08, .05, .14, 0xe0a62a, 0, .25, .39); kast(g, .2, .12, .18, 0x5a4230, 0, .14, -.3); return g; };
  const ujuja = () => { const g = new T.Group(); mesh(new T.SphereGeometry(.17, 9, 7), mat(0xd9a889), 0, .18, 0, g); mesh(new T.SphereGeometry(.18, 9, 5, 0, PI * 2, 0, 1.3), mat(pick([0xc8322a, 0x2c6fb0, 0xf0c020])), 0, .2, 0, g); g.userData.k = [-1, 1].map(s => kast(g, .1, .08, .55, 0xd9a889, s * .3, .03, .1)); return g; };
  const lodi = () => { const g = new T.Group(); kast(g, 3.4, .9, 11, 0x5a3a22, 0, .35, 0); kast(g, 3.6, .15, 11.2, 0x3a2416, 0, .85, 0); kast(g, .2, 6, .2, 0x4a3020, 0, 3.8, .5); kast(g, 3, 3.4, .08, 0xe8dcc0, 0, 4.4, .6); for (let i = 0; i < 7; i++) { const x = i % 2 ? 1.2 : -1.2, z = -4 + i * 1.2; kast(g, .4, .7, .3, [0xc8322a, 0x2c6fb0, 0x3a8a5a, 0xf0c020][i % 4], x, 1.3, z); mesh(new T.SphereGeometry(.17, 7, 5), mat(0xd9a889), x, 1.85, z, g); } return g; };
  const kott = (c = 0x0c7a4c) => { const g = new T.Group(); kast(g, .42, .46, .3, c, 0, .23, 0); kast(g, .3, .1, .2, 0xe8dcc0, 0, .5, 0); kast(g, .05, .22, .05, 0xc4202a, .1, .56, 0); return g; };
  const karu = () => { const g = new T.Group(), met = 0xb8bec4; kast(g, .6, .04, .9, met, 0, .5, 0); for (const x of [-.3, .3]) for (let i = 0; i < 5; i++) kast(g, .02, .45, .02, met, x, .72, -.42 + i * .21); for (const z of [-.44, .44]) for (let i = 0; i < 4; i++) kast(g, .02, .45, .02, met, -.24 + i * .16, .72, z); for (const x of [-.3, .3]) kast(g, .03, .03, .9, met, x, .95, 0); for (const z of [-.44, .44]) kast(g, .6, .03, .03, met, 0, .95, z); kast(g, .72, .07, .07, 0x0c7a4c, 0, 1.08, -.58); for (const x of [-.3, .3]) kast(g, .03, .03, .18, met, x, 1.02, -.5); g.userData.r = [[-.26, -.36], [.26, -.36], [-.26, .36], [.26, .36]].map(([x, z]) => { kast(g, .04, .42, .04, met, x, .3, z); return kast(g, .07, .16, .16, 0x1c1c1e, x, .09, z); }); g.userData.r[3].rotation.set(0, .7, .45); for (const [x, z, c] of [[-.1, -.2, 0xc4202a], [.1, .1, 0x0c7a4c], [-.08, .25, 0xf0c020]]) kast(g, .26, .3, .24, c, x, .7, z); return g; };

  // the bags: in the boat by where they were put, on the bank at the end
  const KOTID = [['viin ja purgid', 3], ['vorst ja juust', 2], ['vetsupaber', 1], ['jogurtiämber', 1], ['purgid ja kurk', 2], ['süsi, keegi ei küsinud', 3]];
  let kotiM = null;
  function kotid(b) {
    const q = o(), l = q.laad || []; if (!q.laad && !kotiM) return; kotiM ||= KOTID.map((k, i) => lisa(kott([0x0c7a4c, 0xc4202a, 0xe8e6e0, 0xf0c020, 0x2c6fb0, 0x26282b][i])));
    const KP = G.varu.kummipaat, n = { n: 0, a: 0 };
    kotiM.forEach((g, i) => { const k = l[i], j = k ? n[k]++ : 0; g.visible = !!k && !(q.kott && i == 4); if (!g.visible) return; if (q.maha > (i / 2 | 0)) { const X = KALLAS[0] - 1.2 + (i % 2) * .6, Z = KALLAS[1] + 1 + (i / 2 | 0) * .6; g.position.set(X, W.support(X, Z, W.ground(X, Z) + 1), Z); g.rotation.set(0, i, 0); g.scale.setScalar(1); return; } const [x, y, z] = KP.koht(b, (j % 2 ? .28 : -.28), .28 + (j > 1) * .3, k == 'n' ? 1.15 - (j > 1) * .2 : -.55); g.position.set(x, y, z); g.rotation.set(0, b.a, b.kiik || 0); g.scale.setScalar(.8); });
  }

  // ---------- jumps over the long stretches
  let hyppab = false;
  function hyppa(s, text, key, yles, siia) { if (hyppab) return; hyppab = true; M.pime(1, text); M.siis(1.4, () => { const b = o().b; [b.x, b.z, b.a] = siia || posAt(s); if (yles && !siia) b.a = wrap(b.a + PI); b.v = b.w = 0; delete b.y; G.cv.yaw = b.a; if (key) o().e[key] = 1; G.save(); }); M.siis(3, () => { M.pime(0); hyppab = false; }); }

  // ---------- 1. the bank: what to bring
  // per wish: who, the two things he may want: [shout, spot x, z, right button, wrong button]
  const SOOV = [
    ['habe', [['VIINA. mitte õlut', 8.6, -14.7, 'Võta viin', 'Võta õlu'], ['seda kadaka oma. kirsiga ma ei räägi', 8.6, -14.7, 'Võta kadakas', 'Võta kirss']]],
    ['vargas', [['SAIA. see punane, mis pannil särtsub', -4.4, -14.4, 'Võta vorst', 'Võta sai'], ['SAIA. see kollane, aukudega', 2, -14.5, 'Võta juust', 'Võta sai']]],
    ['boge', [['hapukurki. maks nõuab', -4.9, -9.2, 'Võta hapukurk', 'Võta värske kurk'], ['kilu. kiluga ravin ma kõik ära', -4.9, -9.2, 'Võta kilu', 'Võta sprott']]],
    ['euro', [['kõige odavam vetsupaber. ma arvutasin', 4.9, -9.2, 'Võta liivapaber', 'Võta pehme paber'], ['PEHME paber. mul on eelarves üks luksus', 4.9, -9.2, 'Võta pehme paber', 'Võta liivapaber']]],
    ['kerb', [['kõige väiksemat jogurtit. ma olen dieedil', -.8, -14.5, 'Võta väike jogurt', 'Võta ämber'], ['krõpsu. seda õhuga pakki, mul on kerge kõht', -1.1, -9.2, 'Võta õhuga pakk', 'Võta täis pakk']]]
  ];
  const soov = i => SOOV[i][1][o().soov?.[i] || 0], NIMI = { habe: 'Torja', vargas: 'Alx', boge: 'Boge', euro: 'Kak', kerb: 'Kerb' }, OMA = { habe: 'TORJA', vargas: 'ALXI', boge: 'BOGE', euro: 'KAKI', kerb: 'KERBI' };
  const hyyded = () => SOOV.map(([k], i) => [k, soov(i)[0]]);
  const soovid = {
    id: 'soovid', todo: () => o().kuulnud ? 'paati' : 'kuula, mida poest tahetakse. jäta meelde', mark: () => [KALLAS[0], W.ground(...KALLAS) + 2.2, KALLAS[1], 'PAADI JUURES'],
    start() { const q = o(); q.soov ||= SOOV.map(() => Math.random() * 2 | 0); q.e ||= {}; q.korv ||= {}; paat(); },
    cont() { this.start(); },
    tick(dt, t) { M.tick(dt, t); if (!W.tuba) ujuta(dt, t, 0); },
    opts(l) { if (M.opts(l)) return; if (vaba() && !o().kuulnud && hypot(P.p.x - KALLAS[0], P.p.z - KALLAS[1]) < 14) l.unshift(op('tp_soov', 'Küsi, mida tuua', () => M.jutt([['P', 'ma lähen poodi. mida tuua'], ...hyyded(), ['P', 'jätsin meelde. vist'], ['kerb', 'kirjuta üles'], ['P', 'ei']], () => { o().kuulnud = 1; G.save(); }))); },
    ok: () => !!o().kuulnud
  };

  // ---------- 2. down the river
  let elukad = [], toruM = null, lodiM = null, lodiT = 0, jooks = 0;
  const koristaJogi = () => { for (const e of [...elukad, ...muud]) ara(e.g); elukad = []; muud = []; lodiM = ara(lodiM); toruM = ara(toruM); };
  const pane = (liik, g, s, kylg) => (g.scale.setScalar(liik == 'part' ? 1.8 : 1.5), elukad).push({ liik, g: lisa(g), s, kylg, y: 0, hirm: 0, faas: Math.random() * 6 });
  function elukaTick(dt, t, b) {
    const s = sAt(b.x, b.z), q = o();
    if (!q.e.pard && !elukad.some(e => e.liik == 'part') && abs(s - sPard) < 130) for (let i = 0; i < 6; i++) pane('part', part(), sPard + i * 1.6, -3 + (i % 3) * 3);
    if (!q.e.uju && !elukad.some(e => e.liik == 'uju') && abs(s - sUju) < 130) for (let i = 0; i < 3; i++) pane('uju', ujuja(), sUju + i * 4, -4 + i * 4);
    for (const e of elukad) {
      const [x, z, a] = posAt(e.s, e.kylg + sin(t * .5 + e.faas) * 1.2), d = hypot(x - b.x, z - b.z), y = vesi();
      if (d < 4.5 && !e.hirm) { if (abs(b.v) > 3.8) { e.hirm = 1; if (q.e[e.liik + 'h']) continue; q.e[e.liik + 'h'] = 1; G.fx('splash'); if (e.liik == 'part') { toast('PRÄÄKS. part solvus', 'bad'); hyyd(['see part jätab su nägu meelde', 'sa ajasid pardi endast välja', 'pardil on advokaat']); } else { say({ p: V(x, y, z), m: null }, 'VAATA KUHU SÕIDAD', 2.4); toast('ujuja sukeldus. vihaselt', 'bad'); hyyd(['see oli kellegi pea', 'ta näitas sulle midagi', 'aeglasemalt, seal on inimesed']); } } else if (e.liik == 'uju' && !q.e.ujut) { q.e.ujut = 1; hyyd(['kuidas vesi on. külm v', 'mees ujub, meie poodi. kes võidab']); } }
      if (e.hirm) e.hirm = min(3, e.hirm + dt); const all = e.liik == 'uju' && e.hirm ? min(.6, e.hirm - 1) : 0, ules = e.liik == 'part' && e.hirm ? (e.hirm - 1) * 2.2 : 0;
      e.g.position.set(x + (e.liik == 'part' ? cos(a) * ules : 0), y + ules - max(0, all) + sin(t * 2 + e.faas) * .03, z - (e.liik == 'part' ? sin(a) * ules : 0)); e.g.rotation.y = e.liik == 'part' ? a + PI + sin(t + e.faas) * .5 : a + PI; e.g.userData.k?.forEach((k, i) => k.rotation.x = sin(t * 3 + e.faas + i * PI) * .5);
    }
    for (const [k, liik, sk, punkt] of [['pard', 'part', sPard, 'pardid jäid ellu ja rahule'], ['uju', 'uju', sUju, 'ei sõitnud kellegi peale']]) if (!q.e[k] && s > sk + 22) { q.e[k] = 1; if (!q.e[liik + 'h']) add(20, punkt); }
    if (q.e.pard) for (const e of elukad.filter(e => e.liik == 'part' && s > sPard + 90)) { ara(e.g); elukad.splice(elukad.indexOf(e), 1); }
    // a pipe slung under the bridge at the height of a head, so that there is something to duck under
    if (abs(s - sSild) < 140) { if (!toruM) { const g = new T.Group(), [x, z, a] = posAt(sSild); mesh(cyl(.22, .22, 56, 8).rotateZ(H2), mat(0x8a4a2a), 0, 0, 0, g); for (let i = -3; i <= 3; i++) { kast(g, .5, .5, .5, 0x26282b, i * 7, 0, 0); kast(g, 1.4, .3, .06, i % 2 ? 0xffd23f : 0xc4202a, i * 7 + 3.5, -.02, -.26); } g.position.set(x, vesi() + 1.75, z); g.rotation.y = a; toruM = lisa(g); } } else toruM = ara(toruM);
    // the tour barge comes the other way and leaves its wave
    if (!q.e.lodi && s > sLodi - 90 && s < sLodi + 60) { if (!lodiM) { lodiM = lisa(lodi()); lodiT = s + 75; hyyd(['LODI. keegi sõidab lodjaga', 'turistid. hoidke midagi kinni', 'see on suurem kui meie korter']); } }
    if (lodiM) { lodiT -= dt * 3.5; const [x, z, a] = posAt(lodiT, -8); lodiM.position.set(x, vesi() - .1 + sin(t * 1.3) * .05, z); lodiM.rotation.y = a + PI; if (!q.e.lodi && lodiT - s < 6) { q.e.lodi = 1; b.kv += 3.2; b.vesi = min(.7, b.vesi + .38); G.fx('splash'); puff(V(b.x, vesi() + .6, b.z), 30, 0xdfeef2, { sp: 2.4, up: 3, g: 9, s: .1 }); toast('LAINE. vesi on sees, kühvelda', 'bad'); M.jutt([['boge', 'mu püksid on nüüd jõgi'], ['habe', 'kühvelda, ära filosofeeri'], ['euro', 'turist lehvitas. ma ei lehvita']]); } if (lodiT < s - 70) lodiM = ara(lodiM); }
  }
  // small things met on the way: [going home, metres along the river, key, what stands in the water, side, talk]
  const KOHATUD = [
    [0, 2480, 'sup', 'sup', 6, [['kerb', 'mees seisab vee peal'], ['euro', 'laua peal. rendi eest'], ['habe', 'aja ta ümber v']]],
    [0, 2930, 'kalur', 'kalur', -9, [['P', 'tere. näkkab v'], ['boge', 'ta näitas keskmist. näkkab']]],
    [0, 3150, 'lahel', 0, 0, [['vargas', 'MA NÄEN SAIA'], ['kerb', 'sa näed parklat'], ['vargas', 'parkla taga on sai']]],
    [1, 3075, 'kajakas', 'kajakas', 3, [['boge', 'kajakas viis vorsti ära'], ['vargas', 'MINU SAIA'], ['habe', 'las viib, tal on ka pidu']]],
    [1, 1090, 'kalur2', 'kalur', 9, [['P', 'sama mees. ikka tühi ämber'], ['euro', 'ta tasuvusaeg on lõpmatus']]],
    [1, 920, 'sup2', 'sup', -6, [['kerb', 'laua mees sõidab meist mööda'], ['habe', 'ta ei vea kuut kotti'], ['boge', 'ta vedas ühe meie oma ära v']]],
    [1, 760, 'kaarsild', 0, 0, [['euro', 'kodu paistab. 47 eurot hiljem'], ['vargas', 'sai on soe. ära küsi millest']]]
  ];
  let muud = [];
  const muu = liik => { const g = new T.Group(), pea = (x, y, z) => mesh(new T.SphereGeometry(.16, 8, 6), mat(0xd9a889), x, y, z, g);
    if (liik == 'sup') { kast(g, .7, .14, 2.6, 0xf0c020, 0, .07, 0); kast(g, .34, .8, .24, 0x26282b, 0, .55, 0); kast(g, .46, .62, .28, 0xc8322a, 0, 1.25, 0); pea(0, 1.75, 0); kast(g, .05, 2, .05, 0x6d5b47, .36, 1.05, .2); }
    else if (liik == 'kalur') { kast(g, 1.5, .4, 3, 0x3a5a3a, 0, .18, 0); kast(g, .5, .7, .34, 0x6a6a4a, 0, .75, 0); pea(0, 1.3, 0); kast(g, .42, .1, .42, 0x4a3020, 0, 1.45, 0); kast(g, .04, .04, 2.6, 0x26282b, .2, 1.2, 1.4).rotation.x = -.35; kast(g, .3, .3, .3, 0x8a9096, -.4, .5, -.8); }
    else { kast(g, .26, .22, .5, 0xf4f4f0, 0, 0, 0); pea(0, .1, .3); for (const x of [-.55, .55]) kast(g, .9, .04, .24, 0xd8d8dc, x, .05, 0); kast(g, .1, .08, .2, 0xc4202a, 0, -.12, .25); }
    return lisa(g); };
  function muudTick(dt, t, b, koju) {
    const q = o(), s = sAt(b.x, b.z);
    for (const [k, es, key, liik, kylg, jutt] of KOHATUD) if (!!k == koju && !q.e[key] && abs(s - es) < 60 && !M.raagib && !q.kott && !(M.nyyd)) { q.e[key] = 1; if (liik) muud.push({ liik, g: muu(liik), s: es + (koju ? -15 : 15), kylg }); M.jutt(jutt.filter(([w]) => w == 'P' || w != G.who)); }
    for (const e of muud) { if (e.liik == 'sup') e.s += (koju ? -1 : 1) * 2 * dt; const [x, z, a] = posAt(e.s, e.kylg), y = vesi(), lind = e.liik == 'kajakas'; e.g.position.set(x + (lind ? sin(t * 1.7) * 3 : 0), y + (lind ? 2.2 + sin(t * 3) * .5 : sin(t * 2 + e.s) * .03), z + (lind ? cos(t * 1.7) * 3 : 0)); e.g.rotation.set(0, lind ? t * 1.7 + H2 : a + (koju ? PI : 0), lind ? sin(t * 8) * .25 : 0); }
    for (const e of muud.filter(e => abs(e.s - s) > 170)) { ara(e.g); muud.splice(muud.indexOf(e), 1); }
  }
  // one button for the whole river, whatever is going on: it takes the boat to the next thing ahead, at the end to the quay itself
  const edasi = koju => M.op('tp_edasi', 'Sõida vaikides edasi', () => {
    const q = o(), b = q.b, s = sAt(b.x, b.z);
    if (!koju) { const j = [!q.e.pard && sPard - 45, !q.e.lodi && sLodi - 75, !q.e.sild && sSild - 11, !q.e.uju && sUju - 45].find((x, i) => x && x > s + (i == 2 ? 3 : 40)); if (j) return hyppa(j, 'aeruta, aeruta, aeruta', j > sF1 ? 'fade' : 0); return hyppa(sK, 'ja siis juba kai', 'fade', 0, [KAI[0], KAI[1], 0]); }
    if (q.kott) { if (hypot(b.x - q.kott[0], b.z - q.kott[1]) > 8) return hyppa(sAt(...q.kott) - 3, 'vool viib meid tagasi. tore'); toast(G.who == 'boge' ? 'Alx sai koti kätte. kogemata' : 'Boge sai koti kätte. kirurgi käed'); return katte(); }
    if (!q.e.kott && s > sKott + 25) return hyppa(sKott + 12, 'kõik hingavad korraga sisse', 0, 1);
    if (!q.e.kott) return hyppa(sKott - 2, 'keegi ei hoia kotte kinni', 0, 1);
    if (!q.e.tf && s > sT1 + 40) return hyppa(sT1, 'mootor köhib. kõik vaatavad süüdistavalt üksteist', 'tf', 1);
    if (s > sS + 110) return hyppa(sS + 60, 'aeruta, aeruta, aeruta', 0, 1);
    return hyppa(sS, 'kodukallas', 0, 1, [START[0], START[1], START[2]]);
  });
  // the low bridge
  let silt = null; const sildiKiri = t => { if (!t) { silt?.remove(); silt = null; return; } if (!silt) { silt = M.el('div', 'tpSild'); silt.style.cssText = 'position:fixed;left:50%;top:calc(58% + env(safe-area-inset-top,0px));transform:translateX(-50%);pointer-events:none;z-index:2;white-space:nowrap;background:#241811e6;color:#ffd23f;border-radius:10px;padding:6px 14px;font:700 19px/1.2 "PT Sans",Arial,sans-serif'; } silt.textContent = t; silt.style.color = t[0] == 'K' ? '#ff9a8a' : '#ffd23f'; };
  const kummardu = () => { const b = o().b, d = sSild - sAt(b.x, b.z); if (d > 13) return toast('liiga vara. tõusid püsti, sild on alles ees'); o().e.sild = 1; sildiKiri(); G.fx('swing'); add(25, 'pea jäi alles'); M.jutt([['boge', 'mina ei kummardanud, mina magasin'], ['kerb', 'sild käis mu juustest üle']]); };
  const alla = {
    id: 'alla', todo() { const b = o().b; if (!b?.sees) return 'istu paati'; const s = sAt(b.x, b.z); if (hypot(b.x - KAI[0], b.z - KAI[1]) < 20) return 'seo paat kai külge'; if (!o().e.sild && s > sSild - 45 && s < sSild) return 'SILD ON MADAL. oota ja KUMMARDU'; if (b.vesi > .12) return 'kühvelda vett ja sõida allavoolu'; return !o().e.pard && s > sPard - 70 ? 'pardid. võta hoog maha' : !o().e.uju && s > sUju - 60 ? 'ujujad. võta hoog maha' : `sõida allavoolu Prisma kaile, ${Math.round(max(0, sK - s) / 100) * 100} m`; },
    mark() { const b = o().b; if (!b) return null; if (!b.sees) return paadiMark(b); const s = sAt(b.x, b.z), [x, z] = s > sK - 60 ? KAI : posAt(min(sK, s + 45)); return [x, vesi() + 2, z, s > sK - 60 ? 'PRISMA KAI' : 'ALLAVOOLU']; },
    start() { paat(); o().e ||= {}; hyppab = false; jooks = 0; }, cont() { this.start(); },
    tick(dt, t) {
      M.tick(dt, t); if (W.tuba) return; const b = ujuta(dt, t, .12), q = o(), m = this.mark(); if (m) PA.nool(m[0], m[2], m[3]); if (!paadis() || hyppab) return; elukaTick(dt, t, b); muudTick(dt, t, b, false); const s = sAt(b.x, b.z);
      if (!q.e.alga && s > sS + 25) { q.e.alga = 1; M.jutt([['P', 'kaks kilomeetrit poodi. jalgsi oleks häbi'], ['vargas', 'mul on jorr juba näljane'], ['kerb', 'kas keegi päästeveste nägi'], ['habe', 'ma olen päästevest']]); }
      if (!q.e.sild && s > sSild - 32 && s < sSild && !M.nyyd) { const m = Math.round(sSild - s); if (m != jooks) { jooks = m; sildiKiri(m > 13 ? `MADAL SILD ${m} m. oota` : 'KUMMARDU KOHE'); } }
      if (!q.e.sild && s >= sSild + 1) { q.e.sild = 1; sildiKiri(); G.fx('hit'); b.kv += 2; toast('PAUK. sild oli päriselt madal', 'bad'); M.jutt([['P', 'au'], ['boge', 'see on kerge põrutus, võta viina'], ['habe', 'sild on terve, ärge muretsege']]); }
      if (q.e.sild && !q.e.fade && s > sF0 && s < sF1 - 30 && !M.raagib) hyppa(sF1, 'kõik aerutavad. keegi ei räägi. pool tundi', 'fade');
    },
    opts(l) {
      const b = o().b; if (!b || hyppab) return; if (!paadis()) return paati(l, b); const s = sAt(b.x, b.z);
      if (hypot(b.x - KAI[0], b.z - KAI[1]) < 20) return void l.unshift({ ...M.op('tp_kai', 'Seo paat kinni', () => { b.x = KAI[0]; b.z = KAI[1]; b.a = 0; koristaJogi(); PA.valja(b); o().kohal = 1; G.save(); }), lopp: 1 });
      l.push(!o().e.sild && s > sSild - 32 && s < sSild + 1 ? M.op('tp_edasi', 'Kummardu', kummardu) : edasi(false));
      PA.nupud(l, b, voi());
    },
    ok: () => !!o().kohal
  };

  // ---------- 3. the shop, by memory
  const poes = () => G.kus?.sees?.id == 'tartu_prisma' ? G.varu.tprisma : null;
  const spot = (x, z) => poes().tee(x, z), ligi = (x, z, r = 1.5) => { const c = spot(x, z); return hypot(P.p.x - c.x, P.p.z - c.z) < r; };
  const uks = () => [UKS[0], W.ground(...UKS) + 2.4, UKS[1] - 1.4, 'PRISMA'];
  // indoors the arrow goes round the three rows of shelves: the next corner on the way to (x, z) of the room
  const RIIULID = [-6, 0, 6].map(x => [x - .65, -12.3, x + .65, -6.1]), ule = (p, q) => RIIULID.some(r => { let a = 0, b = 1; for (const i of [0, 1]) { const d = q[i] - p[i]; if (abs(d) < 1e-6) { if (p[i] <= r[i] || p[i] >= r[i + 2]) return false; continue; } const u = (r[i] - p[i]) / d, v = (r[i + 2] - p[i]) / d; a = max(a, min(u, v)); b = min(b, max(u, v)); } return a < b; });
  const tee = (x, z) => { const a = spot(0, 0), bx = spot(1, 0), bz = spot(0, 1), dx = P.p.x - a.x, dz = P.p.z - a.z, s = [dx * (bx.x - a.x) + dz * (bx.z - a.z), dx * (bz.x - a.x) + dz * (bz.z - a.z)], N = [s, [x, z]]; for (const r of RIIULID) for (const q of [[r[0] - .45, r[1] - .45], [r[2] + .45, r[1] - .45], [r[0] - .45, r[3] + .45], [r[2] + .45, r[3] + .45]]) if (hypot(q[0] - s[0], q[1] - s[1]) > .7) N.push(q); const d = N.map((_, i) => i ? 1e9 : 0), eel = [], tehtud = []; for (;;) { let i = -1; N.forEach((_, j) => { if (!tehtud[j] && d[j] < 1e9 && (i < 0 || d[j] < d[i])) i = j; }); if (i < 0 || i == 1) break; tehtud[i] = 1; N.forEach((q, j) => { const l = d[i] + hypot(q[0] - N[i][0], q[1] - N[i][1]); if (l < d[j] && !ule(N[i], q)) { d[j] = l; eel[j] = i; } }); } let k = 1; while (eel[k] > 0) k = eel[k]; return eel[1] > 0 ? N[k] : [x, z]; };
  const siht = (x, z, nimi) => { const [X, Z] = tee(x, z), c = spot(X, Z); return [c.x, c.y + 2, c.z, nimi]; };
  const saadud = () => SOOV.filter((q, i) => o().korv?.[i]).length;
  const tagasipaati = (l, x = UKS[0], z = UKS[1] + 8, silt = 'Mine tagasi poe juurde') => { if (!poes() && !W.tuba && !P.sc && !P.car && hypot(P.p.x - UKS[0], P.p.z - UKS[1]) > 150 && hypot(P.p.x - KAI[0], P.p.z - KAI[1]) > 150) l.unshift(op('tp_tagasi', silt, () => G.kiirsoit(x, z)?.then(() => { if (P.car) G.autost(); }))); };
  const paati = (l, b) => { if (!b.sees && !P.sc && !P.car && !W.tuba && PA.kaugus(b) > 12) l.unshift(op('tp_paati', 'Mine paati tagasi', () => PA.sisse(b, voi()))); PA.nupud(l, b, voi()); };
  const pood = {
    id: 'pood', todo: () => !poes() ? 'mine Prismasse, maja on jõest üle tee' : `võta, mida nad tahtsid, ${saadud()}/5`,
    mark() { if (!poes()) return uks(); const i = SOOV.findIndex((q, i) => !o().korv[i]); if (i < 0) return null; const [, x, z] = soov(i), k = SOOV[i][0]; return siht(x, z, k == G.who ? 'SINU SOOV' : OMA[k] + ' SOOV'); },
    start() { o().korv ||= {}; o().kohal = 1; }, cont() { this.start(); }, tick(dt, t) { M.tick(dt, t); if (!W.tuba) ujuta(dt, t, 0); },
    opts(l) {
      if (M.opts(l)) return; if (!poes()) return tagasipaati(l); if (P.car || P.sc) return;
      SOOV.forEach(([kes], i) => { const [, x, z, oige, vale] = soov(i); if (o().korv[i] || !ligi(x, z, 1.45)) return; const nupp = (id, silt, ok) => M.op(id, silt, () => { if (ok) { o().korv[i] = 1; G.fx('pick'); add(10, kes == G.who ? 'said, mida tahtsid' : `${NIMI[kes]} saab, mida küsis`); if (saadud() == 5) M.jutt([['P', 'kõik olemas. kassasse']]); } else { G.fx('boing'); o().vale = (o().vale || 0) + 1; toast(kes == G.who ? 'ei, ise ju tahtsid teist asja' : `${NIMI[kes]} telefonis: EI, mitte seda`, 'bad'); if (o().vale % 3 == 0) toast(`õige oli: ${oige.slice(5)}`); } G.save(); }, 0); const q = [nupp('tp_oige' + i, oige, 1), nupp('tp_vale' + i, vale, 0)]; if (i % 2) q.reverse(); l.unshift(...q); });
      if (!M.raagib) l.push(M.op('tp_ule', 'Helista ja küsi üle', () => M.jutt([['P', 'mida te tahtsitegi'], ...hyyded().filter((q, i) => !o().korv[i])]), 0));
    },
    ok: () => saadud() >= 5 && !M.raagib
  };

  // ---------- 4. the machine that does not trust anybody
  const KAEBUS = [['TUNDMATU ESE PAKKIMISALAL', 1, 'su küünarnukk on kaalul'], ['PALUN PANGE ESE KOTTI', 0, 'kott on juba ese, masin'], ['KONTROLLIN VANUST', 2, 'ta vaatab su nägu ja arvab kuuskümmend'], ['ÄRGE PUUDUTAGE MIDAGI', 3, 'keegi ei puutu, masin, hinga'], ['EI OLE KINDEL, ET SEE ON SAI', 1, 'ka Alx pole kindel']], VASTUS = ['Pane kotti', 'Võta ära', 'Näita ID-d', 'Seisa paigal'];
  function kassaMang() {
    let luk = 0, vead = 0, msg = '';
    M.alusta({ nimi: 'kassa', joon: 1, get oige() { return KAEBUS[o().kas || 0]?.[1]; }, tick(dt) {
      luk -= dt; const c = document.getElementById('lmP'), g = c?.getContext('2d'), k = KAEBUS[o().kas || 0]; if (!g || !k) return; const t = (s, y, px, col) => { g.font = `700 ${px}px "PT Sans",Arial,sans-serif`; const w = g.measureText(s).width; if (w > 330) g.font = `700 ${px * 330 / w}px "PT Sans",Arial,sans-serif`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, 180, y); };
      g.clearRect(0, 0, 360, 170); g.fillStyle = '#0c7a4c'; g.fillRect(0, 0, 360, 170); g.fillStyle = '#f4f6f2'; g.fillRect(8, 8, 344, 154); t('ISETEENINDUS. naerata', 30, 14, '#0c7a4c'); g.fillStyle = luk > 0 ? '#c4202a' : '#ffd23f'; g.fillRect(16, 46, 328, 52); t(k[0], 79, 19, luk > 0 ? '#ffffff' : '#1c1a1e'); t(msg || 'vajuta, mida masin tahab', 122, 15, '#4a4a50'); t(`${o().kas || 0}/${KAEBUS.length}`, 150, 16, '#0c7a4c');
    }, nupud: () => VASTUS.map((v, i) => [v, () => {
      if (luk > 0) return; const k = KAEBUS[o().kas || 0]; if (i == k[1] || vead >= 3) { if (vead >= 3) toast('teenindaja tegi ise ära, ilma sinu poole vaatamata'); vead = 0; msg = k[2]; o().kas = (o().kas || 0) + 1; G.fx('pick'); if (o().kas >= KAEBUS.length) { M.lopp(); maksa(); } } else { vead++; luk = 1; msg = pick(['EI. TEENINDAJA ON KUTSUTUD', 'masin ohkas', 'ALUSTAGE UUESTI. nali, ei alusta']); G.fx('boing'); } G.save();
    }]) });
  }
  function maksa() { const q = o(); if (q.makstud) return; q.makstud = 1; const hind = 47; G.fx('pick'); if (G.maksa(hind)) toast(`arve ${hind} €. masin ütles aitäh ja ei mõelnud seda`); else { q.laen = 1; toast(`arve ${hind} €. sul nii palju pole`, 'bad'); M.jutt([['euro', 'ma maksan. see on laen, intress on küps liha']]); } G.save(); }
  const kassa = {
    id: 'kassa', todo: () => !poes() ? 'mine tagasi Prismasse, käru on maksmata' : M.nyyd ? 'tee, mida masin karjub' : 'mine isekassasse maksma',
    mark() { if (M.nyyd) return null; if (!poes()) return uks(); return siht(4.6, -2.6, 'ISEKASSA'); },
    start() { o().kas ||= 0; }, cont() { this.start(); if (o().kas >= KAEBUS.length) maksa(); }, tick(dt, t) { M.tick(dt, t); if (!W.tuba) ujuta(dt, t, 0); },
    opts(l) { if (M.opts(l)) return; if (!poes()) return tagasipaati(l); if (vaba() && !P.sc && ligi(4.6, -2.6, 2.2) && !o().makstud) l.unshift(M.op('tp_kassa', 'Alusta isekassat', kassaMang, 0)); },
    ok: () => !!o().makstud && !M.raagib
  };

  // ---------- 5. the trolley with the bent wheel
  const TEE = [UKS, [118575, 115312], [118625, 115325], [118690, 115338], [118740, 115348], [118766, 115355], [118775, 115359]], TL = [0]; for (let i = 1; i < TEE.length; i++) TL[i] = TL[i - 1] + hypot(TEE[i][0] - TEE[i - 1][0], TEE[i][1] - TEE[i - 1][1]);
  const teel = d => { let i = 1; while (i < TEE.length - 1 && TL[i] < d) i++; const [ax, az] = TEE[i - 1], [bx, bz] = TEE[i], u = clamp((d - TL[i - 1]) / (TL[i] - TL[i - 1]), 0, 1), a = Math.atan2(bx - ax, bz - az), k = sin(d * .28) * 1.4 * min(1, d / 15) * min(1, (TL[TEE.length - 1] - d) / 12); return [ax + (bx - ax) * u + cos(a) * k, az + (bz - az) * u - sin(a) * k, a + cos(d * .28) * .4]; };
  let karuM = null, viltuT = 0;
  const karuKoht = () => { const k = o().karu; if (k.s >= 2) return [P.p.x + sin(P.face) * .95, P.p.z + cos(P.face) * .95, P.face]; return teel(k.d); };
  const karujutt = () => M.jutt([['P', 'KÄRU. käru läheb ilma meieta'], ['vargas', 'seal on mu saia sees'], ['kerb', 'ratas on viltu, ta leiab jõe ise üles']]);
  const karuSamm = {
    id: 'karu', todo() { const k = o().karu; return !k?.s ? (poes() ? 'vii käru õue' : 'oota, käru on kuskil siin') : k.s == 1 ? 'PÜÜA KÄRU KINNI. ta veereb jõe poole' : 'lükka käru paadi juurde. ta kisub vasakule'; },
    mark() { const k = o().karu; if (!k?.s) { if (!poes()) return uks(); return siht(0, -.8, 'VÄLJA'); } if (k.s == 1) { const [x, z] = teel(k.d); return [x, W.ground(x, z) + 2, z, 'KÄRU']; } return [118780, W.ground(118780, 115360) + 2, 115360, 'PAADI JUURDE']; },
    start() { o().karu ||= { d: 3, s: 0, n: 0 }; }, cont() { this.start(); },
    tick(dt, t) {
      M.tick(dt, t); if (W.tuba) { if (karuM) karuM.visible = false; return; } ujuta(dt, t, 0); const k = o().karu;
      if (!k.s && hypot(P.p.x - UKS[0], P.p.z - UKS[1]) < 25) { k.s = 1; G.fx('skid'); karujutt(); G.save(); }
      if (!k.s) return; karuM ||= lisa(karu()); karuM.visible = true;
      if (k.s == 1) { const [x, z] = teel(k.d), d = hypot(P.p.x - x, P.p.z - z); k.d = min(TL[TEE.length - 1], k.d + dt * (d > 28 ? 0 : d > 16 ? 1.6 : d > 5 ? 3.6 : 4.4)); }
      const [x, z, a] = karuKoht(), liigub = k.s == 1 ? k.d < TL[TEE.length - 1] : hypot(P.v.x, P.v.z) > .5;
      karuM.position.set(x, W.support(x, z, max(P.p.y, W.ground(x, z)) + 1), z); karuM.rotation.set(0, a + (liigub ? sin(t * 9) * .08 : 0), liigub ? sin(t * 13) * .03 : (k.s == 1 ? sin(t * 2) * .07 : 0));
      if (liigub) karuM.userData.r.forEach((r, i) => i < 3 && (r.rotation.x += dt * 9));
      if (k.s == 2) { P.kiirus = .85; if (liigub && !P.car) { G.cv.yaw += dt * .11 * (1 + sin(t * .7)); if ((viltuT += dt) > 9) { viltuT = 0; hyyd(['käru tahab vasakule, nagu Kerbi joonlaud', 'ära võitle temaga, räägi temaga', 'ratas karjub terve Ropka peale']); } } }
    },
    opts(l) {
      if (M.opts(l)) return; const k = o().karu; if (!k || P.car || W.tuba) return; if (!k.s) return tagasipaati(l); if (k.s > 2) return;
      if (k.s == 1) { const [x, z] = teel(k.d); if (hypot(P.p.x - x, P.p.z - z) < 2.6) l.unshift(op('tp_haara', 'Haara käru', () => { if (!k.n) { k.n = 1; k.d = min(TL[TEE.length - 1], k.d + 9); G.fx('slap'); toast('libises käest, ratas keeras', 'bad'); hyyd(['sa lasid käru minema', 'käru 1, sina 0']); } else { k.s = 2; G.fx('hit'); add(20, 'püüdsid käru kinni'); } G.save(); })); else if (hypot(P.p.x - x, P.p.z - z) > 90) l.unshift(op('tp_jarele', 'Jookse käru juurde', () => G.kiirsoit(x - 4, z)?.then(() => { if (P.car) G.autost(); }))); }
      else if (hypot(P.p.x - 118780, P.p.z - 115360) < 8) l.unshift(op('tp_tyhjaks', 'Tõsta käru tühjaks', () => { k.s = 3; karuM = ara(karuM); P.kiirus = 1; G.fx('hit'); M.jutt([['habe', 'käru jäi ellu. kahjuks'], ['P', 'nüüd see kõik paati. kuus kotti']]); G.save(); }));
      else if (hypot(P.p.x - KAI[0], P.p.z - KAI[1]) > 90) l.push(op('tp_lykka', 'Lükka käru kohe kaile', () => G.kiirsoit(118772, 115357)?.then(() => { if (P.car) G.autost(); })));
    },
    ok: () => o().karu?.s == 3 && !M.raagib
  };

  // ---------- 6. the load: bow or stern
  const kaldus = () => (o().laad || []).reduce((s, k, i) => s + KOTID[i][1] * (k == 'n' ? 1 : -1), 0);
  function laadiMang() {
    let oota = 0;
    M.alusta({ nimi: 'laadi', joon: 1, get kaldus() { return kaldus(); }, tick(dt) {
      oota -= dt; const c = document.getElementById('lmP'), g = c?.getContext('2d'); if (!g) return; const n = o().laad.length, d = kaldus(), a = clamp(d * .045, -.3, .3);
      const t = (s, x, y, px, col) => { g.font = `700 ${px}px "PT Sans",Arial,sans-serif`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, x, y); };
      g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); t(n < 6 ? `kott ${n + 1}: ${KOTID[n][0]}` : 'kõik peal', 180, 24, 16, '#ffd23f'); if (n < 6) t('■'.repeat(KOTID[n][1]) + ' raske', 180, 46, 15, '#fff6df');
      g.fillStyle = '#3a78a8'; g.fillRect(0, 122, 360, 48); g.save(); g.translate(180, 106); g.rotate(a); g.fillStyle = '#d8472f'; g.beginPath(); g.moveTo(-105, -6); g.lineTo(125, -6); g.lineTo(95, 24); g.lineTo(-90, 24); g.fill(); const m = { n: 0, a: 0 }; o().laad.forEach((k, i) => { const j = m[k]++, x = (k == 'n' ? 1 : -1) * (38 + j * 26); g.fillStyle = '#0c7a4c'; g.fillRect(x - 10, -10 - KOTID[i][1] * 8, 20, KOTID[i][1] * 8 + 4); }); g.restore();
      t('AHTER', 50, 156, 14, '#fff6df'); t('NINA', 310, 156, 14, '#fff6df'); t(abs(d) <= 2 ? 'sirge' : d > 0 ? 'nina joob jõge' : 'ahter joob jõge', 180, 160, 14, abs(d) <= 2 ? '#b8ff9a' : '#ff9a8a');
    }, nupud: () => [['Pane ninna', 'n'], ['Pane ahtrisse', 'a']].map(([v, k]) => [v, () => {
      const q = o(); if (oota > 0 || q.laad.length >= 6) return; oota = .35; q.laad.push(k); G.fx('hit'); if (q.b) q.b.kv += (Math.random() - .5) * 1.4; const d = abs(kaldus()), lopus = q.laad.length == 6;
      if ((d > 5 || lopus && d > 2) && (q.lv || 0) < 3) { q.lv = (q.lv || 0) + 1; q.laad = []; G.fx('splash'); toast(q.lv < 3 ? 'paat läks püsti, kotid kaile tagasi' : 'kolmas kord. nüüd läheb nii nagu läheb', 'bad'); hyyd(['see pole kiik', 'kes õpetas sind pakkima', 'mu kurgid ujusid']); } else if (lopus) { q.laetud = 1; M.lopp(); add(30, abs(kaldus()) <= 2 ? 'laadisid nagu sadamatööline' : 'sai peale, mis iganes nurga all'); M.jutt([['kerb', 'paat on nüüd sama sügaval kui mu eelarve'], ['habe', 'vesi on serva all. ehk päris serva all'], ['P', 'istuge. keegi ei hinga']]); } G.save();
    }]) });
  }
  const laadi = {
    id: 'laadi', todo: () => M.nyyd ? 'jaga raskus ära, nina ja ahter' : 'laadi kotid paati nii, et ta ümber ei lähe', mark: () => M.nyyd ? null : [118790, 32.8, 115360, 'PAAT'],
    start() { o().laad ||= []; o().lv ||= 0; }, cont() { this.start(); },
    tick(dt, t) { M.tick(dt, t); if (M.nyyd && (P.lend || P.car || hypot(P.p.x - 118788, P.p.z - 115360) > 12)) M.lopp(); if (!W.tuba) ujuta(dt, t, (o().laad?.length || 0) * .12); },
    opts(l) { if (M.opts(l)) return; tagasipaati(l, 118772, 115357, 'Mine tagasi paadi juurde'); if (vaba() && !P.sc && !P.lend && !W.tuba && hypot(P.p.x - 118788, P.p.z - 115360) < 10 && !o().laetud) l.unshift(op('tp_laadi', 'Laadi paat', laadiMang)); },
    ok: () => !!o().laetud && !M.raagib
  };

  // ---------- 7. home, against the current, with all of it
  let kottM = null;
  const kukub = () => { const q = o(), b = q.b, [x, z] = posAt(sAt(b.x, b.z) + 9, 2); q.kott = [x, z]; q.mm = 0; q.e.kott = 1; PA.seis(b); G.fx('splash'); puff(V(x, vesi() + .2, z), 14, 0xdfeef2, { sp: 1.2, up: 2, g: 8, s: .08 }); toast('KOTT ÜLE PARDA', 'bad'); M.jutt([['boge', 'mu kurgid. MU KURGID'], ['euro', 'see kott maksis. pööra ringi'], ['habe', 'õngitse aeruga, mitte käega']]); G.save(); };
  const katte = () => { const q = o(); q.kott = 0; q.b.vesi = min(.6, q.b.vesi + .12); add(30, 'õngitsesid koti jõest välja'); G.fx('splash'); M.jutt([['boge', 'kurk on nüüd jõekurk'], ['vargas', 'saia on kuiv v. ütle et on']]); G.save(); };
  const ongi = () => M.noel({ nimi: 'ÕNGITSE AERUGA', nupp: 'TÕMBA', mitu: 1, vaja: 1, laius: min(.6, .28 + (o().mm || 0) * .1), kiirus: .85, valja: 'Lase olla', lopp(h, n, loobus) { if (loobus) return; const q = o(); if (h || (q.mm = (q.mm || 0) + 1) >= 3) { if (!h) toast('kott jäi ise aeru külge kinni, halastusest'); katte(); } else { toast('mööda. kott ujus naerdes edasi', 'bad'); G.save(); } } });
  const tagasi = {
    id: 'tagasi', todo() { const q = o(), b = q.b; if (!b?.sees) return 'istu paati'; if (q.kott) return 'kott ujub. sõida juurde ja õngitse'; if (hypot(b.x - START[0], b.z - START[1]) < 18) return 'seo paat kinni'; return b.vesi > .3 ? 'kühvelda, siis sõida ülesvoolu' : `vastuvoolu koju, ${Math.round(max(0, sAt(b.x, b.z) - sS) / 100) * 100} m`; },
    mark() { const q = o(), b = q.b; if (!b || M.nyyd) return null; if (!b.sees) return paadiMark(b); if (q.kott) return [q.kott[0], vesi() + 1.5, q.kott[1], 'KOTT']; const s = sAt(b.x, b.z), ligi = s < sS + 60, [x, z] = ligi ? START : posAt(s - 45); return [x, vesi() + 2, z, ligi ? 'KODUKALLAS' : 'ÜLESVOOLU']; },
    start() { paat(); hyppab = false; }, cont() { this.start(); },
    tick(dt, t) {
      M.tick(dt, t); if (W.tuba) return; const q = o(), b = ujuta(dt, t, q.kott ? .5 : .6), m = this.mark(); if (m) PA.nool(m[0], m[2], m[3]);
      if (ongitseb()) PA.seis(b);
      if (q.kott && !ongitseb()) { const [kx, kz] = q.kott, [mx, mz] = posAt(sAt(kx, kz) + 6), d = hypot(mx - kx, mz - kz) || 1; q.kott = [kx + (mx - kx) / d * dt * .3, kz + (mz - kz) / d * dt * .3]; kottM ||= lisa(kott(0x2c6fb0)); kottM.position.set(q.kott[0], vesi() - .2 + sin(t * 2) * .05, q.kott[1]); kottM.rotation.set(.3, t * .2, .5); } else if (!q.kott) kottM = ara(kottM);
      if (!paadis() || hyppab) return; muudTick(dt, t, b, true); const s = sAt(b.x, b.z);
      if (!q.e.kodu && s < sK - 30) { q.e.kodu = 1; M.jutt([['P', 'nüüd vastuvoolu. selle kõigega'], ['vargas', 'ma sööks ühe saia ära, siis on kergem'], ['habe', 'EI SÖÖ'], ['kerb', 'ma võin aerutada v'], ['boge', 'ei või']]); }
      if (!q.e.kott && s < sKott) kukub();
      if (q.e.kott && !q.kott && !q.e.tf && s < sT0 && s > sT1 + 30 && !M.raagib) hyppa(sT1, 'mootor köhib. kõik vaatavad süüdistavalt üksteist', 'tf', 1);
    },
    opts(l) {
      if (M.opts(l)) return; const q = o(), b = q.b; if (!b || hyppab) return; if (!paadis()) return paati(l, b); const s = sAt(b.x, b.z);
      if (!q.kott && hypot(b.x - START[0], b.z - START[1]) < 18) return void l.unshift({ ...M.op('tp_kodu', 'Seo paat kinni', () => { b.x = START[0]; b.z = START[1]; b.a = START[2]; kottM = ara(kottM); koristaJogi(); PA.valja(b); q.tagasi = 1; G.save(); }), lopp: 1 });
      if (q.kott && hypot(b.x - q.kott[0], b.z - q.kott[1]) < 6) l.unshift(M.op('tp_ongi', 'Õngitse aeruga', ongi));
      l.push(edasi(true));
      PA.nupud(l, b, voi());
    },
    ok: () => !!o().tagasi
  };

  // ---------- 8. on the bank
  const jaga = {
    id: 'jaga', todo: () => (o().maha || 0) < 3 ? `tõsta kotid kaldale, ${o().maha || 0}/3` : 'jaga kraam kätte', mark: () => [KALLAS[0], W.ground(...KALLAS) + 2.2, KALLAS[1], 'KALDALE'],
    start() { o().maha ||= 0; }, cont() { this.start(); },
    tick(dt, t) { M.tick(dt, t); if (W.tuba) return; ujuta(dt, t, .8 - (o().maha || 0) * .25); },
    opts(l) {
      if (M.opts(l)) return; const q = o(); if (!vaba() || P.sc || W.tuba || hypot(P.p.x - KALLAS[0], P.p.z - KALLAS[1]) > 16 || q.sai) return;
      if ((q.maha || 0) < 3) return void l.unshift(op('tp_maha', 'Tõsta kott kaldale', () => { q.maha = (q.maha || 0) + 1; G.fx('hit'); puff(V(P.p.x + sin(P.face), P.p.y + .2, P.p.z + cos(P.face)), 6, 0xb9a27a, { s: .08 }); say(P, ['üks. selg ütles krõks', 'kaks. käed on põlvini', 'kolm. ma ei tõsta enam kunagi'][q.maha - 1], 2.4); G.save(); }));
      l.unshift(op('tp_sai', G.who == 'vargas' ? 'Võta oma sai' : 'Anna Alxile saia', () => M.jutt([G.who != 'vargas' && ['P', 'palun. sinu saia'], ['vargas', soov(1)[3] == 'Võta vorst' ? 'see on vorst. ma ütlesin ju: saia' : 'see on juust. ma ütlesin ju: saia'], ['habe', 'ja mu pudel'], ['euro', q.laen && G.who != 'euro' ? 'kes mulle 47 eurot võlgu on' : 'tšekk on alles. läheb aruandesse'], ['kerb', 'järgmine kord läheme autoga'], ['boge', 'järgmine kord ei lähe keegi']], () => { q.sai = 1; G.save(); })));
    },
    ok: () => !!o().sai
  };

  return {
    id: 'tartu_prisma', nimi: 'Paadiga Prismasse', sammud: [soovid, alla, pood, kassa, karuSamm, laadi, tagasi, jaga],
    lopp() { sildiKiri(); M.kinni(); for (const g of asjad) g.removeFromParent(); asjad.clear(); elukad = []; muud = []; toruM = lodiM = karuM = kottM = kotiM = null; hyppab = false; PA.nool(null); PA.ara(); P.kiirus = 1; }
  };
});
