// Other people's cars: every car of the traffic (parked or driving) can be taken. The traffic hands it over (G.varu.liiklus.votaL, votaAuto) and still draws it, the core drives it (G.laena), here are the owner, the police and the way back.
// Kinds as in liiklus.js MUD: 0 hatchback, 1 saloon, 2 SUV, 3 old car, 4 van, 5 bus. Speeds as for the Opel (31 and 8.5).
Osa(G => {
  const { W, P, T } = G, rnd = G.rnd, varu = G.varu, H = Math.hypot, R = s => s.split(' | ');
  const LIIGID = [
    { nimi: 'võõras luukpära', mis: 'luukpära', kiirus: 29, kiirendus: 8.5, rool: 1.12 }, { nimi: 'võõras sedaan', mis: 'sedaani', kiirus: 33, kiirendus: 9, rool: 1 }, { nimi: 'võõras maastur', mis: 'maasturi', kiirus: 31, kiirendus: 8.2, rool: .9, suurus: .84 },
    { nimi: 'vanaisa auto', mis: 'vanaisa auto', kiirus: 19, kiirendus: 5, rool: .95, suurus: .76 }, { nimi: 'võõras kaubik', mis: 'kaubiku', kiirus: 25, kiirendus: 6, rool: .78, kinnine: 1, kaugus: 9 }, { nimi: 'liinibuss', mis: 'liinibussi', kiirus: 20, kiirendus: 3.6, rool: .55, kinnine: 1, kaugus: 16, haal: .6 }
  ];
  const JUTT = { // invented owners. algus: at once, siis: a bit later, kutsub: on the phone, karje: while he looks after us
    algus: R('SEE OLI MU AUTO | KUULE, MA ISTUSIN SEAL | mul jäi king sisse | vabandust, ma olin veel roolis | kas te olete autojagamine v | MU SUPP ON SEAL SEES | sa ei tea, mis pagasnikus on. mina ka ei räägi | liising on veel viis aastat, palju õnne | ÄRA PUUTU TOOLI, MA OTSISIN SEDA ASENDIT KAKS KUUD | uksest oleks võinud koputada | ma just pesin ta ära, esimest korda | võta, aga ämm on taga | see on naise auto, sa oled surnud mees | tänan, ma ise ei julgenud temast lahku minna'),
    siis: R('kolmas käik on kadunud, otsi | gps on hispaania keeles, ära vaidle | ta sööb rohkem kui mu poiss | ja mida ma nüüd tööl ütlen. aitäh | kindad on kindalaekas, võileib ka | raadio läheb ainult lahti, kinni ei lähe | tangi ta täis, muidu solvub | pidur on parempoolne vihje | kui ta köhib, köhi vastu | koer on tagaistmel. või oli see kuusk | ma lähen siis trammiga, nagu loom | jäta võti rehvi peale, hommikul | turvavöö kinni, varas, kiiruskaamerad'),
    kutsub: R('HALLO, POLITSEI, MU AUTO LÄKS KÕNDIMA | politsei v, üks habemega sõidab minu elus ringi | hallo, ma kirjeldan: neli ratast ja debiilik | politsei, kiiresti, tal on mu supp | hallo, ei, mitte pargitud. RÖÖVITUD. teiste lauludega'),
    buss: R('SEE ON LIINIBUSS, KOLMKÜMMEND INIMEST ON SEES | sul pole isegi D-kategooriat, ega mul ka | tee kõik peatused, palun, neil on supp tulel | ma ootasin seda päeva üksteist aastat, head aega | memm teises reas tahab Koplisse, ära vaidle'), reis: R('juht on teine, sama haisuga | see ei ole meie liin | KAS PEATUST TULEB | ma lähen siis Pelgulinna, mis seal ikka | vajutasin nuppu, ta vajutas gaasi | esimest korda graafikus | noormees, soojemaks saaks v | üks laps ütles õhh ja sai kohe täiskasvanuks'),
    takso: R('KLIENT ISTUB VEEL TAGA | meeter käib, sa maksad mulle | kui sa kellegi peale võtad, pooleks'), vana: R('kiiremini kui nelikümmend ta suri viimati | ta mäletab Gagarinit, ole õrn | õhuklapp välja, palve sisse, siis läheb'), bemm: R('MA LÄHEN EMALE RÄÄKIMA | sa ei oska isegi suunatuld mitte panna. aa, õige auto | seal on mu vape, mu elu ja mu parkimistrahvid'),
    aken: R('HEI, SEE ON MINU OMA | võta naabri oma, see on uuem | ma näen sind, ma olen kolmandal korrusel ja paljas | ära võta, ma alles sain koha maja ette | võta võta, kasko on kallim kui auto | KAS SA PARKID TA PÄRAST SAMASSE TAGASI | sellel pole mootorit, ma vannun. ah, on'),
    ise: R('ma ainult laenan, elu lõpuni | võti oli sees. südames | see on nüüd autojagamine | ma tõin talle uue peremehe | riik ütles, et jaga | minu Opel ei saa teada'), poisid: R('kelle auto see on. ah jah, meie | siin lõhnab nagu õnnelik perekond | tagaistmel on lapsetool, ma mahun | leidsin krõpse, kellegi teise omad | pane iste paika, sa sõidad põlvedega | vaheta jaama, siin räägib preester | mul on ka turvavöö, esimest korda elus | kleebis ütleb beebi autos, see on Greg'),
    tagasi: R('auto sõitis omaniku juurde nutma | omanik sai auto ja õllelõhna tagasi | auto läks koju, sina mitte')
  }, vanad = {}, lause = k => { const v = vanad[k] ||= []; if (!v.length) v.push(...JUTT[k].slice().sort(() => Math.random() - .5)); return v.pop(); };
  let mehed = [], hetk = 0, vaatT = 0, reisT = 0, poisT = 0; const S = () => G.S.varas, vaba = (x, y, z) => W.on(x, z) && !W.hits(x, y + .1, z, .3, 1.6) && W.vesi(x, z) === null;

  function omanik(c, tyyp, k) { // he stands beside his car and has something to say
    const f = varu.rahvas?.kuju; if (!f) return null; let q = null; for (const [x, z] of [[-c.w - 1, .4], [-c.w - 1.3, -1.6], [c.w + 1.2, -1.6], [0, -c.l - 1.2], [c.w + 1.4, 1]]) { const l = G.loc(x, z, c), y = W.on(l.x, l.z) ? W.support(l.x, l.z, c.p.y + .8) : 0; if (vaba(l.x, y, l.z) && H(l.x - P.p.x, l.z - P.p.z) > .7) { q = [l.x, y, l.z]; break; } } if (!q) return null;
    const naine = k != 5 && Math.random() < .4, m = f({ age: tyyp == 'vana' ? 74 : 25 + Math.random() * 40 | 0, woman: naine }); m.g.visible = true; G.scene.add(m.g); const o = { m, p: new T.Vector3(...q), v: new T.Vector3(), r: .28, h: 1.65, face: c.face, ph: 0, side: 0, f: null, wasG: true, t: 0, st: 'nutab', liik: 1 }; mehed.push(o); if (mehed.length > 3) kao(mehed[0]); return o;
  }
  const kao = o => { const i = mehed.indexOf(o); if (i < 0) return; mehed.splice(i, 1); o.m.vaba ? o.m.vaba() : W.havita(o.m.g); }, elus = o => mehed.includes(o);
  function vota(b) {
    if (hetk > 0 || P.car || P.sc) return; if (b.c && b.v > .3) { varu.liiklus.peata(b.c); G.fx('skid'); hetk = .8; G.hiljem(.75, () => { hetk = 0; b.v = 0; if (!P.car && !P.sc && !P.f && H(b.c.p.x - P.p.x, b.c.p.z - P.p.z) < b.c.l + 4) vota(b); }); return; }
    const q = varu.liiklus.votaAuto(b); if (!q) return; const M = varu.liiklus.mud[q.k], L = LIIGID[q.k], bemm = q.tyyp == 'bemm', o = { liik: 'laen', k: q.k, varv: q.varv.map(v => Math.round(v * 1000) / 1000), tyyp: q.tyyp, ...L, istu: q.k == 5 ? 'Istu tagasi bussi' : 'Istu tagasi rooli', w: M.w / 2, l: M.l / 2, wbh: M.wb / 2, ...(bemm ? { kiirus: 41, kiirendus: 12.5, nimi: 'võõras liisinguauto' } : {}) };
    if (q.k == 5) o.ringid = [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8]; else if (q.k == 4) o.ringid = [-1.7, 0, 1.7]; delete o.mis; const c = G.laena(o); c.p.set(q.x, q.y, q.z); c.face = q.a; c.yy = q.y; c.ro = 0; const s = S(); s.n++; const mees = b.c ? omanik(c, q.tyyp, q.k) : null; G.autosse(false, c); G.carAt(); G.fx('open');
    G.add(s.n < 6 ? 60 : 10, s.n == 1 ? 'võtsid esimese võõra auto' : `laenasid ${L.mis}`); if (q.k == 5) reisT = 4;
    if (mees) { G.say(mees, lause(['buss', 'takso', 'vana', 'bemm'].includes(q.tyyp) ? q.tyyp : 'algus'), 3); G.hiljem(3.4, () => elus(mees) && G.say(mees, lause('siis'), 3)); G.hiljem(6.8, () => { if (elus(mees)) { mees.st = 'helistab'; G.say(mees, lause('kutsub'), 3); if (c === G.car) varu.politsei?.helista?.('vargus', 9); } }); }
    else { varu.helid?.mangi?.('signa', q.x, q.z, .7); if (Math.random() < .5) { const y = q.y + 6, koht = { p: new T.Vector3(q.x + Math.cos(q.a) * 7, y, q.z - Math.sin(q.a) * 7), jutt: 1 }; G.hiljem(1.2, () => G.say(koht, lause('aken'), 3)); if (Math.random() < .6) G.hiljem(5, () => c === G.car && varu.politsei?.helista?.('vargus', 7)); } }
    varu.politsei?.teade?.('vargus', q.x, q.z, true); if (Math.random() < .6) G.hiljem(4.4, () => P.car && G.say(P, lause('ise'), 2.4)); poisT = 9; G.save();
  }
  const votame = () => { if (P.car || P.f || P.sc || hetk > 0 || G.lugu1?.id == 'poissmees') return []; const b = varu.liiklus?.votaL?.(); if (!b) return []; return [{ d: b.d + .75, id: 'vota_auto', label: b.v > .3 ? b.k == 5 ? 'Peata ja varasta buss' : 'Peata ja varasta auto' : b.k == 5 ? 'Varasta buss' : 'Varasta auto', fn: () => vota(b) }]; }; G.votta.push(votame);

  // caught: the car goes back to its owner, nobody loses anything else
  varu.varas = { kinni(c) { if (c?.liik != 'laen') return; c.lukus = 1; c.lukT = 16; G.hiljem(5, () => G.toast(lause('tagasi'))); }, get mehed() { return mehed; }, vota };
  G.autoLiik.laen = {};
  const nahtav = c => { const v = new T.Vector3(c.p.x, c.p.y + 1, c.p.z).project(G.cam); return v.z < 1 && Math.abs(v.x) < 1.05 && H(c.p.x - G.cam.position.x, c.p.z - G.cam.position.z) < 130; };
  const algab = () => { for (const o of [...mehed]) kao(o); hetk = 0; const s = S(); s.n ||= 0; };
  return {
    id: 'varas', seesKa: 1, fresh: () => ({ n: 0 }), start: algab, cont: algab,
    todo() { if (W.ilm && mehed.length) for (const o of [...mehed]) kao(o); return null; },
    tick(dt, t) {
      if (hetk > 0) hetk -= dt; const c = G.car, soidan = P.car && c.liik == 'laen';
      if ((vaatT -= dt) < 0) { vaatT = 1; for (const q of [...G.autod]) { if (q.liik != 'laen' || P.car && q === c) continue; const d = H(q.p.x - P.p.x, q.p.z - P.p.z); if (q.lukus) q.lukT -= 1; if (d > 170 || q.lukus && q.lukT < 0 && (d > 60 || !nahtav(q))) G.araLaen(q); } if (soidan && Math.random() < .2) varu.politsei?.teade?.('vargus', c.p.x, c.p.z, true); }
      if (soidan && !G.lugu1 && !varu.vait) { if (c.k == 5 && (reisT -= dt) < 0) { reisT = rnd(7, 13); const l = G.loc(rnd(-.6, .6), rnd(-3, 1), c, 1.4); G.say({ p: l, jutt: 1 }, lause('reis'), 2.8); } if ((poisT -= dt) < 0) { poisT = rnd(18, 32); const g = G.crew.filter(g => g.st == 'sees'); if (g.length) G.say(G.pick(g), lause('poisid'), 2.8); } }
      for (const o of [...mehed]) {
        o.t += dt; const d = H(o.p.x - P.p.x, o.p.z - P.p.z), m = o.m; if (d > 120 || o.t > 40 || !W.on(o.p.x, o.p.z)) { kao(o); continue; } if (o.t > 14) o.st = 'laheb'; let v = 0, siht = null; if (o.st == 'nutab' && o.t < 4 && soidan && d > 3) siht = [c.p.x, c.p.z, 3.6]; else if (o.st == 'laheb') siht = [o.p.x + Math.sin(o.suund ??= o.face + 2.4) * 5, o.p.z + Math.cos(o.suund) * 5, 1.3];
        if (siht) { const x = o.p.x, z = o.p.z; G.walk(o, siht[0], siht[1], siht[2], dt, t); v = H(o.p.x - x, o.p.z - z) / Math.max(dt, .001); if (o.st == 'laheb' && v < .3) o.suund += 1.3 * dt * 3; } else { o.v.x = o.v.z = 0; o.face += G.wrap(Math.atan2(P.p.x - o.p.x, P.p.z - o.p.z) - o.face) * Math.min(1, dt * 5); G.move(o, dt); }
        if (v > .3) { o.ph += v * dt * (v > 2.4 ? 2.9 : 3.4); m.poos(v > 2.4 ? 'jookseb' : 'konnib', o.ph, v); } else m.poos(o.st == 'helistab' ? 'telefon' : Math.sin(o.t * 1.6) > 0 ? 'kaed_yles' : 'osutab', o.t); m.g.position.copy(o.p); m.g.rotation.y = o.face;
      }
    }
  };
});
