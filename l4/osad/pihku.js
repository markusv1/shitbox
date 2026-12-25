// What the boys really say: "tao pihku", "situ pihku", "lapa kotte", "situ munni", Alx also just "jorr", and the ordinary swearing. Said at falls, crashes, police, prices, drinks, cold water, winning and losing, after "Kurat!",
// and now and then for nothing. A friend who asks for something or complains can be answered with a button. No line is about anybody's race, religion or origin.
{
  const R = s => s.trim().split(/\s*\n\s*|\s*\|\s*/);
  const L = { // moment: { anybody, or one of them }
    niisama: { koik: R('tao pihku | situ pihku | situ munni | lapa kotte | no tao pihku ausalt | mine situ pihku | värdjas linn, ilus linn | türa küll | kurat kui igav. ei ole | raisk mu sokid on märjad'),
      vargas: R('jorr | JORRR | jorr, ma ütlen | jorr jorr jorr | türa mul on võtmed, mitte enda'), habe: R('tao pihku, see on ka trenn | persse, unustasin kodujuustu'), kerb: R('raisk, viimane suits | kurat, kaabu higistab'),
      euro: R('tao pihku, see on tasuta | putsi, kontol on 3 senti'), boge: R('türa mu selg | lapa kotte, ma olen pikali'), geg: R('tao pihku. kas ma ütlesin õigesti | ma ütlen ka türa, keegi ei kuule') },
    kukk: { koik: R('AI PERSE | türa küll | putsi, see oli kõrge | raisk see libe on | situ pihku, asfalt | kurat mu põlv | no sitt küll | värdjas äärekivi'),
      vargas: R('JORRR | jorr, ma lendasin | türa maandumine'), habe: R('PERSSE, mu randmed'), kerb: R('käi putsi, suits kustus'), euro: R('kurat, püksid maksid raha'), boge: R('munn, jälle see puus'), geg: R('ma kukkusin ka. tao pihku') },
    pauk: { koik: R('türa mis sa teed | mis värdjas parkis siia | SITAPEA | persse sõitsime | käi putsi oma rooliga | tola, pidur on keskel | munnipea, see oli post | raisk mu kael | lollakas, sein ei liigu eest'),
      vargas: R('JORRR, nii peabki | see post oli värdjas'), euro: R('PUTSI, kes selle kinni maksab'), kerb: R('kurat mu pläru läks põlvele'), habe: R('türa, ma lükkan selle persse tagasi') },
    ment: { koik: R('PUTSIS, mendid | türa kaks nalja | tao pihku, konstaabel | situ munni, sireen | raisk, nemad jälle | persse, peitke purgid | kurat, naerata'),
      vargas: R('JORRR AJA | jorr, mind pole siin'), euro: R('värdjad, trahv on üür'), geg: R('türa ma tunnen seda ühte'), boge: R('putsi, ma ei jaksa joosta, kandke') },
    hind: { koik: R('kui palju. käi putsi | persse sellised hinnad | tao pihku selle hinnaga | türa, kuld v | lapa kotte, kassa | raisk, vaene jälle'),
      euro: R('KÄI PUTSI, see on röövimine | munn küll, ma ei maksa isegi vaatamist'), vargas: R('jorr, võtame ilma') },
    jook: { koik: R('türa kui kange | putsi, see põletas | kurat kui hea | raisk, veel | persse kuidas läks | tao pihku, terviseks | situ pihku ja joo'),
      vargas: R('jorr | JORRR, see oli õige'), kerb: R('kurat, see vajab suitsu peale'), boge: R('türa, tableti asemel käib') },
    vesi: { koik: R('PERSSE KUI KÜLM | TÜRA, KÜLM | putsi, munad kadusid ära | raisk, see vesi on värdjas | kurat, ma ei hinga | situ pihku, meri'),
      vargas: R('JORRRRR'), habe: R('PERSSE, see ongi karastus'), kerb: R('mu plärud. TÜRA, MU PLÄRUD') },
    voit: { koik: R('tao pihku, me tegime ära | TÜRA JAH | lapa kotte, kaotajad | no kurat küll, õnnestus | värdjas, aga tehtud'),
      vargas: R('JORRR | JORRR JORRR'), habe: R('PERSSE KUI LIHTNE'), euro: R('putsi, kus auhinnaraha on'), geg: R('kas ma võitsin ka v. tao pihku') },
    kaotus: { koik: R('türa küll | no persse | tao pihku, see ei loe | situ munni, mäng | kurat, sa olid tola | raisk, uuesti | lollakad, kõik, mina ka | putsi see plaan'),
      vargas: R('jorr... | see oli värdja mäng, jorr'), euro: R('käi putsi, ma panin selle peale raha'), boge: R('sitt lugu, ma heidan pikali') }
  };
  // Alx: every food is "saia" (never "sai"), and now and then "mobokas". Nobody knows what that is, others ask, nobody explains
  const SAIA = {
    tahab: R('tahan saia | saia | SAIA | kas keegi ütles saia | ma pole täna saia saanud | saia saia saia | saia, kohe, ma värisen | enne saia, siis auto'), naeb: R('see on ka saia | näe, saia | ohhoo, saia | nii palju saia ühes kohas | see saia vaatab mulle otsa | see on ju puhas saia | saia lamab ja keegi ei valva'),
    saab: R('SAIA | oo, saia | mmm saia | sina oled mu parim saia | no lõpuks saia | saia, täitsa soe | anna teine saia ka'), soob: R('hea saia | saia läks alla | kõige parem saia sel nädalal | saia sai otsa, jorr | see saia oli kala, aga saia | puru jäi, puru on ka saia'), kus: R('kus saia on | kus mu saia on | kes mu saia ära sõi | mina ka tahan saia | miks sinul on saia ja minul pole')
  }, MOBO = R('mobokas | täitsa mobokas | kus mu mobokas on | nii mobokas | MOBOKAS | mobokas, ma ütlen | vana hea mobokas'), MIS = { koik: R('mis see mobokas on | mis asi | mida | kes on mobokas'), habe: R('palju see mobokas kaalub'), euro: R('mis mobokas maksab'), kerb: R('kas mobokat saab suitsetada'), boge: R('kas mobokas valutab'), geg: R('on see mingi inimene v') }, MOBOV = R('mobokas noh | mobokas | sa ei tea või v. mobokas | mis mis. mobokas | jorr'), MOBOL = R('ma ei küsi rohkem | selge. ei ole | ma küsisin ju normaalselt | ära küsi, ma küsisin eelmine aasta');
  // a friend asks or complains: [who, what, what he says to each answer]
  const KAEB = [['euro', 'laena viis eurot', 'türa mis sõber sa oled'], ['boge', 'kanna mind natuke', 'raisk, siis ma magan siin'], ['vargas', 'anna autovõtmed', 'jorr, ma ei vajagi'], ['habe', 'hoia mu jalgu, teen kõhulihaseid', 'persse, teen üksi'],
    ['kerb', 'kas sul tuld on', 'kurat, hõõrun kahte Grigi'], ['geg', 'oodake mind ka', 'tao pihku ise, ma tulen ikka'], ['euro', 'mu jalad on märjad', 'putsi, sokid olid laenatud'], ['boge', 'mul valutab kõik', 'aitäh, see aitas'],
    ['vargas', 'mul on igav, lähme midagi', 'jorr, lähen üksi siis'], ['kerb', 'keegi võttis mu koha', 'no värdjas küll']];
  const VASTUSED = [['Situ pihku', 'situ pihku'], ['Situ munni', 'situ munni'], ['Lapa kotte', 'lapa kotte'], ['Tao pihku', 'tao pihku']];
  Osa(G => {
    const { P, W, op, say, pick, rnd } = G;
    let t = 60, vaba = 0, aeg = 0, viim = [], oS = null, oK = false, oH = 0, oV = 0, oT = null, oY = 0, vy = 0, oAuto = 0, oDrink = null, veeT = 0, K = null, kaebT = 100, saiT = 40, moT = 90, oF = null;
    const jutt = id => G.crew.find(g => g.id == id && !g.peidus && g.f === P.f && (g.st == 'sees' || g.m.g.visible && g.p.distanceTo(P.p) < 13));
    const vaikne = () => !!(G.cine || G.varu.vaikus || G.varu.seltskond?.vaikne || G.varu.pidu?.raagib);
    function utle(hetk, p = 1, paus = 14) {
      if (aeg < vaba || Math.random() > p || G.S.mode != 'play' || vaikne()) return false;
      const l = L[hetk], kes = G.crew.filter(g => jutt(g.id)), g = kes.length && Math.random() < .75 ? (l.vargas && jutt('vargas') && Math.random() < .35 ? jutt('vargas') : pick(kes)) : P, id = g === P ? G.who : g.id;
      let s, i = 0; do { const oma = l[id]; s = pick(oma && Math.random() < (id == 'vargas' ? .7 : .45) ? oma : l.koik); } while (viim.includes(s) && ++i < 8); viim.push(s); if (viim.length > 24) viim.shift(); say(g, s, 2.6); vaba = aeg + paus; return true;
    }
    const kaeba = () => { const l = KAEB.filter(k => jutt(k[0])); if (!l.length) return false; const k = pick(l); K = { g: jutt(k[0]), k, t: 8, i: Math.random() * 4 | 0 }; say(K.g, k[1], 3.4); return true; };
    const alx = () => G.who == 'vargas' ? P : jutt('vargas'), olnud = {}, uus = (k, l) => { const o = olnud[k] ||= []; if (o.length >= l.length) o.splice(0, o.length, o[o.length - 1]); const s = pick(l.filter(x => !o.includes(x))); o.push(s); return s; };
    const saia = (hetk = 'tahab', p = 1) => { const a = alx(); if (!a || Math.random() > p || vaikne()) return false; say(a, uus(hetk, SAIA[hetk]), 2.5); vaba = Math.max(vaba, aeg + 5); saiT = aeg + rnd(70, 130); return true; }; // hetk: tahab, naeb, saab, soob, kus
    const mobokas = () => { const a = alx(); if (!a || vaikne()) return false; say(a, uus('mobo', MOBO), 2.4); vaba = aeg + 12; moT = aeg + rnd(170, 300); const l = G.crew.filter(g => g !== a && jutt(g.id)), g = l.length ? pick(l) : a === P ? null : P, k = g === P ? G.who : g?.id; if (!g || Math.random() < .25) return true; G.hiljem(2.3, () => { say(g, uus('mis' + k, [...MIS.koik, ...MIS[k] || []]), 2.4); G.hiljem(2.3, () => { say(a, uus('mobov', MOBOV), 2.4); if (Math.random() < .5) G.hiljem(2.2, () => say(g, uus('mobol', MOBOL), 2.4)); }); }); return true; };
    const hiljem = (hetk, s, p, paus) => G.hiljem(s, () => utle(hetk, p, paus));
    const api = { id: 'pihku', seesKa: 1, fresh: () => ({}), start() { oS = null; t = 60; kaebT = aeg + 100; K = null; vaba = aeg + 8; saiT = aeg + 40; moT = aeg + 90; oF = null; }, cont() { this.start(); }, utle, kaeba, saia, mobokas, saiad: { SAIA, MOBO, MIS, MOBOV, MOBOL }, laused: L,
      karje() { hiljem('kukk', .9, .35, 6); },
      opts(o) {
        if (!K || G.S.mode != 'play' || P.car || P.drink || P.sc && !P.sc.iste || o.length > 2) return; const sc = P.sc?.iste ? { sc: 1 } : {};
        for (let n = 0; n < 2; n++) { const v = VASTUSED[(K.i + n) % 4]; o.push({ ...op('pihku' + n, v[0], () => { const q = K; if (!q) return; K = null; say(P, v[1], 2); G.hiljem(1.6, () => say(q.g, q.k[2], 2.8)); }), ...sc, taga: 1 }); }
      },
      tick(dt) {
        aeg += dt; const S = G.S, teh = Object.values(S.tehtud || {}).reduce((a, b) => a + b, 0), lugu = S.lugu?.id || null;
        if (oS !== S) { oS = S; oH = teh; oV = S.score; oT = lugu; oK = !!S.politsei?.taga; oY = P.p.y; vy = 0; oDrink = null; return; }
        if (teh > oH) { vaba = 0; hiljem('voit', 2, 1); } else if (oT && !lugu) hiljem('kaotus', 1.5, .8); else if (S.score < oV) hiljem('kaotus', 1.2, .4, 18); oH = teh; oT = lugu; oV = S.score;
        const taga = !!S.politsei?.taga; if (taga !== oK) { if (taga) { vaba = 0; hiljem('ment', 1, .9); } else hiljem('voit', 2, .7); oK = taga; }
        const s = P.car ? Math.abs(G.car.s) : 0; if (oAuto > 9 && s < oAuto - 7 && P.car) utle('pauk', .75, 12); oAuto = s;
        if (!P.car && !P.sc && !P.f) { const v = (P.p.y - oY) / Math.max(dt, .001); if (v < -5 && v > -40) vy = Math.min(vy, v); else { if (vy < -6) utle('kukk', .85, 8); vy = 0; } } else vy = 0; oY = P.p.y;
        if (P.drink && P.drink !== oDrink) { oDrink = P.drink; G.hiljem(4.6, () => { if (!G.says.length) utle('jook', .35, 20); }); }
        if ((veeT -= dt) < 0) { veeT = .5; if (!P.car && !P.f && !W.ilm && W.vees?.(P.p.x, P.p.y, P.p.z)) utle('vesi', .9, 9); }
        if ((t -= dt) < 0) { t = rnd(70, 130); if (!G.says.length && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk')) utle('niisama', 1); }
        const rahus = !G.says.length && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk') && aeg > vaba; if (P.f !== oF) { oF = P.f; const r = P.f?.r; if (r && (/^(pood|toit)$/.test(r.b?.k || '') || /turg|prisma|hesburg|burks|mcd|pagar|kohvik|toit|pood/i.test(r.id + ':' + r.room))) G.hiljem(rnd(3, 7), () => { if (P.f === oF && !G.says.length) saia('naeb', .8); }); }
        if (rahus && aeg > moT) mobokas(); else if (rahus && aeg > saiT && !saia(pick(['tahab', 'kus', 'tahab']))) saiT = aeg + 20;
        if (K && ((K.t -= dt) < 0 || vaikne())) K = null; if (aeg > kaebT) { kaebT = aeg + 8; if (!K && !G.says.length && !S.lugu && (!G.varu.vait || G.varu.vait === 'sk') && !G.varu.rahu && !vaikne() && !P.car && kaeba()) kaebT = aeg + rnd(150, 260); }
      }
    };
    G.varu.pihku = api;
    if (G.maksa && !G.maksa.pihku) { const m = G.maksa, uus = n => { const ok = m(n); if (!ok) hiljem('hind', 2.4, .7, 10); return ok; }; uus.pihku = 1; try { G.maksa = uus; } catch { } }
    return api;
  });
}
