// Buttons of the places m..z that only said a line now do something too. A table by place and action (its id, or its label) names small effects:
// a pose, a thing in the hand, something thrown, falling, flying, spinning, a lamp, somebody near reacting. Nothing here changes a place file or a text.
{
  const T2 = {
    maakri: { leida: 'viska:munt inim', jurist: 'inim prop:paber', eeter: 'kone lend:paber inim' },
    maarjamae: { lamav: 'lykka h:clank tolm', au: 'au inim', fond: 'viska:munt', kama: 'joo:kama', roosa: 'hyppa tantsi', kotkas: 'karju lend:lind', tants: 'tantsi noot lamp:88aaff', kohv: 'joo:kohv', vein: 'joo:pits', port: 'vaata lamp:ffd27a', gramm: 'keera poorle:plaat noot h:accordion', jarj: 'kone inim', vitr: 'vaata lamp:fff0c0', saabas: 'vota:saabas', tel: 'prop:toru h:ring', maal: 'vaata lamp:ffd27a', raadio: 'keera lamp:66ff99 noot h:susin', tool: 'kyykk tolm h:trip', film: 'lamp:ddeeff vaata', pop: 'vota:popkorn', karju: 'karju lamp:ddeeff inim', vaade: 'vaata prop:binokkel' },
    magistral: { m_kuusk: 'viska:munt kuku:kuusk inim', m_king: 'kum prop:king h:step', m_kirb: 'vota:nipsasi inim', m_apt: 'vota:tablett' },
    maneez: { mz_vaht: 'loom:hobu h:step', mz_kiiver: 'prop:kiiver kaed', mz_peegel: 'vaata loom:hobu h:horn' },
    margareeta: { ankur: 'kyykk tous:ankur h:clank', leiud: 'vota:saabas', vaade: 'prop:pikksilm lend:lind', vaadeo: 'vaata lend:lind' },
    mektory: { 'Tee mootorihäält': 'keeruta udu:999999 h:horn', 'Uuri klaaskaste': 'vaata lamp:66ccff poorle:satelliit' },
    mereakadeemia: { rool: 'keera poorle:rool h:crank', kapten: 'au inim', laev: 'vaata tous:laevuke', kell: 'katsu poorle:kell h:ring', jahu: 'joo:tops', aka_kysi: 'vaata lamp:ffd27a noot', aka_solm: 'prop:koys keera', teleskoop: 'prop:pikksilm', 'Vasta: ': 'inim' },
    miiduranna: { kilu: 'vota:kilu', tostuk: 'keera tous:kast udu:777777 h:crank', signaal: 'katsu udu:dddddd h:horn lend:lind', kala: 'kum loom:kala vesi', ots: 'viipa tous:lipp h:horn' },
    mustakivi: { mesi: 'soo:mesi lend:mesilane', mosaiik: 'katsu lamp:ffd27a', kaal: 'hyppa poorle:kell h:clank' },
    mustamaekeskus: { 'Karju ekraanile': 'karju lamp:ddeeff inim', 'Küsi Galinalt kotti': 'vota:kott inim' },
    naitused: { kopp: 'ripu udu:888888 h:crank', plekk: 'kum vota:plekk h:clank', lomp: 'hyppa vesi h:splash', mess: 'kone inim lend:paber', kaja: 'karju noot', kal: 'vaata lend:paber' },
    neitsitorn: { neitsi: 'kael lend:lind inim' },
    niguliste: { pilet: 'vota:paber', jalg: 'vaata lamp:ffb050', toru: 'prop:pikksilm', toru2: 'prop:pikksilm lend:lind' },
    nommeturg: { rodu: 'karju inim kuku:kartul' },
    nurmenuku: { tingi: 'kone inim viska:munt', sai: 'katsu kuku:sai', vahele: 'lykka inim', sylt: 'vota:sylt', kaal: 'katsu poorle:kell h:clank', nipp: 'inim kone' },
    oismae: { plaan: 'vaata lamp:ff5544', eksija: 'viipa inim', kala: 'prop:ong kuku:saabas vesi', poid: 'viska:poi loom:part vesi' },
    oismaekool: { puhver: 'kone inim', mantlid: 'kum vota:nats', vasta: 'kael prop:kriit inim', spikker: 'prop:paber kum' },
    oismaetorn: { vanem: 'inim', antenn: 'keera poorle:antenn lamp:cccccc h:susin', pyksid: 'kum prop:pyksid loom:kass' },
    oleviste: { kyynal: 'siruta lamp:ffb050 h:coin', piibel: 'prop:raamat lend:paber', hing: 'kum udu:ffffff h:brrr', loe: 'hyppa h:step', yles: 'kael lend:lind' },
    olympiasadam: { kapten: 'inim tous:lipp udu:ddddee', binokkel: 'prop:binokkel', puri: 'keeruta lend:puri' },
    paadilaenutus: { laena: 'keera kuku:paat vesi h:splash', pysti: 'hyppa vesi h:splash', ong: 'kyykk viska:kivi loom:kala vesi', part: 'viska:sai loom:part vesi', vest: 'prop:vest keeruta', leping: 'prop:paber', kaebus: 'kone prop:paber inim', teated: 'siruta lend:paber' },
    paljassaare: { hinga: 'kael udu:ffffff', kivi: 'viska:kivi vesi', uju: 'jalg vesi h:splash', vagun: 'katsu h:horn udu:999999', mikro: 'vaata lamp:66ff99', vaata: 'prop:pikksilm lend:lind', sylg: 'kum viska:syl vesi' },
    patarei: { 'Vaata merd': 'vaata lend:lind vesi' },
    peetrimaja: { pm_kaart: 'vaata prop:paber', pm_film: 'lamp:ddeeff vaata inim', pm_toru: 'prop:pikksilm', pm_hiir: 'kyykk loom:hiir' },
    pelguranna: { fono: 'katsu lamp:66ff99 h:ring', vanad: 'inim', ping: 'viska:pall h:hit kum', vaip: 'ripu tolm h:hit', sool: 'vota:sool inim', vaade: 'vaata lend:lind', jarjek: 'lykka inim h:hit' },
    perroonid: { roobas: 'pikali lamp:ffee88 h:horn' },
    pikkjalg: { lonka: 'jalg hyppa h:step' },
    pirita: { vait: 'au lamp:ffb050', viin: 'joo:pits inim', vaata: 'vaata lend:lind vesi' },
    pirita_rand: { flirt: 'viipa lend:lind vesi', vets: 'inim viipa', kell: 'kone inim' },
    pirita_top: { enn: 'inim vota:voti', olut: 'viska:munt inim' },
    president: { auto: 'keera noot h:horn', pr_raamat: 'kum prop:kriit h:pick', pr_volikiri: 'au vota:paber', pr_kone: 'kone noot h:cheer inim' },
    priisle: { soov: 'kael viska:munt lamp:ffee88' },
    puuvill: { graf: 'vaata udu:ff66aa', hind: 'kone inim', makett: 'vaata kuku:klots', pott: 'kyykk vesi h:susin', osta: 'kone viska:munt inim', vaata: 'vaata lend:lind' },
    radisson: { naer: 'kone inim', karju: 'karju lend:lind' },
    raekoda: { kaal: 'hyppa poorle:kell h:clank', vaip: 'vaata tolm', toomas: 'kael kone poorle:kukk', tool: 'kyykk hyppa h:karje', tunnista: 'kyykk lamp:ff5544 h:clank', kurk: 'siruta vota:kurk h:splash', 'Hüüa Toomasele': 'karju lend:lind', vaata: 'vaata lend:lind' },
    revalsport: { aur: 'kum udu:eeeeee h:susin' },
    ringspaa: { oota: 'inim viipa', ahv: 'loom:ahv kone', viht: 'vota:viht inim', lobi: 'kone inim udu:eeeeee' },
    rocca: { auk: 'kum kuku:kivi', roopa: 'karju lend:lind h:tuut', parkla: 'viska:munt h:coin', pyksid: 'kyykk hyppa prop:pyksid', papagoi: 'loom:papagoi noot', kala: 'vaata loom:kala vesi', prisma: 'viipa inim' },
    roostikutorn: { vaikus: 'kyykk lend:lind' },
    rotermann: { juust: 'soo:juust', tark: 'kone inim', kiida: 'katsu tolm', porand: 'kum soo:saia', spoil: 'kone inim h:swear', karju: 'karju inim', vesi: 'joo:tops' },
    salme: { kone: 'kone lend:lind inim noot', jope: 'vota:paber inim', sufler: 'kyykk kone inim' },
    schnelli: { ong: 'prop:ong viska:kivi vesi' },
    seb: { elvi: 'inim lamp:66ff99', roov: 'kaed inim lamp:ff5544 h:tuut' },
    sikupilli: { lihunik: 'inim vota:vorst', prillid: 'vaata lamp:fff0c0', kaste: 'vota:kaste' },
    solaris: { lill: 'vota:lill', kartul: 'soo:kartul', pasta: 'soo:pasta', lopp: 'inim', hyya: 'karju lend:lind', 'Karju kinos': 'karju lamp:ddeeff inim' },
    staadion: { st_tonu: 'inim kone', st_kone: 'kone noot inim h:cheer', st_telekas: 'karju lamp:88ff88 inim' },
    stockmann: { vahk: 'kum loom:vahk vesi' },
    stroomi: { ujuma: 'hyppa vesi keeruta h:splash', jaatis: 'soo:jaatis', part: 'kyykk loom:part vesi', valve: 'vota:tops inim', maga: 'lykka inim', kaeva: 'kyykk tolm kuku:kivi h:step', liug: 'kyykk hyppa vesi h:swing', kahur: 'siruta viska:kivi udu:888888 h:smash', rool: 'keera poorle:rool h:crank', kaart: 'prop:paber', vaade: 'vaata lend:lind' },
    suurhall: { katusekiri: 'kael lend:lind', laine: 'kaed hyppa inim h:cheer', huuda: 'karju noot inim' },
    suurtoll: { nimi: 'vaata tous:laevuke', jaa: 'au karju inim h:horn', raud: 'viska:plekk h:clank inim' },
    taanikuninga: { mandel: 'soo:mandel', vibu: 'kum viska:nool', legend: 'prop:paber tous:lipp', hein: 'kum tolm h:karje' },
    taltech: { 'Piilu Juuliuse raamatusse': 'prop:raamat lend:paber', 'Kummarda akadeemikutele': 'kum', 'Loe kuulutusi': 'siruta lend:paber', 'Vaata mosaiiki': 'vaata lamp:ffd27a', 'Vaata loenguplaani': 'vaata lamp:66ccff', 'Pea kõne': 'kone noot inim', 'Esita avaldus': 'vota:paber inim h:hit' },
    teletorn: { foto: 'vaata lamp:fff0c0', trepp: 'hyppa jalg h:step', tulnukas: 'viipa loom:tulnukas lamp:66ff99', eti: 'siruta loom:tulnukas noot', kriit: 'prop:kriit siruta tolm', esine: 'kone noot h:cheer', maja: 'prop:binokkel', peegel: 'vaata lamp:ffffff', kuulid: 'siruta tolm', kaesid: 'kael poorle:pall h:clank' },
    toomkirik: { vapp: 'vaata lamp:ffd27a', sylita: 'kum viska:syl tous:vari', karju: 'karju lend:lind' },
    toompea: { l03plakat: 'kaed karju inim', l03vile: 'kone inim h:ring', l03peenar: 'kum vota:lill', l03puhka: 'pikali lend:liblikas', l03kone: 'kone noot h:cheer lend:lind', l03sylg: 'kum viska:syl', l03vaade: 'prop:pikksilm lend:lind', l03karju: 'karju lend:lind', l03nagi: 'siruta soo:kotlet', l03vahu: 'joo:vahuvein', l03kaelus: 'siruta inim', l03intekas: 'prop:mikker lamp:ffffff', l03sona: 'kone noot inim', r1kartul: 'vota:kartul', l03luu: 'inim loom:luu', l03supp: 'soo:pasta', l03karb: 'soo:kotlet', l03kali: 'joo:tops' },
    torjakodu: { nari: 'kyykk loom:koer' },
    torjakontor: { karju: 'karju lend:lind' },
    tornimae: { takso: 'viipa inim h:tuut', pulm: 'kone inim', aken: 'prop:binokkel', toru: 'prop:pikksilm', kosi: 'kone inim lend:liblikas' },
    trammidepoo: { konid: 'inim h:ring', lauk: 'kum vota:nipsasi', kuuluta: 'prop:mikker noot h:ring' },
    troopikamaja: { tr_aken: 'kum loom:ahv', telefon: 'prop:telefon loom:ahv', kalad: 'kone loom:kala vesi' },
    vabaduse: { kohv: 'joo:kohv', tuhi: 'karju lend:lind', tolm: 'siruta prop:kriit tolm' },
    vanakalamaja: {},
    viimsi: { pass: 'vota:paber inim', toll: 'viska:munt h:coin lamp:66ff99', hekk: 'siruta vota:oks tolm h:trip', robot: 'jalg h:clank kuku:klots lamp:ff5544', samm: 'jalg lamp:ff5544 h:tuut', tall: 'kone inim', puur: 'kyykk h:clank kuku:klots' },
    virukeskus: { kuju: 'vaata lend:lind', katki: 'kum jalg', puhka: 'kum udu:ffffff h:kroox', tabloo: 'vaata lamp:ffaa33' },
    viruvaljak: { loosung: 'kaed karju inim', kell: 'kael poorle:kell h:ring' },
    volta: { tahed: 'siruta kuku:taht h:clank', aken: 'kum lamp:ffd27a', hind: 'kone inim' },
    yhikas: { 'Karju rändrahnudele': 'karju lend:lind', 'Otsi oma teist sokki': 'kum vota:sokk' },
    ylemiste: { auto: 'viipa lamp:ffaa33 h:tuut' },
    ylemistecity: { 'Küsi külalise kaarti': 'vota:paber inim', vanake: 'kone katsu loom:puuvana', katus: 'viipa lend:lennuk' },
    ylemistejaam: { sein: 'siruta tolm', plaan: 'vaata prop:paber', tabloo: 'vaata lamp:ffaa33', millal: 'inim kone', ylalt: 'prop:pikksilm lend:lind', soidu: 'vaata lamp:ffaa33 h:ring' },
    ylemistejarv: { auk: 'kum loom:part vesi' },
  };

  Osa(G => {
    const { T, mat, mesh, scene, P, W, wrap, ALL } = G, V = () => new T.Vector3();
    const geo = {}, G0 = (k, f) => geo[k] || (geo[k] = f());
    const box = (w, h, d) => G0(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d)), cyl = (r0, r1, h, n = 8) => G0(`c${r0},${r1},${h},${n}`, () => new T.CylinderGeometry(r0, r1, h, n)), ball = r => G0('s' + r, () => new T.SphereGeometry(r, 8, 6)), ring = (r, t) => G0(`r${r},${t}`, () => new T.TorusGeometry(r, t, 5, 16));
    const lit = {}, hele = c => lit[c] || (lit[c] = new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .85 }));
    // a thing out of a few simple parts: [geometry, colour, x, y, z, rx, ry, rz]
    const asi = l => { const g = new T.Group(); for (const [q, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of l) mesh(q, typeof c == 'number' ? mat(c) : c, x, y, z, g).rotation.set(rx, ry, rz); return g; };
    const loom = (keha, pea, nina, r = .13) => [[ball(r), keha, 0, r, 0], [ball(r * .65), pea, 0, r * 2.1, r * .8], [box(r * .4, r * .25, r * .6), nina, 0, r * 2, r * 1.6], [ball(.018), 0x111111, r * .28, r * 2.3, r * 1.35], [ball(.018), 0x111111, -r * .28, r * 2.3, r * 1.35]];
    const A = {
      munt: () => [[cyl(.05, .05, .015), 0xf0c84a, 0, 0, 0, 1.57]], kivi: () => [[ball(.07), 0x77736c]], syl: () => [[ball(.025), 0xdfeef2]], pall: () => [[ball(.05), 0xf4f4f0]], nool: () => [[cyl(.012, .012, .6), 0x8a6a42, 0, 0, 0, 1.57], [cyl(0, .04, .1), 0x555a60, 0, 0, .33, 1.57]],
      sai: () => [[box(.16, .09, .1), 0xd9a95c]], kartul: () => [[ball(.065), 0xb98d55]], saabas: () => [[box(.11, .24, .13), 0x4a3524, 0, .05], [box(.11, .08, .24), 0x4a3524, 0, -.06, .06]], poi: () => [[ring(.16, .05), 0xe0442e, 0, 0, 0, 1.57]], plekk: () => [[box(.22, .03, .16), 0x8a8f96, 0, 0, 0, .3, .5], [box(.1, .12, .02), 0x9a5a3a, .05, .03]],
      kuusk: () => [[cyl(0, .28, .5), 0x2e6a3a, 0, .3], [cyl(0, .2, .4), 0x3a7c46, 0, .55], [cyl(.05, .05, .14), 0x6a4a2a]], klots: () => [[box(.14, .14, .14), 0xc8c2b6]], taht: () => [[ring(.14, .04), 0x2a6fd0], [box(.04, .1, .04), 0x2a6fd0, 0, .2]], paat: () => [[box(.5, .16, 1), 0x9a5a34], [box(.38, .04, .2), 0xd8c59a, 0, .1]],
      kuk: () => [], kukk: () => [[box(.3, .18, .04), 0xf0c84a], [cyl(0, .06, .14), 0xd8402e, .14, .15], [cyl(.012, .012, .3), 0x444444, 0, -.2]], rool: () => [[ring(.24, .03), 0x7a4a26], [box(.48, .03, .03), 0x7a4a26], [box(.03, .48, .03), 0x7a4a26]], plaat: () => [[cyl(.2, .2, .015, 16), 0x151515, 0, 0, 0, 1.57], [cyl(.06, .06, .02), 0xd8402e, 0, 0, 0, 1.57], [box(.02, .14, .02), 0xeeeeee, .08, .05, .02]],
      kell: () => [[cyl(.2, .2, .04, 16), 0xf2efe6, 0, 0, 0, 1.57], [box(.025, .17, .02), 0x222222, 0, .08, .035]], antenn: () => [[cyl(.012, .012, .5), 0xb8bcc0], [box(.4, .015, .015), 0xb8bcc0, 0, .2], [box(.3, .015, .015), 0xb8bcc0, 0, .08]], satelliit: () => [[box(.12, .12, .12), 0xd0b060], [box(.22, .09, .01), 0x2a4a9a, .18], [box(.22, .09, .01), 0x2a4a9a, -.18]],
      ankur: () => [[cyl(.03, .03, .5), 0x3a3f46], [box(.3, .04, .04), 0x3a3f46, 0, .18], [ring(.18, .03), 0x3a3f46, 0, -.12, 0, 0, 0, 3.14]], laevuke: () => [[box(.12, .08, .4), 0x8a3a2a], [box(.02, .3, .02), 0x6a4a2a, 0, .18], [box(.2, .16, .01), 0xf2efe6, 0, .22]], kast: () => [[box(.34, .26, .34), 0xb98d55], [box(.36, .03, .36), 0x7a5a32]], lipp: () => [[cyl(.012, .012, .8), 0x888888], [box(.34, .22, .01), 0xd8402e, .18, .28]], vari: () => [[cyl(0, .4, .18, 10), 0x2a2a30, 0, .3], [cyl(.012, .012, .55), 0x666666]],
      puri: () => [[box(.4, .5, .01), 0xf2efe6]], paber: () => [[box(.15, .2, .006), 0xf6f3ea]], lind: () => [[ball(.05), 0xf2f2f2], [box(.3, .012, .08), 0xc8ccd0]], mesilane: () => [[ball(.028), 0xf0c020], [box(.07, .008, .03), 0xffffff, 0, .02]], liblikas: () => [[box(.1, .008, .07), 0xf08030], [box(.012, .014, .08), 0x222222]], lennuk: () => [[box(.08, .08, .5), 0xe8e8ee], [box(.55, .02, .1), 0x3a6ab0]],
      hobu: () => [[box(.16, .42, .18), 0x8a5a30, 0, .2, 0, -.5], [box(.15, .16, .34), 0x8a5a30, 0, .42, .18, .35], [box(.04, .1, .03), 0x8a5a30, .05, .55, .06], [box(.04, .1, .03), 0x8a5a30, -.05, .55, .06], [box(.03, .4, .08), 0x2a1a10, 0, .26, -.11, -.5], [ball(.022), 0x111111, .08, .47, .18]],
      kala: () => [[ball(.09), 0x8aa4b8], [box(.02, .13, .1), 0x6a8498, 0, 0, -.12], [ball(.016), 0x111111, .075, .02, .05]], part: () => loom(0x8a6a48, 0x2e6a48, 0xf0a020), hiir: () => [...loom(0x9a9a9e, 0x9a9a9e, 0xf0b0b0, .06), [cyl(.006, .006, .14), 0xf0b0b0, 0, .03, -.11, 1.57]], kass: () => [...loom(0x555055, 0x555055, 0xf0b0b0), [cyl(0, .035, .07), 0x555055, .05, .39, .1], [cyl(0, .035, .07), 0x555055, -.05, .39, .1]],
      koer: () => [...loom(0xf2ead8, 0xb86a30, 0x222222), [box(.04, .12, .06), 0xb86a30, .1, .25, .1], [box(.04, .12, .06), 0xb86a30, -.1, .25, .1]], ahv: () => [...loom(0x6a4a30, 0x6a4a30, 0xd0a878), [ball(.04), 0xd0a878, .1, .3, .1], [ball(.04), 0xd0a878, -.1, .3, .1]], papagoi: () => [...loom(0x2aa04a, 0xd8402e, 0xf0c020, .1), [box(.04, .2, .02), 0x2a6fd0, 0, .02, -.1]], vahk: () => [[box(.12, .06, .2), 0xc84028, 0, .04], [ball(.045), 0xc84028, .09, .05, .14], [ball(.045), 0xc84028, -.09, .05, .14], [ball(.015), 0x111111, .03, .09, .1], [ball(.015), 0x111111, -.03, .09, .1]],
      tulnukas: () => [...loom(0x808890, 0x66d066, 0x3a8a3a), [cyl(.006, .006, .16), 0x808890, 0, .38, .1], [ball(.025), 0x66ff66, 0, .47, .1]], luu: () => [[ball(.1), 0xeae4d0, 0, .3], [box(.03, .03, .03), 0x222222, .04, .32, .09], [box(.03, .03, .03), 0x222222, -.04, .32, .09], [box(.09, .03, .03), 0xeae4d0, 0, .2, .04]], puuvana: () => [...loom(0x9a7440, 0xb89058, 0x7a5a30), [cyl(0, .08, .14), 0x5a7a3a, 0, .42, .1]],
      // in the hand
      binokkel: () => [[cyl(.04, .05, .15), 0x222428, .05, 0, 0, 1.57], [cyl(.04, .05, .15), 0x222428, -.05, 0, 0, 1.57]], pikksilm: () => [[cyl(.03, .05, .42), 0xb8923a, 0, 0, .12, 1.57]], toru: () => [[box(.05, .05, .22), 0x222428], [box(.08, .07, .06), 0x222428, 0, 0, .1], [box(.08, .07, .06), 0x222428, 0, 0, -.1]], ong: () => [[cyl(.008, .015, 1.3), 0x8a6a42, 0, .1, .5, 1.1]], kriit: () => [[cyl(.012, .012, .09), 0xffffff, 0, 0, .04, 1.2]], mikker: () => [[cyl(.015, .015, .16), 0x222222], [ball(.04), 0x9a9ea4, 0, .1]], telefon: () => [[box(.08, .15, .012), 0x111318], [box(.065, .12, .002), hele(0x88ccff), 0, 0, .008]], raamat: () => [[box(.22, .28, .05), 0x7a2e2a], [box(.2, .26, .055), 0xf2ead0, .012]], koys: () => [[ring(.09, .018), 0xc8a870], [ring(.06, .018), 0xc8a870, .06, 0, 0, 0, 1]],
      king: () => [[box(.1, .08, .26), 0x222222]], kiiver: () => [[ball(.13), 0x222428]], pyksid: () => [[box(.28, .1, .06), 0x3a5a8a], [box(.11, .42, .06), 0x3a5a8a, .08, -.25], [box(.11, .42, .06), 0x3a5a8a, -.08, -.25]], vest: () => [[box(.3, .34, .08), 0xf07020], [box(.31, .04, .09), 0xf2f2f2]],
    };
    // things that stay in the hand until eaten, drunk or put away
    const ese = { saia: ['sai', A.sai], kilu: ['kilo kilu', A.kala], jaatis: ['jäätis', () => [[cyl(.045, .012, .13), 0xd9a95c], [ball(.055), 0xf6d8e0, 0, .1]]], kohv: ['kohv', () => [[cyl(.042, .033, .1), 0xf4f1e8], [cyl(.035, .035, .005), 0x4a2a14, 0, .05]]], kama: ['kama', () => [[cyl(.05, .04, .13), 0xc8b088]]], tops: ['tops vett', () => [[cyl(.038, .03, .11), 0xbfe0ee]]], pits: ['pits viina', () => [[cyl(.026, .018, .065), 0xdfeef4]]], vahuvein: ['vahuvein', () => [[cyl(.035, .012, .1), 0xf0d878, 0, .06], [cyl(.006, .006, .08), 0xdfeef4, 0, -.02], [cyl(.03, .03, .008), 0xdfeef4, 0, -.06]]],
        juust: ['juustu', () => [[cyl(.1, .1, .07, 3), 0xf0c84a]]], popkorn: ['popkorn', () => [[cyl(.07, .05, .14), 0xd8402e], [ball(.04), 0xfff0b0, .03, .09], [ball(.04), 0xfff0b0, -.03, .09]]], kurk: ['hapukurk', () => [[cyl(.026, .026, .15), 0x6a8a30]]], kartul: ['kartul', A.kartul], mesi: ['mesi', () => [[cyl(.05, .05, .09), 0xe8a020], [cyl(.053, .053, .02), 0xc8c2b6, 0, .055]]], mandel: ['mandlid', () => [[cyl(.05, .015, .14), 0xf2ead0], [ball(.03), 0x8a5a30, 0, .08]]], pasta: ['pasta', () => [[cyl(.1, .07, .05), 0xf4f1e8], [ball(.06), 0xf0c060, 0, .03]]], kotlet: ['pool kotletti', () => [[cyl(.06, .06, .035), 0x7a4a26]]], vorst: ['vorst', () => [[cyl(.028, .028, .2), 0xa84a30, 0, 0, 0, 0, 0, 1]]], sylt: ['sült', () => [[box(.12, .06, .09), 0xc8b898]]],
        saabas: ['üks saabas', A.saabas], lill: ['lill', () => [[cyl(.008, .008, .26), 0x3a7c46], [ball(.05), 0xe04a6a, 0, .15], [ball(.022), 0xf0c020, 0, .19]]], paber: ['paber', A.paber], sokk: ['sokk', () => [[box(.07, .17, .04), 0x9a9ea4], [box(.07, .05, .11), 0x9a9ea4, 0, -.09, .04]]], nats: ['näts', () => [[ball(.03), 0xf080b0]]], plekk: ['vanaraud', A.plekk], oks: ['oks', () => [[cyl(.01, .015, .34), 0x6a4a2a], [ball(.06), 0x3a7c46, .03, .15]]], nipsasi: ['mingi asi', () => [[ball(.045), 0x7a5ab0], [cyl(.015, .03, .08), 0xf0c84a, 0, .06]]], tablett: ['tablett', () => [[cyl(.03, .03, .012), 0xffffff]]], kott: ['kilekott', () => [[box(.2, .22, .08), 0xf0f0f4, 0, -.1], [ring(.05, .007), 0xf0f0f4, 0, .03]]], sool: ['soolatops', () => [[cyl(.035, .04, .09), 0xf4f4f4], [cyl(.036, .036, .02), 0x888888, 0, .055]]], voti: ['võti', () => [[ring(.028, .008), 0xc8a040], [box(.012, .09, .008), 0xc8a040, 0, -.07]]], kaste: ['kaste', () => [[cyl(.035, .025, .05), 0xb03a20]]], viht: ['saunaviht', () => [[cyl(.012, .012, .2), 0x6a4a2a, 0, -.05], [ball(.09), 0x4a8a3a, 0, .1]]] };
    // only a drink gets the "Joo" button (it has joob); food gets "Söö" below, the rest is only held
    const JOOK = { kohv: 0, kama: 0, tops: 0, pits: 12, vahuvein: 6 }, SOOK = 'saia kilu jaatis juust popkorn kurk kartul mesi mandel pasta kotlet vorst sylt'.split(' ');
    for (const [k, [n, f]] of Object.entries(ese)) G.item['t2_' + k] = { n, ...(k in JOOK ? { joob: JOOK[k] } : {}), ...(SOOK.includes(k) ? { sook: 1 } : {}), make: () => asi(f()) };

    const liik = [];           // { o, t, life, tick(o, k, t) }
    const lisa = (o, life, tick) => { while (liik.length > 14) scene.remove(liik.shift().o); scene.add(o); liik.push({ o, t: 0, life, tick }); tick?.(o, 0, 0); return o; };
    let poos = null, kaes = null, rahvas = [];
    const lase = () => { if (kaes) { kaes.removeFromParent(); kaes = null; } if (poos) { if (P.sc === poos.sc) P.sc = null; poos = null; } };
    const R = (m, side, x, y = 0, z = 0, k = -.3) => { const a = side ? m.armR : m.armL; a.rotation.set(x, y, side ? z : -z); a.userData.k.rotation.x = k; };
    const jalad = (m, x, k) => { for (const l of [m.legL, m.legR]) { l.rotation.x = x; l.userData.k.rotation.x = k; } };
    const POOS = {
      kum: (m, s) => { const q = Math.sin(Math.min(1, s) * Math.PI); m.torso.rotation.x = .9 * q; R(m, 0, -1.2 * q); R(m, 1, -1.2 * q); },
      kyykk: (m, s) => { const q = Math.sin(Math.min(1, s) * Math.PI); m.body.position.y = -.42 * q * m.body.scale.y; jalad(m, -1.3 * q, 2 * q); m.torso.rotation.x = .35 * q; R(m, 0, -1 * q); R(m, 1, -1 * q); },
      siruta: (m, s) => { const q = Math.sin(Math.min(1, s) * Math.PI); R(m, 1, -1.5 * q); m.torso.rotation.x = .2 * q; },
      katsu: (m, s, t) => { R(m, 1, -1.35 + Math.sin(t * 9) * .14, 0, 0, -.4); m.torso.rotation.x = .12; },
      keera: (m, s, t) => { R(m, 0, -1.3 + Math.sin(t * 7) * .3, 0, .1, -.5); R(m, 1, -1.3 - Math.sin(t * 7) * .3, 0, .1, -.5); },
      lykka: (m, s, t) => { m.torso.rotation.x = .35; R(m, 0, -1.55, 0, 0, -.15 - Math.abs(Math.sin(t * 8)) * .5); R(m, 1, -1.55, 0, 0, -.15 - Math.abs(Math.sin(t * 8)) * .5); },
      vaata: (m, s, t) => { m.torso.rotation.x = .28; m.head.rotation.x = .1; m.head.rotation.y = Math.sin(t * 3) * .3; R(m, 0, .5); R(m, 1, .5); },
      kael: (m) => { m.head.rotation.x = -.6; m.torso.rotation.x = -.15; R(m, 1, -2.3, 0, 0, -1.6); },
      au: (m) => { R(m, 1, -1.9, 0, .5, -2); },
      karju: (m, s, t) => { m.head.rotation.x = -.25; m.torso.rotation.x = -.1 + Math.sin(t * 14) * .04; R(m, 0, -1.3, 0, -.25, -1.9); R(m, 1, -1.3, 0, -.25, -1.9); },
      kone: (m, s, t) => { R(m, 0, -.5 - Math.sin(t * 5) * .4, 0, -.2, -1); R(m, 1, -1.6 + Math.sin(t * 6.5) * .6, 0, .3, -.8); m.head.rotation.y = Math.sin(t * 2.4) * .4; },
      kaed: (m, s, t) => G.up2(m, t),
      viipa: (m, s, t) => { R(m, 1, -2.7, 0, Math.sin(t * 11) * .45, -.4); },
      jalg: (m, s) => { const q = Math.sin(Math.min(1, s * 1.3) * Math.PI); m.legR.rotation.x = -1.4 * q; m.legR.userData.k.rotation.x = .2; m.torso.rotation.x = -.15 * q; },
      hyppa: (m, s) => { const q = Math.abs(Math.sin(s * Math.PI * 2)); m.body.position.y = .32 * q; jalad(m, -.5 * q, 1 * q); R(m, 0, -2.4 * q); R(m, 1, -2.4 * q); },
      tantsi: (m, s, t) => { m.body.position.y = Math.abs(Math.sin(t * 7)) * .07; m.torso.rotation.z = Math.sin(t * 7) * .18; R(m, 0, -1.8 + Math.sin(t * 7) * .8); R(m, 1, -1.8 - Math.sin(t * 7) * .8); m.legL.rotation.x = Math.sin(t * 7) * .3; m.legR.rotation.x = -Math.sin(t * 7) * .3; },
      keeruta: (m, s) => { m.body.rotation.y = Math.min(1, s) * Math.PI * 2; R(m, 0, 0, 0, 1.4); R(m, 1, 0, 0, 1.4); },
      ripu: (m, s, t) => { m.body.position.y = .3 + Math.sin(t * 3) * .05; R(m, 0, -3); R(m, 1, -3); jalad(m, Math.sin(t * 4) * .4, .5); },
      pikali: (m, s) => { const q = Math.min(1, Math.sin(Math.min(1, s) * Math.PI) * 2.2); m.body.rotation.x = -1.5 * q; m.body.position.set(0, .18 * q, .8 * q); },
      prop: (m, s, t) => { R(m, 1, -1.1, 0, .15, -1); },
      silm: (m) => { R(m, 0, -1.45, 0, -.45, -1.7); R(m, 1, -1.45, 0, -.45, -1.7); },
    };
    // a pose of his own for a moment; the body goes back as it was
    const poosi = (nimi, sek = 1.5) => {
      if (P.car || P.drink || (P.sc && !poos)) return; lase();
      const sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, out: [P.p.x, P.p.y, P.p.z, P.face], pose: (m, t) => { POOS[nimi](m, poos ? poos.t / sek : 0, t); } };
      poos = { sc, t: 0, sek }; P.sc = sc; P.v.set(0, 0, 0);
    };
    const hoiab = nimi => { const q = asi(A[nimi]()), m = ALL[G.who].m; if (/binokkel|pikksilm|toru/.test(nimi)) { q.position.set(0, -.06, .08); q.rotation.x = 1.5; } else q.position.set(0, -.14, .04); poosi(/binokkel|pikksilm|toru/.test(nimi) ? 'silm' : 'prop', 1.8); if (!poos) return lisa(q, 1.4, o => o.position.set(P.p.x + Math.sin(P.face) * .45, P.p.y + 1.2, P.p.z + Math.cos(P.face) * .45)); (nimi == 'kiiver' ? m.head : m.hand).add(q); if (nimi == 'kiiver') q.position.set(0, .12, 0); kaes = q; };
    const K1 = (f, q) => { const [x, z] = W.linna(f, q.x, q.z); return [x, z]; };
    const EF = {
      prop: (c, a) => hoiab(a),
      vota: (c, a) => { G.take('t2_' + a); poosi('siruta', .9); },
      soo: (c, a) => { if (P.drink || P.car) return; G.setHand('t2_' + a); G.drink('t2_' + a); },
      joo: (c, a) => EF.soo(c, a),
      viska: (c, a) => { const q = asi(A[a]()), x0 = P.p.x + c.s * .3, y0 = P.p.y + 1.3, z0 = P.p.z + c.c * .3, L = c.d + .7; let maas = 0; lisa(q, 1.6, (o, k, t) => { const u = Math.min(1, t / .7); o.position.set(x0 + c.s * L * u, y0 - 1.1 * u * u + 1.6 * u * (1 - u), z0 + c.c * L * u); o.rotation.set(t * 9 * (u < 1), P.face, 0); if (u == 1 && !maas) { maas = 1; G.puff(o.position, 8, 0xd8d4c8, { sp: 1, up: 1.5 }); } }); if (!POOS[c.poos]) poosi('siruta', .7); G.fx('swing'); },
      kuku: (c, a) => { const q = asi(A[a]()); let y = c.y + 1.7, v = 0, p = 0; lisa(q, 2.6, (o, k, t) => { const dt = t - p; p = t; v -= 9 * dt; y += v * dt; if (y < c.y + .1) { y = c.y + .1; if (v < -1) { G.fx('hit'); G.puff(o.position, 6, 0xcfc8b8, { sp: 1, up: 1 }); } v = -v * .35; } else o.rotation.x += dt * 5; o.position.set(c.x, y, c.z); }); },
      lend: (c, a) => { for (let i = 0; i < 4; i++) { const q = asi(A[a]()), f = i * 1.57, r = .25 + i * .12, lame = a == 'lennuk'; if (lame && i) break; lisa(q, 2.4, (o, k, t) => { o.position.set(c.x + Math.sin(f + t * 3) * r * (1 + t * .4), c.y + 1.3 + i * .12 + t * (a == 'paber' || a == 'puri' ? -.5 : .45), c.z + Math.cos(f + t * 3) * r * (1 + t * .4)); o.rotation.set(a == 'paber' || a == 'puri' ? Math.sin(t * 6 + i) : 0, f + t * 3 + 1.57, Math.sin(t * 16 + i) * .5); o.scale.setScalar(Math.min(1, (2.4 - t) * 3)); }); } },
      loom: (c, a) => { const q = asi(A[a]()), y = c.y + (/kala|vahk|part|koer|kass|hiir/.test(a) ? (a == 'vahk' ? .7 : .25) : .75); lisa(q, 2.6, (o, k, t) => { const s = Math.min(1, t * 5, (2.6 - t) * 4); o.scale.setScalar(Math.max(.01, s) * 1.25); o.position.set(c.x, y + Math.abs(Math.sin(t * 6)) * (a == 'kala' ? .45 : .14), c.z); o.rotation.set(a == 'kala' ? Math.sin(t * 12) * .5 : 0, P.face + Math.PI + Math.sin(t * 4) * .3 + (a == 'kala' ? 1.57 : 0), 0); }); },
      poorle: (c, a) => { const q = asi(A[a]()); lisa(q, 2.2, (o, k, t) => { const s = Math.max(.01, Math.min(1, t * 6, (2.2 - t) * 4)); o.scale.setScalar(s); o.position.set(c.x, c.y + 1.25, c.z); const w = Math.min(t, 1.6) * 7 - t * t; o.rotation.set(0, P.face + Math.PI + (/antenn|satelliit|kukk/.test(a) ? w : 0), /antenn|satelliit|kukk/.test(a) ? 0 : w); }); },
      tous: (c, a) => { const q = asi(A[a]()); lisa(q, 2.4, (o, k, t) => { const u = Math.min(1, t / 1.4); o.position.set(c.x, c.y + .25 + 1.3 * u * (2 - u), c.z); o.rotation.set(0, P.face + Math.PI + t * .8, Math.sin(t * 5) * .08); o.scale.setScalar(Math.max(.01, Math.min(1, (2.4 - t) * 4))); }); },
      lamp: (c, a) => { const m = hele(parseInt(a, 16)), q = asi([[ball(.09), m], [ring(.16, .012), m]]); lisa(q, 2, (o, k, t) => { o.position.set(c.x, c.y + 1.55, c.z); o.scale.setScalar(Math.max(.01, (.8 + .3 * Math.sin(t * 5)) * Math.min(1, t * 5, (2 - t) * 3))); o.rotation.y = P.face + t; }); },
      noot: c => { const m = [hele(0xffd040), hele(0x60d0ff), hele(0xff70b0)]; for (let i = 0; i < 3; i++) { const q = asi([[ball(.05), m[i]], [box(.015, .2, .015), m[i], .045, .1], [box(.08, .03, .015), m[i], .08, .19]]); lisa(q, 2.2, (o, k, t) => { o.position.set(c.x + (i - 1) * .3 + Math.sin(t * 4 + i) * .1, c.y + 1.3 + t * .45 + i * .08, c.z); o.rotation.y = P.face + Math.PI; o.scale.setScalar(Math.max(.01, Math.min(1, t * 4 - i * .6, (2.2 - t) * 3))); }); } },
      udu: (c, a) => G.puff({ x: c.x, y: c.y + 1.1, z: c.z, clone: () => new T.Vector3(c.x, c.y + 1.1, c.z) }, 18, parseInt(a, 16), { sp: 1.2, up: 1, g: -.2, s: .09, life: 1.4 }),
      vesi: c => { G.puff(new T.Vector3(c.x, c.y + .25, c.z), 26, 0xcfe4ee, { sp: 1.8, up: 3.2, s: .06 }); G.fx('splash'); },
      tolm: c => G.puff(new T.Vector3(c.x, c.y + .9, c.z), 16, 0xc8bca0, { sp: 1.2, up: 1.2, g: 2, s: .06, life: 1.1 }),
      // whoever stands near turns, hops and waves; with nobody there somebody shouts back from the side
      inim: c => { const l = [...(c.f.inimesed || [])].filter(i => i.g && i.g.parent && i.pose != 'magab').map(i => [Math.hypot(i.g.getWorldPosition(V()).x - P.p.x, i.g.getWorldPosition(V()).z - P.p.z), i]).filter(q => q[0] < 9).sort((a, b) => a[0] - b[0]); const i = l[0]?.[1]; if (!i) return EF.lamp(c, 'ffee88'); rahvas = rahvas.filter(q => q.i !== i || (q.lopp(), 0)); const o = i.g, y = o.position.y, r = o.rotation.y, w = o.getWorldPosition(V()), pa = o.parent.getWorldQuaternion(new T.Quaternion()), pf = 2 * Math.atan2(pa.y, pa.w), sinna = Math.atan2(P.p.x - w.x, P.p.z - w.z) - pf; rahvas.push({ i, t: 0, tick(t) { const q = Math.min(1, t * 5, (1.8 - t) * 4); o.rotation.y = r + wrap(sinna - r) * q; o.position.y = y + (i.pose == 'istub' ? .04 : .16) * Math.abs(Math.sin(t * 8)) * q; }, lopp() { o.position.y = y; o.rotation.y = r; } }); },
      h: (c, a) => G.fx(a),
    };

    const tee = (f, q, spec) => {
      if (P.car) return;
      // the thing is where the button is: turn there when it is not under his feet
      const [X, Z] = W.linna(f, q.x, q.z), dx = X - P.p.x, dz = Z - P.p.z, l = Math.hypot(dx, dz);
      if (!P.sc && l > .35 && l < 6) P.face = Math.atan2(dx, dz);
      const s = Math.sin(P.face), c = Math.cos(P.face); let d = Math.min(1.5, Math.max(.8, l < 6 ? l : .8));
      while (d > .45 && W.hits(P.p.x + s * d, P.p.y + 1.1, P.p.z + c * d, .12, .2, f)) d -= .2;
      const ctx = { f, q, s, c, d, x: P.p.x + s * d, y: P.p.y, z: P.p.z + c * d, poos: null }, list = spec.split(' '), pose = list.find(n => POOS[n] && n != 'prop'); ctx.poos = pose;
      const held = list.some(n => /^(prop|vota|soo|joo):/.test(n));
      if (pose && !held) poosi(pose, /kum|kyykk|siruta|jalg|hyppa|pikali/.test(pose) ? 1.4 : 1.9);
      for (const n of list) { const [k, a] = n.split(':'); if (EF[k]) try { EF[k](ctx, a); } catch (e) { W.viga('liigub2 ' + q.id, e); } }
    };
    const paki = (f, q) => {
      const t = T2[f.koht]; if (!t) return; const id = q.id.slice(f.koht.length + 1), l = typeof q.label == 'function' ? String(q.label()) : String(q.label);
      const spec = t[id] || t[l] || t[id.replace(/^[a-z0-9]+_/, '')] || Object.entries(t).find(([k]) => k.length > 5 && l.startsWith(k))?.[1]; if (!spec) return;
      q.t2 = spec; const fn = q.fn;
      q.fn = function (a) { const m = G.maksa, sc0 = P.sc, joi = P.drink, kaes = G.S.hand; let ei = false; G.maksa = function (n) { const r = m.call(this, n); if (!r) ei = true; return r; }; let r; try { r = fn.call(this, a); } finally { G.maksa = m; } const juba = P.drink !== joi || G.S.hand !== kaes || (P.sc !== sc0 && !(poos && P.sc === poos.sc)); q.t2juba = juba; if (!ei && !juba) tee(f, q, spec); return r; };
    };
    return {
      id: 'liigub2', seesKa: 1, fresh: () => ({}), spec: T2,
      start() { lase(); }, cont() { lase(); },
      opts(o) { const k = G.S.hand?.slice(3); if (!P.drink && !P.car && G.S.hand?.startsWith('t2_') && SOOK.includes(k)) o.push(G.op('t2soo', `Söö ${G.item[G.S.hand].n} ära`, () => G.drink(G.S.hand))); },
      tick(dt) {
        const fs = P.f ? [P.f] : W.lahedal;
        if (fs) for (const f of fs) if (f.koht && T2[f.koht]) for (const q of f.tegud) if (q.t2 === undefined) { q.t2 = null; paki(f, q); }
        if (poos) { if (P.sc !== poos.sc) { poos = null; if (kaes) { kaes.removeFromParent(); kaes = null; } } else if ((poos.t += dt) > poos.sek) lase(); }
        for (let i = liik.length - 1; i >= 0; i--) { const e = liik[i]; e.t += dt; if (e.t >= e.life) { scene.remove(e.o); liik.splice(i, 1); } else e.tick?.(e.o, e.t / e.life, e.t); }
        for (let i = rahvas.length - 1; i >= 0; i--) { const q = rahvas[i]; q.t += dt; if (q.t >= 1.8) { q.lopp(); rahvas.splice(i, 1); } else q.tick(q.t); }
      },
    };
  });
}
