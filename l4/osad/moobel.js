{
// Furniture and things can be used. The kit keeps in f.asjad every prop a room placed; here each kind gets what fits it (at most two buttons for the nearest thing in front of him, only if the room itself has nothing there). State is for the visit only, S.moobel keeps a few counters.
const R = s => s.split(' | ');
const L = {
  istu: R('istun korraks, igaveseks | jalad tänavad | siit mind enam ei leia | pehme, liiga pehme, ohtlik | siin on keegi enne mind higistanud | tagumik leidis kodu'),
  pikali: R('viis minutit, ainult viis | lagi keerleb mõnusalt | padjal on kellegi juus | selg ütles aitäh | silmad kinni, raha alles v | madrats mäletab paremaid aegu'),
  ara: R('tere hommikust, pea on ikka kaasas | uni oli lühike ja rumal | suu on nagu kassiliiv | ärkasin, kahjuks | keegi ei helistanud. hea v halb | kell pool üheksa, liiga vara elamiseks'),
  tukk: R('tukkusin, aeg ei liikunud | unes olin kaine, hirmus | silm kinni, teine valvab'),
  omanik: R('KES SA OLED | see on minu voodi, kingad jalas veel | ma kutsun naise, naine on hullem | tõuse üles, ma pesin neid linu aprillis | ära norska, räägi kes sa oled | ma lähen tööle, sina ka, VÄLJA'),
  hyppa: R('voodi karjub | vedrud laulavad | lakke jäi kolm sentimeetrit | ema ei näe, hüppan | maandumine oli ilus, naabrid ei arvanud'),
  laud: R('laual olen ma pikk mees | siit paistab tolm kapi peal | laud kriuksub vene keeles | tantsin, muusikat pole vaja | jalg läks supitaldriku kohalt mööda'),
  pyhi: R('KOLKS. nüüd on puhas | kõik põrandal, koristatud | keegi teine korjab | laud on vaba, tehke ruumi | see oli tähtis paber, oli'),
  keera: R('tool on nüüd loll | neli jalga taeva poole, nagu Alx eile | parandasin ära, valet pidi | kes istub, see kukub | kunst, kakssada eurot'),
  tyhi: R('tühi, nagu mu konto | ainult hais | üks kirjaklamber | siin elas kunagi toit | riidepuu ja lootusetus | koi lendas välja ja vabandas | valgus põleb, muud pole'),
  sokk: R('üks sokk. ainult üks | sokk, veel soe | sokk, mille paarist räägitakse legende'),
  kass: R('KASS. kass ei lahku | kass vaatab mind nagu võlgnikku | kass magab seal, mina ei vaielnud'),
  kilu: R('eelmise aasta kilu, hingab veel | purk on punnis nagu Kerb | kilu vaatas mulle otsa. kõik kilud'),
  jook: R('keegi on peitnud. halvasti | varu, ma nimetan selle omaks | külm ja üksik, nagu vajab'),
  sulge: R('kinni, keegi ei näinud | panin kinni, hais jäi välja | uks läks kinni kolmandal katsel'),
  tv: R('KANAL 1: mees müüb panni. pann ei nõustu | KANAL 2: kalastus, kala ei tulnud saatesse | KANAL 3: riigikogu magab otse-eetris | KANAL 4: ilm. halb. homme ka | KANAL 5: seep, Carlos on kaksikvend iseendale | KANAL 6: hirv teeb ahju, retseptisaade | KANAL 7: kiirlaen, naerata ja kirjuta alla | KANAL 8: ansambel laulab saunast nelikümmend aastat | KANAL 9: lumi, ainult lumi, hea kava'),
  lamp: R('saigi valgemaks, kahjuks | lamp ärkas | nüüd on näha kui must siin on | lüliti töötab, ime | keegi arvab et ma töötan'),
  lamp2: R('pimedus, mu vana sõber | elektriarve tänab | nüüd ei näe keegi mu nägu, kõigil kergem'),
  arvuti: R('parool on parool123. sees | 47 avatud akent, üks karjub | uuendan, 3 tundi, ära puutu | keegi otsib guugelst "kas pohmell tapab" | pasjanss, kaotasin | viimane kiri: "palun ära saada enam"'),
  pesu: R('trummel keerleb, sokk läks teise ilma | pesen ainult taskuid | 90 kraadi, jope on nüüd nukule | masin hüppab minu poole'),
  kohv: R('kohv tilgub nagu aeg | must, kibe, odav, nagu mina | masin röögib, naabrid ärkasid | uba sai otsa, sain sooja vett'),
  pliit: R('põles. mis, ei tea | keetsin vett, vesi kõrbes | nupp 6, maja 7 | praen midagi, mis oli makaron | suits on osa retseptist'),
  tomba: R('tõmbab juukseid | müra katab mõtted, hea | filter on 2009 aastast'),
  print: R('prindib üht lehte: "PALK ON TEGEMISEL" | paber kinni, nagu alati | prindib tagumikku, mina ei istunud'),
  jooks: R('jooksin neli meetrit, rekord | higi on puhas viin | kiirus 3, süda 190 | masin peatas mu haletsusest'),
  masin: R('käib. mida teeb, ei tea | roheline nupp, punane tulemus | masin töötab rohkem kui mina | undab nagu Boge öösel'),
  automaat: R('raha läks, midagi ei tulnud | automaat soovib head päeva, irvitades | nupp "kompvek" andis kviitungi | isekassa: "asetage ese kotti". olen ise ese'),
  vesi: R('loputasin näo, nägu jäi alles | käed puhtad, südametunnistus mitte | külm vesi, soe ei elanud siin | jõin kraanist, nagu kuningas | seep on üks hall kõva asi'),
  vets: R('siin olen ma oma peremees | paber on otsas. muidugi | kaks minutit rahu | prill on külm nagu pank | lugesin šampoonipudelit, huvitav lõpp'),
  tomb: R('KOHIN. hüvasti | vesi läks, mured jäid | poti põhjas midagi vilksatas | toru ohkas sügavalt'),
  dush: R('soe vesi peseb eilse maha | pesin ennast, tundmatu tunne | šampoon oli võõras, lõhnan nüüd võõralt | laulsin, keegi koputas seina | külm vesi, karjusin kaineks'),
  vannv: R('vahtu on kurguni | vesi on hall, ärme uuri | pardike vaatab mind'),
  orel: R('klahvid kleepuvad, lugu ikka ilus | mängisin kirbuvalsi, nutsin ise | üks toru röögib valet nooti, kogu aeg | surmamarss, rõõmsas tempos'),
  noole: R('kolm noolt, üks tabas seina | üks läks aknast välja | kümpa keskele, kogemata | nool jäi lakke, sinna jääb'),
  piljard: R('valge kuul lahkus lauast | löin musta sisse, võitsin vist | kii on kõver, nagu mina'),
  muusika: R('lugu number 7, jälle sama mees | münt sisse, kurbus välja | automaat mängib pulmavalssi, ähvardavalt'),
  mang: R('kolm kirssi, võitsin mitte midagi | veel üks kord, viimane, veel üks | masin vilgutab, raha vaikib'),
  raske: R('tõstsin, midagi naksatas | üks kordus, piisab elu lõpuni | see on raskem kui mu elu | panin kohe tagasi, au sees'),
  kott: R('lõin kotti, kott võitis | see on pank, teine hoop on maksuamet | käsi läks tuimaks, kott irvitab'),
  peegel: R('kes see ilus mees on. a mina | peeglis on keegi väsinum | tegin julge näo, peegel ei uskunud | hambavahes eilne till | silmad nagu kaks viinamarja | naeratasin, see oli viga'),
  pilt: R('keegi sinine mees sinises meres. sügav | vanaema, vaatab pettunult | maal "Kartul", autor ka kartul | laev uppumas, tean tunnet | pilt on kõver, nüüd on teistpidi kõver | kuulus kunst, IKEA'),
  raamat: R('"Kuidas saada rikkaks", lehed lahti lõikamata | telefoniraamat 1998, põnev | kokaraamat, ainult kilud | keegi on joonistanud igale lehele vuntsid | raamatu vahel kümme krooni | "Tõde ja õigus", kumbagi ei leidnud'),
  riiul: R('portselanist koer, silm puudu | karp nööpe, keegi arvas et vajab | tolm, paks nagu vaip | kuld v. ei, küünal | vana Nokia, aku 80%'),
  lill: R('kastsin õllega, lill laulab | lill vajus viltu, rahul | lill sai lonksu, ta on nüüd meie oma | kaktus. sai ka õlut | plastlill, joob ikka'),
  kassa: R('kassa kliniseb, seest tühi | pling. juhataja ei tulnud | löin sisse 0.00, käibemaks ka'),
  tuli: R('helistasin kella, keegi ei tulnud | TILIN | pling, teenindust pole'),
  kyb: R('kaabu peas, olen nüüd direktor | naiste talvemüts, sobib kahtlaselt | proovisin mütsi, keegi naeris | kapuuts, olen ninja | kiiver, ohutus ennekõike peale neljandat'),
  king: R('jalg läks sisse, välja ei taha | võõrad kingad, soojad, imelik | number 38, mul 45, mahtus peaaegu'),
  nukk: R('mannekeen vaatab ära | surusin kätt, käsi tuli kaasa | ta on siin kauem töötanud kui mina'),
  kala: R('koputasin klaasi, kala näitas keskmist uime | kalad vaatavad mind nagu telekat | üks kala ujub selili, puhkab'),
  liiv: R('liivakast, keegi teine on ees | kass, sa oled siin midagi ehitanud'),
  ratas: R('TIRRIN. ratas pole minu | proovisin pedaali, kett kukkus | kummid tühjad, nagu lubadused'),
  redel: R('ronisin kaks pulka, hirm hakkas | redel kõigub, mina ka', 0),
  rehv: R('veeretasin rehvi, rehv läks oma teed | talverehv suvel, nagu mina | patsutasin, rehv on terve'),
  kast: R('kastis on kastid | papp, papp, veel papp | keegi on kirjutanud "ÄRA AVA". avasin. papp | kuulen kastist norsatust'),
  halg: R('tõstsin halu, pinnd sai sõrme | puud on riidas, mina mitte'),
  pood: R('tõstsin ühe asja teisele riiulile, anarhia | parim enne: möödunud reede | pigistasin, pehme, panin tagasi | hinnasilt valetab | sildi taga on teine silt, kallim'),
  kary: R('sõitsin käruga kaks meetrit, ilus | üks ratas tahab koju', 0),
  turva: R('piiksus. ma ei võtnud midagi. veel', 0),
  kustu: R('kuupäev on 2011, tuli oodaku | tõmbasin splinti, panin tagasi, kähku'),
  luu: R('tere, sa oled kõhnaks jäänud | surusin luukere kätt, ta ei lasknud lahti'),
  tahvel: R('joonistasin midagi, õpetaja nutaks | kirjutasin "Kerb on siin olnud" | kriit kriiksus, hambad valutavad', 0),
  kaal: R('kaal ütles "üks korraga" | 82 kilo, millest pool on eilne', 0),
  silm: R('E... F... kas seal on viin v | alumine rida on reklaam'),
  pyha: R('vaikselt. mõtlesin oma võlgadele | põlvitasin, püsti ei saa | küsisin palgatõusu, vastust pole'),
  soe: R('soe toru, panin selja vastu, abielluks | radiaator koliseb morset: MAKSA'),
  kuivab: R('võõrad aluspüksid kuivavad. au sees | pesu on märg nädalast saati'),
  vaip: R('vaiba all on raha. ei, nööp | vaiba all on teine vaip | pühitud siia 2003 aastast'),
  koht: R('postkastis ainult arved ja üks pitsareklaam | võõras kiri, lugesin ikka: igav'),
  prygi: R('prügikastis on pitsakarp, tühi, kontrollisin | kellegi armastuskiri, neljas tükis | lõhn tuli tere ütlema', 0)
};
const INIM = { kylm: R('see on minu külmik | pane uks kinni, raha läheb | seal pole sinu jaoks midagi | mu jogurt, ära julge'), voodi: R('jalad voodist maha | see on mu padi, sa lekid | mine oma koju magama'), laud: R('TULE LAUALT ALLA | kas sul kodus ka nii käib | see laud oli vanaisa oma'), tv: R('jäta see kanal | mitte nii kõvasti | ma vaatasin seda | pult on minu'), vets: R('uks lukku, inimene | ära kogu paberit kasuta | ma kuulen kõike'), muu: R('mida sa näpid | pane tagasi | ära lõhu, võlgu ei anna | kas sa otsid midagi v | küsida ei oska v | tal on jälle käed tööhoos') };

// what kind does what
const K = {};
const anna = (names, ...acts) => { for (const n of names.split(' ')) K[n] = acts; };
const iste = { t: 'iste' }, pik = { t: 'pikali' }, hop = { t: 'hyppa', l: 'Hüppa voodil', r: 'voodi' }, laual = { t: 'hyppa', l: 'Roni lauale', s: 'laud', r: 'laud' };
const ava = (l, o = {}) => ({ t: 'ava', l, r: 'kylm', ...o }), lyl = (l, s, o = {}) => ({ t: 'lyl', l, s, ...o }), tee = (l, s, o = {}) => ({ t: 'tee', l, s, ...o }), keera = tee('Keera tool ümber', 'keera', { fx: 'hit', tolm: 1 }), pyhi = tee('Pühi laud puhtaks', 'pyhi', { fx: 'smash', tolm: 1, r: 'laud' });
anna('tool', keera); anna('taburet kontoritool baaripukk', iste, keera); anna('pink ootetoolid kirikupink koolipink pink_joud kohtupink rongipink', iste);
anna('diivan sektsioon', pik, iste); anna('tugitool', iste, tee('Otsi patjade vahelt', 'sokk', { fx: 'pick', munt: 1 })); anna('voodi', pik, hop); anna('nari haiglavoodi', pik);
anna('laud laud_ymar kirjutuslaud koosolekulaud diivanilaud arstilaud oppetoolid laud_baar suitsulaud', laual, pyhi);
anna('kapp kummut ookapp arhiivikapp tooriistakapp elektrikapp', ava('Tee kapp lahti')); anna('kylmik kylmkapp suurkylmik sygavkylmik', ava('Tee külmik lahti', { jook: 1 })); anna('ahi kamin', ava('Tee ahjuuks lahti', { fire: 1 })); anna('seif kapid', ava('Tee uks lahti')); anna('kohver kast', ava('Vaata sisse', { uks: 0 }));
anna('telekas', { t: 'tv', r: 'tv' }); anna('lamp laelamp kroonlyhter', { t: 'lamp' }); anna('arvuti arvutilaud', lyl('Näpi arvutit', 'arvuti', { fx: 'pick' })); anna('pesumasin noudepesu', lyl('Pane masin käima', 'pesu', { fx: 'crank', kest: 1 })); anna('kohvimasin', lyl('Tee kohvi', 'kohv', { fx: 'pour', aur: 1 })); anna('pliit koogipliit pitsaahi frituur grill grillstend', lyl('Pane pliit põlema', 'pliit', { fx: 'sizzle', aur: 1 })); anna('kook', lyl('Tee süüa', 'pliit', { fx: 'sizzle', aur: 1 }), ava('Tee köögikapp lahti')); anna('printer', lyl('Prindi midagi', 'print', { fx: 'crank' })); anna('jooksulint velotrenazoor soudeergo trenazoor', lyl('Tee trenni', 'jooks', { fx: 'crank', poos: 'hyppa' })); anna('masin generaator kompressor muruniiduk tostuk kasitostuk auto_tostuk betoonisegaja keevitus katel tookoda_pink toopind kaablirull', lyl('Vajuta nuppu', 'masin', { fx: 'crank', kest: 1 })); anna('automaat piletimasin isekassa kassalint veeautomaat', lyl('Vajuta nuppu', 'automaat', { fx: 'clank' }));
anna('kraanikauss', tee('Pese käsi', 'vesi', { fx: 'splash', vesi: 1 }), tee('Loputa nägu', 'vesi', { fx: 'splash', vesi: 1, kaine: 4 })); anna('pott', { t: 'vets', r: 'vets' }, tee('Tõmba vett', 'tomb', { fx: 'splash', vesi: 1, loe: 'vett' })); anna('dussikabiin', { t: 'dush', s: 'dush' }); anna('vann', { t: 'dush', s: 'vannv', l: 'Lase vann täis' });
anna('orel', tee('Mängi orelit', 'orel', { fx: 'accordion', loe: 'mang' })); anna('noolelaud', tee('Viska nooli', 'noole', { fx: 'throw' })); anna('piljard', tee('Löö kuuli', 'piljard', { fx: 'click' })); anna('jukebox', tee('Pane lugu', 'muusika', { fx: 'accordion' })); anna('mangumasin flipper', tee('Mängi', 'mang', { fx: 'ring' })); anna('hantliriiul hantel kang trapkang puur kettariiul ketas loutsk roobas matt kast_hype', tee('Tõsta midagi', 'raske', { fx: 'clank', tolm: 1 })); anna('kott', tee('Löö kotti', 'kott', { fx: 'slap', tolm: 1 }));
anna('peegel peeglisein', tee('Vaata peeglisse', 'peegel', { pea: 1 }), tee('Tee nägusid', 'peegel', { fx: 'boing', pea: 2 })); anna('pilt', tee('Vaata pilti', 'pilt')); anna('raamaturiiul ajalehed', tee('Sirvi raamatut', 'raamat', { fx: 'pick' })); anna('riiul aliriiul valgupurgid', tee('Uuri riiulit', 'riiul', { fx: 'pick' })); anna('lill kasvukast lilleamber kuusk', tee('Kasta õllega', 'lill', { fx: 'pour', vesi: 1, loe: 'lilli' }));
anna('kassa letid vastuvott baarilett', tee('Helista kella', 'tuli', { fx: 'ring' })); anna('pudeliriiul klaasid olletapp olualus taara taldrik', tee('Kolista klaase', 'riiul', { fx: 'clank' })); anna('riidestange nagi', tee('Proovi mütsi', 'kyb', { fx: 'pick', pea: 1 })); anna('jalanoud jalatsiriiul', tee('Proovi kingi', 'king', { fx: 'pick' })); anna('mannekeen', tee('Ütle mannekeenile tere', 'nukk')); anna('akvaarium', tee('Koputa klaasi', 'kala', { fx: 'click' })); anna('kassiliiv', tee('Vaata liivakasti', 'liiv')); anna('jalgratas kelk ratastool', tee('Helista kella', 'ratas', { fx: 'ring' })); anna('redel trepp_metall', tee('Roni redelile', 'redel', { fx: 'clank' })); anna('rehvid', tee('Veereta rehvi', 'rehv', { fx: 'hit', tolm: 1 }));
anna('kastivirn kaubaalus riiul_ladu tynn tynnid tsement lapid', tee('Uuri kaste', 'kast', { fx: 'hit', tolm: 1 })); anna('puuriit saekaater aiatooriistad tooriist', tee('Näpi', 'halg', { fx: 'hit' })); anna('riiul_pood leivariiul lihalett puuviljalett kylmlett vitriin karyrida', tee('Näpi kaupa', 'pood', { fx: 'pick' })); anna('kary korv', tee('Sõida käruga', 'kary', { fx: 'clank' })); anna('turvavarav', tee('Astu väravast', 'turva', { fx: 'siren' })); anna('tulekustuti', tee('Näpi kustutit', 'kustu', { fx: 'click' })); anna('skelett', tee('Suru kätt', 'luu', { fx: 'clank' })); anna('tahvel menyytahvel valgustahvel stend', tee('Kritselda', 'tahvel', { fx: 'click' })); anna('kaal', tee('Astu kaalule', 'kaal', { fx: 'clank' })); anna('silmatabel tilgajalg gloobus', tee('Uuri', 'silm')); anna('altar kantsel sammas', tee('Palveta', 'pyha')); anna('radiaator', tee('Soojenda selga', 'soe')); anna('pesurest', tee('Katsu pesu', 'kuivab')); anna('vaip', tee('Vaata vaiba alla', 'vaip', { fx: 'pick', tolm: 1 })); anna('postkastid', tee('Sobra postkastis', 'koht', { fx: 'clank' })); anna('prygikast prygikonteiner suitsunurk keris', tee('Vaata sisse', 'prygi', { fx: 'hit' }));
L.sokk2 = R('patjade vahel münt, rikas | pult. vale teleka oma | krõps aastast teadmata | kamm, hambad puudu');
const LAMED = { voodi: [.55, 0], nari: [.47, 0], haiglavoodi: [.66, 0], diivan: [.47, Math.PI / 2], sektsioon: [.47, Math.PI / 2] };
const KODU = /^(kakikodu|bogekodu|alxkodu|torjakodu)$/, ELU = /^(korter|eramu|ridaelamu|hotell)$/;

if (typeof module != 'undefined') module.exports = { K };
else Osa(G => {
  const T = G.T, P = G.P, W = G.W, st = new WeakMap(), viimati = {}, viim = new WeakMap(); let siht = null, t = 0, oma = null, rT = 0, jarg = 0, dott = null, sober = [];
  const S = () => G.S.moobel, vali = k => { const l = L[k]; let i; do i = Math.floor(Math.random() * l.length); while (l.length > 1 && i == viimati[k]); viimati[k] = i; return l[i]; };
  const utle = k => G.say(P, vali(k), 2.6), olek = q => st.get(q) || st.set(q, {}).get(q), raamid = () => G.tuba ? [G.tuba] : W.ilm ? [W.ilm.f] : [...W.lahedal].filter(f => Math.hypot(P.p.x - f.x, P.p.z - f.z) < f.rad + 2);
  const linn = (f, x, z) => W.linna(f, x, z), elus = f => f.inimesed.filter(i => i.pose != 'magab' && i.g.visible);
  // somebody in the room minds
  const nurin = (f, k = 'muu') => { if (G.t < rT) return; const i = elus(f).filter(i => i.p.distanceTo(P.p) < 9).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0]; if (!i || Math.random() > .75) return; rT = G.t + 6; G.hiljem(.9, () => { const l = INIM[k] || INIM.muu; G.say(i, l[jarg++ % l.length], 2.8); }); };
  // has the room something of its own right here
  const hoivatud = (f, q) => { const c = Math.cos(q.a), s = Math.sin(q.a); return f.tegud.some(u => { if (/:jutt/.test(u.id) || u.sc || Math.abs((u.y || 0) - q.y) > 1.6) return false; const dx = u.x - q.x, dz = u.z - q.z; return Math.abs(dx * c - dz * s) < q.w / 2 + .7 && Math.abs(dx * s + dz * c) < q.d / 2 + .7; }); };
  const keegi = (f, q, r = .2) => f.inimesed.some(i => Math.hypot(i.x - q.x, i.z - q.z) < Math.max(q.w, q.d) / 2 + r && Math.abs((i.y || 0) - q.y) < 1);
  // the nearest thing in front of him
  function leia() {
    let best = null, bd = 1;
    for (const f of raamid()) {
      const [px, pz] = W.kohalik(f, P.p.x, P.p.z), py = P.p.y - f.y, fa = P.face - f.a, sx = Math.sin(fa), sz = Math.cos(fa);
      for (const q of f.asjad || []) {
        if (!K[q.n]) continue; const korge = q.n == 'laelamp' || q.n == 'kroonlyhter'; if (korge ? q.y - py > 4 || q.y < py : Math.abs(py - q.y) > 1.7 && !(q.y - py > 0 && q.y - py < 2.3)) continue;
        const c = Math.cos(q.a), s = Math.sin(q.a), dx = px - q.x, dz = pz - q.z, u = dx * c - dz * s, v = dx * s + dz * c, cu = G.clamp(u, -q.w / 2, q.w / 2), cv = G.clamp(v, -q.d / 2, q.d / 2), d = Math.hypot(u - cu, v - cv); if (d >= bd) continue;
        const nx = q.x + cu * c + cv * s, nz = q.z - cu * s + cv * c; if (d > .15 && ((nx - px) * sx + (nz - pz) * sz) / d < .25) continue;
        const [X, Z] = linn(f, px + (nx - px) * .5, pz + (nz - pz) * .5); if (d > .4 && W.hits(X, P.p.y + 1.5, Z, .02, .1, f)) continue; // a wall between
        if (hoivatud(f, q)) continue; best = { f, q }; bd = d;
      }
    }
    return best;
  }
  // ---------- poses
  const asend = (m, t) => { if (oma?.k == 'pikali') { m.body.rotation.x = -Math.PI / 2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.3, 0, 1.2); m.armR.rotation.set(-2.6, 0, -.4); m.legL.rotation.z = .3; return; } G.pose(m, t, 0); if (oma?.k == 'hyppa') { m.body.position.y += Math.abs(Math.sin(t * 7)) * .4; for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-2.6, 0, s * (.4 + Math.sin(t * 7) * .3)); } } else if (oma?.k == 'dush') { for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-2.4 + Math.sin(t * 6 + s) * .4, 0, s * .5); a.userData.k.rotation.x = -1.6; } } };
  const paiguta = (f, x, y, z, a, k, o = {}) => { const h = G.koht(f, x, z, a); oma = { k, t: G.t, ...o }; P.sc = { x: h.x, y: f.y + y, z: h.z, face: h.face, pose: asend, eye: 1, iste: 1, moobel: 1, out: [P.p.x, P.p.y, P.p.z, P.face] }; };
  const pysti = () => { if (P.sc?.moobel) G.pysti(); oma = null; };
  const istuK = (f, q) => { const e = .02; return [q.x + Math.sin(q.a) * e, q.y + (q.o?.h && q.n == 'baaripukk' ? q.h : q.n == 'baaripukk' ? .75 : q.n == 'pink' ? .46 : .45), q.z + Math.cos(q.a) * e, q.a]; };
  // ---------- what the buttons do
  const uks = (f, q, a) => { const o = olek(q), g = new T.Group(); if (a.uks === 0) return g; const w = Math.min(q.w / (q.w > .8 ? 2 : 1), .7), h = q.n == 'ahi' || q.n == 'kamin' ? .4 : Math.max(.25, Math.min(q.h - .1, 1.7)), y = q.n == 'ahi' || q.n == 'kamin' ? q.h * .35 : q.n == 'kook' ? .12 : Math.max(.06, q.h - h - .05), c = Math.cos(q.a), s = Math.sin(q.a), at = (u, v) => [q.x + u * c + v * s, q.z - u * s + v * c];
    const must = new T.Mesh(new T.PlaneGeometry(w - .04, h - .04), G.mat(a.fire ? 0x6a2a10 : 0x141210)), [mx, mz] = at(0, q.d / 2 + .012); must.position.set(mx, q.y + y + h / 2, mz); must.rotation.y = q.a; const uk = new T.Mesh(new T.BoxGeometry(w, h, .03), G.mat(q.n.includes('kylm') ? 0xdfe3e4 : q.n == 'ahi' || q.n == 'kamin' ? 0x2b2a2e : 0x8a6a48)), [ux, uz] = at(-w / 2 - w / 2 * Math.cos(1.9), q.d / 2 + w / 2 * Math.sin(1.9)); uk.position.set(ux, q.y + y + h / 2, uz); uk.rotation.y = q.a - 1.9; g.add(must, uk); f.K.g.add(g); return g; };
  const kadu = g => { g.traverse(c => c.geometry?.dispose()); g.removeFromParent(); };
  function sees(f, q, a) { // something small inside
    const o = olek(q); if (o.sees !== undefined) return o.sees; const r = Math.random(); o.sees = a.jook && r < .28 ? 'jook' : a.jook && r < .42 ? 'kilu' : !a.fire && r < .58 ? 'sokk' : !a.fire && r < .66 ? 'kass' : ''; return o.sees;
  }
  function voetav(o) { const k = o.sees; return k == 'jook' ? (G.who == 'habe' || o.i % 2 ? 'laua' : 'beer') : null; }
  function teeAva(f, q, a) {
    const o = olek(q); o.lahti = 1; o.g = uks(f, q, a); o.i ??= Math.floor(Math.random() * 4); G.fx('open'); const k = sees(f, q, a); G.hiljem(.15, () => utle(k || 'tyhi')); S().kapid++; if (k == 'kass') { G.fx('boing'); puhu(f, q, q.h * .6, 0x8a7a66, 12); o.sees = ''; } nurin(f, a.r);
  }
  const puhu = (f, q, h, c, n = 8, o) => { const [X, Z] = linn(f, q.x + Math.sin(q.a) * q.d * .3, q.z + Math.cos(q.a) * q.d * .3); G.puff(new T.Vector3(X, f.y + q.y + h, Z), n, c, o || { sp: .6, up: .8, g: .6, s: .07, life: 1.1, grow: 1.5 }); };
  const aur = (f, q, h) => puhu(f, q, h, 0xeeeeee, 14, { sp: .2, up: .7, g: -.4, s: .08, life: 1.6, grow: 2.5 });
  const teleri = (f, q) => { const o = olek(q), v = q.o?.vana, s = q.o?.sein, m = new T.Mesh(new T.PlaneGeometry(v ? .5 : 1.2, v ? .41 : .68), new T.MeshBasicMaterial()), x = v ? -.06 : 0, z = v ? .216 : .031, c = Math.cos(q.a), n = Math.sin(q.a); m.position.set(q.x + x * c + z * n, q.y + (v ? .775 : s ? .36 : .83), q.z - x * n + z * c); m.rotation.y = q.a; f.K.g.add(m); return o.ekr = m; };
  const VARV = [0x3a6ea8, 0x4a8a5a, 0x8a4a4a, 0x7a8aa0, 0xa8608a, 0x8a6a3a, 0x3aa0a0, 0x6a4a9a, 0xc8d0d4];
  function tegu(f, q, a) {
    const o = olek(q), h = Math.min(q.h, 1.8);
    if (a.t == 'iste') return !keegi(f, q) && !P.sc && { l: 'Istu maha', fn: () => { const [x, y, z, r] = istuK(f, q); paiguta(f, x, y, z, r, 'istu'); P.sc.pose = G.sit; utle('istu'); } };
    if (a.t == 'pikali') return !keegi(f, q) && { l: 'Viska pikali', fn: () => { const [H, pea] = LAMED[q.n]; paiguta(f, q.x, q.y + H, q.z, q.a + pea, 'pikali', { f, q }); utle('pikali'); if (ELU.test(f.r?.b?.k) || elus(f).length) nurin(f, 'voodi'); } };
    if (a.t == 'hyppa') return !keegi(f, q) && { l: a.l, fn: () => { paiguta(f, q.x, q.y + (a.s ? q.h : LAMED.voodi[0]), q.z, P.face - f.a, 'hyppa', { kest: 2.6 }); G.fx('boing'); utle(a.s || 'hyppa'); nurin(f, a.r); } };
    if (a.t == 'ava') return o.lahti ? o.sees == 'jook' ? { l: voetav(o) == 'beer' ? 'Võta õlu' : 'Võta viin', fn: () => { if (G.item[G.S.hand]?.jaab) return G.toast('käed on täis', 'bad'); G.take(voetav(o)); o.sees = ''; nurin(f, 'kylm'); } } : o.sees == 'kilu' ? { l: 'Võta kilu', fn: () => { if (!G.varu.kaubad?.anna?.('kilukarp')) return G.toast('käed ja kott on täis', 'bad'); o.sees = ''; nurin(f, 'kylm'); } } : { l: a.uks === 0 ? 'Pane kaas peale' : 'Pane uks kinni', fn: () => { o.lahti = 0; kadu(o.g); G.fx('clank'); utle('sulge'); } } : { l: a.l, fn: () => teeAva(f, q, a) };
    if (a.t == 'tv') return { l: o.kanal === undefined ? 'Pane telekas käima' : 'Vaheta kanalit', fn: () => { o.kanal = o.kanal === undefined ? Math.floor(Math.random() * L.tv.length) : (o.kanal + 1) % L.tv.length; const m = o.ekr || teleri(f, q); m.material.color.setHex(VARV[o.kanal % VARV.length]); m.visible = true; G.fx('click'); G.toast(L.tv[o.kanal]); nurin(f, 'tv'); } };
    if (a.t == 'lamp') return { l: o.on ? 'Kustuta tuli' : 'Pane tuli põlema', fn: () => { o.on = !o.on; o.v ||= (() => { const v = f.K.valgus(q.x, q.y + (q.n == 'lamp' ? 1.3 : -.1), q.z, 0xffd9a0, 0, 6); return v; })(); o.v.p = o.on ? 7 : 0; G.fx('click'); utle(o.on ? 'lamp' : 'lamp2'); nurin(f); } };
    if (a.t == 'lyl') return { l: a.l, fn: () => { G.fx(a.fx); utle(a.s); puhu(f, q, h, 0x9aa0a4, 5); if (a.aur) { aur(f, q, Math.min(q.h, .95)); G.hiljem(.8, () => aur(f, q, Math.min(q.h, .95))); } if (a.kest) for (let i = 1; i < 4; i++) G.hiljem(i * .7, () => { G.fx(a.fx); puhu(f, q, h, 0xb4b4b8, 4); }); if (a.poos) paiguta(f, q.x, q.y + .2, q.z, q.a + Math.PI, 'hyppa', { kest: 2.6 }); nurin(f); } };
    if (a.t == 'vets') return !keegi(f, q) && { l: 'Kasuta potti', fn: () => { const [x, y, z, r] = [q.x + Math.sin(q.a) * .06, q.y + .42, q.z + Math.cos(q.a) * .06, q.a]; paiguta(f, x, y, z, r, 'istu', { vets: 1, kest: 4 }); P.sc.pose = G.sit; utle('vets'); nurin(f, 'vets'); S().vets++; G.hiljem(4, () => { G.fx('splash'); }); } };
    if (a.t == 'dush') return { l: a.l || 'Käi duši all', fn: () => { paiguta(f, q.x, q.y + (q.n == 'vann' ? .15 : .1), q.z, q.a, 'dush', { f, q, kest: 4.5, s: a.s }); if (q.n == 'vann') P.sc.pose = G.sit; G.fx('splash'); S().dush++; nurin(f, 'vets'); } };
    if (a.t == 'tee') return { l: a.l, fn: () => { if (a.fx) G.fx(a.fx); utle(a.munt && Math.random() < .5 ? 'sokk2' : a.s); if (a.tolm) puhu(f, q, h * .8, 0xc8bca8, 9); if (a.vesi) puhu(f, q, Math.min(h, 1), 0x8ac4e8, 10, { sp: .5, up: 1, g: 7, s: .03, life: .5 }); if (a.kaine) G.S.drunk = Math.max(0, G.S.drunk - a.kaine); if (a.loe) S()[a.loe]++; if (a.pea) { P.hea = null; G.fx(a.pea == 2 ? 'boing' : 'pick'); } nurin(f, a.r); } };
  }
  // ---------- sleeping
  function maga() {
    const f = oma.f, q = oma.q, kodu = KODU.test(f.koht), b = f.r?.b, inim = elus(f);
    if (!kodu && (inim.length || !b || !ELU.test(b.k))) { // somebody else's bed: the owner comes
      let i = inim[0]; if (!i) { const u = f.uksed[0], x = u ? u.x + Math.sin(u.a) * 1.1 : .5, z = u ? u.z + Math.cos(u.a) * 1.1 : 1.1; try { i = f.K.inimene({ x, z, y: 60, a: Math.atan2(q.x - x, q.z - z), look: { top: 0x5a6a7a } }); i.y = q.y; i.p.y = f.y + q.y; } catch (e) { G.viga('moobel', e); } }
      G.fx('karje'); if (i) G.say(i, vali('omanik'), 3.4); else G.toast(vali('omanik')); G.hiljem(1.2, () => { pysti(); G.say(P, pick(['ma juba lähen', 'vale uks, vale voodi', 'ma olen nägemus, maga edasi']), 2.4); }); return;
    }
    if (G.lugu1 || G.varu.kellSeis) { utle('tukk'); return; }
    const uni = document.getElementById('uni'); uni.textContent = 'zzz...'; uni.style.transition = 'opacity .8s'; uni.style.background = '#05060a'; uni.style.opacity = 1; oma.magab = 1; S().und++;
    G.hiljem(1.6, () => { G.kell = 8.5; G.S.drunk = 0; uni.textContent = 'hommik'; }); G.hiljem(3, () => { uni.style.opacity = 0; uni.style.background = ''; pysti(); G.say(P, vali('ara'), 3); G.save(); });
  }
  const pick = l => l[Math.floor(Math.random() * l.length)];
  // ---------- friends sit and lie down too
  function sobrad() {
    const f = G.tuba, sc = P.sc, puhkab = sc && sc.iste && oma?.k != 'dush' && !oma?.vets && oma?.k != 'hyppa';
    if (!puhkab) { for (const g of sober) G.vaba(g, 'moobel'); sober = []; return; } if (sober.length || !f) return;
    const [px, pz] = W.kohalik(f, sc.x, sc.z), y = sc.y - f.y, kohad = f.istmed.filter(s => Math.abs(s.h - y) < .7).map(s => ({ x: s.x, z: s.z, h: s.h, a: s.a }));
    for (const q of f.asjad || []) if (LAMED[q.n]) kohad.push({ x: q.x + Math.cos(q.a) * (q.w > 1.2 ? q.w * .3 : 0), z: q.z - Math.sin(q.a) * (q.w > 1.2 ? q.w * .3 : 0), h: q.y + LAMED[q.n][0], a: q.a + LAMED[q.n][1], lamab: 1 });
    const vabad = G.vabad().filter(g => Math.hypot(g.p.x - P.p.x, g.p.z - P.p.z) < 9), l = kohad.map(s => ({ ...s, d: Math.hypot(s.x - px, s.z - pz) })).filter(s => s.d > .45 && s.d < 4 && !keegi(f, { x: s.x, z: s.z, y: 0, w: .3, d: .3 }, 0)).sort((a, b) => a.d - b.d);
    for (const s of l) { if (sober.length >= Math.min(3, vabad.length)) break; if (l.slice(0, l.indexOf(s)).some(o => o.v && Math.hypot(o.x - s.x, o.z - s.z) < .5)) continue; const g = vabad[sober.length], h = G.koht(f, s.x, s.z, s.a), ees = [[0, .55], [.9, 0], [-.9, 0], [0, 1.2], [1.3, 0], [-1.3, 0]].map(([u, v]) => G.koht(f, s.x + u * Math.cos(s.a) + v * Math.sin(s.a), s.z - u * Math.sin(s.a) + v * Math.cos(s.a))).find(q => !W.hits(q.x, f.y + .15, q.z, .25, 1.2, f)); if (!ees) continue; s.v = 1; G.go(g, ees.x, ees.z, { by: 'moobel', face: h.face, pose: s.lamab && oma?.k == 'pikali' ? lamab : G.sit, seat: [h.x, f.y + s.h, h.z], tt: 3.5, sp: 2.4 }); sober.push(g); }
  }
  const lamab = m => { m.body.rotation.x = -Math.PI / 2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.3, 0, .6); m.armR.rotation.set(-.3, 0, -.6); };
  // ---------- the dot above the thing that can be used
  const mark = s => { if (!s) { if (dott) dott.visible = false; return; } if (!dott) { dott = new T.Mesh(new T.SphereGeometry(.035, 8, 6), new T.MeshBasicMaterial({ color: 0xfff3a0, fog: false })); G.scene.add(dott); } const { f, q } = s, [X, Z] = linn(f, q.x, q.z), korge = q.n == 'laelamp' || q.n == 'kroonlyhter'; dott.position.set(X, f.y + (korge ? q.y - .1 : Math.min(q.y + q.h + .16, Math.max(q.y, 0) + 2)), Z); dott.visible = true; };
  const vaikne = () => G.S.mode != 'play' || P.car || P.drink || P.lend || G.cine || G.siire || G.varu.vaikus || G.varu.seltskond?.vaikne;
  return {
    id: 'moobel', seesKa: 1, fresh: () => ({ vets: 0, dush: 0, und: 0, kapid: 0, vett: 0, lilli: 0, mang: 0 }), start() { oma = null; sober = []; mark(); }, cont() { oma = null; sober = []; },
    tick(dt) {
      if (oma && !P.sc?.moobel) oma = null; // got up by the button of the core
      if (oma) { const age = G.t - oma.t; if (oma.k == 'dush') { const { f, q } = oma; if (Math.random() < dt * 9) { aur(f, q, 1.3); puhu(f, q, 1.9, 0x8ac4e8, 4, { sp: .25, up: .1, g: 8, s: .025, life: .6 }); } if (age > oma.kest) { const s = oma.s; pysti(); G.S.drunk = Math.max(0, G.S.drunk - 12); utle(s); } } else if (oma.kest && age > oma.kest) pysti(); }
      if ((t -= dt) > 0) return; t = .2; sobrad(); siht = !vaikne() && !P.sc ? leia() : null; mark(siht);
    },
    opts(o) {
      if (vaikne()) return;
      if (P.sc) { if (!P.sc.moobel || !oma) return; if (oma.k == 'pikali' && !oma.magab) o.push({ ...G.opS('moob_maga', 'Jää magama', maga) }); return; }
      const s = leia(); if (!s) return; let n = 0;
      for (const a of K[s.q.n]) { if (a.t == 'iste' && s.f.istmed.some(i => Math.hypot(i.x - s.q.x, i.z - s.q.z) < Math.max(s.q.w, s.q.d) / 2 + .15)) continue; const b = tegu(s.f, s.q, a); if (b) { o.push({ ...G.op('moob' + n, b.l, b.fn), taga: 1 }); if (++n == 2) break; } }
    }
  };
});
}
