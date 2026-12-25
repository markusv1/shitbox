{
// Furniture and things can be used. The kit keeps in f.asjad every prop a room placed; here each kind gets what fits it (at most two buttons for the nearest thing in front of him, only if the room itself has nothing there). State is for the visit only, S.moobel keeps a few counters.
const R = s => s.split(' | ');
// which words of a room's own button mean which opening
const SONA = { kylm: /külmik|külmkap/i, kapp: /kapp|kappi/i, sahtel: /sahtl/i, ahi: /ahju/i, pesu: /pesumasin|luuk/i, kast: /kohvr|karpi|kasti|prügi/i, noud: /nõudepes/i };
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
Object.assign(L, {
  sokk2: R('patjade vahel münt, rikas | pult. vale teleka oma | krõps aastast teadmata | kamm, hambad puudu'), munt: R('raha. kellegi oma, nüüd minu | münt, kleepuv, aga kehtib'), pult: R('pult ilma patareideta, nagu mina | pult, vajutasin, midagi ei juhtunud'), kamm: R('kammis on kellegi juuksed. mitte minu', 0), muts: R('müts, mõõt on vale, pea ka', 0), pirukas: R('ahjus oli pirukas. oli | pirukas aastast eile, sõin seistes'), pann: R('küpsetusplaat, rasv on ajalooline', 0), pyksid: R('märjad püksid, mitte minu, loodetavasti', 0),
  potti: R('märki, kohe sisse | kohin nagu Jägala juga | prill jäi terveks, peaaegu | seisan sirgelt, sihin viltu | aaaah, see oli kolm õlut'), kuiv: R('midagi ei tule, joo enne | kuiv nagu palgapäeva eelne õhtu'), punn: R('NNNGH | tule välja, ma tean et sa oled seal | silmad lähevad punni | see on kivi | mõtlen maksudele, aitab | veel natuke, vanaisa nimel', 0), sitt: R('PLÄRTS. kergendus | kolm kilo kergem, hing laulab | see oli suurem kui mu palk | sündis. kaalu ei võta'), paber: R('paberit ei ole. muidugi | rull on tühi, ainult papp vahib vastu | paber on teisel pool maailma'), papp: R('kasutasin papprulli, ära küsi | sokk ohverdas ennast | pühkisin arvega, vähemalt on kasu'), jarjek: R('KAUA SA SEAL OLED | ma ei jõua, ma lasen kraanikaussi | kas sa sünnitad seal v | ava aken kui lahkud | ma kuulsin kõike'), kate: R('käed pesemata. keegi nägi | pese käed, loom | kraan on seal, silmad peas')
});
const INIM = { kylm: R('see on minu külmik | pane uks kinni, raha läheb | seal pole sinu jaoks midagi | mu jogurt, ära julge'), voodi: R('jalad voodist maha | see on mu padi, sa lekid | mine oma koju magama'), laud: R('TULE LAUALT ALLA | kas sul kodus ka nii käib | see laud oli vanaisa oma'), tv: R('jäta see kanal | mitte nii kõvasti | ma vaatasin seda | pult on minu'), vets: R('uks lukku, inimene | ära kogu paberit kasuta | ma kuulen kõike'), muu: R('mida sa näpid | pane tagasi | ära lõhu, võlgu ei anna | kas sa otsid midagi v | küsida ei oska v | tal on jälle käed tööhoos') };

// what kind does what
const K = {};
const anna = (names, ...acts) => { for (const n of names.split(' ')) K[n] = acts; };
const iste = { t: 'iste' }, pik = { t: 'pikali' }, hop = { t: 'hyppa', l: 'Hüppa voodil', r: 'voodi' }, laual = { t: 'hyppa', l: 'Roni lauale', s: 'laud', r: 'laud' };
const ava = (l, o = {}) => ({ t: 'ava', l, r: 'kylm', ...o }), lyl = (l, s, o = {}) => ({ t: 'lyl', l, s, ...o }), tee = (l, s, o = {}) => ({ t: 'tee', l, s, ...o }), keera = tee('Keera tool ümber', 'keera', { fx: 'hit', tolm: 1 }), pyhi = tee('Pühi laud puhtaks', 'pyhi', { fx: 'smash', tolm: 1, r: 'laud' });
anna('tool', keera); anna('taburet kontoritool baaripukk', iste, keera); anna('pink ootetoolid kirikupink koolipink pink_joud kohtupink rongipink', iste);
anna('diivan sektsioon', pik, iste); anna('tugitool', iste, tee('Otsi patjade vahelt', 'sokk', { fx: 'pick', munt: 1 })); anna('voodi', pik, hop); anna('nari haiglavoodi', pik);
anna('laud laud_ymar kirjutuslaud koosolekulaud diivanilaud arstilaud oppetoolid laud_baar suitsulaud', laual, pyhi);
anna('kapp arhiivikapp tooriistakapp elektrikapp', ava('Tee kapp lahti', { m: 'uks', s: 'kapp' })); anna('kummut ookapp', ava('Tõmba sahtel lahti', { m: 'sahtel', s: 'sahtel' })); anna('kylmik kylmkapp suurkylmik', ava('Tee külmik lahti', { m: 'kylm', s: 'kylm' })); anna('sygavkylmik', ava('Tee kaas lahti', { m: 'kaas', s: 'kylm' })); anna('ahi kamin', ava('Tee ahjuuks lahti', { m: 'ahi', s: 'ahi' })); anna('seif kapid', ava('Tee uks lahti', { m: 'uks', s: 'kapp' })); anna('kohver kast prygikast prygikonteiner', ava('Tee kaas lahti', { m: 'kaas', s: 'kast' })); anna('noudepesu', ava('Tee nõudepesu lahti', { m: 'ahi', s: 'noud' }));
anna('telekas', { t: 'tv', r: 'tv' }); anna('lamp laelamp kroonlyhter', { t: 'lamp' }); anna('arvuti arvutilaud', lyl('Näpi arvutit', 'arvuti', { fx: 'pick' })); anna('pesumasin', ava('Tee luuk lahti', { m: 'luuk', s: 'pesu' }), lyl('Pane masin käima', 'pesu', { fx: 'crank', kest: 1 })); anna('kohvimasin', lyl('Tee kohvi', 'kohv', { fx: 'pour', aur: 1 })); anna('pliit pitsaahi', lyl('Pane pliit põlema', 'pliit', { fx: 'sizzle', aur: 1 }), ava('Tee ahi lahti', { m: 'ahi', s: 'ahi' })); anna('koogipliit frituur grill grillstend', lyl('Pane pliit põlema', 'pliit', { fx: 'sizzle', aur: 1 })); anna('kook', ava('Tee köögikapp lahti', { m: 'alus', s: 'kapp' }), lyl('Tee süüa', 'pliit', { fx: 'sizzle', aur: 1 })); anna('printer', lyl('Prindi midagi', 'print', { fx: 'crank' })); anna('jooksulint velotrenazoor soudeergo trenazoor', lyl('Tee trenni', 'jooks', { fx: 'crank', poos: 'hyppa' })); anna('masin generaator kompressor muruniiduk tostuk kasitostuk auto_tostuk betoonisegaja keevitus katel tookoda_pink toopind kaablirull', lyl('Vajuta nuppu', 'masin', { fx: 'crank', kest: 1 })); anna('automaat piletimasin isekassa kassalint veeautomaat', lyl('Vajuta nuppu', 'automaat', { fx: 'clank' }));
anna('kraanikauss', tee('Pese käsi', 'vesi', { fx: 'splash', vesi: 1 }), tee('Loputa nägu', 'vesi', { fx: 'splash', vesi: 1, kaine: 4 })); anna('pott', { t: 'kusi' }, { t: 'potile' }); anna('dussikabiin', { t: 'dush', s: 'dush' }); anna('vann', { t: 'dush', s: 'vannv', l: 'Lase vann täis' });
anna('orel', tee('Mängi orelit', 'orel', { fx: 'accordion', loe: 'mang' })); anna('noolelaud', tee('Viska nooli', 'noole', { fx: 'throw' })); anna('piljard', tee('Löö kuuli', 'piljard', { fx: 'click' })); anna('jukebox', tee('Pane lugu', 'muusika', { fx: 'accordion' })); anna('mangumasin flipper', tee('Mängi', 'mang', { fx: 'ring' })); anna('hantliriiul hantel kang trapkang puur kettariiul ketas loutsk roobas matt kast_hype', tee('Tõsta midagi', 'raske', { fx: 'clank', tolm: 1 })); anna('kott', tee('Löö kotti', 'kott', { fx: 'slap', tolm: 1 }));
anna('peegel peeglisein', tee('Vaata peeglisse', 'peegel', { pea: 1 }), tee('Tee nägusid', 'peegel', { fx: 'boing', pea: 2 })); anna('pilt', tee('Vaata pilti', 'pilt')); anna('raamaturiiul ajalehed', tee('Sirvi raamatut', 'raamat', { fx: 'pick' })); anna('riiul aliriiul valgupurgid', tee('Uuri riiulit', 'riiul', { fx: 'pick' })); anna('lill kasvukast lilleamber kuusk', tee('Kasta õllega', 'lill', { fx: 'pour', vesi: 1, loe: 'lilli' }));
anna('kassa letid vastuvott baarilett', tee('Helista kella', 'tuli', { fx: 'ring' })); anna('pudeliriiul klaasid olletapp olualus taara taldrik', tee('Kolista klaase', 'riiul', { fx: 'clank' })); anna('riidestange nagi', tee('Proovi mütsi', 'kyb', { fx: 'pick', pea: 1 })); anna('jalanoud jalatsiriiul', tee('Proovi kingi', 'king', { fx: 'pick' })); anna('mannekeen', tee('Ütle mannekeenile tere', 'nukk')); anna('akvaarium', tee('Koputa klaasi', 'kala', { fx: 'click' })); anna('kassiliiv', tee('Vaata liivakasti', 'liiv')); anna('jalgratas kelk ratastool', tee('Helista kella', 'ratas', { fx: 'ring' })); anna('redel trepp_metall', tee('Roni redelile', 'redel', { fx: 'clank' })); anna('rehvid', tee('Veereta rehvi', 'rehv', { fx: 'hit', tolm: 1 }));
anna('kastivirn kaubaalus riiul_ladu tynn tynnid tsement lapid', tee('Uuri kaste', 'kast', { fx: 'hit', tolm: 1 })); anna('puuriit saekaater aiatooriistad tooriist', tee('Näpi', 'halg', { fx: 'hit' })); anna('riiul_pood leivariiul lihalett puuviljalett kylmlett vitriin karyrida', tee('Näpi kaupa', 'pood', { fx: 'pick' })); anna('kary korv', tee('Sõida käruga', 'kary', { fx: 'clank' })); anna('turvavarav', tee('Astu väravast', 'turva', { fx: 'siren' })); anna('tulekustuti', tee('Näpi kustutit', 'kustu', { fx: 'click' })); anna('skelett', tee('Suru kätt', 'luu', { fx: 'clank' })); anna('tahvel menyytahvel valgustahvel stend', tee('Kritselda', 'tahvel', { fx: 'click' })); anna('kaal', tee('Astu kaalule', 'kaal', { fx: 'clank' })); anna('silmatabel tilgajalg gloobus', tee('Uuri', 'silm')); anna('altar kantsel sammas', tee('Palveta', 'pyha')); anna('radiaator', tee('Soojenda selga', 'soe')); anna('pesurest', tee('Katsu pesu', 'kuivab')); anna('vaip', tee('Vaata vaiba alla', 'vaip', { fx: 'pick', tolm: 1 })); anna('postkastid', tee('Sobra postkastis', 'koht', { fx: 'clank' })); anna('suitsunurk keris', tee('Vaata sisse', 'prygi', { fx: 'hit' }));
const LAMED = { voodi: [.55, 0], nari: [.47, 0], haiglavoodi: [.66, 0], diivan: [.47, Math.PI / 2], sektsioon: [.47, Math.PI / 2] };
const KODU = /^(kakikodu|bogekodu|alxkodu|torjakodu)$/, ELU = /^(korter|eramu|ridaelamu|hotell)$/;

if (typeof module != 'undefined') module.exports = { K };
else Osa(G => {
  const T = G.T, P = G.P, W = G.W, st = new WeakMap(), viimati = {}, viim = new WeakMap(); let siht = null, t = 0, soberSc = null, oma = null, rT = 0, jarg = 0, dott = null, sober = [];
  const S = () => G.S.moobel, vali = k => { const l = L[k]; let i; do i = Math.floor(Math.random() * l.length); while (l.length > 1 && i == viimati[k]); viimati[k] = i; return l[i]; };
  const utle = k => G.say(P, vali(k), 2.6), olek = q => st.get(q) || st.set(q, {}).get(q), raamid = () => G.tuba ? [G.tuba] : W.ilm ? [W.ilm.f] : [...W.lahedal].filter(f => Math.hypot(P.p.x - f.x, P.p.z - f.z) < f.rad + 2);
  const linn = (f, x, z) => W.linna(f, x, z), elus = f => f.inimesed.filter(i => i.pose != 'magab' && i.g.visible);
  // somebody in the room minds
  const nurin = (f, k = 'muu') => { if (G.t < rT) return; const i = elus(f).filter(i => i.p.distanceTo(P.p) < 9).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0]; if (!i || Math.random() > .75) return; rT = G.t + 6; G.hiljem(.9, () => { const l = INIM[k] || INIM.muu; G.say(i, l[jarg++ % l.length], 2.8); }); };
  // has the room something of its own right here
  const hoivatud = (f, q) => { const c = Math.cos(q.a), s = Math.sin(q.a); return f.tegud.filter(u => { if (/:jutt/.test(u.id) || u.sc || Math.abs((u.y || 0) - q.y) > 1.6) return false; const dx = u.x - q.x, dz = u.z - q.z; return Math.abs(dx * c - dz * s) < q.w / 2 + .7 && Math.abs(dx * s + dz * c) < q.d / 2 + .7; }); };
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
        const h = hoivatud(f, q); let ainult = false; if (h.length) { const sildid = h.map(u => { try { return String(typeof u.label == 'function' ? u.label() : u.label); } catch { return ''; } }), av = K[q.n].find(a => a.t == 'ava'); if (q.n == 'pott') { if (sildid.some(l => /kuse|situ|potil/i.test(l))) continue; } else if (!av || sildid.some(l => /tee .*lahti/i.test(l))) { if (av?.m == 'kylm') h.forEach((u, i) => { if (u.moob || !/tee .*lahti/i.test(sildid[i])) return; u.moob = 1; const fn = u.fn; u.fn = (...x) => { if (!olek(q).o) { const o = olek(q).o = ehita(f, q, av, true); lahti.push(o); } return fn(...x); }; }); continue; } ainult = !!av; if (av) h.forEach((u, i) => { if (u.moob || !SONA[av.s].test(sildid[i])) return; u.moob = 1; const fn = u.fn; u.fn = (...x) => { teeAva(f, q, av); return fn(...x); }; }); if (av && h.some(u => u.moob) && !olek(q).o) continue; } best = { f, q, ainult }; bd = d;
      }
    }
    return best;
  }
  // ---------- poses
  const asend = (m, t) => { if (oma?.k == 'pikali') { m.body.rotation.x = -Math.PI / 2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.3, 0, 1.2); m.armR.rotation.set(-2.6, 0, -.4); m.legL.rotation.z = .3; return; } G.pose(m, t, 0); if (oma?.k == 'kusi') { m.armR.rotation.set(-.35, 0, .3); m.armL.rotation.set(-.35, 0, -.3); return; } if (oma?.k == 'hyppa') { m.body.position.y += Math.abs(Math.sin(t * 7)) * .4; for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-2.6, 0, s * (.4 + Math.sin(t * 7) * .3)); } } else if (oma?.k == 'dush') { for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-2.4 + Math.sin(t * 6 + s) * .4, 0, s * .5); a.userData.k.rotation.x = -1.6; } } };
  const paiguta = (f, x, y, z, a, k, o = {}) => { const h = G.koht(f, x, z, a); oma = { k, t: G.t, ...o }; const d = Math.hypot(h.x - P.p.x, h.z - P.p.z), yaw = d > .2 ? Math.atan2(h.x - P.p.x, h.z - P.p.z) : cvYaw(); P.sc = { x: h.x, y: f.y + y, z: h.z, face: h.face, pose: asend, eye: k == 'pikali' ? .35 : k == 'hyppa' ? .9 : 1, cam: k == 'pikali' ? [yaw, .6, 2.2] : k == 'hyppa' ? [yaw, .28, 2.6] : k == 'kusi' ? [yaw + .7, .6, 2] : undefined, iste: 1, moobel: 1, out: [P.p.x, P.p.y, P.p.z, P.face] }; };
  const cvYaw = () => G.cv.yaw;
  const pysti = () => { if (P.sc?.moobel) G.pysti(); oma = null; };
  const istuK = (f, q) => { const e = .02; return [q.x + Math.sin(q.a) * e, q.y + (q.n == 'baaripukk' ? (q.h > .5 ? q.h : .75) : q.n == 'pink' ? .46 : .45), q.z + Math.cos(q.a) * e, q.a]; };
  // ---------- things that open: a moving leaf or drawer over the front, with what is inside, in the frame of the prop (front +z)
  const geo = l => { const P0 = [], N = [], C = [], c = new T.Color(); for (const [g0, col, x, y, z, rx = 0] of l) { const g = g0.toNonIndexed(); if (rx) g.rotateX(rx); g.translate(x, y, z); c.set(col); P0.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) C.push(c.r, c.g, c.b); g.dispose(); g0.dispose(); } const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(P0, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); b.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return b; };
  const B = (w, h, d) => new T.BoxGeometry(w, h, d), Cy = (r, h, r1 = r) => new T.CylinderGeometry(r1, r, h, 10);
  let mL = null, mB = null; const mat = hele => hele ? mB ||= new T.MeshBasicMaterial({ vertexColors: true }) : mL ||= new T.MeshLambertMaterial({ vertexColors: true });
  // name, what one gets, drink, goods of the shop, shape
  // the drinks and food of level 1: the same thing in the fridge as in the hand
  const JOOK = 'laua beer longero monster'.split(' '), MUDEL = { viru: ['viru', .85], znero: ['znero', .7], milk: ['pail', .7], toorliha: ['meat', .3], berry: ['blueberry', .18] }, POOD = { kilukarp: 1, viiner: 1 };
  const mudel = k => { const M0 = window.Models || Models; if (JOOK.includes(k)) { const g = Drinks.make(k, 1); g.userData.jagatud = 1; return g; } const m = MUDEL[k]; if (m) { const g = M0[m[0]](), o = g.g || g; o.scale.setScalar(m[1]); if (k == 'toorliha') { o.rotation.y = .3; const q = new T.Group(); o.position.y = .03; q.add(o); return q; } return o; } const x = G.varu.kaubad?.mudel?.(k); if (x) x.userData.jagatud = 1; return x || null; };
  const hoia = k => () => { const g = new T.Group(), m = mudel(k); if (m) g.add(m); return g; };
  G.item.viru ||= { n: 'Viru Vägev', joob: 22, make: hoia('viru') }; G.item.znero ||= { n: 'Znero', joob: 0, make: hoia('znero') }; G.item.milk ||= { n: 'piimapang', joob: 0, make: hoia('milk') }; G.item.toorliha ||= { n: 'toores liha', make: hoia('toorliha') };
  // name, what one gets
  const ASI = { beer: { n: 'õlu', jook: 1 }, laua: { n: 'Laudur', jook: 1 }, viru: { n: 'Viru Vägev', jook: 1 }, longero: { n: 'longero', jook: 1 }, monster: { n: 'Monster', jook: 1 }, znero: { n: 'Znero', jook: 1 }, berry: { n: 'mustikad', jook: 1 }, milk: { n: 'piim', jook: 1 }, toorliha: { n: 'liha', jook: 1 }, viiner: { n: 'viiner', kaup: 1 }, kilukarp: { n: 'kilu', kaup: 1 }, sokk: { n: 'sokk', c: 0x9aa0a4, k: 'sokk' }, munt: { n: 'raha', raha: 1, c: 0xe8c040, k: 'munt' }, pult: { n: 'pult', c: 0x202226, k: 'karp' }, kamm: { n: 'kamm', c: 0x8a3a6a, k: 'karp' }, muts: { n: 'müts', c: 0xc23a2a, k: 'karp' }, pann: { n: 'ahjuplaat', c: 0x55585c, k: 'plaat' }, pyksid: { n: 'püksid', c: 0x3a4a7a, k: 'sokk' } };
  const SEES = { kylm: 'laua beer viru laua beer longero monster berry milk toorliha viiner kilukarp laua beer viru', kapp: 'sokk muts laua munt sokk viru kamm', sahtel: 'sokk munt pult kamm sokk munt', ahi: 'viiner toorliha pann', pesu: 'sokk sokk pyksid munt', kast: 'sokk munt kamm laua beer', noud: 'pann' };
  const kuju = (a, x, y, z) => a.k == 'sokk' ? [[B(.11, .03, .06), a.c, x, y + .016, z], [B(.045, .03, .07), a.c, x + .05, y + .03, z]] : a.k == 'munt' ? [[Cy(.028, .012), a.c, x, y + .008, z]] : a.k == 'plaat' ? [[B(.34, .02, .12), a.c, x, y + .01, z - .02]] : [[B(.11, .055, .07), a.c, x, y + .028, z]];
  const vabasta = g => { if (g.userData.jagatud) return; g.geometry?.dispose(); for (const c of g.children) vabasta(c); };
  const sisu = o => { if (o.mm) { vabasta(o.mm); o.mm.removeFromParent(); o.mm = null; } const l = [], g = new T.Group(); o.l.forEach((k, i) => { if (!k) return; const a = ASI[k]; if (a.k) return l.push(...kuju(a, ...o.kohad[i])); const m = mudel(k); if (!m) return; const q = new T.Group(); q.position.set(...o.kohad[i]); q.add(m); g.add(q); }); if (l.length) g.add(new T.Mesh(geo(l), mat(o.hele))); if (!g.children.length) return; o.mm = g; (o.sahtel || o.g).add(g); };
  function ehita(f, q, a, uks) {
    const st1 = olek(q), m = a.m, W2 = q.w, D = q.d / 2, H = q.h, g = new T.Group(); g.position.set(q.x, q.y, q.z); g.rotation.y = q.a; f.K.g.add(g);
    const o = { q, f, g, m, a, lehed: [], siht: 0, k: 0, kohad: [], hele: m == 'kylm', sahtel: null, mm: null };
    const leht = (l, x, y, z, ax, max) => { const x1 = new T.Mesh(geo(l), mat(0)); x1.position.set(x, y, z); x1.userData = { ax, max }; g.add(x1); o.lehed.push(x1); return x1; };
    const taust = []; const slot = (cols, ys, z, w) => { for (const y of ys) for (let c = 0; c < cols; c++) o.kohad.push([-w / 2 + w * (c + .5) / cols, y, z]); };
    if (m == 'uks' || m == 'kylm' || m == 'alus') {
      const w = Math.max(.3, W2 - .04), y0 = m == 'alus' ? .12 : .06, y1 = m == 'alus' ? .84 : Math.max(y0 + .3, Math.min(H - .05, 2)), h = y1 - y0, z = m == 'alus' ? D - .04 : D + .012, sv = m == 'kylm' ? 0xe8f4f6 : 0x241a12, riiul = m == 'kylm' ? 0xb8d0d8 : 0x6a4c2e, read = h > 1.4 ? 4 : h > .8 ? 3 : 2;
      taust.push([B(w, h, .01), sv, 0, y0 + h / 2, z]); for (const u of [-1, 1]) taust.push([B(.025, h, .1), riiul, u * (w / 2 - .012), y0 + h / 2, z + .05]); for (let i = 0; i <= read; i++) taust.push([B(w, .02, .11), riiul, 0, y0 + i * h / read, z + .055]);
      if (m == 'kylm') taust.push([B(.1, .03, .05), 0xffffff, 0, y1 - .04, z + .03]); if (a.s == 'kapp' && h > 1.4) for (let i = 0; i < 3; i++) taust.push([B(.1, h / read * .7, .03), [0x6a2a3a, 0x2a4a6a, 0x4a6a3a][i], -w * .3 + i * .12, y0 + h - h / read * .5, z + .04]);
      slot(Math.max(2, Math.min(4, Math.round(w / .16))), Array.from({ length: a.s == 'kapp' && h > 1.4 ? read - 1 : read }, (_, i) => y0 + i * h / read + .012), z + .06, w - .06);
      const kaks = m != 'kylm' && W2 > .75 || W2 > 1.3, lw = kaks ? W2 / 2 : W2, col = m == 'kylm' ? 0xdfe3e4 : m == 'alus' ? 0x9aa89e : 0x8a6a48, zl = z + .125;
      for (const u of kaks ? [-1, 1] : [-1]) leht([[B(lw - .01, h + .02, .035), col, -u * lw / 2, 0, 0], [B(.02, .2, .025), 0x55595c, -u * (lw - .07), 0, .03], ...(m == 'kylm' ? [[B(lw - .12, .03, .07), 0xb8d0d8, -u * lw / 2, -h * .2, -.05], [B(lw - .12, .03, .07), 0xb8d0d8, -u * lw / 2, h * .15, -.05]] : [])], u * W2 / 2, y0 + h / 2, zl, 'y', u * 1.85);
    } else if (m == 'sahtel') {
      const w = Math.max(.25, W2 * .86), y = Math.max(.12, H * .62), sah = new T.Group(); sah.position.set(0, y, D - .2); g.add(sah); o.sahtel = sah; o.z0 = D - .2; o.z1 = D + .14;
      const s = new T.Mesh(geo([[B(w, .012, .3), 0x6a4c2e, 0, 0, 0], [B(.015, .12, .3), 0x8a6a48, -w / 2, .06, 0], [B(.015, .12, .3), 0x8a6a48, w / 2, .06, 0], [B(w, .12, .015), 0x6a4c2e, 0, .06, -.15], [B(w + .05, .18, .025), 0x9a7a52, 0, .07, .155], [B(.14, .02, .025), 0x55595c, 0, .09, .18]]), mat(0)); sah.add(s);
      slot(3, [.008], .05, w - .05); slot(3, [.008], -.07, w - .05);
    } else if (m == 'ahi') {
      const big = q.n == 'ahi' || q.n == 'kamin', w = big ? .42 : Math.min(.56, W2 - .08), y0 = big ? H * .18 : .14, h = .42, z = D + .012;
      taust.push([B(w, h, .01), 0x1a0e08, 0, y0 + h / 2, z], [B(w - .04, .012, .1), 0x77797c, 0, y0 + h * .35, z + .05], [B(w - .06, .02, .02), 0xd8601a, 0, y0 + .03, z + .02]);
      slot(2, [y0 + h * .35 + .012], z + .06, w - .06); leht([[B(w + .02, h + .02, .03), big ? 0x2b2a2e : 0xd8d8d4, 0, h / 2, 0], [B(w * .5, .02, .03), 0x8a8d90, 0, h - .06, .03]], 0, y0, z + .13, 'x', 1.5);
    } else if (m == 'luuk') {
      const y = .43, z = D + .008, disk = (r, t2) => Cy(r, t2).rotateX(Math.PI / 2);
      taust.push([disk(.2, .008), 0x14181c, 0, y, z], [new T.TorusGeometry(.2, .018, 6, 18), 0xc9ced1, 0, y, z + .008]); for (let i = 0; i < 4; i++) o.kohad.push([-.09 + i % 2 * .18, y - .13 + (i >> 1) * .07, z + .05]); taust.push([B(.32, .015, .08), 0x55595c, 0, y - .145, z + .04]);
      leht([[disk(.22, .03), 0xd8dcdc, .22, 0, 0], [disk(.15, .034), 0x5a7888, .22, 0, .004]], -.22, y, z + .11, 'y', -1.9);
    } else { // a lid on top
      const w = W2 - .02, d = q.d - .02, y = H + .004; taust.push([B(w - .04, .008, d - .04), a.s == 'kylm' ? 0xd8ecf0 : 0x1c140e, 0, y, 0]); for (const u of [-1, 1]) taust.push([B(.02, .07, d), 0x8a6a48, u * (w / 2 - .01), y + .03, 0], [B(w, .07, .02), 0x8a6a48, 0, y + .03, u * (d / 2 - .01)]);
      slot(3, [y + .005], .04, w - .1); leht([[B(w, .03, d), a.s == 'kylm' ? 0xdfe3e4 : q.n == 'kohver' ? 0x6a3a2a : 0xa8845a, 0, 0, d / 2]], 0, y + .1, -d / 2, 'x', -1.85);
    }
    if (uks) { o.kohad = []; o.siht = 1; o.l = []; return o; }
    if (taust.length) { const t = new T.Mesh(geo(taust), mat(o.hele)); g.add(t); o.taustM = t; }
    // what is in it, the same for the whole visit
    if (!st1.l) { const l = SEES[a.s].split(' ').sort(() => Math.random() - .5), n = a.s == 'kylm' ? 3 + Math.floor(Math.random() * 4) : a.s == 'ahi' || a.s == 'noud' ? (Math.random() < .5 ? 1 : 0) : Math.floor(Math.random() * 3.4); st1.l = l.slice(0, Math.min(n, o.kohad.length)); if ((a.s == 'kapp' || a.s == 'kast') && Math.random() < .1) st1.kass = 1; }
    o.l = st1.l; sisu(o); o.siht = 1; return o;
  }
  const lahti = [], kinni = o => { if (!o || o.siht === 0) return; o.siht = 0; olek(o.q).o = null; };
  const liiguta = dt => { for (let i = lahti.length - 1; i >= 0; i--) { const o = lahti[i]; if (o.k !== o.siht) { o.k = G.clamp(o.k + (o.siht ? dt : -dt) * 2.8, 0, 1); const e = o.k * o.k * (3 - 2 * o.k); for (const l of o.lehed) l.rotation[l.userData.ax] = l.userData.max * e; if (o.sahtel) o.sahtel.position.z = o.z0 + (o.z1 - o.z0) * e; } if (!o.g.parent || !o.g.parent.parent && !o.f.K.g.parent || !o.siht && !o.k) { vabasta(o.g); o.g.removeFromParent(); lahti.splice(i, 1); } } };
  function teeAva(f, q, a) {
    const st1 = olek(q); if (st1.o) return st1.o; const o = st1.o = ehita(f, q, a); lahti.push(o); if (lahti.filter(x => x.siht).length > 2) kinni(lahti.find(x => x.siht));
    G.fx('open'); G.hiljem(.25, () => { if (st1.kass) { st1.kass = 0; G.fx('boing'); puhu(f, q, q.h * .6, 0x8a7a66, 14); utle('kass'); } else if (!o.l.some(k => k)) utle('tyhi'); }); S().kapid++; nurin(f, a.r); return o;
  }
  // the next thing to take out of it
  const jargmine = o => { for (let i = o.l.length - 1; i >= 0; i--) if (o.l[i] && !(o.l[i] == 'beer' && G.who == 'habe')) return i; return -1; };
  function vota(o, i) {
    const k = o.l[i], a = ASI[k]; if (a.jook) { if (G.item[G.S.hand]?.jaab) return G.toast('käed on täis', 'bad'); G.take(k); } else if (a.kaup) { if (!G.varu.kaubad?.anna?.(k)) return G.toast('käed ja kott on täis', 'bad'); } else if (a.raha) { G.eur = G.S.eur + 1 + Math.floor(Math.random() * 3); G.fx('cash'); utle('munt'); } else { G.fx('pick'); utle(k); }
    o.l[i] = null; sisu(o); nurin(o.f, o.a.r);
  }
  const puhu = (f, q, h, c, n = 8, o) => { const [X, Z] = linn(f, q.x + Math.sin(q.a) * q.d * .3, q.z + Math.cos(q.a) * q.d * .3); G.puff(new T.Vector3(X, f.y + q.y + h, Z), n, c, o || { sp: .6, up: .8, g: .6, s: .07, life: 1.1, grow: 1.5 }); };
  const aur = (f, q, h) => puhu(f, q, h, 0xeeeeee, 14, { sp: .2, up: .7, g: -.4, s: .08, life: 1.6, grow: 2.5 });
  const teleri = (f, q) => { const o = olek(q), v = Math.abs(q.h - 1.249) < 1e-4, s = Math.abs(q.h - 1.248) < 1e-4, m = new T.Mesh(new T.PlaneGeometry(v ? .5 : 1.2, v ? .41 : .68), new T.MeshBasicMaterial()), x = v ? -.06 : 0, z = v ? .216 : .031, c = Math.cos(q.a), n = Math.sin(q.a); m.position.set(q.x + x * c + z * n, q.y + (v ? .775 : s ? .36 : .83), q.z - x * n + z * c); m.rotation.y = q.a; f.K.g.add(m); return o.ekr = m; };
  const VARV = [0x3a6ea8, 0x4a8a5a, 0x8a4a4a, 0x7a8aa0, 0xa8608a, 0x8a6a3a, 0x3aa0a0, 0x6a4a9a, 0xc8d0d4];
  function tegu(f, q, a) {
    const o = olek(q), h = Math.min(q.h, 1.8);
    if (a.t == 'iste') return !keegi(f, q) && !P.sc && { l: 'Istu maha', fn: () => { const [x, y, z, r] = istuK(f, q); paiguta(f, x, y, z, r, 'istu'); P.sc.pose = G.sit; utle('istu'); } };
    if (a.t == 'pikali') return !keegi(f, q) && { l: 'Viska pikali', fn: () => { const [H, pea] = LAMED[q.n]; paiguta(f, q.x, q.y + H, q.z, q.a + pea, 'pikali', { f, q }); utle('pikali'); if (ELU.test(f.r?.b?.k) || elus(f).length) nurin(f, 'voodi'); } };
    if (a.t == 'hyppa') return !keegi(f, q) && { l: a.l, fn: () => { paiguta(f, q.x, q.y + (a.s ? q.h : LAMED.voodi[0]), q.z, P.face - f.a, 'hyppa', { kest: 2.6 }); G.fx('boing'); utle(a.s || 'hyppa'); nurin(f, a.r); } };
    if (a.t == 'ava') { const x = o.o; if (!x) return { l: a.l, fn: () => teeAva(f, q, a) }; const i = jargmine(x); return [i >= 0 && { l: 'Võta ' + ASI[x.l[i]].n, fn: () => vota(x, i) }, { l: x.sahtel ? 'Lükka sahtel kinni' : 'Pane kinni', fn: () => { kinni(x); G.fx('clank'); utle('sulge'); } }]; }
    if (a.t == 'tv') return { l: o.kanal === undefined ? 'Pane telekas käima' : 'Vaheta kanalit', fn: () => { o.kanal = o.kanal === undefined ? Math.floor(Math.random() * L.tv.length) : (o.kanal + 1) % L.tv.length; const m = o.ekr || teleri(f, q); m.material.color.setHex(VARV[o.kanal % VARV.length]); m.visible = true; G.fx('click'); G.toast(L.tv[o.kanal]); nurin(f, 'tv'); } };
    if (a.t == 'lamp') return { l: o.on ? 'Kustuta tuli' : 'Pane tuli põlema', fn: () => { o.on = !o.on; o.v ||= (() => { const v = f.K.valgus(q.x, q.y + (q.n == 'lamp' ? 1.3 : -.1), q.z, 0xffd9a0, 0, 6); return v; })(); o.v.p = o.on ? 7 : 0; G.fx('click'); utle(o.on ? 'lamp' : 'lamp2'); nurin(f); } };
    if (a.t == 'lyl') return { l: a.l, fn: () => { G.fx(a.fx); utle(a.s); puhu(f, q, h, 0x9aa0a4, 5); if (a.aur) { aur(f, q, Math.min(q.h, .95)); G.hiljem(.8, () => aur(f, q, Math.min(q.h, .95))); } if (a.kest) for (let i = 1; i < 4; i++) G.hiljem(i * .7, () => { G.fx(a.fx); puhu(f, q, h, 0xb4b4b8, 4); }); if (a.poos) paiguta(f, q.x, q.y + .2, q.z, q.a + Math.PI, 'hyppa', { kest: 2.6 }); nurin(f); } };
    if (a.t == 'kusi') return !keegi(f, q) && { l: 'Kuse potti', fn: () => { const N0 = G.varu.nupud, x = q.x + Math.sin(q.a) * .55, z = q.z + Math.cos(q.a) * .55; kaas(f, q); paiguta(f, x, q.y, z, q.a + Math.PI, 'kusi', { f, q, kest: (N0?.kusi ?? 30) < 4 ? 1.2 : 1.5 + Math.min(3, (N0?.kusi ?? 30) / 30) }); const kuiv = (N0?.kusi ?? 30) < 4; oma.kuiv = kuiv; utle(kuiv ? 'kuiv' : 'potti'); if (!kuiv) { G.fx('piss'); nurin(f, 'vets'); } } };
    if (a.t == 'potile') return !keegi(f, q) && { l: 'Istu potile', fn: () => { kaas(f, q); paiguta(f, q.x + Math.sin(q.a) * .06, q.y + .43, q.z + Math.cos(q.a) * .06, q.a, 'pott', { f, q, aste: 0, n: 0 }); P.sc.pose = G.sit; utle('vets'); nurin(f, 'vets'); S().vets++; } };
    if (a.t == 'dush') return { l: a.l || 'Käi duši all', fn: () => { paiguta(f, q.x, q.y + (q.n == 'vann' ? .15 : .1), q.z, q.a, 'dush', { f, q, kest: 4.5, s: a.s }); if (q.n == 'vann') P.sc.pose = G.sit; G.fx('splash'); S().dush++; nurin(f, 'vets'); } };
    if (a.t == 'tee') return { l: a.l, fn: () => { if (a.fx) G.fx(a.fx); utle(a.munt && Math.random() < .5 ? 'sokk2' : a.s); if (a.tolm) puhu(f, q, h * .8, 0xc8bca8, 9); if (a.vesi) puhu(f, q, Math.min(h, 1), 0x8ac4e8, 10, { sp: .5, up: 1, g: 7, s: .03, life: .5 }); if (a.kaine) G.S.drunk = Math.max(0, G.S.drunk - a.kaine); if (a.loe) S()[a.loe]++; if (a.pea) { P.hea = null; G.fx(a.pea == 2 ? 'boing' : 'pick'); } nurin(f, a.r); } };
  }
  // ---------- the toilet: the lid goes up, one does what one came for, pushes, finds no paper, flushes
  function kaas(f, q) {
    const st1 = olek(q); if (st1.o) return; const g = new T.Group(); g.position.set(q.x, q.y, q.z); g.rotation.y = q.a; f.K.g.add(g); const ov = (r, h, y, z) => Cy(r, h).scale(1, 1, 1.3).translate(0, y, z);
    const t = new T.Mesh(geo([[ov(.175, .006, .428, .065), 0xf6f7f5, 0, 0, 0], [ov(.125, .006, .433, .07), 0x9fc4d0, 0, 0, 0]]), mat(0)); g.add(t);
    const l = new T.Mesh(geo([[Cy(.18, .022).scale(1, 1, 1.15), 0xffffff, 0, 0, .2]]), mat(0)); l.position.set(0, .45, -.14); l.userData = { ax: 'x', max: -1.68 }; g.add(l);
    const o = st1.o = { q, f, g, lehed: [l], l: [], siht: 1, k: 0 }; lahti.push(o); G.fx('clank');
  }
  const tomba = () => { const { f, q } = oma; G.fx('splash'); utle('tomb'); S().vett++; puhu(f, q, .5, 0x8ac4e8, 12, { sp: .35, up: .9, g: 6, s: .03, life: .6 }); G.hiljem(.9, () => { kinni(olek(q).o); G.fx('clank'); }); };
  function potil(o) { // the buttons while he sits
    const a = oma.aste, lisa = (id, l, fn) => o.push(G.opS(id, l, fn));
    if (a == 0) lisa('moob_situ', 'Situ', () => { oma.aste = 1; oma.n = 0; utle('punn'); });
    else if (a == 1) lisa('moob_punn', `Punnita ${oma.n * 20}%`, () => { oma.n++; oma.punn = .5; if (oma.n < 5) { G.fx(oma.n % 2 ? 'ow' : 'hit'); utle('punn'); return; } G.fx('kroox'); G.hiljem(.25, () => G.fx('splash')); utle('sitt'); S().sitt++; oma.aste = Math.random() < .6 ? 2 : 3; G.hiljem(2, () => { if (oma?.aste == 2) utle('paber'); }); G.hiljem(3.5, () => { if (oma?.k != 'pott') return; const g = G.crew.find(g => g.f === G.tuba), l = vali('jarjek'); g ? G.say(g, l, 3) : G.toast('ukse tagant: ' + l); G.fx('hit'); }); });
    else if (a == 2) lisa('moob_paber', 'Otsi paberit', () => { oma.aste = 3; G.fx('pick'); utle('papp'); });
    else if (a == 3) lisa('moob_tomba', 'Tõmba vett', () => { tomba(); oma.aste = 4; G.hiljem(1.4, () => { if (oma?.k == 'pott') pysti(); G.toast('käed pesemata'); }); });
  }
  const potiasi = () => (G.tuba?.asjad || []).find(q => q.n == 'pott' && P.sc && Math.hypot(P.sc.x - W.linna(G.tuba, q.x, q.z)[0], P.sc.z - W.linna(G.tuba, q.x, q.z)[1]) < .45);
  // ---------- sleeping
  function maga() {
    const f = oma.f, q = oma.q, kodu = KODU.test(f.koht), b = f.r?.b, inim = elus(f);
    if (!kodu && (inim.length || !b || !ELU.test(b.k))) { // somebody else's bed: the owner comes
      let i = inim[0]; if (!i) { const u = f.uksed[0], x = u ? u.x + Math.sin(u.a) * 1.1 : .5, z = u ? u.z + Math.cos(u.a) * 1.1 : 1.1; try { i = f.K.inimene({ x, z, y: 60, a: Math.atan2(q.x - x, q.z - z), look: { top: 0x5a6a7a } }); i.y = q.y; i.p.y = f.y + q.y; } catch (e) { G.viga('moobel', e); } }
      G.fx('karje'); if (i) G.say(i, vali('omanik'), 3.4); else G.toast(vali('omanik')); G.hiljem(1.2, () => { pysti(); G.say(P, pick(['ma juba lähen', 'vale uks, vale voodi', 'ma olen nägemus, maga edasi']), 2.4); }); return;
    }
    if (G.lugu1 || G.varu.kellSeis) { utle('tukk'); return; }
    const uni = document.getElementById('uni'); uni.textContent = 'zzz...'; uni.style.transition = 'opacity .8s'; uni.style.background = '#05060a'; uni.style.opacity = 1; oma.magab = 1; S().und++;
    G.hiljem(1.6, () => { G.varu.magas = 1; G.kell = 8.5; G.S.drunk = 0; uni.textContent = 'hommik'; }); G.hiljem(3, () => { uni.style.opacity = 0; uni.style.background = ''; pysti(); G.say(P, vali('ara'), 3); G.save(); });
  }
  const pick = l => l[Math.floor(Math.random() * l.length)];
  // ---------- friends sit and lie down too
  function sobrad() {
    const f = G.tuba, sc = P.sc, puhkab = sc && sc.iste && oma?.k != 'dush' && oma?.k != 'pott' && oma?.k != 'kusi' && oma?.k != 'hyppa';
    if (!puhkab || soberSc && soberSc !== sc) { for (const g of sober) G.vaba(g, 'moobel'); sober = []; soberSc = null; if (!puhkab) return; } if (sober.length || !f) return; soberSc = sc;
    const oq = oma?.k == 'pikali' && oma.q, omal = s => { if (!oq) return false; const c = Math.cos(oq.a), n = Math.sin(oq.a), dx = s.x - oq.x, dz = s.z - oq.z; return Math.abs(dx * c - dz * n) < oq.w / 2 + .35 && Math.abs(dx * n + dz * c) < oq.d / 2 + .35; }; // what he lies on is his alone
    const [px, pz] = W.kohalik(f, sc.x, sc.z), y = sc.y - f.y, kohad = f.istmed.filter(s => Math.abs(s.h - y) < .7).map(s => ({ x: s.x, z: s.z, h: s.h, a: s.a }));
    for (const q of f.asjad || []) if (LAMED[q.n]) kohad.push({ x: q.x + Math.cos(q.a) * (q.w > 1.2 ? q.w * .3 : 0), z: q.z - Math.sin(q.a) * (q.w > 1.2 ? q.w * .3 : 0), h: q.y + LAMED[q.n][0], a: q.a + LAMED[q.n][1], lamab: 1 });
    const vabad = G.vabad().filter(g => Math.hypot(g.p.x - P.p.x, g.p.z - P.p.z) < 9), l = kohad.map(s => ({ ...s, d: Math.hypot(s.x - px, s.z - pz) })).filter(s => s.d > .48 && s.d < 4 && !omal(s) && !keegi(f, { x: s.x, z: s.z, y: 0, w: .3, d: .3 }, 0)).sort((a, b) => a.d - b.d);
    for (const s of l) { if (sober.length >= Math.min(3, vabad.length)) break; if (l.slice(0, l.indexOf(s)).some(o => o.v && Math.hypot(o.x - s.x, o.z - s.z) < .5)) continue; const g = vabad[sober.length], h = G.koht(f, s.x, s.z, s.a), ees = [[0, .55], [.9, 0], [-.9, 0], [0, 1.2], [1.3, 0], [-1.3, 0]].map(([u, v]) => G.koht(f, s.x + u * Math.cos(s.a) + v * Math.sin(s.a), s.z - u * Math.sin(s.a) + v * Math.cos(s.a))).find(q => !W.hits(q.x, f.y + .15, q.z, .25, 1.2, f)); if (!ees) continue; s.v = 1; G.go(g, ees.x, ees.z, { by: 'moobel', face: h.face, pose: s.lamab && oma?.k == 'pikali' ? lamab : G.sit, seat: [h.x, f.y + s.h, h.z], tt: 3.5, sp: 2.4 }); sober.push(g); }
  }
  const lamab = m => { m.body.rotation.x = -Math.PI / 2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.3, 0, .6); m.armR.rotation.set(-.3, 0, -.6); };
  // ---------- the hatch of the Opel goes up when he stands behind it with something in the boot (the Volvo has its own)
  let luuk = null, lk = 0;
  function pagas(dt) {
    const c = G.autod?.[0]; if (!c?.g) return; const all = G.S.pagas || [], x = c.p.x - Math.sin(c.face) * 2.5, z = c.p.z - Math.cos(c.face) * 2.5, on = !G.tuba && !P.car && all.length > 0 && c.g.visible && !c.oma && Math.hypot(P.p.x - x, P.p.z - z) < 1.7;
    lk = G.clamp(lk + (on ? dt : -dt) * 2.2, 0, 1); if (!lk) { if (luuk) { vabasta(luuk.g); luuk.g.removeFromParent(); luuk = null; } return; }
    if (!luuk || luuk.g.parent !== c.g || luuk.n != all.length) { if (luuk) { vabasta(luuk.g); luuk.g.removeFromParent(); } const inv = new T.Matrix4(), bb = new T.Box3(), b1 = new T.Box3(); c.g.updateMatrixWorld(true); inv.copy(c.g.matrixWorld).invert(); c.g.traverse(o => { if (!o.isMesh) return; o.geometry.boundingBox || o.geometry.computeBoundingBox(); bb.union(b1.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv)); });
      const zt = bb.min.z - .02, yt = Math.min(1.45, bb.max.y * .9), g = new T.Group(); g.add(new T.Mesh(geo([[B(1.24, .6, .01), 0x121010, 0, yt - .36, zt], [B(1.26, .03, .22), 0x3a3532, 0, yt - .66, zt - .1]]), mat(0))); all.slice(0, 7).forEach((k, i) => { const m = mudel(k) || G.item[k]?.make?.(); if (!m) return; const q = new T.Group(); q.position.set(-.48 + i * .16, yt - .645, zt - .12); q.add(m); g.add(q); });
      const leht = new T.Mesh(geo([[B(1.3, .3, .05), 0xa8adb2, 0, -.52, 0], [B(1.18, .34, .03), 0x39424c, 0, -.19, 0], [B(1.3, .05, .06), 0xa8adb2, 0, 0, 0]]), mat(0)); leht.position.set(0, yt, zt - .2); g.add(leht); c.g.add(g); luuk = { g, leht, n: all.length }; }
    luuk.leht.rotation.x = 1.45 * lk * lk * (3 - 2 * lk);
  }
  // ---------- the dot above the thing that can be used
  const mark = s => { if (!s) { if (dott) dott.visible = false; return; } if (!dott) { dott = new T.Mesh(new T.SphereGeometry(.035, 8, 6), new T.MeshBasicMaterial({ color: 0xfff3a0, fog: false })); G.scene.add(dott); } const { f, q } = s, [X, Z] = linn(f, q.x, q.z), korge = q.n == 'laelamp' || q.n == 'kroonlyhter'; dott.position.set(X, f.y + (korge ? q.y - .1 : Math.min(q.y + q.h + .16, Math.max(q.y, 0) + 2)), Z); dott.visible = true; };
  const vaikne = () => G.S.mode != 'play' || P.car || P.drink || P.lend || G.cine || G.siire || G.varu.vaikus || G.varu.seltskond?.vaikne;
  return {
    id: 'moobel', seesKa: 1, fresh: () => ({ vets: 0, dush: 0, und: 0, kapid: 0, vett: 0, sitt: 0, lilli: 0, mang: 0 }), start() { oma = null; sober = []; lahti.length = 0; mark(); }, cont() { oma = null; sober = []; lahti.length = 0; },
    tick(dt) {
      const tv = W.asjad?.telekas; if (tv?.teeb && !tv.teeb.moob) { const t0 = tv.teeb, t1 = (g, A, o) => { const r = t0.call(tv, g, A, o); return o?.vana ? { h: 1.249 } : o?.sein ? { h: 1.248 } : r; }; t1.moob = 1; Object.assign(t1, { jook: t0.jook }); tv.teeb = t1; } // which telly it is, told by its height
      liiguta(dt); pagas(dt); if (oma && !P.sc?.moobel) { if (oma.k == 'pott' || oma.k == 'kusi') kinni(olek(oma.q).o); oma = null; } // got up by the button of the core
      if (oma) { const age = G.t - oma.t; if (oma.k == 'pott' && oma.punn > 0) { oma.punn -= dt; const m = G.ALL[G.who].m; m.torso.rotation.x = .35; }
        if (oma.k == 'kusi') { const { f, q } = oma, N0 = G.varu.nupud; if (!oma.kuiv) { if (N0) N0.kusi = Math.max(0, N0.kusi - dt * 30); const [X, Z] = linn(f, q.x + Math.sin(q.a) * .38, q.z + Math.cos(q.a) * .38), [X1, Z1] = linn(f, q.x + Math.sin(q.a) * .06, q.z + Math.cos(q.a) * .06); if (age < oma.kest - .2) G.puff(new T.Vector3(X, f.y + q.y + .82, Z), 2, 0xf6d93a, { sp: .03, up: .1, g: 5, s: .022, life: .4, v: new T.Vector3((X1 - X) * 2.6, .1, (Z1 - Z) * 2.6) }); } if (age > oma.kest) { const k = oma.kuiv; if (!k) tomba(); else kinni(olek(q).o); pysti(); } }
        else if (oma.k == 'dush') { const { f, q } = oma; if (Math.random() < dt * 9) { aur(f, q, 1.3); puhu(f, q, 1.9, 0x8ac4e8, 4, { sp: .25, up: .1, g: 8, s: .025, life: .6 }); } if (age > oma.kest) { const s = oma.s; pysti(); G.S.drunk = Math.max(0, G.S.drunk - 12); utle(s); } } else if (oma.kest && age > oma.kest) pysti(); }
      for (const f of raamid()) for (const i of f.istmed) if (i.moob === undefined) { i.moob = (f.asjad || []).some(q => q.n == 'pott' && Math.hypot(i.x - q.x, i.z - q.z) < .2); if (i.moob) i.kinni = () => true; }
      if ((t -= dt) > 0) return; t = .2; sobrad(); siht = !vaikne() && !P.sc ? leia() : null; mark(siht);
    },
    opts(o) {
      if (vaikne()) return;
      if (P.sc) { if (P.sc.iste && !P.sc.moobel) { const q = potiasi(); if (q) o.push(G.opS('moob_potil', 'Ava prill-laud ja sea ennast', () => { const out = P.sc.out, f = G.tuba; kaas(f, q); oma = { k: 'pott', t: G.t, f, q, aste: 0, n: 0 }; P.sc.moobel = 1; P.sc.out = out; })); return; } if (!P.sc.moobel || !oma) return; if (oma.k == 'pott') return potil(o); if (oma.k == 'pikali' && !oma.magab) o.push({ ...G.opS('moob_maga', 'Jää magama', maga) }); return; }
      const s = leia(); if (!s) return; let n = 0;
      for (const a of K[s.q.n]) { if (s.ainult && a.t != 'ava') continue; if (a.t == 'iste' && s.f.istmed.some(i => Math.hypot(i.x - s.q.x, i.z - s.q.z) < Math.max(s.q.w, s.q.d) / 2 + .15)) continue; for (const b of [tegu(s.f, s.q, a)].flat()) if (b && n < 2) o.push({ ...G.op('moob' + n++, b.l, b.fn), taga: 1 }); if (n == 2) break; }
    }
  };
});
}
