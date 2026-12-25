// "Kas sa Saimet tead", the owner's own inside joke and his own lines, word for word. A friend asks the player now and then, the player tries it on friends and grown-ups, and who fell for it tries it on the next one at the worst moment. Words only.
{
  const R = s => s.trim().split(/\s*\|\s*/);
  const KYSI = 'kas sa Saimet tead', KES = ['Saimet?', 'kes on Saimet'], VASTUS = 'SA IMED MU MUNNI';
  const TEAN = [ // the player's comebacks: button, what he says, what the asker says then
    ['Tean, su ema õpetas', 'tean. su ema õpetas', R('ema õpetab ainult häid asju. ära puutu | krt. ta lubas mitte rääkida | see oli eratund, maksis viiskend')],
    ['Tean, ta on su isa', 'tean küll, ta on su isa', R('mu isa nimi on Saimet ainult reedeti | ei ole. vist ei ole. ma helistan | see selgitaks jõulud')],
    ['Küsi Gregilt, tema imeb', 'küsi Gregilt, tema on praktik', R('Greg on juba kolm korda langenud | Greg küsis ise järjekorranumbrit | Greg, sa oled edutatud')],
    ['Saimet suri, sinu süül', 'Saimet suri eile. sa ei tulnud matusele', R('mis. ma ei teadnud. millal peied on | ta võlgnes mulle kakskend | nüüd on mul kurb ja sina võitsid')]];
  const NAER = R('AHAHAHA | SAIMETATUD | klassika, iga kord | ma ei saa hingata | ta küsis KES | pane kalendrisse | ema uhke | see oli ilus, puhas töö');
  const KAOTUS = R('ma ei kuulnud midagi, see ei loe | ma teadsin küll, ma tegin sulle kingituse | naerge naerge, homme küsin uuesti');
  const INIM = { // grown-ups of the city: what comes back after the punchline
    lange: R('mida. MIDA. mul on lapsed | ma kutsun politsei. peale lõunat | no ilus. täiskasvanud mees | ma ütlen su emale, ma ei tunne teda aga ütlen | ...see oli hea, ma kasutan koosolekul | häbi. naeran hiljem kodus | selle peale ma ei õppinud kõrgkoolis | küsi minu ülemuse käest ka, palun'),
    tean: R('tean. SA IMED ise | tean, ta elab mu naabris ja imeb sinu oma | see nali on vanem kui minu auto | mind saimetati aastal 14, enam mitte | tean küll. mine joo vett')
  };
  const PROF = R('Saimet oli Liivimaa kaupmees aastal 1343, kes ei müünud midagi | õigemini on see suuline pärimus, kirjalikult ei julgenud keegi | küsimuse esitaja ootab vastulauset, seda nimetatakse lõksuks | minu väitekiri oli sellest. kaitsmisel küsis komisjon KES | seega ei. mina ei ime, mina viitan');
  const MEMM = [['tean. kas SINA Saimeti õde tead', 'keda?', 'KES SU MUNNI IME ÕPETAS. mina'], ['tean, poisu. ma olin tema esimene naine. kas Saimeti koera tead', 'mis koera?', 'see imeb su oma ka, küsi järjekorda']];
  const VERST = [[1, 50, 'esimene saimetatud, sertifikaat tuleb postiga'], [5, 100, 'viis saimetatut, sõbrad hakkavad vältima'], [10, 200, 'kümme saimetatut, linn hoiatab linna'], [25, 400, 'kakskend viis, Saimet ise küsib autogrammi'], [50, 800, 'viiskend. sinust saab Saimet']];
  const AHEL = 3;

  Osa(G => {
    const { P, W, op, say, toast, add, pick, rnd } = G, J = () => { const s = G.S.saimet; if (!s || !s.oskab) G.S.saimet = { n: 0, sain: 0, ahel: 0, rekord: 0, oskab: {}, ...s }; return G.S.saimet; };
    let V = null, aeg = 0, jargmine = 110, viim = -99, oma = 40, oF = null, oN = null, oI = null, oX = 0, oZ = 0, mujal = null;
    const vaikne = () => !!(G.varu.seltskond?.vaikne || G.varu.vaikus || G.varu.pidu?.raagib || G.cine || G.siire), vaba = () => G.S.mode == 'play' && !vaikne() && !P.drink && !(P.sc && !P.sc.iste);
    const ligi = (r = 9) => G.crew.filter(g => !g.own && !g.peidus && g.f === P.f && (g.st == 'sees' || g.m.g.visible && g.p.distanceTo(P.p) < r));
    const tants = (m, t) => { m.armL.rotation.set(-2.6 + Math.sin(t * 9) * .5, 0, .4); m.armR.rotation.set(-2.6 - Math.sin(t * 9) * .5, 0, -.4); m.torso.rotation.z = Math.sin(t * 4.5) * .25; m.head.rotation.z = -Math.sin(t * 4.5) * .2; m.body.position.y = Math.abs(Math.sin(t * 9)) * .1; m.body.rotation.y = Math.sin(t * 3) * 1.2; };
    const voidutants = g => { if (g === P) return void G.cheer(); if (g.own || g.job || g.st == 'sees') return; G.go(g, g.p.x, g.p.z, { by: 'saimet', face: g.face, pose: tants }); G.hiljem(3.6, () => { G.vaba(g, 'saimet'); g.m.body.rotation.y = 0; }); };
    const naer = (kes, mitte) => ligi(12).filter(g => g !== kes && g !== mitte).slice(0, 2).forEach((g, i) => G.hiljem(.9 + i * .7, () => say(g, pick(NAER), 2.2)));
    function loenda() { const s = J(); s.n++; s.ahel++; toast(`saimetatud: ${s.n}`, ''); for (const [n, p, t] of VERST) if (s.n == n) G.hiljem(1.6, () => { add(p, t); G.fx('big'); }); if (s.ahel >= AHEL && s.ahel > s.rekord) G.hiljem(.8, () => { toast(`rekordahel ${s.ahel}, keegi pole läbi näinud`, 'huge'); add(20 * s.ahel); }); s.rekord = Math.max(s.rekord, s.ahel); }
    const murdus = () => { const s = J(); if (s.ahel >= AHEL) toast(`ahel katkes, oli ${s.ahel}`, 'bad'); s.ahel = 0; };

    // a friend asks the player
    function kysib(g) { V = { g, t: 10 }; jargmine = aeg + rnd(300, 480); viim = aeg; say(g, KYSI, 4.5); G.fx('clank'); }
    function lange(utles) { const g = V.g, s = J(); V = null; say(P, utles, 1.8); s.sain++; G.hiljem(1.5, () => { say(g, VASTUS, 3); G.fx('big'); voidutants(g); naer(g); add(-10, 'said saimetatud'); }); }
    function tead([, utles, tagasi]) { const g = V.g; V = null; say(P, utles, 2.4); G.hiljem(2, () => { say(g, pick(tagasi), 3); naer(null, g); voidutants(P); add(40, 'pöörasid Saimeti ümber'); delete J().oskab[g.id]; }); }
    // a friend who has learned it tries it on another friend
    function omavahel(a, b) { viim = aeg; say(a, KYSI, 2.6); G.hiljem(2.4, () => say(b, pick(KES), 2.2)); G.hiljem(4.4, () => { say(a, VASTUS, 3); voidutants(a); naer(a, b); J().oskab[b.id] = 1; }); }
    function halb(miks) { // the worst moment there is
      if (V || !vaba() || aeg - viim < 300 || miks == 'ylesanne' || G.S.lugu) return; const s = J(), l = ligi(), opp = l.filter(g => s.oskab[g.id]); if (!opp.length || Math.random() > ({ takso: .7, lift: .45, ylesanne: .35 }[miks])) return; const a = pick(opp), muu = l.filter(g => g !== a); if (muu.length && Math.random() < .5) omavahel(a, pick(muu)); else kysib(a);
    }

    // the player asks
    function sihtmark() {
      const g = ligi(2.3).find(g => g.st != 'sees' && g.p.distanceTo(P.p) < 2.3); if (g) return { sober: g };
      if (P.car) return null; if (P.f) { const i = P.f.inimesed.find(i => { const L = i.look || {}, v = { laps: 9, noor: 20, tais: 36, vana: 70 }[L.age] ?? L.age ?? L.vanus ?? 35; return v >= 18 && i.pose != 'magab' && i.p.distanceTo(P.p) < 2; }); return i ? { toas: i } : null; }
      const q = G.varu.rahvas?.lahedal?.(P.p.x, P.p.z, 2.2).find(q => q.liik != 'laps' && (q.L?.v ?? 0) >= 18 && q.st != 'maas' && q.st != 'lend' && Math.abs(q.p.y - P.p.y) < 1.5); return q ? { inim: q } : null;
    }
    function kysin(s) {
      const x = s.sober || s.inim || s.toas, ut = (l, t = 2.8) => s.inim ? G.varu.rahvas.ytle(x, l, t) : say(x, l, t); oma = aeg + 70; viim = aeg; say(P, KYSI, 2.4); if (s.inim) x.juttT = 8;
      if (s.sober) { const teab = J().oskab[x.id] && Math.random() < .6; if (teab) { G.hiljem(2.2, () => { ut(pick(['tean. SA IMED. mina õpetasin sulle', 'ei lange. ma olen juba üks kord surnud', 'Saimet on minu sõber, sina oled tema söök'])); murdus(); }); return; } G.hiljem(2.2, () => ut(pick(KES), 2)); G.hiljem(4.2, () => { say(P, VASTUS, 3); voidutants(P); naer(x); J().oskab[x.id] = 1; loenda(); G.hiljem(2.6, () => say(x, pick(KAOTUS), 2.8)); }); return; }
      if (s.inim && x.liik == 'professor') { PROF.forEach((t, i) => G.hiljem(2.4 + i * 3.4, () => ut(t, 3.4))); G.hiljem(2.4 + PROF.length * 3.4, () => { say(P, 'ma küsisin ainult', 2.4); add(30, 'said loengu Saimetist'); }); x.juttT = 22; murdus(); return; }
      const vana = x.liik == 'memm' || (x.L?.v ?? x.look?.vanus ?? 0) >= 66, r = Math.random();
      if (vana && r < .7) { const [a, b, c] = pick(MEMM); G.hiljem(2.2, () => ut(a, 3.2)); G.hiljem(5.6, () => say(P, b, 2)); G.hiljem(7.8, () => { ut(c, 3.4); add(-10, 'pensionär keeras ringi'); murdus(); naer(); }); if (s.inim) x.juttT = 12; return; }
      if (r < .2) { G.hiljem(2.2, () => { ut(pick(INIM.tean)); murdus(); naer(); }); return; }
      G.hiljem(2.2, () => ut(pick(KES), 2)); G.hiljem(4.2, () => { say(P, VASTUS, 3); voidutants(P); loenda(); G.hiljem(2.4, () => ut(pick(INIM.lange), 3.2)); naer(); });
    }

    return {
      id: 'saimet', seesKa: 1, fresh: () => ({ n: 0, sain: 0, ahel: 0, rekord: 0, oskab: {} }), start() { V = null; jargmine = aeg + 110; oma = aeg + 20; oF = null; }, cont() { J(); this.start(); },
      kysi: id => { const g = ligi(20).find(g => g.id == id) || ligi(20)[0]; if (g) kysib(g); return !!g; }, // for tests
      tick(dt) {
        aeg += dt; J(); const S = G.S;
        if (V) { V.t -= dt; if (V.t <= 0 || vaikne()) { const g = V.g; V = null; say(g, pick(['vait olemine ei aita, ma küsin veel', 'kardad v', 'no küll ma su kätte saan']), 2.6); } return; }
        const taksoga = Math.hypot(P.p.x - oX, P.p.z - oZ) > 150 && oF !== null; oX = P.p.x; oZ = P.p.z; if (taksoga) mujal = 'takso';
        const f = P.f?.r?.b ? P.f.r : null; if (f && oN !== null && f.b === oI && f.n !== oN) mujal = 'lift'; oN = f ? f.n : null; oI = f ? f.b : null; oF = 1;
        if (S.lugu) { const k = S.lugu.id + S.lugu.i; if (this.samm && this.samm !== k) mujal = 'ylesanne'; this.samm = k; } else this.samm = null;
        if (mujal) { const m = mujal; mujal = null; G.hiljem(2.5, () => halb(m)); return; }
        if (aeg > jargmine) { jargmine = aeg + 8; if (vaba() && !S.lugu && (G.varu.jutupaus?.vaba() ?? !G.says.length) && !G.varu.rahu && (!G.varu.vait || G.varu.vait === 'sk')) { const l = ligi(); if (l.length) kysib(pick(l)); } }
      },
      opts(o) {
        if (G.S.mode != 'play' || vaikne() || W.ilm) return; const sc = P.sc?.iste ? { sc: 1 } : {};
        if (V) { const l = [op('saimet_kes', 'Kes on Saimet', () => lange('kes on Saimet'))], i = (J().sain + J().n) % TEAN.length; for (let k = 0; k < 1; k++) { const t = TEAN[(i + k) % TEAN.length]; l.push(op('saimet_tean' + k, t[0], () => tead(t))); } o.push(...l.map(q => ({ ...q, ...sc, taga: 1 }))); return; }
        if (P.sc || P.car || P.drink || aeg < oma || o.length > 3 || G.varu.rahu) return; const s = sihtmark(); if (s) o.push({ ...op('saimet', 'Küsi Saimetit', () => kysin(s)), taga: 2 });
      }
    };
  });
}
