// Level 5, insides of the collective farm and the village centre: byre with stalls, machine hall, grain dryer, silo, and the flats of the small 'alevi' blocks
{
  const PI = Math.PI, H = PI / 2, { min, max, floor, round, abs } = Math;
  const olu = G => G.who == 'habe' ? 'laua' : 'beer';
  // a button that says the next line of its list every time
  const jutud = (K, id, x, z, label, l, fn, r = 1.3) => { let i = K.rnd() * l.length | 0; K.tegu({ id, x, z, r, label, fn: () => { const G = K.G; G.toast(l[i++ % l.length]); fn?.(G); } }); };
  const punktid = (K, G, n, t) => { if (!K.o.p?.[t]) { (K.o.p ||= {})[t] = 1; G.add(n, t); } };
  function talad(K, m, lamp) { for (let z = 2.5; z < K.z1 - .5; z += 3.6) { K.box(K.x0, K.h - .2, z - .08, K.x1, K.h, z + .08, m, false); K.box(-.15, K.h - .26, z - .15, .15, K.h - .2, z + .15, lamp, false); } }
  const valgused = (K, p = 11) => { const mx = max(K.x0, min(K.x1, 0)); K.valgus(mx, K.h - .5, min(3, K.z1 * .4), 0xffe2b0, p, 14); K.valgus((K.x0 + K.x1) / 2, K.h - .5, K.z1 * .55, 0xffdca0, p, 16); K.valgus((K.x0 + K.x1) / 2, K.h - .5, K.z1 - 2, 0xfff0d0, p * .8, 14); };

  // a long or wide barn: round bales stand along the far walls, so it is not all bare floor
  function aared(K, s0, z0, z1, ainult) {
    const rull = [];
    for (const s of ainult ? [ainult] : [-1, 1]) { const sw = s > 0 ? K.x1 : -K.x0; if (sw < s0) continue; for (let z = z0, i = 0; z <= z1 && i < 9; z += max(4.5, (z1 - z0) / 8), i++) { rull.push([s * (sw - .75), z, (K.rnd() - .5) * .5]); if (K.rnd() < .4) rull.push([s * (sw - 2.05), z + .2, K.rnd() - .5]); } }
    K.kobar('maa_rull', rull);
  }

  // ---------- the watchman's corner: a table, a stool, a man and his bottle
  function valvur(K, s, sw, kes) {
    if (sw < 2 || K.z1 < 3.4) return false;
    const x = s * (sw - .5), tume = K.mat(0x3a3430);
    K.asi('laud', x, 1.7, H, { w: 1.2 });
    K.cyl && K.mesh(K.cyl(.04, .05, .26, 7), K.mat(0x4f7a4a), x + .1, .91, 1.45); K.mesh(K.cyl(.035, .03, .09, 7), K.mat(0xc8d8d8), x - .15, .82, 1.75);
    K.box(x - .14, .77, 2.0, x + .16, .97, 2.18, tume, false); K.box(x - .08, .82, 1.985, x + .1, .93, 2.0, K.mat(0xc8b070), false); // the radio
    K.asi('taburet', x, 2.78, 0);
    K.inimene({ x, z: 2.78, a: PI, pose: 'istub', nimi: kes[0], jutt: kes[1], look: { age: 58 } });
    const vx = x - s * .9;
    K.tegu({ id: 'pits', x: vx, z: 1.5, r: 1.1, label: 'Võta puskarit', fn: () => { const G = K.G; G.take('laua'); G.toast('pudelil on silt: PIIM. ei ole'); } });
    jutud(K, 'raadio', vx, 2.25, 'Keera raadiot', ['raadio: piima hind jälle kukkus', 'raadio: ilm on ilm, homme ka', 'raadio mängib polkat ja köhib', 'raadio: kadunud on üks lehm ja esimees', 'krr... krrr... siin Moskva ei ole'], null, 1);
    return true;
  }
  const VALVUR = ['valvur', ['ma ei maga, ma valvan silmad kinni', 'siit pole keegi midagi viinud. peale minu', 'lehm nr 7 vaatab mind imelikult', 'kolhoos läks laiali, mina jäin', 'kui esimees küsib, sa mind ei näinud', 'öösel loen lehmi üle ja jään magama']];

  // ---------- byre
  const LEHMAD = ['silitasid lehma. ta mäletab seda', 'lehm limpsas su kõrva ära', 'MUUUU', 'lehm vaatas sind ja otsustas vaikida', 'lehm astus sulle varba peale, õrnalt, pool tonni', 'sabaga vastu nägu, see oli armastus'];
  const LYPS = ['lüpsid. ämbris on pool kruusi ja üks kärbes', 'tõmbasid valest kohast. see oli pull', 'lehm ootab paremat lüpsjat', 'piim tuli, otse saapasse', 'lehm ütles MUU ja mõtles EI'];
  const SEAD = ['siga sõi kartulikoored ja su kinda', 'kõik kolm karjusid korraga', 'siga naeratas. ära usalda', 'põrsas vaatab sind nagu sugulast', 'RÖH. see tähendas veel'];
  function laut(K) {
    const L = -K.x0, R = K.x1, D = K.z1, sara = K.mat(0x8a765a), puit = K.mat(0x7a5c3c), toru = K.mat(0x9aa0a4);
    K.valis({ m: K.mat(0xe4e0d4), porand: K.M.betoon, lagi: sara, aken: 'reas', samm: 3.2, aw: 1.7, ay: min(1.9, K.h - .9), ah: .55 });
    talad(K, puit, K.M.valge); valgused(K);
    const ladu = D >= 8.5, zs = D >= 9 ? 3.6 : 2.2, ze = ladu ? D - 3.3 : D - .3, s0 = R >= L ? 1 : -1;
    const must = [], puna = [], kynad = []; let sead = null, esimene = null, teine = null, kokku = 0;
    for (const s of [s0, -s0]) {
      const sw = s > 0 ? R : L; if (sw < 3.1) continue;
      const c0 = min(2.3, sw - 1.55);
      for (let k = 0; k < 2; k++) {
        const c = c0 + k * 4.4; if (c + 1.55 > sw + .01) break;
        let z1 = ze; if (!sead && k == 0 && ze - zs >= 4.5) { z1 = ze - 3; sead = { s, c, sw }; }
        let n = 0; for (let z = zs + .6; z <= z1 - .5 && kokku < 20; z += 1.6, n++, kokku++) {
          (K.rnd() < .65 ? must : puna).push([s * c, z, s * H]); kynad.push([s * (c + 1.32), z, H]);
          if (!esimene) esimene = { s, c, z }; else if (!teine && s == esimene.s && k == 0) teine = { s, c, z };
          if (n % 2 == 1 && z + 1.1 < z1) { K.box(min(s * (c - .5), s * (c + 1.05)), .88, z + .77, max(s * (c - .5), s * (c + 1.05)), .95, z + .83, toru, true); K.box(s * (c - .5) - .03, 0, z + .77, s * (c - .5) + .03, .95, z + .83, toru, false); }
        }
        K.box(s * (c + .95) - .03, 1.55, zs, s * (c + .95) + .03, 1.61, z1, toru, false); // the milk line over their necks
      }
    }
    if (!esimene) { // a narrow one holds one cow and one pig
      const x = R - .65, z = D - 1.35; K.asi('maa_lehm', x, z, PI); esimene = { s: 1, c: x, z, kitsas: 1 }; K.asi('maa_siga', K.x0 + .5, D - .9, PI);
    }
    aared(K, 8.5, zs + 1, ze - 1.5);
    K.kobar('maa_lehm', must); K.kobar('maa_lehm2', puna); K.kobar('maa_kuna', kynad);
    const pai = (p, id, label, l, fx, x, z) => jutud(K, id, x, z, label, l, G => { G.fx(fx); punktid(K, G, 25, label.toLowerCase()); });
    if (esimene.kitsas) { pai(esimene, 'silita', 'Silita lehma', LEHMAD, 'horn', esimene.c - .8, esimene.z); pai(esimene, 'siga', 'Sügad siga', SEAD, 'kroox', K.x0 + .9, D - 1.6); }
    else { pai(esimene, 'silita', 'Silita lehma', LEHMAD, 'horn', esimene.s * max(.3, esimene.c - 1.4), esimene.z); const q = teine || esimene; pai(q, 'lyps', 'Lüpsa lehma', LYPS, 'milk', q.s * max(.3, q.c - 1.4), q.z + (teine ? 0 : 1)); }
    if (sead) { // the pig pen at the end of one row
      const { s, c, sw } = sead, a = max(1.1, c - 1.1), b = min(sw - .08, c + 1.6), z0 = ze - 2.8, z1 = ze - .1, aed = (x0, z0, x1, z1) => { for (const y of [.3, .68]) K.box(x0, y, z0, x1, y + .12, z1, puit, false); K.takista(x0, 0, z0, x1, .9, z1); };
      aed(s * a - .04, z0, s * a + .04, z1); for (const z of [z0, z1]) aed(min(s * a, s * b), z - .04, max(s * a, s * b), z + .04);
      for (const x of [a, b]) for (const z of [z0, (z0 + z1) / 2, z1]) K.box(s * x - .06, 0, z - .06, s * x + .06, .95, z + .06, puit, false);
      K.box(min(s * a, s * b), 0, z0, max(s * a, s * b), .02, z1, K.mat(0x6a5436), false);
      K.kobar('maa_siga', [[s * (a + .55), z0 + .85, -s * H], [s * (b - .6), z0 + 1.3, .4], [s * (a + .9), z1 - .55, s * H * 1.3]]);
      jutud(K, 'siga', s * (a - .5), (z0 + z1) / 2, 'Sööda siga', SEAD, G => { G.fx('kroox'); punktid(K, G, 25, 'söötsid siga'); }, 1.3);
    }
    if (ladu) { // the feed store across the far end
      const pakid = []; for (let x = K.x0 + .7, i = 0; x <= K.x1 - .6 && i < 16; x += 1.06, i++) { pakid.push([x, D - .34, 0]); if (K.rnd() < .65) pakid.push([x, D - .34, 0, .45]); if (K.rnd() < .25) pakid.push([x, D - .34, 0, .9]); }
      K.kobar('maa_pakk', pakid);
      const kx = max(K.x0 + .5, -2.2); K.kobar('maa_kott', [[kx, D - 1.2, .2], [kx + .75, D - 1.15, -.3], [kx + .3, D - 1.75, .1]]);
      const px = min(K.x1 - .4, 1.6); K.kobar('maa_piimanou', [[px, D - 1.1, 0], [px - .5, D - 1.2, 0], [px - .2, D - 1.65, 0]]);
      if (K.x1 - K.x0 > 7) K.kobar('maa_rull', [[K.x1 - .8, D - 1.5, .3], [K.x0 + .8, D - 2.3, -.2]]);
      jutud(K, 'piim', px - .3, D - 2.3, 'Joo sooja piima', ['jõid otse nõust. vunts on valge', 'soe piim. kõht korraldab koosoleku', 'piimas ujus õlg, õlu see polnud', 'väga värske. lehm vaatas pealt'], G => { G.fx('gulp'); punktid(K, G, 25, 'jõid lauda piima'); });
      jutud(K, 'hein', kx + .9, D - 2.3, 'Hüppa heina', ['hein torgib igale poole. IGALE poole', 'leidsid heinast võtme. võti ei sobi kuhugi', 'keegi juba magas siin', 'aevastasid seitse korda, lehmad loendasid'], G => { G.fx('boing'); punktid(K, G, 25, 'hüppasid heina'); });
    } else { K.asi('maa_piimanou', K.x1 - .35, max(2.2, D - .5), 0); }
    valvur(K, -s0, s0 > 0 ? L : R, VALVUR) || valvur(K, s0, min(s0 > 0 ? R : L, 2.2), VALVUR);
  }

  // ---------- machine shed with a tractor
  function masinakuur(K) {
    const L = -K.x0, R = K.x1, D = K.z1, s = R >= L ? 1 : -1, sw = s > 0 ? R : L, muu = s > 0 ? L : R, teras = K.mat(0x55585c), kollane = K.mat(0xd8a820);
    K.valis({ m: K.mat(0xc9c6bc), porand: K.M.betoon, lagi: K.mat(0x77736a), aken: 'reas', samm: 3.4, aw: 2, ay: min(2.2, K.h - 1), ah: .7 });
    talad(K, teras, K.M.valge); valgused(K, 12);
    for (let x = -1.8; x < 1.7; x += .6) K.box(x, 0, D - .06, x + .58, min(2.9, K.h - .2), D - .02, K.mat(x < 0 ? 0x5a4634 : 0x63503c), false);
    K.box(-1.85, 1.3, D - .1, 1.85, 1.42, D - .06, teras, false); K.box(-.04, 0, D - .11, .04, min(2.9, K.h - .2), D - .06, teras, false);
    for (let z = 2; z < D - 1; z += .9) K.box(s * .95 - .06, .001, z, s * .95 + .06, .012, z + .45, kollane, false);
    let tr = null;
    if (sw >= 5.6 && D < 6 && D >= 3.6) { const x = s * min(sw - 2.2, 4); K.asi('maa_traktor', x, D - 1.3, s * H); jutud(K, 'kaivita', x, max(.9, D - 2.9), 'Käivita traktor', ['tõks tõks tõks. PAUK. vaikus', 'must suits, valge mees', 'käivitus! ei, see oli su kõht'], G => G.fx('crank'), 1.2); }
    if (sw >= 2.9 && D >= 6) tr = { x: s * max(2.1, min(sw - 1.3, 2.6)), z: max(3.6, min(D - 2.4, D * .5)) };
    else if (D >= 6.5 && K.x1 - K.x0 >= 2.4) tr = { x: (s > 0 ? K.x1 - 1.1 : K.x0 + 1.1), z: D - 2.6, kitsas: 1 };
    if (tr) {
      const t = K.asi('maa_traktor', tr.x, tr.z, 0); K.lahti(t.g); let mootor = 0;
      K.tick((dt, t2) => { if (mootor > 0) { mootor -= dt; t.g.position.y = mootor > 0 ? Math.sin(t2 * 40) * .012 : 0; } });
      const vx = tr.x - s * 1.55;
      K.tegu({ id: 'roni', x: vx, z: tr.z - .8, r: 1.1, label: 'Roni traktorisse', fn: () => { K.G.istu(K, { x: tr.x, z: tr.z - .82, a: 0, h: 1.42 }); K.G.say(K.G.P, K.pick(['nüüd olen mina brigadir', 'kus siin turbo on', 'põld, ma tulen']), 2.4); punktid(K, K.G, 40, 'istusid traktori rooli'); } });
      jutud(K, 'kaivita', vx, tr.z + .9, 'Käivita traktor', ['tõks tõks tõks. PAUK. vaikus', 'läks käima. naaberkülas läks ka midagi katki', 'must suits, valge mees', 'aku on 1987. aasta oma ja puhkab', 'käivitus! ei, see oli su kõht'], G => { mootor = 2.5; G.fx('crank'); }, 1.1);
      if (!tr.kitsas && muu >= 3.6 && D >= 8) K.asi('maa_traktor', -s * (muu - 1.2), D - 3.2, PI);
    }
    // more machines down a long hall
    if (D >= 22) for (let z = D * .5 + 9, i = 0; z < D - 6 && i < 3; z += 10, i++) { const q = i % 2 ? -s : s, w = q > 0 ? K.x1 : -K.x0; if (w >= 4) K.asi('maa_traktor', q * min(w - 1.3, 3), z, i % 2 ? .15 : PI - .1); }
    if (D >= 14) aared(K, 5.5, 9, D - 4);
    const aar = -s * (muu - .45);
    if (muu >= 2 && D >= 6) { K.asi('tooriistakapp', aar, min(D - 1, 4.6), -s * -H); K.asi('tynnid', -s * (muu - .7), min(D - 1.2, 6.2), 0); }
    if (D >= 7) { K.asi('tookoda_pink', min(K.x1 - 1, 3.3) > 2 ? min(K.x1 - 1, 3.3) : max(K.x0 + 1, -3.3), D - .45, PI); K.asi('rehvid', max(K.x0 + .8, -K.x1) < -2.4 ? max(K.x0 + .8, -3.4) : K.x0 + .8, D - .6, 0); }
    if (K.x1 - K.x0 > 6) K.kobar('maa_rull', [[s * (sw - .7), 1.4, .1], [s * (sw - .7), 2.7, -.15]]);
    else if (sw >= 1.6) K.kobar('maa_kott', [[s * (sw - .45), 1.5, H], [s * (sw - .45), 2.15, H * .8]]);
    jutud(K, 'oli', aar + s * .8, min(D - 1.1, 3.6), 'Otsi mutrivõtit', ['leidsid 13-se võtme. vaja on 14', 'võtme asemel oli vorst. 1994', 'kõik võtmed on laenatud naabrile', 'sahtlis on ainult üks haamer ja lootus', 'sõrmed on nüüd määrdes, kõik kümme'], G => G.fx('clank'));
    const hx = tr && !tr.kitsas ? -s * min(1.6, muu - .5) : s * .6, hz = min(D - 1.6, 7.5);
    if (D >= 5) K.inimene({ x: abs(hx) < .7 ? -s * .9 : hx, z: tr?.kitsas ? 2.6 : hz, a: PI, pose: 'tootab', nimi: 'traktorist', look: { age: 46 }, jutt: ['traktor on terve, sõit on katki', 'ma parandan seda 1991. aastast', 'anna 17-ne võti. või õlu, sama asi', 'üks mutter jäi üle. kolmas kord', 'see ei leki, see märgistab territooriumi', 'põllule v. põld oodaku'] });
    if (muu >= 2.6 || sw >= 4) K.tegu({ id: 'olu', x: -s * min(1.3, muu - .5), z: 1.9, r: 1, label: 'Võta kastist õlu', fn: () => K.G.take(olu(K.G)) });
    if (muu >= 2.6 || sw >= 4) { const x = -s * min(1.3, muu - .5); K.box(x - s * .7 - .22, 0, 1.75, x - s * .7 + .22, .3, 2.1, K.mat(0x3f6a4a), true); for (let i = 0; i < 6; i++) K.mesh(K.cyl(.032, .036, .2, 6), K.mat(0x6a4a20), x - s * .7 - .12 + i % 3 * .12, .38, 1.83 + (i / 3 | 0) * .18); }
  }

  // ---------- grain: the dryer and the inside of a silo or an elevator
  function hunnik(K, x, z, r, h) { const v = K.mat(0xd8b456); K.mesh(K.cyl(.04, r, h, 11), v, x, h / 2, z); K.mesh(K.cyl(.02, r * .55, h * .5, 8), K.mat(0xe6c670), x + r * .3, h * .25, z - r * .35); K.ring(x, z, r * .65, 0, h); }
  function vili(K, silo) {
    const L = -K.x0, R = K.x1, D = K.z1, s = R >= L ? 1 : -1, sw = s > 0 ? R : L, muu = s > 0 ? L : R, teras = K.mat(0x8a9196), tume = K.mat(0x3c4044), puit = K.mat(0x7a5c3c);
    K.valis({ m: K.mat(silo ? 0xb4afa2 : 0xc4c0b4), porand: K.M.betoon, lagi: K.mat(0x6a665e), aken: silo ? 0 : 'reas', ay: min(2, K.h - 1), ah: .6 });
    talad(K, puit, K.M.valge); valgused(K, 10);
    const r = max(.7, min(1.7, (K.x1 - K.x0) * .28)), hz = D - r - .1;
    hunnik(K, max(K.x0 + r + .1, min(K.x1 - r - .1, s * sw * .35)), hz, r, min(1.6, r * .9));
    if (K.x1 - K.x0 > 6) hunnik(K, s > 0 ? K.x0 + 1.2 : K.x1 - 1.2, D - 1.3, 1.1, .9);
    // the elevator leg in a corner: a steel duct with buckets going up
    const ex = s > 0 ? K.x1 - .35 : K.x0 + .35, ez = max(2.6, min(D * .5, D - 2 * r - .8)); K.box(ex - .25, 0, ez - .2, ex + .25, K.h, ez + .2, teras, true);
    const kopad = K.lahti(new K.T.Group()); K.g.add(kopad); for (let y = 0; y < K.h; y += .6) K.box(ex - s * .34, y, ez - .14, ex - s * .26, y + .16, ez + .14, tume, false, kopad);
    let kaib = 0; K.tick(dt => { if (kaib > 0) { kaib -= dt; kopad.position.y = (kopad.position.y + dt * .5) % .6; } });
    jutud(K, 'masin', ex - s * .9, ez, silo ? 'Lülita konveier' : 'Lülita kuivati sisse', ['kõik ragiseb ja siis ragiseb veel', 'tolm käib ringi, sina ka', 'vili läks üles, müts läks kaasa', 'kaitse lendas välja. nagu alati', 'masin töötab. keegi ei tea mida ta teeb'], G => { kaib = 6; G.fx('crank'); punktid(K, G, 30, 'panid masina käima'); });
    jutud(K, 'hype', max(K.x0 + .5, min(K.x1 - .5, s * sw * .35)), max(1.8, hz - r - .2), 'Hüppa vilja sisse', ['vili on saabastes, püksis ja mõtetes', 'vajusid vööni ja mõtlesid elu üle', 'hiir vaatas sind nagu sissemurdjat', 'sügeleb. sügeleb homme ka', 'leidsid viljast 1 krooni. rikas'], G => { G.fx('boing'); punktid(K, G, 30, 'sukeldusid vilja'); }, 1.4);
    if (!silo && D >= 8 && muu >= 3) { // the drying drum
      const x = -s * (muu - 1.2), z = D * .5, len = min(4, D * .4); K.mesh(K.cyl(.85, .85, len, 12), teras, x, 1.35, z).rotation.x = H; for (const d of [-.45, 0, .45]) K.mesh(K.cyl(.9, .9, .1, 12), tume, x, 1.35, z + d * len).rotation.x = H;
      for (const d of [-.35, .35]) K.box(x - .6, 0, z + d * len - .12, x + .6, .6, z + d * len + .12, tume, false); K.takista(x - .9, 0, z - len / 2, x + .9, 2.2, z + len / 2);
    }
    if (D >= 16) { aared(K, 4.5, 8, D - 2 * r - 3, -s); for (let z = 11; z < D - 2 * r - 4; z += 9) hunnik(K, s * max(2.2, min(sw - 1.8, 5)), z, min(1.5, sw * .25 + .3), 1.1); }
    const kx = -s * (muu - .45); if (muu >= 1.4) K.kobar('maa_kott', [[kx, 1.6, s * H], [kx, 2.3, s * H * .8], [kx, 3.0, s * H * 1.2], ...(muu >= 2.2 ? [[kx + s * .65, 1.7, .3]] : [])].filter(q => q[1] < D - 2 * r));
    if (K.nmax) K.trepp(s * min(sw - .75, 1.5), 1.6, 0);
    else { const x = s * (sw - .12); for (const d of [-.25, .25]) K.box(x - .03, 0, 1.6 + d - .03, x + .03, K.h, 1.6 + d + .03, puit, false); for (let y = .35; y < K.h; y += .35) K.box(x - .02, y, 1.35, x + .02, y + .04, 1.85, puit, false);
      jutud(K, 'redel', x - s * .7, 1.6, 'Roni redelile', ['kolmas pulk oli puudu. neljas ka', 'ülal on tuvid. nad ei taha sind', 'ronisid üles, kartsid, ronisid alla', 'ülalt paistab terve vald ja su auto'], null, 1); }
    if (D >= 4.5 && muu >= 1.6) K.inimene({ x: -s * min(1.3, muu - .5), z: min(3.6, D - 2), a: PI - s * .5, pose: 'seisab', nimi: silo ? 'silomees' : 'viljamees', look: { age: 52 }, jutt: ['siin ei tohi suitsetada. ma ei suitseta, ma tossan', 'kuivatan vilja ja ennast', 'niiskus kaheksateist, minul nelikümmend', 'hiired on siin osakonnajuhatajad', 'mina olin agronoom. nüüd olen kuulaja', 'ära köhi, muidu lendab kõik õhku'] });
  }

  // the same choice the facade file makes, from the same first number of the house
  function liik(b) {
    const n = String(b.name || '').toLowerCase(), o = b.obb;
    return /kuivati/.test(n) || b.h > 9.5 && o.w * o.d < 900 ? 'kuivati' : /laut|sigala|farm/.test(n) ? 'laut' : /kuur|hoidla|töökoda|garaa/.test(n) || b.k == 'ladu' || b.k == 'garaaz' || b.rnd() < .3 ? 'masin' : 'laut';
  }
  const KOIK = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
  Sisu({ k: KOIK, s: ['laut', 'silo'], korrus(b, n, K) {
    if (b.s == 'silo') return vili(K, true);
    const l = liik(b); l == 'laut' ? laut(K) : l == 'masin' ? masinakuur(K) : vili(K, false);
    if (K.nmax && !K.trepid.length) K.lift(min(1.3, K.x1 - .85), .12, 0);
  } });

  // ---------- the flats of the small blocks: a stairwell, one open flat with a kitchen on every floor, locked doors
  const UKSED = ['mees maikas: me ei osta midagi', 'keegi vaatab läbi ukseaugu ja hingab', 'hääl: kui sa oled vallast, siis ma suren', 'koer haugub. siis proua haugub', 'keegi: tule teisipäeval, siis on raha', 'hääl: ma praen, mine ära', 'vaikus. siis väga vaikne peeretus'];
  const PLIIT = ['segasid suppi. supp segas vastu', 'kartul on kõrbenud, pott ka', 'maitsesid soljankat, hapu nagu naaber', 'pannil on üks kotlet ja kolm aastat rasva', 'keetsid vett. tubli, esimene roog elus'];
  const TELEKAS = ['telekas: ilusa aia saade, rõdul on kolm kurki', 'telekas: vallavanem lõikab linti, lint võidab', 'telekas: sari, Maria ei mäleta jälle', 'telekas: reklaam, mille sees on reklaam', 'telekas: lumi. mitte ilm, lihtsalt lumi'];
  const POSTKAST = ['elektriarve ja seemnekataloog', 'kiri: "võlgned mulle ühe redeli"', 'postkastis on herilased', 'vallaleht: koer leitud, omanik mitte', 'kellegi pensionileht, panid tagasi'];
  const TEATED = 'ÜHISTU KOOSOLEK\nreedel, too oma tool\nKÜTE: kes avab akna,\nsee maksab\nKELDRI VÕTI KADUS\nka kelder';
  const INIMESED = [
    ['köögimemm', 72, ['söö, sa oled nagu luuavars', 'see supp on esmaspäevast, seega küps', 'ma kasvatasin kurke ja kolme meest', 'kolhoosi ajal oli lift ka. ei olnud', 'ära saabastega, ma just ei pesnud', 'sa oled see poeg v. mul polegi poega']],
    ['onu dressides', 55, ['ma olin mehaanik, nüüd olen diivan', 'naine on linnas, mina olen vaba. kaks tundi', 'sõber, sul on näos kaks õlut', 'telekas on ainus kes minuga räägib', 'homme lähen metsa. eile ka läksin', 'keri istuma, ära seisa mu jalgpalli ees']],
    ['naabrinaine hommikumantlis', 44, ['kes sa oled ja miks sa nii pikk oled', 'trepikojas haiseb, see olid sina', 'ma tulin ainult soola laenama. 2009', 'ära ütle ühistule et mul on kana', 'mees magab, kana mitte']]
  ];
  const VARVID = [0xd9c9a0, 0xc4d2bc, 0xd8bfae, 0xbfcad2, 0xe0d6b8];
  function alevi(b, n, K) {
    const L = -K.x0, R = K.x1, D = min(K.z1, 10.5), h = K.h, sv = 1.3;
    const uksm = K.mat(0x6e4a30), raam = K.mat(0xe8e4d8), sein = K.mat(n % 2 ? 0xa9bfa8 : 0xb9b49c), tumer = K.mat(0x5a7a68), klaas = K.mat(0xbfd8e8), tuba = K.mat(VARVID[(b.id + n) % VARVID.length]);
    K.valis({ m: K.mat(0xe2dccd), porand: K.M.parkett, lagi: K.M.lagi, aken: 'reas', samm: 2.8 });
    const korterid = [-1, 1].filter(s => (s > 0 ? R : L) >= sv + 2.4), kitsas = !korterid.length;
    const avatud = kitsas ? 0 : korterid[(b.id + n) % korterid.length];
    if (D < K.z1 - .05) K.sein(K.x0, D + .06, K.x1, D + .06, { m: sein });
    const aken = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), k = (u, w, hh, y, m, t) => K.kastR(x + u * c + t * s, z - u * s + t * c, a, w / 2, .02, y, y + hh, m, false); k(0, 1.3, 1.25, .95, raam, 0); k(-.3, .52, 1.09, 1.03, klaas, .025); k(.3, .52, 1.09, 1.03, klaas, .025); k(0, 1.4, .06, .9, raam, .06); };
    const lukus = (x, z, s, nr) => { // a shut door on the wall at x, seen from side -s
      K.box(x - s * .1, 0, z - .46, x - s * .06, 2.06, z + .46, uksm, false); K.box(x - s * .14, 1, z + .28, x - s * .1, 1.06, z + .36, K.M.grey, false); K.box(x - s * .12, 1.62, z - .1, x - s * .1, 1.74, z + .1, K.M.yellow, false);
      jutud(K, 'uks' + nr, x - s * .65, z, 'Koputa', UKSED, G => G.fx('hit'), .9); };
    // the stairs stand at the far end of the well
    const tx = kitsas ? (R >= L ? max(.65, R - .75) : min(-.65, -L + .75)) : .65, tz = max(2.2, D - 2.55);
    if (K.nmax) K.trepp(tx, tz, 0);
    if (!kitsas) {
      for (const s of [-1, 1]) {
        if (!korterid.includes(s)) continue; // no room for a flat: the outer wall is the wall of the well
        const x = s * sv, sw = s > 0 ? R : L, xv = s * min(sw, sv + 6), ava = s == avatud;
        K.sein(x, 0, x, D, { m: sein, uks: ava ? [[2.3, 1.05]] : [] });
        K.box(x - s * .09, 0, 0, x - s * .06, 1.3, ava ? 1.75 : D, tumer, false); if (ava) K.box(x - s * .09, 0, 2.85, x - s * .06, 1.3, D, tumer, false);
        if (!ava) { lukus(x, 2.3, s, 1); if (D > 7.5) lukus(x, 6, s, 2); continue; }
        K.box(x - s * .1, 0, 1.73, x - s * .06, 2.12, 1.78, raam, false); K.box(x - s * .1, 0, 2.82, x - s * .06, 2.12, 2.87, raam, false);
        korter(K, b, n, s, x + s * .07, xv, D, { tuba, raam, uksm, aken });
      }
      // what stands in the well
      const vaba = [-1, 1].find(s => !korterid.includes(s));
      if (vaba && (vaba > 0 ? R : L) > 1.5) K.asi('radiaator', vaba * ((vaba > 0 ? R : L) - .1), 3.2, -vaba * H);
    } else {
      // a slim house: the well and the kitchen are one room
      const s = tx > 0 ? -1 : 1, x = s > 0 ? R : -L;
      if (D >= 4.2 && abs(x) >= 1.3) { K.asi('pliit', x - s * .32, 2.2, -s * H); K.asi('kylmik', x - s * .35, 3, -s * H); kylm(K, x - s * 1, 3); jutud(K, 'pliit', x - s * .95, 2.2, 'Sega potti', PLIIT, G => G.fx('gulp'), .9); }
      else lukus(x, min(2.3, D - .8), s, 1);
      if (D >= 5 && abs(x) >= 1.3) { K.asi('laud', x - s * .5, 4.4, H, { w: 1.1 }); inimene(K, b, n, x - s * .45, min(D - .6, 5.6), PI); }
    }
    // the ground floor has the post boxes and the notice board
    if (!n) {
      const s = avatud > 0 ? -1 : 1, x = kitsas ? (tx > 0 ? -L : R) : (korterid.includes(s) ? s * (sv - .07) : s * (s > 0 ? R : L)), ss = x > 0 ? 1 : -1, z = min(D - 3.2, 3.7);
      if (!kitsas && D >= 6) {
        for (let i = 0; i < 6; i++) K.box(x - ss * .14, 1.05 + (i / 3 | 0) * .2, z - .42 + i % 3 * .29, x - ss * .02, 1.22 + (i / 3 | 0) * .2, z - .16 + i % 3 * .29, K.mat(0x4a6a8a), false);
        jutud(K, 'post', x - ss * .7, z, 'Vaata postkasti', POSTKAST, G => G.fx('pick'), 1);
        const t = K.silt(TEATED, 1, .8, { bg: '#f4efdc', fg: '#2a2a2a' }); t.position.set(x - ss * .1, 1.6, z + .95); t.rotation.y = -ss * H;
      }
    }
    const nr = K.silt(`${n + 1}. KORRUS`, .8, .2, { bg: '#2a4a6a' }); nr.position.set(tx, min(h - .25, 2.45), D - .02); nr.rotation.y = PI;
    if (tx) aken(kitsas ? -tx : -.55, D - .03, PI);
    K.valgus(0, h - .3, 2, 0xffe6b8, 6, 8); K.box(-.14, h - .08, 2.2, .14, h, 2.48, K.M.valge, false);
  }
  const kylm = (K, x, z) => { K.tegu({ id: 'kylmik', x, z, r: .85, label: 'Võta külmikust õlu', fn: () => { const G = K.G; if (K.o.olu >= 3) return G.toast('külmik on tühi, ainult sinep vaatab', 'bad'); K.o.olu = (K.o.olu || 0) + 1; G.take(olu(G)); } }); };
  function inimene(K, b, n, x, z, a, pose = 'seisab') { const [nimi, age, jutt] = INIMESED[(b.id + n) % INIMESED.length]; K.inimene({ x, z, a, pose, nimi, jutt, look: { age } }); }
  // one flat between the wall of the well (x0) and the outer wall (x1), on side s: kitchen in front, living room behind
  function korter(K, b, n, s, x0, x1, D, m) {
    const w = abs(x1 - x0), a = min(x0, x1), c = max(x0, x1), sein = x => x - s * .34, vz = D >= 7 ? 4.4 : D, outer = abs(x1) >= (s > 0 ? K.x1 : -K.x0) - .01;
    if (!outer) { K.sein(x1 + s * .06, 0, x1 + s * .06, D, { m: m.tuba }); m.aken(x1 - s * .02, 2.2, -s * H); if (vz < D) m.aken(x1 - s * .02, (vz + D) / 2, -s * H); }
    K.box(a, .001, .05, c, .012, vz - .06, K.M.linoleum, false);
    // kitchen: stove, sink, fridge along the far wall
    const X = u => x1 - s * u;
    K.asi('pliit', X(.33), .75, -s * H); K.asi('kraanikauss', X(.3), 1.45, -s * H); K.asi('kylmik', X(.36), 2.15, -s * H);
    jutud(K, 'pliit', X(1.05), .75, 'Sega potti', PLIIT, G => G.fx('gulp'), .85);
    kylm(K, X(1.05), 2.15);
    K.box(min(x1, X(.02)), .9, .35, max(x1, X(.02)), 1.6, 1.8, m.tuba, false);
    if (w >= 2.9) { const tx = X(.75), tz = vz - .75; K.asi('laud', tx, tz, 0, { w: 1.1 }); K.asi('taburet', tx - s * .8, tz, 0); K.iste(tx - s * .8, tz, s * H, { h: .46 });
      jutud(K, 'kotlet', tx, tz - .75, 'Näppa kotlet', ['sõid kotleti. see oli memme oma', 'kotlet oli külm ja hea', 'see polnud kotlet, see oli käsn', 'leib, sool ja kilu. pidu'], G => { G.fx('gulp'); punktid(K, G, 20, 'näppasid kotleti'); }, .9);
      K.mesh(K.cyl(.15, .12, .04, 10), m.raam, tx + .2, .79, tz); K.mesh(K.cyl(.07, .08, .05, 8), K.mat(0x7a4424), tx + .2, .82, tz); K.mesh(K.cyl(.09, .09, .14, 9), K.mat(0xc4352b), tx - .25, .84, tz + .1); }
    if (w >= 2.4) inimene(K, b, n, a + w * .5, 1.3, -s * H, 'seisab');
    if (w >= 4) { K.asi('kummut', x0 + s * (w * .5 + .3), .32, 0); K.asi('lill', x1 - s * .35, 3.1, 0); }
    if (vz >= D) { if (D >= 4.5 && w >= 3) { K.asi('telekas', (x0 + x1) / 2, D - .25, PI, { w: 1.1 }); jutud(K, 'telekas', (x0 + x1) / 2, D - 1, 'Vaata telekat', TELEKAS, null, .9); } return; }
    // living room
    K.sein(a, vz, c, vz, { m: m.tuba, uks: [[x0 < x1 ? .7 : w - .7, 1.05]] });
    K.box(min(x1, X(.02)), 0, vz + .1, max(x1, X(.02)), 2.2, D - .1, null, false);
    if (w >= 3) {
      const dx = X(.48), mz = (vz + D) / 2;
      K.asi('diivan', dx, mz, -s * H, { w: min(2, D - vz - .6), vana: true }); K.iste(dx - s * .1, mz, -s * H, { h: .45 });
      K.box(min(x1, X(.05)), .9, mz - .9, max(x1, X(.05)), 2, mz + .9, K.mat(0x8c2f35), false); K.box(x1 - s * .07, 1.02, mz - .76, x1 - s * .05, 1.88, mz + .76, K.mat(0xd9b070), false); // the carpet on the wall
      const tx = x0 + s * .3; K.asi('telekas', tx, mz + .2, s * H, { w: 1.1 }); jutud(K, 'telekas', tx + s * .75, mz + .2, 'Vaata telekat', TELEKAS, null, .9);
      K.asi('vaip', (x0 + x1) / 2, mz, 0, { w: min(2, w - 1.2) });
      if (w >= 4.4 && D - vz > 2.8) { const x = x0 + s * 2.3; K.asi('tugitool', x, D - .6, PI); K.iste(x, D - .7, PI, { h: .45 }); K.asi('lamp', x + s * 1, D - .35, 0); }
      if (D - vz > 3.6) K.asi('kapp', X(.6), D - .35, PI);
    } else K.asi('voodi', (x0 + x1) / 2, D - .7, H, { w: 1.1 });
    K.valgus((x0 + x1) / 2, K.h - .4, (vz + D) / 2, 0xffd9a0, 7, 8); K.valgus((x0 + x1) / 2, K.h - .4, 2.2, 0xfff0d0, 6, 7);
  }
  Sisu({ k: ['korter'], s: ['alevi'], korrus: alevi });
}
