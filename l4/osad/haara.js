// "Haara": loose things of a size a man can lift can be picked up, carried, thrown, put down, hit with, given away, put into the Opel or sold at Balti jaam.
// Things of rooms and places are cut out of the melted meshes (W.enneJooni of linn.js keeps which triangles are whose), so what he carries is the very thing that stood there.
// Street things come out of tanav.js's list, a few more lie about of their own. Saved by the core: only what is in the hand or the boot. All else is for the visit.
{
  const T = THREE, PI = Math.PI, { sin, cos, abs, min, max, hypot: hyp, atan2, floor, random: juh } = Math, wrap = a => atan2(sin(a), cos(a)), R = s => s.split(' | ');
  // kind: [name, how carried: 1 one hand, 2 in the arms, 3 over the head, 4 with a friend; euros at the pawn man; joke use; shape when the real one is not at hand: w, h, d, colour]
  const L = {}, asi = (l, n, k, eur, eri, w, h, d, c) => { for (const q of l.split(' ')) L[q] = { n, k, eur, eri, w, h, d, c }; };
  asi('tool', 'tool', 3, 3, 'istu', .45, .9, .45, 0x9a6a3a); asi('taburet', 'taburet', 2, 2, 'istu', .35, .46, .35, 0x8a5a30); asi('kontoritool', 'kontoritool', 3, 6, 'istu', .6, 1, .6, 0x30343c); asi('baaripukk', 'baaripukk', 2, 3, 'istu', .38, .75, .38, 0x6a2a2a); asi('tugitool', 'tugitool', 3, 9, 'istu', .9, .95, .9, 0x7a4a3a);
  asi('pink', 'pink', 4, 8, 'istu', 1.6, .85, .45, 0x7d5630); asi('ootetoolid', 'ootetoolid', 4, 7, 'istu', 1.8, .85, .6, 0x44566a); asi('diivan', 'diivan', 4, 12, 'istu', 2, .85, .9, 0x56705a);
  asi('lamp', 'lamp', 2, 4, 'vari', .4, 1.5, .4, 0xe8d8a0); asi('telekas', 'telekas', 3, 15, 'telekas', 1.2, 1.1, .4, 0x17181b); asi('arvuti arvutilaud', 'arvuti', 2, 14, 'telekas', .5, .45, .3, 0x2a2d33); asi('printer', 'printer', 3, 8, 'peks', .6, 1, .6, 0xd8d8d0);
  asi('lill', 'lill', 2, 2, 'nuusuta', .4, 1, .4, 0x3f7a3a); asi('kasvukast', 'lillekast', 3, 3, 'nuusuta', 1.2, .6, .5, 0x6d4a2a); asi('lilleamber', 'lilleämber', 1, 2, 'nuusuta', .3, .45, .3, 0x6a8a9a); asi('kuusk', 'jõulupuu', 3, 5, 'tants', .9, 1.8, .9, 0x23582e);
  asi('prygikast', 'prügikast', 3, 2, 'pahe', .4, .7, .4, 0x3f5a48); asi('kohver', 'kohver', 2, 5, 'peks', .6, .5, .3, 0x8a4a2a); asi('kast', 'kast', 2, 1, 'pahe', .5, .35, .4, 0xb08a58); asi('kastivirn', 'kastivirn', 3, 2, 'peks', .8, 1.2, .6, 0xb08a58); asi('korv', 'korv', 1, 1, 'pahe', .5, .35, .35, 0xc04030);
  asi('kary', 'poekäru', 3, 6, 'karu', .6, 1, .95, 0x9aa0a4); asi('jalgratas', 'jalgratas', 3, 14, 'tirin', 1.7, 1, .4, 0x2f6fb4); asi('taldrik', 'taldrik', 1, 1, 'puruks', .3, .08, .3, 0xf0eee8); asi('klaasid', 'klaasid', 1, 1, 'puruks', .5, .15, .3, 0xbfe0ee); asi('taara', 'taarakott', 2, 2, 'puruks', .5, .6, .4, 0x3a6a4a);
  asi('pudel', 'pudel', 1, 1, 'puruks', .1, .34, .1, 0x3a6a3a); asi('ajalehed', 'ajaleht', 1, 1, 'loe', .4, .1, .3, 0xd8d4c8); asi('pilt', 'pilt', 2, 7, 'loe', .7, .5, .05, 0x8a6a2e); asi('peegel', 'peegel', 3, 8, 'loe', .6, .9, .08, 0xbfd0dc); asi('nagi', 'nagi', 3, 3, 'peks', .9, 1.8, .3, 0x5a3a20); asi('jalanoud', 'king', 1, 1, 'nuusuta', .3, .15, .2, 0x3a2a20);
  asi('valgupurgid', 'valgupurk', 1, 3, 'pumpa', .3, .3, .3, 0x202428); asi('hantel', 'hantel', 1, 5, 'pumpa', .35, .18, .18, 0x2a2c30); asi('kang', 'kang', 3, 9, 'pumpa', 2.2, .2, .2, 0x5c6166); asi('trapkang', 'trapikang', 3, 8, 'pumpa', 1.9, .45, .8, 0x5c6166); asi('ketas', 'kettaraud', 2, 4, 'pumpa', .45, .45, .08, 0x1c1e22);
  asi('matt', 'matt', 3, 3, 'peks', 2, .06, 1, 0x2a4a8a); asi('kott', 'poksikott', 3, 7, 'peks', .4, 1.4, .4, 0x8a2a20); asi('kelk', 'kelk', 2, 6, 'karu', .9, .3, .4, 0x9a6a3a); asi('rehvid', 'rehv', 3, 5, 'pahe', .7, .5, .7, 0x1c1c1e); asi('redel', 'redel', 3, 6, 'roni', .5, 2.4, .2, 0xa0a4a8);
  asi('lapid', 'kalts', 1, 1, 'nuusuta', .5, .1, .4, 0x7a8a70); asi('tooriist', 'tööriist', 1, 4, 'peks', .3, .1, .1, 0x8a8e94); asi('gloobus', 'gloobus', 2, 6, 'vari', .4, .6, .4, 0x3a7ab0); asi('skelett', 'luukere', 3, 9, 'tants', .5, 1.7, .3, 0xe8e2d0); asi('mannekeen', 'mannekeen', 3, 8, 'tants', .5, 1.8, .4, 0xd8b090);
  asi('kassiliiv', 'kassiliiv', 2, 1, 'pahe', .5, .2, .4, 0x8a8a80); asi('akvaarium', 'akvaarium', 3, 9, 'loe', 1, .6, .4, 0x4a90b0); asi('radiaator', 'radikas', 3, 4, 'peks', 1, .6, .12, 0xe0e0da); asi('veeautomaat', 'veeautomaat', 3, 7, 'peks', .5, 1.2, .5, 0xd0dce4); asi('olualus', 'õllealus', 3, 5, 'peks', .8, .6, .6, 0xc09040);
  asi('menyytahvel', 'menüütahvel', 3, 2, 'loe', .6, 1, .4, 0x202a22); asi('tynn', 'tünn', 3, 6, 'pahe', .6, .9, .6, 0x6a4a2a); asi('kaablirull', 'kaablirull', 3, 7, 'peks', .7, .7, .5, 0xb08030); asi('kriit', 'kriidiämber', 2, 2, 'pahe', .4, .8, .4, 0xd8d8d8); asi('kohvimasin', 'kohvimasin', 2, 12, 'loe', .6, .5, .5, 0x2a2a2e); asi('kassa', 'kassaaparaat', 2, 10, 'peks', .4, .35, .4, 0x44484e);
  asi('laud_ymar', 'ümmargune laud', 3, 7, 'peks', 1.1, .75, 1.1, 0x8a5a30); asi('laud', 'laud', 3, 8, 'peks', 1.3, .75, .8, 0x8a5a30); asi('laud_baar suitsulaud diivanilaud', 'lauake', 3, 4, 'peks', .7, 1, .7, 0x6a4a30); asi('grill grillstend', 'grill', 3, 9, 'peks', .8, 1, .6, 0x222428); asi('hinnasilt', 'hinnasilt', 1, 1, 'loe', .5, .3, .05, 0xf0d020); asi('kaal', 'kaal', 2, 3, 'loe', .4, .15, .4, 0xb0b4b8);
  asi('klaas', 'klaas', 1, 1, 'puruks', .08, .12, .08, 0xcfe8f4); asi('tuhatoos', 'tuhatoos', 1, 1, 'nuusuta', .16, .05, .16, 0x8a9096); asi('padi', 'padi', 2, 2, 'peks', .5, .16, .34, 0xd8d0e8); asi('kauss', 'kassikauss', 1, 1, 'nuusuta', .2, .07, .2, 0xd84858); asi('pult', 'telekapult', 1, 2, 'loe', .06, .03, .2, 0x202024);
  asi('sai', 'sai', 1, 1, 'sook', .32, .11, .13, 0xd89a48); asi('vorst', 'vorst', 1, 2, 'sook', .3, .07, .07, 0xb04838); asi('piim', 'piimapakk', 1, 1, 'sook', .09, .24, .09, 0xf4f4f0); asi('rohud', 'rohukarp', 1, 3, 'sook', .14, .08, .09, 0xf0f0f4); asi('siiber', 'siiber', 1, 1, 'pahe', .36, .12, .28, 0xe8ecee); asi('kark', 'kark', 2, 2, 'peks', .16, 1.2, .08, 0xa8b0b8); asi('tilguti', 'tilgutipost', 3, 4, 'tants', .4, 1.7, .4, 0xc8ced4);
  asi('vaas', 'vaas', 2, 14, 'puruks', .22, .4, .22, 0x3a5aa0); asi('byst', 'büst', 2, 15, 'lemmik', .28, .42, .24, 0xe0dcd0);
  asi('koonus', 'koonus', 1, 2, 'pahe', .36, .6, .36, 0xf07020); asi('mark', 'liiklusmärk', 3, 6, 'istuta', .66, 2.6, .1, 0x2060c0); asi('kivi', 'kivi', 2, 1, 'lemmik', .35, .25, .3, 0x8d8a82); asi('laud2', 'plank', 3, 2, 'peks', 2.2, .06, .22, 0xb8925a); asi('pott', 'lillepott', 2, 1, 'nuusuta', .34, .36, .34, 0xa85a38); asi('lumi', 'lumepall', 1, 0, null, .18, .18, .18, 0xf4f8fc);
  const LOOSE = ['koonus', 'koonus', 'kivi', 'laud2', 'kary', 'redel', 'tool', 'kuusk', 'pott', 'telekas', 'pudel'], TANAV = { pink: 'pink', kast: 'prygikast', mark: 'mark', jalgratas: 'jalgratas', lilled: 'kasvukast' };
  const HAARE = R('minu oma nüüd | see tuleb kaasa | tule issi juurde | laenan, igaveseks | keegi ei vajanud seda | raske nagu pohmell | selg, ära nüüd | uus sõber | see sobib mulle | ostsin, raha jäi maksmata | oi kui ilus asi | ma olen tugev ja loll'),
    RASKE = R('üks kaks ja HOPP | ma nägin seda jõusaalis | põlved ütlesid ei | see kaalub rohkem kui Kerb | nüüd kukub midagi, vist mina'),
    OMANIK = R('HEI, see on minu | pane tagasi, sa loll | ma maksin selle eest | mine varasta mujalt | minu ämm kinkis selle | sa ei tea kus see on olnud | kas sul kodus pole | ma näen su nägu, jätan meelde'),
    TAGASI = R('anna siia, käpard | see läheb oma kohale | ei. EI. aitäh | ma istun selle peal ööd ka'), VISE = R('LENDAB | püüa, sõber | õhupost | head teed | mine ja ära tule | see on sport | ettevaatust, mööbel | vabadus sulle'),
    KOLKS = R('läks tükkideks, mõtles ümber | terveks tagasi, maagia | keegi ei näinud | see oli juba katki | kvaliteet, kestab | garantii kehtib v | oi. noh. oi | see heli oli kallis'),
    AKEN = R('MU AKEN | kes seal pillub | ma helistan haldurile | jõulud ja tuul tuppa | tule üles kui julged | see oli uus klaas, 1974'), PYYAB = R('püüdsin kinni, aitäh | oi kingitus | mul just oli vaja | ilus vise, halb aju'),
    KUMMARDAB = R('AI, pea alla | mis sa teed, idikas | napilt | see lendas mu soengust läbi | linn on hulle täis'), SOBER = R('mis ma sellega teen | okei, hoian nagu last | see haiseb su järgi | aitäh, halvim kingitus | hoian, kuni viskan'),
    PANDI = R('võtan, küsimusi ei küsi | see on kuum, annan vähem | ilus. varastatud ilus | mul on neid juba seitse | naine tapab mu ära, võtan ikka'), LOOB = R('VÕTA | see on argument | mööblilöök | räägime nüüd | sinu jaoks toodud'),
    PEAS = R('nüüd ma olen ametnik | keegi ei tunne mind ära | pime aga stiilne | see on uus soeng | liiklus peatu, mina tulen'), PUMP = R('üks | kaks, silmad valged | kolm, aitab eluks ajaks | biitseps sai teada et ta on olemas'),
    NUUSK = R('lõhnab nagu esmaspäev | mmm, kellegi keldri järgi | aevastasin hinge välja | parem kui Kerbi jope'), PEKS = R('peksin seda, ta oli ära teeninud | rahunesin | see ei hakanud vastu, hea vastane'),
    LOE = R('uurisin, targemaks ei saanud | siin on kirjas midagi, valetab | väga kultuurne hetk | ma näen seal iseennast, paha'), LEMMIK = R('sinu nimi on Peeter | Peeter ei räägi, parim sõber | Peeter vaatab mind hukka');
  Osa(G => {
    const { P, W, scene } = G, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), fx = n => { try { G.fx(n); } catch { } };
    const pakid = new Map(), uus = l => { let v = pakid.get(l); if (!v?.length) pakid.set(l, v = [...l].sort(() => juh() - .5)); return v.pop(); }, utle = (l, s = 2.4, kes = P) => G.say(kes, Array.isArray(l) ? uus(l) : l, s);
    // ---- shapes
    const M0 = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); M0.userData.yhine = 1; const mats = {}, mat = c => { const m = mats[c] ||= new T.MeshLambertMaterial({ color: c }); m.userData.yhine = 1; return m; }, geod = new Map();
    const geo = (k, f) => { let g = geod.get(k); if (!g) { geod.set(k, g = f()); g.userData.yhine = 1; } return g; };
    const tykk = (p, c, x, y, z, a, b, d, rz = 0) => { const m = new T.Mesh(geo(`b${a},${b},${d}`, () => new T.BoxGeometry(a, b, d)), mat(c)); m.position.set(x, y, z); m.rotation.z = rz; p.add(m); return m; };
    const toru = (p, c, x, y, z, r0, r1, h, n = 8) => { const m = new T.Mesh(geo(`c${r0},${r1},${h},${n}`, () => new T.CylinderGeometry(r1, r0, h, n)), mat(c)); m.position.set(x, y, z); p.add(m); return m; };
    const JOOK = ['beer', 'longero', 'laua', 'monster'], jooginou = j => { const o = Drinks.make(j, 1.5), g = new T.Group(); o.traverse(c => { if (c.geometry) c.geometry.userData.yhine = 1; }); /* shared with the hand and the fridges: never disposed */ o.position.y = -new T.Box3().setFromObject(o).min.y; g.add(o); return g; };
    function kuju(k) { // our own drawing of a kind, origin on the floor in the middle
      const g = new T.Group(), { w, h, d, c } = L[k];
      if (k == 'koonus') { tykk(g, 0x303034, 0, .02, 0, .36, .04, .36); toru(g, c, 0, .32, 0, .14, .03, .56); toru(g, 0xf4f4f4, 0, .34, 0, .095, .075, .1); }
      else if (k == 'klaas') { toru(g, c, 0, .06, 0, .032, .042, .12); toru(g, 0xd8a838, 0, .04, 0, .034, .037, .07); }
      else if (k == 'tuhatoos') { toru(g, c, 0, .02, 0, .08, .075, .04); toru(g, 0x303034, 0, .042, 0, .055, .055, .008); tykk(g, 0xf4f4f0, .02, .055, 0, .09, .012, .012); tykk(g, 0xe08830, .075, .055, 0, .025, .014, .014); }
      else if (k == 'kauss') { toru(g, c, 0, .03, 0, .08, .1, .06); toru(g, 0x8a5a30, 0, .062, 0, .075, .075, .006); }
      else if (k == 'pult') { tykk(g, c, 0, .015, 0, .06, .03, .2); tykk(g, 0xd83828, 0, .032, -.07, .02, .006, .02); for (const z of [-.02, .02, .06]) tykk(g, 0xc8c8c8, 0, .032, z, .035, .006, .02); }
      else if (k == 'sai') { toru(g, c, 0, .055, 0, .06, .06, .26).rotation.z = PI / 2; for (const x of [-.13, .13]) toru(g, 0xc88838, x, .055, 0, .052, .052, .04).rotation.z = PI / 2; for (const x of [-.06, 0, .06]) tykk(g, 0xf0d090, x, .114, 0, .022, .008, .09); }
      else if (k == 'vorst') { toru(g, c, 0, .035, 0, .035, .035, .28).rotation.z = PI / 2; for (const x of [-.15, .15]) tykk(g, 0xe8e0c8, x, .035, 0, .02, .02, .02); }
      else if (k == 'piim') { tykk(g, c, 0, .1, 0, w, .2, d); tykk(g, 0x2a70c0, 0, .09, 0, w + .004, .08, d + .004); tykk(g, c, 0, .215, 0, w, .03, d * .4); }
      else if (k == 'rohud') { tykk(g, c, 0, h / 2, 0, w, h, d); tykk(g, 0xd83828, 0, h, 0, .06, .004, .02); tykk(g, 0xd83828, 0, h, 0, .02, .004, .06); }
      else if (k == 'siiber') { toru(g, c, 0, .05, 0, .12, .15, .1); toru(g, 0x8a9aa0, 0, .102, 0, .11, .11, .006); tykk(g, c, .19, .08, 0, .1, .04, .06); }
      else if (k == 'kark') { toru(g, c, 0, .55, 0, .018, .018, 1.1); tykk(g, 0x303034, 0, 1.16, 0, .16, .05, .06); tykk(g, 0x303034, .03, .7, 0, .09, .03, .04); toru(g, 0x202020, 0, .02, 0, .028, .028, .04); }
      else if (k == 'tilguti') { toru(g, c, 0, .85, 0, .018, .018, 1.66); tykk(g, c, 0, .03, 0, .4, .04, .04); tykk(g, c, 0, .03, 0, .04, .04, .4); tykk(g, c, 0, 1.68, 0, .26, .025, .025); tykk(g, 0xbfe8f4, .1, 1.52, 0, .11, .24, .05); }
      else if (k == 'vaas') { toru(g, c, 0, .13, 0, .06, .11, .26); toru(g, c, 0, .31, 0, .11, .04, .1); toru(g, 0xf0e8d0, 0, .38, 0, .04, .06, .05); }
      else if (k == 'byst') { tykk(g, 0x6a6660, 0, .04, 0, .2, .08, .18); tykk(g, c, 0, .16, 0, .28, .16, .14); tykk(g, c, 0, .31, 0, .15, .18, .16); tykk(g, c, 0, .3, .09, .03, .05, .04); }
      else if (k == 'mark') { toru(g, 0x9aa0a4, 0, 1.2, 0, .035, .035, 2.4); toru(g, c, 0, 2.4, 0, .33, .33, .04, 16).rotation.x = PI / 2; tykk(g, 0xf4f4f4, 0, 2.4, .03, .36, .07, .01); }
      else if (k == 'kuusk') { toru(g, 0x6a4a2a, 0, .15, 0, .07, .07, .3); for (let i = 0; i < 3; i++) toru(g, c, 0, .55 + i * .45, 0, .45 - i * .11, .03, .65); tykk(g, 0xffd23f, 0, 1.82, 0, .1, .1, .1); }
      else if (k == 'jalgratas') { for (const x of [-.55, .55]) { const r = new T.Mesh(geo('tor', () => new T.TorusGeometry(.32, .035, 5, 14)), mat(0x1c1c1e)); r.position.set(x, .35, 0); g.add(r); } tykk(g, c, 0, .52, 0, .8, .05, .05, .2); tykk(g, c, -.2, .55, 0, .05, .5, .05, -.3); tykk(g, c, .45, .65, 0, .05, .6, .05, .35); tykk(g, 0x202020, -.3, .82, 0, .22, .06, .09); tykk(g, 0x202020, .34, .96, 0, .05, .05, .42); }
      else if (k == 'kary') { tykk(g, c, 0, .35, 0, .55, .04, .85); for (const x of [-.28, .28]) { tykk(g, c, x, .65, 0, .03, .03, .9); tykk(g, c, x, .5, -.3, .03, .32, .03); tykk(g, c, x, .5, .3, .03, .32, .03); for (const z of [-.35, .35]) tykk(g, 0x202020, x, .07, z, .05, .12, .12); tykk(g, c, x, .22, 0, .03, .26, .6); } tykk(g, c, 0, .65, -.45, .58, .03, .03); tykk(g, 0xc04030, 0, .95, -.46, .6, .05, .05); tykk(g, c, 0, .65, .45, .58, .03, .03); }
      else if (k == 'redel') { for (const x of [-.22, .22]) tykk(g, c, x, 1.2, 0, .05, 2.4, .07); for (let y = .25; y < 2.3; y += .32) tykk(g, c, 0, y, 0, .44, .05, .06); }
      else if (/tool$|^taburet|^baaripukk|^pink|^diivan|^ootetool|^laud(_|$)|lauake|suitsulaud|diivanilaud/.test(k)) { const laud = /laud/.test(k), y = laud ? h : min(h, k == 'baaripukk' ? h : .45); tykk(g, c, 0, y - .04, 0, w, .08, d); for (const x of [-1, 1]) for (const z of [-1, 1]) tykk(g, 0x3a2a20, x * (w / 2 - .05), (y - .08) / 2, z * (d / 2 - .05), .05, y - .08, .05); if (!laud && h > .6 && k != 'baaripukk') tykk(g, c, 0, (h + y) / 2, -d / 2 + .04, w, h - y, .07); }
      else if (k == 'lamp') { toru(g, 0x44484e, 0, .03, 0, .16, .16, .06); toru(g, 0x44484e, 0, .65, 0, .02, .02, 1.25); toru(g, c, 0, 1.33, 0, .22, .13, .3); }
      else if (/^(lill|pott|lilleamber|kasvukast)$/.test(k)) { toru(g, k == 'lill' ? 0xa85a38 : c, 0, .15, 0, w * .3, w * .4, .3); for (let i = 0; i < 5; i++) tykk(g, i % 2 ? 0x3f7a3a : 0x55903f, sin(i * 2.4) * w * .2, .38 + i * .06 * h, cos(i * 2.4) * w * .2, .14, .1, .14, i); if (k == 'kasvukast') tykk(g, c, 0, .15, 0, w, .3, d); }
      else if (k == 'pudel') g.add(jooginou(['beer', 'longero', 'laua', 'monster'][floor(juh() * 4)])); // the bottles and cans of level 1, never our own
      else if (k == 'hantel' || k == 'kang' || k == 'trapkang') { toru(g, 0x8a8e94, 0, h / 2, 0, .02, .02, w).rotation.z = PI / 2; for (const x of [-1, 1]) toru(g, c, x * (w / 2 - .05), h / 2, 0, h / 2, h / 2, .1, 12).rotation.z = PI / 2; }
      else if (k == 'kivi' || k == 'lumi' || k == 'gloobus') { const m = new T.Mesh(geo('dod', () => new T.DodecahedronGeometry(1, 0)), mat(c)); m.scale.set(w / 2, h / 2, d / 2); m.position.y = h / 2; g.add(m); }
      else if (/kott|tynn|prygikast|rehvid|ketas|taldrik|kaablirull/.test(k)) toru(g, c, 0, h / 2, 0, w / 2, w / 2 * .92, h, 10);
      else { tykk(g, c, 0, h / 2, 0, w, h, d); if (k == 'telekas') tykk(g, 0x4a6a8a, 0, h * .6, d / 2 + .005, w * .9, h * .65, .01); }
      return g;
    }
    // ---- the real ones: which triangles of a room are whose
    const veaks = e => G.viga('haara', e), box = a => [cos(a.a), sin(a.a)];
    // ---- places that draw their own things: loose ones on their tables, counters and beds, a few on the floor, and level 1's drinks
    const KODU = ['pudel', 'taldrik', 'klaas', 'tuhatoos', 'pult', 'padi', 'klaas', 'pudel', 'kauss', 'sai'], BAAR = ['pudel', 'klaas', 'pudel', 'tuhatoos', 'taldrik', 'klaas', 'vorst', 'pudel'];
    const KOHAD = { alxkodu: [KODU, 'jalanoud kauss tool telekas pott'], torjakodu: [KODU, 'jalanoud kauss hantel pott kohver'], kakikodu: [KODU, 'jalanoud kauss kohver tool'], bogekodu: [KODU, 'jalanoud kauss tool taara pott'], kolmlovi: [BAAR, 'tool taburet taara prygikast'], kristiine: [BAAR, 'tool korv kast prygikast pott'],
      hcgym: [['pudel', 'hantel', 'valgupurgid', 'lapid', 'klaas', 'hantel', 'valgupurgid'], 'hantel ketas ketas matt taburet hantel'], haigla: [['rohud', 'klaas', 'rohud', 'siiber', 'padi', 'sai'], 'kark tilguti tool siiber kark'], sikupilli: [['sai', 'piim', 'vorst', 'pudel', 'piim', 'sai', 'pudel'], 'kary korv kast kary taara korv'], kumu: [['vaas', 'byst', 'klaas', 'vaas', 'ajalehed'], 'vaas byst tool taburet pilt'] };
    function lahtised(f, g) {
      const K2 = KOHAD[f.koht]; if (!K2 || !('auk' in f) || f.lahtised) return; f.lahtised = []; const r = W.juhus(W.sona(f.koht + 'lahti' + f.tegud.length)), ray = new T.Raycaster(), v = V(), alla = V(0, -1, 0), M = [];
      g.traverse(o => { if (o.isMesh && o.visible) M.push(o); });
      const kastid = [...new Set([...f.kast.m?.values() || []].flat())].filter(b => !b.r), pind = (x, z, y) => { ray.set(v.set(x, y, z).applyMatrix4(g.matrixWorld), alla); ray.far = y + .5; const h = ray.intersectObjects(M, false)[0]; return h ? h.point.y - f.y : null; };
      const vaba = (x, z, R) => !f.tegud.some(t => hyp(t.x - x, t.z - z) < R) && !f.uksed.some(u => hyp(u.x - x, u.z - z) < .9) && !f.lahtised.some(a => hyp(a.x - x, a.z - z) < .45) && !maas.some(q => q.f === f && hyp(q.lx - x, q.lz - z) < .45);
      const porandal = (x, z, y) => { if (f.pind.m.size && !f.pind.at(x, z).some(s => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && (typeof s.y == 'function' ? s.y(x, z) : s.y) <= y + .5)) return null; const [X, Z] = W.linna(f, x, z); return G.support(X, Z, f.y + y, f) - f.y; }; // the walkable floor under a spot, null where there is none
      const ligi = (x, z, y) => { for (let i = 0; i < 8; i++) { const a = i * PI / 4, u = x + sin(a) * .75, w = z + cos(a) * .75, g = porandal(u, w, y + .45); if (g === null || abs(g - y) > .35) continue; const [X, Z] = W.linna(f, u, w); if (!G.hits(X, f.y + g + .15, Z, .25, 1.5, f)) return true; } return false; };
      const P3 = [], C3 = [], osad = [], lisa = (k, x, y, z) => { const a = r() * 6;
        if (k == 'pudel') { const jook = ['beer', 'longero', 'laua', 'monster'][floor(r() * 4)], o = jooginou(jook); o.position.set(x, y, z); g.add(o); const [X, Z] = W.linna(f, x, z); maas.push({ k, jook, g: o, f, x: X, y: f.y + y, z: Z, lx: x, lz: z }); return; }
        const o = kuju(k); o.position.set(x, y, z); o.rotation.y = a; o.updateMatrixWorld(true); const i0 = P3.length / 9;
        o.traverse(c => { if (!c.isMesh) return; const q = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry, p = q.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(c.matrixWorld); P3.push(v.x, v.y, v.z); C3.push(c.material.color.r, c.material.color.g, c.material.color.b); } });
        const e = { n: k, x, z, y, a, w: L[k].w, d: L[k].d, h: L[k].h, c: cos(a), s: sin(a), oma: 1 }; f.lahtised.push(e); osad.push([e, i0, P3.length / 9]); };
      let n = 0; const [lauad, maha] = K2, tipud = kastid.filter(b => b.y1 > .35 && b.y1 < 1.2 && b.x1 - b.x0 > .25 && b.z1 - b.z0 > .25).map(b => ({ b, s: r() })).sort((a, b) => a.s - b.s);
      for (const { b } of tipud) { if (n >= 16) break; const u = (r() - .5) * (b.x1 - b.x0) * .6, w = (r() - .5) * (b.z1 - b.z0) * .6, x = b.c === undefined ? (b.x0 + b.x1) / 2 + u : b.x + u * b.c + w * b.s, z = b.c === undefined ? (b.z0 + b.z1) / 2 + w : b.z - u * b.s + w * b.c, k = lauad[n % lauad.length]; if (!vaba(x, z, .3)) continue; const y = pind(x, z, b.y1 + .5), a0 = porandal(x, z, b.y1 - .3); if (y === null || y > b.y1 + .08 || y < b.y1 - .25 || a0 === null || y - a0 < .3 || y - a0 > 1.25 || !ligi(x, z, a0)) continue; lisa(k, x, y, z); n++; }
      const l = maha.split(' '), kohad = [...f.istmed.map(s => ({ x: s.x, z: s.z, y: s.h - .45 })), ...f.uksed.map(u => ({ x: u.x + sin(u.a) * 1.2, z: u.z + cos(u.a) * 1.2, y: u.y || 0 })), ...f.uksed.map(u => ({ x: u.x - sin(u.a) * 1.2, z: u.z - cos(u.a) * 1.2, y: u.y || 0 })), ...kastid.map(b => ({ x: b.c === undefined ? (b.x0 + b.x1) / 2 : b.x, z: b.c === undefined ? (b.z0 + b.z1) / 2 : b.z, y: max(0, b.y0) }))]; if (!kohad.length) kohad.push({ x: 0, z: 2, y: 0 });
      for (let i = 0, m = 0; i < 160 && m < l.length + max(0, 6 - n); i++) { const q = kohad[floor(r() * kohad.length)], u = r() * 6.3, d = .6 + r() * .9, x = q.x + sin(u) * d, z = q.z + cos(u) * d, k = l[m % l.length], R = max(L[k].w, L[k].d) / 2;
        const a0 = porandal(x, z, q.y + .45); if (a0 === null || !vaba(x, z, .7) || f.kast.near(x, z, R + .1).some(b => b.y0 < a0 + 1 && b.y1 > a0 + .1 && (b.r ? hyp(b.x - x, b.z - z) < b.r + R : b.c !== undefined ? hyp(b.x - x, b.z - z) < .5 : x > b.x0 - R && x < b.x1 + R && z > b.z0 - R && z < b.z1 + R))) continue; const y = pind(x, z, a0 + 1.2); if (y === null || abs(y - a0) > .12 || !ligi(x, z, a0)) continue; lisa(k, x, y, z); m++; }
      if (!osad.length) return; const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P3, 3)); q.setAttribute('color', new T.Float32BufferAttribute(C3, 3)); q.computeVertexNormals(); const m = new T.Mesh(q, M0); m.name = 'haara'; g.add(m);
      const I = new T.Matrix4(); for (const [e, i0, i1] of osad) e.tri = [{ o: m, ts: Array.from({ length: i1 - i0 }, (_, i) => i0 + i), n: P3.length / 9, P: q.attributes.position.array, C: q.attributes.color.array, col: null, I: null, M: I }];
    }
    W.enneJooni = (f, g) => { try { lahtised(f, g); } catch (e) { veaks(e); } try {
      const l = (f.asjad || []).filter(a => L[a.n] && !a.tri && a.h < 2.7); if (!l.length) return; const C = 1.5, ruut = new Map();
      for (const a of l) { a.tri = []; const [c, s] = box(a); a.c = c; a.s = s; const r = hyp(a.w, a.d) / 2 + .1; for (let i = floor((a.x - r) / C); i <= floor((a.x + r) / C); i++) for (let j = floor((a.z - r) / C); j <= floor((a.z + r) / C); j++) (ruut.get(i + ',' + j) || ruut.set(i + ',' + j, []).get(i + ',' + j)).push(a); }
      const inv = g.matrixWorld.clone().invert(), M = new T.Matrix4(), I = new T.Matrix4(), v = [V(), V(), V()];
      const sees = (a, p) => { const x = p.x - a.x, z = p.z - a.z; return abs(x * a.c - z * a.s) < a.w / 2 + .06 && abs(x * a.s + z * a.c) < a.d / 2 + .06 && p.y > a.y + .004 && p.y < a.y + a.h + .12; };
      g.traverse(o => {
        const q = o.geometry, pa = q?.attributes.position; if (!o.isMesh || !pa?.array || o.name == 'haara') return; M.multiplyMatrices(inv, o.matrixWorld);
        if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, I); I.premultiply(M); const e = I.elements; for (const a of ruut.get(floor(e[12] / C) + ',' + floor(e[14] / C)) || []) if (abs(e[12] - a.x) < .02 && abs(e[14] - a.z) < .02 && abs(e[13] - a.y) < .02) { a.tri.push({ o, i, M: I.clone() }); break; } } return; }
        const ix = q.index?.array, n = (ix ? ix.length : pa.count) / 3, om = new Map(), P3 = pa.array, st = pa.itemSize, E = M.elements;
        for (let t = 0; t < n; t++) {
          const i0 = ix ? ix[t * 3] : t * 3, x = P3[i0 * st], y = P3[i0 * st + 1], z = P3[i0 * st + 2], X = E[0] * x + E[4] * y + E[8] * z + E[12], Z = E[2] * x + E[6] * y + E[10] * z + E[14], c = ruut.get(floor(X / C) + ',' + floor(Z / C)); if (!c) continue;
          for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(pa, ix ? ix[t * 3 + k] : t * 3 + k).applyMatrix4(M);
          let best = null; for (const a of c) if (sees(a, v[0]) && sees(a, v[1]) && sees(a, v[2]) && (!best || a.w * a.d < best.w * best.d)) best = a; // a lamp on a table is the lamp's
          if (best) (om.get(best) || om.set(best, []).get(best)).push(t);
        }
        const mc = [].concat(o.material)[0]; if (mc.transparent && mc.opacity < .2) return;
        for (const [a, ts] of om) a.tri.push({ o, ts, n, P: pa.array, N: q.attributes.normal?.array, C: mc.vertexColors ? q.attributes.color?.array : null, I: ix, col: mc.color, M: M.clone() });
      });
    } catch (e) { veaks(e); } };
    function koopia(a) { // the very thing as one mesh of its own, standing at the origin
      const P = [], C = [], v = V(), [c, s] = box(a), maha = v => { const x = v.x - a.x, z = v.z - a.z; v.set(x * c - z * s, v.y - a.y, x * s + z * c); };
      const lisa = (M, pa, ca, col, i) => { v.set(pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2]).applyMatrix4(M); maha(v); P.push(v.x, v.y, v.z); ca ? C.push(ca[i * 3], ca[i * 3 + 1], ca[i * 3 + 2]) : C.push(col.r, col.g, col.b); };
      for (const q of a.tri || []) if (q.i === undefined) { for (const t of q.ts) for (let k = 0; k < 3; k++) lisa(q.M, q.P, q.C, q.col, q.I ? q.I[t * 3 + k] : t * 3 + k); }
        else { const g = q.o.geometry, pa = g.attributes.position, m = [].concat(q.o.material)[0], ix = g.index?.array; if (!pa.array) continue; const n = ix ? ix.length : pa.count; for (let k = 0; k < n; k++) lisa(q.M, pa.array, m.vertexColors ? g.attributes.color?.array : null, m.color, ix ? ix[k] : k); }
      if (P.length < 36) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); g.userData.yhine = 1;
      const m = new T.Mesh(g, M0), u = new T.Group(); u.add(m); return u;
    }
    const peidus = new Map(); // mesh -> Set of triangles taken away
    function peida(a, ara) { // out of its place, or back
      for (const q of a.tri) {
        const o = q.o;
        if (q.i !== undefined) { const m = new T.Matrix4(); if (ara) { o.getMatrixAt(q.i, m); q.oli = m.clone(); o.setMatrixAt(q.i, m.makeScale(0, 0, 0)); } else o.setMatrixAt(q.i, q.oli); o.instanceMatrix.needsUpdate = true; continue; }
        let s = peidus.get(o); if (!s) peidus.set(o, s = new Set()); for (const t of q.ts) ara ? s.add(t) : s.delete(t);
        if (s.size >= q.n) { o.visible = false; continue; } o.visible = true; if (q.I && !q.klon) { q.klon = 1; o.geometry = o.geometry.clone(); o.geometry.userData.yhine = 0; }
        const l = new Uint32Array((q.n - s.size) * 3); let j = 0; for (let t = 0; t < q.n; t++) if (!s.has(t)) for (let k = 0; k < 3; k++) l[j++] = q.I ? q.I[t * 3 + k] : t * 3 + k; o.geometry.setIndex(new T.BufferAttribute(l, 1));
      }
    }
    // ---- what is in the hand
    const hoitud = {}; // kind -> the last real one taken: the hand, the boot and the pawn man know it
    const mudel = k => hoitud[k]?.clone() || kuju(k);
    for (const k in L) G.item['h_' + k] = { n: L[k].n, two: L[k].k > 1 ? 1 : 0, jaab: 1, make: () => { const { k: viis } = L[k], g = new T.Group(), o = mudel(k), b = new T.Box3().setFromObject(o), s = b.getSize(V()), m = b.getCenter(V()); g.add(o);
      if (viis == 1) { o.position.set(-m.x, -m.y, -m.z); g.rotation.x = -1.45; g.position.y = .13; } else if (viis == 2) { const f = min(1, .8 / max(s.x, s.y, s.z)); g.scale.setScalar(f); o.position.set(-m.x, -m.y, -m.z); }
      else { if (s.y > s.x * 1.7 && s.y > 1.2) { o.position.set(-m.x, -m.y, -m.z); g.rotation.z = PI / 2; g.position.set(0, .86 + max(s.x, s.z) / 2 * .5, -.34); } else { o.position.set(-m.x, -b.min.y, -m.z); g.position.set(0, .76, -.34); } if (viis == 4) { g.rotation.y = PI / 2; g.position.z = -.75; } } return g; } };
    const kaes = () => { const h = G.S.hand; return h?.startsWith('h_') && L[h.slice(2)] ? h.slice(2) : null; };
    // ---- arms: over the head, the swing, the pumping
    let sw = 0, swK = 'loob', pea = null, tugi = null, roni = null, karu = null, vaata = 0;
    const kaed = m => { if (m.haaraK) return; m.haaraK = 1; const vana = m.g.updateMatrixWorld; m.g.updateMatrixWorld = function (f) { if (G.ALL[G.who]?.m === m) { const k = kaes(), A = (x, z, e) => { for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(x, 0, z * s); a.userData.k.rotation.x = e; } };
      if (sw > 0) { const p = 1 - sw / .6; if (swK == 'pumpa') A(-.3, .1, -1 - abs(sin(p * PI * 2)) * 1.2); else if (swK == 'tants') A(-1.5 + sin(p * 12), .6, -.4); else A(p < .45 ? -2.9 : -2.9 + (p - .45) * 4.5, .15, -.4); m.g.rotation.y = P.face + (swK == 'tants' ? p * PI * 4 : 0); }
      else if (k && L[k].k > 2 && !P.car && !P.drink && !P.sc) A(-2.85, -.18, -.25); } vana.call(this, f); }; };
    // ---- things that lie where they were left, and in the air
    const maas = [], lendab = [], killud = [], sobral = [];
    const siin = q => q.f ? (P.f === q.f || !P.f && W.lahedal?.has?.(q.f)) && !!q.g.parent : !P.f;
    function jata(k, x, y, z, a, f, o = mudel(k)) { const q = { k, g: o, f, x, y, z }; o.position.set(x, y, z); o.rotation.set(o.rotation.x, a, o.rotation.z); (f ? f.K.g : scene).add(o); if (f) { const [u, v] = W.kohalik(f, x, z); o.position.set(u, y - f.y, v); o.rotation.y = a - f.a; } maas.push(q); if (maas.length > 40) maas.shift().g.removeFromParent(); return q; }
    const tuba = () => P.f || null, pind = (x, z, y) => { const s = G.support(x, z, y + .6, P.f); return Number.isFinite(s) && s > y - 3 ? s : y; };
    function paneMaha(k = kaes()) { if (!k) return; const d = .7 + L[k].d / 2; let x = P.p.x + sin(P.face) * d, z = P.p.z + cos(P.face) * d; if (G.hits(x, P.p.y + .2, z, .25, .8, P.f)) { x = P.p.x; z = P.p.z; } G.setHand(null); const q = jata(k, x, pind(x, z, P.p.y), z, P.face, tuba()); fx('hit'); return q; }
    const rahvas = () => G.varu.rahvas?.inimesed || [], inimesed = (x, y, z, r) => [...(P.f ? P.f.inimesed : [...rahvas(), ...[...(W.lahedal || [])].flatMap(f => f.inimesed)])].filter(q => q.p && q.pose != 'magab' && hyp(q.p.x - x, q.p.z - z) < r && abs(q.p.y - y) < 2.5);
    const politsei = () => G.varu.politsei?.teade?.('vargus', P.p.x, P.p.z, true);
    function praod(x, y, z, a) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = '#eaf6ff'; g.lineWidth = 1.5; for (let i = 0; i < 11; i++) { const u = i * .6 + juh() * .3; g.beginPath(); g.moveTo(32, 32); g.lineTo(32 + cos(u) * 14 + juh() * 6, 32 + sin(u) * 14); g.lineTo(32 + cos(u + .2) * 31, 32 + sin(u + .2) * 31); g.stroke(); }
      const t = new T.CanvasTexture(c), m = new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }); m.userData.oma = 1; const q = new T.Mesh(new T.PlaneGeometry(.9, .9), m); q.position.set(x, y, z); q.rotation.y = a; scene.add(q); G.hiljem(25, () => { q.removeFromParent(); q.geometry.dispose(); t.dispose(); m.dispose(); }); }
    function puruks(k, x, y, z, f, o, terveks = 1) { // pieces for a moment, then it lies there whole
      fx('smash'); G.puff(V(x, y + .2, z), 14, L[k].c, { sp: 2.5, up: 2.5, s: .07 }); if (k == 'lumi') return; const l = []; for (let i = 0; i < 7; i++) { const s = .06 + juh() * .1, m = new T.Mesh(geo('kild', () => new T.TetrahedronGeometry(1)), mat(L[k].c)); m.scale.setScalar(s); m.position.set(x, y + .2, z); scene.add(m); l.push({ m, v: V((juh() - .5) * 4, 2 + juh() * 2.5, (juh() - .5) * 4) }); }
      killud.push({ l, t: 0, p: V(x, y, z), end: () => { if (!terveks) return; const q = jata(k, x, pind(x, z, y + .5), z, juh() * 6, f, o); G.puff(V(x, q.y + .3, z), 8, 0xffe27a, { sp: 1, up: 1, s: .04 }); utle(KOLKS); } });
    }
    function viska(alla) {
      const j = JOOK.includes(G.S.hand) && G.S.hand, k = j ? 'pudel' : kaes(); if (!k) return; const o = j ? jooginou(j) : mudel(k); G.setHand(null); const a = G.cam ? G.cv.yaw : P.face; P.face = a; const g = new T.Group(); o.position.y = -L[k].h / 2; g.add(o); const y = P.p.y + (alla ? 1.2 : 1.9); g.position.set(P.p.x + sin(a) * .5, y, P.p.z + cos(a) * .5); scene.add(g);
      const sp = alla ? 1 : L[k].k > 2 ? 7 : 11; lendab.push({ k, g, o, f: tuba(), v: V(sin(a) * sp, alla ? -3 : 3.2, cos(a) * sp), t: 0, tabas: new Set(), jook: j }); sw = .6; swK = 'loob'; fx('swing'); if (juh() < .6) utle(VISE, 1.6);
    }
    function maandu(q, sein) {
      const p = q.g.position, { k } = q; q.g.removeFromParent(); q.o.position.y = 0; const y = pind(p.x, p.z, p.y);
      if (sein && !q.f && juh() < .6) { praod(p.x - sin(P.face) * .05, p.y, p.z - cos(P.face) * .05, P.face + PI); fx('smash'); G.puff(p.clone(), 18, 0xbfe0ee, { sp: 2.5, up: 2.5, s: .05 }); G.hiljem(.9, () => utle(AKEN, 3, { p: V(p.x, p.y + 1, p.z) })); if (juh() < .4) politsei(); }
      const c = G.autod.find(c => !q.f && c.g.visible && hyp(c.p.x - p.x, c.p.z - p.z) < 2.3); if (c) { for (let i = 0; i < 6; i++) G.hiljem(i * .5, () => fx('horn')); G.toast('auto signaal hakkas nutma', 'bad'); }
      puruks(k, p.x - (sein ? sin(P.face) * .4 : 0), y, p.z - (sein ? cos(P.face) * .4 : 0), q.f, q.o, q.jook ? 0 : 1); /* a smashed drink stays smashed */
    }
    // ---- what can be taken
    const vaikne = () => !!(G.varu.puha?.() || W.ilm);
    function loose() { // a few things of our own lying about the city, the same ones every time
      const C = 22, I = floor(P.p.x / C), J = floor(P.p.z / C), soov = new Set();
      for (let i = I - 2; i <= I + 2; i++) for (let j = J - 2; j <= J + 2; j++) { const n = i + ',' + j; soov.add(n); if (omad.has(n)) continue; const h = W.sona(n + 'haara'), r = W.juhus(h); if (r() > .45) { omad.set(n, { ara: 1 }); continue; } const k = LOOSE[floor(r() * LOOSE.length)], x = (i + r()) * C, z = (j + r()) * C; if (window.SUVI?.on(x, z) > .3 && k != 'kivi') { omad.set(n, { ara: 1 }); continue; } /* no rubbish in the paradise */
        if (!W.on(x, z) || hyp(x - P.p.x, z - P.p.z) < 4) continue; const y = W.ground(x, z); if (W.vees(x, y, z) || W.hoone(x, z) || W.hits(x, y + .2, z, .8, 1.5) || (W.mask?.(x, z) || 0) >= 20) { omad.set(n, { ara: 1 }); continue; } const g = kuju(k), a = r() * 6; if (k != 'pudel') W.sulata(g); /* one piece instead of six */ g.position.set(x, y, z); g.rotation.y = a; if (k == 'pudel' || k == 'redel') { g.rotation.z = PI / 2; g.position.y += .06; } scene.add(g); omad.set(n, { k, g, x, y, z, a, f: null }); }
      for (const [n, q] of omad) if (!soov.has(n) && !(q.ara && !q.g)) { if (q.g) W.havita(q.g); omad.delete(n); }
    }
    const omad = new Map(), KRAAM = { purk: 'pudel', pudel: 'pudel', kruus: 'klaas', kast: 'kast', kott: 'taara', koonus: 'koonus', amber: 'lilleamber', suss: 'jalanoud', pall: null, kary: 'kary', leht: 'ajalehed' };
    function leia() {
      const fwd = P.face, mark = G.lugu1 && G.looMark(); let b = null, bs = 9;
      const vaata = (q, x, y, z, r, k) => { const dx = x - P.p.x, dz = z - P.p.z, d = hyp(dx, dz); if (d > .9 + r || abs(y - P.p.y) > 1.3) return; const a = d < .35 ? 0 : abs(wrap(atan2(dx, dz) - fwd)); if (a > 1.2) return; if (mark && hyp(x - mark[0], z - mark[2]) < 2.5) return; const s = d - r + a * .5; if (s < bs) { bs = s; b = { ...q, k, x, y, z }; } };
      for (const f of P.f ? [P.f] : W.lahedal || []) { if (!P.f && hyp(P.p.x - f.x, P.p.z - f.z) > f.rad + 2) continue; for (const a of [...f.asjad || [], ...f.lahtised || []]) { if (a.ara || !a.tri?.length) continue; const [x, z] = W.linna(f, a.x, a.z), r = min(a.w, a.d) / 2; if (abs(x - P.p.x) > 3 || abs(z - P.p.z) > 3 || !a.oma && f.tegud.some(t => !t.sc && hyp(t.x - a.x, t.z - a.z) < max(a.w, a.d) / 2 + .15)) continue; /* the room itself needs that one */ vaata({ t: 'tuba', f, a }, x, f.y + a.y, z, max(r, .2), a.n); } }
      if (!P.f) { for (const t of W.OSAD?.tanav?.loend().plaadid.values() || []) if (hyp(t.x + 128 - P.p.x, t.z + 128 - P.p.z) < 200) for (const q of t.tanav.l) { const k = TANAV[q.k.nimi]; if (k && abs(q.x - P.p.x) < 3 && abs(q.z - P.p.z) < 3) vaata({ t: 'tanav', q, tl: t }, q.x, q.y, q.z, k == 'pink' ? .6 : .3, k); } for (const q of omad.values()) if (q.g && !q.ara) vaata({ t: 'oma', q }, q.x, q.y, q.z, .3, q.k); }
      for (const q of G.varu.kraam?.asjad || []) { const k = KRAAM[q.typ]; if (k && !q.lendab && abs(q.p.x - P.p.x) < 3 && abs(q.p.z - P.p.z) < 3) vaata({ t: 'kraam', q }, q.p.x, q.p.y, q.p.z, .1, k); }
      for (const q of maas) if (siin(q)) vaata({ t: 'maas', q }, q.x, q.y, q.z, min(L[q.k].w, .6) / 2, q.k);
      return b;
    }
    function kastid(a, f, ara) { // its walls and seats go with it
      if (ara) { const r = hyp(a.w, a.d) / 2; a.kast = []; for (const b of f.kast.near(a.x, a.z, r)) { const x = b.c === undefined && !b.r ? (b.x0 + b.x1) / 2 : b.x, z = b.c === undefined && !b.r ? (b.z0 + b.z1) / 2 : b.z; if (hyp(x - a.x, z - a.z) < .05 + min(a.w, a.d) / 2 && b.y0 >= a.y - .02 && b.y1 <= a.y + a.h + .05) { a.kast.push([b, b.y0, b.y1]); b.y0 = b.y1 = -1e9; } } a.iste = f.istmed.filter(s => hyp(s.x - a.x, s.z - a.z) < min(a.w, a.d) / 2 + .05); for (const s of a.iste) { s.oliK = s.kinni; s.kinni = () => 1; } }
      else { for (const [b, y0, y1] of a.kast || []) { b.y0 = y0; b.y1 = y1; } for (const s of a.iste || []) s.kinni = s.oliK; }
    }
    const lukus = () => !!G.item[G.S.hand]?.jaab; // a mission's own thing in the hand stays there: nothing is grabbed, or it would be gone
    function haara(s) { if (lukus()) return;
      const { k } = s; let oma = null;
      if (s.t == 'tuba') { const { a, f } = s; const l = a.oma ? f.lahtised : f.asjad; try { const o = koopia(a); if (o) hoitud[k] = o; peida(a, true); if (!a.oma) kastid(a, f, true); } catch (e) { veaks(e); } a.ara = 1; l.splice(l.indexOf(a), 1); oma = () => { a.ara = 0; l.push(a); peida(a, false); if (!a.oma) kastid(a, f, false); }; }
      else if (s.t == 'tanav') { delete hoitud[k]; const l = s.tl.tanav.l; l.splice(l.indexOf(s.q), 1); const lx = s.x - s.tl.x, lz = s.z - s.tl.z; for (const r of s.tl.rad?.near(lx, lz, 1.2) || []) if (hyp(r.x - lx, r.z - lz) < 1) { r.r = 0; r.h = -1e9; } const kes = W.OSAD.tanav.loend().kes; if (kes) kes[0] += 999; }
      else if (s.t == 'oma') { delete hoitud[k]; s.q.g.removeFromParent(); s.q.g = null; s.q.ara = 1; }
      else if (s.t == 'kraam') { delete hoitud[k]; const l = G.varu.kraam.asjad, i = l.indexOf(s.q); if (i < 0) return; l.splice(i, 1); }
      else if (s.t == 'maas') { if (s.q.jook) { G.take(s.q.jook); if (G.S.hand != s.q.jook) return; } s.q.g.removeFromParent(); maas.splice(maas.indexOf(s.q), 1); if (s.q.jook) { utle(HAARE, 2); piir.visible = false; siht = null; return; } }
      G.take('h_' + k); if (G.S.hand != 'h_' + k) return; fx('pick'); utle(L[k].k > 2 ? RASKE : HAARE, 2); G.S.haara.n++; G.add(3, null); piir.visible = false; siht = null;
      if (G.S.haara.n == 1) G.toast('Balti jaama ees ostab mees kõike');
      if (s.t == 'maas' || k == 'lumi') return;
      const pood = P.f?.r?.b?.k == 'pood' || /prisma|pood|keskus|turg|alko/i.test(String(P.f?.koht || ''));
      if (pood && L[k].eur > 2) { for (let i = 0; i < 3; i++) G.hiljem(i * .7, () => fx('ring')); G.toast('piiks piiks piiks', 'bad'); }
      const om = inimesed(s.x, s.y, s.z, 6)[0]; if (om) { G.hiljem(.6, () => utle(OMANIK, 2.6, om)); if (juh() < .35) G.hiljem(4.5, () => { if (kaes() != k || om.p.distanceTo(P.p) > 6) return; G.setHand(null); if (oma) oma(); utle(TAGASI, 2.6, om); fx('slap'); }); }
      if (s.t == 'tanav' || pood && juh() < .5) politsei();
    }
    // ---- the joke uses: [button, what it does]
    const maha = () => paneMaha(); G.varu.haara = { maha }; const pahe = () => { const k = kaes(), o = mudel(k), m = G.ALL[G.who].m, g = new T.Group(); G.setHand(null); o.position.y = -L[k].h * (k == 'lamp' ? .9 : k == 'koonus' ? 0 : .6); if (k == 'lamp' || k == 'gloobus') g.scale.setScalar(.9); g.add(o); g.position.y = .32; m.head.add(g); pea = { k, g }; utle(PEAS); fx('boing'); for (const q of inimesed(P.p.x, P.p.y, P.p.z, 7).slice(0, 2)) G.hiljem(.8 + juh(), () => utle(KUMMARDAB, 2, q)); };
    const peast = () => { if (!pea) return; pea.g.removeFromParent(); const k = pea.k; pea = null; if (G.S.hand) jata(k, P.p.x, P.p.y, P.p.z, P.face, tuba()); else G.take('h_' + k); };
    const liigu = (s, l) => { sw = .6; swK = s; utle(l, 1.8); fx(s == 'pumpa' ? 'clank' : 'hit'); };
    const ERI = {
      pahe: ['Pane pähe', pahe], vari: ['Pane pähe', pahe],
      istu: ['Istu siiasamasse', () => { const k = kaes(), q = paneMaha(k); if (!q) return; const a = P.face + PI; q.g.rotation.y = q.f ? a - q.f.a : a; G.istu({ x: q.x, y: q.y, z: q.z, a, c: cos(a), s: sin(a) }, { x: 0, z: .02, a: 0, h: k == 'baaripukk' ? .75 : .45 }); utle(R('siin ma nüüd elan | keset teed on parim koht | tooge mulle menüü | ma olen siin juhataja'), 2.6); for (const p of inimesed(q.x, q.y, q.z, 9).slice(0, 2)) G.hiljem(1 + juh() * 2, () => utle(KUMMARDAB, 2, p)); }],
      pumpa: ['Pumpa', () => { liigu('pumpa', PUMP); G.S.drunk = max(0, G.S.drunk - .5); }], tants: ['Tantsi temaga', () => { liigu('tants', R('ta tantsib paremini kui mina | aeglane lugu, palun | me abiellume kevadel | ära astu mu varvastele')); fx('accordion'); }],
      nuusuta: ['Nuusuta', () => utle(NUUSK)], peks: ['Peksa seda', () => liigu('loob', PEKS)], loe: ['Uuri lähemalt', () => utle(LOE)], lemmik: ['Pane nimi', () => utle(LEMMIK)], tirin: ['Tee tirinat', () => { fx('ring'); utle(R('TIRRIN, eest | ratas ilma sõitmata, targem nii | see on nüüd jalutusratas')); }],
      sook: ['Söö ära', () => { const k = kaes(); G.setHand(null); fx('gulp'); utle(k == 'rohud' ? R('võtsin kõik värvid korraga | arst ütles üks, mina ütlesin karp | maitseb nagu kriit ja lubadused') : R('saia | jorr, saia | kuskilt leitud maitseb parem | parim enne eile | kõht ütles aitäh, sooled vaidlevad'), 2.2); if (k != 'rohud') G.add(5, 'sõid võõra toidu'); }],
      puruks: ['Viska vastu maad', () => viska(true)], telekas: ['Vaata seda õues', () => { const q = paneMaha(); if (q) { utle(R('pilti pole, aga sisu on parem | saade: must ruut, hea näitleja | juhet pole, ikka huvitav'), 3); G.add(5, 'vaatasid telekat ilma voolita'); } }],
      istuta: ['Istuta märk siia', () => { const k = kaes(), q = paneMaha(k); if (!q) return; q.g.rotation.z = (juh() - .5) * .2; utle(R('siin on nüüd ringtee | parkimine keelatud, just siin | linnavalitsus tänab | 30, sest ma ütlen'), 3); G.add(15, 'uus liikluskorraldus'); if ((W.mask?.(q.x, q.z) || 0) >= 20) for (let i = 0; i < 3; i++) G.hiljem(1 + i, () => fx('horn')); politsei(); }],
      roni: ['Toeta redel ja roni', () => { const q = paneMaha(); if (!q) return; const x = P.p.x, y = P.p.y, z = P.p.z, a = P.face; q.g.position.x = q.f ? q.g.position.x : x + sin(a) * .55; q.g.position.z = q.f ? q.g.position.z : z + cos(a) * .55; q.g.rotation.x = .14; const ylem = P.f ? min(1.1, (P.f.K.h || 3) - 2) : 1.9; roni = { t: 0, x, y, z, ylem }; P.sc = { redel: 1, x, y, z, face: a, eye: 1.6, out: [x, y, z, a] }; utle(R('üks pulk, teine pulk, hirm | ema, vaata | siit paistab Soome v ei paista | redel on vanem kui mina'), 3); }],
      karu: ['Sõida sellega', () => { const k = kaes(); if (P.f) return utle('toas ei lase, katsusin'); const o = mudel(k); G.setHand(null); let a = P.face, best = 0; for (let i = 0; i < 12; i++) { const u = P.face + i * PI / 6, d = P.p.y - W.ground(P.p.x + sin(u) * 6, P.p.z + cos(u) * 6); if (d > best + .15) { best = d; a = u; } } scene.add(o); karu = { k, o, a, t: 0, v: 3 }; P.sc = { karu: 1, x: P.p.x, y: P.p.y + (k == 'kary' ? .42 : .25), z: P.p.z, face: a, eye: 1.2, out: [P.p.x, P.p.y, P.p.z, a], pose: m => { for (const l of [m.legL, m.legR]) l.rotation.x = -1.4; for (const s of [m.armL, m.armR]) s.rotation.x = -1; m.body.position.y = -.55; } }; utle(R('PIDUREID POLE | JEEEE | kes siin juhib, mina ei | ema andesta'), 2.4); fx('swing'); }]
    };
    function karuLopp(kukk) { const q = karu; if (!q) return; karu = null; const x = P.p.x, z = P.p.z; P.sc = null; P.p.y = pind(x, z, P.p.y); const g = jata(q.k, x + sin(q.a) * (kukk ? 1 : .8), P.p.y, z + cos(q.a) * (kukk ? 1 : .8), q.a, null, q.o); if (G.hits(g.x, g.y + .2, g.z, .3, .8)) { g.g.position.set(x, P.p.y, z); g.x = x; g.z = z; } if (kukk) { fx('smash'); G.puff(V(x, P.p.y + .5, z), 16, 0xd8d8d8, { sp: 3, up: 3 }); utle(R('AI KRT, SEIN | parkisin | see oli pidur | üheksa punkti kümnest'), 2.4); G.add(10, 'kärurallis finišis'); } }
    function roniLopp() { if (!roni) return; const q = roni; roni = null; if (P.sc?.redel) P.sc = null; P.p.set(q.x, q.y, q.z); fx('hit'); }
    // ---- the pawn man by Balti jaam
    let mees = null, katus = null; const PX = -142, PZ = -1322;
    function pandimees() { const d = hyp(P.p.x - PX, P.p.z - PZ); if (P.f || d > 80) { if (mees) mees.g.visible = false; return; } if (!mees) { if (!W.on(PX, PZ)) return; const [x, z] = W.vaba(PX, PZ), y = W.support(x, z, W.ground(x, z) + 1), g = new T.Group(); for (const s of [-.11, .11]) tykk(g, 0x2a2e38, s, .42, 0, .16, .84, .2); tykk(g, 0x5a4630, 0, 1.15, 0, .52, .66, .3); tykk(g, 0xe0b090, 0, 1.64, 0, .26, .28, .26); tykk(g, 0x23582e, 0, 1.82, 0, .3, .12, .3); for (const s of [-.33, .33]) tykk(g, 0x5a4630, s, 1.14, 0, .12, .62, .16); tykk(g, 0xd8c890, .55, .25, .1, .6, .5, .4); g.position.set(x, y, z); scene.add(g); mees = { g, p: V(x, y, z) }; } mees.g.visible = true; mees.g.rotation.y = atan2(P.p.x - mees.p.x, P.p.z - mees.p.z); }
    function muu(k) { const e = L[k].eur; G.setHand(null); G.eur += e; fx('cash'); utle(PANDI, 2.6, { p: mees.p }); G.toast(`müüsid: ${L[k].n}, +${e} €`); G.S.haara.muud++; G.add(20, null); }
    // ---- the outline of the one that would be taken
    const piir = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1, 1, 1)), new T.LineBasicMaterial({ color: 0xffe27a, transparent: true, opacity: .75 })); piir.visible = false; scene.add(piir);
    function joon(s) { piir.visible = !!s; if (!s) return; const q = L[s.k], a = s.a, w = a?.w ?? q.w, h = a?.h ?? (s.k == 'pudel' || s.k == 'redel' ? .15 : q.h), d = a?.d ?? q.d; piir.scale.set(w + .06, h + .04, d + .06); piir.position.set(s.x, s.y + h / 2, s.z); piir.rotation.y = a ? s.f.a + a.a : s.q?.g ? s.q.g.rotation.y + (s.q.f?.a || 0) : s.q?.a || 0; }
    // ---- wrapping "Löö": with a thing in the hand the swing is with the thing
    function loo() { const k = kaes(), K = G.varu.kaklus; if (!k || P.sc || P.car || P.drink || vaikne()) return false; if (sw > 0) return true; const q = K.siht; sw = .6; swK = 'loob'; fx('swing'); G.hiljem(.3, () => { if (kaes() != k) return; const x = P.p.x + sin(P.face) * .9, z = P.p.z + cos(P.face) * .9;
      if (q) { K.loo(q, { kohe: 1 }); utle(LOOB, 1.6); if (juh() < .3) { const o = mudel(k); G.setHand(null); puruks(k, x, pind(x, z, P.p.y), z, tuba(), o); } } else if (G.hits(x, P.p.y + .8, z, .25, .5, P.f)) { fx('clank'); G.puff(V(x, P.p.y + 1.1, z), 9, L[k].c, { sp: 2, up: 2, s: .05 }); if (!P.f && juh() < .25) { praod(x - sin(P.face) * .1, P.p.y + 1.3, z - cos(P.face) * .1, P.face + PI); fx('smash'); G.hiljem(1, () => utle(AKEN, 3, { p: V(x, P.p.y + 2, z) })); } } }); return true; }
    let mahitud = null; const mahi = () => { const K = G.varu.kaklus; if (!K || K === mahitud) return; mahitud = K; const vana = K.lyyk; K.lyyk = () => loo() || vana(); };
    // ----
    let siht = null, t = 0, seis = 0, lx = 0, lz = 0, lugu = null;
    const lahti = () => { siht = null; joon(null); peast(); roniLopp(); karuLopp(); for (const q of lendab) q.g.removeFromParent(); lendab.length = 0; for (const s of sobral) s.o.removeFromParent(); sobral.length = 0; if (tugi) { tugi.g.own = null; tugi = null; } katus?.o.removeFromParent(); katus = null; };
    return {
      id: 'haara', seesKa: 1, fresh: () => ({ n: 0, muud: 0 }), start() { lahti(); for (const q of [...maas]) q.g.removeFromParent(); maas.length = 0; }, cont() { this.start(); },
      tick(dt) {
        mahi(); const m = G.ALL[G.who]?.m; if (m) kaed(m); if (sw > 0) sw -= dt;
        if (G.lugu1 !== lugu) { lugu = G.lugu1; if (lugu) { peast(); if (kaes() && L[kaes()].k > 1) paneMaha(); } }
        for (let i = lendab.length - 1; i >= 0; i--) { const q = lendab[i], p = q.g.position; q.t += dt; let lopp = 0;
          for (let n = 0; n < 4 && !lopp; n++) { const h = dt / 4; q.v.y -= 13 * h; const x = p.x + q.v.x * h, y = p.y + q.v.y * h, z = p.z + q.v.z * h; if (q.t > .02 && G.hits(x, y - .1, z, .15, .2, q.f)) { lopp = G.hits(x, y + .5, z, .15, .2, q.f) ? 2 : 1; break; } p.set(x, y, z); if (q.v.y < 0 && y <= pind(x, z, y) + .15) lopp = 1; }
          q.g.rotation.x += dt * 5; q.g.rotation.z += dt * 2;
          if (!lopp) for (const h of [...inimesed(p.x, p.y - 1.2, p.z, 1.1), ...G.crew.filter(g => !g.own && g.st != 'sees' && g.p.distanceTo(P.p) > 1.2 && hyp(g.p.x - p.x, g.p.z - p.z) < .8)]) { if (q.tabas.has(h) || p.y > h.p.y + 2.3) continue; q.tabas.add(h); const r = juh(); if (r < .25 && q.k != 'lumi') { utle(PYYAB, 2.4, h); fx('pick'); q.g.removeFromParent(); lendab.splice(i, 1); const x = h.p.x, z = h.p.z, y0 = h.p.y; G.hiljem(2.5, () => jata(q.k, x + .5, pind(x + .5, z, y0 + .5), z, 0, q.f, (q.o.position.y = 0, q.o))); lopp = 3; } else if (r < .7) utle(KUMMARDAB, 2, h); else { utle(KUMMARDAB, 2, h); G.varu.kaklus?.loo?.(h, { kohe: 1, kindel: 1 }); lopp = 1; } break; }
          if (lopp == 3) continue; if (!lopp && q.t > 4) lopp = 1; if (lopp) { lendab.splice(i, 1); maandu(q, lopp == 2 || Math.abs(q.v.y) < 4 && G.hits(p.x + q.v.x * .05, p.y, p.z + q.v.z * .05, .2, .2, q.f)); } }
        for (let i = killud.length - 1; i >= 0; i--) { const q = killud[i]; q.t += dt; for (const s of q.l) if (q.t < 1.1) { s.v.y -= 10 * dt; s.m.position.addScaledVector(s.v, dt); if (s.m.position.y < q.p.y + .05) { s.m.position.y = q.p.y + .05; s.v.set(0, 0, 0); } s.m.rotation.x += s.v.y * dt; } else s.m.position.lerp(q.p, min(1, dt * 7)); if (q.t > 1.7) { for (const s of q.l) s.m.removeFromParent(); killud.splice(i, 1); q.end(); } }
        for (let i = sobral.length - 1; i >= 0; i--) { const s = sobral[i]; if ((s.t -= dt) < 0) { s.o.removeFromParent(); sobral.splice(i, 1); const g = s.g; utle('mul sai kõrini, võta ise', 2.4, g); jata(s.k, g.p.x + .4, pind(g.p.x + .4, g.p.z, g.p.y), g.p.z, 0, g.f || null); } }
        if (tugi && kaes() != tugi.k) { tugi.g.own = null; tugi.g.wasG = true; tugi = null; } if (!tugi && kaes() && L[kaes()].k == 4) { const g = G.crew.find(g => !g.own && !g.job && g.st != 'sees' && g.f === P.f && g.p.distanceTo(P.p) < 8); if (g) { tugi = { g, k: kaes() }; g.own = (dt, t, g) => { const x = P.p.x - sin(P.face) * 1.6, z = P.p.z - cos(P.face) * 1.6, v = !P.car && hyp(x - g.p.x, z - g.p.z) > .03; g.p.set(x, P.p.y, z); g.m.g.visible = !P.car; G.pose(g.m, t, v ? 1 : 0); g.m.g.position.copy(g.p); g.m.g.rotation.y = P.face; for (const a of [g.m.armL, g.m.armR]) { a.rotation.set(-2.85, 0, 0); a.userData.k.rotation.x = -.25; } }; utle(R('oot, ma võtan teisest otsast | tõstame koos, mina kergema otsa | miks alati mina'), 2.4, g); } }
        if (karu) { const q = karu; q.t += dt; const h = P.sc?.karu, slope = W.ground(P.p.x, P.p.z) - W.ground(P.p.x + sin(q.a), P.p.z + cos(q.a)); q.v = max(1.5, min(9, q.v + (slope * 14 - .6) * dt)); const x = P.p.x + sin(q.a) * q.v * dt, z = P.p.z + cos(q.a) * q.v * dt, y = G.support(x, z, P.p.y + .4);
          if (!h) karuLopp(); else if (q.t > 6) karuLopp(); else if (!W.on(x, z) || G.hits(x + sin(q.a) * .4, y + .3, z + cos(q.a) * .4, .3, 1) || y > P.p.y + .5) karuLopp(true); else { P.p.set(x, y, z); P.face = q.a; h.x = x; h.z = z; h.y = y + (q.k == 'kary' ? .42 : .25); q.o.position.set(x, y, z); q.o.rotation.y = q.a + (q.k == 'kary' ? 0 : PI / 2); } }
        if (katus && abs(katus.c.s) > 13) { const q = katus; katus = null; q.o.removeFromParent(); const b = G.loc(0, -3, q.c); puruks(q.k, b.x, pind(b.x, b.z, q.c.p.y), b.z, null, (q.o.position.set(0, 0, 0), q.o)); utle(R('katuselt lendas midagi | see polnud kinni | tahavaatepeeglis lendab mööbel'), 2.4); }
        if (roni) { if (!P.sc?.redel) roniLopp(); else { roni.t += dt; const y = roni.y + min(1, roni.t / 2) * roni.ylem; P.sc.y = y; P.p.y = y; if (roni.t > 9) roniLopp(); } }
        if (pea && (P.car || kaes() == pea.k)) peast();
        if ((t -= dt) > 0) return; t = .2; pandimees(); if (!P.f) loose();
        seis = hyp(P.p.x - lx, P.p.z - lz) < .1 ? seis + .2 : 0; lx = P.p.x; lz = P.p.z;
        siht = !kaes() && !lukus() && !P.sc && !P.car && !P.lend && !G.cine && !G.siire && G.S.mode == 'play' && !vaikne() ? leia() : null; joon(siht);
      },
      opts(o) {
        if (P.sc) { if (P.sc.redel) o.push(G.opS('haara_alla', 'Roni alla', roniLopp)); if (P.sc.karu) o.push(G.opS('haara_maha', 'Hüppa maha', () => karuLopp())); return; }
        if (vaikne() || P.lend || P.car) return; const k = kaes(), lisa = (id, l, fn, taga = .4) => o.push({ ...G.op('haara_' + id, l, fn), taga });
        if (katus && !k && !lukus() && !P.f && katus.c === G.autod[0] && katus.c.p.distanceTo(P.p) < 3.4) lisa('katuselt', `Võta katuselt ${L[katus.k].n}`, () => { katus.o.removeFromParent(); G.take('h_' + katus.k); katus = null; }, -1);
        if (pea) lisa('peast', `Võta ${L[pea.k].n} peast`, peast);
        if (k) { if (P.drink) return; const q = L[k], opel = G.autod[0];
          if (mees?.g.visible && q.eur && mees.p.distanceTo(P.p) < 2.6) lisa('muu', `Müü pandimehele (${q.eur} €)`, () => muu(k), -1);
          if (!P.f && opel.g.visible && !opel.oma && !G.lugu1 && opel.p.distanceTo(P.p) < 3.6) { const b = G.loc(0, -2.5, opel); if (hyp(P.p.x - b.x, P.p.z - b.z) < 1.8) lisa('paka', 'Pane pagasnikusse', () => { G.pagas.push('h_' + k); G.setHand(null); fx('clank'); utle(R('pagasnik ägises | mahtus, küsimusi pole | Greg tee ruumi'), 2); }, .1); else lisa('katus', 'Pane katusele', () => { const u = mudel(k); G.setHand(null); u.position.set(0, 1.55, -.3); opel.g.add(u); if (katus) katus.o.removeFromParent(); katus = { k, o: u, c: opel }; fx('hit'); utle('kinni pole, usk hoiab', 2); }); }
          lisa('viska', 'Viska', () => viska()); lisa('maha', `Pane ${q.n} maha`, maha); if (ERI[q.eri]) lisa('eri', ERI[q.eri][0], ERI[q.eri][1]);
          const g = G.crew.filter(g => !g.own && !g.job && g.st != 'sees' && g.f === P.f && !sobral.some(s => s.g === g) && g.p.distanceTo(P.p) < 1.9)[0];
          if (g && q.k < 4) lisa('anna', 'Anna sõbrale', () => { const u = mudel(k); G.setHand(null); const big = q.k > 1, h = new T.Group(); h.add(u); if (big) { h.position.set(0, .15, .38); h.scale.setScalar(min(1, .7 / max(q.w, q.h, q.d))); g.m.torso.add(h); } else { g.m.hand.add(h); } sobral.push({ g, k, o: h, t: 40 }); fx('pick'); utle(SOBER, 2.6, g); });
        } else if (JOOK.includes(G.S.hand) && !P.drink) lisa('viska', 'Viska', () => viska());
        else if (siht && !lukus()) lisa('v', 'Haara ' + L[siht.k].n, () => { const s = leia(); if (s) haara(s); }, 1);
        else if (!P.f && seis > 2.5 && !G.S.hand && !G.lugu1) lisa('lumi', 'Haara lund', () => { delete hoitud.lumi; G.take('h_lumi'); fx('pick'); utle(R('käed külmad, süda soe | ma teen kuuli | kollast lund ei võta'), 2); }, 2);
      },
      loend: () => ({ L, maas, omad, lendab, get siht() { return siht; }, leia, haara, viska })
    };
  });
}
