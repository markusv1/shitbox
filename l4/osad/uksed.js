// Knocking. At the street doors of homes and at the flat doors in stairwells: nobody, a voice behind the door, or the door really opens a gap with somebody in it. Then one can push in, put a foot in, say sorry, ask about Saimet, or run.
// At a detached home the core's "Mine sisse" becomes "Koputa" / "Mine salaja". Where a story or a mission leads, the door is simply as before (open). G.varu.uksed = { koputa(), get A(), test }.
{
  const T = THREE, PI = Math.PI, { sin, cos, hypot: hyp, atan2, min, max, random: juh } = Math, R = s => s.trim().split(/\s*\|\s*/);
  // ---- what is said
  const MINEMA = R(`käi putsi | tõmba uttu | kao mu matilt | ei osta, ei müü, ei usu | mine koputa oma ema pähe | siin elab inimene, mitte avalik koht | vale uks, vale mees, vale sajand | ma olen haige. sinust | tule eelmisel aastal tagasi | kas sa oled täis v. ära vasta, haisen ära | naine ütles et mind pole kodus | koer on kuri. koera pole. mina olen kuri | mine ära enne kui ma sokid jalga panen
    | ma näen sind läbi silma. kole | me oleme juba usklikud, joome iga päev | elektrit meil pole, mine ära pimedas | pane see paber postkasti ja ennast ka | mul on kartulid tulel, sinul aru mitte | tuled kolmandat korda, esimene kord olid ka loll | ei, ma ei taha akendest rääkida | mine tööle | mine koju. kui sul see on | siit läks just üks loll, sa jäid maha
    | ma magan püsti, ära sega | kell on pool vale aega | sul on näoga midagi juhtunud, mine arstile | ei anna laenu, ei anna suhkrut, ei anna kätt | mu mees on karatist. unistustes | ma helistan emale ja ema on kuri | sa ei ole Bolt, kus mu toit on | kui sa oled Kalju, siis Kalju on surnud | üür on makstud. peaaegu. mine ära | ma ei ava meestele kellel on selline kõnnak
    | sa lõhnad nagu peatus | küsi naabrilt, ta vihkab sind rohkem | mul on vann täis. ma ei tea millega | tõmba kus seda ja teist | ära hingelda mu lukuauku | me ei ole kodus, kumbki | mine ja võta see nägu kaasa | pensionipäev oli eile, nüüd pole midagi | siin ei ole peldik | peldik on ka kinni | ma just istusin maha, kaks aastat ootasin seda
    | sinu pärast jäi saade pooleli | astu mu lävelt, see on mu ainus lävi | jumal on olemas, aga siin ta ei ela | ma ei räägi inimestega enne reedet | su sõbrad on koledamad kui sina, kuidas | noh. ei. head aega | kes selle siia saatis. vii tagasi | mine peeru mujale | me ei võta vastu pakke, lapsi ega purjus mehi | oled sa maksuametist v. siis eriti käi | mul on vihm toas, ei mahu rohkem häda
    | tõmba lesta | lase jalga, kass vaatab | ma olen vanem kui see maja ja väsinum | keegi ei telli sind | koputa veel ja ma abiellun sinuga | su ema käis juba, ütles et ära lase sisse | suu kinni ja trepist alla | mine ära, ma pole pükse valinud`);
  const JALLE = R('sina jälle | ma jätsin su näo meelde, kahjuks | teist korda sama päev, ravi ennast | ma just rääkisin sinust, halvasti | kas sa kolisid mu ukse taha | sind ma juba saatsin | kolmas kord ja ma küsin üüri');
  const HAAL = R('kes seal | mis sa tahad | kui maksuamet, siis surin | oot, ma panen püksid. ei pane | jäta uksele ja mine | ma ei näe, pane nägu kaugemale | parool | keegi pole kodus, mina ka mitte | kas sa oled see mees v see teine | ütle midagi mida ainult kuller teab | ma olen vannis. kolmapäevast | ema, on see sina. ei ole, tore');
  const HAAL2 = R('ära tao, mul on pea valus | ütlesin juba, ma olen surnud | ma loen kümneni, oskan seitsmeni | naabrid, see on tema');
  const TYHI = R('keegi ei ole kodus. või on väga vaikne | seest kostab telekas ja norskamine | kass vaatas ja ei avanud | koputasid. maja ei tundnud huvi | silt: tulen kohe. aasta 2017 | keegi hingab ukse taga ja ootab et sa läheks | vaikus. isegi kaja läks ära');
  const LAPS = R('ema ütles et ei tohi avada | issi on tööl, ehk magab | ma olen kuus ja sina oled imelik | ei ava. mul on multikas | ema ütles et purjus onudele ei avata');
  const KES = { pensionar: { nimi: 'pensionär', age: 74, l: { hair: 0xd8d4cc, woman: 1, height: .9, belly: .8 }, c: [0x8a4a6a, 0x3a3a48], t: R('oi, kas sa oled gaasimees | ma ootasin posti, aga võta istet uksel | pension on peidus, ära küsi | kas see on see valimiste asi | räägi kõvemini, ma ei taha kuulda') },
    vest: { nimi: 'maikaga mees', age: 48, l: { hairStyle: 'bald', belly: 1.4, stache: true }, c: [0xe8e6de, 0x2c3440], t: R('NOH | mis on, mul on poolaeg | kas sa tõid õlut v ainult näo | ma olin just diivaniga üks | naine pole kodus, räägi kiiresti') },
    tudeng: { nimi: 'tudeng', age: 21, l: { hairStyle: 'short', belly: -.2 }, c: [0x3f5a46, 0x3a4658], t: R('kas sa oled pitsa | üürileandja v. mind pole | me ei lärma, see on akustika | eksam on homme, täna ei ole kedagi') },
    koodija: { nimi: 'programmeerija', age: 33, l: { hairStyle: 'short', beard: true, belly: .7 }, c: [0x2f3338, 0x26282f], t: R('see töötab minu uksel | kas sa ei võiks kirjutada | ma olen kaugtööl, eriti sinust kaugel | prod on maas, sina oled järjekorras | päike. pane uks kinni') },
    pooleli: { nimi: 'rätikuga mees', age: 39, l: { hairStyle: 'mullet', belly: .5 }, c: [0xf2f0ea, 0x5a7a9a], t: R('ma olen poole peal | praegu küll ei sobi, mitte keegi ei sobi | seep on silmas, kiiresti | ma olin just millegi suure juures | oota, mis päev on') },
    proua: { nimi: 'proua', age: 45, l: { woman: 1, hair: 0xb8642a }, c: [0xc9405a, 0x26282f], t: R('oi, kuller. lõpuks | pakk. anna siia | te olete kaks nädalat hiljaks jäänud | kus mu diivan on | allkiri paberile v nina peale') },
    ootaja: { nimi: 'ootaja', age: 52, l: { woman: 1, hair: 0x8a6a3a, belly: .3 }, c: [0x7a3a8a, 0x2c3440], t: R('Jaan. sa tulid tagasi | kaheksa aastat ma hoidsin suppi soojas | sa oled muutunud. koledamaks | ma teadsin. kaardid ütlesid | sa läksid ainult saia tooma') } };
  const KUTSE = R('tule üks pits, üksi ei maitse | astu sisse, mul on kurk järel | kurat, sa oled kurva näoga. tule joo | kedagi pole kellega juua, sina kõlbad | mul on sünnipäev. eile. tule ikka | pudel on lahti ja kork kadunud, aita');
  const SOOV = [['kas sul soola on', 'Anna soola', 'andsid taskust soola. kust sul see'], ['anna tuld, pliit on külm', 'Anna tuld', 'andsid tuld, ta läks suppi tegema'], ['kass läks kapi otsa, too alla', 'Too kass alla', 'kass tuli alla, käsi jäi üles'], ['purk ei lähe lahti', 'Tee purk lahti', 'purk andis alla, sina ka'], ['kas see piim on veel hea', 'Maitse piima', 'piim oli juust'], ['hoia redelit, ma ei lähe üles', 'Hoia redelit', 'hoidsid redelit mida keegi ei kasutanud']];
  const EMA = R('oot, sa oled ju Sirje poeg | ma tean su ema. ta ütles et sa ei söö | su ema käis siin, nuttis sinu pärast | ema küsis miks sa ei helista. mina ka | su ema võlgneb mulle vormi | ma nägin su beebipilti, seal olid sa ilusam | ütle emale et moos läks hallitama');
  const JALG = R('AI, MU UKS | see jalg ei ole siit majast | võta king ära või ma võtan | sa lõhud hinge, hing on laenatud | su king on mu esikus, see nüüd üür');
  const JALG_P = ['AI MU VARBAD', 'jalg on vahel, mõtleme edasi', 'see oli mu parem jalg'];
  const VABAND = R('vabandust, vale korrus | vabandust, ma otsin ennast | ma arvasin et siin on baar | vabandust, käsi koputas ise | ma olen uus naaber, alates praegu'), VAB_JAH = R('no kui juba vabandad, tule üks pits | nii viisakat pole 1994 saati olnud. tule'), VAB_EI = R('vabandus võetud, uks kinni | ei loe, käi ikka | hea küll. käi ilusti putsi siis');
  const VOIT = R('kett andis alla | kett läks, kruvid ka | uks tuli lahti ja mees kaasa | te kukkusite sisse nagu kartulid'), KAOTUS = R('uks lõi nina pihta | ta on tugevam kui välja näeb | kett pidas, sina mitte | uks kinni. sina selili');
  const SUSS = R('SUSS TULEB | VÄLJA MU ESIKUST | see suss on 46 number | ma kasvatasin sellega kolm last | jalad puhtaks, kui juba sees oled | SEE ON KIVIPÕRAND, KUKUD VEEL'), SUSS_P = R('ai, see oli villane | suss pihta, au läinud | TA LÖÖB TÄPSELT | see jätab mustri'), VASIS = R('mul sai hing otsa. istu, joome | suss on väsinud. pits v | aitab, ma olen kaks korda ümber maja jooksnud');
  const MENT = R('HALLO, POLITSEI, MUL ON ESIKUS MEHED | politsei v. nad kukkusid mulle sisse | tulge kiiresti, üks vaatab mu külmkappi'), ANNAB = R('no olgu, sa juba sees. mis sa jood | ma olen liiga vana et kakelda, võta pits | nii kõvasti pole keegi külla tahtnud. istu');
  const ARA = R('uks läks kinni | ta sai aru et sa ei lähe kunagi, ja läks ise | kett käis ette, jutt läbi'), JOOKS = R('koputasid ja jooksid, nagu kolmandas klassis | ta avas tühjale trepile ja sõimas seda | põgenesid puhtalt, põlved protestisid | ta jäi otsima, sina olid juba eile | koputa ja kao, vana kool'), JOOKS_H = R('KES SEE OLI | MA TEAN SU EMA | tule tagasi, ma ei löö. löön');
  const KELL = [['tudeng', 'mis korter. me kõik siin'], ['pensionar', 'halloo. halloo. halloooo'], ['vest', 'kes heliseb, ma löön'], ['lapsed', 'piiks ma olen robot'], ['proua', 'kuller v, neljas'], ['koodija', 'palun saada kiri'], ['pensionar', 'Kalju, kas sina. Kalju on surnud'], ['vest', 'käi putsi kõik koos'], ['ootaja', 'Jaan v'], ['koer', 'AUH. AUH AUH'], ['tudeng', 'uks on lahti olnud 2019 saati'], ['pensionar', 'ma ei osta tolmuimejat'], ['vest', 'vale nupp, vale elu']];

  Osa(G => {
    const { P, W } = G, V = (x, y, z) => new T.Vector3(x, y, z), S = () => { const s = G.S.uksed || {}; return s.d ? s : G.S.uksed = { d: {}, paev: 0, jooks: 0, sisse: 0, ...s }; }, fx = n => { try { G.fx(n); } catch { } };
    const jark = new Map(), uus = l => { let v = jark.get(l); if (!v?.length) jark.set(l, v = [...l].sort(() => juh() - .5)); return v.pop(); }, ytle = (p, t, s = 2.6) => G.say(p, t, s), mina = () => G.ALL[G.who].m;
    let A = null, K = null, kellad = null, oliF, oliKell = null, aeg = 0; const api = G.varu.uksed = { get A() { return A; }, get sees() { return K; }, get kell() { return kellad; }, test: null };
    const seeme = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }, liik = b => typeof b.k == 'number' ? W.KIND[b.k] : b.k;
    const vaikne = () => !!(G.varu.vaikus || G.varu.seltskond?.vaikne || P.car || P.drink || P.lend || W.ilm || G.cine || G.siire);
    // a story or a mission leads here: then nothing of ours, the door is as it always was
    const lugu = (x, z, id) => { const m = G.lugu1 && G.looMark?.(); if (m && hyp(m[0] - x, m[2] - z) < 22) return true; return Object.values(W.ules || {}).some(u => String(u.toas || '').startsWith(id + ':') || !u.toas && u.koht && hyp(u.koht[0] - x, u.koht[2] - z) < 8); };

    // ---- the doors
    function lahim() { // the street door of a home he stands at
      if (P.f || vaikne()) return null; let best = null, bd = 1.45;
      for (const [u, t] of W.uksiLigi(P.p.x, P.p.z, 1.9)) { const d = hyp(P.p.x - t.x - u.x - sin(u.a) * .5, P.p.z - t.z - u.z - cos(u.a) * .5); if (d < bd) { bd = d; best = [u, t]; } }
      if (!best) return null; const [u, t] = best, b = u.b, k = liik(b); if (b.koht || k != 'eramu' && k != 'ridaelamu' && k != 'korter' || W.poeks(b, 0) != b) return null;
      const q = b.doors[u.n] || b.doors[0], x = t.x + u.x, z = t.z + u.z, y = b.y + q.y; if (Math.abs(P.p.y - y) > 2 || lugu(x, z, b.id)) return null;
      const n = b.name || [b.street, b.nr].filter(Boolean).join(' ');
      return { key: `${b.id}:${u.n}`, x, y, z, a: u.a, b, n: u.n, kodu: k != 'korter', s: typeof b.s == 'number' ? W.STIIL[b.s] : b.s, silt: 'Mine sisse' + (n ? ': ' + n : '') };
    }
    function lamedaUks(q, f) { // a flat door: the spot of its button, the wall is the nearest one of the four
      const [x, z] = W.linna(f, q.x, q.z), y = f.y + (q.y || 0); let best = 1.3, ba = f.a + PI;
      for (let k = 0; k < 4; k++) { const a = f.a + k * PI / 2; for (let s = .05; s < best; s += .05) if (G.hits(x + sin(a) * s, y + .9, z + cos(a) * s, .03, .5, f)) { best = s; ba = a; break; } }
      return { key: `${f.r.b.id}:${f.r.n}:${q.id}`, x: x + sin(ba) * best, y, z: z + cos(ba) * best, a: ba + PI, b: f.r.b, toas: 1, s: null };
    }
    const koht = (d, v, u = 0) => [d.x + sin(d.a) * v + cos(d.a) * u, d.z + cos(d.a) * v - sin(d.a) * u]; // v out of the wall, u along it

    // ---- who is behind it
    function kesOn(d, h) { const l = d.kodu ? ['vest', 'vest', 'pensionar', 'pensionar', 'proua', 'ootaja', 'pooleli'] : /vanalinn|juugend/.test(d.s) ? ['proua', 'koodija', 'ootaja', 'pensionar', 'pooleli'] : ['pensionar', 'vest', 'tudeng', 'koodija', 'pooleli', 'proua', 'ootaja']; return l[h % l.length]; }
    function mees(id, x, y, z, a) {
      const q = KES[id], m = G.build({ skin: 0xe8b48e, hair: 0x4a3626, hairStyle: q.l.woman ? 'bun' : 'short', belly: 0, stache: false, beard: false, height: 1, ...q.l }, m => { G.top(m, q.c[0]); G.pants(m, q.c[1]); });
      m.g.visible = true; m.g.position.set(x, y, z); m.g.rotation.set(0, a, 0); G.pose(m, 0, 0);
      return { g: m.g, k: m, m: undefined, p: m.g.position.clone(), look: { age: q.age }, pose: 'seisab', nimi: q.nimi, id };
    }
    const maha = o => o.g.removeFromParent();

    // ---- the leaf: a frame that stands out of the wall, light inside, somebody in it, a door on a hinge in front
    function ava(A) {
      const d = A.d, g = new T.Group(), kast = (w, h, t, m, x, y, z, v = g) => { const o = new T.Mesh(new T.BoxGeometry(w, h, t), m); o.position.set(x, y, z); v.add(o); return o; };
      const puit = G.mat([0x6b3f22, 0x4a2f1e, 0x7a2f2a, 0x2f4a3a, 0x3a4a5a, 0x8a6a48][A.h % 6]), pii = G.mat(0xd8d0c0), valgus = new T.MeshBasicMaterial({ color: 0xffc978 }), pime = new T.MeshBasicMaterial({ color: 0x6a4424 });
      kast(1.08, 2.16, .03, valgus, 0, 1.08, .06); kast(1.08, .5, .02, pime, 0, .25, .085); kast(.3, .4, .02, pime, -.3, 1.6, .085); kast(1.08, .04, .46, pime, 0, .02, .29);
      for (const s of [-1, 1]) kast(.09, 2.24, .52, pii, s * .585, 1.12, .26); kast(1.26, .1, .52, pii, 0, 2.27, .26);
      const leht = new T.Group(); leht.position.set(-.54, 0, .52); g.add(leht); kast(1.08, 2.18, .05, puit, .54, 1.09, 0, leht); for (const y of [.55, 1.55]) kast(.74, .7, .02, G.mat(0x2a1c10), .54, y, .032, leht); kast(.1, .05, .09, G.mat(0xd8b860), .95, 1.02, .06, leht);
      g.position.set(d.x, d.y, d.z); g.rotation.y = d.a; G.scene.add(g); A.g = g; A.leht = leht; A.nurk = 0; A.siht = 1.25;
      const [x, z] = koht(d, .27, .1); A.mees = mees(A.kes, x, d.y, z, d.a); A.mees.g.scale.z = .7; A.hy = { p: V(x, d.y, z) }; fx('swing'); astuKorvale(d);
    }
    function astuKorvale(d) { // aside, so that the one in the doorway is seen
      for (const [v, u] of [[1.25, -.7], [1.25, .7], [1.1, -.45]]) { const [x, z] = koht(d, v, u), y = G.support(x, z, P.p.y + .5, P.f); if (P.sc || Math.abs(y - P.p.y) > .3 || G.hits(x, y + .2, z, .25, 1.4, P.f)) continue; P.p.set(x, y, z); P.v.set(0, 0, 0); P.face = G.cv.yaw = atan2(d.x - x, d.z - z); return; }
    }
    function kinni(tekst) { if (!A) return; if (tekst) G.toast(tekst); const a = A; A = null; if (a.g) { fx('hit'); a.g.removeFromParent(); maha(a.mees); } vabasta(a); }
    function vabasta(a) { if (a?.sc && P.sc === a.sc) { P.sc = null; const m = mina(); m.body.rotation.set(0, 0, 0); m.body.position.set(0, 0, 0); } for (const g of a?.sobrad || []) { G.vaba(g, 'uksed'); g.m.body.rotation.set(0, 0, 0); g.m.body.position.set(0, 0, 0); } hud(''); }

    // ---- knocking
    function koputa(d) {
      if (A || !d) return; const s = S(), q = s.d[d.key] ||= { n: 0, o: 0 }; q.n++; const h = seeme(d.key);
      A = { d, q, h, t: 0, st: 'oota', kestab: 1.3 + juh(), p0: [P.p.x, P.p.z], kes: api.test?.kes || kesOn(d, h) };
      fx('hit'); G.hiljem(.25, () => fx('hit')); G.toast('KOP KOP KOP'); P.face = atan2(d.x - P.p.x, d.z - P.p.z); A.hy = { p: V(d.x + sin(d.a) * .3, d.y, d.z + cos(d.a) * .3) };
    }
    function vastab() {
      const d = A.d, q = A.q, r = juh(), t = api.test?.tulem || (q.n > 4 ? 'haal' : r < .2 ? 'tyhi' : r < .27 ? 'laps' : r < .45 ? 'haal' : 'lahti');
      if (t == 'tyhi') return kinni(uus(TYHI));
      if (t == 'laps') { ytle(A.hy, uus(LAPS), 3); return void (A = null); }
      if (t == 'haal') { A.st = 'haal'; A.t = 0; ytle(A.hy, uus(q.n > 2 ? HAAL2 : HAAL), 3); if (q.n > 4) G.hiljem(2.5, () => { if (juh() < .5) G.varu.politsei?.helista?.('vargus', 25); }); return; }
      avaneb();
    }
    function avaneb() {
      ava(A); A.st = 'lahti'; A.t = 0; A.jalg = A.kus = 0; const r = juh(), mees = KES[A.kes];
      A.tuju = api.test?.tuju || (r < .58 ? 'saada' : r < .72 ? 'kutse' : r < .86 ? 'soov' : 'ema'); A.soov = SOOV[juh() * SOOV.length | 0];
      const tere = A.q.o ? uus(JALLE) : uus(mees.t); A.q.o++; ytle(A.hy, tere, 2.4);
      const a = A, edasi = () => A === a && a.st == 'lahti' && ytle(a.hy, a.tuju == 'saada' ? uus(MINEMA) : a.tuju == 'kutse' ? uus(KUTSE) : a.tuju == 'soov' ? a.soov[0] : uus(EMA), 3.4); G.hiljem(2.3, edasi);
    }
    const vabandab = () => { const a = A; ytle(P, uus(VABAND)); G.hiljem(1.6, () => { if (A !== a) return; if (api.test?.vab || juh() < .3) { a.tuju = 'kutse'; a.t = 0; ytle(a.hy, uus(VAB_JAH), 3); } else { ytle(a.hy, uus(VAB_EI), 2); G.hiljem(1.4, () => A === a && kinni()); } }); };
    function saimet() { const a = A; a.kus = 1; a.t = 0; ytle(P, 'kas sa Saimet tead', 2); G.hiljem(1.8, () => { if (A !== a) return; ytle(a.hy, juh() < .5 ? 'Saimet?' : 'kes on Saimet', 2); G.hiljem(1.8, () => { if (A !== a) return; ytle(P, 'SA IMED MU MUNNI', 2.4); G.add(30, 'saimetasid võõra ukse peal'); G.hiljem(1.6, () => A === a && kinni(uus(ARA))); }); }); }
    function jalg() { A.jalg = 1; A.t = 0; A.siht = 1; fx('hit'); ytle(A.hy, uus(JALG), 2.6); G.hiljem(1.2, () => ytle(P, uus(JALG_P), 2)); }
    function joo(per, nimi, tekst) { const j = G.varu.jook?.pits?.(per, nimi); if (j) j.then(ok => ok && G.add(25, tekst)); else { G.S.drunk = min(100, (G.S.drunk || 0) + 6); fx('gulp'); G.add(25, tekst); } }
    function astu() { const d = A.d; ytle(A.hy, 'jalanõud võid jalga jätta, põrand on hullem', 2.4); A.st = 'sisse'; A.t = 0; A.tyyp = 'pits'; A.siht = 2; if (d.toas) { const a = A; G.hiljem(.6, () => A === a && peremees()); } else sisene(); }
    function aita() { const s = A.soov; fx('pick'); G.add(20, s[2]); A.tuju = 'kutse'; A.t = 0; ytle(A.hy, uus(KUTSE), 3); }

    // ---- the pushing contest
    let el = null; const hud = t => { if (!t) return void (el && (el.style.display = 'none')); if (!el) { el = document.createElement('div'); el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);font:bold 20px system-ui;color:#fff;background:#000a;padding:6px 14px;border-radius:10px;z-index:4;pointer-events:none;white-space:nowrap'; document.body.appendChild(el); } el.style.display = ''; el.style.top = `calc(env(safe-area-inset-top, 0px) + ${innerHeight > innerWidth ? 252 : 66}px)`; if (el.textContent != t) el.textContent = t; };
    function suru() {
      const a = A, d = a.d, [x, z] = koht(d, .95), f = atan2(d.x - x, d.z - z); a.st = 'voitlus'; a.t = 0; a.v = a.jalg ? .55 : .4; a.siht = .55; a.hoog = 0;
      a.sc = P.sc = { x, y: P.p.y, z, face: f, cam: [f + .75, .22, d.toas ? 2.2 : 3.2], eye: 1.4, out: [P.p.x, P.p.y, P.p.z, f], pose: (m, t) => { G.pose(m, t, 0); const k = a.hoog; m.body.rotation.x = .3 + k * .15; for (const h of [m.armL, m.armR]) { h.rotation.x = -1.45; h.userData.k.rotation.x = -.35 + k * .3; } m.legL.rotation.x = -.45; m.legL.userData.k.rotation.x = .6; m.legR.rotation.x = .3; } };
      a.sobrad = G.crew.filter(g => !g.own && !g.job && !g.st && !g.peidus && g.f === P.f && g.p.distanceTo(P.p) < 10).slice(0, d.toas ? 1 : 2);
      a.sobrad.forEach((g, i) => { const [u, v] = koht(d, 1.55 + i * .4, i ? -.35 : .35); G.go(g, u, v, { by: 'uksed', face: f, pose: (m, t) => { G.pose(m, t, 0); m.body.rotation.x = .25 + a.hoog * .2; for (const h of [m.armL, m.armR]) h.rotation.x = -1.5; } }); });
      ytle(P, uus(['õlg ette, jalad taha', 'kolme peale', 'see on minu uks nüüd', 'ma käisin trennis selle pärast'])); ytle(a.hy, uus(['KUHU SA TRÜGID', 'EI TULE', 'MUL ON KETT EES', 'EMA, TOO SUSS']));
    }
    function surub() { if (A?.st != 'voitlus') return; A.v = min(1, A.v + .085); A.hoog = 1; fx('hit'); if (juh() < .15) ytle(P, uus(['NNNGH', 'veel üks', 'lükka', 'selg ütles ei'])); }
    function voit() {
      const a = A, d = a.d; a.st = 'sisse'; a.t = 0; a.siht = 2.3; a.hoog = 0; hud(''); fx('smash'); G.toast(uus(VOIT), 'huge'); G.add(60, 'murdsid külla'); S().sisse++;
      let k = 0; const kukub = (m) => { G.pose(m, 0, 0); m.body.rotation.x = 1.42 * k; m.body.position.y = .12 * k; for (const h of [m.armL, m.armR]) h.rotation.x = -2.2 * k; };
      a.langeb = dt => k = min(1, k + dt * 2.6); if (a.sc) a.sc.pose = kukub; const l = a.sobrad || []; l.forEach(g => { if (g.job?.by == 'uksed') g.job.pose = kukub; });
      a.tyyp = api.test?.tyyp || (juh() < .45 ? 'suss' : juh() < .55 ? 'ment' : 'pits');
      G.hiljem(1.5, () => { if (A !== a) return; d.toas ? peremees() : sisene(); });
    }
    function kaotus() { const a = A, m = mina(); a.st = 'maas'; a.t = 0; a.siht = 0; hud(''); fx('smash'); fx('ow'); G.toast(uus(KAOTUS), 'bad'); if (a.sc) a.sc.pose = m => { G.pose(m, 0, 0); const k = min(1, a.t * 3); m.body.rotation.x = -1.4 * k; m.body.position.y = .14 * k; }; G.hiljem(1.8, () => A === a && kinni(uus(ARA))); }
    // inside: the house's own floor, its owner behind us
    async function sisene() {
      const a = A, d = a.d; vabasta(a); if (a.g) { a.g.removeFromParent(); maha(a.mees); } A = null; S().sees = { id: d.b.id, tyyp: a.tyyp, kes: a.kes, n: 0 };
      try { await G.sisse(d.b, 0, { uks: d.n }); } catch (e) { G.viga('uksed sisse', e); S().sees = null; }
    }
    function vabaKoht(r) { const f = P.f; for (let i = 0; i < 12; i++) for (const d of [r, r * .7, r * 1.4, .9]) { const a = P.face + i * PI / 6, x = P.p.x + sin(a) * d, z = P.p.z + cos(a) * d; if (!G.hits(x, P.p.y + .2, z, .25, 1.4, f) && Math.abs(G.support(x, z, P.p.y + .4, f) - P.p.y) < .3) return [x, z]; } return [P.p.x, P.p.z]; }
    function looPeremees(x, y, z, kes, tyyp) {
      const per = mees(kes, x, y, z, atan2(P.p.x - x, P.p.z - z)); K = { per, f: P.f, tyyp, t: 0, lyyb: 0, loodud: 1, cd: 1.6, p0: [x, y, z] }; P.f?.inimesed.push(per);
      if (tyyp == 'suss') { const s = new T.Mesh(new T.BoxGeometry(.13, .09, .34), G.mat(0xb03a5a)); s.position.set(0, -.06, .08); per.k.hand?.add(s); ytle(per, uus(SUSS)); }
      else if (tyyp == 'ment') { ytle(per, uus(MENT), 3.4); fx('ring'); S().kaebus = 30; } // indoors they would give up at once: they are there when he comes out
      else { ytle(per, uus(ANNAB), 3); G.hiljem(1.8, () => { if (K?.per === per) joo(per, per.nimi, 'jõid võõra köögis'); }); }
    }
    function peremees() { // a flat door: he comes out onto the stairs
      const a = A, [x, z] = koht(a.d, .5, .2); vabasta(a); const tyyp = a.tyyp; a.st = 'ukselt'; a.t = 0; if (a.mees) a.mees.g.visible = false; looPeremees(x, a.d.y, z, a.kes, tyyp); K.uksest = a;
    }
    function lopetaPeremees() { if (!K) return; const i = K.f?.inimesed.indexOf(K.per); if (i >= 0) K.f.inimesed.splice(i, 1); maha(K.per); K = null; }
    function peremehega(dt, t) {
      const q = K, o = q.per, m = o.k; q.t += dt; if (P.f !== q.f) { lopetaPeremees(); S().sees = null; return; }
      if (G.varu.kaklus?.kaib?.(o)) return; const p = m.g.position, dx = P.p.x - p.x, dz = P.p.z - p.z, d = hyp(dx, dz); let v = 0; m.g.rotation.set(0, atan2(dx, dz), 0);
      if (q.tyyp == 'suss') {
        if (d > 1 && q.lyyb < .1) { v = 2.7; const s = min(d - .9, v * dt), x = p.x + dx / d * s, z = p.z + dz / d * s; if (!G.hits(x, p.y + .2, z, .2, 1.2, q.f)) { p.x = x; p.z = z; const y = G.support(x, z, p.y + .4, q.f); if (Math.abs(y - p.y) < .5) p.y = y; } else v = 0; }
        if (d < 1.25 && (q.cd -= dt) < 0 && !P.sc && !P.drink) { q.cd = 1.7; q.lyyb = .5; fx('slap'); G.puff(V(P.p.x, P.p.y + 1.5, P.p.z), 6, 0xffe27a, { sp: 2, up: 1.5, s: .05, life: .4 }); ytle(P, uus(SUSS_P), 2); q.n = (q.n || 0) + 1; if (q.n % 2) ytle(o, uus(SUSS), 2); }
        if (q.n >= 4 || q.t > 22) { q.tyyp = 'pits'; if (S().sees) S().sees.tyyp = 'pits'; ytle(o, uus(VASIS), 3); G.hiljem(2.2, () => { if (K === q) joo(o, o.nimi, 'leppisite ära'); }); }
      }
      G.pose(m, t, v); if (q.lyyb > 0) { q.lyyb -= dt; m.armR.rotation.x = -2.8 + (.5 - q.lyyb) * 4; } else if (q.tyyp == 'suss') m.armR.rotation.x = -2.4; else if (q.tyyp == 'ment') { m.armR.rotation.x = -.7; m.armR.userData.k.rotation.x = -2; }
      o.p.copy(p); if (q.t > 90) { lopetaPeremees(); S().sees = null; G.toast('ta läks magama, uks jäi lahti'); }
    }

    // ---- every bell at once
    function helista(d) {
      if (kellad) return; const s = S(), q = s.d[d.key + 'k'] ||= { n: 0 }; q.n++; fx('ring'); G.toast('kõik kellad korraga'); P.face = atan2(d.x - P.p.x, d.z - P.p.z);
      const k = kellad = { d, t: 0, p0: [P.p.x, P.p.z] }, o = { p: V(d.x + sin(d.a) * .3, d.y, d.z + cos(d.a) * .3) }, l = q.n > 2 ? [['vest', 'JÄLLE SEE KELLAMEES'], ['pensionar', 'ma valan talle aknast suppi']] : [...KELL].sort(() => juh() - .5).slice(0, 5);
      l.forEach(([, t], i) => G.hiljem(1 + i * 1.3, () => { if (kellad === k) { fx('ring'); ytle(o, t, 1.6); } }));
      G.hiljem(1.6 + l.length * 1.3, () => { if (kellad !== k) return; kellad = null; if (q.n > 2) G.varu.politsei?.helista?.('vargus', 20); else G.add(15, uus(['keegi vajutas ukse lahti, et sa vait jääks', 'terve maja on üleval', 'viis korterit vihkab sind korraga'])); });
    }
    function jooksis(d, punkt) { const s = S(); s.jooks++; G.add(punkt, uus(JOOKS)); const o = { p: V(d.x + sin(d.a) * .4, d.y, d.z + cos(d.a) * .4) }; G.hiljem(.9, () => ytle(o, uus(JOOKS_H), 2.8)); }

    // flat doors of a stairwell already have a button of their own: from now on it knocks for real
    function korterid(f) { for (const q of f.tegud) if (!q.uksed && typeof q.label == 'string' && /^Koputa(, korter \d+| \(\d+\))$/.test(q.label)) { q.uksed = 1; const vana = q.fn, on = q.on; q.on = () => !A && !K && (!on || on()); q.fn = () => { if (G.P.sc) return; if (lugu(P.p.x, P.p.z, f.r.b.id)) return vana(); koputa(lamedaUks(q, f)); }; } }
    api.koputa = () => { const d = lahim(); d && koputa(d); };

    function tick(dt, t) {
      aeg += dt; const s = S(); if (oliKell !== null && G.S.kell < oliKell - 1) { s.paev++; s.d = {}; } oliKell = G.S.kell;
      if (P.f !== oliF) { oliF = P.f; if (A && (A.d.toas || P.f)) kinni(); kellad = null; if (P.f?.r?.b) korterid(P.f); }
      const q = s.sees; if (K) peremehega(dt, t); else if (q && P.f?.r.id == q.id && !G.siire) { const [x, z] = vabaKoht(1.9); looPeremees(x, P.p.y, z, q.kes, q.tyyp); } else if (q && !P.f && !G.siire && S().sees && !A) { if ((q.n += dt) > 8) s.sees = null; }
      if (s.kaebus > 0 && !P.f && !G.siire) { s.kaebus -= dt; if (G.lugu1) s.kaebus = 0; else if (G.varu.politsei?.helista?.('kaklus', 4)) { s.kaebus = 0; const q = G.S.politsei; if (q) q.tase = max(q.tase || 0, .8); } } // (one call alone only sends a car past: forcing a door is worth a chase)
      if (kellad) { kellad.t += dt; if (hyp(P.p.x - kellad.d.x, P.p.z - kellad.d.z) > 7) { jooksis(kellad.d, 40); kellad = null; } }
      if (!A) return; const a = A, d = a.d; a.t += dt;
      if (a.g) { a.nurk += (a.siht - a.nurk) * min(1, dt * 7); a.leht.rotation.y = -a.nurk; if (a.st != 'ukselt') { const m = a.mees.k; G.pose(m, t, 0); if (a.st == 'voitlus') { for (const h of [m.armL, m.armR]) h.rotation.x = -1.4; m.body.rotation.x = .2 + (1 - a.v) * .2; } else { m.armR.rotation.x = a.tuju == 'saada' ? -1.2 - sin(t * 7) * .5 : -.1; m.head.rotation.y = sin(t * 1.7) * .2; } } }
      if ((a.st == 'oota' || a.st == 'haal' || a.st == 'lahti') && hyp(P.p.x - d.x, P.p.z - d.z) > (d.toas ? 3.2 : 6)) { jooksis(d, 20 + min(5, s.jooks) * 10); return kinni(); }
      if (vaikne() && a.st != 'sisse') return kinni();
      if (a.st == 'oota' && a.t > a.kestab) vastab();
      else if (a.st == 'haal' && a.t > 8) { A = null; }
      else if (a.st == 'lahti' && a.t > 15) kinni(uus(ARA));
      else if (a.st == 'voitlus') {
        if (P.sc !== a.sc) return kinni(); a.hoog = max(0, a.hoog - dt * 4); if (a.v >= 1) return voit(); a.v += dt * ((a.sobrad.length) * .035 - .2 - (a.kes == 'vest' ? .05 : 0)); a.siht = .25 + a.v * .9;
        const n = max(0, min(10, Math.round(a.v * 10))); hud('UKS ' + '▮'.repeat(n) + '▯'.repeat(10 - n)); if (a.v <= 0) kaotus();
      }
      else if (a.st == 'sisse') a.langeb?.(dt);
      else if (a.st == 'ukselt' && !K) kinni();
    }

    function opts(o) {
      const lisa = (id, label, fn, sc) => o.push({ ...G.op(id, label, fn), ...(sc ? { sc: 1 } : {}), ...(G.lugu1 ? { taga: 1 } : {}) });
      if (A?.st == 'voitlus') { lisa('uks_suru', 'SURU!', surub, 1); lisa('uks_alla', 'Anna alla', () => { if (A) A.v = 0; }, 1); return; }
      if (P.sc || vaikne()) return;
      const ilma = d => { const push = o.push; o.push = function (...q) { const l = q.filter(x => !(x.id == 'uks' && x.label == d.silt)); return l.length ? Array.prototype.push.apply(this, l) : this.length; }; }; // the core's "Mine sisse" of this door is left out
      if (A) { const d = A.d; if (d.kodu) ilma(d); if (hyp(P.p.x - d.x, P.p.z - d.z) > 2.6) return;
        if (A.st == 'haal') lisa('koputa', 'Koputa uuesti', () => { fx('hit'); A.q.n++; if (juh() < .55 || api.test?.tulem == 'lahti') avaneb(); else { A.t = 0; ytle(A.hy, uus(HAAL2), 3); } });
        if (A.st != 'lahti' || A.t < .6) return;
        for (let i = o.length; i--;) if (o[i].id == 'saimet') o.splice(i, 1); // the door has its own
        if (A.tuju == 'kutse') { lisa('uks_astu', d.toas ? 'Võta pits' : 'Astu sisse', astu); lisa('uks_vaba', 'Vabanda', vabandab); }
        else if (A.tuju == 'soov') { lisa('uks_aita', A.soov[1], aita); lisa('uks_sisse', 'Suru sisse', suru); }
        else { lisa('uks_sisse', 'Suru sisse', suru); if (!A.jalg) lisa('uks_jalg', 'Pane jalg vahele', jalg); else if (!A.kus && G.S.saimet?.n !== undefined && A.h % 2 == 0) lisa('uks_saimet', 'Küsi Saimetit', saimet); else lisa('uks_vaba', 'Vabanda', vabandab); }
        return; }
      const d = lahim(); if (!d || K) return;
      if (d.kodu) { // the core's "Mine sisse" of this door goes, ours come instead
        lisa('uks_salaja', 'Mine salaja', () => { const s = S(), q = s.d[d.key + 's'] ||= { luk: (seeme(d.key) + s.paev) % 10 < 3 }; if (q.luk && !api.test?.lahti) { fx('clank'); return G.toast(uus(['uks on lukus. koputa nagu inimene', 'lukus. keegi õppis eelmisest korrast', 'link käis alla, uks ei käinud']), 'bad'); } G.toast(uus(['uks oli lahti, ära räägi', 'hiilisid sisse nagu kass, raske kass'])); G.sisse(d.b, 0, { uks: d.n }); });
        ilma(d);
      }
      lisa('koputa', 'Koputa', () => koputa(d));
      if (!d.kodu && !kellad) lisa('kellad', 'Lase kõiki kelli', () => helista(d));
    }
    const reset = () => { if (A) kinni(); lopetaPeremees(); kellad = null; oliF = undefined; oliKell = null; hud(''); };
    // a shop behind the door of a block of flats (W.poeks) has its name over every door of it
    const nimed = {}, geo = new T.PlaneGeometry(2.4, .5), sildiMat = nimi => nimed[nimi] ||= W.label(256, 64, g => { g.fillStyle = '#1f6a3a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.fillRect(4, 4, 248, 2); g.fillRect(4, 58, 248, 2); g.font = '34px "Lilita One",sans-serif'; g.textBaseline = 'middle'; g.fillText(nimi.toUpperCase(), 128, 34, 236); });
    const tile = t => { for (const b of t.b || []) { if (W.poeks(b, 0) === b) continue; const m = sildiMat(b.name); for (const d of b.doors) { const o = new T.Mesh(geo, m), x = d.x + sin(d.a) * .14, z = d.z + cos(d.a) * .14; o.position.set(x, W.ground(t.x + x, t.z + z) + 3.55, z); /* above the little roofs over doors */ o.rotation.y = d.a; t.g.add(o); } } };
    return { id: 'uksed', tile, seesKa: 1, fresh: () => ({ d: {}, paev: 0, jooks: 0, sisse: 0 }), start() { reset(); }, cont() { reset(); }, tick, opts, klahv() { } };
  });
}
