// The bars of level 1 back in the city: Elu, Stress, Kusi and the drunkenness, all four together, with what fills and empties them, and what drink does to a man: slurred talk, laughing, burps, falling over, and friends who put a bottle into his hand.
// S.health and S.stress are plain numbers 0..100 like in level 1, the bladder stays in nupud.js, the blackout in joogid.js (mall). In a story everything works at half strength and nobody is carried away from his step.
// G.varu.elu = { viga(n, why) hurts, ravi(n), pinge(n) stress up, lahe(n) stress down, soo(hp, halb) food, slur(text) }, always called with ?. .
{
  const R = s => s.split(' | ');
  const T1 = {
    kukkus: R('maa tuli lähemale kui kokku lepitud | pikali on ausam | tänav lükkas esimesena | jalad jäid eelmisesse baari | ma ei kuku, ma vahetan kõrgust | asfalt on täna pehme. ei ole | põlv ütles krõps, mina ütlesin ka'), alla: R('trepp oli dekoratiivne | alla sai kiiremini kui üles | põlved on nüüd kõrvade juures | gravitatsioon töötab, kontrollisin'),
    naer: R('AHAHAHA | mille üle me naerame | hihihi, liiklusmärk | naeran, muidu nutan | ma ei saa hingata, AHAHA | see post on nii tõsine, AHAHA'), naerS: R('AHAHAHA, tema naerab ka | miks see naljakas on. AHAHA | ära naera, mul tuleb piss | AHAHA, su nägu'), kaine: R('ma kuulen oma mõtteid, võtke need ära | käed värisevad, mitte külmast | krt ma olen täitsa kaine | maailmal on servad, vastik | homme peab tööle minema, ma nüüd mäletan'), igav: R('siin ei juhtu midagi. see ajab närvi | kui ma nüüd kedagi ei löö, siis helistan emale | süda peksab, tuju on nullis'),
    kylm: R('VARBAD LÄKSID ESIMESENA | detsembris ei ujuta, detsembris upututakse | külm käib luuni ja jääb sinna elama'), nalg: R('pea käib ringi, kõht mitte | jalad on valged, nägu ka | keegi andku saia või salvi'), ravi: R('kõht on soe, elu on kohal | nüüd mahub jälle peksa saada | hambad said tööd'), maga: R('voodi parandas pool meest ära | uni pesi närvi puhtaks')
  };
  const LOPP = { viga: R('elu sai otsa, uus tuleb kohe | kärvasid, natukeseks | pilt läks, keha jäi'), stress: R('kaotasid reaalsustaju pihku löömisega | stress tappis ära | närv katkes nagu trammiliin | pea keetis üle') }, POLE = R('ärkasid, elus ja halvemas kohas | keegi tõstis su siia ja läks sööma | kiirabi vaatas, noogutas ja jättis siia'), SOFT = R('vajusid ära, poisid lõid püsti | silm läks kinni, plaan jäi | kerge surm, edasi');
  const PAKUB = { boge: ['longero', R('hoia seda, mul on teine jala peal kinni | greip teeb terveks, ma olen arst | säh, enne kui ma ta ise alla tilgutan')], vargas: ['laua', R('leidsin ühe pudeli. ära küsi kelle | säh, see oli ukse taga. teise ukse | võta kiiresti, seal keegi vaatab')], kerb: ['beer', R('võta õlu, muidu ma joon kaks. ma joon niikuinii | säh, tuhka sees ainult natuke | mul jäi üks üle, imelik päev')], euro: ['longero', R('esimene on tasuta, teine on su maja | säh, kirjutan üles | võta, garantiid ei anna')], habe: ['laua', R('SHOTT. NÜÜD | null süsivesikut, võta | üks lonks seerias, neli seeriat')], geg: ['beer', R('ma tõin sulle, keegi teine ei võtnud | säh, ma hoidsin seda põues | see on sulle. ma olen Greg')] }, NIM = { laua: 'Lauduri', longero: 'longero', beer: 'õlu' }, ALT = { habe: 'Torjalt', kerb: 'Kerbilt', euro: 'Kakilt', vargas: 'Alxilt', boge: 'Bogelt', geg: 'Gregilt' };
  const SAUN = /saun|leil|spaa|kalma|iglu/i;
  const CSS = `#jook{display:none!important}#elud{left:16px;top:50px;width:160px;opacity:.9;display:grid;gap:2px;font:700 12px/1 "PT Sans",Arial,sans-serif;text-shadow:0 1px 3px #000,0 0 2px #000;translate:var(--nv) var(--ny)}#elud div{display:grid;grid-template-columns:58px 1fr;align-items:center;gap:6px;height:18px}#elud i{height:10px;background:#0009;border:1px solid #fff6df88}#elud b{display:block;height:100%;width:0;background:#e9d9a4}#e_elu i{height:14px;border-width:2px}#elud #e_elu b{background:#c94b3a}#elud #e_kusi b{background:#e8c52e}#elud #e_joove b{background:linear-gradient(90deg,#8fc46a,#e8c52e 45%,#d3452f);background-size:138px 100%}#elud .warn{color:#ffb1a0;animation:bl .5s infinite alternate}#elud small{font-size:13px;color:#ffe39a}.kino #elud,.chase #elud,body:has(#prismaLeht:not([hidden])) #elud,body:has(#pmT) #elud{display:none}body:has(#kohas.kitsas) #elud{top:64px}@media(min-width:701px) and (min-height:501px){#toasts{top:154px}}
@media(max-width:700px),(max-height:500px){#elud{top:50px;width:174px;grid-template-columns:1fr 1fr;gap:2px 8px;font-size:12px}#elud div{grid-template-columns:36px 1fr;gap:4px;height:14px}#elud i{height:8px;border-width:1px}#e_elu i{height:10px;border-width:1px}#elud small{display:none}body:has(#kohas.kitsas) #elud{top:60px}}@media(max-height:500px){#elud,body:has(#kohas.kitsas) #elud{left:290px;top:60px;width:155px;translate:none}#todo.open~#elud{display:none}body:has(:is(#otsM,#ylM)) #elud{top:108px}}@media(prefers-reduced-motion:reduce){#elud .warn{animation:none}}@media(max-width:380px) and (orientation:portrait){#elud{top:60px}body.driving #elud#elud{top:98px;width:160px} /* at the wheel the radio button stands where the meters were */}`;

  Osa(G => {
    const { P, W, pick, rnd, clamp, say } = G, $ = i => document.getElementById(i), varu = G.varu, kott = {}, uus = k => { const v = kott[k] ||= []; if (!v.length) v.push(...T1[k].slice().sort(() => Math.random() - .5)); return v.pop(); }, lugu = () => !!(G.S.lugu || W.ilm), k05 = () => lugu() ? .5 : 1, naeb = g => g.f === P.f && g.m.g.visible && g.p.distanceTo(P.p) < 9;
    let S0 = null, el = null, vk = {}, kaineT = 20, naerT = 25, haalT = 12, kukT = 0, pakT = 14, pakk = null, lang = {}, saadud = 0, viimS = 0, viimK = 0, viimD = 0, halbT = 0, miks = '', hudT = 0, kylmT = 0, soit = 0, joodud = 0, loodud = 0, karjeT = -9, jututT = -9, vihje = {};
    const lisaS = n => { const s = G.S; s.stress = clamp(s.stress + n * (n > 0 ? k05() * (G.who == 'kerb' ? 1 / 3 : 1) /* Kerb stays calm */ : 1), 0, n > 0 && lugu() ? Math.max(92, s.stress) : 100); };
    function ravi(n) { const s = G.S; s.health = clamp(s.health + n, 0, 100); }
    function viga(n, why) { // hurts; in a story only half
      if (G.S.mode != 'play' || !(n > 0)) return; const s = G.S; s.health = Math.max(0, s.health - n * k05()); miks = why || ''; const h = $('hurt'); if (h && n > 1) { h.style.background = '#8a1510'; h.style.opacity = clamp(n / 40, .15, .5); halbT = .35; lisaS(Math.min(8, n * .4)); } if (s.health > 0 && s.health < 30 && !(viimD > G.t)) { viimD = G.t + 40; say(P, uus('nalg'), 2.6); }
    }
    function ots(m) { // passed out: he wakes somewhere silly with everything he had
      const s = G.S; if (W.ilm) G.toast(pick(SOFT)); /* other worlds: only a moment, the blackout does not run there */ else if (varu.jook?.mall?.({ tekst: 'KÄRVASID', all: m == 'viga' && miks ? miks : pick(LOPP[m]), txt: pick(POLE), soft: pick(SOFT) }) !== true) return; s.health = 60; s.stress = 30; s.elu.surmi++; G.fx('bad'); return true;
    }
    // "Tao pihku" said to a friend: every third time he loses his grip and wakes elsewhere
    function taob() { const e = G.S.elu ||= {}; e.taod = (e.taod || 0) + 1; if (e.taod < 3) return; const vana = miks; G.hiljem(2.4, () => { if (G.S.mode != 'play') return; miks = 'kaotasid reaalsustaju pihku löömisega'; if (ots('viga')) e.taod = 0; miks = vana; }); }
    function soo(hp = 8, halb) { const s = G.S; if (halb) return viga(hp, 'sõid midagi, mis vaatas vastu'); const madal = s.health < 60; ravi(hp); lisaS(-5); if (madal && Math.random() < .4) G.hiljem(1.6, () => say(P, uus('ravi'), 2.2)); }
    // talk with a thick tongue, as in level 1
    const slur = x => { if (G.S.stress > 40 && G.t - jututT > 4) { jututT = G.t; lisaS(-.6); } /* somebody of us talks */ const d = G.S.drunk * (lugu() ? .75 : 1); if (d < 35 || typeof x != 'string' || Math.random() < .3) return x; return x.replace(/s(?=[aeiouõäöü])/g, 'sh').replace(/r/, 'rrr') + (Math.random() < d / 160 ? pick([' jorrr', ' hik', '... eksole', ' krt']) : ''); };

    function pildid() {
      if (!el) { const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); const q = document.createElement('div'); q.id = 'elud'; q.className = 'hud'; q.innerHTML = [['elu', 'Elu'], ['stress', 'Stress'], ['kusi', 'Kusi'], ['joove', '0,0 ‰']].map(([k, n]) => `<div id="e_${k}"><span>${n}</span><i><b></b></i></div>`).join('') + '<small></small>'; $('says').before(q); /* what people say goes over the bars */ const e = k => q.querySelector('#e_' + k); el = { elu: e('elu'), stress: e('stress'), kusi: e('kusi'), joove: e('joove'), t: q.querySelector('small') }; vk = {}; }
      const s = G.S, v = { elu: s.health, stress: s.stress, kusi: varu.nupud?.kusi ?? 0, joove: Math.min(100, s.drunk / .775) }; for (const k in v) { const w = Math.round(v[k]); if (vk[k] === w) continue; vk[k] = w; el[k].querySelector('b').style.width = w + '%'; el[k].classList.toggle('warn', k == 'elu' ? w < 35 : k != 'joove' && w >= 75); } const pm = (Math.round(s.drunk * .4) / 10).toFixed(1).replace('.', ',') + ' ‰'; if (vk.pm != pm) { vk.pm = pm; el.joove.firstChild.textContent = pm; } const t = $('promT')?.textContent.split('‰')[1]?.trim() || ''; if (vk.t != t) el.t.textContent = vk.t = t;
    }

    // what helps, said once when a bar gets bad and not again for some minutes
    let algas = 0; const VIHJE = { kusi: ['Kusi keeb üle. Vajuta "Kuse", aga vaata et ment ei näe', 'Põis helistab. "Kuse" nupp. tänaval nähakse, siis tuleb ment'], stress: ['Närv on püsti. Joo, ropenda või mine sauna', 'Pea keeb. Aitab õlu, "Kurat!" või istumine'], elu: ['Elu hakkab otsa saama. Söö midagi, saia kasvõi', 'Oled pooleldi surnud. Söök parandab, saun ka'] };
    function vihjed(kusi, dt) { const s = G.S; for (const [k, on] of [['elu', s.health < 35], ['kusi', kusi >= 75], ['stress', s.stress >= 75]]) if (on && !((vihje[k] || 0) > G.t) && G.t > algas && !G.cine && !G.siire && s.mode == 'play') { vihje[k] = G.t + 240; algas = G.t + 6; const l = VIHJE[k]; vihje[k + 'n'] = (vihje[k + 'n'] || 0) + 1; G.toast(k == 'kusi' && !G.touch ? l[vihje.kusin % 2].replace('"Kuse"', 'P ehk "Kuse"') : l[vihje[k + 'n'] % 2], 'bad'); } }

    // ---------- what the friends put into his hand
    function pakkumine(dt) {
      if (pakk) { if ((pakk.t -= dt) < 0 || pakk.g.f !== P.f || pakk.g.p.distanceTo(P.p) > 9 || pakk.g.own) pakk = null; return; }
      if ((pakT -= dt) > 0) return; pakT = 4; if (varu.jutupaus && !varu.jutupaus.vaba()) return; if (P.sc || P.drink || P.car || G.S.hand || varu.seltskond?.vaikne || varu.vaikus || varu.pidu?.raagib || G.cine || G.siire || varu.kaklus?.kaib() || G.S.drunk > 70) return; const l = G.crew.filter(g => PAKUB[g.id] && !g.own && !g.job && !g.st && !g.joob && naeb(g) && g.p.distanceTo(P.p) < 6); if (!l.length) return; const g = pick(l), [k0, r] = PAKUB[g.id], k = G.who == 'habe' && k0 == 'beer' ? 'laua' : k0; pakk = { g, k, t: 20 }; say(g, pick(r), 3.6); pakT = (G.S.drunk < 15 ? rnd(55, 85) : rnd(75, 125)) / k05();
    }
    function vota() { const q = pakk; if (!q) return; pakk = null; G.take(q.k); lisaS(-3); }

    function kukub(l, valu) { P.komist = 1.1; G.fx('hit'); say(P, uus(l), 2.2); if (valu) viga(valu, 'kukkusid'); const s = G.crew.filter(g => !g.own && naeb(g)); if (s.length && Math.random() < .6) G.hiljem(1, () => say(pick(s), uus('naerS'), 2)); }
    function purjus(dt) { // laughing, burps, hiccups, falling over where he stands
      const d = G.S.drunk * k05(), vaba = !P.sc && !P.car && !P.drink && !varu.seltskond?.vaikne && !G.cine && !G.siire && (varu.jutupaus?.vaba() ?? true); if (d < 22) return;
      if ((haalT -= dt) < 0) { haalT = rnd(14, 34) * (d > 50 ? .6 : 1); G.fx('burp'); if (vaba && Math.random() < .4) say(P, pick(['hik', 'jorrr', 'hik... hups', 'mok']), 1.2); }
      if (d > 34 && (naerT -= dt) < 0) { naerT = rnd(24, 55); if (vaba && !varu.pidu?.raagib) { say(P, uus('naer'), 2.2); lisaS(-3); const l = G.crew.filter(g => !g.own && naeb(g)); if (l.length) G.hiljem(1.1, () => say(pick(l), uus('naerS'), 2.2)); } }
      kukT -= dt; if (d > 48 && vaba && P.ground && !(P.komist > 0) && kukT < 0 && Math.random() < dt * .045 * (d > 62 ? 1.6 : 1)) { kukT = 9; kukub('kukkus', 3); }
    }

    varu.elu = { viga, ravi, taob, virgus: () => { viimK = G.S.kell; /* the hours of a blackout are not sleep */ }, pinge: n => lisaS(n), lahe: n => lisaS(-n), soo, slur, heli(n) { if (n == 'gulp' && G.S.mode == 'play' && G.t - viimS > .8) { viimS = G.t; soo(7); } } };
    const algab = () => { const s = S0 = G.S; for (const [k, v] of [['health', 100], ['stress', 20]]) if (!Number.isFinite(s[k])) s[k] = v; (s.elu ||= {}).surmi ||= 0; saadud = s.kaklus?.saadud || 0; joodud = s.joodud || 0; loodud = s.kaklus?.n || 0; vihje = {}; algas = 0; karjeT = jututT = -9; lang = {}; pakk = null; viimK = s.kell; viimD = viimS = 0; pakT = 14; naerT = 20; halbT = soit = 0; };
    return {
      id: 'elu', seesKa: 1, ilmaKa: 1, fresh: () => ({ surmi: 0 }), start: algab, cont: algab, karje() { if (G.t - karjeT > 1) { karjeT = G.t; lisaS(-6); } },
      tick(dt) {
        dt = Math.min(dt, .1); const s = G.S; if (S0 !== s) algab(); const d = s.drunk, vees = !W.ilm && !P.f && !P.car && !P.sc && !!W.vees(P.p.x, P.p.y, P.p.z), taga = !!s.politsei?.taga, kusi = varu.nupud?.kusi ?? 0, r = P.f?.r, saun = !!r && SAUN.test(`${r.id} ${r.room || ''}`);
        // stress: being sober or bored pushes only up to the middle, by itself it sinks back there; above that it is the bladder, the police and blows
        let st = 0; const piir = d < 3 ? 50 : 30; if (kusi > 90 && !(window.TASE && P.car)) st += .4; /* level 5: on a long drive a full bladder does not knock him out, at worst the seat gets wet */ if (taga) st += .8; if (!st) st = s.stress < piir ? d < 3 ? .06 : .02 : s.stress > piir + 1 ? -.06 : 0; if (Sound.playing) st -= .22; if (varu.nupud?.kuseb) st -= 5; if (saun) { st -= 2.5; ravi(dt * .8); } if (P.sc?.iste) st -= .7; if (vees) st -= .5; lisaS(st * dt);
        const jn = s.joodud || 0, ln = s.kaklus?.n || 0; if (jn > joodud) lisaS(-14 * (jn - joodud)); if (ln > loodud) lisaS(-6); joodud = jn; loodud = ln; vihjed(kusi, dt);
        if (d < 5) { if ((kaineT -= dt) < 0) { kaineT = rnd(70, 130); if (!lugu() && !P.sc && !varu.seltskond?.vaikne && (varu.jutupaus?.vaba() ?? true)) say(P, uus(s.stress > 45 && Math.random() < .5 ? 'igav' : 'kaine'), 3); } } else kaineT = 45;
        // health: slow healing, falls, blows, crashes, cold water
        if (s.health > 0) ravi(dt * .06); const sd = s.kaklus?.saadud || 0; if (sd > saadud) { viga(9, 'said molli'); lisaS(4); } saadud = sd;
        if (P.sc || P.car || P.lend || G.siire || G.cine || vees /* a flight is no fall */ || P.f !== lang.f || lang.p && lang.p.distanceTo(P.p) > 5) lang = { f: P.f, y: P.p.y, p: P.p.clone() }; else { if (!P.ground) lang.y = Math.max(lang.y, P.p.y); else { const h = lang.y - P.p.y; if (h > 3.4) kukub('alla', Math.min(30, (h - 2.6) * 7)); lang.y = P.p.y; } lang.p.copy(P.p); }
        if (P.car && !P.sc) { const v = G.car.s; if (!window.TASE && !G.car.lend && Math.abs(soit) - Math.abs(v) > 7 && v * soit <= 0) viga((Math.abs(soit) - 5) * 1.3, 'auto peatus, sina mitte'); soit = v; } else soit = 0;
        if (vees || s.alasti && !lugu() && !P.f && !P.car) { viga(dt * (vees ? .9 : .25), 'külmusid ära'); if (vees && (kylmT -= dt) < 0) { kylmT = 9; say(P, uus('kylm'), 2.2); } } else kylmT = 0;
        if (d >= 90) viga(dt * 1.5, 'liiga palju viina'); { let dk = s.kell - viimK; if (dk < -12) dk += 24; if (dk > 1.4 && dk < 14 && !W.ilm) { ravi(45); lisaS(-35); if (Math.random() < .5) say(P, uus('maga'), 2.4); } viimK = s.kell; }
        if (halbT > 0 && (halbT -= dt) <= 0) { const h = $('hurt'); if (h) h.style.opacity = 0; }
        if (s.health <= 0) ots('viga'); else if (s.stress >= 99) ots('stress');
        purjus(dt); pakkumine(dt); if ((hudT -= dt) < 0) { hudT = .2; pildid(); }
      },
      opts(o) { if (pakk && !P.car && !P.sc && !P.drink && !G.S.hand && pakk.g.p.distanceTo(P.p) < 4.5) o.push({ ...G.op('pakub', `Võta ${ALT[pakk.g.id]} ${NIM[pakk.k]}`, vota), taga: 1 }); }
    };
  });
}
