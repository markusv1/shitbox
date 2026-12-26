// Funny things to buy: one table, a rack "KRAAM" in shops, petrol stations, stations and markets, a shopping bag, and every thing does something. Alx and meekook is a chapter of its own.
// For others: G.varu.kaubad = { tabel, anna(k) into the hand or the bag, on(k) carried, votaUks(k), mudel(k), soob(k) Alx eats it whole }, always called with ?. . State in S.kaubad.
{
  const R = s => s.trim().split(/\s*\|\s*/), PI = Math.PI, OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { habe: 'Torja', kerb: 'Kerb', euro: 'Kak', vargas: 'Alx', boge: 'Boge', geg: 'Greg' }, KELE = { habe: 'Torjale', kerb: 'Kerbile', euro: 'Kakile', vargas: 'Alxile', boge: 'Bogele', geg: 'Gregile' };

  // [key, name, partitive, price, kind: s eat, k wear, t tool; shape, colour, second colour, button (t/k: what one does), look line, lines when used, line of the one it is done to, sobers / wear slot]
  const TABEL = [
    ['meekook', 'meekook', 'meekooki', 4, 's', 'kook', 0xb57a35, 0xf2dfb0, 'Söö meekook ära', 'kaheksa kihti, üheksas on sina', 'mesi jooksis habemesse | maitseb nagu lapsepõlv mida polnud | üks kiht läks ninna', 'see pole kook, see on suhe', 8],
    ['kohuke', 'kohuke', 'kohukest', 1, 's', 'baar', 0x4a2618, 0xf6d24a, 'Söö kohuke ära', 'ainus asi poes mis on veel siiras', 'kahe ampsuga, teine oli paber | šokolaad sulas näpu külge elama', 'kohuke, kas sa armastad mind v', 4],
    ['verivorst', 'verivorst', 'verivorsti', 3, 's', 'vorst', 0x2a1210, 0x5a2a1a, 'Söö verivorst ära', 'jõulud terve aasta, südamele üks kord', 'krõpsus ja keegi ei küsi kelle veri | pohlamoosi pole, sõin nuttes', 'kelle veri. ära ütle, anna veel', 6],
    ['kilukarp', 'kilukarp', 'kilukarpi', 2, 's', 'karp', 0xc9b98a, 0x1f2d52, 'Kalla kilud suhu', 'kilud magavad reas, nagu meie eile', 'saba jäi hamba vahele suveks | õli jookseb varrukasse, seal ongi koht', 'nüüd ma lõhnan nagu Kalamaja', 3],
    ['sult', 'sült', 'sülti', 4, 's', 'kauss', 0xd8cfae, 0x9a6a4a, 'Löö sült sisse', 'väriseb kartusest, õige kah', 'sealt vaatas üks porgand vastu | lurts, terve siga käis läbi', 'see liigub. see liigub minu sees', 7],
    ['hapukurk', 'hapukurk', 'hapukurki', 1, 's', 'kurk', 0x5a7a2a, 0x80983a, 'Söö hapukurk ära', 'tünnist, tünn on vanem kui pood', 'nägu läks koomale ja jäigi | pea sai kurgivett, lõpuks', 'ai, silm läks krussi, hea', 9],
    ['kama', 'kamakott', 'kama', 2, 's', 'kott', 0xb89a6a, 0x6a4a2a, 'Söö kama kuivalt', 'neli vilja, null põhjust', 'köhisin kama üle terve leti | suu on liivakast, täis lastega', 'KÖHH, mis mõttes kuivalt', 2],
    ['viiner', 'viiner', 'viinerit', 1, 's', 'vorst', 0xc9604a, 0xe08a6a, 'Näri viiner ära', 'liha on pakendil mainitud', 'krõks, nahk oli ka kaasas | külm ja niiske, nagu tervitus', 'ma ei küsi millest see tehtud on', 4],
    ['suitsukala', 'suitsukala', 'suitsukala', 6, 's', 'kala', 0xb8862a, 0x5a3a14, 'Söö terve kala', 'vaatab sind, on näinud hullemaid', 'pea jäi viimaseks, vaatas kuni lõpuni | luu kurgus, teen ennast haiglaks', 'kala vaatas mulle otsa, mina ei suutnud', 6],
    ['kyyslauguleib', 'küüslauguleib', 'küüslauguleiba', 3, 's', 'leib', 0x5a3418, 0xe8d8a0, 'Söö leib ära', 'peletab vampiire, naisi ja tööandjaid', 'nüüd tulen ukse taha enne ennast | rasv jooksis küünarnukini', 'ära hingga minu poole, ausalt', 8],
    ['semud', 'semkud', 'semkusid', 2, 's', 'kott', 0x1c1c1c, 0xe8c23a, 'Söö semkusid', 'külakorralik ajaviide, koored põrandale', 'koored jalas, taskus, kõrvas | sülitasin kaks tundi, sõin kolm seemet', 'anna peotäis, ma sülitan kaasa', 1],
    ['kiluvoileib', 'kiluvõileib', 'kiluvõileiba', 2, 's', 'voileib', 0x4a2c14, 0x8a9ab0, 'Hammusta kiluvõileiba', 'muna, kilu, sibul ja lootusetus', 'muna kukkus maha, sõin ikka | rahvusroog läks põhja, uhke tunne', 'eesti vabariik on mul nüüd suus', 5],
    ['pirukas', 'lihapirukas', 'lihapirukat', 2, 's', 'leib', 0xc98a3a, 0xe8b860, 'Söö pirukas ära', 'soe oli ta teisipäeval', 'sees oli õhk ja mälestus lihast | kõrvetas keele ära, külm keskelt', 'kus liha on. kas see oli liha', 5],
    ['jaatis', 'jäätis', 'jäätist', 2, 's', 'jaatis', 0xf2e2c8, 0xc98a4a, 'Söö jäätis ära', 'detsembris on külmkapp väljas odavam', 'hambad karjusid perekonnanime | sulas kindasse, kinnas on nüüd magustoit', 'aju külmus kinni, kodus pole kedagi', 3],
    ['kurgikont', 'suitsusea kõrv', 'seakõrva', 3, 's', 'korv', 0xc9825a, 0x8a4a2a, 'Jära kõrv ära', 'koertele, aga keegi ei kontrolli', 'kõhr krõmpsus üle kolme laua | siga kuulis kõike', 'anna see, ma räägin talle midagi', 3],
    ['paber', 'wc-paber', 'wc-paberit', 3, 't', 'rull', 0xf4f2ee, 0x9a8ab8, 'Nuuska nina', 'kolmekihiline, peene härra jaoks', 'kolm kihti, kõik läbi | panin varuks põue, sõbra jaoks ei anna', 'mähkisid mind sisse, olen muumia', 'muumia'],
    ['pump', 'vetsupump', 'vetsupumpa', 5, 't', 'pump', 0xc03a2a, 0xb08a58, 'Pumpa õhku', 'üks inimene teab milleks, mitte sina', 'lurps, õhk läks ka ära | pumpasin kõhtu, Monster tuli tagasi', 'võta see mu laubalt ära, PLOPP', 'pumpa'],
    ['pakapikk', 'aiapäkapikk', 'päkapikku', 12, 't', 'gnoom', 0xc8332a, 0x3f7a4a, 'Räägi päkapikuga', 'naeratab nagu teab kus sa elad', 'ta ei vastanud, aga pilgutas | küsisin nõu, ta soovitas osta veel ühe', 'see vaatab mind magades, vii ära', 'pea'],
    ['kummikud', 'kummikud', 'kummikuid', 14, 'k', 'saapad', 0x2f5a3a, 0xe0c23a, 'Pane kummikud jalga', 'kaks tükki, mõlemad vasakud tunde järgi', 'jalad on nüüd veekindlad seest ka | kõnnin nagu peldikuputsija', 'lirts lirts, ma olen traktor', 'jalg'],
    ['parukas', 'parukas', 'parukat', 9, 'k', 'parukas', 0xe8c24a, 0xb8862a, 'Pane parukas pähe', 'eelmine omanik ei vaja seda enam', 'olen nüüd Merike raamatupidamisest | juuksed on kergemad kui mõtted', 'ära naera, ma tunnen ennast ilusana', 'pea'],
    ['loto', 'loteriipilet', 'loteriipiletit', 2, 't', 'pilet', 0xf2d23a, 0xc8332a, 'Kraabi loterii', 'üks kord elus võidab keegi teine', '', 'kraabid minu otsaesist v', 'kraabi'],
    ['karbsepiits', 'kärbsepiits', 'kärbsepiitsa', 2, 't', 'piits', 0x3a8ad0, 0xe8e8e0, 'Laksa õhku', 'detsembris on kärbsed kõik su sees', 'lõin kärbest, kärbest polnud, sain ise | laks, keegi kõrval ütles aitäh', 'AI, mis kärbes, see oli mu põsk', 'laks'],
    ['part', 'kummipart', 'kummiparti', 3, 't', 'part', 0xf5d21a, 0xe8702a, 'Pigista parti', 'kõige targem olend selles riiulis', 'piiks. ta on minuga nõus | piiks piiks, sai sõbraks', 'piiks ise', 'piiks'],
    ['kuusk', 'jõulukuusk', 'jõulukuuske', 15, 't', 'kuusk', 0x2a5a32, 0xd8332a, 'Nuusuta kuuske', 'okkad kaasa, rõõm eraldi', 'lõhnab nagu vanaema auto | okas ninas, pühad alanud', 'sa torkad mind terve puuga', 'kuusk'],
    ['lamp', 'koleda varjuga lamp', 'koledat lampi', 7, 't', 'lamp', 0x8a5a2a, 0xd88a9a, 'Lülita lamp sisse', 'seisab siin 1994. aastast, keegi ei taha', 'juhe puudub, lamp põleb südamest | läks põlema ja kohe häbenes', 'kustuta see, ma näen iseennast', 'lamp'],
    ['potsik', 'lapsepott', 'potti', 6, 'k', 'pott', 0x3ac0b0, 0xf4f2ee, 'Pane pott pähe', 'kasutatud, aga südamega', 'kiiver odavamalt, haiseb ka odavamalt | nüüd olen rüütel', 'see on pott. miks see soe on', 'pea'],
    ['prillid', 'ujumisprillid', 'ujumisprille', 4, 'k', 'prillid', 0x2a6ad0, 0x9ad8f0, 'Pane ujumisprillid ette', 'järv on jääs, aga mine küsi', 'maailm on nüüd akvaarium | silmad punnis, stiil olemas', 'ma näen su hinge, see on udune', 'nagu'],
    ['vunts', 'kunstvuntsid', 'kunstvuntse', 3, 'k', 'vunts', 0x2a1a10, 0x2a1a10, 'Pane vuntsid ette', 'kuni 1987 kanti päriselt', 'nüüd saan poest ilma dokumendita | olen onu Raivo, võlgu ei anna', 'mu ema armus just minusse', 'nagu'],
    ['kroon', 'paberkroon', 'paberkrooni', 2, 'k', 'kroon', 0xf0c22a, 0xc8332a, 'Pane kroon pähe', 'kuningriik kuni esimese vihmani', 'linn on minu, arve ka | kummardage, või ärge, ma ei pane pahaks', 'mina kuningas, sina too õlut', 'pea'],
    ['porgand', 'porgand', 'porgandit', 1, 's', 'porgand', 0xe87a1a, 0x3f8a3a, 'Söö porgand ära', 'poes ainus kes pole tablettidel', 'mullaga, vitamiinid tulevad mullast | krõks, jänes solvus', 'kas ma näen välja nagu jänes v', 3],
    ['sibul', 'sibul', 'sibulat', 1, 's', 'sibul', 0xb8642a, 0xe8d0a0, 'Hammusta sibulat', 'odav nutt, kestab kauem kui film', 'nutsin terve letiga koos | maitses nagu õun mis vihkab', 'ma ei nuta, sina nutad', 7],
    ['seep', 'majapidamisseep', 'seepi', 1, 't', 'baar', 0xc8a86a, 0x8a6a3a, 'Pese käed kuivalt', 'haiseb puhtusest, ebameeldiv', 'hõõrusin, mustus läks solvunult laiali | lakkusin proovimiseks, mull ninas', 'sa arvad et ma haisen v. haisen jah', 'seep'],
    ['hari', 'vetsuhari', 'vetsuharja', 3, 't', 'hari', 0xf0f0ea, 0x3a7ac0, 'Kammi habet harjaga', 'uus. kaupluse sõnul', 'soeng läks paika, lõhn ka | hambahari suurele inimesele', 'see käis mu näos, ma suren', 'harjab'],
    ['kaktus', 'kaktus', 'kaktust', 5, 't', 'kaktus', 0x3f8a4a, 0xc86a3a, 'Kallista kaktust', 'ainus sõber kes jääb', 'torkas, see oli aus suhe | okkad särgis nädalaks', 'see torkab mu isiklikku ala', 'torkab'],
    ['pall', 'rannapall', 'rannapalli', 4, 't', 'pall', 0xd8332a, 0xf4f2ee, 'Põrgata palli', 'suvi läks, pall jäi nutma', 'põrkas näkku, pall võitis | puhusin täis, pea läks tühjaks', 'PÕMM, otse kuklasse', 'pall'],
    ['kell', 'äratuskell', 'äratuskella', 6, 't', 'kell', 0xc0392b, 0xf4f2ee, 'Pane kell helisema', 'ainus põhjus üles mitte tõusta', 'TIRRR, kogu maja vihkab | äratasin ennast püsti seistes', 'MIS KELL ON, keda ma lõin', 'tirr'],
    ['ohupall', 'vorstikujuline õhupall', 'õhupalli', 1, 't', 'pall', 0xc83a9a, 0xf2d23a, 'Puhu õhupall täis', 'sünnipäev kellelegi keda keegi ei mäleta', 'puhusin, nägu läks sama värvi | lendas peeru häälega minema', 'see kõrvas on nagu lõppes mu lapsepõlv', 'peer'],
    ['kalosh', 'vanaema kalossid', 'kalosse', 3, 'k', 'saapad', 0x2a2a2e, 0x6a6a70, 'Pane kalossid jalga', 'vanaema käis nendega sõjas ja saunas', 'jalad on nüüd 82 aastat vanad | lohistan nagu pension tuleb', 'ma tunnen kedagi kes sees suri', 'jalg'],
    ['kauss', 'kummist kurk', 'kummikurki', 4, 't', 'kurk', 0x2a7a2a, 0x55a03a, 'Piiksuta kurki', 'mänguasi koerale, koer ei taha', 'piiks, kurk ei maitse millelegi | keegi vaatas naljakalt, piiksusin talle', 'sa piiksud mind kurgiga', 'piiks'],
    ['pann', 'malmpann', 'malmpanni', 11, 't', 'pann', 0x202024, 0x3a3a40, 'Kaalu panni käes', 'kolm põlvkonda peresid lahku ajanud', 'raske nagu reede hommik | proovisin näo peal, töötab', 'KÕMM, ma näen tähti ja ühte sinki', 'kõmm'],
    ['ahvileib', 'ahvileib', 'ahvileiba', 2, 's', 'baar', 0xc98a5a, 0x6a3a1a, 'Näri ahvileiba', 'hinnasilt on noorem kui toode', 'hammas jäi sisse, saadan järele | magus nagu vale', 'tagasi ma seda ei saa, hambad kinni', 2],
    ['kikilips', 'kikilips', 'kikilipsu', 4, 'k', 'lips', 0xc8202a, 0x1a1a1a, 'Pane kikilips ette', 'matuseks, pulmaks ja kohtuks', 'olen härra, taskus on endiselt leib | nüüd saab trahvi viisakalt', 'mul on tunne et ma pean tantsima', 'kael']
  ];
  const T5 = Object.fromEntries(TABEL.map(q => [q[0], { id: q[0], nimi: q[1], osa: q[2], hind: q[3], liik: q[4], kuju: q[5], c1: q[6], c2: q[7], nupp: q[8], vaata: q[9], ise: q[10] ? R(q[10]) : [], teine: q[11], sob: typeof q[12] == 'number' ? q[12] : 0, koht: typeof q[12] == 'string' ? q[12] : '' }])), KEY = k => 'k_' + k, K5 = k => k && k.startsWith?.('k_') ? T5[k.slice(2)] : null, MEEK = KEY('meekook');

  // friends: [what he loves, what he says, what he hates, what he says]
  const MEELDIB = {
    habe: ['verivorst', 'VERIVORST, see on proteiin ja jõulud koos', 'kama', 'see on jahu. ma ei ole kana'],
    kerb: ['kilukarp', 'kilu, mu vana sõber, tule suhu', 'seep', 'seep. kas sa tahad et ma haiseks nagu võõras'],
    euro: ['loto', 'pilet. nüüd saan rikkaks ja teen näo et ei tunne teid', 'kuusk', 'viisteist eurot puu eest. mets on tasuta, idioot'],
    vargas: ['meekook', '', 'sult', 'see väriseb rohkem kui mina hommikul. vii ära'],
    boge: ['viiner', 'viiner. arstina keelan, inimesena võtan kaks', 'karbsepiits', 'selle piitsaga löödi mind praktikal'],
    geg: ['part', 'PART. keegi lõpuks kuulab mind', 'pump', 'ei, see on minu peal juba kasutatud']
  };
  const SAAB = R('aitäh, panen põue ja unustan | mulle v. miks. mida sa tahad | okei, aga ma ei luba midagi | see on kõige ilusam asi täna, kahjuks | ema andis ka niimoodi, siis küsis raha tagasi | võtan, viskan ära kui sa ei vaata'),
    VISKA = R('lendas nagu mu tulevik | maandus, keegi ei klapita | hea vise, kehv asi | see oli aken. ei olnud. oli | jumal võtku vastu'), MAHA = R('pane siia, las keegi teine muretseb | jäi sinna, elab oma elu | nüüd on see linna oma | keegi astub peale ja küsib kelle see on'), MAAST = R('viie sekundi reegel, ammu möödas | üles võetud, keegi ei näinud | natuke asfalti küljes, maitseb paremaks | leitud asi on oma asi'),
    MEYJA = R('hea valik, halb inimene | seda pole keegi 2016. aastast ostnud | kviitungit tahad. mina ka tahan, mitte midagi ei saa | sina jälle. kas sul kodu ei ole | tagasi ei võta, isegi kui nutad | pane kotti ise, mu käed on puhkusel | kuuleb v, see on viimane ja ma ise tahtsin | selle raha eest saab juba poolik, mõtle | ma ei mõista kohut. natuke mõistan | omale v. ah soo, kingituseks, vaene kingisaaja | ilus. see on siin kõige koledam asi | maksa ja mine enne kui ma kahtlema hakkan'),
    VAENE = R('raha pole, isu on | rahakotis on ainult kviitung ja leib | võlgu ei anta, proovisin eelmine nädal | kas kivi võtate vastu'), NAPP = R('näppasid, hinnasilt jäi naerma | kadus riiulilt, tekkis varrukasse | müüja vaatas telefoni, sina vaatasid tasku | tasuta on kõik kaks korda magusam'), VAHEL = R('PANE TAGASI, ma näen su habet | see pole tasuta laud, see on pood | kaamera on katki, mina mitte | ma helistan su emale, mul on tema number | varas, ja nii kehv varas'),
    PEAS = R('võtsid peast, pea hingas | tagasi ennast, kahjuks | lõpuks jälle tavaline inetus'),
    SULT_ALX = R('MMFF MMMM MMHH | mmm nom nom MMM | MM. MMMMM. mmff | õmm nämm mmmm PUDU LENDAB'), HARDUS = R('ma armastan teid kõiki, isegi Gregi | vanaema tegi sellist. vanaema ei teinud midagi, aga oleks | see oli elu kõige ilusam neljakümne sekundi jooksul | ma ei ole kunagi olnud nii terve inimene | kui ma suren, matke mind kihtide vahele | andke andeks et ma teie rattad müüsin'),
    KERJAB = R('MA TUNNEN SEDA. üle tänava tunnen | kas see on meekook. ÄRA VALETA | anna siia, ma annan sulle oma neeru | palun. ma ei varasta kuu aega | mesi. ma haistan mett ja su hirmu | pool. ei, terve. ei ole pool variant'),
    PAKUB = [15, 30, 50], TULI = R('viimane meekook oli see. kes selle ära sõi | sina sõid meeleheaga, mina vaatasin | ma ei ole tülis, ma olen meekoogita | järgmine kord ostad kaks või sured');
  const RIID = [ // when the last cake is gone
    [['vargas', 'kas see oli viimane'], ['P', 'sa sõid selle ise'], ['vargas', 'sina oleks pidanud kaks ostma'], ['P', 'sinuga ei saa rääkida ilma koogita']],
    [['vargas', 'kus teine on'], ['P', 'polnud teist'], ['vargas', 'sa sõid teise teel ära. näen puru'], ['P', 'see on kõõm, Alx']],
    [['vargas', 'ma ei räägi sinuga'], ['P', 'hea'], ['vargas', 'ei olnud nii mõeldud. osta veel'], ['P', 'mine ise näppa']]
  ];
  const VERST = [[1, 'esimene meekook, Alx sai aktsionäriks'], [3, 'kolm meekooki, Alx lõhnab nagu mesitaru'], [7, 'nädal meekooki, veri on nüüd mee moodi'], [15, 'viisteist meekooki, arst küsis kas see on nali'], [30, 'kolmkümmend. Alx on nüüd ise meekook']];

  // ---------- models: merged coloured pieces, one material for everything
  const T = THREE; let M5 = null; const materjal = () => M5 ||= Object.assign(new T.MeshLambertMaterial({ vertexColors: true }), { userData: { yhine: 1 } });
  const O = new T.Object3D(), C = new T.Color();
  function liida(osad) { // [geometry, colour, x, y, z, rx, ry, rz, sx, sy, sz]
    const p = [], n = [], c = [];
    for (const [g0, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx] of osad) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); O.position.set(x, y, z); O.rotation.set(rx, ry, rz); O.scale.set(sx, sy, sz); O.updateMatrix(); g.applyMatrix4(O.matrix); if (col !== null) C.set(col); const P = g.attributes.position.array, N = g.attributes.normal.array, K = col === null ? g.attributes.color.array : null; for (let i = 0; i < P.length; i += 3) { p.push(P[i], P[i + 1], P[i + 2]); n.push(N[i], N[i + 1], N[i + 2]); K ? c.push(K[i], K[i + 1], K[i + 2]) : c.push(C.r, C.g, C.b); } g.dispose(); }
    const q = new T.BufferGeometry(); for (const [k, l] of [['position', p], ['normal', n], ['color', c]]) q.setAttribute(k, new T.Float32BufferAttribute(l, 3)); q.computeBoundingSphere(); return q;
  }
  const B = (w, h, d) => new T.BoxGeometry(w, h, d), Cy = (r0, r1, h, n = 8) => new T.CylinderGeometry(r0, r1, h, n), S = (r, a = 8, b = 5) => new T.SphereGeometry(r, a, b), Co = (r, h, n = 7) => new T.ConeGeometry(r, h, n), To = (r, t, n = 10) => new T.TorusGeometry(r, t, 4, n);
  const KUJUD = { // everything stands on 0, about hand size
    kook: (a, b) => [...[0, 1, 2, 3, 4, 5, 6].map(i => [B(.17, .016, .12), i % 2 ? b : a, 0, .008 + i * .016, 0]), [B(.174, .014, .124), 0x8a5a24, 0, .119, 0], [S(.012), 0xf6d27a, 0, .132, 0]],
    baar: (a, b) => [[B(.14, .045, .05), a, 0, .023, 0], [B(.07, .048, .053), b, .045, .023, 0]],
    vorst: (a, b) => [[Cy(.028, .028, .18), a, 0, .03, 0, 0, 0, PI / 2], [S(.028), a, .09, .03, 0], [S(.028), a, -.09, .03, 0], [Cy(.006, .006, .03, 4), b, .12, .03, 0, 0, 0, PI / 2]],
    karp: (a, b) => [[Cy(.075, .075, .035, 10), a, 0, .018, 0, 0, 0, 0, 1.2, 1, .8], [Cy(.062, .062, .004, 10), b, 0, .038, 0, 0, 0, 0, 1.2, 1, .8], [B(.06, .003, .015), 0xc8ccd0, 0, .042, 0]],
    kauss: (a, b) => [[Cy(.09, .06, .04, 10), 0xe8e8e2, 0, .02, 0], [Cy(.072, .08, .045, 10), a, 0, .06, 0], [S(.014), 0xe87a1a, .025, .083, .01], [S(.02), b, -.02, .08, -.015], [S(.01), 0x3f8a3a, .01, .083, -.035]],
    kurk: (a, b) => [[S(.035), a, 0, .035, 0, 0, 0, 0, 2.6, 1, 1], [S(.008, 5, 4), b, .03, .068, 0], [S(.008, 5, 4), b, -.035, .065, .012], [S(.008, 5, 4), b, 0, .048, .031]],
    kott: (a, b) => [[B(.13, .15, .06), a, 0, .075, 0], [B(.1, .03, .04), a, 0, .165, 0], [B(.09, .06, .064), b, 0, .07, 0]],
    kala: (a, b) => [[S(.04), a, 0, .042, 0, 0, 0, 0, 2.8, 1, .7], [Co(.04, .07, 4), b, -.135, .042, 0, 0, 0, -PI / 2, 1, 1, .4], [S(.008, 5, 4), 0xffffff, .07, .055, .025], [S(.004, 4, 3), 0, .072, .056, .032]],
    leib: (a, b) => [[S(.055), a, 0, .035, 0, 0, 0, 0, 1.6, .7, 1], ...[-1, 0, 1].map(i => [B(.02, .012, .085), b, i * .04, .07, 0])],
    voileib: (a, b) => [[B(.13, .025, .08), a, 0, .013, 0], [Cy(.028, .028, .012), 0xf6f2e0, -.03, .032, 0], [Cy(.012, .012, .006, 6), 0xf0b82a, -.03, .041, 0], [B(.08, .012, .018), b, .02, .032, .012, 0, .3], [B(.07, .006, .006), 0x3f8a3a, .03, .042, -.015]],
    korv: (a, b) => [[Co(.07, .12, 4), a, 0, .03, 0, PI / 2, 0, 0, 1, 1, .35], [Co(.04, .08, 4), b, 0, .045, .01, PI / 2, 0, 0, 1, 1, .2]],
    jaatis: (a, b) => [[Co(.035, .1), b, 0, .05, 0, PI], [S(.038), a, 0, .115, 0], [S(.028), 0xd85a7a, .006, .15, 0]],
    rull: (a, b) => [[Cy(.06, .06, .11, 10), a, 0, .056, 0], [Cy(.02, .02, .114, 6), 0x9a7a52, 0, .057, 0], [B(.004, .07, .07), a, .061, .045, .02], [Cy(.061, .061, .02, 10), b, 0, .056, 0]],
    pump: (a, b) => [[Cy(.035, .075, .06, 10), a, 0, .03, 0], [S(.035), a, 0, .06, 0], [Cy(.012, .012, .22, 6), b, 0, .18, 0]],
    gnoom: (a, b) => [[Cy(.05, .07, .11), b, 0, .055, 0], [S(.045), 0xeab890, 0, .145, 0], [Co(.052, .12), a, 0, .235, 0], [Co(.04, .08), 0xf4f2ee, 0, .11, .035, PI], [S(.012, 5, 4), 0xd87a6a, 0, .14, .047], [S(.006, 4, 3), 0, -.017, .158, .041], [S(.006, 4, 3), 0, .017, .158, .041]],
    saapad: (a, b) => [-1, 1].flatMap(s => [[Cy(.038, .042, .17), a, s * .05, .1, -.02], [B(.075, .05, .13), a, s * .05, .025, .015], [Cy(.041, .041, .02), b, s * .05, .18, -.02]]),
    parukas: (a, b) => [[S(.11, 10, 6), a, 0, .09, -.02, 0, 0, 0, 1.15, .75, 1.1], ...[-1, 1].map(s => [S(.06), a, s * .11, .04, -.02, 0, 0, 0, .8, 1.5, 1]), [S(.03), b, .03, .17, .04]],
    pilet: (a, b) => [[B(.11, .006, .065), a, 0, .004, 0], [B(.06, .008, .02), 0xb8bec2, .01, .006, .01], [B(.09, .008, .012), b, 0, .006, -.018]],
    piits: (a, b) => [[B(.09, .006, .1), a, 0, .004, .07], [Cy(.005, .005, .2, 4), b, 0, .006, -.08, PI / 2]],
    part: (a, b) => [[S(.055), a, 0, .048, -.01, 0, 0, 0, 1, .85, 1.25], [S(.036), a, 0, .11, .035], [Co(.018, .04, 5), b, 0, .105, .078, PI / 2], [S(.006, 4, 3), 0, -.02, .122, .064], [S(.006, 4, 3), 0, .02, .122, .064], [Co(.025, .05, 5), a, 0, .07, -.085, -PI / 2.6]],
    kuusk: (a, b) => [[Cy(.025, .03, .08, 6), 0x6a4a2a, 0, .04, 0], [Co(.17, .2), a, 0, .17, 0], [Co(.13, .18), a, 0, .28, 0], [Co(.09, .16), a, 0, .38, 0], [S(.022), b, .11, .14, .07], [S(.022), 0xf0c22a, -.08, .25, .06], [S(.022), 0x3a7ad0, .03, .34, .07], [S(.025), 0xf6e27a, 0, .47, 0]],
    lamp: (a, b) => [[Cy(.06, .07, .025), a, 0, .013, 0], [Cy(.012, .012, .2, 6), a, 0, .12, 0], [Cy(.055, .11, .12, 10), b, 0, .26, 0], [Cy(.111, .112, .015, 10), 0x6a8a3a, 0, .2, 0], [S(.03), 0xfff2a0, 0, .2, 0]],
    pott: (a, b) => [[Cy(.1, .08, .11, 10), a, 0, .056, 0], [To(.1, .013), b, 0, .11, 0, PI / 2], [To(.035, .012, 8), a, .115, .06, 0]],
    prillid: (a, b) => [...[-1, 1].flatMap(s => [[Cy(.033, .033, .025), a, s * .045, .033, 0, PI / 2], [Cy(.024, .024, .028), b, s * .045, .033, .002, PI / 2]]), [B(.03, .008, .008), a, 0, .033, 0]],
    vunts: a => [-1, 1].map(s => [S(.025), a, s * .032, .02, 0, 0, 0, s * -.35, 1.6, .7, .7]),
    kroon: (a, b) => [[Cy(.11, .11, .05, 10), a, 0, .025, 0], ...[0, 1, 2, 3, 4, 5].map(i => [Co(.03, .06, 4), a, Math.sin(i * PI / 3) * .095, .078, Math.cos(i * PI / 3) * .095]), [S(.016), b, 0, .03, .11]],
    porgand: (a, b) => [[Co(.03, .17, 7), a, 0, .032, 0, 0, 0, -PI / 2], [Co(.025, .08, 4), b, -.115, .038, 0, 0, 0, PI / 2]],
    sibul: (a, b) => [[S(.05), a, 0, .045, 0, 0, 0, 0, 1, .9, 1], [Co(.015, .05, 5), b, 0, .1, 0]],
    hari: (a, b) => [[Cy(.01, .01, .2, 6), a, 0, .15, 0], [Cy(.038, .038, .06), b, 0, .03, 0], [Cy(.042, .042, .02), a, 0, .03, 0]],
    kaktus: (a, b) => [[Cy(.055, .04, .07), b, 0, .035, 0], [Cy(.03, .03, .13), a, 0, .13, 0], [S(.03), a, 0, .195, 0], [Cy(.017, .017, .06, 6), a, .045, .14, 0, 0, 0, -PI / 2.6], [S(.012, 5, 4), 0xe85a8a, 0, .225, 0]],
    pall: (a, b) => [[S(.09, 12, 8), a, 0, .09, 0], [To(.09, .006, 14), b, 0, .09, 0], [To(.09, .006, 14), b, 0, .09, 0, PI / 2]],
    kell: (a, b) => [[Cy(.07, .07, .05, 12), a, 0, .09, 0, PI / 2], [Cy(.055, .055, .054, 12), b, 0, .09, .002, PI / 2], [B(.006, .04, .006), 0, 0, .105, .032], [B(.028, .006, .006), 0, .012, .09, .032], ...[-1, 1].flatMap(s => [[S(.028), a, s * .05, .165, 0], [B(.012, .04, .012), a, s * .04, .02, 0, 0, 0, s * .4]])],
    pann: (a, b) => [[Cy(.11, .09, .03, 12), a, 0, .016, .05], [Cy(.095, .095, .004, 12), b, 0, .032, .05], [B(.025, .018, .14), a, 0, .02, -.11]],
    lips: (a, b) => [...[-1, 1].map(s => [Co(.035, .07, 4), a, s * .038, .03, 0, 0, 0, s * PI / 2, 1, 1, .4]), [S(.016), b, 0, .03, 0]]
  };
  const geod = {}, geo = k => geod[k] ||= Object.assign(liida(KUJUD[T5[k].kuju](T5[k].c1, T5[k].c2)), { userData: { yhine: 1 } }), mudel = k => new T.Mesh(geo(k.replace(/^k_/, '')), materjal());

  const ROOMS = /^(sikupilli:prisma|jaamaturg:saal|keskturg:liha|nommeturg:saal|mustakivi:turuhall|laupood:pood|virutanav:pood|stockmann:pood|mustamaeturg|lasnaturg|szolnok)(:|$)/;

  Osa(G => {
    const { P, W, op, say, add, toast, pick, rnd, clamp } = G;
    for (const q of Object.values(T5)) G.item[KEY(q.id)] ||= { n: q.nimi, make: () => { const g = new T.Group(), m = mudel(q.id); m.position.y = q.kuju == 'kuusk' || q.kuju == 'pump' ? -.12 : .07; g.add(m); return g; } };
    const uus = () => ({ kott: [], seljas: {}, maas: [], meekooke: 0, myydud: 0, ostud: 0, napp: 0, riid: 0, lahku: 0 });
    let J = () => { const s = G.S; if (!s.kaubad?.kott) s.kaubad = { ...uus(), ...s.kaubad }; return s.kaubad; };
    let vii = {}; const jarg = (nimi, l) => { if (!l?.length) return ''; let i; do i = Math.random() * l.length | 0; while (l.length > 1 && i === vii[nimi]); vii[nimi] = i; return l[i]; };
    const eur = v => v + ' €', kaes = () => K5(G.S.hand), tubaVoti = () => { const f = P.f; return f?.r ? f.r.id + ':' + (f.r.b ? f.r.n : f.r.room) : ''; };
    const sobrad = (r = 3) => G.crew.filter(g => !g.own && !g.st && !g.peidus && g.f === P.f && g.p.distanceTo(P.p) < r).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p));
    const inimene = (r = 2) => { if (P.f) return P.f.inimesed.filter(i => i.p && i.pose != 'magab' && i.p.distanceTo(P.p) < r).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0]; return G.varu.rahvas?.lahedal?.(P.p.x, P.p.z, r)?.[0]; };
    const ytle = (i, t, s = 2.6) => !P.f && G.varu.rahvas?.ytle && !i.nimi ? G.varu.rahvas.ytle(i, t, s) : say(i, t, s);

    // ---------- carrying: hand, then the bag (8), then the boot. eelmine watches for things that left the hand by the core's own buttons: they lie on the ground
    let eelmine = null, pagasN = 0; const loePagas = k => (G.S.pagas || []).filter(q => q === k).length; const sea = k => { G.setHand(k); eelmine = G.S.hand; };
    const kaasas = k => G.S.hand == k || J().kott.includes(k) || (G.S.pagas || []).includes(k);
    const taskus = k => G.S.hand == k || J().kott.includes(k);
    function saa(k) { if (G.item[G.S.hand]?.jaab) return false; if (!G.S.hand) { sea(k); return true; } if (J().kott.length >= 8) return false; J().kott.push(k); return true; }
    function votaUks(k) { if (G.S.hand == k) { sea(null); return true; } const i = J().kott.indexOf(k); if (i >= 0) { J().kott.splice(i, 1); return true; } return false; }
    function kotist(i) { const l = J().kott, k = l[i]; if (!k || G.item[G.S.hand]?.jaab) return; l.splice(i, 1); const h = G.S.hand; if (h) { if (K5(h)) l.push(h); else toast(`${G.item[h]?.n || 'asi'} maas`); } sea(k); G.fx('pick'); }
    const seljasNupud = () => Object.entries(J().seljas[G.who] || {}).map(([slot, k]) => ({ label: `Võta ${G.item[k].n} maha`, fn: () => seljast(G.who, slot) }));
    const kotiLeht = () => G.vali(`Kilekott, ${J().kott.length} asja`, [...J().kott.map((k, i) => ({ label: G.item[k]?.n || k, fn: () => kotist(i) })), ...seljasNupud()]);

    // ---------- things lying around and flying
    const asjad = []; let lend = null, koristaja = '';
    function joonistaMaas() {
      const v = tubaVoti() + '|' + J().maas.map(q => q.k + q.x + q.z).join(); if (v == koristaja) return; koristaja = v; for (const m of asjad) m.removeFromParent(); asjad.length = 0;
      for (const q of J().maas) if (q.t == tubaVoti()) { const m = mudel(q.k); m.position.set(q.x, q.y, q.z); m.rotation.y = q.a; m.scale.setScalar(q.k == MEEK ? 1.2 : 1.4); G.scene.add(m); asjad.push(m); }
    }
    function maha(k, x, y, z) { const l = J().maas; l.push({ k, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, z: Math.round(z * 100) / 100, a: Math.round(rnd(0, 6) * 10) / 10, t: tubaVoti() }); while (l.length > 14) l.shift(); }
    const ees = (d = .8) => { let x = P.p.x, z = P.p.z; for (let s = d; s > 0; s -= .2) { const X = P.p.x + Math.sin(P.face) * s, Z = P.p.z + Math.cos(P.face) * s; if (!W.hits(X, P.p.y + .15, Z, .1, .2, P.f)) { x = X; z = Z; break; } } return [x, P.p.y, z]; };
    function pane(k) { if (!votaUks(k)) return; maha(k, ...ees(.7)); G.fx('hit'); const q = K5(k); say(P, q.koht == 'kuusk' ? 'jõulud. nüüd ei saa keegi enam midagi öelda' : q.koht == 'lamp' ? 'siin on nüüd valgem ja kurvem' : q.koht == 'pea' && q.id == 'pakapikk' ? 'valva siin, ära kedagi usalda' : jarg('maha', MAHA), 2.4); if (q.koht == 'lamp') G.hiljem(3, () => { const i = inimene(12) || sobrad(12)[0]; if (i) say(i, 'kes selle õuduse siia pani', 2.4); }); }
    function viska(k) {
      if (lend || !votaUks(k)) return; let d = .8; for (let s = .8; s <= 7; s += .4) { if (W.hits(P.p.x + Math.sin(P.face) * s, P.p.y + 1, P.p.z + Math.cos(P.face) * s, .1, .2, P.f)) break; d = s; }
      const x = P.p.x + Math.sin(P.face) * d, z = P.p.z + Math.cos(P.face) * d; let y = W.support(x, z, P.p.y + .8, P.f); if (!(Math.abs(y - P.p.y) < 2.5)) y = P.p.y; const m = mudel(k); m.scale.setScalar(1.4); G.scene.add(m); lend = { k, m, t: 0, x0: P.p.x, y0: P.p.y + 1.3, z0: P.p.z, x, y, z }; G.fx('hit'); say(P, jarg('viska', VISKA), 2);
    }
    function maandus() { const l = lend; lend = null; l.m.removeFromParent(); maha(l.k, l.x, l.y, l.z); const q = K5(l.k), g = [...G.crew.filter(g => !g.own && g.f === P.f), ...(P.f ? P.f.inimesed : [])].find(g => g.p && Math.hypot(g.p.x - l.x, g.p.z - l.z) < 1.2); G.fx(q.koht == 'piiks' ? 'pick' : 'hit'); if (g) { say(g, pick([q.teine, 'AI, sa debiil v', 'kes viskas. näen. sina', 'vise hea, inimene halb']), 2.6); add(20, `viskasid inimest, asjaks ${q.nimi}`); } }

    // ---------- wearing: hung on the figure of whoever it is
    const kantud = new Map(); const SLOT = { pea: m => [m.head, 0, .3, -.005, 1.45], nagu: m => [m.head, 0, .2, .175, 1.25], kael: m => [m.torso, 0, .5, .17, 1.3], jalg: m => [m.legL, 0, 0, 0, 1] };
    const eri = q => q.id == 'vunts' ? [0, .13, .165, 1.3] : q.id == 'potsik' ? [0, .4, -.01, 1.4, PI] : q.id == 'parukas' ? [0, .24, -.01, 1.35] : null;
    function riietu() {
      const s = J().seljas, vaja = new Map(); for (const id in s) for (const slot in s[id]) { const m = G.ALL[id]?.m; if (m?.head) vaja.set(id + ':' + slot, { m, k: s[id][slot], slot }); }
      for (const [key, v] of kantud) { const w = vaja.get(key); if (!w || w.k != v.k || w.m !== v.fig) { for (const o of v.o) o.removeFromParent(); kantud.delete(key); } }
      for (const [key, w] of vaja) { if (kantud.has(key)) continue; const q = K5(w.k), o = []; if (w.slot == 'jalg') { for (const jalg of [w.m.legL, w.m.legR]) { const x = jalg?.userData.k; if (!x) continue; const g = new T.Group(), a = liida([[Cy(.085, .075, .3), q.c1, 0, -.27, .0], [B(.14, .09, .24), q.c1, 0, -.42, .05], [Cy(.09, .09, .03), q.c2, 0, -.13, 0]]); g.add(new T.Mesh(a, materjal())); x.add(g); o.push(g); } } else { const [p, x, y, z, sc] = SLOT[w.slot](w.m), e = eri(q), m = mudel(w.k); m.position.set(e?.[0] ?? x, e?.[1] ?? y, e?.[2] ?? z); m.scale.setScalar(e?.[3] ?? sc); if (e?.[4]) { m.rotation.x = e[4]; } if (w.slot == 'nagu' && q.id == 'prillid') m.position.y -= .01; p?.add(m); o.push(m); } kantud.set(key, { fig: w.m, k: w.k, o }); }
    }
    function selga(id, k) { const q = K5(k), s = J().seljas[id] ||= {}; if (s[q.koht]) saa(s[q.koht]); s[q.koht] = k; riietu(); G.fx('open'); }
    function seljast(id, slot) { const s = J().seljas[id], k = s?.[slot]; if (!k) return; if (!saa(k)) return toast('käed ja kott on täis', 'bad'); delete s[slot]; riietu(); say(P, jarg('peas', PEAS), 2); }

    // ---------- eating and using by oneself
    function kaine(q) { G.S.drunk = Math.max(0, G.S.drunk - q.sob); }
    function pudi(g) { G.puff?.(new T.Vector3(g.p.x, g.p.y + 1.5, g.p.z), 8, { c: 0xc9933f, s: .04, vy: 1, sp: .7, life: .8, g: 5 }); }
    function loeMeek() {
      const n = ++J().meekooke; for (const [m, t] of VERST) if (n == m) G.hiljem(5, () => { add(50 + m * 10, t); G.fx('big'); });
      G.hiljem(11, () => { if (!kaasas(MEEK) && !J().maas.some(q => q.k == MEEK) && !G.S.lugu) tyli(); });
    }
    function tyli() { const a = G.who == 'vargas' ? P : G.ALL.vargas, b = G.who == 'vargas' ? sobrad(12)[0] : P; if (!b || G.who != 'vargas' && (!G.crew.includes(a) || a.own || a.p.distanceTo(P.p) > 15)) return; const l = RIID[J().riid++ % RIID.length]; say(a, jarg('tuli', TULI), 2.4); l.forEach(([k, t], i) => G.hiljem(2.6 + i * 2.5, () => say(k == 'vargas' ? a : b, t, 2.4))); }
    function alxSoob(g, m) { // the whole cake, in one go, then full-mouth talk, then tears
      const a = g || P; if (g) { const x = mudel(MEEK); x.position.set(0, -.08, .05); g.m.hand.add(x); g.joob = { m: x, t: 1.6 }; } G.fx('kroox'); say(a, jarg('mmf', SULT_ALX), 2.4); pudi(a); G.hiljem(1, () => pudi(a)); G.hiljem(2.7, () => { say(a, pick(['mmf on fee mee vä MMFF', 'ära rääfi minuga, ma fööm', 'pfäris heafööjad teevad feda']), 2.4); pudi(a); }); G.hiljem(5.4, () => { say(a, jarg('hard', HARDUS), 3); G.fx('heart'); }); G.hiljem(9, () => G.varu.pihku?.saia?.(pick(['soob', 'kus']))); toast('Alx sõi terve meekoogi ühe suutäiega', 'huge'); loeMeek(); }
    function soo(k) {
      const q = K5(k); if (!votaUks(k)) return; kaine(q);
      if (k == MEEK && G.who == 'vargas') return alxSoob(null);
      G.fx(q.sob > 5 ? 'kroox' : 'gulp'); if (G.who != 'vargas' || !G.varu.pihku?.saia?.('soob')) say(P, jarg('ise' + k, q.ise), 2.4); if (G.who != 'vargas' && k != MEEK) G.hiljem(2.6, () => G.varu.pihku?.saia?.('kus', .6)); add(30 + q.hind * 5, `sõid ära: ${q.nimi}`); if (k == MEEK) { const a = G.ALL.vargas; if (G.crew.includes(a) && !a.own && a.p.distanceTo(P.p) < 20) G.hiljem(2.6, () => say(a, pick(['sa sõid MINU koogi', 'ma nägin. ma ei unusta', 'sul on mesi suu ümber, reetur']), 2.6)); }
    }
    const LOTO = [[.5, 0, 'kraapisid, all oli kiri: ei'], [.2, 2, 'võitsid pileti hinna tagasi, elu võit'], [.12, 5, 'viis eurot, Kak hakkas juba küsima'], [.04, 40, 'NELIKEND EUROT, mine peitu'], [.07, -1, 'võitsid meekoogi. loterii teab midagi'], [.07, -2, 'võitsid piletil teise pileti']];
    function kraabi(k) { if (!votaUks(k)) return; G.fx('pick'); let r = Math.random(), v = LOTO[0]; for (const q of LOTO) if ((r -= q[0]) < 0) { v = q; break; } const [, s, t] = v; toast(t, s ? 'huge' : 'bad'); if (s > 0) { G.eur = G.S.eur + s; G.fx('cash'); } else if (s == -1) saa(MEEK); else if (s == -2) saa(k); add(10, 'kraapisid lootust'); }
    function kasutaIse(k) { const q = K5(k); if (q.liik == 's') return soo(k); if (q.liik == 'k') { if (votaUks(k)) { selga(G.who, k); say(P, jarg('ise' + k, q.ise), 2.6); add(25, `panid selga: ${q.nimi}`); } return; } if (q.id == 'loto') return kraabi(k); G.fx(q.koht == 'kõmm' || q.koht == 'laks' ? 'hit' : q.koht == 'peer' ? 'kroox' : 'pick'); say(P, jarg('ise' + k, q.ise), 2.6); }

    // ---------- to somebody: a friend or a person
    function anna(g, k) {
      const q = K5(k), M = MEELDIB[g.id]; if (g.joob) return;
      if (g.id == 'vargas' && k == MEEK) { if (!votaUks(k)) return; alxSoob(g); add(100, 'andsid Alxile meekoogi'); return; }
      if (M && M[2] == q.id) { say(g, M[3], 3); G.fx('swear'); G.hiljem(2, () => say(P, 'okei okei, võtan tagasi', 2)); return; }
      if (!votaUks(k)) return; add(40, `andsid ${KELE[g.id]}: ${q.nimi}`); if (M && M[0] == q.id) { say(g, M[1], 3); G.cheer?.(g); G.fx('big'); } else if (g.id == 'vargas' && q.liik == 's' && G.varu.pihku?.saia) { G.varu.pihku.saia('saab'); G.hiljem(3.4, () => G.varu.pihku.saia('soob')); } else say(g, pick([jarg('saab', SAAB), q.teine]), 2.8);
      if (q.liik == 'k') selga(g.id, k); else if (q.liik == 's') { const x = mudel(k); x.position.set(0, -.08, .05); g.m.hand.add(x); g.joob = { m: x, t: 1.6 }; G.fx('gulp'); pudi(g); }
    }
    function kasutaPeal(i, k, soq) { // on a friend or a stranger
      const q = K5(k); G.fx(q.koht == 'kõmm' || q.koht == 'laks' || q.koht == 'pall' ? 'hit' : q.koht == 'tirr' ? 'clank' : 'pick'); const t = q.liik == 's' ? pick(['ei taha, söö ise', 'võõrast suhu ei pista. ega tuttavast', 'mis see on. vii minema']) : q.teine; soq ? say(i, t, 2.8) : ytle(i, t, 2.8); add(20, q.liik == 's' ? 'toppisid võõrale süüa' : `${q.nimi} läks käiku`); if (q.koht == 'muumia') votaUks(k);
    }
    function muud(k) {
      const q = K5(k); if (!q) return; const l = [], f = sobrad(3.2)[0], i = inimene(2.2);
      if ((q.liik != 's' || !f) && !(k == MEEK && G.S.lugu?.id == 'meekook')) l.push({ label: q.nupp, fn: () => kasutaIse(k) });
      if (f) l.push({ label: `Anna ${KELE[f.id]}`, fn: () => anna(f, k) }); if (f && q.liik == 't' && q.id != 'loto') l.push({ label: `Proovi ${OMA[f.id]} peal`, fn: () => kasutaPeal(f, k, 1) });
      if (i) l.push({ label: q.liik == 's' ? 'Paku võõrale' : 'Proovi võõra peal', fn: () => kasutaPeal(i, k) });
      l.push({ label: 'Viska minema', fn: () => viska(k) }, { label: 'Pane siia maha', fn: () => pane(k) });
      if (J().kott.length < 8) l.push({ label: 'Pane kilekotti', fn: () => { J().kott.push(k); sea(null); G.fx('pick'); } });
      if (J().kott.length) l.push({ label: `Vaata kilekotti (${J().kott.length})`, fn: kotiLeht });
      l.push(...seljasNupud());
      G.vali(q.nimi, l);
    }

    // ---------- Alx and the cake: he smells it from across the street
    let haistab = 0, kerjaT = 0;
    function alx(dt) {
      const a = G.ALL.vargas; if (G.who == 'vargas' || !G.crew.includes(a)) return;
      if (a.job?.by == 'meek') { if (!taskus(MEEK) || a.p.distanceTo(P.p) > 45 || a.f !== P.f || G.S.lugu) return G.vaba(a, 'meek'); a.job.x = P.p.x - Math.sin(P.face) * 1.1; a.job.z = P.p.z - Math.cos(P.face) * 1.1; if (a.p.distanceTo(P.p) < 2.6 && (kerjaT -= dt) < 0) { kerjaT = 5; say(a, jarg('kerjab', KERJAB), 2.6); } return; }
      if ((haistab -= dt) > 0 || a.own || a.job || a.st || G.S.lugu || P.sc || P.car || a.f !== P.f || !taskus(MEEK) || a.p.distanceTo(P.p) > 40) return; haistab = 45; kerjaT = 2; say(a, KERJAB[0], 2.6); G.fx('heart'); G.go(a, P.p.x, P.p.z, { by: 'meek', sp: 4.5, tt: 90 });
    }

    // ---------- the rack. Every shop has its own seven things, always the same ones
    const tehtud = new WeakSet(); let napp = 0;
    function valik(seeme) { const r = W.juhus(W.sona('kraam' + seeme)), l = TABEL.map(q => q[0]).filter(k => k != 'meekook').sort(() => r() - .5), food = l.filter(k => T5[k].liik == 's'), muu = l.filter(k => T5[k].liik != 's'); return [...(r() < .6 ? ['meekook'] : [food[3]]), ...food.slice(0, 3), ...muu.slice(0, 3)]; }
    const myyja = () => inimene(9);
    const myy = t => { const i = myyja(); i ? say(i, t, 2.8) : toast('kassast: ' + t); };
    function osta(k) { const q = K5(k); if (G.S.eur < q.hind) return say(P, jarg('vaene', VAENE), 2.4); if (!saa(k)) return toast('käed ja kott on täis', 'bad'); G.maksa(q.hind); J().ostud++; toast(`-${q.hind} €  ${q.nimi}`); myy(k == MEEK ? 'viimased ajad ostab seda ainult üks tüüp, sina pole tema' : jarg('myyja', MEYJA)); }
    function nappa(k) { const q = K5(k); if (Math.random() < (G.who == 'vargas' ? .15 : .35)) { G.fx('swear'); myy(jarg('vahel', VAHEL)); J().napp++; if (++napp >= 3 && P.f && !G.S.lugu && !G.siire) { napp = 0; G.hiljem(1.6, () => { if (!P.f || G.siire || P.sc) return; G.valja(); G.hiljem(.8, () => toast('visati välja, uks vabandas', 'bad')); }); } return; } if (!saa(k)) return toast('käed ja kott on täis', 'bad'); add(25, jarg('napp', NAPP)); G.fx('pick'); }
    function asjaLeht(k, riiul) { const q = K5(k); say(P, q.vaata, 3); G.vali(`${q.nimi}, ${eur(q.hind)}: ${q.vaata}`, [{ label: `Osta, ${eur(q.hind)}`, fn: () => osta(k) }, { label: 'Näppa', fn: () => nappa(k) }, { label: 'Vaata teisi', fn: () => riiuliLeht(riiul) }]); }
    const riiuliLeht = l => G.vali('Kraam, mida keegi ei vaja', l.map(k => ({ label: `Vaata: ${T5[k].nimi}, ${eur(T5[k].hind)}`, fn: () => asjaLeht(KEY(k), l) })));
    function koht(f) { // a free spot by a wall, its front into the room
      const uksed = f.uksed.length ? f.uksed : [{ x: 0, z: 0, y: 0 }], koik = [...f.uksed, ...f.trepid], r = W.juhus(W.sona('kraamk' + f.r.id + f.r.room)); let parim = null, pp = -1;
      const vaba = (x, y, z, rad) => { const [X, Z] = W.linna(f, x, z); return !W.hits(X, f.y + y + .15, Z, rad, .9, f); };
      for (let i = 0; i < 700 && pp < 2.5; i++) {
        const u = uksed[i % uksed.length], w = r() * PI * 2, d = 2 + r() * 8, x = u.x + Math.sin(w) * d, z = u.z + Math.cos(w) * d, y = W.korras(f, x, z, (u.y || 0) + .3); if (y === null || Math.abs(y - (u.y || 0)) > .6 || koik.some(q => Math.hypot(q.x - x, q.z - z) < 1.8) || f.tegud.some(q => Math.hypot(q.x - x, q.z - z) < 1.3) || !vaba(x, y, z, .3)) continue;
        for (let j = 0; j < 4; j++) { const a = j * PI / 2, s = Math.sin(a), c = Math.cos(a), ees = d => { const X = x + s * d, Z = z + c * d, g = W.korras(f, X, Z, y + .3); return g !== null && Math.abs(g - y) < .2 && vaba(X, y, Z, .3); }; if (!ees(.6) || !ees(1.1)) continue; const taga = !vaba(x - s * .55, y, z - c * .55, .15), kylg = [-.62, .62].every(k => vaba(x + c * k, y, z - s * k, .12)), p = (taga ? 2 : 0) + (kylg ? 1 : 0) + (10 - d) * .02; if (p > pp) { pp = p; parim = { x, y, z, a, kylg }; } }
      }
      return parim;
    }
    function riiulid() {
      const f = W.tuba; if (!f?.K || !f.r || tehtud.has(f)) return; tehtud.add(f); const b = f.r.b, K = f.K; if (b ? !(/^(pood|tankla|jaam)$/.test(b.k) && !f.r.n) : !ROOMS.test(f.r.id + ':' + f.r.room)) return;
      const s = koht(f); if (!s) return; const l = valik(f.r.id + ':' + (f.r.room || '')), osad = [[B(1.2, .05, .34), 0x8a6a44, 0, .42, 0], [B(1.2, .05, .34), 0x8a6a44, 0, .82, 0], [B(1.2, .05, .3), 0x8a6a44, 0, 1.2, -.02], [B(.05, 1.42, .34), 0x5a3a22, -.6, .71, 0], [B(.05, 1.42, .34), 0x5a3a22, .6, .71, 0], [B(1.2, 1.42, .03), 0x6a4a30, 0, .71, -.17], [B(1.24, .14, .06), 0xf2c832, 0, 1.49, -.14]];
      l.forEach((k, i) => { const rida = i < 3 ? 1.23 : i < 5 ? .85 : .45, u = i < 3 ? (i - 1) * .37 : i < 5 ? (i - 3.5) * .55 : (i - 5.5) * .55, q = T5[k], sc = q.kuju == 'kuusk' ? .75 : q.kuju == 'pump' ? 1 : 1.35; const g = geo(k); osad.push([g, null, u, rida, .02, 0, (i % 3 - 1) * .3, 0, sc]); });
      const m = new T.Mesh(liida(osad), materjal()); m.position.set(s.x, s.y, s.z); m.rotation.y = s.a; m.receiveShadow = true; K.g.add(m);
      const silt = K.silt?.('KRAAM', .8, .2, { bg: '#c94b3a' }); if (silt) { silt.position.set(s.x + Math.sin(s.a) * -.09, s.y + 1.7, s.z + Math.cos(s.a) * -.09); silt.rotation.y = s.a; }
      if (s.kylg) K.kastR?.(s.x, s.z, s.a, .62, .18, s.y, s.y + 1.4, null);
      K.tegu({ id: 'kraam', x: s.x + Math.sin(s.a) * .55, z: s.z + Math.cos(s.a) * .55, y: s.y, r: 1.3, on: () => G.S.mode == 'play' && !P.sc && !P.drink, label: 'Vaata kraamiriiulit', fn: () => riiuliLeht(l) });
      f.kraam = { l, s };
    }

    // ---------- the plastic bag in the left hand
    let kott = null, kottM = null; function kilekott() {
      const m = G.ALL[G.who].m, on = J().kott.length > 0 && !P.car; if (!kott) kott = new T.Mesh(liida([[S(.14, 8, 6), 0xf0f0ea, 0, -.14, 0, 0, 0, 0, 1, .95, .7], [To(.055, .006), 0xf0f0ea, 0, .0, 0], [B(.09, .07, .2), 0xf2c832, 0, -.13, 0]]), materjal()); if (kottM !== m.armL) { kottM = m.armL; m.armL.userData.k.add(kott); kott.position.set(0, -.37, .02); } kott.visible = on;
    }

    const api = { tabel: T5, anna: k => saa(k.startsWith('k_') ? k : KEY(k)), on: k => kaasas(k.startsWith('k_') ? k : KEY(k)), votaUks: k => votaUks(k.startsWith('k_') ? k : KEY(k)), mudel: k => T5[k.replace(/^k_/, '')] ? mudel(k) : null /* not one of these goods */, soob: g => alxSoob(g), kerjab: () => jarg('kerjab', KERJAB), loe: loeMeek };
    G.varu.kaubad = api; (G.varu.kotid ||= {}).kraam = { n: () => J().kott.length, ava: kotiLeht, nimi: 'Kilekott' };
    const reis = () => { eelmine = G.S.hand; pagasN = loePagas(G.S.hand); koristaja = ''; lend?.m.removeFromParent(); lend = null; napp = 0; haistab = 4; for (const v of kantud.values()) for (const o of v.o) o.removeFromParent(); kantud.clear(); };
    let t5 = 0;
    return {
      id: 'kaubad', seesKa: 1, fresh: uus, start() { reis(); }, cont() { J(); reis(); },
      tick(dt) {
        J(); const S = G.S;
        // a thing that left the hand by the core's own button lies on the ground; one that went to the boot does not
        const h = S.hand; if (h !== eelmine) { if (K5(eelmine) && loePagas(eelmine) <= pagasN && !P.drink && !S.lugu) maha(eelmine, ...ees(.6)); eelmine = h; } pagasN = K5(h) ? loePagas(h) : 0;
        riiulid(); if (lend) { const l = lend; l.t += dt * 1.8; const k = Math.min(1, l.t); l.m.position.set(l.x0 + (l.x - l.x0) * k, l.y0 + (l.y - l.y0) * k + Math.sin(k * PI) * .9, l.z0 + (l.z - l.z0) * k); l.m.rotation.set(k * 9, k * 4, 0); if (k >= 1) maandus(); }
        if ((t5 -= dt) < 0) { t5 = .35; riietu(); joonistaMaas(); kilekott(); } alx(dt);
      },
      opts(o) {
        if (P.sc || P.car || P.drink) return; const k = G.S.hand, q = K5(k), l = J().kott, n0 = o.length;
        const a = G.ALL.vargas; if (G.who != 'vargas' && !G.S.lugu && taskus(MEEK) && G.crew.includes(a) && !a.own && a.f === P.f && a.p.distanceTo(P.p) < 3) { o.push(op('meek', 'Anna Alxile meekook', () => anna(a, MEEK))); const h = PAKUB[J().myydud]; if (h) o.push(op('meekraha', `Müü Alxile, ${h} €`, () => { if (!votaUks(MEEK)) return; J().myydud++; G.eur = G.S.eur + h; G.fx('cash'); say(a, pick(['võta kõik, mul pole nagunii elu', 'see oli rendiraha. vahet pole', 'kelle raha see on. enam mitte minu']), 2.8); G.hiljem(1.2, () => alxSoob(a)); })); }
        if (q) { const f = sobrad(2.4)[0], M = f && MEELDIB[f.id]; if (M && M[0] == q.id && k != MEEK) o.push(op('kraam_anna', `Anna ${KELE[f.id]} ${q.osa}`, () => anna(f, k))); else if (!(k == MEEK && G.S.lugu?.id == 'meekook')) o.push(op('kraam_ise', q.nupp, () => kasutaIse(k))); /* in Alx's story only the story's own button eats it */ o.push(op('kraam_muu', 'Asjaga veel', () => muud(k))); }
        const s = J().seljas[G.who]; if (!q && s && Object.keys(s).length && !l.length) o.push(op('kraam_seljast', `Võta ${G.item[Object.values(s)[0]].n} maha`, () => seljast(G.who, Object.keys(s)[0])));
        const m = J().maas.findIndex(q => q.t == tubaVoti() && Math.hypot(q.x - P.p.x, q.z - P.p.z) < 1.1 && Math.abs(q.y - P.p.y) < 1.2); if (m >= 0 && !q) { const x = J().maas[m]; o.push(op('kraam_yles', `Võta ${G.item[x.k].n} üles`, () => { if (!saa(x.k)) return toast('käed ja kott on täis', 'bad'); J().maas.splice(m, 1); G.fx('pick'); say(P, jarg('maast', MAAST), 2.2); })); }
        // the boot: what is in the hand or the whole bag
        if ((q || l.length) && !G.car.oma && G.S.pagas && !G.S.lugu) { const b = G.loc(0, -2.5); if (Math.hypot(b.x - P.p.x, b.z - P.p.z) < 1.6 && G.S.pagas.length < 20) o.push(op('kraam_pagas', l.length ? 'Tõsta kott pagasnikusse' : 'Pane pagasnikusse', () => { const x = l.splice(0); if (q) { x.push(k); sea(null); } G.S.pagas.push(...x); G.fx('hit'); say(P, pick(['pagasnik neelas ja ei küsinud midagi', 'seal see jääb kevadeni', 'Greg saab nüüd süüa']), 2.2); })); }
        for (let i = n0; i < o.length; i++) o[i].taga = 1;
      }
    };
  });
}
