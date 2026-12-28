// The drink shops: one table of everything they sell, our own drawn labels, the bottles, what each does, the bag and the boot, and the room all the shops share.
// For others: G.varu.alko = { KAUP, leia(key), pood(K, shop), valik(seed, n), kott(), lahti() }.
{
  const R = s => s.trim().split(/\s*\n\s*|\s*\|\s*/);
  // name; kind; %; €; strength; effect; face; body colour; label colour; shape (p bottle, l flat, c can, v wine, k square); joke on the shelf; taste
  const TABEL = `
Laudur;viin;40;9;26;;krimps;#dfeff2;#d8302c;p;rahva oma, rahvas ei mäleta;maitseb nagu teisipäev
Viru Vägev;viin;80;15;40;viru;raud;#cfe6d6;#efe6c8;l;pull sildil on ka purjus;pealekas tegi elu tagasi
Kalamaja Selge;viin;40;8.5;24;;krimps;#e4f4f6;#1f6fc4;p;selge on ainult silt;selgus kadus kohe
Buss nr 3;viin;38;6.5;22;aeglane;krimps;#e8f0ee;#e0a52c;p;hilineb, aga tuleb kindlasti;sõitsin peatusest mööda
Vaese Mehe Kristall;viin;37.5;4.9;20;kroox;krimps;#eef2f2;#8a8f94;p;kristall on plastik;keel küsis vabandust
Tädi Maie Selgeke;viin;45;11;30;nutt;nutt;#e2efe8;#8a5ab0;p;tädi ise ei mäleta retsepti;Maie tädi, anna andeks
Lasna Sügis;viin;40;7;25;julge;raud;#d8e8ee;#5a4a3a;k;maitseb nagu trepikoda 9. korrusel;liftis oli juba mugavam
Karu Kurk;viin;42;12;27;soe;naer;#dfeedd;#3f7a3a;p;kurk on sees, karu väljas;kurk tegi lõuna ära
Põrand ja Lagi;viin;50;14;33;mall;raud;#dcebf4;#111111;k;kaks suunda, üks pudel;lagi oli enne all
Naabri Muti Pisar;viin;39;8;23;nutt;nutt;#e6eef8;#d86a8a;p;kogutud rõdult;soolane nagu reaalsus
Põhjakonn;viin;43;13;28;laul;naer;#d4ecd8;#1f5a3c;p;konn sildil laulab öösel;krooks, täiesti iseenesest
Riigikogu Puhas;viin;40;19;26;raha;naer;#f4f4f0;#1f3a6c;p;tulumaks sisse arvestatud kaks korda;lubasin end maha jätta, tõstsin hoopis
Pitsi Peeter;viin;35;5.5;19;;krimps;#eaf4f4;#c94b3a;l;taskusse, Peeter ei küsi;Peeter läks õigesse taskusse
Jääauk;viin;40;10;25;kaine;raud;#d0eaff;#2f9fd0;p;talisuplus pudelis;aju tõusis püsti ja külmus
Metsavaht;viin;48;16;31;kiire;raud;#d8e4cc;#4a5a3a;k;metsa ei lase, pudelisse laseb;jalad tahtsid Raplasse
Koidu Tänava Eliit;viin;40;34;26;julge;naer;#f0f0e8;#c9a63c;k;kallis, sest karp;sama viin, kallim peavalu
Laudur Mustikas;viin;21;7.5;16;;naer;#3d4f9e;#e8d9ff;p;tervislik, ütleb silt ise;sinised hambad, valge süda
Viru Vägev õlu;olu;5.2;1.6;7;;krimps;#7a4a1a;#1f5a3c;v;pull jõi enne ise ära;kõht küsis leiba
Sadama õlu;olu;4.7;1.3;6;kroox;krimps;#6a3a14;#1f6fc4;c;laevalt maha jäänud;kajakas vaatas kadedalt
Õismäe Ringi õlu;olu;5;1.5;7;;naer;#8a5a1a;#d6342c;c;sõidab ringiga tagasi;sama maja teist korda
Must Konn tume õlu;olu;7.5;3.2;11;uni;uni;#2a1608;#3f8f45;v;paks nagu leib ja sama vaikne;laud läks pehmeks
Kange Vanaema õlu;olu;8;1.9;12;mall;raud;#a86a10;#8a2a2a;c;vanaema ei tee nalja;vanaema andis vastu kõrvu
Saunamehe õlu;olu;4.2;1.2;5;soe;naer;#b98a2a;#e0a52c;c;parim leiliruumis, halvim autos;higi tuli tagasi sisse
Kerbi Köhaõlu;olu;5.6;2.4;8;laul;naer;#5a3010;#4a4a4a;v;suitsuga pruulitud;köha läks duuriks
Alkovaba õlu;olu;0;1.1;0;kaine;nutt;#c9a86a;#eeeeee;c;mõte on õige, sisu puudub;häbi, puhas häbi
Longero klassik;longero;5.5;2.5;8;;naer;#9fd4ee;#7cc4e4;c;greip, mis elas kunagi;suvi käis korra suus
Longero arbuus;longero;5.5;2.6;8;;naer;#f07a8a;#2f8f5a;c;arbuus pole teda näinud;seemned olid peas
Longero Sünge Sidrun;longero;7;2.9;10;nutt;nutt;#d8d070;#2b2b30;c;sidrun kaotas töö;hapu nagu palgapäev
Saunalongero;longero;6;3;9;soe;naer;#d0b080;#8a5a2a;c;maitseb nagu vihaleht;keris ütles tere
Kange longero 9%;longero;9;3.4;13;julge;raud;#b8e0b0;#c94b3a;c;limonaad hambaid krigistab;julgus tuli, mõistus läks
Longero jõhvikas;longero;5;2.4;7;;krimps;#d85060;#f0f0ee;c;soo tervitab;suu tõmbas kokku nagu rahakott
Õunaraev siider;siider;4.5;2.2;6;kroox;naer;#e8c040;#7ab030;v;õunad olid vihased;kõhus käib arutelu
Pirnipauk siider;siider;4.5;2.2;6;;naer;#e0d870;#c0902a;v;pirn on lahkunud;mulli läks ninna
Kuiv kui Kalamaja siider;siider;6;4.9;9;;krimps;#d8c878;#6a8a9a;v;hipster noogutab juba;kuiv nagu nende jutt
Vana Tallinlane;liker;45;13;24;soe;naer;#5a2a10;#c9a63c;k;turist ostab, kohalik häbeneb;nagu piparkook mis lööb
Vaarika Reetur;liker;20;8;14;;naer;#c02050;#ffd0dc;p;magus kuni hommikuni;ma ei näinud seda tulemas
Koorekummitus;liker;17;9.5;12;uni;uni;#d8c0a0;#6a4a3a;p;nagu jäätis mis mäletab;padi tuli meelde
Ürdiõudus;liker;39;11;20;kaine;krimps;#2a3a1a;#e0d8a0;k;ravim, arst ei soovita;haigus ehmus ära
Kohvikas;liker;24;10;15;kiire;raud;#3a1a08;#e8d9b0;p;uni saabub järgmisel nädalal;süda teeb kohvipausi trummil
Mõisaproua vein;vein;12;4.5;10;nutt;nutt;#5a1a28;#f0e0c0;v;proua lahkus, vein jäi;tundsin end vaesena, elegantselt
Kopli Château;vein;11;3.2;9;julge;krimps;#4a1020;#d8c070;v;mis mõis, see on garaaž;tanniin ja natuke diisel
Valge Vabandus vein;vein;12;5.5;10;;naer;#e0e0a0;#3a5a2a;v;viiakse ämmale;vabandus vastu võetud
Glögi Jõuluõudus;vein;10;4;9;soe;naer;#7a1a20;#2f6a34;v;jõulud kestavad augustini;kaneel tegi silma
Kalevipoja Kuld;vein;13;120;14;raha;raud;#c8a030;#f4e8b0;v;sada kakskend eurot, neelad aeglaselt;maitseb nagu üür
Poleeritud Mõis konjak;liker;40;58;24;raha;raud;#8a4a10;#111111;k;tammevaadis, mille Alx varastas;kallis, pead kaks korda neelama
Monster roheline;energia;0;2;0;kiire;raud;#101410;#7dd03a;c;une asendaja;põlved on mootorid
Monster valge;energia;0;2.2;0;kiire;raud;#f0f0f0;#9aa4ae;c;sama karjumine, viisakamalt;süda saatis smsi
Monster mango;energia;0;2.2;0;kiire;naer;#e08a20;#101410;c;mango sai kõvasti karta;mango karjub maos
Monster must;energia;0;2.4;0;kiire;raud;#08080a;#c94b3a;c;öövahetus purgis;näen läbi seina, seal on teine sein
Znero;energia;0;1.5;0;pealekas;naer;#f2951f;#fff3d6;p;oranž limonaad, pealekate kuningas;oranž, nagu lapsepõlv ilma maksudeta
Kali Vana Hea;energia;0;1.4;0;kaine;naer;#4a2a10;#d8b060;p;vanaema lubab;mul on jälle viieaastane kõht
`.trim().split('\n').map(l => { const [nimi, liik, vol, hind, joob, ef, nagu, keha, silt, kuju, nali, maitse] = l.split(';'), k = 'a_' + nimi.toLowerCase().replace(/õ/g, 'o').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '_'); return { k, nimi, liik, vol: +vol, hind: +hind, joob: +joob, ef, nagu, keha, silt, kuju, nali, maitse }; });
  const LIIK = { viin: 'VIINAD', olu: 'ÕLLED', longero: 'LONGEROD', siider: 'SIIDRID', liker: 'LIKÖÖRID', vein: 'VEINID', energia: 'MONSTERID JA MUU' };
  const KOTT = 12, eur = n => `${n % 1 ? n.toFixed(2).replace('.', ',') : n} €`;
  const hele = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .6 + (n & 255) * .1 > 140; };
  // our own label, drawn into any size
  function sildiJoon(g, x, y, w, h, p) {
    const ink = hele(p.silt) ? '#1a1410' : '#fff', i = TABEL.indexOf(p); g.save(); g.translate(x, y); g.scale(w / 64, h / 64); g.fillStyle = p.silt; g.fillRect(0, 0, 64, 64); g.strokeStyle = ink; g.lineWidth = 1.5; g.strokeRect(3, 3, 58, 58);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; const sonad = p.nimi.toUpperCase().split(' '), read = []; for (const s of sonad) { const v = read[read.length - 1]; if (v && (v + ' ' + s).length <= 9) read[read.length - 1] = v + ' ' + s; else read.push(s); } read.slice(0, 3).forEach((s, n) => { g.font = `bold ${Math.min(13, 92 / Math.max(5, s.length) + 2)}px "Lilita One","Arial Black",sans-serif`; g.fillText(s, 32, 12 + n * 12, 54); });
    g.beginPath(); if (i % 4 == 0) g.arc(32, 45, 6, 0, 7); else if (i % 4 == 1) { g.moveTo(24, 50); g.lineTo(32, 38); g.lineTo(40, 50); } else if (i % 4 == 2) g.rect(25, 41, 14, 8); else { g.ellipse(32, 45, 10, 4, 0, 0, 7); } g.fill();
    g.font = '9px sans-serif'; g.fillText(p.vol + '%', 32, 57); g.restore();
  }
  // the shapes are level 1's (pudelid.js): the favourites as they are there, our own brands in the same shapes with their own labels
  const LEMMIK = { 'Laudur': 'laua', 'Viru Vägev': 'viru', 'Monster roheline': 'monster', 'Longero klassik': 'longero', 'Znero': 'znero' };
  const vorm = p => p.liik == 'viin' ? p.kuju == 'l' ? 'viru' : 'laua' : p.liik == 'energia' ? p.kuju == 'c' ? 'monster' : 'laua' : p.liik == 'longero' || p.liik == 'siider' ? 'longero' : p.liik == 'olu' ? 'beer' : 'laua';
  const jook = p => LEMMIK[p.nimi] || window.Pudelid.margi(p.k, { kuju: vorm(p), silt: (g, w, h) => sildiJoon(g, 0, 0, w, h, p), keha: p.keha, ...(vorm(p) == 'laua' && p.liik != 'viin' ? { klaas: p.keha } : {}) });

  Osa(G => {
    const { T, P, W, say, toast, add, op, pick, clamp } = G, KAUP = TABEL, leia = k => KAUP.find(p => p.k == k);
    const J = () => { const s = G.S.alko; if (!s || !s.kott) G.S.alko = { kott: [], paev: 1, kell: null, dok: 0, maits: 0, ostud: 0, kiire: 0, ...s }; return G.S.alko; };
    const oo = () => G.S.kell >= 22 || G.S.kell < 10, lahti = () => !oo() || G.S.lugu?.id != 'enne_kummet'; // only that mission has the shop closing at ten; otherwise they sell at night too, quietly
    let vii = {}; const jarg = (n, l) => { let i; do i = Math.random() * l.length | 0; while (l.length > 1 && i === vii[n]); vii[n] = i; return l[i]; };

    // ---------- the thing in the hand
    const mudel = p => window.Pudelid.uks(jook(p), p.nimi == 'Viru Vägev' || p.nimi == 'Znero' ? 1.2 : 1.5);
    for (const p of KAUP) G.item[p.k] = { n: p.nimi, joob: p.joob, make: () => mudel(p) };

    // ---------- what each does
    const EF = {
      kiire: () => { J().kiire = 35; P.kiirus = 1.3; toast('jalad said loa', ''); },
      aeglane: () => { J().kiire = -25; P.kiirus = .75; say(P, 'ma kõnnin graafiku järgi, graafik valetab', 2.6); },
      uni: () => { J().kiire = -20; P.kiirus = .8; say(P, 'ma haigutan nii et Kopli kuuleb', 2.6); },
      kaine: () => { G.S.drunk = Math.max(0, G.S.drunk - 12); toast('natuke selgem, kahjuks', ''); },
      raha: () => { if (Math.random() < .4) { const n = pick([1, 2, 5]); G.eur = G.S.eur + n; add(30, `taskust tuli ${n} €, kallis jook toob raha`); } else say(P, 'rikas olla on imelik, väsitab', 2.6); },
      mall: () => { if (G.S.drunk > 30 && Math.random() < .35) G.hiljem(1.7, () => G.varu.jook?.mall?.()); },
      kroox: () => G.hiljem(.8, () => G.fx('kroox')),
      soe: () => say(P, jarg('soe', ['jalad lähevad Kanaaridele', 'seest on juuli', 'võtan jope ära, väljas on miinus viis']), 2.6),
      laul: () => G.hiljem(1.4, () => say(G.crew.find(g => g.id == 'kerb' && g.p.distanceTo(P.p) < 12) || P, jarg('laul', ['laulan nüüd kõigi eest', 'oi ma olen purjus, la la', 'see on hümn, püsti']), 2.8)),
      julge: () => { G.fx('swear'); say(P, jarg('julge', ['MA LÄHEN RÄÄGIN LINNAPEAGA', 'kes siin tahab minuga käsi suruda', 'ma helistan ülemusele. kohe. rsk']), 2.8); },
      nutt: () => say(P, jarg('nutt', ['ta blokkis mu ära aastal 19', 'keegi ei küsi kuidas MINUL läheb', 'Opel on ainus kes mind mõistab']), 2.8),
      pealekas: () => {}, viru: () => G.hiljem(.6, () => { const g = G.crew.find(g => g.p.distanceTo(P.p) < 10); if (g) say(g, pick(['Terviseks!', 'uhhhh', 'anna pealekat', 'shot o clock rsk', 'ÜKS VEEL', 'Jorrrr!']), 2.4); })
    };
    const NAOD = { krimps: (m, t) => { m.head.rotation.y = Math.sin(t * 16) * .35; m.head.rotation.x = .25; }, naer: (m, t) => { m.head.rotation.x = -.35; m.torso.rotation.x = -.1 + Math.sin(t * 14) * .05; }, nutt: m => { m.head.rotation.x = .6; m.torso.rotation.x = .25; }, raud: (m, t) => { m.head.rotation.x = -.6; m.armL.rotation.z = 1.1; m.armR.rotation.z = -1.1; }, uni: (m, t) => { m.head.rotation.x = .45; m.head.rotation.z = Math.sin(t * 1.5) * .25; } };
    function grimass(p) { if (P.sc || P.car || G.S.lugu) return; const o = [P.p.x, P.p.y, P.p.z, P.face], sc = P.sc = { x: o[0], y: o[1], z: o[2], face: P.face, eye: 1.5, out: o, pose: (m, t) => { G.pose(m, t, 0); NAOD[p.nagu]?.(m, t); } }; G.hiljem(1.3, () => { if (P.sc === sc) { P.sc = null; P.p.set(o[0], o[1], o[2]); P.wasG = true; } }); }
    function joodud(p) { J(); EF[p.ef]?.(); G.hiljem(.1, () => grimass(p)); G.hiljem(3, () => { if (!G.says.length) say(P, p.maitse, 2.6); }); }

    // ---------- the bag
    const pudeleid = () => J().kott.length;
    const paneKotti = k => { if (pudeleid() >= KOTT) { toast('kott on täis, sangad nutavad', 'bad'); return false; } J().kott.push(k); G.fx('clank'); return true; };
    function votaKotist(k) { const s = J(), i = s.kott.indexOf(k); if (i < 0) return; s.kott.splice(i, 1); const h = G.S.hand; if (h && leia(h)) s.kott.push(h); G.take(k); }
    function kottLeht() { const m = new Map(); for (const k of J().kott) m.set(k, (m.get(k) || 0) + 1); G.vali(`Kott, ${pudeleid()} / ${KOTT}`, [...m].map(([k, n]) => ({ label: leia(k).nimi + (n > 1 ? ` (${n})` : ''), fn: () => votaKotist(k) }))); }
    let kott = null, kottW = null; function kotiMudel() { const on = pudeleid() > 0 && !P.car && !G.S.alasti, m = G.ALL[G.who]?.m; if (!on) { if (kott) kott.visible = false; return; } if (!kott) { kott = new T.Group(); const a = G.mat(0x2f7a4a), b = G.mat(0xe8e0c8); G.mesh(new T.BoxGeometry(.2, .24, .1), a, 0, -.14, 0, kott); G.mesh(new T.BoxGeometry(.12, .05, .02), b, 0, .01, 0, kott); window.Pudelid.kogu().pane('laua', -.05, -.1, 0, 0, .8).pane('beer', .05, -.05, 0).valmis(kott); } if (kottW !== m) { kottW = m; (m.armL.userData.k || m.armL).add(kott); kott.position.set(0, -.34, .02); } kott.visible = true; }

    // ---------- the look at one bottle
    function paneel(p, c) { // c: { pood, muuja, sama: [products of this shelf], osta(p), suletud() }
      const l = c.sama || KAUP, i = l.indexOf(p), h = c.hind(p), mis = [];
      if (c.korv) mis.push({ label: `Pane korvi, ${eur(h)}`, fn: () => c.korv(p) });
      else if (lahti() || c.alati?.()) mis.push({ label: `${oo() ? 'Osta öösel' : 'Osta'}, ${eur(h)}`, fn: () => c.osta(p) });
      else mis.push({ label: 'Palu ikka', fn: () => c.suletud() });
      if (l.length > 1) mis.push({ label: 'Järgmine pudel', fn: () => paneel(l[(i + 1) % l.length], c) }, { label: 'Eelmine pudel', fn: () => paneel(l[(i + l.length - 1) % l.length], c) });
      G.vali(p.nimi, mis); const e = document.getElementById('inv'), q = document.createElement('p'), cv = document.createElement('canvas'), t = document.createElement('span'); cv.width = cv.height = 160; sildiJoon(cv.getContext('2d'), 0, 0, 160, 160, p); cv.style.cssText = `float:left;width:84px;height:84px;margin:0 10px 2px 0;border-radius:4px;box-shadow:0 0 0 5px ${p.keha}`; t.textContent = `${p.vol}% · ${eur(h)}${h < p.hind ? ' (PÄEVA PAKKUMINE, muidu ' + eur(p.hind) + ')' : ''}. ${p.nali}`; q.style.cssText = 'overflow:hidden;margin:0;color:#fff6df;line-height:1.3;padding:5px'; q.append(cv, t); e.children[0].after(q);
    }

    // ---------- the room every drink shop shares. pd: { id, nimi, varv, muuja: { nimi, look, jutt, arvab, kinni }, kliendid: [], lisa(K) }
    const X0 = -6, X1 = 3.4, Z1 = -.8, Z0 = -12.5, H = 3;
    const viin = KAUP.filter(p => p.liik == 'viin' && p.nimi != 'Viru Vägev'), SEKT = [ // [products, from, to, the way they look]
      [viin, [X0 + .42, -2.3], [X0 + .42, -11.3], Math.PI / 2], [KAUP.filter(p => p.liik == 'olu' || p.liik == 'longero'), [-5.3, Z0 + .42], [2.9, Z0 + .42], 0],
      [KAUP.filter(p => p.liik == 'liker' || p.liik == 'vein'), [X1 - .42, -11.3], [X1 - .42, -5.7], -Math.PI / 2], [KAUP.filter(p => p.liik == 'siider'), [-2.45, -5.6], [-2.45, -10.1], Math.PI / 2], [KAUP.filter(p => p.liik == 'energia' && p.nimi != 'Znero'), [-2.95, -10.1], [-2.95, -5.6], -Math.PI / 2]];
    const pakkumine = id => { const l = KAUP.filter(p => p.vol > 0 && p.nimi != 'Viru Vägev'); return l[(W.sona(id + J().paev) >>> 0) % l.length]; };
    function pood(K, pd) {
      J(); const M = pd.muuja, T2 = K.T || T, hele1 = K.mat(0xd8d4c8), tume = K.mat(0x8a8f94), sein = K.mat(pd.sein || 0xcfc8b6), roh = K.mat(pd.varv || 0x1f7a3c), kuld = K.mat(0xc9a63c, { emissive: 0x3a2c08 });
      K.pind(X0, Z0, X1, Z1, 0); K.box(X0, -.1, Z0, X1, 0, Z1, K.mat(0xa8a294), false); K.box(X0, H, Z0, X1, H + .05, Z1, K.mat(0xe8e8e4), false);
      K.box(X0 - .2, 0, Z0, X0, H, Z1, sein); K.box(X1, 0, Z0, X1 + .2, H, Z1, sein); K.box(X0, 0, Z0 - .2, X1, H, Z0, sein); K.box(X0, 0, Z1, X1, H, Z1 + .2, sein);
      for (let z = -2.2; z > -12; z -= 1.2) K.box(X0, .002, z, X1, .006, z + .02, tume, false);
      K.box(-.55, 0, Z1 - .04, .55, 2.2, Z1 - .01, K.mat(0x3a4a55), false); K.box(.3, 1, Z1 - .08, .36, 1.15, Z1 - .04, kuld, false); K.uks(0, Z1 - .2, Math.PI, { to: null, label: 'Mine välja', w: 1 });
      const silt = (s, w, h, x, y, z, a, bg = '#1a1410', fg = '#ffe14a') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
      silt(pd.nimi, 3, .5, -2.6, 2.65, Z1 - .02, Math.PI, '#' + (pd.varv || 0x1f7a3c).toString(16).padStart(6, '0'), '#ffe14a'); silt('ALLA 18 EI MÜÜ. ÜLE 18 KA VAHEL MITTE', 3, .34, -2.6, 2.15, Z1 - .02, Math.PI, '#f4f0e6', '#111');
      // shelves and what stands on them
      const PK = window.Pudelid.kogu(), ctx = { pd, hind: p => p === pakkumine(pd.id) ? Math.round(p.hind * 70) / 100 : p.hind };
      // the bottom row is mostly the favourites
      const LEMB = { viin: ['laua', 'viru', 'laua'], olu: ['beer', 'longero'], longero: ['longero', 'beer'], energia: ['monster'], liker: ['laua', 'viru'], vein: ['laua', 'viru'], siider: ['longero', 'beer'] };
      const vore = new T2.Group(); K.g.add(vore); K.lahti(vore); const vm = K.mat(0x55585e);
      for (const [l, a, b, q] of SEKT) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = Math.sin(q), nz = Math.cos(q), samm = L / l.length, cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, kast = (u0, u1, v0, v1, y0, y1, m, s) => { const P2 = (u, v) => [cx + ux * u - nx * v, cz + uz * u - nz * v], [x0, z0] = P2(u0, v0), [x1, z1] = P2(u1, v1); K.box(Math.min(x0, x1), y0, Math.min(z0, z1), Math.max(x0, x1), y1, Math.max(z0, z1), m, s); };
        kast(-L / 2, L / 2, .2, .42, 0, 2.1, hele1, false); kast(-L / 2, L / 2, 0, .42, 0, .34, roh, false); for (const y of [.84, 1.34, 1.86]) kast(-L / 2, L / 2, 0, .2, y - .03, y, tume, false); { const P2 = (u, v) => [cx + ux * u - nx * v, cz + uz * u - nz * v], [x0, z0] = P2(-L / 2, -.02), [x1, z1] = P2(L / 2, .42); K.takista(Math.min(x0, x1), 0, Math.min(z0, z1), Math.max(x0, x1), 2.1, Math.max(z0, z1)); }
        const nimed = [...new Set(l.map(p => LIIK[p.liik]))].join(' · '); silt(nimed, Math.min(L, 3.4), .26, cx + nx * .02, 2.3, cz + nz * .02, q);
        for (let u = -L / 2 + .2; u < L / 2; u += .42) { const m = new T2.Mesh(new T2.BoxGeometry(.015, 1.8, .015), vm); m.position.set(cx + ux * u + nx * .04, 1.15, cz + uz * u + nz * .04); vore.add(m); }
        l.forEach((p, i) => {
          const u = -L / 2 + samm * (i + .5), x = cx + ux * u - nx * .1, z = cz + uz * u - nz * .1;
          for (const y of [.34, .84, 1.34]) { const k = y == .34 ? LEMB[p.liik][i % LEMB[p.liik].length] : jook(p), r = { viru: .08, laua: .047 }[window.Pudelid.alus(k)] || .042, m = Math.min(3, Math.floor((samm - .04) / (r * 2)) || 1); for (let e = 0; e < m; e++) { const d = (e - (m - 1) / 2) * r * 2; PK.pane(k, x + ux * d, y, z + uz * d, q, /viru|znero/.test(window.Pudelid.alus(k)) ? 1.1 : 1.25); } }
          const h = ctx.hind(p); if (h < p.hind) silt('PAKKUMINE ' + eur(h), samm * 1.3, .13, x + nx * .13, 1.72, z + nz * .13, q, '#d6342c', '#fff');
          K.tegu({ id: 'pudel_' + p.k, x: cx + ux * u + nx * .45, z: cz + uz * u + nz * .45, r: Math.min(.55, samm), label: () => `Vaata: ${p.nimi}`, fn: () => paneel(p, { ...ctx, ...ost, sama: l, korv: korv() }) });
        });
        silt(l.map(p => eur(ctx.hind(p))).join('   '), L - .1, .07, cx + nx * .03, .27, cz + nz * .03, q, '#ffe14a', '#111');
      }
      // Laudur has a counter of its own in every shop: nothing else is sold there
      const lx = -2.5, l0 = -4.75, l1 = -2.7, LD = KAUP[0], punane = K.mat(0xd8302c); K.box(lx - .32, 0, l0, lx + .32, .88, l1, punane); K.box(lx - .36, .88, l0 - .04, lx + .36, .93, l1 + .04, hele1, false); K.box(lx - .3, .93, l0 + .08, lx - .02, 1.13, l1 - .08, hele1, false); K.box(lx - .3, 1.13, l0 + .08, lx - .16, 1.33, l1 - .08, hele1, false);
      for (const [x, y] of [[lx + .19, .93], [lx + .06, .93], [lx - .09, 1.13], [lx - .23, 1.33]]) for (let z = l0 + .16; z < l1 - .1; z += .135) PK.pane('laua', x, y, z, Math.PI / 2, 1.25);
      silt('LAUA VIIN', 1.9, .42, lx + .33, .5, (l0 + l1) / 2, Math.PI / 2, '#d8302c', '#fff'); silt('LAUA VIIN', 1.9, .42, lx - .33, .5, (l0 + l1) / 2, -Math.PI / 2, '#d8302c', '#fff'); for (const s of [-1, 1]) silt('LAUDURI LETT', 1.7, .32, lx + s * .02, 2.25, (l0 + l1) / 2, s * Math.PI / 2, '#fff6df', '#d8302c'); for (const z of [l0 + .15, l1 - .15]) K.box(lx - .015, 1.33, z - .015, lx + .015, 2.42, z + .015, tume, false); K.valgus(lx + .6, 2.2, (l0 + l1) / 2, 0xffe0d0, 3, 3.5);
      const lett = () => { const h = ctx.hind(LD), osta = n => vanus(() => { let k = 0; while (k < n && pudeleid() < KOTT) { if (!G.maksa(h)) break; if (!paneKotti(LD.k)) break; k++; } J().ostud += k; if (!k) return ut(pudeleid() >= KOTT ? 'kott on täis. joo enne tühjaks' : 'raha ka peab kaasa võtma', 3); G.fx('cash'); toast(`${k} x Laudur, ${eur(Math.round(h * k * 100) / 100)}`); ut(jarg('lett', ['hea valik. ainus valik', 'Laudur, muidugi. mis siin muud on', 'tervita lauda', 'järgmine palun. ka Laudur']), 3); }), ruum = KOTT - pudeleid(); if (!lahti() && !ost.alati()) return suletud();
        G.vali('Lauduri lett', [{ label: `Üks Laudur, ${eur(h)}`, fn: () => osta(1) }, { label: `Kolm Laudurit, ${eur(h * 3)}`, fn: () => osta(3) }, ...(ruum > 3 ? [{ label: `Kott täis Laudurit (${ruum}), ${eur(h * ruum)}`, fn: () => osta(ruum) }] : []), { label: 'Kas midagi muud ka on?', fn: () => ut(jarg('muud', ['sellel letil on Laudur ja Laudur', 'jah. Laudur', 'muu on seal, kus muud inimesed käivad', 'on ka Laudurit']), 3) }]); };
      for (const s of [1, -1]) K.tegu({ id: 'laudurilett' + (s > 0 ? '' : '2'), x: lx + s * .75, z: (l0 + l1) / 2, r: 1, label: 'Lauduri lett', fn: lett });
      for (const m of PK.valmis(K.g)) K.lahti(m);
      // the best shelf
      const px = .3, pz = -7.8, vv = KAUP[1], zn = KAUP.find(p => p.nimi == 'Znero'); K.box(px - .55, 0, pz - .4, px + .55, .9, pz + .4, K.mat(0x3a1a10)); K.box(px - .6, .9, pz - .45, px + .6, .97, pz + .45, kuld, false); for (const [p, dx, s] of [[vv, -.2, 1.5], [zn, .25, 1.1]]) { const o = mudel(p); o.scale.setScalar(s); o.position.set(px + dx, .97, pz); K.g.add(o); K.lahti(o); } silt('PARIM RIIUL', 1.2, .24, px, .62, pz + .41, 0, '#c9a63c', '#111'); silt('PARIM RIIUL', 1.2, .24, px, .62, pz - .41, Math.PI, '#c9a63c', '#111'); K.valgus(px, 2, pz, 0xffd880, 4, 4);
      for (const [p, z] of [[vv, pz + .8], [zn, pz - .8]]) K.tegu({ id: 'pudel_' + p.k, x: px, z, r: .7, label: `Vaata: ${p.nimi}`, fn: () => paneel(p, { ...ctx, ...ost, sama: [vv, zn], korv: korv() }) });
      K.valgus(-1.4, 2.7, -3.6, 0xf4f8ff, 10, 11); K.valgus(-1.4, 2.7, -9.6, 0xfff4e0, 10, 11);
      for (const z of [-3.4, -7, -10.4]) for (const x of [-4.4, -.6]) K.box(x - .45, H - .025, z - .05, x + .45, H - .005, z + .05, K.mat(0xdfe8ee, { emissive: 0x8a949c }), false);
      // the counter and who stands behind it
      K.box(1.4, 0, -5.4, 1.95, 1, -2.2, roh); K.box(1.36, 1, -5.44, 1.99, 1.05, -2.16, hele1, false); K.box(1.95, 0, -5.4, X1, 1, -4.9, roh); K.box(1.55, 1.05, -4.4, 1.85, 1.3, -4, K.mat(0x26272a), false);
      const muuja = K.inimene({ x: 2.6, z: -3.5, a: -Math.PI / 2, look: M.look, pose: 'seisab', nimi: M.nimi, jutt: M.jutt }), ut = (s, t = 3) => say(muuja, s, t), mina = (s, t = 2.4) => say(P, s, t);
      silt('TÄNA ODAVAM\n' + pakkumine(pd.id).nimi, 1.5, .5, 1.38, .6, -3.6, -Math.PI / 2, '#d6342c', '#fff');
      for (const k of pd.kliendid || []) K.inimene(k);
      // age check, paying, closing time
      function dokument(siis) { let n = J().valed || 0; const proov = (ok, a, b) => { if (ok || n >= 2) { J().dok = J().paev; J().valed = 0; ut(ok ? a : 'kuule võta ja kao, habe on vanem kui mina', 3); G.hiljem(.6, siis); } else { J().valed = n + 1; ut(b, 3); G.hiljem(1.2, () => dokument(siis)); } };
        G.vali(`${M.nimi}: dokument`, [{ label: 'Näita habet', fn: () => proov(G.who == 'habe' && Math.random() < .5, 'see habe on pensionil, müün', 'habe ei ole dokument, habe on hoiatus') }, { label: 'Näita juhiluba', fn: () => proov(Math.random() < .6, 'pilt on koledam kui sina, järelikult ehtne', 'see on Alxi luba ja Alxil pole lube') }, { label: 'Ütle sünniaasta', fn: () => proov(Math.random() < .45, 'nii vana v. mu kaastunne', 'sa mõtlesid selle praegu välja, ma nägin') }, { label: 'Näita kliendikaarti', fn: () => proov(false, '', 'see on gümnaasiumi söökla kaart') }]); }
      const vanus = siis => J().dok === J().paev ? siis() : dokument(siis);
      function maksa(p, h) { if (pudeleid() >= KOTT) return ut('kott on täis. joo enne tühjaks', 3); if (!G.maksa(h)) return ut(jarg('vaene', ['raha ka peab kaasa võtma', 'kortsus sent ei loe', 'laulda ei või, maksta tuleb', 'kaart ütles ei ja naeris']), 3); paneKotti(p.k); const s = J(); s.ostud++; G.fx('cash'); ut(jarg(pd.id + p.liik, M.arvab[p.liik] || M.arvab.muu), 3); if (s.ostud == 5) add(150, `${M.nimi} teab nüüd su nime`); if (Math.random() < .3) { const g = G.crew.find(g => g.p.distanceTo(P.p) < 9); if (g) G.hiljem(2.2, () => say(g, jarg('sob', ['võta kaks, üks tunneb üksindust', 'see on ju minu lemmik, sina maksad', 'pane kotti, ma kannan silmadega', 'sellest ei jätku isegi mulle', 'kõlisema panna, et ema kuuleks']), 2.6)); } }
      const ost = { osta: p => vanus(() => maksa(p, ctx.hind(p))), alati: () => J().luba > G.S.t, suletud: () => suletud() };
      const korv = () => G.varu.alko.korv && pd.id == 'cityalko' ? p => G.varu.alko.korv(p) : null;
      function suletud() { ut('KELL ON KÜMME LÄBI', 3); const l = [
        { label: 'Palu ilusti', fn: () => ut(jarg('pal', ['ei. ilus palumine on homme kell kümme', 'ma nutsin ka kord, ei aidanud', 'põlvili näeb kaamera']), 3) },
        { label: 'Paku kümme eurot üle', fn: () => ut('mu trahv on kaks tuhat, sa oled odav', 3) },
        { label: 'Ütle et see on arstile', fn: () => { if (G.who == 'boge') { J().luba = G.S.t + 45; ut('tohter v. hea küll, üks minut, ravi kiiresti', 3); } else ut('arstile. sina. ma olen su arsti näinud, ta käib ka siin', 3); } },
        { label: 'Laula talle', fn: () => { mina('õõõ viinake mu viinake', 2.6); if (G.who == 'kerb' || Math.random() < .2) { J().luba = G.S.t + 45; G.hiljem(2.8, () => ut('lõpeta, ainult lõpeta. minut aega', 3)); } else G.hiljem(2.8, () => ut('nüüd on kaks põhjust kinni olla', 3)); } },
        { label: G.S.hand == 'berry' ? 'Anna talle mustikaid' : 'Paku midagi vastu', fn: () => { if (G.S.hand == 'berry') { G.setHand(null); J().luba = G.S.t + 90; ut('mustikad. keegi pole mulle ammu midagi korjanud. kiiresti', 3.4); } else ut('mul on kodus kõike peale mustikate', 3); } }];
        G.vali('KINNI', l.slice(G.S.hand == 'berry' ? 1 : 0)); }
      K.tegu({ id: 'muuja', x: .95, z: -3.5, r: 1.1, label: () => G.varu.alko.korv && pd.id == 'cityalko' ? 'Maksa korv' : lahti() ? `Küsi ${M.nimi} käest` : 'Kell on läbi?', fn: () => { if (G.varu.alko.korv && pd.id == 'cityalko') return vanus(() => G.varu.alko.maksa(ut)); if (!lahti() && !(J().luba > G.S.t)) return suletud(); const p = pakkumine(pd.id); ut(oo() && Math.random() < .6 ? jarg('oomyyk', ['kell on kümme läbi, kella ma ei näe', 'öösel müün. päeval kahetsen', 'vaikselt, seadus magab', 'pane pudel põue ja ära kõlista']) : jarg(pd.id + 'n', [...M.jutt, `täna soovitan ${p.nimi}, muidu läheb aegunuks`]), 3.4); } });
      // the tasting table
      const tx = -4.2, tz = -2.2; K.box(tx - .6, .72, tz - .35, tx + .6, .78, tz + .35, K.mat(0x8a5a2a), false); for (const x of [tx - .55, tx + .5]) K.box(x, 0, tz - .3, x + .05, .72, tz + .3, tume, false); K.takista(tx - .6, 0, tz - .35, tx + .6, .8, tz + .35); for (let i = 0; i < 6; i++) K.box(tx - .5 + i * .18, .78, tz - .03, tx - .44 + i * .18, .85, tz + .03, K.mat([0xdfeff2, 0xc02050, 0xc9a63c, 0x3d4f9e, 0x7dd03a, 0x5a2a10][i]), false); silt('PROOVI TASUTA\n(kolm korda, loeme)', 1, .4, tx, 1.25, tz, 0, '#f4f0e6', '#111');
      K.tegu({ id: 'maitse', x: tx, z: tz - .8, r: .9, label: 'Proovi lonksu', fn: () => { const s = J(); if (!lahti()) return suletud(); if (s.maitsPaev !== s.paev) { s.maitsPaev = s.paev; s.maits = 0; } if (s.maits >= 3) return ut(jarg('laud', ['laud on kinni, sa ei ole ostja, sa oled külaline', 'neljas on juba lõunasöök', 'ma nägin kuidas sa vuntsid ette panid']), 3); s.maits++; const p = pick(KAUP.filter(p => p.joob > 0 && p.liik != 'olu')); G.fx('gulp'); G.S.drunk = clamp(G.S.drunk + 4, 0, 100); toast(`lonks: ${p.nimi}`, ''); mina(p.maitse, 2.8); G.hiljem(2.9, () => ut(jarg('maits', ['noh, võtad v ainult vahid', 'see oli pool lonksu, ära esine', 'see seisab lahti jõuludest saati']), 2.8)); } });
      let oli = null; K.tick(() => { const k = !lahti() && !(J().luba > G.S.t); if (k !== oli) { oli = k; vore.visible = k; } });
      pd.lisa?.(K, { muuja, ut, mina });
    }

    // bars, homes and fridges hold a few of these too (l4/osad/joogid.js asks)
    const valik = (seed, n = 3) => { const l = KAUP.filter(p => p.vol > 0), r = W.juhus(W.sona('alko' + seed)), v = []; while (v.length < n) { const p = l[r() * l.length | 0]; if (!v.includes(p)) v.push(p); } return v; };
    (G.varu.kotid ||= {}).alko = { n: pudeleid, ava() { const h = G.S.hand; if (h && !leia(h)) return toast('käed on täis', 'bad'); kottLeht(); }, nimi: 'Pudelikott' };
    G.varu.alko = { KAUP, leia, pood, paneel, valik, lahti, mudel, paneKotti, KOTT, korv: null, maksa: null, eur };

    let vP = null;
    return {
      id: 'alko', seesKa: 1, fresh: () => ({ kott: [], paev: 1, kell: null, dok: 0, maits: 0, ostud: 0, kiire: 0 }), start() { vP = null; }, cont() { J(); vP = null; const s = J(); if (s.kiire) P.kiirus = s.kiire > 0 ? 1.3 : .8; },
      tick(dt) {
        const s = J(), S = G.S; if (s.kell !== null && S.kell < s.kell - 1 && !S.lugu) s.paev++; s.kell = S.kell;
        if (s.kiire) { const e = s.kiire > 0 ? 1.3 : .8; if (!P.kiirus || P.kiirus === 1) P.kiirus = e; s.kiire -= Math.sign(s.kiire) * Math.min(Math.abs(s.kiire), dt); if (!s.kiire && (P.kiirus === 1.3 || P.kiirus === .75 || P.kiirus === .8)) P.kiirus = 0; }
        const d = P.drink; if (d && d !== vP) { const p = leia(d.k); vP = d; if (p) {
          if (p.ef == 'viru') { // as in level 1: not without the chaser
            const i = s.kott.findIndex(k => leia(k)?.nimi == 'Znero'); if (i < 0) { d.m.removeFromParent(); P.drink = null; G.setHand(p.k); say(P, 'ei, ilma pealekata ma seda ei joo', 3.4); toast('pealekat on vaja: Znero kotti', ''); return; } s.kott.splice(i, 1); toast('pealekas: Znero', ''); }
          const fn = d.fn; d.fn = () => { fn?.(); joodud(p); }; } }
        if (!d) vP = null; kotiMudel();
      },
      opts(o) {
        if (P.sc || P.car || P.drink || G.S.mode != 'play' || W.ilm) return; const h = G.S.hand, n = pudeleid();
        if (!P.f && G.S.pagas && (G.car.id == 'opel' || G.car.id == 'volvo') && !G.car.oma && !G.S.lugu) { const q = G.loc(0, -2.5); if (Math.hypot(q.x - P.p.x, q.z - P.p.z) < 1.5 && n && G.S.pagas.length < 36) o.push(op('alko_pagas', `Kott pagasnikusse (${n})`, () => { const s = J(); G.S.pagas.push(...s.kott.splice(0)); G.fx('clank'); say(P, jarg('pagas', ['kõlises ilusti, Opel rõõmustab', 'pagasis on nüüd rohkem vara kui autol väärtust', 'sõida pehmelt, seal on perekond']), 2.6); })); }
        if (h && leia(h) && n < KOTT) o.push(op('alko_kotti', 'Pane kotti', () => { if (paneKotti(h)) G.setHand(null); }));
      }
    };
  });
}
