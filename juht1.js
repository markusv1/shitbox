// Level 1, guidance: the arrow to the next step of a task (#suund, tap it for another one) and what is needed first. Looks and behaves like the one of level 3.
// S.siht: id of the task the arrow leads to, S.kasi: 1 when the player picked it himself. A step is { p: where, n: name, t: what to do there, otsi: has to be searched, oota: nothing to do but wait, kaes: it uses what is already with you }
const Juht1 = {
  make(G) {
    const { P, cv, V, car, habe, euro, thief, kerb, boge, crew, guests, TB, TUB, HS, kal, touch } = G, $ = i => document.getElementById(i), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), S = () => G.S, D = () => G.S.done;
    const st = document.createElement('style'); st.textContent = `#suund{position:fixed;left:50%;top:10px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;pointer-events:auto;border:0;border-radius:22px;background:#2b2018d9;color:#fff6df;padding:5px 15px 5px 10px;min-height:46px;max-width:340px;text-align:left;text-shadow:none;z-index:3}#suund i{flex:none;width:26px;height:30px;background:#ffd23f;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%)}#suund.otsi i{clip-path:circle(36%)}#suund span{overflow:hidden}#suund b{display:block;font:400 17px/1.15 "Lilita One","Arial Black",sans-serif;color:#ffd23f}#suund em{font-style:normal;color:#fff6df;margin-left:7px;white-space:nowrap}#suund small{display:block;font-size:13px;line-height:1.2;max-height:2.4em;overflow:hidden}#suund kbd{margin:0 0 0 7px;background:#fff6df;color:#241a12;padding:0 5px}
body:has(#suund:not([hidden])) #party{top:68px}#todoBox p[data-q]{pointer-events:auto;cursor:pointer;touch-action:manipulation}#todoBox p.siht{background:#ffd23f;border-radius:4px;margin:1px 0;padding:0 4px;font-weight:700}.touch #todoBox #todoBoys p+p{display:block;margin-left:0}#todoBox p.siht::before{content:"➤ "}#todoBox p i{font-style:normal;opacity:.7;font-size:.85em}
@media(max-width:700px) and (orientation:portrait){#suund{left:10px;top:138px;transform:none;max-width:calc(100vw - 158px)}body:has(#suund:not([hidden])) #toasts{top:196px!important}body:has(#suund:not([hidden])) #party{top:190px}body:has(#suund:not([hidden])) .hud#jook{top:264px}.touch:has(#suund:not([hidden])) #kainus{top:206px}.touch:has(#suund:not([hidden])) #party:not([hidden])~#kainus{top:284px}}
@media(orientation:landscape) and (max-height:500px){.touch #todoBox #todoBoys li{padding:0;line-height:1.17}.touch #suund{top:64px;max-width:226px}body:has(#suund:not([hidden])) .hud#party{top:8px}.touch:has(#suund:not([hidden])) #kainus,.touch:has(#suund:not([hidden])) #party:not([hidden])~#kainus{top:262px}}
.touch #todo.open~#suund{display:none}`; document.head.append(st);
    const nupp = document.createElement('button'); nupp.id = 'suund'; nupp.className = 'hud'; nupp.hidden = true; nupp.innerHTML = '<i></i><span></span>'; document.body.append(nupp); const nool = nupp.firstChild, txt = nupp.lastChild;

    const N = k => G.ITEM[k].toUpperCase(), samm = (p, n, t, q) => ({ p, n, t, ...q }), siin = (n, t, q) => samm(P.p, n, t, q), oota = (t, p) => samm(p || P.p, 'OOTA', t, { oota: true });
    const d2 = q => Math.hypot(q.p.x - P.p.x, q.p.z - P.p.z), kaal = q => d2(q) + (Math.abs(q.p.y - P.p.y) > 2 ? 10 : 0) - (q.p === eelmine ? Math.max(6, d2(q) / 2) : 0), lahim = l => l.filter(Boolean).sort((a, b) => kaal(a) - kaal(b))[0] || null, nupuga = k => touch ? `vajuta ${k}` : k == 'Kuse' ? 'hoia P' : k == 'Löö' ? 'klõpsa' : k == 'Hüppa' ? 'hoia Space' : `vajuta ${k}`;
    const serv = V(6.4, 6, 1.5), redel = V(-7.4, 0, 0), saun = V(3, .25, -2.6), jarv = V(14, 0, 9);
    const KOHT = { heinapallist: 'HEINAPALL', peldikust: 'PELDIK', lambakuudist: 'LAMBAKUUT', tugitoolist: 'TUGITOOL', voodist: 'VOODI', diivanist: 'DIIVAN' };
    const nameOf = g => G.NAME.get(g) || g.alias;
    const taiskaed = () => !G.canGet() && siin('KÄED TÄIS', `pane asi käest maha${touch ? '' : ' (C)'}`, { oota: true, jaa: true });
    const lambad = () => { const l = G.flock.filter(s => !s.by && s.state != 'fly'), kuival = l.filter(s => !(G.W.lakeD(s.p.x, s.p.z) > 0)); const aedikus = kuival.filter(s => aias(s.p) || d2(s) < 6); return aedikus.length ? aedikus : kuival.length ? kuival : l; };
    const lammas = () => taiskaed() || lahim(lambad().map(s => samm(s.p, 'LAMMAS', touch ? 'jookse (pulk lõpuni), võta sülle' : 'võta lammas sülle')));
    function vota(k, t) {
      if (G.have(k)) return null; if (P.sheep && (k != 'milk' || G.loose.some(e => e.k == 'milk'))) return siin('KÄED TÄIS', 'vajuta Pane lammas maha', { kaes: true }); if (P.carry) return siin('KÄED TÄIS', `pane ${nameOf(P.carry)} maha`, { oota: true, jaa: true }); if (!G.canGet()) return taiskaed();
      if (k == 'milk' && !G.loose.some(e => e.k == 'milk')) { if (P.sheep) return siin('LÜPSA', 'vajuta Lüpsa lammast', { kaes: true }); const q = lammas(); return q && { ...q, t: q.oota || q.nupp ? q.t : `${q.t} ja lüpsa` }; }
      const s = G.stock[k == 'raw' ? 'meat' : k]; return lahim([...G.loose.filter(e => e.k == k).map(e => samm(e.p, N(k), t || 'võta üles')), ...G.spin.filter(e => e.k == k && e.o.visible).map(e => samm(e.p, N(k), t || 'võta kaasa')), s > 0 && samm(G.F.pos, 'KÜLMIK', G.F.open ? `võta ${G.ITEM[k]}` : `tee külmik lahti, seal on ${G.ITEM[k]}`), k == 'monster' && G.carCan.visible && !car.gone && !car.sink && samm(car.p, 'AUTO KORV', 'võta Monster')]) || oota(`${G.ITEM[k]} on otsas, külmik täitub`, G.F.pos);
    }
    const POINSS = ['start', 'steer', 'up', 'gone', 'drop', 'dush', 'crash', 'katus', 'kast', 'pass', 'swim', 'go', 'stun'];
    const hoivatud = g => P.carry == g ? siin('KÄED TÄIS', `pane ${nameOf(g)} maha`, { kaes: true }) : g.tub ? P.box || P.sheep ? siin('KÄED TÄIS', `vajuta Pane ${P.box ? 'see' : 'lammas'} maha`, { kaes: true }) : taiskaed() || samm(TUB, 'TÜNN', `võta ${nameOf(g)} tünnist välja`) : g.ko > 0 || g.burn ? oota(`${nameOf(g)} on pikali, oota`, g.p) : g != boge && g.pt || g == thief && POINSS.includes(g.st) || g == habe && g.st ? oota(`${nameOf(g)} on hõivatud`, g.p) : null;
    const anna = (g, k, t) => g.tub || P.carry == g ? hoivatud(g) : G.have(k) ? hoivatud(g) || samm(g.p, nameOf(g).toUpperCase(), t, { kaes: true }) : vota(k);
    function liha() {
      const s = G.G.slots.filter(Boolean).sort((a, b) => b.t - a.t)[0]; if (s) return s.t < 14 ? { ...oota(`liha küpseb, veel ${Math.ceil(14 - s.t)} s`, G.G.pos), jaa: true } : samm(G.G.pos, 'GRILL', s.t < 40 ? 'võta liha grillilt' : 'see on juba süsi, võta ära', { kaes: true });
      return G.have('raw') ? samm(G.G.pos, 'GRILL', 'pane liha grillile', { kaes: true }) : vota('raw');
    }
    const katusel = () => G.onRoof() || P.p.y > 5.5 && Math.abs(P.p.x) < 6.8 && Math.abs(P.p.z) < 5.4;
    const veranda = () => P.p.y > 2.2 && P.p.y < 4.4 && P.p.z > 4.55 && P.p.z < 8.9 && P.p.x > -6.5 && P.p.x < 10.5, alla = q => (katusel() || veranda()) && q.y < 5.5;
    const katus = (t, p, q) => katusel() ? samm(p, 'KATUSE SERV', t, q) : samm(redel, 'REDEL', 'redelist katusele');
    const kuse = () => S().urine < 8 ? [...Object.keys(G.INFO)].some(k => G.have(k)) ? siin('JOO', Object.keys(G.INFO).includes(G.S.hand) ? 'joo enne, kusi on otsas' : 'vajuta Vaata kotti ja võta juua', { kaes: true, nupp: 'kasi' }) : vota('beer', 'joo enne, kusi on otsas') : katus(`keera näoga noole poole ja ${nupuga('Kuse')}`, serv, { vaata: V(20, 0, 1.5) });
    const autoga = t => P.car ? samm(jarv, 'TIIK', t, { auto: 1 }) : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : samm(car.p, 'AUTO', 'istu autosse');
    const sylle = (g, t) => P.carry ? siin('KÄED TÄIS', `pane ${nameOf(P.carry)} maha`, { oota: true, jaa: true }) : taiskaed() || (G.canLift(g) ? samm(g.p, nameOf(g).toUpperCase(), t) : oota(`${nameOf(g)} on hõivatud`, g.p));
    function kutsu() {
      if (crew.some(g => g.pt == 'follow')) return samm(TB, 'LAUD', `mine laua juurde, poiss tuleb järele (${G.drinkers()}/4)`);
      const t = `ütle Shot o clock (lauas ${G.drinkers()}/4)`; return lahim(crew.filter(g => !g.pt && ['', 'calm'].includes(g.st) && !(g.ko > 0) && !(g.pk > 0) && !g.held && !g.burn).map(g => samm(g.p, nameOf(g).toUpperCase(), t))) || lahim(G.EXTRA.filter(G.fine).map(g => samm(g.p, g.alias.toUpperCase(), t))) || oota('keegi pole praegu vaba', TB);
    }
    const tynnis = () => boge.tub && samm(TUB, 'TÜNN', 'võta Boge tünnist välja');
    const loom = k => lahim(G.loose.filter(e => e.k == k).map(e => samm(e.p, N(k), 'võta üles')));
    const SAMM = {
      leia: () => samm(HS, 'HIIS', 'rada läheb maja tagant metsa'),
      ohver: () => P.sheep || Object.keys(G.ITEM).some(k => !['noor', 'viht', 'viru', 'znero'].includes(k) && !G.relics.some(r => r.k == k) && G.have(k)) ? samm(HS, 'HIIEKIVI', 'pane midagi kivile', { kaes: true }) : lahim([vota('beer', 'võta hiiele ohvriand'), vota('berry', 'võta hiiele ohvriand')]),
      hiis: () => { const q = S().quest; if (!q) return SAMM.ohver(); const k = q.k; return k == 'cars' ? autoga('sõida järve') : k == 'roof' ? kuse() : k == 'viht' ? SAMM.vihtS() : k == 'offBerry' ? G.have('berry') ? samm(HS, 'HIIEKIVI', 'pane mustikas kivile', { kaes: true }) : vota('berry') : k == 'offSheep' ? P.sheep ? samm(HS, 'HIIEKIVI', 'mine lambaga kivi juurde', { kaes: true }) : lammas() : k == 'blackout' ? SAMM.blackout() : k == 'grilled' ? G.have('good') ? siin('SÖÖ ÄRA', 'käsi vabaks ja grilli veel', { kaes: true, nupp: 'kasi' }) : liha() : SAMM.seen(); },
      kutsu: () => samm(HS, 'HIIEKIVI', 'vajuta Kutsu Kalevipoeg', { nupp: 1 }),
      kalev: () => { if (!kal.on) return samm(HS, 'HIIEKIVI', 'kutsu Kalevipoeg'); const l = G.relics.filter(r => !kal.got[r.k]); if (!l.length) return { ...oota('Kalevipoeg kasvab', kal.p), jaa: true }; const h = l.find(r => G.have(r.k)); if (h) return samm(kal.p, 'KALEVIPOEG', `anna talle ${h.n}`, { kaes: true }); const m = l.flatMap(r => { const e = loom(r.k); return e ? [e] : []; }); return taiskaed() || lahim(m) || lahim(l.filter(r => !r.took).map(r => samm(r.o.position, r.n.toUpperCase(), r.w[0], { otsi: true }))); },
      planks: () => !kal.on ? samm(HS, 'HIIEKIVI', 'kutsu Kalevipoeg') : P.box == 'plank' ? samm(kal.p, 'KALEVIPOEG', 'anna lauad talle', { kaes: true }) : G.plank.kal ? oota('Kalevipoeg läheb', kal.p) : taiskaed() || samm(G.plank.p, 'LAUAD', G.plank.p.distanceTo(G.plank.home) < 1 ? 'võta lauad maja tagant' : 'võta lauad üles'),
      pickle: () => !G.have('viru') && taiskaed() || loom('viru') || (G.jar.visible ? samm(G.jarP, 'VIRU VÄGEV', 'pudel on metsas, vaata helendavat sammast', { otsi: true }) : G.have('viru') ? samm(TB, 'LAUD', 'pane Vägev lauale', { kaes: true }) : oota('metsa tuleb uus Vägev')),
      vlaud: () => G.have('viru') ? samm(TB, 'LAUD', 'pane Vägev lauale', { kaes: true }) : SAMM.pickle(),
      znero: () => !S().laud.viru ? SAMM.vlaud() : G.have('znero') ? samm(TB, 'LAUD', 'pane pealekas lauale', { kaes: true }) : taiskaed() || loom('znero') || samm(G.znE.p, 'PEALEKAS', 'ülakorrusel magamistoas'),
      zlaud: () => SAMM.znero(),
      kamp: () => !S().laud.viru || !S().laud.znero ? SAMM.zlaud() : G.noPits() ? SAMM.pkoju() : kutsu(),
      laud: () => !G.ready() || G.drinkers() < 4 ? SAMM.kamp() : S().shots >= 5 ? oota('vaata mis nüüd juhtub', TB) : samm(TB, 'LAUD', `tee shot (${S().shots}/5)`),
      calm: () => P.box == 'beer' ? (!['go', 'stun'].includes(thief.st) && hoivatud(thief)) || samm(thief.p, 'POINSS', 'anna kast', { kaes: true }) : G.box.owner || G.box.busy || thief.off ? oota('Poinss on hõivatud', thief.p) : taiskaed() || samm(G.box.p, 'ÕLLEKAST', 'võta kast'),
      sein: () => ['katus', 'swim'].includes(thief.st) ? oota('vaata mis Poinss teeb', thief.p) : anna(thief, 'laua', `anna Laudur (${thief.ld || 0}/3)`),
      habe: () => { if (habe.tub || P.carry == habe) return hoivatud(habe); const w = habe.want, h = w.find(k => k == 'meat' ? G.have('good') || G.have('brown') : G.have(k)); if (h) return hoivatud(habe) || samm(habe.p, 'FARJA', `anna talle ${G.NEED[h]}`, { kaes: true }); return w.includes('berry') ? vota('berry') : w.includes('milk') ? vota('milk') : liha(); },
      euro: () => euro.st == 'sleep' ? samm(euro.p, 'KAK', `magab ${euro.bed}, ärata üles`, { otsi: true }) : euro.st || euro.pk > 0 ? oota('Kak on hõivatud', euro.p) : anna(euro, 'laua', `müü talle Laudur (${euro.n || 0}/5)`),
      laul: () => kerb.sing > 0 ? oota('Kerb laulab', kerb.p) : anna(kerb, 'beer', 'anna talle õlu'),
      bauto: () => tynnis() || (boge.held == 2 ? autoga('sõida Bogega järve') : P.carry == boge ? samm(car.p, 'AUTO', 'pane Boge autokasti', { kaes: true }) : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : sylle(boge, 'võta Boge sülle')),
      blong: () => tynnis() || anna(boge, 'longero', 'anna talle longero'),
      blaud: () => tynnis() || anna(boge, 'laua', 'anna talle Laudur'),
      blamb: () => tynnis() || (P.sheep ? samm(boge.p, 'BOGE', 'anna lammas talle', { kaes: true }) : lammas()),
      btynn: () => P.carry == boge ? samm(TUB, 'TÜNN', 'viska Boge tünni', { kaes: true }) : sylle(boge, 'võta Boge sülle'),
      bmons: () => tynnis() || (boge.st == 'mag' ? anna(boge, 'monster', 'anna talle monsut') : boge.st == 'paku' ? samm(boge.p, 'BOGE', 'võta ka lonks') : boge.st == 'run' ? samm(boge.p, 'BOGE', 'jookse talle järele') : boge.st ? oota('oota mis Boge teeb', boge.p) : samm(boge.p, 'BOGE', 'räägi temaga mitu korda')),
      anaine: () => { const w = guests.find(g => g.o.woman && g.tub); if (w) return P.tub ? { ...oota('tünnipidu käib', TUB), jaa: true } : samm(TUB, 'TÜNN', 'mine ise ka tünni'); if (P.carry?.o.woman) return samm(TUB, 'TÜNN', 'viska naine tünni', { kaes: true }); if (P.carry) return sylle(P.carry); const q = lahim(guests.filter(g => g.o.woman && G.canLift(g)).map(g => samm(g.p, 'NAINE', 'võta sülle'))); return q || oota('naised on hõivatud'); },
      akatus: () => katus(`hoia hoogu ja hüppa järve`, serv),
      bkeris: () => samm(saun, 'SAUN', 'mine sauna ja vaata mis juhtub'),
      b112: () => !S().bp ? samm(G.HOOK, 'PÜKSID', 'telefon on taskus, pane jalga') : !G.wearing.legs ? siin('PÜKSID JALGA', 'vajuta Pane püksid jalga', { nupp: 1 }) : G.koneT() !== undefined ? oota('räägi ära') : siin('HELISTA', 'vajuta Kutsu kiirabi', { nupp: 1 }),
      bpalja: () => G.wearing.legs ? siin('PALAV ON', 'vajuta Võta püksid jalast', { nupp: 1 }) : oota('niigi paljas'),
      barst: () => G.AMB.k != 'ootab' ? oota(G.AMB.k ? 'kiirabi on siin, vaata mis nad teevad' : 'kiirabi on teel') : !G.wearing.legs ? siin('PÜKSID JALGA', 'vajuta Pane püksid jalga, palja arstiga nad ei räägi', { nupp: 1 }) : samm(G.meds[0].p, 'KIIRABI', 'ütle et oled ise arst'),
      prapla: () => G.pitsK() == 4 ? SAMM.pkoju() : P.car ? G.pits.carOpts().length ? siin('RAPLASSE', 'vajuta Sõida Raplasse', { auto: 1 }) : samm(G.SIGN, 'RAPLA SILT', 'sõida sildi juurde ja vajuta Sõida Raplasse', { auto: 1 }) : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : samm(car.p, 'AUTO', 'istu autosse, pitsid on Raplas'),
      pkoju: () => G.pitsK() == 4 ? samm(TB, 'LAUD', 'pane pitsid lauale', { kaes: true }) : SAMM.prapla(),
      jook: () => Object.keys(G.INFO).some(k => G.S.hand == k) ? siin('JOO ÄRA', 'joo ära', { kaes: true, nupp: 'kasi' }) : vota('beer'),
      music: () => lahim(G.W.speakers.map(s => samm(s.pos, 'KÕLAR', 'pane muss käima'))),
      kott: () => { const l = G.HIDE.filter(h => S().t >= h.done), uus = l.filter(h => !h.done), hein = uus.filter(h => h.n == 'heinapallist'); return lahim((hein.length ? hein : uus.length ? uus : l.sort((a, b) => a.done - b.done).slice(0, 1)).map(h => samm(h.p, KOHT[h.n], `otsi spordikotti ${h.n}`, { otsi: true }))) || oota('kohe saab jälle otsida'); },
      nokk: () => lahim(guests.filter(g => !g.o.woman && !g.off && !g.held && !g.fly && !g.tub && !g.burn && !(g.ko > 0)).map(g => samm(g.p, nameOf(g).toUpperCase(), `löö kolm korda, ${nupuga('Löö')}`))),
      suva: () => lahim(guests.filter(g => !g.npc && !g.o.woman && !g.held && !g.fly && !g.tub && !g.burn && !(g.ko > 0)).map(g => samm(g.p, g.alias.toUpperCase(), `löö kolm korda, ${nupuga('Löö')}`))),
      asc: () => thief.askT > 0 ? siin('PRESS X', touch ? 'vajuta Ascend' : 'vajuta X klahvi') : thief.off || !['', 'calm'].includes(thief.st) ? oota('Poinss on hõivatud', thief.p) : !G.lvl() ? anna(thief, 'beer', 'anna talle juua, muidu ta ei räägi') : samm(thief.p, 'POINSS', 'seisa tema juures, ta ütleb varsti press X'),
      tynn: () => P.carry ? samm(TUB, 'TÜNN', 'viska tünni', { kaes: true }) : lahim(guests.filter(G.canLift).map(g => samm(g.p, nameOf(g).toUpperCase(), 'võta sülle ja viska tünni'))),
      lend: () => S().big > 0 ? siin('LENDA', `${nupuga('Hüppa')} ja lenda üle maja`, { kaes: true }) : SAMM.laud(),
      roof: kuse,
      car: () => autoga('sõida järve'),
      vihtS: () => { if (!G.vihtOn()) return G.have('viht') ? siin('VIHT', 'vajuta Vaata kotti ja võta viht', { kaes: true, nupp: 'kasi' }) : taiskaed() || loom('viht') || (G.vihtW.visible ? samm(G.vihtW.position, 'VIHT', 'võta viht ämbrist') : oota('viht on kadunud')); const g = guests.find(g => !g.o.woman && !g.npc && !g.burn && G.inSauna(g.p)); return g ? samm(g.p, 'SAUNAMEES', `vaata talle otsa ja ${nupuga('Löö')}`, { kaes: true }) : oota('saunas pole praegu kedagi', saun); },
      sheep: () => P.sheep ? samm(saun, 'SAUN', 'vii lammas sauna', { kaes: true }) : lammas(),
      blackout: () => G.have('laua') ? siin('JOO', G.S.hand == 'laua' ? `kolm Laudurit minuti jooksul (${S().laudur.length}/3)` : 'vajuta Vaata kotti ja võta Laudur', { kaes: true, nupp: 'kasi' }) : vota('laua'),
      seen: () => G.S.hand == 'seen' ? siin('SÖÖ ÄRA', 'söö ära', { kaes: true, nupp: 'kasi' }) : lahim(G.spin.filter(e => e.k == 'seen' && e.o.visible).map(e => samm(e.p, 'KÄRBSESEEN', 'seened kasvavad metsas', { otsi: true }))) || oota('seened kasvavad tagasi'),
      clothes: () => { const q = lahim(G.items.filter(e => !G.found.has(e.id) && e.holder.visible).map(e => samm(e.holder.position, 'RIIDED', 'riided ja soengud on majas ja õues laiali', { otsi: true }))); return q && q.p.y > 5.5 && !katusel() ? katus('', q.p) : q; },
      liha, lihaj: () => ['good', 'brown', 'burnt', 'wet'].some(G.have) ? lahim(guests.filter((g, i) => !g.off && !g.tub && !g.burn && !g.pt && !g.sh && !(g.ko > 0) && !S().li?.eat.includes(i)).map(g => samm(g.p, nameOf(g).toUpperCase(), `anna talle liha (${S().li?.eat.length || 0}/4)`, { kaes: true }))) : liha(),
      grill: liha,
      lihat: () => { if (G.li.fire > 0) return samm(G.G.pos, 'GRILL PÕLEB', `${nupuga('Kuse')} või kalla õlut peale`); if (!G.G.slots.some(Boolean)) return G.have('raw') ? samm(G.G.pos, 'GRILL', 'pane liha grillile', { kaes: true }) : vota('raw'); return S().hand == 'laua' ? samm(G.G.pos, 'GRILL', 'kalla Laudurit peale, siis kustuta ära', { kaes: true }) : vota('laua', 'võta Laudur ja kalla grillile'); },
      opel: () => {
        const k = G.rp.k; if (k) {
          if (k == 1) return G.have('noor') ? samm(G.SITE, 'NÖÖR', 'pane nöör järve äärde maha', { kaes: true }) : samm(G.ropeO.position, 'NÖÖR', 'võta nöör põllult');
          if (k == 2) return lahim(crew.filter(g => g.rs == 'ootel').map(g => samm(g.p, nameOf(g).toUpperCase(), 'kutsu appi'))) || oota('poisid tulevad', G.SITE);
          if (k == 3) return samm(G.diver().p, nameOf(G.diver()).toUpperCase(), 'räägi temaga');
          if (k == 5) return samm(G.SITE, 'NÖÖR', 'kutsu poisid tõmbama');
          if (k < 8) return oota('vaata mis juhtub', G.SITE);
          return P.car ? samm(G.GOAL, 'LEVEL 2', 'sõida LEVEL 2 poole', { auto: 1 }) : samm(car.p, 'OPEL', 'istu rooli');
        }
        if (S().opel < 2) return oota('keegi tuleb', car.p); const l = crew.filter(g => !g.pt && !g.fly && !g.held); if (l.length) return lahim(l.map(g => samm(g.p, nameOf(g).toUpperCase(), 'kutsu Opelisse'))); if (crew.some(g => g.pt != 'sees')) return samm(car.p, 'OPEL', 'oota poisse auto juures'); return P.car ? samm(jarv, 'JÄRV', 'sõida auto järve', { auto: 1 }) : samm(car.p, 'OPEL', 'istu rooli');
      }
    };
    const ENNE = { ohver: 'leia', vlaud: 'pickle', znero: 'vlaud', zlaud: 'znero', kamp: 'zlaud', laud: 'kamp', hiis: 'ohver', kutsu: 'hiis', kalev: 'kutsu', planks: 'kalev', b112: 'bkeris', bpalja: 'b112', barst: 'bpalja', pkoju: 'prapla', lend: 'laud' };
    function enne(k) { if (D()[k]) return ''; if ((k == 'kamp' || k == 'laud') && G.noPits()) return 'too pitsid Raplast'; if (k == 'lend') return S().big > 0 || D().laud && S().prop ? '' : 'tee viis shotti'; const e = ENNE[k]; return e && !D()[e] && G.tekst(e) || ''; }
    const OMA = ['znero', 'zlaud', 'kamp', 'laud', 'vlaud', 'pkoju', 'lend'], sammOf = k => { let e = k; while (!D()[e] && ENNE[e] && !D()[ENNE[e]] && !OMA.includes(e)) e = ENNE[e]; return SAMM[e]?.() || null; };
    // the buttons of things and of what is in the hand are not there in the car, with someone in the arms or in the tub: that is said first
    const teha = q => { if (!q || q.oota || q.auto) return q; if (P.car) return q.nupp || d2(q) < 5 || tasa(q.p) ? siin('TULE VÄLJA', 'vajuta Tule autost välja', { kaes: true }) : q; if (P.tub) return q.nupp == 'kasi' || q.p === TUB ? q : siin('TÜNN', 'vajuta Tule tünnist välja', { kaes: true }); if (!q.nupp) return q; if (P.sheep) return siin('KÄED TÄIS', 'vajuta Pane lammas maha', { kaes: true }); if (P.carry) return siin('KÄED TÄIS', `pane ${nameOf(P.carry)} maha`, { oota: true }); if (P.box && q.nupp == 'kasi') return siin('KÄED TÄIS', 'vajuta Pane see maha', { kaes: true }); return q; };
    const avatud = () => [...G.MAIN, ...G.SIDE].flatMap(([n, l]) => { const q = l.map(q => q[0]).filter(k => !D()[k]); return n == 'Hiis' || n == 'Viru Vägev' ? q.slice(0, 1) : q; });
    function kiire() {
      if (S().opel || G.rp.k) return 'opel';
      if (G.li.fire > 0) return 'lihat';
      if (G.who == 'boge' && D().bkeris && !D().barst) return !D().b112 ? 'b112' : !D().bpalja ? 'bpalja' : 'barst';
      if (G.pitsK() == 4 && !D().pkoju) return 'pkoju';
    }
    const patsient = () => G.who == 'boge' && D().barst && S().ars && !S().ars.ok && S().ars.g >= 0 && samm(guests[S().ars.g].p, 'HAIGE', 'mine ravi ära');
    SAMM.ravi = () => patsient() || null;
    const joogile = () => {
      if (S().stress <= 80) return null; const kuse = S().urine >= 12, muidu = 'muidu kärvad';
      if (P.car) return siin('STRESS', `vajuta Tule autost välja${kuse ? ' ja kuse' : ''}, ${muidu}`, { kaes: true });
      if (P.sheep || P.carry || P.box) return siin('STRESS', `pane sülest maha, ${muidu}`, { kaes: true });
      const rahvas = G.guests.some(g => !g.off && !g.tub && g.p.distanceTo(P.p) < 2.5); if (kuse && !rahvas) return siin('STRESS', `${touch ? 'hoia Kuse' : 'hoia P'}, ${muidu}`, { kaes: true });
      if (P.tub || G.inSauna(P.p)) return siin('STRESS', 'istu natuke, rahuned maha', { oota: true });
      const joogid = ['beer', 'longero', 'laua'], h = G.S.hand; if (joogid.includes(h)) return siin('STRESS', `joo ära, ${muidu}`, { kaes: true }); if (joogid.some(k => G.have(k))) return siin('STRESS', `vajuta Vaata kotti ja joo, ${muidu}`, { kaes: true });
      const l = [...joogid.map(k => vota(k)).filter(q => q && !q.oota).map(q => [d2(q), { ...q, n: 'STRESS', t: `võta juua, ${muidu}` }]), [d2({ p: saun }) + 8, samm(saun, 'STRESS', `mine sauna rahunema, ${muidu}`)]];
      const [d, q] = l.sort((a, b) => a[0] - b[0])[0]; return kuse && d > 8 ? siin('STRESS', `mine teistest eemale ja kuse ära, ${muidu}`, { oota: true }) : q;
    };
    const vargus = () => !thief.off && ['go', 'start', 'stun'].includes(thief.st) && d2(thief) < 30 && samm(thief.p, 'POINSS', `varastab autot, ${nupuga('Löö')}`, { nupp: 1 });
    // what is gone if one goes for a drink first: the Ascend button and meat that is just ready
    const kohe = () => { if (S().stress >= 93) return null; if (thief.askT > 0 && !D().asc) return SAMM.asc(); const s = ['liha', 'lihaj', 'grill'].includes(S().siht) && G.G.slots.some(s => s && s.t >= 14 && s.t < 40); return s && d2({ p: G.G.pos }) < 8 ? samm(G.G.pos, 'GRILL', 'võta liha grillilt', { kaes: true }) : null; };
    let M = null, viim = '';
    const jaotis = k => G.MAIN.find(c => c[1].some(t => t[0] == k)), hind = (k, jatk) => { const q = sammOf(k), c = jaotis(k); return q && d2(q) + (q.otsi ? 45 : 0) + (q.oota ? 200 : 0) - (q.kaes ? 45 : 0) + (c ? 0 : 12) + (['hiis', 'sein', 'lend', 'clothes', 'blackout', 'bmons', 'nokk', 'suva', 'lihat'].includes(k) ? 30 : 0) - (c && c[0] === jatk ? 60 : 0); };
    const sules = () => { const h = G.S.hand; return h == 'viru' && !D().vlaud ? 'vlaud' : h == 'znero' && !D().zlaud ? 'zlaud' : P.box == 'beer' && !D().calm && G.who != 'vargas' ? 'calm' : P.box == 'plank' && !D().planks ? 'planks' : h && G.relics.some(r => r.k == h) && !D().kalev ? 'kalev' : G.who == 'vargas' && P.carry?.o.woman && !D().anaine ? 'anaine' : ''; };
    let oliKiire = '';
    function vali() {
      const u = kiire() || ''; if (u && u != oliKiire) S().kasi = 0; oliKiire = u; const k = u || !S().kasi && sules(); if (k && (k == 'opel' || !S().kasi)) return k; const q = S().siht; if (q && q != 'opel' && !D()[q] && SAMM[q]) { const s = sammOf(q); if (s && (S().kasi || !s.oota || s.jaa)) return q; } S().kasi = 0; const jatk = q && D()[q] ? jaotis(q)?.[0] : null;
      const l = avatud().map(k => [hind(k, jatk), k]).filter(a => a[0] !== null), h = patsient(); if (h) l.push([d2(h) - 40, 'ravi']); return l.sort((a, b) => a[0] - b[0])[0]?.[1] || '';
    }
    function votta(k) { if (!SAMM[k] || D()[k] && !(k == 'lihat' && G.li.fire > 0)) return; S().siht = k; S().kasi = 1; T = 0; G.fx('pick'); }
    function jargmine() { if (nupp.hidden) return; const l = avatud().filter(k => sammOf(k)); if (!l.length) return; const a = l.filter(k => !sammOf(k).oota), i = a.indexOf(S().siht), sama = (x, y) => y && x.p === y.p && x.t === y.t; if (a.length) votta([...a.slice(i + 1), ...a.slice(0, i + 1)].find(k => !sama(sammOf(k), M)) || a[(i + 1) % a.length]); }
    nupp.addEventListener('click', () => { nupp.blur(); jargmine(); }); addEventListener('keydown', e => { if (e.code == 'KeyV' && !e.repeat && S().mode == 'play') jargmine(); });

    // ---------- the way there: through the doors and up the stairs of the house, around it from outside
    const tasa = p => p.y > 2.6 && p.y < 5.9 && Math.abs(p.z) < 4.6 && p.x > -6.1 && p.x < 8.1 ? 2 : G.inHouse(p) ? 1 : 0, NURK = [[-7.8, -5.8], [7.3, -5.8], [7.3, 5.8], [-7.8, 5.8]];
    const MAJA = [0, 0, 6.1, 4.6], labi = (ax, az, bx, bz, [cx, cz, rx, rz]) => { let t0 = 0, t1 = 1; for (const [a, d, r] of [[ax - cx, bx - ax, rx], [az - cz, bz - az, rz]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(a) > r) return false; continue; } const u = (-r - a) / d, v = (r - a) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } return t0 < t1 - 1e-4; };
    const RIIN = [8.1, 4.7, 2, .12];
    function umber(a, b, alad = [MAJA, RIIN], nurk = NURK) {
      const ees = (x, z, u, v) => alad.some(q => labi(x, z, u, v, q)); if (!ees(a.x, a.z, b.x, b.z)) return []; let parim = [], pl = 1e9;
      for (let i = 0; i < 4; i++) for (const k of [1, 3]) for (let m = 1; m < 4; m++) { const l = [nurk[i], nurk[(i + k) % 4], nurk[(i + k * 2) % 4]].slice(0, m); let x = a.x, z = a.z, s = 0, ok = true; for (const [u, v] of [...l, [b.x, b.z]]) { if (ees(x, z, u, v)) ok = false; s += Math.hypot(u - x, v - z); x = u; z = v; } if (ok && s < pl) { pl = s; parim = l; } }
      return parim.map(([x, z]) => V(x, 0, z));
    }
    const UKS = V(-1, .2, 5.6), punktid = l => l.length > 1 ? l.map(([x, z, y]) => V(x, y ?? .2, z)) : [];
    const ALL = V(-5.05, .2, -3.8), YLAL = V(-.4, 3.2, -3.8), trepil = () => P.p.x > -4.75 && P.p.x < (P.p.y > 2 ? -.3 : -1) && P.p.z < -3.15 && P.p.z > -4.45 && P.p.y < 3.4 && P.p.y > Math.min(3.2, .45 + (P.p.x + 4.6) * .83) - .8 && G.inHouse(P.p);
    const korrus = p => tasa(p) == 2, vesi = (x, z) => G.W.lakeD(x, z) > 0 && G.W.ground(x, z) < -1 && !G.hits(x, -.05, z, .1, .2), puu = (x, z, r) => Math.hypot(x - G.W.bonfire.x, z - G.W.bonfire.z) < .85 + r || G.W.circles.some(c => Math.hypot(x - c.x, z - c.z) < c.r + r), kuiv = q => P.p.y > -.5 && !(G.W.lakeD(q.x, q.z) > 0);
    const kaib = (q, lopp = 0, kaugele = true) => { if (korrus(q) != korrus(P.p) || Math.abs(q.y - P.p.y) > 4) return false; const k = kuiv(q), y = P.p.y + .452, ees = (x, z) => G.hits(x, y, z, P.r, 1.2) || puu(x, z, .28); let x = P.p.x, z = P.p.z; for (let n = 0; n < 120; n++) { const dx = q.x - x, dz = q.z - z, d = Math.hypot(dx, dz); if (d < lopp + .15) return true; const m = Math.min(.1, d) / d, ox = x, oz = z; if (!ees(x + dx * m, z)) x += dx * m; if (!ees(x, z + dz * m)) z += dz * m; if (Math.hypot(x - ox, z - oz) < .03 || k && vesi(x, z)) return false; } return kaugele; };
    const RUUT = .4, tais = new Map();
    function kinni(i, j, y) { const k = `${i},${j},${Math.round(y)}`; let v = tais.get(k); if (v === undefined) tais.set(k, v = !!G.hits(i * RUUT, y + .452, j * RUUT, .31, 1.2) || puu(i * RUUT, j * RUUT, .3)); return v; }
    function ringi(q) {
      const y = P.p.y, k = kuiv(q), sx = Math.round(P.p.x / RUUT), sz = Math.round(P.p.z / RUUT), tx = Math.round(q.x / RUUT), tz = Math.round(q.z / RUUT), h = (i, j) => Math.hypot(i - tx, j - tz), id = (i, j) => (i + 600) * 1200 + j + 600, G0 = new Map([[id(sx, sz), 0]]), tulek = new Map(), lahti = [[h(sx, sz), sx, sz]]; let parim = id(sx, sz), pd = h(sx, sz);
      for (let n = 0; lahti.length && n < 3000; n++) {
        let m = 0; for (let e = 1; e < lahti.length; e++) if (lahti[e][0] < lahti[m][0]) m = e; const [, i, j] = lahti[m]; lahti[m] = lahti[lahti.length - 1]; lahti.pop(); const u = id(i, j), d = h(i, j); if (d < pd) { pd = d; parim = u; } if (d < 2.5) break;
        for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const I = i + a, J = j + b, v = id(I, J), c = G0.get(u) + (a && b ? 1.41 : 1); if (G0.has(v) && G0.get(v) <= c || kinni(I, J, y) || k && vesi(I * RUUT, J * RUUT) || !n && !kaib(V(I * RUUT, y, J * RUUT))) continue; G0.set(v, c); tulek.set(v, u); lahti.push([c + h(I, J), I, J]); }
      }
      const l = []; for (let v = parim; tulek.has(v); v = tulek.get(v)) l.unshift(V((Math.floor(v / 1200) - 600) * RUUT, y, (v % 1200 - 600) * RUUT));
      return l;
    }
    const AED = [-23, -3.5, 7.1, 6.6], NURGAD = [[-31, -11], [-15, -11], [-15, 4], [-31, 4]], VALJA = V(-15, 0, -3.5), SISSE = V(-17, 0, -3.5), aias = p => p.x > -30 && p.x < -16 && p.z > -10 && p.z < 3;
    const aed = (a, b) => aias(a) && aias(b) ? [] : aias(a) ? [SISSE, VALJA, ...umber(VALJA, b, [AED], NURGAD)] : aias(b) ? [...umber(a, VALJA, [AED], NURGAD), VALJA, SISSE] : umber(a, b, [AED], NURGAD);
    function rada(o, q) { const a = tasa(o), b = tasa(q); return !a && !b ? katusel() ? [] : umber(o, q) : !a ? [...umber(o, UKS), UKS, ...punktid(G.route(UKS, q))] : !b ? [...punktid(G.route(o, UKS)), UKS, ...umber(UKS, q)] : punktid(G.route(o, q)); }
    let kava = null, maha = null;
    const kaugel = p => Math.hypot(p.x - P.p.x, p.z - P.p.z);
    function plaan(q) {
      const yles = tasa(q) == 2, l = trepil() ? yles ? [YLAL, ...rada(YLAL, q)] : [ALL, ...rada(ALL, q)] : rada(P.p, q); l.push(q);
      if (!trepil()) {
        for (let i = 0, a = P.p; i < l.length; a = l[i++]) if (!tasa(a) && !tasa(l[i])) { const v = aed(a, l[i]); l.splice(i, 0, ...v); i += v.length; }
        for (let i = Math.min(l.length - 1, 7); i > 0; i--) if (kaib(l[i], i == l.length - 1 ? .8 : 0, false)) { l.splice(0, i); break; }
        if (korrus(l[0]) == korrus(P.p) && !kaib(l[0], l.length == 1 ? .8 : 0)) l.unshift(...ringi(l[0]));
      }
      if (P.car) { const dx = l[0].x - P.p.x, dz = l[0].z - P.p.z, L = Math.hypot(dx, dz) || 1, pool = c => ((c.x - P.p.x) * dz - (c.z - P.p.z) * dx) / L, ees = G.W.circles.find(c => { const t = (c.x - P.p.x) * dx + (c.z - P.p.z) * dz; return t > 0 && t < L * L && Math.abs(pool(c)) < c.r + 1.2; }); if (ees) { const m = (Math.sign(pool(ees)) || 1) * (ees.r + 2) / L; l.unshift(V(ees.x - dz * m, P.p.y, ees.z + dx * m)); } }
      return l;
    }
    function tee(q) {
      if ((q === redel || q.y > 5.5) && !katusel() && Math.abs(P.p.z) < (P.lad ? 1 : .5) && P.p.x > -8.2 && P.p.x < -5.5) return [V(-4.5, 0, 0), kaugel(redel)];
      if (maha !== null) { if (P.ground || P.swim) maha = null; else if (!P.lad) { kava = null; return [V(maha, P.p.y, P.p.z + 2), kaugel(q)]; } }
      if (alla(q)) { kava = null; const x = P.p.x < 0 ? -5.8 : 5.8, serval = Math.abs(P.p.x + (x - P.p.x) * (5.3 - P.p.z) / (6.5 - P.p.z)) >= 4.6; const v = Math.max(-5.8, Math.min(9.5, P.p.x)); maha = veranda() ? v > -5.3 && v < -1.9 ? -1.4 : v : x; return [veranda() ? V(v > -5.3 && v < -1.9 ? -1.4 : v, P.p.y, 9.8) : serval ? V(x, P.p.y, 6.5) : V(x, P.p.y, Math.min(P.p.z, 2)), kaugel(q)]; }
      if (!kava || kava.q.distanceTo(q) > 1 || kaugel(kava.viim) > 3 || kaugel(kava.l[0]) > kava.d + 2 || kaugel(kava.algus) > .15 && !trepil() && !kaib(kava.l[0], kava.l.length == 1 ? .8 : 0)) kava = { q: q.clone(), l: plaan(q), d: 1e9, algus: P.p.clone(), viim: P.p.clone() };
      kava.viim.copy(P.p);
      const l = kava.l; l[l.length - 1] = q;
      while (l.length > 1 && (P.car ? kaugel(l[0]) < 2.5 : Math.abs(l[0].y - P.p.y) < 1.2 && (kaugel(l[0]) < .3 || kaugel(l[0]) < .9 && !trepil() && kaib(l[1])) || !trepil() && kaib(l[1], 0, false))) { l.shift(); kava.d = 1e9; }
      kava.d = Math.min(kava.d, kaugel(l[0]));
      let d = 0, x = P.p.x, z = P.p.z; for (const p of l) { d += Math.hypot(p.x - x, p.z - z); x = p.x; z = p.z; }
      return [l[0], d];
    }

    const ulatus = p => p === redel ? 0 : p === TUB ? 2.8 : p === TB ? 2.6 : p === HS ? 2.6 : p === kal.p ? 2.8 : p === G.G.pos || p === car.p || p === G.SITE ? 2 : G.HIDE.find(h => h.p === p)?.r || (G.items.some(e => e.holder.position === p) ? 1.7 : 1.5);
    let nurk = 0, T = 0, otsiT = 0, vanaK = '', eelmine = null, vana = null;
    function tick(dt) {
      if (S().mode != 'play' || G.pits.on || S().inv) { nupp.hidden = true; return; }
      if ((T -= dt) < 0) { T = .4; const k = vali(); if (k != S().siht) { S().siht = k; G.drawTodo(); } const q = k == 'opel' || k && !D()[k] || k == 'lihat' && G.li.fire > 0 ? sammOf(k) : null; M = G.li.fire > 0 && sammOf('lihat') || kohe() || joogile() || teha(vargus() || G.mainDone() && patsient() || q); const v = k + (k == 'kalev' ? q?.n : ''); if (v != vanaK) { vanaK = v; otsiT = 0; G.drawTodo(); } }
      const q = M; eelmine = q?.p; nupp.hidden = !q; if (!q) return;
      const otsib = q.otsi && (otsiT += dt) < 40; if (!vana || vana.p !== q.p || (vana.t -= dt) < 0 || Math.hypot(P.p.x - vana.x, P.p.z - vana.z) > .2) vana = { p: q.p, x: P.p.x, z: P.p.z, t: .2, r: tee(q.p) }; const [n, l] = vana.r, siin = q.p === P.p || !alla(q.p) && l < ulatus(q.p) && Math.abs(q.p.y - P.p.y) < 2.2;
      const a = otsib || q.oota ? 0 : siin && q.vaata ? wrap(cv.yaw - Math.atan2(q.vaata.x - P.p.x, q.vaata.z - P.p.z)) : siin ? Math.PI : wrap(cv.yaw - Math.atan2(n.x - P.p.x, n.z - P.p.z)); nurk += wrap(a - nurk) * Math.min(1, dt * 10); nool.style.transform = `rotate(${nurk.toFixed(2)}rad)`; nupp.classList.toggle('otsi', !!(otsib || q.oota));
      const u = tasa(q.p), a0 = tasa(P.p), trepp = siin || otsib || q.oota ? '' : alla(q.p) ? ' ↓ katuselt' : q.p.y > 5 && P.p.y < 5 ? ' ↑ redelist' : u == 2 && a0 != 2 ? ' ↑ trepist' : a0 == 2 && u != 2 ? ' ↓ trepist' : '';
      const h = `<b>${q.n}<em>${otsib ? 'otsi' : siin ? q.oota ? '' : 'siin' : `${Math.round(l)} m`}${trepp}</em>${touch ? '' : ' <kbd>V</kbd>'}</b><small>${q.t}</small>`; if (h !== viim) txt.innerHTML = viim = h;
    }
    return { tick, votta, jargmine, enne, sammOf, teha, tee };
  }
};
