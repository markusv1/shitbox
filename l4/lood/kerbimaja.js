// Kerbi maja: Kerb must show a client a new house today and there is none. Find a crate, a kohuke and cigarette packs, pile the model up, explain the missing door, burn the model until it is contemporary, stake the plot by a plan held the wrong way round, stand in the house.
// S.lugu.o: leitud things found, tuhk scoops dug, tk the pile [[kind, x]], q questions answered, augud burns, vaiad stakes in, pavil the pavilion stands, valmis. S.kerb.maja / .augud keep the model on the table afterwards.
{
  const PI = Math.PI, H = PI / 2, ID = 'kerbikontor', RUUM = 'buroo', UKS = [-633.2, 2, -1450.8, 'Kõvernurk'], PLAAN = ['kast', 'kast', 'pakk', 'pakk', 'kohuke', 'pakk'], LAI = 1.1;
  const ASI = { kast: { x: 6.6, z: .6, n: 'õllekast', nupp: 'Võta õllekast', leid: 'kast oli rõdul. tühi, aga kandev' }, kohuke: { x: 4.6, z: -7.5, n: 'kohuke', nupp: 'Võta külmikust kohuke', leid: 'kohuke. ainus asi büroos mis pole tuhane' }, pakk: { x: 7.2, z: -5.9, n: 'suitsupakid', nupp: 'Kaeva tuhast pakid', leid: 'kolm pakki ja üks 2021. aasta leping' } };
  const KUSIMUSED = [
    ['kus uks on', [['Uks on seisukoht', 1], ['Unustasime ära', 0, 'vähemalt aus. ma lähen teise büroosse'], ['Aknast saab ka', 0, 'mu ämm ei mahu aknast']], 'seisukoht... mulle meeldivad seisukohad'],
    ['kuidas ma sisse saan', [['Kuidas ma saan', 0, 'mida. KUIDAS MA SAAN MIDA'], ['Sisse saab vaimselt', 1], ['Me lööme augu', 0, 'augu saan ma ise ka. tasuta']], 'vaimselt. naine ütles ka et ma olen kodus vaimselt'],
    ['miks katus on kohuke', [['Külmkapp oli tühi', 0, 'ärge rääkige mulle külmkapist'], ['See on juhus', 0, 'ma ei maksa juhuse eest. ma maksan kallilt'], ['Kohalik materjal', 1]], 'kohalik. ma toetan kohalikku']
  ];
  const KUKKUS = ['maja kukkus. Eesti ehitus', 'kõik lendas laiali, nagu garantii', 'see oli kandev kohuke', 'vundament oli arvamus'], MOODA = [['põletasid lauda. laud on nüüd ka arhitektuur', 'ai, see on mu sõrm'], ['põletasid kliendi lipsu', 'MU LIPS. see oli kingitus'], ['tuhk kukkus kohvi sisse', 'see on nüüd minu kohv v']];
  Lugu(G => {
    const { P, W, pick, clamp } = G, KO = () => G.varu.kontor, KK = () => G.varu.kerbikontor, o = () => G.S.lugu.o, mina = () => G.who == 'kerb', kerb = () => mina() ? P : G.ALL.kerb, sees = () => KO().sees(ID, RUUM) && KK()?.K === G.tuba.K, op = (id, l, fn, sc) => ({ ...G.op('km:' + id, l, fn), ...(sc ? { sc: 1 } : {}) }), kaug = (x, z) => { const [a, b] = KO().minu(); return Math.hypot(a - x, b - z); };
    const tk = () => o().tk ||= [], leitud = () => o().leitud ||= [], algus = () => { G.varu.rahu = true; };
    const M = (x, z, y, n) => { if (!sees()) return UKS; const q = G.koht(G.tuba.K, x, z, 0, KK().Y + y); return [q.x, q.y, q.z, n]; }, tagasi = () => sees() ? '' : 'Mine Kõvernurka tagasi';
    const boss = () => G.tuba?.inimesed.find(i => /Marta/.test(i.nimi));
    let ruum = null, klient = null, mang = null;
    // Kerb and the others stand out of the way, he where the scene wants him
    function rahvas(x, z, a) { KO().eemale([[-7.8, -2.9, 1.2], [2.2, -7.2, -.6], [-2.6, -7, .4], [7.4, -1.8, -2], [-4.2, -3.4, 1]], mina() ? [] : ['kerb'], 'km'); if (!mina() && ruum !== G.tuba) { ruum = G.tuba; G.ALL.kerb.own = null; KO().pane(G.ALL.kerb, x, z, a); } }
    function kliendiks(t) { if (!klient || klient.f !== G.tuba) { klient?.vaba(); klient = KO().mees({ age: 57, hair: 0xb8b4ac, top: 0x6a5a48, belly: .9, prillid: 1 }, 'seisab'); klient.f = G.tuba; const q = G.koht(G.tuba.K, -2.4, -5.1, 1.3, KK().Y); klient.pane(q.x, q.y, q.z, q.face); } klient.poos('seisab', t); return klient; }
    const lopeta = () => { mang = null; KO()?.kinni(); if (P.sc) KO().lase(); };
    // ---------- the hands over the table: a bar, a camera in front of the model, the player beside it
    function laua(cfg) { if (P.sc) return; const [lx, lz] = KK().LAUD; mang = { r: KO().riba(cfg), h: 0 }; const f = G.tuba, Y = KK().Y; KO().hoia(lx + 1.55, lz, -H, { y: Y, out: [lx + 1.55, lz, -H], vaade: cam => { const a = G.koht(f.K, lx, lz + 2, 0, Y + 2.15), b = G.koht(f.K, lx, lz, 0, Y + 1.15); cam.position.set(a.x, a.y, a.z); cam.lookAt(b.x, b.y, b.z); const fv = cam.aspect < 1 ? 66 : 50; if (cam.fov != fv) { cam.fov = fv; cam.updateProjectionMatrix(); } } }); KO().klahvid(k => { if (k != ' ' && k != 'Enter') return false; mang?.vajuta?.(); return true; }); }

    // ---------- 1: what a house is made of
    const leia = {
      id: 'leia', todo: () => tagasi() || `Kerbil pole maja. leia: ${Object.keys(ASI).filter(k => !leitud().includes(k)).map(k => ASI[k].n).join(', ')}`, mark: () => { const k = Object.keys(ASI).find(k => !leitud().includes(k)) || 'kast'; return M(ASI[k].x, ASI[k].z, 1.5, ASI[k].n); },
      start() { algus(); G.sisse(ID, RUUM); }, cont: algus,
      tick() { if (!sees()) return; rahvas(5.2, .9, PI); if (!o().tere) { o().tere = 1; KO().jutt([[boss(), 'KERB. klient on tunni aja pärast siin'], [kerb(), 'mis klient'], [boss(), 'maja. sa pidid talle maja näitama'], [kerb(), 'ma joonistasin selle. suitsupaki peale'], [boss(), 'kus pakk on'], [kerb(), 'ma viskasin ära. tühi oli'], [mina() ? boss() : 'P', 'teeme uue. käepärasest']]); } },
      opts(l) { if (!sees()) return; for (const k in ASI) { const a = ASI[k]; if (!leitud().includes(k) && kaug(a.x, a.z) < 1.7) l.push(op(k, a.nupp, () => { if (k == 'pakk' && (o().tuhk = (o().tuhk || 0) + 1) < 3) { G.fx('open'); const q = G.koht(G.tuba.K, 7.2, -6.9, 0, KK().Y + 1); G.puff(G.V(q.x, q.y, q.z), 18, 0x9a968e, { sp: 1.4, up: 1.6, g: 2 }); G.toast(['tuhk. all on veel tuhka', 'leidsid koni, koni all on koni'][o().tuhk - 1]); return; } leitud().push(k); G.fx('pick'); G.add(40, a.leid); })); } },
      ok: () => leitud().length >= 3, skip() { o().leitud = Object.keys(ASI); }
    };

    // ---------- 2: pile it up. a piece goes to and fro, one press lets it fall
    // where the next piece may land so that the whole pile stays up, every joint counted, not only the top one
    function vahemik(l) { let a = -9, b = 9, s = 0; for (let i = l.length - 1; i >= 0; i--) { const m = l.length - i, h = KK().LIIK[l[i][0]].w / 2; a = Math.max(a, m * (l[i][1] - h) - s); b = Math.min(b, m * (l[i][1] + h) - s); s += l[i][1]; } return !l.length ? null : a < b ? [a, b] : [l.at(-1)[1], l.at(-1)[1]]; }
    function pane() { if (!mang) return; const k = PLAAN[tk().length]; if (!k) return; const x = Math.round((mang.r.v - .5) * LAI * 100) / 100, uus = [...tk(), [k, x]]; if (KK().seisab(uus)) { const all = tk().at(-1), tapne = all && Math.abs(x - all[1]) < .06; tk().push([k, x]); G.fx(tapne ? 'pick' : 'clank'); if (tapne) G.add(20, 'sirge. kogemata'); if (tk().length < PLAAN.length) G.say(kerb(), pick(['ilus', 'see on tiib', 'nii oligi plaanis', 'mõnus kõver', 'ära hinga']), 1.4); } else { G.fx('bad'); const v = vahemik(tk()); if (v && v[1] - v[0] < .1) { tk().pop(); /* hardly a place is left that would stand: the top one comes down too, else no miss ever gives one back */ } G.toast(pick(KUKKUS), 'bad'); G.say(kerb(), pick(['Kurat, suits kukkus maha', 'see oli mu lemmiktiib', 'uuesti. klient ei näinud']), 1.8); } }
    const ehita = {
      id: 'ehita', todo: () => tagasi() || (mang ? 'Pane jupp õigel ajal peale' : 'Mine laua juurde ja ehita maja'), mark: () => M(0, -4.6, 1.7, 'laud'), start: algus, cont: algus,
      tick(dt) {
        if (!sees()) { if (mang) lopeta(); return; } rahvas(-2.7, -6.4, .9); const l = tk(), k = PLAAN[l.length];
        if (mang) { const r = mang.r, all = l.at(-1); r.kiirus = .55 + l.length * .07; const v = vahemik(l); r.koht = .5 + (v ? (v[0] + v[1]) / 2 / LAI : 0); r.laius = (v ? (v[1] - v[0]) * .8 : .4) / LAI; if (k) KO().naita(`<h3>MAJA: ${l.length + 1}/${PLAAN.length}</h3><p>${KK().LIIK[k].n}</p>${r.html}`); r.tick(dt); KK().virn(l, k ? [k, (r.v - .5) * LAI] : null); }
        else KK().virn(l);
      },
      opts(l) { if (!sees()) return; if (mang) { l.push(op('pane', 'PANE', pane, 1), op('seis', 'Puhka käsi', lopeta, 1)); } else if (kaug(0, -4.6) < 2.6) l.push(op('ehita', 'Hakka ehitama', () => { laua(); if (mang) mang.vajuta = pane; })); },
      ok() { if (tk().length < PLAAN.length) return false; lopeta(); KK()?.virn(tk()); (G.S.kerb ||= {}).maja = tk(); G.add(100, 'maja on valmis. uks jäi panemata'); return true; }, jata: lopeta, skip() { o().tk = PLAAN.map(k => [k, 0]); (G.S.kerb ||= {}).maja = o().tk; lopeta(); }
    };

    // ---------- 3: the client and the door
    const kliendi = {
      id: 'klient', todo: () => tagasi() || 'Klient küsib. seleta talle, miks ust pole', mark: () => M(-2.4, -5.1, 2.2, 'klient'), start() { algus(); }, cont: algus,
      tick(dt, t) { if (!sees()) return; rahvas(2.6, -6, -.9); KK().virn(tk()); const m = kliendiks(t), q = KUSIMUSED[o().q || 0]; if (!o().tuli) { o().tuli = 1; G.fx('open'); KO().jutt([[m, 'tere. härra Mätas. ma tulin maja vaatama'], [kerb(), 'siin ta on. laual'], [m, 'ta on väike'], [kerb(), 'kaugelt vaadates']]); } if (q && kaug(-2.4, -5.1) < 3.2 && !KO().raagib()) KO().naita(`<h3>HÄRRA MÄTAS</h3><p class="suur">${q[0]} v</p>`); else KO().kinni(); },
      opts(l) { const q = KUSIMUSED[o().q || 0]; if (!sees() || !q || !klient || KO().raagib() || kaug(-2.4, -5.1) > 3.2) return; q[1].forEach(([t, oige, vastus], i) => l.push(op('v' + (o().q || 0) + i, t, () => { if (oige) { o().q = (o().q || 0) + 1; G.fx('pick'); KO().jutt([[klient, q[2]]]); G.add(50, 'klient noogutas. ohtlik märk'); } else { G.fx('bad'); KO().jutt([[klient, vastus], [kerb(), pick(['ta teeb nalja', 'see oli praktikant', 'oota, ma alustan uuesti'])]]); } }))); },
      ok() { if ((o().q || 0) < 3 || KO().raagib()) return false; KO().kinni(); return true; }, skip() { o().q = 3; }
    };

    // ---------- 4: it is still boring: the cigarette
    function torka() { if (!mang || mang.h > 0) return; mang.h = .5; if (mang.r.sees()) { o().augud = (o().augud || 0) + 1; G.fx('hit'); const [lx, lz] = KK().LAUD, q = G.koht(G.tuba.K, lx, lz, 0, KK().Y + 1.35); G.puff(G.V(q.x, q.y, q.z), 16, 0x55504a, { sp: .4, up: .9, g: -.2 }); G.toast(['aken. esimene', 'veel üks aken. suitsev', 'auk katuses. katuseaken'][o().augud - 1]); } else { const [a, b] = pick(MOODA); G.fx('bad'); G.toast(a, 'bad'); G.say(klient, b, 2); } }
    const poleta = {
      id: 'poleta', todo: () => tagasi() || ((o().augud || 0) >= 3 ? 'Oota, mis klient ütleb' : mang ? 'Põleta aken õigel ajal' : 'Kliendil on igav. mine suitsuga maketi juurde'), mark: () => M(0, -4.6, 1.7, 'makett'), start() { algus(); }, cont: algus,
      tick(dt, t) {
        if (!sees()) { if (mang) lopeta(); return; } rahvas(2.6, -6, -.9); const m = kliendiks(t), n = o().augud || 0; KK().virn(tk(), null, n); if (!o().igav) { o().igav = 1; KO().jutt([[m, 'see on kuidagi... tavaline kast'], [m, 'ma maksan kaasaegse eest'], [kerb(), 'üks hetk. mul läheb suits põlema']]); }
        if (mang) { mang.h -= dt; if (n < 3) { KO().naita(`<h3>KAASAEGSEKS: ${n}/3</h3>${mang.r.html}`); mang.r.tick(dt); } else { lopeta(); (G.S.kerb ||= {}).augud = 3; KO().jutt([[m, 'oo'], [m, 'OO. see suitseb'], [m, 'see on nüüd kaasaegne. ma nutan natuke'], [kerb(), 'mõnus suitsuliha'], [boss(), 'kinnitatud. minge märkige krunt maha, enne kui ta kaineks saab'], () => { if (G.S.lugu) o().kinn = 1; }]); } } else if (n >= 3 && !o().kinn && !KO().raagib()) o().kinn = 1;
      },
      opts(l) { if (!sees() || (o().augud || 0) >= 3) return; if (mang) l.push(op('torka', 'TORKA SUITSUGA', torka, 1), op('seis2', 'Tõmba mahvi', () => G.say(P, 'fuuuh', 1.2), 1)); else if (kaug(0, -4.6) < 2.6 && !KO().raagib()) l.push(op('suits', 'Too suits lähedale', () => { laua({ kiirus: .85, laius: .2 }); if (mang) mang.vajuta = torka; })); },
      ok() { if (!o().kinn) return false; G.add(150, 'projekt kinnitatud. ust ei küsinud enam keegi'); return true; }, jata: lopeta, skip() { o().augud = 3; (G.S.kerb ||= {}).augud = 3; o().kinn = 1; lopeta(); }
    };

    // ---------- 5: stakes in the yard, by a plan held the wrong way round
    const NIMED = ['A', 'B', 'C', 'D'], vai = () => G.varu.kerbiplats.VAIAD[o().vaiad || 0];
    function kerbOue() { if (mina() || P.f) return; const g = G.ALL.kerb, [x, z] = W.vaba(-636.4, -1438.8); if (g.job?.by != 'km') { g.own = null; g.f = null; G.put(g, x, z, .4); G.go(g, x, z, { by: 'km', face: .4, tt: 1 }); } }
    const krunt = {
      id: 'krunt', todo: () => P.f ? 'Mine õue, krunt on hoovis' : (o().vaiad || 0) < 4 ? `Löö hoovi vai ${NIMED[o().vaiad || 0]} maha (${o().vaiad || 0}/4)` : 'Vaadake plaani', mark: () => { if (P.f) return sees() ? M(-5, -.4, 2, 'õue') : UKS; const v = vai() || G.varu.kerbiplats.P0; return [v[0], W.ground(...v) + 1.6, v[1], 'vai ' + (NIMED[o().vaiad || 0] || '')]; }, start: algus, cont: algus,
      tick() { kerbOue(); const n = o().vaiad || 0; if (!P.f && n < 4 && Math.hypot(P.p.x - vai()[0], P.p.z - vai()[1]) < 6) KO().naita(`<h3>KRUNDI PLAAN</h3><p class="suur">vai ${NIMED[n]}, ${n + 1}. nurk</p><small>Kerb hoiab paberit. kindlalt</small>`); else KO().kinni(); if (n >= 4 && !o().tagurpidi) { o().tagurpidi = 1; KO().jutt([[mina() ? 'P' : kerb(), 'oota'], [kerb(), 'plaan oli tagurpidi'], [kerb(), 'seest väljas, ees taga'], [mina() ? 'P' : kerb(), 'nii ehitame. klient ei tea kumbapidi ta on'], () => { if (G.S.lugu) o().pavil = 1; }]); } else if (n >= 4 && !o().pavil && !KO().raagib()) o().pavil = 1; },
      opts(l) { const v = vai(); if (P.f || !v || P.car || Math.hypot(P.p.x - v[0], P.p.z - v[1]) > 1.8) return; l.push(op('vai' + (o().vaiad || 0), 'Löö vai maha', () => { G.fx('hit'); if ((o().lookid = (o().lookid || 0) + 1) % 3) { G.toast(['PAUK. kõver', 'PAUK. veel kõveram'][o().lookid % 3 - 1]); return; } o().vaiad = (o().vaiad || 0) + 1; G.add(20, pick(['vai on sees. valesti, aga sügavalt', 'lõid vaia mingisse torusse. vaikus', 'nurk. umbes'])); })); },
      ok: () => !!o().pavil, skip() { o().vaiad = 4; o().pavil = 1; }
    };

    // ---------- 6: the house stands
    const ava = {
      id: 'ava', todo: () => P.f ? 'Mine õue, maja on püsti' : 'Astu Kerbi majja. sisse võib', mark: () => { const v = G.varu.kerbiplats.P0; return P.f ? (sees() ? M(-5, -.4, 2, 'õue') : UKS) : [v[0], W.ground(...v) + 3.6, v[1], 'maja']; }, start() { algus(); G.fx('big'); G.toast('MAJA ON PÜSTI', 'huge'); }, cont: algus,
      tick() { kerbOue(); },
      opts(l) { const v = G.varu.kerbiplats.P0; if (P.f || P.car || o().valmis || o().raagib || Math.hypot(P.p.x - v[0], P.p.z - v[1]) > 1.5) return; l.push(op('uhke', 'Seisa uhkelt sees', () => { o().raagib = 1; G.fx('cheer'); G.cheer(P); const k = kerb(); KO().jutt([[k, 'vaata. mu esimene maja'], [k, 'seina näed. teist näed ka'], [mina() ? 'P' : k, 'vihm tuleb sisse'], [k, 'see on sisekujundus'], [k, 'ma näitan emale. ta nutab. ükskõik mis põhjusel'], [k, 'JORRR'], () => { if (G.S.lugu) o().valmis = 1; }]); })); },
      ok() { if (o().raagib && !KO().raagib()) o().valmis = 1; return !!o().valmis; }, skip() { o().valmis = 1; }
    };
    return { id: 'kerbimaja', nimi: 'Kerbi maja', sammud: [leia, ehita, kliendi, poleta, krunt, ava], lopp() { lopeta(); klient?.vaba(); klient = null; if (G.ALL.kerb && !mina()) G.vaba(G.ALL.kerb); } };
  });
}
