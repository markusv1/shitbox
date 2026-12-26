// "Möku öö": a sleeper is carried off the only free sofa, one clean glass goes round, two against two on the table football (lood/tartu_mokuoo_jalka.js), the winner reads a poem, the barman turns the light on.
// State: S.lugu.o (all JSON). The room and its people are lent by kohad/tartu_moku.js as G.varu.tartu_moku; a game that was on when the page closed is begun again by its button.
Lugu(G => {
  const M = Samm.lovi_mang(G), J = Samm.tartu_mokuoo_jalka(G), { W, P, V, pick, clamp } = G, PI = Math.PI, H2 = PI / 2, o = () => (G.S.lugu.o ||= {}), say = M.say, habe = () => G.who == 'habe';
  const op = (id, l, fn) => G.op('tartu_mokuoo:' + id, l, fn), VIIS = ['habe', 'kerb', 'euro', 'vargas', 'boge'], muud = () => VIIS.filter(q => q != G.who);
  const UKS = [117137.3, 113481.4], A = () => P.f?.koht == 'tartu_moku' ? G.varu.tartu_moku : null;
  const R = (x, z, y = 0, a = 0) => G.koht(A().K, x, z, a, y), koh = () => G.W.kohalik(G.W.tuba, P.p.x, P.p.z), ligi = (x, z, r) => { if (!A()) return false; const [a, b] = koh(); return Math.hypot(a - x, b - z) < r; };
  const uksMark = () => [UKS[0], W.ground(...UKS) + 2.6, UKS[1], 'MÖKU'], mark = (x, z, y, nimi) => { const c = R(x, z, y); return [c.x, c.y, c.z, nimi]; };
  // lines that go round, none twice in a row
  const oeldud = {}, uus = (k, l) => l[(oeldud[k] = (oeldud[k] ?? -1) + 1) % l.length];

  // ---------- what the story puts into the room, made again when the room is new
  let toa = null, hele = 0, vanaValgus = null, mang = null, tahvel = null, stiil = null;
  const seisa = (a, i, x, z, face) => { i.g.position.x = x; i.g.position.z = z; i.g.rotation.y = face; const c = G.koht(a.K, x, z, 0); i.p.set(c.x, i.p.y, c.z); };
  const KOHT = [[-1.3, -6.9, 2.5], [-.4, -7.3, 2.9], [-2.2, -6.1, 2], [.2, -6.5, -2.9]], DIIVAN = [[4.75, -7.45], [4.75, -6.9], [4.75, -6.35]];
  function sobrad() {
    const a = A(), i = G.S.lugu.i, l = muud();
    l.forEach((id, n) => { const g = G.ALL[id]; if (!a) return M.vabaks(g); if (mang && n == 0) return M.peida(g); const istu = o().magaja && !o().kannab && i >= 1 && i < 4 && n < 3;
      const k = istu ? DIIVAN[n] : KOHT[n], c = R(k[0], k[1], istu ? .5 : 0, istu ? -H2 : k[2]); if (g.moku !== a || g.mokuI !== istu || !g.own?.lm) { g.moku = a; g.mokuI = istu; M.laval(g, { x: c.x, y: c.y, z: c.z, face: c.face, pose: istu ? m => G.sit(m, 0) : null }); } });
    if (a) M.peida(G.ALL.geg);
  }
  function tuba(dt) {
    const a = A(); if (!a) { toa = null; vanaValgus = null; P.kiirus = 1; if (mang) lopetaMang(); return; }
    if (toa !== a) { toa = a; vanaValgus = G.W.tuba.valgus; hele = 0; for (const s of G.W.tuba.istmed) { const k = s.kinni; s.kinni = () => a.kus == 'kaelas' || k?.(); } /* no sitting with a man on the shoulder: the camera ends up inside him */ }
    a.lugu = true; a.jalkas = !!mang; const x = o(); P.kiirus = x.kannab ? .62 : 1;
    const kus = x.kannab ? 'kaelas' : x.magaja || 'diivan'; if (a.kus != kus || kus == 'kaelas') a.magab(kus);
    if (x.kannab && a.kus != 'kaelas') a.magab('kaelas');
    a.vota(x.lusikas == 1); const L = G.S.lugu.i == 4 && x.magaja && !x.lusikas ? a.KOHT[x.magaja] : null; a.lusikas = L ? [L[0] - .35, Math.max(.12, L[2] + .08), L[1] + .2] : null;
    hele = clamp(hele + (x.valge ? dt * .8 : -dt), 0, 1); if (hele) { const e = hele; G.W.tuba.valgus = { taevas: 0xfff8f0, maa: 0xa89c90, jou: 1.15 + e * 1.5 }; } else G.W.tuba.valgus = vanaValgus;
    a.K.kitsas = P.sc?.vaade ? null : [[-5.4, -9.6, 5.4, 0]];
    // the other team stands at the far end of the table while the game is on
    if (mang) { seisa(a, a.baar, 1.15, -5.9, 0); seisa(a, a.lahkuja, 2.1, -5.9, 0); } else { seisa(a, a.baar, -3.5, -8.85, 0); seisa(a, a.lahkuja, x.valge ? -.9 : -1.5, -1.25, x.valge ? .3 : .9); }
    sobrad();
  }
  // the open task card hides the arrow: three seconds to read a new step, then it is shut (the arrow says the rest)
  let kaartT = '', kaartA = 0; const kaartKinni = (q, dt) => { const t = document.getElementById('todoMain')?.textContent.replace(/\d+([:.,]\d+)*/g, '') /* what opens the card (osad/telefon) is watched here too */; if (t != kaartT) { kaartT = t; kaartA = 3; } if (kaartA > 0 && (kaartA -= dt) <= 0) document.getElementById('todo')?.classList.remove('open'); };
  const M2 = {
    tick(dt, t) { M.tick(dt, t); tuba(dt); },
    kinni() { if (mang) lopetaMang(); M.kinni(); P.kiirus = 1; const a = G.varu.tartu_moku; if (a) { a.kus0(); seisa(a, a.baar, -3.5, -8.85, 0); seisa(a, a.lahkuja, -1.5, -1.25, .9); a.K.kitsas = [[-5.4, -9.6, 5.4, 0]]; } if (A() && vanaValgus) G.W.tuba.valgus = vanaValgus; toa = null; vanaValgus = null; for (const g of Object.values(G.ALL)) g.moku = null; tahvel?.remove(); tahvel = null; stiil?.remove(); stiil = null; document.body.classList.remove('mokuM', 'mokuJ'); kaartT = ''; kaartA = 0; }
  };
  const samm = q => ({ ...q, tick(dt, t) { M2.tick(dt, t); kaartKinni(q, dt); q.tick?.(dt, t); }, mark() { if (mang || M.nyyd || P.sc) return null; if (!A()) return q.valjas && !P.f ? null : uksMark(); return q.siht?.() || null; }, todo: () => !A() && !q.valjas ? 'mine Möku keldrisse' : q.tekst(), opts(l) { if (M.opts(l)) { for (const q of l) if (q.label == 'Kriipsuta läbi') { q.lopp = 1; q.jrk = 1.5; } /* what deletes is never the white button nor F */ return; } if (A() && !M.raagib && !P.sc) q.nupud?.(l); } });

  // ---------- 1: there is nowhere to sit until Tanel is carried somewhere
  const KOHTADE = { peldik: [4.2, -1.8, 'Toeta magaja peldiku ukse vastu', 'PELDIK', [['lahkuja', 'nüüd ei saa keegi sisse. mina ei saa ka välja'], ['P', 'ta on uksehoidja. amet on käes']]], nagi: [-4.4, -1.6, 'Pane magaja riidenagi alla', 'NAGI', [['filo', 'nüüd on ta mantel. filosoofiliselt'], ['P', 'soe koht, taskud täis']]], jalka: [1.6, -3.25, 'Lükka magaja lauajalka alla', 'JALKA ALLA', [['baar', 'seal ta juba magas, aastal 2019'], ['P', 'kui ta norskab, on see kodupubliku toetus']]] };
  const kelleRida = (a, k) => k == 'P' ? 'P' : k == 'baar' ? a.baar : k == 'filo' ? a.filo : k == 'lahkuja' ? a.lahkuja : k == 'luul' ? a.luuletaja : k == 'magaja' ? a.magaja : k;
  const jutt = (l, fn) => { const a = A(); if (!a) return fn?.(); M.jutt(l.map(q => Array.isArray(q) ? [kelleRida(a, q[0]), q[1], q[2]] : q), fn); };
  const tosta = () => {
    const j = G.jaks(), kergem = Math.min(2, o().tosted || 0); let n = 0;
    M.noel({ nimi: 'TÕSTA KUI TA VÄLJA HINGAB', nupp: 'TÕSTA', mitu: 4, vaja: 2, laius: .17 + j.raud * .1 + kergem * .1, kiirus: .9 - kergem * .2, valja: 'Lase lahti',
      teeb(ok) { const a = A(); if (!a) return; G.fx(ok ? 'swing' : 'hit'); G.say(ok ? P : a.magaja, ok ? uus('tos', ['tuleb küll', 'ta on raskem kui mu võlg', 'hoia pead']) : uus('ei', ['EI, veel viis minutit', 'ma olen diivaniga abielus', 'nrrrr... maksud ka']), 2); },
      lopp(h, i, ara) { if (ara) return; if (h >= 2 || kergem >= 2) { o().kannab = 1; G.add(80, h >= 2 ? 'tõstsid Taneli õlale' : 'Tanel ronis ise õlale, tal hakkas sinust kahju'); G.save(); } else { o().tosted = (o().tosted || 0) + 1; say('P', 'ta haaras padjast kinni. uuesti', 2.2); G.toast('diivan ei anna teda ära', 'bad'); } } });
  };
  const diivan = samm({
    id: 'diivan', tekst: () => o().kannab ? 'vii Tanel kuhugi ära. peldiku juurde, nagi alla või jalka alla' : o().magaja ? 'lase poistel istuda' : 'ainus diivan on kinni, tõsta magaja püsti',
    siht() { if (!o().tere) return null; if (o().kannab) { const [x, z] = koh(), k = Object.values(KOHTADE).sort((p, q) => Math.hypot(p[0] - x, p[1] - z) - Math.hypot(q[0] - x, q[1] - z))[0]; return mark(k[0], k[1], 1.7, k[3]); } return o().magaja ? null : mark(4.6, -6.9, 1.7, 'MAGAJA'); },
    start() { G.S.kell = 20; }, cont() { },
    tick() { const a = A(); if (a && !o().tere && !M.raagib) { o().tere = 1; jutt([[muud()[0], 'istuks maha. kuhu'], ['baar', 'toole ei ole. diivanil on Tanel'], [muud()[1], 'kui kaua ta seal on'], ['baar', 'neljapäevast. või aastast'], ['P', 'ta läheb ümberpaigutamisele']]); }
      if (a && o().kannab && !M.raagib && Math.random() < .004) G.say(a.magaja, uus('uni', ['ema, pane tuli kinni', 'ma eksmatrikuleerin teid kõiki', 'kas me oleme juba Valgas', 'üks veel. üks. v kaks']), 2.4); },
    nupud(l) { const x = o(); if (!x.tere) return; if (!x.kannab && !x.magaja) { if (ligi(4.2, -6.9, 1.8)) l.push(op('tosta', 'Tõsta magaja õlale', tosta)); return; } if (x.kannab) for (const [k, q] of Object.entries(KOHTADE)) if (ligi(q[0], q[1], 1.2)) l.push(op('pane_' + k, q[2], () => { x.kannab = 0; x.magaja = k; G.fx('hit'); G.add(120, 'vallutasid diivani'); G.save(); /* paid before the talk: the page may be closed in it */ jutt([...q[4], [muud()[2], 'DIIVAN ON VABA']]); })); },
    ok: () => !!o().magaja && !o().kannab && !M.raagib && !!A(), skip() { o().tere = 1; o().kannab = 0; o().magaja = 'nagi'; M.lopp(); }
  });

  // ---------- 2: one clean glass, everybody drinks from it
  const vala = () => {
    const kes = muud();
    M.noel({ nimi: 'ÜKS KLAAS, ' + kes.length + ' NÄGU', nupp: 'Vala', mitu: 4, vaja: 0, laius: .26, valja: 'Pane pudel ära',
      teeb(ok, i) { const id = kes[i - 1]; G.fx('gulp'); if (id == 'habe') say(id, ok ? 'pits klaasis. tilk on tilk' : 'see oli vahupits. ma annan kohtusse', 2); else say(id, ok ? uus('hea', ['täpselt triibuni', 'ilus, nagu retsept', 'see läks otse hinge']) : uus('paha', ['see on ainult vaht', 'pool läks mu kingale', 'ma joon seda lusikaga v']), 2); },
      lopp(h, i, ara) { if (ara) return; o().valatud = 1; if (P.f) G.drink(habe() ? 'laua' : 'beer'); G.add(60 + h * 30, h >= 3 ? 'valasid nagu baarmen' : 'klaas käis ringi, suurem osa põrandal'); M.siis(.5, () => jutt([['baar', 'ja nüüd klaas tagasi. PESEMATA'], ['P', habe() ? 'minu pits ka veel' : 'klaas on nüüd isiksus']])); G.save(); } });
  };
  const klaas = samm({
    id: 'klaas', tekst: () => o().valatud ? 'joo ja kuula' : 'mine leti juurde, küsi ring',
    siht: () => o().valatud ? null : mark(-3.4, -7.4, 1.9, 'LETT'), start() { o().valatud = 0; }, cont() { },
    nupud(l) { if (!o().valatud && ligi(-3.4, -7.3, 1.5)) l.push(op('ring', 'Küsi ring kogu kambale', () => jutt([['baar', 'ring saab. klaas on üks'], [muud()[1], 'üks v'], ['baar', 'üks puhas. teised on musta elu näinud'], ['P', 'siis käib ringi']], () => { if (A()) vala(); }))); },
    tick() { if (!A() && M.nyyd) M.lopp(); },
    ok: () => !!o().valatud && !M.raagib && !!A(), skip() { o().valatud = 1; M.lopp(); }
  });

  // ---------- 3: table football, two against two
  const CZ = -4.4, CX = 1.6, SEISUKOHT = [CX, CZ + 1.25];
  const sildid = () => { if (tahvel) return; stiil = M.el('style', 'mokuS', document.head); stiil.textContent = '#mokuT{position:fixed;left:50%;top:calc(6px + env(safe-area-inset-top,0px));transform:translateX(-50%);pointer-events:none;z-index:2;text-align:center;background:#17120dee;border-radius:10px;padding:5px 14px;color:#fff6df;font:700 13px "PT Sans",Arial,sans-serif;width:max-content;max-width:94vw}#mokuT b{white-space:nowrap;display:block;font:400 25px/1.1 "Lilita One","Arial Black",sans-serif;color:#ffd23f}body:not(.playing) #mokuT{display:none}body.mokuM :is(#todo,#lipud,#kaartB,#tags,#toasts,#mission){display:none!important}body.mokuJ.playing :is(#pad,#jook,#elud,#bTask){display:none!important}body.mokuJ #use{left:auto!important;right:10px!important;bottom:22px!important;width:min(208px,52vw)!important;transform:none!important;translate:none!important;padding:0!important;flex-flow:row wrap-reverse!important;align-items:stretch}body.mokuJ #use#use button{flex:1;min-height:48px;padding:6px 8px;font-size:15px}body.mokuJ #use#use button:first-child{flex:1 0 100%;min-height:92px;font-size:26px}@media(orientation:landscape) and (max-height:500px){#mokuT{left:10px;transform:none;top:calc(96px + env(safe-area-inset-top,0px));white-space:normal;max-width:24vw}#mokuT b{font-size:20px}body.mokuJ #use button.lopp{position:fixed!important;left:auto!important;bottom:auto!important;top:calc(141px + env(safe-area-inset-top,0px))!important;right:calc(10px + env(safe-area-inset-right,0px))!important;transform:none!important;translate:none!important;min-height:44px!important;padding:6px 12px!important;font-size:14px!important}}'; tahvel = M.el('div', 'mokuT'); };
  const kiri = t => { if (tahvel && mang) tahvel.innerHTML = `<b>MEIE ${mang.m.seis[0]} : ${mang.m.seis[1]} NEMAD</b>${t || ''}`; };
  const kaamera = (cam, dt) => {
    const a = A(); if (!a) return; const c = R(CX, CZ, a.LAUD.y), d = R(CX, CZ - 1, a.LAUD.y), fx = d.x - c.x, fz = d.z - c.z, pysti = cam.aspect < 1, h = 1.72, taga = .42;
    cam.position.set(c.x - fx * taga, c.y + h, c.z - fz * taga); cam.lookAt(c.x, c.y, c.z); cam.rotateX(pysti ? -.1 : -.02);
    const fov = pysti ? Math.max(68, 2 * Math.atan(.34 / cam.aspect) * 180 / PI) : 56; if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); } G.cv.cur = 3;
  };
  const joonista = dt => {
    const a = A(), m = mang.m; if (!a) return;
    a.vardad.forEach((v, i) => { const r = m.vardad[i]; v.g.position.x = CX + r.s; const q = r.lyok > 0 ? Math.sin(Math.min(1, (.22 - r.lyok) / .12) * PI) * 1.2 * (r.meie ? 1 : -1) : 0; for (const k of v.mehed) k.rotation.x = q; });
    a.pall.visible = m.ootab <= 1; a.pall.position.set(CX + m.b.v, a.LAUD.y + .031, CZ - m.b.u);
  };
  function lopetaMang() { mang = null; M.lopp(); M.lase(); document.body.classList.remove('mokuM', 'mokuJ'); if (tahvel) tahvel.hidden = true; const a = G.varu.tartu_moku; if (a) { a.jalkas = false; a.pall.position.set(CX, a.LAUD.y + .03, CZ); a.vardad.forEach(v => { v.g.position.x = CX; for (const k of v.mehed) k.rotation.x = 0; }); } }
  const alustaMangu = () => {
    const x = o(), a = A(); if (!a) return; if (Math.max(...(x.seis || [0, 0])) >= 3) { mang = { m: { seis: x.seis } }; return lopuMang(x.seis[0] >= 3); } sildid(); tahvel.hidden = false; document.body.classList.add('mokuM', 'mokuJ');
    const c = R(SEISUKOHT[0], SEISUKOHT[1], 0, PI), m = J({ kergem: Math.min(2, x.kaotusi || 0), seis: x.seis || [0, 0] });
    mang = { m, t: 0, keeru: 0 }; M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose: q => { q.g.visible = false; }, vaade: kaamera }, {});
    M.alusta({ nimi: 'jalka', m, get kaes() { return m.kaes; }, get viga() { return m.viga; },
      tick(dt) {
        mang.t += dt; mang.keeru -= dt; const lyok = mang.lyok, keeru = mang.keeru > 0; mang.lyok = 0;
        const e = m.samm(Math.min(dt, .05), clamp((G.inp?.x || 0) * 1.3, -1, 1), !!lyok, keeru); joonista(dt);
        if (e == 'lyok') G.fx('hit'); else if (e == 'pauk') M.toon(190, .05, .05, 'square');
        if (e == 'meie' || e == 'nende') { x.seis = [...m.seis]; G.fx(e == 'meie' ? 'big' : 'boing'); mang.ytle = e == 'meie' ? uus('meie', ['VÄRAV. Priit nutab', 'SEES. Ülo lööb lapiga vastu lauda', 'VÄRAV, lauakate kannatas', 'sees. see oli kunst']) : uus('nemad', ['Ülo: klaas vett sulle, ärka', 'Priit: ma läheks, aga ma võidan', 'omavärav. või peaaegu', 'sisse. su partner vaatab seina']); mang.ut = 2.4; G.save();
          if (Math.max(...m.seis) >= 3) { const q = mang, voit = m.seis[0] >= 3; return M.siis(.9, () => { if (mang === q) lopuMang(voit); }); } }
        if (mang.t > 75 && !mang.aeg && m.seis[0] != m.seis[1] && Math.max(...m.seis) < 3) { const q = mang, voit = m.seis[0] > m.seis[1]; mang.aeg = 1; mang.ytle = 'Ülo: aeg läbi. kes ees on, see võitis'; mang.ut = 3; M.siis(1.5, () => { if (mang === q) lopuMang(voit); }); }
        mang.ut -= dt; kiri(mang.ut > 0 ? mang.ytle : mang.t < 7 ? 'punased on meie. ' + (matchMedia('(pointer: coarse)').matches ? 'pulk nihutab' : 'A ja D nihutavad') + ' su kaht rida, LÖÖ kui pall on jala juures' : m.kaes ? 'NÜÜD' : mang.t > 75 && m.seis[0] == m.seis[1] ? 'viik. järgmine värav otsustab' : '');
      },
      nupud: () => [['Löö', () => { if (mang) mang.lyok = 1; }], ['Keeruta', () => { if (!mang || mang.keeru > -1.5) return; mang.keeru = .6; mang.ytle = uus('keer', ['KEERUTAMINE EI LOE', 'Ott tõuseb: see on barbaarne', 'keerutasid. su au jäi lauale']); mang.ut = 2; }], ['Aitab küll', () => lopetaMang()]] });
  };
  function lopuMang(voit) {
    if (!mang) return; const x = o(); lopetaMang(); x.seis = [0, 0];
    if (voit) { x.voit = 1; G.add(200, 'võitsid Möku lauajalgpalli'); jutt([['lahkuja', 'nii. nüüd ma küll lähen'], ['baar', 'kaotaja pühib laua. mina kaotasin, keegi ei pühi']]); }
    else { x.kaotusi = (x.kaotusi || 0) + 1; if (x.kaotusi >= 3) { x.voit = 1; G.add(60, 'võitsid. Priit lõi kogemata omaväravasse, neli korda'); jutt([['lahkuja', 'ma tahtsin lahkumiseks midagi kinkida'], ['P', 'see oli puhas töövõit']]); } else jutt([['baar', uus('kaotus', ['neli tuli sisse. uuesti v', 'poisid, see on meeste mäng'])], ['P', 'revanš. laud oli viltu']]); }
    G.save();
  }
  const jalka = samm({
    id: 'jalka', tekst: () => o().voit ? 'naudi võitu' : o().kaotusi ? 'revanš lauajalgpallis' : 'mine lauajalka juurde, kaks kahe vastu', siht: () => o().voit ? null : mark(SEISUKOHT[0], SEISUKOHT[1], 1.7, 'JALKA'),
    start() { o().seis = [0, 0]; o().kaotusi = 0; o().voit = 0; }, cont() { mang = null; },
    nupud(l) { if (!o().voit && ligi(SEISUKOHT[0], SEISUKOHT[1], 1.4)) l.push(op('mang', o().kaotusi ? 'Mängi revanš' : 'Mängi kaks kahe vastu', () => { if (o().kutsutud) return alustaMangu(); o().kutsutud = 1; jutt([['baar', 'meie Priiduga kahekesi teie vastu'], ['lahkuja', 'üks mäng ja ma lähen'], [muud()[0], 'mina seisan kaitses. ma oskan seista']], alustaMangu); })); },
    ok: () => !!o().voit && !mang && !M.raagib && !!A(), skip() { if (mang) lopetaMang(); o().voit = 1; }
  });

  // ---------- 4: the winner reads a poem, three regulars judge it
  // one option per rhyme in every line: lines 1+2 and 3+4 rhyme when the same letter was picked; s deep, l leaving
  const SALM = [
    { r: ['öö on must ja Tartu pime'], a: { s: 'öö on must ja Tartu pime' }, b: { s: 'olemine on auk ja märg', f: 1 }, c: { s: 'ma lähen ära, tee on pikk', l: 1 } },
    { a: { s: 'ma ei mäleta oma nime', f: 1 }, b: { s: 'mu kõhus ujub elus särg' }, c: { s: 'mul taskus ainult üks tikk' } },
    { a: { s: 'Emajõgi voolab koju' }, b: { s: 'tühjus vaatab klaasi põhjast', f: 1 }, c: { s: 'hüvasti, ma lähen ära', l: 1 } },
    { a: { s: 'mina võtan veel ühe soju' }, b: { s: 'ma otsin mõtet Ülo taskupõhjast', f: 1 }, c: { s: 'järele jääb sokk ja sära' } }
  ], JARG = [['a', 'b', 'c'], ['c', 'a', 'b'], ['b', 'c', 'a'], ['a', 'c', 'b']];
  const hinda = (v, viis) => { const q = v.map((k, i) => SALM[i][k]), sugav = q.filter(r => r.f).length >= 2, riim = v[0] == v[1] && v[2] == v[3], lahk = viis != 'karju' && (viis == 'nuta' || q.some(r => r.l)); return { sugav, riim, lahk, n: +sugav + +riim + +lahk }; };
  const vihje = ['Ott tahab sügavat', 'Elmar tahab riimi', 'Priit tahab lahkumist', 'viimane rida, pane hing sisse'];
  const luuleta = () => {
    const x = o(); x.salm ||= [];
    M.alusta({ nimi: 'luule', joon: 0, get rida() { return x.salm.length; }, get valik() { const i = x.salm.length; return i < 4 ? JARG[i].map(k => ({ k, ...SALM[i][k] })) : null; }, tick() { },
      nupud: () => x.salm.length < 4 ? JARG[x.salm.length].map(k => [SALM[x.salm.length][k].s, () => { x.salm.push(k); G.fx('pick'); paber(); G.save(); }]) : [['Sosista ette', () => loe('sosista')], ['Karju ette', () => loe('karju')], ['Nuta ette', () => loe('nuta')], ['Kriipsuta läbi', () => { x.salm = []; paber(); }]] });
    paber();
  };
  let leht = null;
  const paber = () => { const x = o(); if (!leht) { sildid(); tahvel.hidden = true; leht = M.el('div', 'mokuP'); leht.style.cssText = 'position:fixed;left:50%;top:calc(' + (innerHeight < 500 ? 6 : 132) + 'px + env(safe-area-inset-top,0px));transform:translateX(-50%) rotate(-1deg);width:min(88vw,330px);background:#f4efe2;color:#241a12;border-radius:6px;padding:10px 14px;font:700 15px/1.5 "PT Sans",Arial,sans-serif;pointer-events:none;z-index:2;box-shadow:0 6px 20px #000a'; document.body.classList.add('mokuM'); } const v = x.salm || []; leht.innerHTML = `<div style="opacity:.6;font-size:12px">${v.length < 4 ? `rida ${v.length + 1}/4 · ${vihje[v.length]}` : 'kuidas sa loed'}</div>` + [0, 1, 2, 3].map(i => `<div>${v[i] ? SALM[i][v[i]].s : '........................'}</div>`).join(''); return leht; };
  const paberAra = () => { leht?.remove(); leht = null; document.body.classList.remove('mokuM'); };
  const loe = viis => {
    const x = o(), a = A(), v = [...x.salm], h = hinda(v, viis); M.lopp(); paberAra();
    const c = R(-2.2, -4, 0, -H2 - .4); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose: (m, t) => { m.armR.rotation.set(viis == 'karju' ? -2.8 : -1.1, 0, .2); m.armR.userData.k.rotation.x = -.6; if (viis == 'nuta') m.head.rotation.x = .35; }, vaade: M.vaade([R(.6, -2.6, 1.9).x, R(.6, -2.6, 1.9).y, R(.6, -2.6, 1.9).z], [R(-3, -4.4, 1.15).x, R(-3, -4.4, 1.15).y, R(-3, -4.4, 1.15).z], [72, 54]) });
    const suur = s => viis == 'karju' ? s.toUpperCase() : viis == 'nuta' ? s + '...' : s + ' (tasa)';
    jutt([...v.map((k, i) => ['P', suur(SALM[i][k].s)]), 1,
      ['filo', h.sugav ? 'seal oli sügavus. ma peaaegu uppusin' : 'pinnapealne. nagu lauakate'], ['luul', h.riim ? 'riimid klapivad. ma vihkan sind' : 'see ei riimu. isegi minu seinal riimub'], ['lahkuja', h.lahk ? 'see puudutas. ma peaaegu läksingi' : viis == 'karju' ? 'ära karju, ma saan aru et pean minema' : 'liiga paigal luuletus. ma ei tunne seda']], () => {
      M.lase(); x.salm = [];
      if (h.n >= 2 || (x.luuleta || 0) >= 2) { x.loetud = 1; G.add(80 + h.n * 40, h.n == 3 ? 'kogu kelder nuttis. Ülo pesi klaasi ära' : h.n == 2 ? 'ruum võttis luuletuse vastu' : 'kolmandal korral plaksutati, et sa lõpetaks'); if (h.n == 3) say('P', 'mind avaldatakse seinal', 2.4); }
      else { x.luuleta = (x.luuleta || 0) + 1; G.toast('ruum ei võtnud vastu', 'bad'); say('P', 'uus mustand. vaim on veel soe', 2.4); }
      G.save(); });
  };
  const luule = samm({
    id: 'luule', tekst: () => o().loetud ? 'kuula aplausi' : 'võitja loeb luulet. mine luuletaja laua juurde', siht: () => o().loetud ? null : mark(-2.7, -4.3, 1.8, 'LUULE'),
    start() { Object.assign(o(), { salm: [], luuleta: 0, loetud: 0 }); jutt([['luul', 'Möku seadus: võitja loeb luuletuse'], ['P', 'ja kaotaja v'], ['luul', 'kaotaja peab seda kuulama']]); }, cont() { leht = null; },
    tick() { if (leht && !(M.nyyd?.nimi == 'luule')) paberAra(); if (leht && !A()) { M.lopp(); paberAra(); } },
    nupud(l) { if (!o().loetud && !M.nyyd && ligi(-2.7, -4.3, 1.5)) l.push(op('kirjuta', 'Kirjuta joobnud luuletus', luuleta)); },
    ok: () => !!o().loetud && !M.raagib && !!A(), skip() { o().loetud = 1; M.lopp(); paberAra(); M.lase(); }
  });

  // ---------- 5: the light goes on
  const vehi = () => {
    const j = G.jaks(), k = o().lusikakord || 0; // a floor under the grip: Kerb rarely wins, but the arm must move
    M.kasi({ nimi: 'LUSIKAVÕITLUS TANELIGA', jaks: { raud: j.raud, kasi: Math.max(.55, j.kasi) }, vastu: Math.max(.012, .034 - .015 * j.raud - .009 * k), lopp(voit) { const a = A(); if (voit || k >= 2) { o().lusikas = 1; G.fx('pick'); G.add(100, voit ? 'rebisid lusika magaja käest' : 'Tanel andis lusika ise, ta hakkas seda kartma'); if (a) G.say(a.magaja, 'see oli mu kallim', 2.2); } else { o().lusikakord = k + 1; if (a) G.say(a.magaja, uus('lus', ['EI ANNA. see on minu', 'mine osta oma lusikas']), 2.2); } G.save(); } });
  };
  const KUHU = () => { const a = A(), q = a.KOHT[o().magaja || 'nagi']; return [q[0], q[1]]; }, LUSIKA = () => { const [x, z] = KUHU(); return o().magaja == 'jalka' ? [x, z + 1.15] : o().magaja == 'peldik' ? [4.2, z] : [x, z - .3]; };
  const valgus = samm({
    id: 'valgus', tekst: () => !o().lusikas ? 'lusikas on kadunud. Tanelil on see kaisus' : o().lusikas == 1 ? 'vii lusikas Ülole letile' : 'kuula ja mine',
    siht: () => !o().lusikas ? mark(...LUSIKA(), 1.5, 'LUSIKAS') : o().lusikas == 1 ? mark(-2.7, -7.4, 1.9, 'LETT') : null,
    start() { o().valge = 1; o().lusikas = 0; o().lusikakord = 0; G.S.kell = 2; G.fx('hit'); say('P', 'AI MU SILMAD', 2); M.siis(2, () => jutt([['baar', 'SULGEMINE. vaadake kellega te jõite'], [muud()[3], 'OI KURAT. PANE KINNI TAGASI'], [muud()[0], 'sa olid terve öö selline v'], ['baar', 'enne ei lähe keegi, kui lusikas on letil'], ['filo', 'viimati nägin teda Taneli kaisus']])); },
    cont() { },
    nupud(l) { const x = o(); if (!x.lusikas && !M.nyyd) { const [px, pz] = LUSIKA(); if (ligi(px, pz, 1.3)) l.push(op('lusikas', 'Võta magajalt lusikas', vehi)); } else if (x.lusikas == 1 && ligi(-2.7, -7.3, 1.5)) l.push(op('leti', 'Pane lusikas letile', () => { x.lusikas = 2; G.fx('hit'); G.save(); jutt([['baar', 'kõik kohal. isegi väike võti'], ['baar', 'ja nüüd KÕIK VÄLJA']]); })); },
    ok: () => o().lusikas == 2 && !M.raagib, skip() { o().valge = 1; o().lusikas = 2; M.lopp(); }
  });

  // ---------- 6: up the stairs; the man who has been leaving since 2009
  let ohk = 0; const koju = samm({
    id: 'koju', valjas: 1, tekst: () => A() ? 'mine välja' : 'hinga Rüütli õhku', siht: () => mark(0, -1.3, 1.9, 'UKS'),
    start() { ohk = 0; }, cont() { ohk = 0; },
    tick() { const a = A(), x = o(); if (a && !x.priit && !M.raagib) { x.priit = 1; jutt([['lahkuja', 'oodake. ma tulen teiega. PÄRISELT'], ['P', 'kakstuhat üheksa oli ammu']]); } if (!a && !P.f && !ohk) { ohk = 1; M.jutt([.8, ['P', 'kus Priit on'], [muud()[1], 'ütles et võtab veel ühe'], [muud()[2], 'mul on Möku klaas taskus'], [muud()[1], 'see ainus puhas v'], () => { G.fx('hit'); G.toast('ÜLO KARJUB KELDRIST: KLAAAAS', 'huge'); }, 1.6, ['P', 'JOOKSE']], () => { x.lopp = 1; }); } },
    ok: () => !!o().lopp && !P.f, skip() { o().lopp = 1; if (A()) G.valja(); }
  });
  return { id: 'tartu_mokuoo', nimi: 'Möku öö', sammud: [diivan, klaas, jalka, luule, valgus, koju], lopp() { M2.kinni(); paberAra(); } };
});
