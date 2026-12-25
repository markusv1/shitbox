// What lies around and reacts by itself: walk into it and it rolls, run and it flies, "Löö" is a real kick. Bottles to finish, empties for the deposit, things in streets and yards that tip, spray, ring and spin.
// G.varu.kraam = { asjad, lisa(typ, x, y, z, o), loo(a, dir, v, up), puhasta(), siht() } for others and tests. S.kraam = { taara, joodud, varavad, korvid }.
{
  const T = THREE, PI = Math.PI, { sin, cos, min, max, abs, hypot: hyp, atan2, floor, random: juh } = Math, rnd = (a, b) => a + juh() * (b - a), wrap = a => atan2(sin(a), cos(a)), pick = l => l[juh() * l.length | 0], R = s => s.split(' | '), N = s => s.split(' ');
  const MAHT = R('lahja õlu, seisnud nädala. parim nädal | keegi on siia sisse suitsu tuhastanud | see oli jõulupuu vesi | longero, soe nagu süles hoitud | viin. keegi jättis viina maha. haige inimene | kali, aga kuri | tundub et eile oli see kurgivesi | oo, šampus, kelle pulm jäi pooleli | puhas vihmavesi, ma olen loodussõber | energiajook, süda läks ette ära | põhjas ujus kork ja mõte | maitses nagu vanaisa keller | liköör. nüüd kleebin kõigest kinni | siider, mis pole kunagi õuna näinud | see oli õli. jalgratta oma | hea. küsi mitte midagi | pool viina, pool kahetsust | külm kohv, kellegi esmaspäev | õlu kärbsega, kärbes tasuta | see oli suuvesi, nüüd olen viisakas | mingi mahl, käärinud iseseisvaks | tequila. mehhiko tallinnas | lame koola, lapsepõlv | maitses nagu põrand lõhnab | keegi oli sinna sülitanud, ma loodan et suppi');
  const LAHJA = [2, 8, 14, 17, 19, 23, 24], KANGE = [4, 7, 12, 16, 21];
  const PIHTA = R('AI. kes see purgiga mängib | ma olen inimene, mitte värav | see tuli vastu pead, kvaliteetne | no tore, jõulukink otse näkku | kle, sul on kaks vasakut jalga | ma kutsun ema | see oli minu hea kõrv | visake omasuguseid | ma just triikisin | aitäh, ma magasin püsti | järgmine kord sööd selle ära');
  const TAGASI = R('püüa, onu | SÖÖDAN | sa mängid nagu mu vanaema | mul on uued tossud, vaata | GOAAL oma peas | võta, aga too tagasi | ma olen Lasnamäe messi | jälle vanamees pallil');
  const TUVI = R('tuvid võtsid seda isiklikult | tuvi näitas teist jalga | kümme tuvi, null lugupidamist | tuvid läksid streiki, lendavalt | üks tuvi jättis sulle midagi');
  const KYTE = R('klaas ütles klirr ja ots | see aken oli uus, enam mitte | keegi teisel korrusel ärkas | hea löök, vale maja | praguneb nagu mu pühapäev');
  const AUTO = R('TUUT TUUT, auto solvus | mõlk läheb naabri arvele | alarm laulab jõululaulu | omanik tuleb aknale, aluspükstes vist');
  const KARU = R('kruus on nüüd mosaiik | see oli kellegi lemmik | tass läks pensionile | kild tuleb õnneks, neid on sada');
  const KAST = R('kast läks pikali, nagu reedel | prügi on nüüd avalik kunst | naaber näeb mida sa sööd | keegi viskas sinna kirje, nüüd loeme');
  const HYDR = R('veevärk ärkas | nüüd on jõulujärv | pane dušigeel kaasa | hüdrant pissib sinust kaugemale');
  const HELIN = R('KÕLL. lõuna | kell lõi, keegi ei tulnud | helistasid, kuningat pole | see oli jumalale, ta ei vasta');
  const TORU = R('hallo, siin opel. ma olen väsinud | teie võlg on kakskend senti | ema siin. söö midagi | pitsa on teel aastast 2009 | vale number, aga jää rääkima | siin Lembit, tuhka on v | keegi hingab. kenasti hingab | õnnitleme, võitsite mitte midagi');
  const KAEV = R('all on pime ja haiseb tööle | keegi all ütles aitäh | kaas kolises, naaber ka | seal on Tallinna põhi, päriselt');
  const LUMI = R('lumememm kaotas pea, mitte esimene kord | ta ei näinud seda tulemas | pea veeres ära, keha jäi tööle | porgand ripub veel, tubli');
  const JALG = R('jalg ütles jah | lendas nagu palgapäev | puhas töö, vale suund | see oli Messi, natuke | varvas sai haiget, au mitte');
  const VOIT = R('VÄRAV. ema, ma olen keegi | VÄRAV, püksid peaaegu jäid | SEES. Alx ütleks jorr', ), KORV = R('KORV. vanusele vaatamata | SWISH, ise ka ehmusin | KORV, NBA helistab, ära võta');
  const Q = new T.Quaternion(), Q2 = new T.Quaternion(), AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0), AZ = new T.Vector3(0, 0, 1), M = new T.Matrix4(), S1 = new T.Vector3(1, 1, 1), P1 = new T.Vector3(), O1 = new T.Vector3();
  // ---- shapes: one geometry per kind, vertex colours, centred
  function kokku(l) { const pos = [], nor = [], col = [], C = new T.Color(); for (const [g0, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of l) { const g = g0.index ? g0.toNonIndexed() : g0; g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z); C.set(c); const p = g.attributes.position; for (let i = 0; i < p.count; i++) col.push(C.r, C.g, C.b); pos.push(...p.array); nor.push(...g.attributes.normal.array); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); G.setAttribute('color', new T.Float32BufferAttribute(col, 3)); G.computeBoundingSphere(); return G; }
  const B = (w, h, d) => new T.BoxGeometry(w, h, d), C = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n), Sf = (r, a = 8, b = 6) => new T.SphereGeometry(r, a, b);
  // r radius, h height, m weight, k how long it rolls, b bounce, lie: lies and rolls on its side, fix: stands where it is, hit: reach of a fixed thing
  const TYYP = {
    ...Object.fromEntries([['laua', .036, .29, .6], ['beer', .033, .115, .3], ['longero', .033, .115, .3], ['monster', .033, .168, .35]].map(([k, r, h, m]) => [k, { jook: k, r: r * 1.3, h: h * 1.3, m, k: .88, b: k == 'laua' ? .3 : .45, lie: 1, hääl: 'clank' }])),
    kruus: { r: .05, h: .1, m: .4, k: .5, b: .1, katki: 1, hääl: 'clank', g: () => [[C(.048, .042, .1), 0xe8e4dc], [B(.02, .06, .014), 0xe8e4dc, .06], [C(.04, .04, .004), 0x6a4020, 0, .051]] },
    pall: { r: .13, h: .26, m: .5, k: .93, b: .72, ball: 1, hääl: 'boing', g: () => [[Sf(.13, 12, 9), 0xf2f0ea], [Sf(.045), 0x202024, 0, .1], [Sf(.045), 0x202024, .1, -.03, .05], [Sf(.045), 0x202024, -.08, -.04, .08], [Sf(.045), 0x202024, 0, -.03, -.11]] },
    kast: { r: .22, h: .34, m: 1, k: .45, b: .2, tumb: 1, hääl: 'hit', g: () => [[B(.42, .34, .36), 0xb08a58], [B(.43, .02, .09), 0x8a6a40, 0, .17]] },
    kott: { r: .24, h: .46, m: 2, k: .35, b: .05, hääl: 'hit', g: () => [[Sf(.25, 9, 7).scale(1, .85, 1), 0x1c1e22, 0, -.02], [C(.02, .07, .09, 6), 0x1c1e22, 0, .22]] },
    koonus: { r: .14, h: .52, m: .6, k: .6, b: .3, tumb: 1, hääl: 'hit', g: () => [[C(.03, .13, .5, 10), 0xe86018], [C(.071, .092, .09, 10), 0xf4f4f0, 0, .02], [B(.34, .03, .34), 0xe86018, 0, -.245]] },
    amber: { r: .15, h: .28, m: .7, k: .7, b: .35, lie: 1, hääl: 'clank', g: () => [[C(.16, .12, .28, 10), 0x3a72b8], [C(.165, .165, .02, 10), 0x2a5488, 0, .13]] },
    lumi: { r: .16, h: .24, m: .8, k: .5, b: 0, puru: 1, hääl: 'hit', g: () => [[Sf(.17, 8, 6).scale(1, .72, 1), 0xf4f7fa]] },
    suss: { r: .1, h: .09, m: .2, k: .4, b: .25, tumb: 1, hääl: 'hit', g: () => [[B(.11, .035, .27), 0x8a3a48, 0, -.025], [Sf(.07, 8, 5).scale(1, .7, 1.2), 0xd86078, 0, -.005, .06]] },
    leht: { r: .15, h: .02, m: .08, k: .5, b: 0, kerge: 1, hääl: 'swing', g: () => [[B(.3, .006, .4), 0xdad6c8], [B(.24, .008, .03), 0x404040, 0, 0, -.14], [B(.11, .008, .16), 0x808078, -.06, 0, .03]] },
    leheke: { r: .05, h: .02, m: .03, k: .4, b: 0, kerge: 1, g: () => [[B(.09, .006, .12), 0xc8782c, 0, 0, 0, 0, .7], [B(.08, .006, .08), 0xa04c20, .08, .003, .06]] },
    tuvi: { r: .09, h: .2, m: .2, k: .5, b: 0, lind: 1, hääl: 'swing', g: () => [[Sf(.08, 8, 6).scale(.85, .8, 1.35), 0x7a828e, 0, -.01], [Sf(.038, 7, 5), 0x59616e, 0, .075, .085], [C(0, .012, .035, 5), 0xd8a030, 0, .07, .13, PI / 2], [B(.02, .05, .02), 0xd86048, -.03, -.085], [B(.02, .05, .02), 0xd86048, .03, -.085], [B(.2, .012, .09), 0x626a78, 0, .02, -.02]] },
    kary: { r: .34, h: .95, m: 2.5, k: .975, b: .25, ratas: 1, hääl: 'clank', g: () => [[B(.5, .03, .72), 0xb8bec4, 0, .03], [B(.02, .32, .72), 0xa8aeb4, -.25, .19], [B(.02, .32, .72), 0xa8aeb4, .25, .19], [B(.5, .32, .02), 0xa8aeb4, 0, .19, .36], [B(.5, .32, .02), 0xa8aeb4, 0, .19, -.36], [B(.56, .04, .04), 0xd83828, 0, .44, -.43], [B(.03, .6, .03), 0x808488, -.22, -.14, -.3], [B(.03, .6, .03), 0x808488, .22, -.14, -.3], [B(.03, .6, .03), 0x808488, -.22, -.14, .3], [B(.03, .6, .03), 0x808488, .22, -.14, .3], [B(.5, .08, .66), 0x303034, 0, -.43]] },
    pea: { r: .17, h: .34, m: 1, k: .8, b: .1, ball: 1, puru: 1, hääl: 'hit', g: () => [[Sf(.17, 10, 8), 0xf4f7fa], [Sf(.025), 0x18181c, -.06, .04, .15], [Sf(.025), 0x18181c, .06, .04, .15], [C(0, .028, .17, 6), 0xe87820, 0, -.01, .23, PI / 2], [C(.09, .11, .13, 9), 0x2a2a30, 0, .2], [C(.15, .15, .015, 10), 0x2a2a30, 0, .14]] },
    mora: { fix: 1, r: .4, h: .8, g: () => [...[0, .5, 1.1, 1.7, 2.4, 2.9].map(a => [B(.75, .008, .006), 0xeaf6ff, 0, 0, 0, 0, 0, a]), [B(.2, .008, .006), 0xeaf6ff, .12, .14, 0, 0, 0, -.8], [B(.22, .008, .006), 0xeaf6ff, -.14, -.1, 0, 0, 0, -.6]] },
    memm: { fix: 1, r: .34, h: .92, hit: .5, g: () => [[Sf(.34, 12, 9), 0xf4f7fa, 0, -.14], [Sf(.24, 10, 8), 0xeef2f6, 0, .28], [Sf(.025), 0x18181c, 0, .3, .24], [Sf(.025), 0x18181c, 0, .18, .23], [B(.5, .03, .03), 0x6a4a2a, .34, .3, 0, 0, 0, .5], [B(.5, .03, .03), 0x6a4a2a, -.34, .3, 0, 0, 0, -.5]] },
    prygi: { fix: 1, r: .34, h: 1, hit: .55, tumb: 1, g: () => [[B(.56, .86, .62), 0x2f6a44], [B(.62, .09, .68), 0x1f4a30, 0, .47], [C(.09, .09, .08, 8), 0x18181a, -.26, -.42, -.25, 0, 0, PI / 2], [C(.09, .09, .08, 8), 0x18181a, .26, -.42, -.25, 0, 0, PI / 2], [B(.3, .2, .01), 0xf0f0e8, 0, .1, .315]] },
    hydrant: { fix: 1, r: .18, h: .7, hit: .45, g: () => [[C(.13, .15, .55, 10), 0xc82c20, 0, -.06], [Sf(.14, 10, 6), 0xc82c20, 0, .22], [C(.055, .055, .4, 8), 0xd8b030, 0, .05, 0, 0, 0, PI / 2], [C(.04, .04, .09, 6), 0xd8b030, 0, .37], [C(.19, .19, .06, 10), 0x801810, 0, -.32]] },
    kell: { fix: 1, r: .2, h: 1.9, hit: .55, g: () => [[C(.035, .045, 1.9, 8), 0x2a2e34], [B(.5, .04, .04), 0x2a2e34, .2, .9]] },
    kelluke: { fix: 1, r: .14, h: .24, g: () => [[C(.05, .14, .2, 10), 0xc89a30, 0, -.1], [Sf(.055), 0xc89a30, 0, .01], [Sf(.028), 0x3a3020, 0, -.21]] },
    lipumast: { fix: 1, r: .08, h: 3.4, hit: .5, g: () => [[C(.03, .045, 3.4, 8), 0xd8dce0], [Sf(.07), 0xd8b040, 0, 1.73]] },
    lipp: { fix: 1, r: .1, h: .72, g: () => [[B(1.05, .24, .012), 0x1c6ac8, .54, .24], [B(1.05, .24, .012), 0x18181c, .54, 0], [B(1.05, .24, .012), 0xf4f4f0, .54, -.24]] },
    posti: { fix: 1, r: .12, h: 1, g: () => [[B(.22, 1, .22), 0xd8d8d0], [B(.24, .12, .24), 0xd83828, 0, .4], [Sf(.04), 0x30d858, 0, .2, .12]] },
    latt: { fix: 1, r: .06, h: .1, g: () => [0, 1, 2, 3, 4, 5].map(i => [B(.5, .1, .06), i % 2 ? 0xf4f4f0 : 0xd83828, .25 + i * .5]) },
    putka: { fix: 1, r: .5, h: 2.2, hit: .8, g: () => [[B(.96, .08, .96), 0xd8b020, 0, 1.08], [B(.96, .08, .96), 0x8a7010, 0, -1.06], [B(.06, 2.1, .96), 0xc8a018, -.45], [B(.06, 2.1, .96), 0xc8a018, .45], [B(.9, 2.1, .06), 0xc8a018, 0, 0, -.45], [B(.34, .46, .12), 0x26262c, 0, .2, -.36], [B(.08, .24, .08), 0x101014, -.1, .2, -.28], [B(.7, .18, .02), 0xf4f4f0, 0, .94, .48]] },
    putkauks: { fix: 1, r: .4, h: 2, g: () => [[B(.84, .06, .04), 0xd8b020, .42, .98], [B(.84, .5, .04), 0xd8b020, .42, -.74], [B(.06, 2, .04), 0xd8b020, .03], [B(.06, 2, .04), 0xd8b020, .81], [B(.84, .05, .04), 0xd8b020, .42, .1], [B(.05, .16, .08), 0x303034, .72, 0]] },
    kaev: { fix: 1, r: .38, h: .03, hit: .42, g: () => [[C(.38, .38, .025, 14), 0x54565a], [C(.3, .3, .03, 14), 0x424448], [B(.5, .034, .05), 0x6a6c70], [B(.05, .034, .5), 0x6a6c70]] },
    auk: { fix: 1, r: .36, h: .01, g: () => [[C(.36, .36, .008, 14), 0x050506]] },
    varav: { fix: 1, r: 1.1, h: 1.3, g: () => [[C(.04, .04, 1.3), 0xf4f4f0, -1.1], [C(.04, .04, 1.3), 0xf4f4f0, 1.1], [C(.04, .04, 2.24), 0xf4f4f0, 0, .65, 0, 0, 0, PI / 2], ...[-1.1, -.55, 0, .55, 1.1].map(x => [B(.012, 1.3, .012), 0xc8ccd0, x, 0, -.5]), ...[-.4, 0, .4].map(y => [B(2.2, .012, .012), 0xc8ccd0, 0, y, -.5]), [B(2.2, .012, .012), 0xc8ccd0, 0, .65, -.5]] },
    korv: { fix: 1, r: .25, h: 2.6, g: () => [[C(.05, .06, 2.7), 0x6a7078, 0, .05, -.45], [B(.9, .6, .05), 0xf4f4f0, 0, 1.3, -.34], [new T.TorusGeometry(.24, .018, 5, 14), 0xe86018, 0, 1.1, -.06, PI / 2], ...[0, 1, 2, 3, 4, 5].map(i => [B(.012, .3, .012), 0xe0e0e0, cos(i * 1.05) * .2, .95, -.06 + sin(i * 1.05) * .2])] },
    kiigelaud: { fix: 1, r: 1.4, h: .1, g: () => [[B(2.8, .07, .26), 0xc88830], [B(.05, .34, .26), 0x3a6ea8, -1.05, .2], [B(.05, .34, .26), 0x3a6ea8, 1.05, .2]] },
    pukk: { fix: 1, r: .3, h: .5, g: () => [[C(.03, .24, .48, 4), 0xc83c32], [C(.05, .05, .4), 0x2a2a2e, 0, .23, 0, PI / 2]] },
    karussell: { fix: 1, r: 1.1, h: .2, g: () => [[C(1.1, 1.1, .08, 16), 0x3a8a5a, 0, -.04], [C(.05, .05, .8), 0xc9ced2, 0, .36], ...[0, 1, 2, 3].flatMap(i => { const a = i * PI / 2; return [[C(.025, .025, .6), 0xc9ced2, cos(a) * .95, .28, sin(a) * .95], [B(.04, .04, 1), 0xd84030, cos(a) * .48, .58, sin(a) * .48, 0, PI / 2 - a], [B(.34, .05, .34), 0xe0a828, cos(a + .78) * .78, .3, sin(a + .78) * .78], [B(.06, .3, .06), 0x808488, cos(a + .78) * .78, .14, sin(a + .78) * .78]]; })] },
    taara: { fix: 1, r: .45, h: 1.7, hit: .6, g: () => [[B(.8, 1.7, .6), 0x2a8a4a], [C(.12, .12, .05, 12), 0x101014, 0, .15, .3, PI / 2], [B(.5, .26, .02), 0xf4f4f0, 0, .6, .31], [B(.34, .06, .04), 0x101014, 0, -.2, .3]] }
  };
  Osa(G => {
    const W = G.W, P = G.P, varu = G.varu, l = [], lahtrid = new Map(), tehtud = new Set(), g = new T.Group(); G.scene.add(g); let mat = null, net = {}, f0 = null, kt = 0, kaevatud = 0, lyyk0 = null, loob = null, sihtA = null, heliT = {}, S0 = null;
    const st = () => G.S.kraam ||= { taara: 0, joodud: 0, varavad: 0, korvid: 0 }, MAHUB = 40;
    const vaikne = () => !!(varu.seltskond?.vaikne || varu.rahu || varu.vaikus);
    const fx = (n, gap = .12) => { if (n && !(heliT[n] > G.t)) { heliT[n] = G.t + gap; G.fx(n); } };
    let utlesT = 0, tuviT = 0; const yt = (kes, list, s = 2.4) => { if (utlesT > G.t || G.says.length > 1) return; const JP = G.varu.jutupaus, rida = JP ? JP.uus(list) : pick(list); if (!rida) return; utlesT = G.t + (JP ? 9 : 2.2); G.say(kes, rida, s); }; // bumped by accident: not again at once, not the same for ten minutes
    const linnas = (x, z, y) => G.support(x, z, y + .35, P.f);
    function lisa(typ, x, y, z, o = {}) { typ = typ == 'pudel' ? 'laua' : typ == 'purk' ? pick(['beer', 'longero', 'monster']) : typ; const d = TYYP[typ]; if (!d.fix && l.reduce((n, a) => n + (a.d.fix ? 0 : 1), 0) >= MAHUB) return null; const a = { typ, d, p: new T.Vector3(x, y, z), v: new T.Vector3(), a: rnd(0, 2 * PI), roll: 0, tilt: 0, w: 0, ay: 0, magab: 1, kukk: 0, ...o }; a.kodu = a.p.clone(); l.push(a); return a; }
    const ara = a => { const i = l.indexOf(a); if (i >= 0) l.splice(i, 1); };
    function puhasta() { l.length = 0; lahtrid.clear(); loob = sihtA = null; for (const k in net) for (const m of net[k]) m.count = 0, m.visible = false; }
    // ---- moving one
    function loo(a, dir, v, up = 0) { if (a.d.fix) return puutu(a, dir, v); a.magab = 0; a.toe = null; a.tild = 0; const m = max(.35, min(2, a.d.m)), s = v / (.55 + m * .45); a.v.set(sin(dir) * s, up / (.6 + m * .4), cos(dir) * s); a.a = dir; a.w = rnd(-8, 8); if (a.d.lie) a.tilt = PI / 2; if (a.d.lind) { a.v.y = rnd(3, 5); a.lendab = 1; if (G.t > tuviT) { tuviT = G.t + 60; yt(P, TUVI); } } if (a.d.kerge) a.v.y = max(a.v.y, rnd(1, 2.5)); fx(a.d.hääl, .1); }
    function puru(a, c, n = 14) { G.puff(a.p, n, c, { sp: 2.4, up: 2.2, s: .045, life: .7 }); ara(a); }
    function katki(a) { fx('smash'); yt(P, KARU); puru(a, 0xf0ece4); G.add(2, null); }
    function valja(a, n, mis) { for (let i = 0; i < n; i++) { const q = lisa(pick(mis), a.p.x + rnd(-.2, .2), a.p.y + .4, a.p.z + rnd(-.2, .2), { tais: 0 }); if (q) loo(q, a.a + rnd(-1.2, 1.2), rnd(1, 3), rnd(.5, 2)); } }
    // a fixed thing that was walked into or kicked
    function puutu(a, dir, v) {
      if (a.paus > G.t) return; a.paus = G.t + .9; const kick = v > 4.5;
      if (a.typ == 'prygi') { if (a.tilt) { a.paus = G.t + .4; fx('clank'); return; } if (!kick && v < 2.6) return; a.a = dir; a.kukub = .01; fx('clank'); fx('hit'); yt(P, KAST, 2.8); valja(a, 4, ['purk', 'purk', 'leht', 'pudel', 'suss']); G.add(5, 'prügikast pikali'); }
      else if (a.typ == 'hydrant') { if (!kick) return; a.pritsib = 5; a.paus = G.t + 5; fx('splash'); yt(P, HYDR); G.add(5, 'keerasid hüdrandi lahti'); }
      else if (a.typ == 'kell') { a.kaasa.w = 7; fx('ring', .8); if (kick) yt(P, HELIN); }
      else if (a.typ == 'lipumast') { a.kaasa.w = 6; fx('clank'); if (kick) G.puff(O1.set(a.p.x, a.p.y + 3.3, a.p.z), 14, 0xf4f7fa, { sp: 1, up: .2, s: .06, life: 1.1 }); }
      else if (a.typ == 'memm') { if (!a.pea) return; const q = a.pea; a.pea = null; loo(q, dir, max(2, v * .5), 2); q.magab = 0; yt(P, LUMI, 2.8); G.add(5, 'lumememm jäi peata'); }
      else if (a.typ == 'putka') { a.kaasa.lahti = 4; fx('open'); }
      else if (a.typ == 'kaev') { fx('clank', .5); if (kick) { a.lahti = 3.5; a.paus = G.t + 4; a.auk ||= lisa('auk', a.p.x, a.p.y + .004, a.p.z); yt(P, KAEV, 2.8); } }
      else if (a.typ == 'taara') { fx('clank'); }
      else if (a.typ == 'posti') { a.kaasa.lahti = 6; fx('click'); }
    }
    // ---- what is set down where
    const vaba = (x, z, r, y) => !W.hits(x, y + .25, z, r, 1.2) && !(W.vees?.(x, y + .15, z));
    function koht(x, z, r) { const y = G.ground(x, z); return Number.isFinite(y) && y > -50 && vaba(x, z, r, y) ? [x, G.support(x, z, y + .4), z] : null; }
    function fix(typ, q, a, o) { return lisa(typ, q[0], q[1] + TYYP[typ].h / 2, q[2], { a, ...o }); }
    function hulk(n, typ, q, r, o) { for (let i = 0; i < n; i++) { const k = koht(q[0] + rnd(-r, r), q[2] + rnd(-r, r), .1); if (k) lisa(typ, k[0], k[1], k[2], typeof o == 'function' ? o() : o); } }
    const pudelid = () => ({ tais: juh() < .6 ? 1 : 0 });
    const KOGU = {
      nurk: (q, a) => { fix('prygi', q, a); hulk(2, 'kott', q, 1.2); hulk(3, 'purk', q, 1.6); },
      joojad: q => { hulk(3, 'pudel', q, .8, pudelid); hulk(1, 'kruus', q, .8); hulk(2, 'purk', q, 1.2); hulk(1, 'leht', q, 1.5); },
      ehitus: q => { for (let i = 0; i < 3; i++) { const k = koht(q[0] + i * .9 - .9, q[2], .2); if (k) lisa('koonus', k[0], k[1], k[2]); } hulk(1, 'amber', q, 1.4); hulk(2, 'kast', q, 1.6); hulk(1, 'pudel', q, 1, () => ({ tais: 1 })); },
      tuvid: q => hulk(6, 'tuvi', q, 1.3),
      lehed: q => hulk(7, 'leheke', q, 1.1),
      lumememm: (q, a) => { const m = fix('memm', q, a); m.pea = lisa('pea', q[0], q[1] + .9, q[2], { toe: q[1] + .9, a }); },
      varav: (q, a) => { if (!vaba(q[0], q[2], 1.2, q[1])) return false; fix('varav', q, a); const k = koht(q[0] + sin(a) * 3, q[2] + cos(a) * 3, .2); if (k) lisa('pall', k[0], k[1], k[2]); },
      korv: (q, a) => { fix('korv', q, a); const k = koht(q[0] + sin(a) * 2.5, q[2] + cos(a) * 2.5, .2); if (k) lisa('pall', k[0], k[1], k[2]); },
      kiiged: (q, a) => { if (!vaba(q[0], q[2], 1.6, q[1])) return false; fix('pukk', q, a); const m = fix('kiigelaud', [q[0], q[1] + .46, q[2]], a); m.kald = .2; },
      karussell: (q, a) => { if (!vaba(q[0], q[2], 1.3, q[1])) return false; fix('karussell', [q[0], q[1] + .02, q[2]], a, { w: .25 }); },
      hydrant: (q, a) => { fix('hydrant', q, a); hulk(1, 'purk', q, 1); },
      kell: (q, a) => { const m = fix('kell', q, a); m.kaasa = fix('kelluke', [q[0] + cos(a) * .42, q[1] + 1.6, q[2] - sin(a) * .42], a); },
      lipp: (q, a) => { const m = fix('lipumast', q, a); m.kaasa = fix('lipp', [q[0], q[1] + 2.9, q[2]], a); },
      putka: (q, a) => { if (!vaba(q[0], q[2], .7, q[1])) return false; const m = fix('putka', q, a), c = cos(a), s = sin(a); m.kaasa = fix('putkauks', [q[0] - .42 * c + .5 * s, q[1] + .04, q[2] + .42 * s + .5 * c], a); hulk(1, 'leht', q, 1.4); },
      kaev: q => { lisa('kaev', q[0], q[1] + .014, q[2]); },
      tokkepuu: (q, a) => { const m = fix('posti', q, a); m.kaasa = fix('latt', [q[0], q[1] + .86, q[2]], a); },
      pood: (q, a) => { for (let i = 0; i < 3; i++) { const k = koht(q[0] + cos(a) * (1.6 + i * .7), q[2] - sin(a) * (1.6 + i * .7), .35); if (k) lisa('kary', k[0], k[1], k[2], { a }); } const k = koht(q[0] - cos(a) * 2.2, q[2] + sin(a) * 2.2, .45); if (k) fix('taara', k, a); hulk(2, 'purk', q, 1.5); }
    };
    // by the ground: 4 park, 5 sand, 6 square, 7 car park, 8 pitch, 11 yard, 20.. roads (23 path)
    const VALIK = { 4: N('lehed joojad kiiged lumememm kell lehed varav'), 5: N('karussell kiiged joojad lehed'), 6: N('tuvid tuvid lipp kell putka joojad'), 7: N('ehitus nurk tokkepuu kaev'), 8: N('varav korv'), 11: N('nurk lumememm varav korv kiiged karussell joojad lehed ehitus nurk'), 1: N('lehed nurk joojad ehitus tuvid lumememm'), 23: N('joojad lehed tuvid kaev hydrant lipp'), 20: N('kaev hydrant ehitus') };
    function taida(esimene) {
      const RU = 13, px = P.p.x, pz = P.p.z, R0 = 3;
      for (const [k, c] of lahtrid) if (hyp(c[0] - px, c[1] - pz) > 55) lahtrid.delete(k);
      for (let i = l.length; i--;) if (hyp(l[i].p.x - px, l[i].p.z - pz) > 55) l.splice(i, 1);
      const x0 = floor(px / RU), z0 = floor(pz / RU), jrk = [];
      for (let i = -R0; i <= R0; i++) for (let j = -R0; j <= R0; j++) jrk.push([i * i + j * j, x0 + i, z0 + j]);
      let tehti = 0;
      for (const [, i, j] of jrk.sort((a, b) => a[0] - b[0])) {
        const k = i + ',' + j; if (lahtrid.has(k) || tehti > (esimene ? 30 : 1) || l.length > 62) continue; const h = ((i * 73856093) ^ (j * 19349663)) >>> 0; if (h % 100 >= 62) continue;
        let q = null, m = 0; for (let n = 0; n < 4 && !q; n++) { const x = (i + .2 + ((h >> (n * 3)) % 7) / 11) * RU, z = (j + .2 + ((h >> (n * 3 + 5)) % 7) / 11) * RU; if (!esimene && hyp(x - px, z - pz) < 9) continue; q = koht(x, z, .5); if (q) m = W.mask(x, z); }
        if (!q) continue; lahtrid.set(k, [q[0], q[2]]); if (m == 0) m = 1; else if (m >= 20) m = m == 23 ? 23 : 20; const v = VALIK[m]; if (!v) continue; let nimi = v[(h >>> 7) % v.length];
        if (m == 20) { if (nimi != 'kaev') { const r = G.teeAar(q[0], q[2], 1); q = r && koht(r.x, r.z, .3); if (!q) continue; } }
        if (l.some(a => a.d.fix && hyp(a.p.x - q[0], a.p.z - q[2]) < 3)) continue; KOGU[nimi](q, ((h >>> 11) % 628) / 100); tehti++;
      }
      // shop doors: trolleys and the deposit machine
      for (const t of W.tiles.values()) for (const b of t.b || []) { if (b.k != 'pood' || !b.doors?.[0]) continue; const d = b.doors[0], x = t.x + d.x, z = t.z + d.z, k = 'p' + floor(x) + ',' + floor(z); if (lahtrid.has(k) || hyp(x - px, z - pz) > 40) continue; lahtrid.set(k, [x, z]); const q = koht(x + sin(d.a) * 1.4, z + cos(d.a) * 1.4, .3); if (q) KOGU.pood(q, d.a); }
    }
    // a room: things on the floor, bottles and mugs on tables and counters
    const LAUAD = { laud: 1, laud_ymar: 1, laud_baar: 1, baarilett: 1, kirjutuslaud: 1, koosolekulaud: 1, arstilaud: 1, tookoda_pink: 1, kummut: 1, suitsulaud: 1, tynn: 1, koolipink: 1, oppetoolid: 1, letid: 1 };
    function tuba(f) {
      if (window.TASE && (/kirik|kabel|mausoleum|klooster|kalmistu|memoriaal|kool|lasteaed|lasteaia|gümnaasium/i.test(f.r?.koht?.nimi || '') || /^(kirik|kool|lasteaed)$/.test(f.r?.b?.k))) return;
      let n = 0; for (const q of f.asjad || []) { if (!LAUAD[q.n] || n >= 12 || !(q.h > .4 && q.h < 1.25)) continue; const m = 1 + (juh() < .5 ? 1 : 0); for (let i = 0; i < m && n < 12; i++, n++) { const u = rnd(-.35, .35) * q.w, w = rnd(-.25, .25) * q.d, c = cos(q.a), s = sin(q.a), [X, Z] = W.linna(f, q.x + u * c + w * s, q.z - u * s + w * c), y = f.y + q.y + q.h; lisa(juh() < .35 ? 'kruus' : juh() < .7 ? 'pudel' : 'purk', X, y, Z, { toe: y, tais: juh() < .5 ? 1 : 0 }); } }
      const lad = (f.asjad || []).length, x0 = f.x0 ?? -2, x1 = f.x1 ?? 2, z1 = f.z1 ?? 4, mis = f.n > 0 ? N('suss suss kast leht pall purk amber pudel kott') : N('suss purk pall leht pudel suss kast'), m = min(10, 3 + floor((x1 - x0) * z1 / 14));
      for (let i = 0, ok = 0; i < m * 4 && ok < m; i++) { const [X, Z] = W.linna(f, rnd(x0 + .4, x1 - .4), rnd(1.6, max(1.8, z1 - .4))), y = G.support(X, Z, f.y + .4, f); if (!Number.isFinite(y) || y < f.y - 1 || W.hits(X, y + .1, Z, .25, .5, f)) continue; ok++; const t = pick(mis); lisa(t, X, y, Z, t == 'pudel' ? pudelid() : {}); }
    }
    // ---- one step of the loose ones
    function liigu(a, dt) {
      const d = a.d, p = a.p; if (a.lendab) { p.addScaledVector(a.v, dt); a.v.y += .6 * dt; a.lend = (a.lend || 0) + dt; if (a.lend > 3) ara(a); return; }
      const sp = hyp(a.v.x, a.v.z); if (a.toe != null) { a.magab = 1; return; }
      const ruum = P.f, nx = p.x + a.v.x * dt, nz = p.z + a.v.z * dt, tabas = (x, z) => W.hits(x, p.y + .06, z, max(.05, d.r * .8), d.h * .6, ruum);
      let sein = 0; if (sp > .01) { if (tabas(nx, p.z)) { a.v.x *= -max(.2, d.b); sein = sp; } else p.x = nx; if (tabas(p.x, nz)) { a.v.z *= -max(.2, d.b); sein = sp; } else p.z = nz; }
      if (sein > 1.5) { fx(d.hääl); if (d.katki) return katki(a); if (d.puru) return puru(a, 0xf4f7fa); if (sein > 4.5) aken(a, ruum); }
      let y = linnas(p.x, p.z, p.y); if (!Number.isFinite(y) || y < -1e5) y = a.kodu.y;
      const vesi = !ruum && W.vees?.(p.x, p.y + .05, p.z); if (vesi) { if (!a.vees) { a.vees = 1; fx('splash'); G.puff(p, 12, 0xcfe4ee, { sp: 1.5, up: 2.5, s: .05 }); } const s = W.vesi(p.x, p.z) ?? y; a.v.multiplyScalar(1 - dt * 1.5); p.y += (max(y, s) + sin(G.t * 2 + a.a) * .02 - p.y) * min(1, dt * 4); if (hyp(a.v.x, a.v.z) < .05) a.v.set(0, 0, 0); return; }
      a.v.y -= (d.kerge ? 3 : 9.8) * dt; p.y += a.v.y * dt;
      if (p.y <= y) { const h = -a.v.y; p.y = y; a.v.y = h > 1.2 ? h * d.b : 0; if (h > 2.2) { fx(d.hääl); if (d.katki) return katki(a); if (d.puru && h > 3) return puru(a, 0xf4f7fa); } }
      const maas = p.y - y < .02;
      if (maas) { let k = d.lie && a.tilt ? d.k : d.ball || d.ratas ? d.k : d.k * .7; const h = d.ball || d.ratas || d.lie && a.tilt ? .3 : 0; if (h && !ruum) { const sx = linnas(p.x + h, p.z, p.y) - linnas(p.x - h, p.z, p.y), sz = linnas(p.x, p.z + h, p.y) - linnas(p.x, p.z - h, p.y); if (abs(sx) < .25 && abs(sz) < .25) { a.v.x -= sx / .6 * 5 * dt; a.v.z -= sz / .6 * 5 * dt; } } a.v.x *= Math.pow(k, dt * 8); a.v.z *= Math.pow(k, dt * 8); a.w *= Math.pow(.2, dt); if (d.tumb && sp < .6) a.tilt *= Math.pow(.01, dt); }
      if (d.tumb && !maas) a.tilt += dt * 9; a.a += d.ball || d.lie || d.ratas ? 0 : a.w * dt * .5;
      if (sp > .05) { a.roll += sp * dt / max(.04, d.r) * (d.lie || d.ball ? 1 : 0); if (d.ball) a.a = atan2(a.v.x, a.v.z); else if (d.lie) { const s = atan2(a.v.x, a.v.z); a.a += wrap(s - a.a) * min(1, dt * 6); } }
      if (sp > 3) pihta(a, sp);
      if (maas && abs(a.v.y) < .3 && hyp(a.v.x, a.v.z) < .06) { a.v.set(0, 0, 0); a.magab = 1; if (d.tumb) a.tilt = abs(wrap(a.tilt)) > .8 ? PI / 2 : 0; }
    }
    function aken(a, ruum) { if (a.d.m > 1.5 || a.p.y - linnas(a.p.x, a.p.z, a.p.y) < .35 || ruum || juh() > .55 || a.moraT > G.t) return; a.moraT = G.t + 2; const vx = a.v.x, vz = a.v.z, d = atan2(-vx, -vz), y = a.p.y + .5; for (let s = .15; s < .9; s += .08) { const x = a.p.x - sin(d) * s, z = a.p.z - cos(d) * s; if (W.hits(x, y - .2, z, .02, .2)) { const m = l.filter(q => q.typ == 'mora'); if (m.length > 7) ara(m[0]); lisa('mora', x + sin(d) * .09, y, z + cos(d) * .09, { a: d }); break; } } fx('smash'); G.puff(a.p, 14, 0xbfe0ee, { sp: 2, up: 2, s: .04 }); yt(P, KYTE); G.add(3, null); }
    function pihta(a, sp) {
      if (a.pihtaT > G.t || a.p.y - linnas(a.p.x, a.p.z, a.p.y) > 2) return;
      const lahi = q => q && hyp(q.x - a.p.x, q.z - a.p.z) < .45 + a.d.r && abs(q.y + .9 - a.p.y) < 1.1;
      let kes = null; for (const q of varu.rahvas?.inimesed || []) if (lahi(q.p)) { kes = q; break; }
      if (!kes) for (const q of G.crew) if (q.m?.g.visible && lahi(q.p)) { kes = q; break; }
      if (!kes && P.f) for (const q of P.f.inimesed || []) if (q.p && lahi(q.p)) { kes = q; break; }
      if (kes) { a.pihtaT = G.t + .8; a.v.x *= -.35; a.v.z *= -.35; fx('hit'); G.puff(a.p, 8, 0xffe060, { sp: 1.5, up: 1.5, s: .04, life: .5 }); if (kes.pea !== undefined) kes.pea = 2; if (a.typ == 'pall' && juh() < .7) { const d = atan2(P.p.x - a.p.x, P.p.z - a.p.z), k = hyp(P.p.x - a.p.x, P.p.z - a.p.z); G.hiljem(.35, () => { if (l.includes(a)) { loo(a, d, min(9, 2.5 + k), 2.5); a.pihtaT = G.t + 1; G.say(kes, pick(TAGASI), 2.2); } }); } else G.say(kes, pick(PIHTA), 2.4); return; }
      if (P.f || sp < 3.5) return; for (const c of [...G.autod, ...W.liikuv]) { if (!c?.p || c.liik == 'tramm' || c === G.car && P.car || c.g && !c.g.visible) continue; if (hyp(c.p.x - a.p.x, c.p.z - a.p.z) < (c.w || 1) + .35 && abs(c.p.y - a.p.y) < 2) { a.pihtaT = G.t + 1.5; a.v.x *= -.4; a.v.z *= -.4; fx('clank'); for (let i = 0; i < 5; i++) G.hiljem(.2 + i * .6, () => G.fx('horn')); yt(P, AUTO, 2.8); break; } }
    }
    function sihid(a) { // a ball through a goal or a hoop
      if (a.typ != 'pall' || a.magab || a.punktT > G.t) return; for (const q of l) { if (q.typ == 'varav') { const dx = a.p.x - q.p.x, dz = a.p.z - q.p.z, u = dx * cos(q.a) - dz * sin(q.a), w = dx * sin(q.a) + dz * cos(q.a); if (abs(u) < 1.05 && w < 0 && w > -.6 && a.p.y - q.p.y < .65) { a.punktT = G.t + 3; a.v.multiplyScalar(.15); st().varavad++; G.add(30, 'värav ' + st().varavad); yt(P, VOIT, 2.8); fx('cash'); G.cheer(P); } } else if (q.typ == 'korv') { const x = q.p.x - sin(q.a) * .06, z = q.p.z - cos(q.a) * .06, y = q.p.y + 1.1; if (a.v.y < 0 && abs(a.p.y + .13 - y) < .25 && hyp(a.p.x - x, a.p.z - z) < .28) { a.punktT = G.t + 3; a.v.set(0, -1, 0); a.p.x = x; a.p.z = z; st().korvid++; G.add(40, 'korv ' + st().korvid); yt(P, KORV, 2.8); fx('cash'); G.cheer(P); } } }
    }
    // ---- the kick
    function siht() { if (G.S.mode != 'play' || W.ilm || P.car || P.drink || P.sc || G.siire || G.cine || vaikne()) return null; let b = null, bs = 9; for (const a of l) { if (a.d.fix && !a.d.hit) continue; const dx = a.p.x - P.p.x, dz = a.p.z - P.p.z, d = hyp(dx, dz), r = 1.35 + (a.d.hit || a.d.r); if (d > r || a.p.y - P.p.y > 2.1 || a.p.y - P.p.y < -.6) continue; const w = d < .45 ? 0 : abs(wrap(atan2(dx, dz) - P.face)); if (w > 1.2) continue; const s = d + w * .6 + (a.typ == 'leheke' ? .6 : 0) - (a.typ == 'pall' || a.d.fix ? .3 : 0); if (s < bs) { bs = s; b = a; } } return b; }
    function lyyk() {
      const k = varu.kaklus, a = !loob && !k?.kannab && !k?.siht && !varu.nupud?.kuseb ? siht() : null; if (!a) return lyyk0();
      const dx = a.p.x - P.p.x, dz = a.p.z - P.p.z, face = hyp(dx, dz) < .45 ? P.face : atan2(dx, dz); P.face = face; const sc = P.sc = { kk: 1, kraam: 'loob', x: P.p.x, y: P.p.y, z: P.p.z, face, eye: 1.5, out: [P.p.x, P.p.y, P.p.z, face], pose: m => { const t = loob ? min(1, loob.t / .42) : 1, s = t < .35 ? -t / .35 * .5 : sin((t - .35) / .65 * PI) * 1.5; m.legR.rotation.set(-s, 0, 0); m.legR.userData.k.rotation.x = t < .35 ? .9 : .1; m.legL.rotation.set(0, 0, 0); m.legL.userData.k.rotation.x = .05; m.armL.rotation.set(-s * .5, 0, .35); m.armR.rotation.set(s * .5, 0, -.35); m.torso.rotation.set(-s * .12, 0, 0); m.body.rotation.set(0, 0, 0); m.body.position.set(0, 0, 0); } };
      loob = { a, sc, t: 0, face }; fx('swing'); return true;
    }
    function laks() {
      const { a, face } = loob; if (!l.includes(a)) return; G.puff(a.p, 5, 0xd8d0c0, { sp: 1.5, up: 1, s: .04, life: .4 });
      if (a.d.fix) return puutu(a, face, 8); let dir = face, v = rnd(7, 9.5), up = rnd(2.6, 4);
      if (a.typ == 'pall') for (const q of l) { if (q.typ != 'korv' && q.typ != 'varav') continue; const x = q.p.x - (q.typ == 'korv' ? sin(q.a) * .06 : sin(q.a) * .3), z = q.p.z - (q.typ == 'korv' ? cos(q.a) * .06 : cos(q.a) * .3), d = hyp(x - a.p.x, z - a.p.z), s = atan2(x - a.p.x, z - a.p.z); if (d > 11 || d < .6 || abs(wrap(s - face)) > .6) continue; dir = s + rnd(-.035, .035); const t = q.typ == 'korv' ? .75 + d * .06 : .25 + d * .08, m = max(.35, a.d.m), k = .55 + m * .45, n = .6 + m * .4; v = d / t * k * rnd(.97, 1.04); up = (q.typ == 'korv' ? (q.p.y + 1.1 - a.p.y - .13 + 4.9 * t * t) / t : 1.5) * n; break; }
      loo(a, dir, v, up); G.add(1, null); if (juh() < .25) yt(P, JALG, 2);
    }
    // ---- drinking and the deposit
    function joo(a) {
      const kind = a.d.jook; if (kind == 'beer' && G.who == 'habe') return G.say(P, 'teeme parem shotte', 2.4);
      const i = juh() * MAHT.length | 0, joob = LAHJA.includes(i) ? 0 : KANGE.includes(i) ? 20 : 8; G.item.kraam_lonks = { n: 'võõras pudel', joob, make: () => Drinks.make(kind, 1.5) };
      a.tais = 0; const purk = kind != 'laua'; ara(a); G.drink('kraam_lonks', () => { G.say(P, MAHT[i], 3.2); st().joodud++; st().taara++; G.toast('tühi ' + (purk ? 'purk' : 'pudel') + ' kotti, taarat ' + st().taara); });
    }
    const votaTaara = a => { st().taara++; ara(a); fx('pick'); G.toast('taarakotis ' + st().taara); };
    function annaTaara(x, y, z) { const n = st().taara; if (!n) return; st().taara = 0; G.eur = G.S.eur + Math.round(n * 10) / 100; fx('cash'); fx('clank'); G.add(n * 3, `${n} tükki, ${(n / 10).toFixed(2)} €. rikas mees`); G.say(P, pick(R('automaat luristas rahuga | elu esimene aus palk | see on juba pool õlut | ta sõi mu pudeli ja ei tänanud')), 2.6); }
    const geod = {}, geo = t => geod[t] ||= kokku(TYYP[t].g());
    // a drink is level 1's own model (drinks.js): its meshes put together by material, so a kind costs a few calls however many lie around
    function osad(t) { const d = TYYP[t]; if (!d.jook) return [[geo(t), mat]]; let o = Drinks.make(d.jook, 1.3); const by = new Map(); if (window.Pudelid) { /* the same drink in two pieces instead of six, at the same size and place */ const b0 = new T.Box3().setFromObject(o), q = Pudelid.yks(d.jook, 1), b1 = new T.Box3().setFromObject(q), k = (b0.max.y - b0.min.y) / (b1.max.y - b1.min.y); if (k > 0 && isFinite(k)) { q.scale.setScalar(k); q.position.y = b0.min.y - b1.min.y * k; o = new T.Group(); o.add(q); } } o.updateMatrixWorld(true); o.traverse(c => { if (c.isMesh) (by.get(c.material) || by.set(c.material, []).get(c.material)).push([c.geometry, c.matrixWorld, c.renderOrder]); });
      return [...by].map(([m, list]) => { const a = { position: [], normal: [], uv: [], ...(m.vertexColors ? { color: [] } : {}) }; for (const [g0, mx] of list) { const q = (g0.index ? g0.toNonIndexed() : g0.clone()).applyMatrix4(mx); for (const k in a) { const v = q.attributes[k].array; for (let i = 0; i < v.length; i++) a[k].push(v[i]); } q.dispose(); } const G2 = new T.BufferGeometry(); for (const k in a) G2.setAttribute(k, new T.Float32BufferAttribute(a[k], k == 'uv' ? 2 : k == 'color' ? list[0][0].attributes.color.itemSize : 3)); G2.translate(0, -d.h / 2, 0); return [G2, m, list[0][2]]; }); }
    function joonista() {
      mat ||= new T.MeshLambertMaterial({ vertexColors: true }); const n = {};
      for (const a of l) { const m = net[a.typ] ||= osad(a.typ).map(([geom, mt, jrk = 0]) => { const k = new T.InstancedMesh(geom, mt, a.d.fix ? 10 : MAHUB); k.frustumCulled = false; k.renderOrder = jrk; g.add(k); return k; }); const i = n[a.typ] || 0; if (i >= m[0].instanceMatrix.count) continue; n[a.typ] = i + 1; const d = a.d; P1.copy(a.p);
        if (!d.fix) P1.y += a.tilt ? max(d.r, d.h / 2 * abs(cos(a.tilt))) : d.h / 2; if (d.lind && a.magab) P1.y += max(0, sin(G.t * 3 + a.a * 5)) * .02;
        Q.setFromAxisAngle(AY, a.a); if (a.kald) Q.multiply(Q2.setFromAxisAngle(AZ, a.kald));
        if (a.typ == 'prygi' && a.tilt) { Q.multiply(Q2.setFromAxisAngle(AX, a.tilt)); P1.y -= sin(a.tilt) * .18; P1.x += sin(a.a) * sin(a.tilt) * .4; P1.z += cos(a.a) * sin(a.tilt) * .4; }
        else if (d.ball || d.lie && a.tilt) { if (a.roll) Q.multiply(Q2.setFromAxisAngle(AX, a.roll)); if (d.lie) Q.multiply(Q2.setFromAxisAngle(AZ, a.tilt)); } else if (!d.fix && a.tilt) Q.multiply(Q2.setFromAxisAngle(AX, a.tilt));
        S1.setScalar(1); if (d.lind && a.lendab) S1.set(1 + abs(sin(G.t * 18 + a.a)) * 1.4, 1, 1);
        M.compose(P1, Q, S1); for (const k of m) k.setMatrixAt(i, M); }
      for (const k in net) for (const m of net[k]) { m.count = n[k] || 0; m.visible = m.count > 0; if (m.visible) m.instanceMatrix.needsUpdate = true; }
    }
    function fixid(a, dt) {
      if (a.kukub) { a.tilt = min(PI / 2, a.tilt + (a.kukub += dt * 5) * dt * 3); if (a.tilt >= PI / 2) { a.kukub = 0; fx('hit'); } }
      if (a.typ == 'hydrant' && a.pritsib > 0) { a.pritsib -= dt; if (juh() < dt * 30) G.puff(O1.set(a.p.x, a.p.y + .4, a.p.z), 3, 0x9fd0f0, { sp: 1.6, up: 6, s: .07, life: 1 }); if (juh() < dt * 2) fx('splash', .5); }
      else if (a.typ == 'kelluke') { a.ph = (a.ph || 0) + dt * 9; a.w = (a.w || 0) * Math.pow(.45, dt); a.kald = sin(a.ph) * a.w * .09; }
      else if (a.typ == 'lipp') { a.w = (a.w || 0) * Math.pow(.5, dt); a.a0 ??= a.a; a.a = a.a0 + sin(G.t * 1.7 + a.p.x) * .25 + sin(G.t * 6) * a.w * .03; a.kald = sin(G.t * 2.3) * .05 - .06; }
      else if (a.typ == 'putkauks' || a.typ == 'latt') { const b = a.typ == 'latt'; a.a0 ??= a.a; a.lahti = max(0, (a.lahti || 0) - dt); a.k = (a.k || 0) + ((a.lahti > 0 ? 1 : 0) - (a.k || 0)) * min(1, dt * 3); if (b) a.kald = a.k * 1.35; else a.a = a.a0 - a.k * 1.9; }
      else if (a.typ == 'kaev' && a.lahti !== undefined) { a.lahti -= dt; const k = max(0, min(1, a.lahti, (3.5 - a.lahti) * 4)); a.p.set(a.kodu.x + k * .5, a.kodu.y + k * .22, a.kodu.z); a.kald = k * .9; a.a = 0; if (a.lahti <= 0) { a.lahti = undefined; fx('clank'); a.auk && ara(a.auk); a.auk = null; } }
      else if (a.typ == 'karussell') { a.a += a.w * dt; a.w *= Math.pow(.82, dt); if (P.sc?.kraam == a) { const an = a.a + .78, r = .78; P.sc.x = a.p.x + cos(an) * r; P.sc.z = a.p.z - sin(an) * r; P.sc.face = an + PI / 2 + PI; if (a.w > 3.4 && !(a.iivT > G.t)) { a.iivT = G.t + 5; G.say(P, pick(R('oi süda | ma näen kolme Tallinna | peatage maa, ma tahan maha | jõuluvorst tahab tagasi')), 2.4); } } }
      else if (a.typ == 'kiigelaud') { const istub = P.sc?.kraam == a; a.ph = (a.ph || 0) + dt * 2.4; a.hoog = istub ? min(1, (a.hoog ?? 0) + dt * .5) : (a.hoog || 0) * Math.pow(.4, dt); a.kald = .2 * cos(a.hoog * a.ph) - a.hoog * .2 * max(0, sin(a.ph)) * .4; if (istub) { a.kald = sin(a.ph) * .22; const u = -1.1; P.sc.x = a.p.x + cos(a.a) * u; P.sc.z = a.p.z - sin(a.a) * u; P.sc.y = a.p.y + sin(a.kald) * u - .06; if (sin(a.ph) > .98 && !(a.pT > G.t)) { a.pT = G.t + 2; fx('hit'); } } }
    }
    function istu(a) { const y = a.typ == 'karussell' ? a.p.y + .22 : a.p.y - .05, sc = P.sc = { kraam: a, x: a.p.x, y, z: a.p.z, face: a.a + PI / 2, eye: .8, out: [P.p.x, P.p.y, P.p.z, P.face], pose: (m, t) => G.sit(m, t, 0) }; fx('pick'); if (a.typ == 'karussell') a.w += 1.5; else G.say(P, pick(R('keegi ei istu teises otsas. nagu elus | üksi kiikuda on samuti sport | nääks, nääks')), 2.6); return sc; }
    function tegevused(o) {
      if (W.ilm) return; if (P.sc) { const a = P.sc.kraam; if (a && a != 'loob') { if (a.typ == 'karussell') o.push(G.opS('kraam_hoog', 'Lükka hoogu', () => { a.w = min(6, a.w + 1.8); fx('swing'); })); o.push(G.opS('kraam_pysti', 'Tõuse püsti', () => { const out = P.sc.out; P.sc = null; P.p.set(out[0], out[1], out[2]); })); } return; }
      if (P.car || P.drink || vaikne()) return; let b = null, bd = 1.3, tk = null;
      for (const a of l) { const d = hyp(a.p.x - P.p.x, a.p.z - P.p.z); if (abs(a.p.y - P.p.y) > 2.2) continue;
        if (a.d.jook) { if (d < bd) { bd = d; b = a; } } else if (a.typ == 'taara' && d < 1.7 && st().taara) tk = ['kraam_taara', `Anna taara ära (${st().taara})`, () => annaTaara()]; else if ((a.typ == 'karussell' || a.typ == 'kiigelaud') && d < 2) tk = ['kraam_istu', a.typ == 'karussell' ? 'Istu karussellile' : 'Istu kiigelauale', () => istu(a)]; else if (a.typ == 'putka' && d < 1.5) tk = ['kraam_toru', 'Võta toru', () => { fx('ring', 1); a.kaasa.lahti = 4; G.say(P, 'hallo', 1.4); G.hiljem(1.6, () => G.say({ p: new T.Vector3(a.p.x, a.p.y + .4, a.p.z) }, pick(TORU), 3)); }]; }
      if (!tk && P.f && st().taara) for (const q of P.f.asjad || []) if (q.n == 'taara') { const [X, Z] = W.linna(P.f, q.x, q.z); if (hyp(X - P.p.x, Z - P.p.z) < 1.6) tk = ['kraam_taara', `Anna taara ära (${st().taara})`, () => annaTaara()]; }
      if (b) o.push({ ...(b.tais ? G.op('kraam_joo', 'Joo lõpuni', () => joo(b)) : G.op('kraam_korja', 'Pane taarakotti', () => votaTaara(b))), taga: b.tais ? 1 : 2 });
      if (tk) o.push({ ...G.op(...tk), taga: 1 });
    }
    let px0 = 0, pz0 = 0, auto0 = null;
    function tick(dt, t) {
      if (S0 !== G.S) { S0 = G.S; puhasta(); f0 = undefined; }
      const k = varu.kaklus; if (k && !k.kraam) { k.kraam = 1; lyyk0 = k.lyyk; k.lyyk = lyyk; }
      g.visible = !W.ilm; if (W.ilm) return; dt = min(dt, .05);
      const f = P.f || null; if (f !== f0) { f0 = f; puhasta(); kt = 0; if (f) tuba(f); else kaevatud = 0; }
      if (!f && (kt -= dt) < 0) { kt = .7; taida(!kaevatud); if (W.tiles.size) kaevatud = 1; lastepall(); }
      if (loob) { loob.t += dt; if (!loob.done && loob.t > .2) { loob.done = 1; laks(); } if (loob.t > .42 || P.sc !== loob.sc) { if (P.sc === loob.sc) P.sc = null; loob = null; } }
      // walking, running and driving into things
      const vx = (P.p.x - px0) / max(dt, .001), vz = (P.p.z - pz0) / max(dt, .001), sp = hyp(vx, vz), kond = !P.sc && !P.car && !P.lend && sp > .4 && sp < 16; px0 = P.p.x; pz0 = P.p.z;
      const c = P.car && G.car, cs = c ? abs(c.s || 0) : 0;
      for (let i = l.length; i--;) { const a = l[i]; if (!a) continue; const d = a.d, dx = a.p.x - P.p.x, dz = a.p.z - P.p.z, q = hyp(dx, dz);
        if (d.fix) { if (kond && d.hit && q < d.hit && abs(a.p.y - P.p.y - d.h / 2) < 1.2) puutu(a, atan2(vx, vz), P.jooks ? 3.6 : 2); if (a.typ == 'posti' && q < 3.2 || a.typ == 'putka' && q < 1.3 && !vaikne()) a.kaasa.lahti = max(a.kaasa.lahti || 0, .6); if (a.typ == 'karussell' && kond && q < 1.35 && q > .7) a.w = min(4, a.w + dt * sp); if (c && cs > 4 && a.typ == 'prygi' && hyp(a.p.x - c.p.x, a.p.z - c.p.z) < (c.w || 1) + .6) puutu(a, c.face, 9); fixid(a, dt); continue; }
        if (d.lind && a.magab && !a.lendab && (q < (P.jooks ? 5 : 2.4) || cs > 3 && hyp(a.p.x - c.p.x, a.p.z - c.p.z) < 7)) loo(a, atan2(dx, dz) + rnd(-.5, .5), rnd(2, 4), 3);
        else if (kond && q < .26 + d.r && a.p.y - P.p.y < .75 && a.p.y - P.p.y > -.35 && !(a.puutT > G.t)) { a.puutT = G.t + .25; const s = atan2(vx, vz), o = atan2(dx, dz); loo(a, s + wrap(o - s) * .5 + rnd(-.15, .15), P.jooks ? sp * rnd(.9, 1.1) : sp * rnd(.55, .75), P.jooks ? rnd(2, 3.2) : d.ball ? .4 : .2); }
        else if (cs > 2 && abs(a.p.y - c.p.y) < 1.2 && hyp(a.p.x - c.p.x, a.p.z - c.p.z) < (c.w || 1) + d.r + .5 && !(a.puutT > G.t)) { a.puutT = G.t + .5; if (d.katki) { katki(a); continue; } loo(a, atan2(a.p.x - c.p.x, a.p.z - c.p.z), cs * rnd(.7, 1.1), rnd(2, 4)); }
        if (!a.magab) { liigu(a, dt); sihid(a); } }
      joonista();
    }
    function lastepall() { if (l.some(a => a.typ == 'pall')) return; const q = (varu.rahvas?.inimesed || []).find(q => (q.liik == 'laps' || q.look?.height < .8) && hyp(q.p.x - P.p.x, q.p.z - P.p.z) < 25); if (!q) return; const k = koht(q.p.x + 1, q.p.z + .5, .2); if (k) lisa('pall', k[0], k[1], k[2]); }
    varu.kraam = { asjad: l, lisa, loo, puhasta: () => { puhasta(); kt = 0; kaevatud = 0; f0 = undefined; }, siht, kogu: (n, q, a = 0) => KOGU[n](q, a), TYYP, laused: () => [MAHT, PIHTA, TAGASI, TUVI, KYTE, AUTO, KARU, KAST, HYDR, HELIN, TORU, KAEV, LUMI, JALG, VOIT, KORV] };
    return { id: 'kraam', seesKa: 1, fresh: () => ({ taara: 0, joodud: 0, varavad: 0, korvid: 0 }), start() { puhasta(); f0 = undefined; kaevatud = 0; }, cont() { puhasta(); f0 = undefined; kaevatud = 0; }, tick, opts: tegevused };
  });
}
