// What the boys really say: "tao pihku", "situ pihku", "lapa kotte", "situ munni", Alx also just "jorr", and the ordinary swearing. Said at falls, crashes, police, prices, drinks, cold water, winning and losing, after "Kurat!",
// and now and then for nothing. A friend who asks for something or complains can be answered with a button. No line is about anybody's race, religion or origin.
{
  const R = s => s.trim().split(/\s*\n\s*|\s*\|\s*/);
  const L = { // moment: { anybody, or one of them }
    niisama: { koik: R('tao pihku | situ pihku | situ munni | lapa kotte | no tao pihku ausalt | mine situ pihku | värdjas linn, ilus linn | türa küll | kurat kui igav. ei ole | raisk mu sokid on märjad | pohhui | davai, kuhugi'),
      vargas: R('jorr | JORRR | jorr, ma ütlen | jorr jorr jorr | türa mul on võtmed, mitte enda | mõni sinni konktail sai joodud'), habe: R('tao pihku, see on ka trenn | persse, unustasin kodujuustu'), kerb: R('raisk, viimane suits | kurat, kaabu higistab'),
      euro: R('tao pihku, see on tasuta | putsi, kontol on 3 senti'), boge: R('türa mu selg | lapa kotte, ma olen pikali'), geg: R('tao pihku. kas ma ütlesin õigesti | ma ütlen ka türa, keegi ei kuule') },
    kukk: { koik: R('AI PERSE | türa küll | putsi, see oli kõrge | raisk see libe on | situ pihku, asfalt | kurat mu põlv | no sitt küll | värdjas äärekivi | nahhui see valus on | pohhui, püsti'),
      vargas: R('JORRR | jorr, ma lendasin | türa maandumine'), habe: R('PERSSE, mu randmed'), kerb: R('käi putsi, suits kustus'), euro: R('kurat, püksid maksid raha'), boge: R('munn, jälle see puus'), geg: R('ma kukkusin ka. tao pihku') },
    pauk: { koik: R('türa mis sa teed | mis värdjas parkis siia | SITAPEA | persse sõitsime | käi putsi oma rooliga | tola, pidur on keskel | munnipea, see oli post | raisk mu kael | lollakas, sein ei liigu eest | mine nahhui, post | nahhui, kust see sein tuli | pohhui, mõlk annab nime'),
      vargas: R('JORRR, nii peabki | see post oli värdjas'), euro: R('PUTSI, kes selle kinni maksab'), kerb: R('kurat mu pläru läks põlvele'), habe: R('türa, ma lükkan selle persse tagasi') },
    ment: { koik: R('PUTSIS, mendid | türa kaks nalja | tao pihku, konstaabel | situ munni, sireen | raisk, nemad jälle | persse, peitke purgid | kurat, naerata | nahhui, jalad alla | davai, hajume'),
      vargas: R('JORRR AJA | jorr, mind pole siin'), euro: R('värdjad, trahv on üür'), geg: R('türa ma tunnen seda ühte'), boge: R('putsi, ma ei jaksa joosta, kandke') },
    hind: { koik: R('kui palju. käi putsi | persse sellised hinnad | tao pihku selle hinnaga | türa, kuld v | lapa kotte, kassa | raisk, vaene jälle | pohhui, võlgu siis | nahhui sellised hinnad'),
      euro: R('KÄI PUTSI, see on röövimine | munn küll, ma ei maksa isegi vaatamist'), vargas: R('jorr, võtame ilma') },
    jook: { koik: R('türa kui kange | putsi, see põletas | kurat kui hea | raisk, veel | persse kuidas läks | tao pihku, terviseks | situ pihku ja joo | davai | no davai, järgmine | davai davai davai'),
      vargas: R('jorr | JORRR, see oli õige'), kerb: R('kurat, see vajab suitsu peale'), boge: R('türa, tableti asemel käib') },
    vesi: { koik: R('PERSSE KUI KÜLM | TÜRA, KÜLM | putsi, munad kadusid ära | raisk, see vesi on värdjas | kurat, ma ei hinga | situ pihku, meri | nahhui kui külm | pohhui, märg juba'),
      vargas: R('JORRRRR'), habe: R('PERSSE, see ongi karastus'), kerb: R('mu plärud. TÜRA, MU PLÄRUD') },
    voit: { koik: R('tao pihku, me tegime ära | TÜRA JAH | lapa kotte, kaotajad | no kurat küll, õnnestus | värdjas, aga tehtud | davai, järgmine | pohhui kuidas, tehtud'),
      vargas: R('JORRR | JORRR JORRR'), habe: R('PERSSE KUI LIHTNE'), euro: R('putsi, kus auhinnaraha on'), geg: R('kas ma võitsin ka v. tao pihku') },
    minek: { koik: R('davai | no davai | davai, sõida | davai, paneme minema | nii, davai | davai, enne kui keegi mõtlema hakkab'), vargas: R('davai, võti on ees | davai jorr'), geg: R('davai. kas nii öeldaksegi'), habe: R('davai, jalapäev on tehtud') },
    lyyk: { koik: R('mine nahhui | nahhui siit | pohhui, ise küsis | lähed nahhui või tuled jooma | davai, piisab'), euro: R('mine nahhui, tasuta'), kerb: R('nahhui, mu suits') },
    kaotus: { koik: R('türa küll | no persse | tao pihku, see ei loe | situ munni, mäng | kurat, sa olid tola | raisk, uuesti | lollakad, kõik, mina ka | putsi see plaan | pohhui | pohhui, uuesti | nahhui see mäng'),
      vargas: R('jorr... | see oli värdja mäng, jorr'), euro: R('käi putsi, ma panin selle peale raha'), boge: R('sitt lugu, ma heidan pikali') }
  };
  // Alx: every food is "saia" (never "sai"), and now and then "mobokas". Nobody knows what that is, others ask, nobody explains
  const SAIA = {
    tahab: R('tahan saia | saia | SAIA | kas keegi ütles saia | ma pole täna saia saanud | saia saia saia | saia, kohe, ma värisen | enne saia, siis auto'), naeb: R('see on ka saia | näe, saia | ohhoo, saia | nii palju saia ühes kohas | see saia vaatab mulle otsa | see on ju puhas saia | saia lamab ja keegi ei valva'),
    saab: R('SAIA | oo, saia | mmm saia | sina oled mu parim saia | no lõpuks saia | saia, täitsa soe | anna teine saia ka'), soob: R('hea saia | saia läks alla | kõige parem saia sel nädalal | saia sai otsa, jorr | see saia oli kala, aga saia | puru jäi, puru on ka saia'), kus: R('kus saia on | kus mu saia on | kes mu saia ära sõi | mina ka tahan saia | miks sinul on saia ja minul pole')
  }, MOBO = R('mobokas | täitsa mobokas | kus mu mobokas on | nii mobokas | MOBOKAS | mobokas, ma ütlen | vana hea mobokas'), MIS = { koik: R('mis see mobokas on | mis asi | mida | kes on mobokas'), habe: R('palju see mobokas kaalub'), euro: R('mis mobokas maksab'), kerb: R('kas mobokat saab suitsetada'), boge: R('kas mobokas valutab'), geg: R('on see mingi inimene v') }, MOBOV = R('mobokas noh | mobokas | sa ei tea või v. mobokas | mis mis. mobokas | jorr'), MOBOL = R('ma ei küsi rohkem | selge. ei ole | ma küsisin ju normaalselt | ära küsi, ma küsisin eelmine aasta');
  const SINNI = 'mõni sinni konktail sai joodud'; // Alx says it now and then, in every level
  // Somebody is knocked out: "lambid kinni". It answers the blow, so the shared pause does not hold it
  const LAMBID = { ise: R('LAMBID KINNI | panin tal lambid kinni | lambid kinni, head ööd | lambid kinni, kork läks läbi | nii, lambid kinni ja magama'), nagi: R('LAMBID KINNI | kes lambid kinni pani | tal läksid lambid kinni | lambid kinni, täitsa pime | noh, lambid kinni | oi, lambid kinni. elektrik puhkab'), mina: R('tal läksid lambid kinni | LAMBID KINNI | kes tal lambid kinni pani | lambid kinni, pange ta autosse | lambid on kinni, kedagi pole kodus') };
  // a friend asks or complains: [who, what, what he says to each answer]
  const KAEB = [['euro', 'laena viis eurot', 'türa mis sõber sa oled'], ['boge', 'kanna mind natuke', 'raisk, siis ma magan siin'], ['vargas', 'anna autovõtmed', 'jorr, ma ei vajagi'], ['habe', 'hoia mu jalgu, teen kõhulihaseid', 'persse, teen üksi'],
    ['kerb', 'kas sul tuld on', 'kurat, hõõrun kahte Grigi'], ['geg', 'oodake mind ka', 'tao pihku ise, ma tulen ikka'], ['euro', 'mu jalad on märjad', 'putsi, sokid olid laenatud'], ['boge', 'mul valutab kõik', 'aitäh, see aitas'],
    ['vargas', 'mul on igav, lähme midagi', 'jorr, lähen üksi siis'], ['kerb', 'keegi võttis mu koha', 'no värdjas küll']];
  const VASTUSED = [['Situ pihku', 'situ pihku'], ['Situ munni', 'situ munni'], ['Lapa kotte', 'lapa kotte'], ['Tao pihku', 'tao pihku'], ['Pohhui', 'pohhui'], ['Mine nahhui', 'mine nahhui'], ['No davai', 'no davai']];
  // One pause for everything anybody says by himself: vaba() is asked before a random line, by the friends, the crowd, the gags and the mother jokes alike. Every line on the screen, whoever says it, starts the pause anew; what answers the player does not ask.
  // uus(list): one that has not been said for ten minutes, or null. varu.jutupaus = { vaba, uus, olnud(text), vahe(seconds between, min and max) }
  Osa(G => {
    const oeldud = new Map(), naha = new WeakSet(), vahe = [42, 60], JP = { aeg: 0, jargmine: 12, viimane: -99, vaba: () => JP.aeg >= JP.jargmine && !G.says.length && !JP.taga(), olnud: s => JP.aeg - (oeldud.get(s) ?? -1e9) < 600, uus: l => { const v = l.filter(s => !JP.olnud(s)); return v.length ? v[Math.random() * v.length | 0] : null; }, vahe: (a, b = a) => { vahe[0] = a; vahe[1] = b; } }; G.varu.jutupaus = JP;
    // At the wheel and with the police behind everybody shouts at once: every bubble of the level goes through this list, so here is the lid. A chase: one line in 6 to 8 s, whoever is first. Driving: at most four in 24 s, so a short exchange fits and a crash does not make five men scream. Missions are written line by line and stay as they are, only the police and strangers outside the car are held back there
    const lisa = Array.prototype.push, viis = []; let ajaP = -9; JP.taga = () => !!G.varu.politsei?.taga; JP.luba = 0; // luba: until when he is being answered
    G.says.push = q => { const P = G.P, v = P.car ? Math.abs(G.car.s) : Math.hypot(P.v.x, P.v.z), taga = JP.taga(), oma = q.o === P || G.crew.includes(q.o), t = JP.aeg; let ei = false; if ((P.car || v > 2) && !P.sc && !(taga && G.varu.politsei.olek?.st) && t > JP.luba && !JP.labi && (!G.S.lugu || !oma && (taga || P.car && q.o?.p?.distanceTo?.(P.p) > 3.5))) { if (taga) { ei = t < ajaP; if (!ei) ajaP = t + G.rnd(6, 8); } else if (P.car) { while (viis.length && t - viis[0] > 24) viis.shift(); ei = viis.length > 3; if (!ei) viis.push(t); } } if (ei) { q.el.remove(); return G.says.length; } return lisa.call(G.says, q); };
    const kuulab = dt => { JP.aeg += dt; for (const s of G.says) if (!naha.has(s.el)) { naha.add(s.el); oeldud.set(s.raw ?? s.el.textContent, JP.aeg); JP.viimane = JP.aeg; JP.jargmine = JP.aeg + G.rnd(...vahe); if (oeldud.size > 900) for (const [k, t] of oeldud) if (JP.aeg - t > 600) oeldud.delete(k); } };
    const { P, W, op, say, pick, rnd } = G;
    let t = 60, vaba = 0, aeg = 0, viim = [], oS = null, oK = false, oH = 0, oV = 0, oT = null, oY = 0, vy = 0, oAuto = 0, oDrink = null, oL = 0, oC = false, miT = 0, veeT = 0, K = null, kaebT = 100, saiT = 40, moT = 90, siT = 70, oF = null;
    const jutt = id => G.crew.find(g => g.id == id && !g.peidus && g.f === P.f && (g.st == 'sees' || g.m.g.visible && g.p.distanceTo(P.p) < 13));
    const vaikne = () => !!(G.cine || G.varu.vaikus || G.varu.seltskond?.vaikne || G.varu.pidu?.raagib);
    function utle(hetk, p = 1, paus = 14) {
      if (aeg < vaba || Math.random() > p || G.S.mode != 'play' || vaikne()) return false;
      const l = L[hetk], kes = G.crew.filter(g => jutt(g.id)), g = kes.length && Math.random() < .75 ? (l.vargas && jutt('vargas') && Math.random() < .35 ? jutt('vargas') : pick(kes)) : P, id = g === P ? G.who : g.id;
      let s, i = 0; do { const oma = l[id]; s = pick(oma && Math.random() < (id == 'vargas' ? .7 : .45) ? oma : l.koik); } while ((viim.includes(s) || hetk == 'niisama' && JP.olnud(s)) && ++i < 12); if (i > 11 && hetk == 'niisama') return false; viim.push(s); if (viim.length > 24) viim.shift(); say(g, s, 2.6); vaba = aeg + paus; return true;
    }
    const kaeba = () => { const l = KAEB.filter(k => jutt(k[0])); if (!l.length) return false; const k = pick(l); K = { g: jutt(k[0]), k, t: 8, i: Math.random() * VASTUSED.length | 0 }; say(K.g, k[1], 3.4); return true; };
    const alx = () => G.who == 'vargas' ? P : jutt('vargas'), olnud = {}, uus = (k, l) => { const o = olnud[k] ||= []; if (o.length >= l.length) o.splice(0, o.length, o[o.length - 1]); const s = pick(l.filter(x => !o.includes(x))); o.push(s); return s; };
    const saia = (hetk = 'tahab', p = 1) => { const a = alx(); if (!a || Math.random() > p || vaikne()) return false; say(a, uus(hetk, SAIA[hetk]), 2.5); vaba = Math.max(vaba, aeg + 5); saiT = aeg + rnd(180, 300); return true; }; // hetk: tahab, naeb, saab, soob, kus
    // lambid(who hit: 'P', a friend, his id or anybody with a place, { ise: 1 the player himself went down, tavaline: 1 only an ordinary blow, viivitus: seconds }). About every second knock-out, never two in a row, a tenth of the ordinary blows
    let lampE = 0; const lambid = (kes = 'P', o = {}) => {
      if (G.varu.vaikus || G.varu.seltskond?.vaikne) return false; if (o.tavaline ? Math.random() > .1 || lampE : lampE) { if (!o.tavaline) lampE = 0; return false; } if (!o.tavaline && Math.random() > .92) return false; lampE = 1;
      G.hiljem(o.viivitus ?? .9, () => { const h = kes === 'P' || kes === P || kes === G.who ? P : typeof kes == 'string' ? G.ALL[kes] : kes, l = G.crew.filter(g => jutt(g.id) && g !== h); let g, k; if (o.ise) { g = l.length ? pick(l) : h !== P ? h : null; k = 'mina'; } else if (l.length && Math.random() < .5) { g = pick(l); k = 'nagi'; } else { g = h; k = 'ise'; } if (g) { JP.labi = 1; try { say(g, uus('lambid' + k, LAMBID[k]), 2.6); } finally { JP.labi = 0; } vaba = Math.max(vaba, aeg + 5); } if (!o.tavaline) G.toast('LAMBID KINNI', 'huge'); }); return true;
    }; G.varu.lambid = lambid;
    const mobokas = () => { const a = alx(); if (!a || vaikne()) return false; say(a, uus('mobo', MOBO), 2.4); vaba = aeg + 12; moT = aeg + rnd(320, 520); const l = G.crew.filter(g => g !== a && jutt(g.id)), g = l.length ? pick(l) : a === P ? null : P, k = g === P ? G.who : g?.id; if (!g || Math.random() < .25) return true; G.hiljem(2.3, () => { say(g, uus('mis' + k, [...MIS.koik, ...MIS[k] || []]), 2.4); G.hiljem(2.3, () => { say(a, uus('mobov', MOBOV), 2.4); if (Math.random() < .5) G.hiljem(2.2, () => say(g, uus('mobol', MOBOL), 2.4)); }); }); return true; };
    const hiljem = (hetk, s, p, paus) => G.hiljem(s, () => utle(hetk, p, paus));
    const api = { id: 'pihku', seesKa: 1, quiet: () => JP.aeg < JP.jargmine && JP.aeg > JP.viimane + 4.5, // the mother jokes of ema.js listen to this
      fresh: () => ({}), start() { oS = null; t = 60; kaebT = aeg + 100; K = null; vaba = aeg + 8; saiT = aeg + 40; moT = aeg + 90; siT = aeg + rnd(70, 140); oF = null; }, cont() { this.start(); }, utle, kaeba, saia, mobokas, saiad: { SAIA, MOBO, MIS, MOBOV, MOBOL }, laused: L,
      karje() { hiljem('kukk', .9, .35, 6); },
      opts(o) {
        if (!K || G.S.mode != 'play' || P.car || P.drink || P.sc && !P.sc.iste || o.length > 2) return; const sc = P.sc?.iste ? { sc: 1 } : {};
        for (let n = 0; n < 2; n++) { const v = VASTUSED[(K.i + n) % VASTUSED.length]; o.push({ ...op('pihku' + n, v[0], () => { const q = K; if (!q) return; K = null; say(P, v[1], 2); if (v[1] == 'tao pihku') G.varu.elu?.taob?.(); G.hiljem(1.6, () => say(q.g, q.k[2], 2.8)); }), ...sc, taga: 1 }); }
      },
      tick(dt) {
        aeg += dt; kuulab(dt); const S = G.S, teh = Object.values(S.tehtud || {}).reduce((a, b) => a + b, 0), lugu = S.lugu?.id || null;
        if (oS !== S) { oS = S; oH = teh; oV = S.score; oT = lugu; oL = S.kaklus?.n || 0; oC = P.car; oK = !!S.politsei?.taga; oY = P.p.y; vy = 0; oDrink = null; return; }
        if (teh > oH) { vaba = 0; hiljem('voit', 2, 1); } else if (oT && !lugu) hiljem('kaotus', 1.5, .8); else if (S.score < oV) hiljem('kaotus', 1.2, .4, 18); oH = teh; oT = lugu; oV = S.score;
        const taga = !!S.politsei?.taga; if (taga !== oK) { if (taga) { vaba = 0; hiljem('ment', 1, .9); } else hiljem('voit', 2, .7); oK = taga; }
        const nL = S.kaklus?.n || 0; if (nL > oL) hiljem('lyyk', 2.4, .35, 10); oL = nL; if (P.car && !oC && aeg > miT && G.crew.length) { miT = aeg + 100; hiljem('minek', 1.2, .7, 6); } oC = P.car;
        const s = P.car ? Math.abs(G.car.s) : 0; if (oAuto > 9 && s < oAuto - 7 && P.car) utle('pauk', .75, 12); oAuto = s;
        if (!P.car && !P.sc && !P.f) { const v = (P.p.y - oY) / Math.max(dt, .001); if (v < -5 && v > -40) vy = Math.min(vy, v); else { if (vy < -6) utle('kukk', .85, 8); vy = 0; } } else vy = 0; oY = P.p.y;
        if (P.drink && P.drink !== oDrink) { oDrink = P.drink; G.hiljem(4.6, () => { if (!G.says.length) utle('jook', .35, 20); }); }
        if ((veeT -= dt) < 0) { veeT = .5; if (!P.car && !P.f && !W.ilm && W.vees?.(P.p.x, P.p.y, P.p.z)) utle('vesi', .9, 9); }
        if ((t -= dt) < 0) { t = JP.vaba() ? rnd(200, 340) : 5; if (t > 5 && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk')) utle('niisama', 1); }
        const rahus = !G.says.length && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk') && aeg > vaba && JP.vaba(); if (P.f !== oF) { oF = P.f; const r = P.f?.r; if (r && (/^(pood|toit)$/.test(r.b?.k || '') || /turg|prisma|hesburg|burks|mcd|pagar|kohvik|toit|pood/i.test(r.id + ':' + r.room))) G.hiljem(rnd(3, 7), () => { if (P.f === oF && !G.says.length) saia('naeb', .8); }); }
        if (rahus && aeg > siT && alx()) { siT = aeg + rnd(300, 480); say(alx(), SINNI, 3); vaba = Math.max(vaba, aeg + 5); } else if (rahus && aeg > moT) mobokas(); else if (rahus && aeg > saiT && !saia(pick(['tahab', 'kus', 'tahab']))) saiT = aeg + 20;
        if (K && ((K.t -= dt) < 0 || vaikne())) K = null; if (aeg > kaebT) { kaebT = aeg + 8; if (!K && JP.vaba() && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk') && !G.varu.rahu && !vaikne() && !P.car && kaeba()) kaebT = aeg + rnd(260, 420); }
      }
    };
    G.varu.pihku = api;
    if (G.maksa && !G.maksa.pihku) { const m = G.maksa, uus = n => { const ok = m(n); if (!ok) hiljem('hind', 2.4, .7, 10); return ok; }; uus.pihku = 1; try { G.maksa = uus; } catch { } }
    return api;
  });
}
