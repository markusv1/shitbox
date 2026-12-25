// The "su ema" lines of Alx (Poinss), used by both levels. When he is about to say one of his old lines, now and then one of these comes out
// instead (WHEN tells which list fits that line); he also answers what others just said and talks to the things around him.
const Ema = (() => {
  const LINES = {
    vannub: ['ma panen su ema', 'ma panen su ema', 'SU EMA', 'su ema raisk', 'no su ema noh', 'MA PANEN SU EMA', 'su ema... oot kus ma jäin', 'tervita ema'],
    suva: ['su ema', 'ma panen su ema', 'su ema oli ka selline', 'küsi oma emalt', 'su ema on kodus v', 'su ema kirjutas et tule koju', 'su ema jäi bussist maha', 'su ema võitis mind kabes', 'su ema on mul telefonis Ema 2'],
    vastus: ['su ema', 'su ema', 'su ema oli ka selline', 'küsi oma emalt', 'su ema ütles sama', 'tervita ema', 'ma panen su ema', 'su ema teab'],
    tais: ['su ema... oota ma unustasin ära', 'su ema... või oli see isa', 'mu ema... ei, su ema', 'su ema... mis ma rääkisin', 'oot, kumb ema'],
    kes: ['oot, kas sa oled mu ema'], telefon: ['su ema helistab, kus mu telefon on'], taevas: ['su ema käskis tagasi tulla'],
    lyyk: ['su ema lööb kõvemini', 'ma ütlen su emale', 'ma panen su ema', 'su emal on plaastrit v'],
    joob: ['su ema terviseks', 'su ema joob mu laua alla', 'su ema valas rohkem'], tynn: ['su ema on ka tünnis', 'see on su ema supp'],
    tostab: ['su ema kannab paremini', 'pane maha, su ema näeb'], auto: ['su ema parkis paremini', 'kle auto, su ema oli tõukeratas', 'mine käima, su ema ootab'], soit: ['su ema sõidab ka nii', 'su ema sõidab kiiremini', 'kle rool, su ema oli lenks'],
    grill: ['su ema grillib paremini', 'kle grill, su ema oli pliit'], kylmik: ['kle külmik, su ema oli sahver', 'su ema külmikus on rohkem õlut'], lammas: ['mis vahid, su ema on kampsun', 'su ema on ka villane'], saun: ['su ema viskab rohkem leili'],
    ment: ['su ema on ka ment', 'TERVITA EMA, MENT', 'ment, su ema kutsus sööma'], pood: ['võta oma emale ka jäätis', 'su emal on Statoili kaart'], katki: ['kle opel, su ema oli traktor', 'helista emale, las toob köie', 'su ema parandas mu rolleri ära'], talv: ['su ema ütles et pane müts pähe'],
    maksab: ['su ema maksab'], norskab: ['su ema norskab ka nii'], haises: ['see oli su ema'], jalg: ['su ema jalg'], mets: ['vaata, su ema'], syya: ['su ema teeb süüa'], muusika: ['su ema laulab paremini']
  };
  // what the boys answer him, naine is any woman nearby
  const REPLY = {
    habe: ['jäta mu ema rahule', 'mu ema on proteiini peal', 'mu ema surub sada kilo'], euro: ['mu ema ostis bitcoini', 'mu ema on praegu börsil'], kerb: ['mu ema jättis ka suitsu maha', 'mu ema kinkis selle kaabu'],
    boge: ['mis ema', 'mu ema on valuvaigisti peal', 'ema tahab ka longerot'], geg: ['ema ka ei tea mu nime', 'mul on kaks ema'], naine: ['ma olengi kellegi ema']
  };
  // his old lines that may turn into a mother joke, by moment. Lines that carry the story are left out on purpose.
  const OLD = {
    joob: ['klõmm', 'aitah', 'Üks veel ja siis koju', 'üks veel', 'terviseks', 'see on alles esimene', 'Terviseks!', 'uhhhh', 'anna pealekat', 'shot o clock rsk', 'ÜKS VEEL', 'Jorrrr!', 'No teeme ära', 'Kus pitsid on?', 'Kaua ootame?'],
    tais: ['Ma olen täieshti kaine', 'Kle sa oled nii hea inimene', 'Oot, kumb teist mulle andis?', 'mhmhh... jorrr', 'kus ma olen', 'kus kak on', 'Ära sega, ma joon', 'jorrrrrrr', 'Kle... sha oled mu parim shõber', 'Miks see maa kõigub', 'Jorrrr', 'jorrr', 'jorrrr', 'hik... hups', 'homme teen korda', 'jätke mind siia', 'Ma olen täitsa puntsis'],
    suva: ['On midagi juua?', 'Juua on midagi?', 'Ma olen veel täitsa kaine kahjuks', 'Ma olen täna täiesti kaine ja see on probleem', 'Kle anna õlut', 'okei okei', 'no proovida võib', 'mis juhtus', 'kaua ma magasin', 'kas me juba oleme kohal', 'aknad lahti rsk', 'nihuta ennast', 'mu telefon jäi tünni', 'mis päev täna on', 'ma ei maganud üldse', 'ole vait', 'jälle hakkab', 'mina ka tahaks', 'anna talle juua', 'ma nägin silti', 'see polnud mina', 'kus me oleme', 'mul on püksid märjad'],
    auto: ['AUTO TIIKI AUTO TIIKI AUTO TIIKI', 'Ma ainult vaatan autot', 'Ilus auto... hehe', 'Mine käima raisk', 'Kuhu see võti käib', 'Miks siin kaks rooli on', 'No tule krt'], soit: ['Vaata ette', 'Siin on kitsas', 'Gaasi!', 'no sõidame juba', 'vaheta käiku', 'anna gaasi', 'aeglasemalt, mul läheb maha', 'mu vanaema sõidab kiiremini', 'kes rooli lubas', 'ära loksuta', 'putsi kyll', 'tra sa täis v', 'nahuj'],
    lyyk: ['AI!', 'KURAT!', 'Mis sa lööd mind?!', 'Persse!', 'Oota raisk', 'kes mind lõi?', 'ai krt', 'Mis sa loobid mind', 'Mu selg', 'AI KRT', 'ai', 'tra'], kes: ['Oot kes sina oled'], telefon: ['Kus mu telefon on', 'mu telefon on järves'], taevas: ['jeesus ei andnud jooki', 'Jumal viskas mu välja', 'Jeesus tervitas'],
    tostab: ['Pane mind maha', 'Kle ettevaatust', 'Kuhu sa mind viid?', 'No lase lahti', 'Ma ei taha', 'Kle ma lähen ise'], tynn: ['AI KUUM', 'oi kui mõnus', 'Nüüd ma siit välja ei tule', 'Kes siin enne istus?', 'Lase olla, ma ligunen', 'Ära pritsi', 'Vesi on paras', 'Too õlut ka', 'Ma jään siia elama', 'Miks vesi soojaks läks?'],
    haises: ['kes siin peeretas', 'Kes siin kuses?'], jalg: ['kelle jalg see on', 'Kelle jalg see on?'], muusika: ['pane muss käima'], mets: ['vaata, mets', 'vaata, veel metsa', 'ilus mets'], pood: ['too juua', 'mulle õlut', 'võta Laudur ka', 'too juurde', 'veel', 'sellest ei piisa'], katki: ['opel on kutu', 'opel on põhjas', 'opel ujub ise välja']
  };
  const WHEN = new Map(Object.entries(OLD).flatMap(([k, l]) => l.map(x => [x, k]))), MINE = new Set(Object.values(LINES).flat());
  // what somebody just said decides the answer, first match wins
  const HEARD = [[/peereta|kuses|haise/i, 'haises'], [/jalg/i, 'jalg'], [/raha|viie|bensu|bitcoin|aktsia|maksab/i, 'maksab'], [/magan|magama|zzz|RRHH|HHRR|krhhh/i, 'norskab'], [/liha|valku|toitu|kõht/i, 'syya'], [/muss|laula/i, 'muusika'], [/vaata, /, 'mets'], [/ment|SEIS$/i, 'ment'], [/juua|õlu|laudur|longero|shot|tervis/i, 'joob'], [/sõida|gaas|rooli/i, 'soit']];
  const pick = a => a[Math.random() * a.length | 0], rnd = (a, b) => a + Math.random() * (b - a);
  // q.say, q.free(o) (alive, near enough and not talking), q.alx() who he is now, q.boys() [id, o] around him, q.drunk(), q.place() a list name or nothing, q.quiet() no jokes in this scene;
  // q.olnud(line) said a short while ago (level 4: ten minutes), when all are he says nothing; where he has few lines of his own: q.plain() an ordinary line or nothing, q.rare makes his jokes rarer
  function make(q) {
    const old = []; let wait = null, ansT = 6, repT = 10, plT = rnd(9, 16), last = '', own = false;
    const fresh = l0 => { const l = q.olnud ? l0.filter(x => !q.olnud(x)) : l0; if (!l.length) return ''; const f = l.filter(x => !old.includes(x)), x = pick(f.length ? f : l.length > 1 ? l.filter(y => y != old[old.length - 1]) : l); old.push(x); if (old.length > 6) old.shift(); return x; };
    const one = k => { const l = LINES[Math.random() < (q.drunk() ? .3 : .05) ? 'tais' : k], left = l.filter(x => !old.includes(x)); return fresh(left.length ? l : LINES.suva) || fresh(LINES.suva); };
    const speak = (o, x) => { if (!x) return; own = true; q.say(o, x, 2.6); own = false; };
    const joke = o => { last = 'ema'; if (repT > 0 || wait || Math.random() < .3) return; const b = q.boys().filter(([id, g]) => REPLY[id] && g !== o); if (!b.length) return; const [id, g] = pick(b); repT = rnd(22, 38); wait = { t: 2.1, o: g, x: () => fresh(REPLY[id]) }; };
    return {
      // every bubble passes here first: gives back what is really said
      said(o, x) {
        const a = q.alx(); if (!a || q.quiet()) { if (o === a) last = x; return x; } if (o === a) { if (!own && !MINE.has(x) && !q.me() && WHEN.has(x) && (x == last || Math.random() < .42 / (q.rare || 1))) x = one(WHEN.get(x)) || x; if (MINE.has(x)) joke(o); last = x; return x; }
        if (!own && !wait && ansT <= 0 && q.boys().some(([, g]) => g === o) && Math.random() < .5) { ansT = rnd(14, 26) * (q.rare || 1); const k = HEARD.find(h => h[0].test(x))?.[1] || 'vastus'; wait = { t: 1.9, o: a, x: () => one(k) }; } return x;
      },
      swear: (l, x = pick(l)) => q.alx() && q.me() && (x == last || Math.random() < .45) ? fresh(LINES.vannub) || x : x,
      tick(dt) {
        ansT -= dt; repT -= dt; plT -= dt; const a = q.alx(); if (!a || q.quiet()) { wait = null; return; }
        if (wait) { if ((wait.t -= dt) <= 0) { const w = wait; wait = null; if (q.free(w.o)) speak(w.o, w.x()); } return; }
        if (plT <= 0) { plT = 3; const k = q.place(); if (k && q.free(a)) { plT = rnd(20, 34); speak(a, !q.me() && q.plain?.() || one(k)); } }
      }
    };
  }
  return { make, LINES, REPLY, MINE };
})();
