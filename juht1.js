// Level 1, guidance: the arrow to the next step of a task (#suund, tap it for another one) and what is needed first. Looks and behaves like the one of level 3.
// S.siht: id of the task the arrow leads to, S.kasi: 1 when the player picked it himself. A step is { p: where, n: name, t: what to do there, otsi: has to be searched, oota: nothing to do but wait, kaes: it uses what is already with you }
const Juht1 = {
  make(G) {
    const { P, cv, V, car, habe, euro, thief, kerb, boge, crew, guests, TB, TUB, HS, kal, touch } = G, $ = i => document.getElementById(i), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), S = () => G.S, D = () => G.S.done;
    const st = document.createElement('style'); st.textContent = `#suund{position:fixed;left:50%;top:10px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;pointer-events:auto;border:0;border-radius:22px;background:#2b2018d9;color:#fff6df;padding:5px 15px 5px 10px;min-height:46px;max-width:340px;text-align:left;text-shadow:none;z-index:3}#suund i{flex:none;width:26px;height:30px;background:#ffd23f;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%)}#suund.otsi i{clip-path:circle(36%)}#suund span{overflow:hidden}#suund b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 17px/1.15 "Lilita One","Arial Black",sans-serif;color:#ffd23f}#suund em{font-style:normal;color:#fff6df;margin-left:7px}#suund small{display:block;font-size:13px;line-height:1.2;max-height:2.4em;overflow:hidden}#suund kbd{margin:0 0 0 7px;background:#fff6df;color:#241a12;padding:0 5px}
body:has(#suund:not([hidden])) #party{top:68px}#todoBox p[data-q]{pointer-events:auto;cursor:pointer;touch-action:manipulation}#todoBox p.siht{background:#ffd23f;border-radius:4px;margin:1px -5px;padding:0 5px;font-weight:700}#todoBox p.siht::before{content:"➤ "}#todoBox p i{font-style:normal;opacity:.7;font-size:.85em}
@media(max-width:700px) and (orientation:portrait){#suund{left:10px;top:138px;transform:none;max-width:calc(100vw - 158px)}body:has(#suund:not([hidden])) #toasts{top:196px!important}body:has(#suund:not([hidden])) #party{top:190px}body:has(#suund:not([hidden])) .hud#jook{top:264px}}
@media(orientation:landscape) and (max-height:500px){.touch #suund{top:64px;max-width:226px}body:has(#suund:not([hidden])) .hud#party{top:8px}.touch:has(#suund:not([hidden])) #kainus,.touch:has(#suund:not([hidden])) #party:not([hidden])~#kainus{top:262px}.touch #todo.open~#suund{display:none}}`; document.head.append(st);
    const nupp = document.createElement('button'); nupp.id = 'suund'; nupp.className = 'hud'; nupp.hidden = true; nupp.innerHTML = '<i></i><span></span>'; document.body.append(nupp); const nool = nupp.firstChild, txt = nupp.lastChild;

    const N = k => G.ITEM[k].toUpperCase(), samm = (p, n, t, q) => ({ p, n, t, ...q }), siin = (n, t, q) => samm(P.p, n, t, q), oota = (t, p) => samm(p || P.p, 'OOTA', t, { oota: true });
    const d2 = q => Math.hypot(q.p.x - P.p.x, q.p.z - P.p.z), lahim = l => l.filter(Boolean).sort((a, b) => d2(a) - d2(b))[0] || null, nupuga = k => touch ? `vajuta ${k}` : k == 'Kuse' ? 'hoia P' : k == 'Löö' ? 'klõpsa' : k == 'Hüppa' ? 'hoia Space' : `vajuta ${k}`;
    const lake = V(8.6, 0, 12), serv = V(6.4, 6, 1.5), redel = V(-7.4, 0, 0), saun = V(3, .25, -2.6), jarv = V(12, 0, 20);
    const nameOf = g => G.NAME.get(g) || g.alias;
    const lammas = () => lahim(G.flock.filter(s => !s.by && s.state != 'fly').map(s => samm(s.p, 'LAMMAS', 'võta lammas sülle')));
    function vota(k, t) {
      if (G.have(k)) return null; if (!G.canGet()) return siin('KÄED TÄIS', `pane asi käest maha${touch ? '' : ' (C)'}`, { oota: true });
      if (k == 'milk' && !G.loose.some(e => e.k == 'milk')) { if (P.sheep) return siin('LÜPSA', 'vajuta Lüpsa lammast', { kaes: true }); const q = lammas(); return q && { ...q, t: 'võta sülle ja lüpsa' }; }
      const s = G.stock[k == 'raw' ? 'meat' : k]; return lahim([...G.loose.filter(e => e.k == k).map(e => samm(e.p, N(k), t || 'võta üles')), ...G.spin.filter(e => e.k == k && e.o.visible).map(e => samm(e.p, N(k), t || 'võta kaasa')), s > 0 && samm(G.F.pos, 'KÜLMIK', G.F.open ? `võta ${G.ITEM[k]}` : `tee külmik lahti, seal on ${G.ITEM[k]}`), k == 'monster' && G.carCan.visible && !car.gone && !car.sink && samm(car.p, 'AUTO KORV', 'võta Monster')]) || oota(`${G.ITEM[k]} on otsas, külmik täitub`, G.F.pos);
    }
    const anna = (g, k, t) => G.have(k) ? samm(g.p, nameOf(g).toUpperCase(), t, { kaes: true }) : vota(k);
    function liha() {
      const s = G.G.slots.filter(Boolean).sort((a, b) => b.t - a.t)[0]; if (s) return s.t < 14 ? oota(`liha küpseb, veel ${Math.ceil(14 - s.t)} s`, G.G.pos) : samm(G.G.pos, 'GRILL', s.t < 40 ? 'võta liha grillilt' : 'see on juba süsi, võta ära', { kaes: true });
      return G.have('raw') ? samm(G.G.pos, 'GRILL', 'pane liha grillile', { kaes: true }) : vota('raw');
    }
    const katus = (t, p) => G.onRoof() ? samm(p, 'KATUSE SERV', t) : samm(redel, 'REDEL', 'redelist katusele');
    const kuse = () => S().urine < 8 ? [...Object.keys(G.INFO)].some(k => G.have(k)) ? siin('JOO', 'joo enne, kusi on otsas', { kaes: true }) : vota('beer', 'joo enne, kusi on otsas') : katus(`${nupuga('Kuse')}, sihi järve`, serv);
    const autoga = t => P.car ? samm(jarv, 'TIIK', t) : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : samm(car.p, 'AUTO', 'istu autosse');
    const sylle = (g, t) => P.carry ? siin('KÄED TÄIS', `pane ${P.carry.alias} maha`, { oota: true }) : G.canLift(g) ? samm(g.p, nameOf(g).toUpperCase(), t) : oota(`${nameOf(g)} on hõivatud`, g.p);
    function kutsu() {
      if (crew.some(g => g.pt == 'follow')) return samm(TB, 'LAUD', `mine laua juurde, poiss tuleb järele (${G.drinkers()}/4)`);
      const t = `ütle Shot o clock (lauas ${G.drinkers()}/4)`; return lahim(crew.filter(g => !g.pt && ['', 'calm'].includes(g.st) && !(g.ko > 0) && !(g.pk > 0) && !g.held && !g.burn).map(g => samm(g.p, nameOf(g).toUpperCase(), t))) || lahim(G.EXTRA.filter(G.fine).map(g => samm(g.p, g.alias.toUpperCase(), t))) || oota('keegi pole praegu vaba', TB);
    }
    const loom = k => lahim(G.loose.filter(e => e.k == k).map(e => samm(e.p, N(k), 'võta üles')));
    const SAMM = {
      leia: () => samm(HS, 'HIIS', 'rada läheb maja tagant metsa'),
      ohver: () => P.sheep || Object.keys(G.ITEM).some(k => !['noor', 'viht', 'viru', 'znero'].includes(k) && !G.relics.some(r => r.k == k) && G.have(k)) ? samm(HS, 'HIIEKIVI', 'pane midagi kivile', { kaes: true }) : lahim([vota('beer', 'võta hiiele ohvriand'), vota('berry', 'võta hiiele ohvriand')]),
      hiis: () => { const q = S().quest; if (!q) return SAMM.ohver(); const k = q.k; return k == 'cars' ? autoga('sõida järve') : k == 'roof' ? kuse() : k == 'viht' ? SAMM.vihtS() : k == 'offBerry' ? G.have('berry') ? samm(HS, 'HIIEKIVI', 'pane mustikas kivile', { kaes: true }) : vota('berry') : k == 'offSheep' ? P.sheep ? samm(HS, 'HIIEKIVI', 'mine lambaga kivi juurde', { kaes: true }) : lammas() : k == 'blackout' ? SAMM.blackout() : k == 'grilled' ? G.have('good') ? siin('SÖÖ ÄRA', 'käsi vabaks ja grilli veel', { kaes: true }) : liha() : SAMM.seen(); },
      kutsu: () => samm(HS, 'HIIEKIVI', 'vajuta Kutsu Kalevipoeg'),
      kalev: () => { if (!kal.on) return samm(HS, 'HIIEKIVI', 'kutsu Kalevipoeg'); const l = G.relics.filter(r => !kal.got[r.k]); if (!l.length) return oota('Kalevipoeg kasvab', kal.p); const h = l.find(r => G.have(r.k)); if (h) return samm(kal.p, 'KALEVIPOEG', `anna talle ${h.n}`, { kaes: true }); const m = l.flatMap(r => { const e = loom(r.k); return e ? [e] : []; }); return lahim(m) || lahim(l.filter(r => !r.took).map(r => samm(r.o.position, r.n.toUpperCase(), r.w[0], { otsi: true }))); },
      planks: () => !kal.on ? samm(HS, 'HIIEKIVI', 'kutsu Kalevipoeg') : P.box == 'plank' ? samm(kal.p, 'KALEVIPOEG', 'anna lauad talle', { kaes: true }) : G.plank.kal ? oota('Kalevipoeg läheb', kal.p) : samm(G.plank.p, 'LAUAD', 'võta lauad maja tagant'),
      pickle: () => loom('viru') || (G.jar.visible ? samm(G.jarP, 'VIRU VÄGEV', 'pudel on metsas, vaata helendavat sammast', { otsi: true }) : G.have('viru') ? samm(TB, 'LAUD', 'pane Vägev lauale', { kaes: true }) : oota('metsa tuleb uus Vägev')),
      vlaud: () => G.have('viru') ? samm(TB, 'LAUD', 'pane Vägev lauale', { kaes: true }) : SAMM.pickle(),
      znero: () => !S().laud.viru ? SAMM.vlaud() : G.have('znero') ? samm(TB, 'LAUD', 'pane pealekas lauale', { kaes: true }) : loom('znero') || samm(G.znE.p, 'PEALEKAS', 'ülakorrusel magamistoas'),
      zlaud: () => SAMM.znero(),
      kamp: () => !S().laud.viru || !S().laud.znero ? SAMM.zlaud() : G.noPits() ? SAMM.pkoju() : kutsu(),
      laud: () => !G.ready() || G.drinkers() < 4 ? SAMM.kamp() : S().shots >= 5 ? oota('vaata mis nüüd juhtub', TB) : samm(TB, 'LAUD', `tee shot (${S().shots}/5)`),
      calm: () => P.box == 'beer' ? samm(thief.p, 'POINSS', 'anna kast', { kaes: true }) : G.box.owner || G.box.busy || thief.off ? oota('Poinss on hõivatud', thief.p) : samm(G.box.p, 'ÕLLEKAST', 'võta kast'),
      sein: () => ['katus', 'swim'].includes(thief.st) ? oota('vaata mis Poinss teeb', thief.p) : anna(thief, 'laua', `anna Laudur (${thief.ld || 0}/3)`),
      habe: () => { const w = habe.want, h = w.find(k => k == 'meat' ? G.have('good') || G.have('brown') : G.have(k)); if (h) return samm(habe.p, 'FARJA', `anna talle ${G.NEED[h]}`, { kaes: true }); return w.includes('berry') ? vota('berry') : w.includes('milk') ? vota('milk') : liha(); },
      euro: () => euro.st == 'sleep' ? samm(euro.p, 'KAK', `magab ${euro.bed}, ärata üles`, { otsi: true }) : euro.st || euro.pk > 0 ? oota('Kak on hõivatud', euro.p) : anna(euro, 'laua', `müü talle Laudur (${euro.n || 0}/5)`),
      laul: () => kerb.sing > 0 ? oota('Kerb laulab', kerb.p) : anna(kerb, 'beer', 'anna talle õlu'),
      bauto: () => boge.held == 2 ? autoga('sõida Bogega järve') : P.carry == boge ? samm(car.p, 'AUTO', 'pane Boge autokasti', { kaes: true }) : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : sylle(boge, 'võta Boge sülle'),
      blong: () => anna(boge, 'longero', 'anna talle longero'),
      blaud: () => anna(boge, 'laua', 'anna talle Laudur'),
      blamb: () => P.sheep ? samm(boge.p, 'BOGE', 'anna lammas talle', { kaes: true }) : lammas(),
      btynn: () => P.carry == boge ? samm(TUB, 'TÜNN', 'viska Boge tünni', { kaes: true }) : sylle(boge, 'võta Boge sülle'),
      bmons: () => boge.st == 'mag' ? anna(boge, 'monster', 'anna talle monsut') : boge.st == 'paku' ? samm(boge.p, 'BOGE', 'võta ka lonks') : boge.st == 'run' ? samm(boge.p, 'BOGE', 'jookse talle järele') : boge.st ? oota('oota mis Boge teeb', boge.p) : samm(boge.p, 'BOGE', 'räägi temaga mitu korda'),
      anaine: () => { const w = guests.find(g => g.o.woman && g.tub); if (w) return P.tub ? oota('tünnipidu käib', TUB) : samm(TUB, 'TÜNN', 'mine ise ka tünni'); if (P.carry?.o.woman) return samm(TUB, 'TÜNN', 'viska naine tünni', { kaes: true }); if (P.carry) return sylle(P.carry); const q = lahim(guests.filter(g => g.o.woman && G.canLift(g)).map(g => samm(g.p, 'NAINE', 'võta sülle'))); return q || oota('naised on hõivatud'); },
      akatus: () => katus(`hoia hoogu ja hüppa järve`, serv),
      bkeris: () => samm(saun, 'SAUN', 'mine sauna ja vaata mis juhtub'),
      b112: () => !G.wearing.legs ? S().bp ? siin('PÜKSID JALGA', 'vajuta Pane püksid jalga') : samm(G.HOOK, 'PÜKSID', 'telefon on taskus, pane jalga') : G.koneT() !== undefined ? oota('räägi ära') : siin('HELISTA', 'vajuta Kutsu kiirabi'),
      bpalja: () => G.wearing.legs ? siin('PALAV ON', 'vajuta Võta püksid jalast') : oota('niigi paljas'),
      barst: () => G.AMB.k != 'ootab' ? oota(G.AMB.k ? 'kiirabi on siin, vaata mis nad teevad' : 'kiirabi on teel') : !G.wearing.legs ? siin('PÜKSID JALGA', 'palja arstiga nad ei räägi') : samm(G.meds[0].p, 'KIIRABI', 'ütle et oled ise arst'),
      prapla: () => G.pitsK() == 4 ? SAMM.pkoju() : P.car ? G.pits.carOpts().length ? siin('RAPLASSE', 'vajuta Sõida Raplasse') : samm(G.SIGN, 'RAPLA SILT', 'sõida sildi juurde ja vajuta Sõida Raplasse') : car.gone > 0 || car.sink > 0 || car.npc ? oota('autot pole praegu') : samm(car.p, 'AUTO', 'istu autosse, pitsid on Raplas'),
      pkoju: () => G.pitsK() == 4 ? samm(TB, 'LAUD', 'pane pitsid lauale', { kaes: true }) : SAMM.prapla(),
      jook: () => Object.keys(G.INFO).some(k => G.S.hand == k) ? siin('JOO ÄRA', 'vajuta Joo', { kaes: true }) : vota('beer'),
      music: () => lahim(G.W.speakers.map(s => samm(s.pos, 'KÕLAR', 'pane muss käima'))),
      kott: () => { const l = G.HIDE.filter(h => S().t >= h.done), hein = l.filter(h => h.n == 'heinapallist'); return lahim((hein.length ? hein : l).map(h => samm(h.p, 'HEINAPALL', 'otsi spordikotti, vaata heinapallidest', { otsi: true }))) || oota('kohe saab jälle otsida'); },
      nokk: () => lahim(guests.filter(g => !g.o.woman && !g.off && !g.held && !g.fly && !g.tub && !g.burn && !(g.ko > 0)).map(g => samm(g.p, nameOf(g).toUpperCase(), `löö kolm korda, ${nupuga('Löö')}`))),
      suva: () => lahim(guests.filter(g => !g.npc && !g.o.woman && !g.held && !g.fly && !g.tub && !g.burn && !(g.ko > 0)).map(g => samm(g.p, g.alias.toUpperCase(), `löö kolm korda, ${nupuga('Löö')}`))),
      asc: () => thief.askT > 0 ? siin('PRESS X', touch ? 'vajuta X' : 'vajuta X klahvi') : thief.off || !['', 'calm'].includes(thief.st) ? oota('Poinss on hõivatud', thief.p) : !G.lvl() ? anna(thief, 'beer', 'anna talle juua') : samm(thief.p, 'POINSS', 'seisa tema juures, kuni ta ütleb midagi'),
      tynn: () => P.carry ? samm(TUB, 'TÜNN', 'viska tünni', { kaes: true }) : lahim(guests.filter(G.canLift).map(g => samm(g.p, nameOf(g).toUpperCase(), 'võta sülle ja viska tünni'))),
      lend: () => S().big > 0 ? siin('LENDA', `${nupuga('Hüppa')} ja lenda üle maja`, { kaes: true }) : SAMM.laud(),
      roof: kuse,
      car: () => autoga('sõida järve'),
      vihtS: () => { if (!G.vihtOn()) return G.have('viht') ? siin('VIHT', 'võta viht kotist kätte', { kaes: true }) : loom('viht') || (G.vihtW.visible ? samm(G.vihtW.position, 'VIHT', 'võta viht ämbrist') : oota('viht on kadunud')); const g = guests.find(g => !g.o.woman && !g.npc && !g.burn && G.inSauna(g.p)); return g ? samm(g.p, 'SAUNAMEES', `vihtle teda, ${nupuga('Löö')}`, { kaes: true }) : oota('saunas pole praegu kedagi', saun); },
      sheep: () => P.sheep ? samm(saun, 'SAUN', 'vii lammas sauna', { kaes: true }) : lammas(),
      blackout: () => G.have('laua') ? siin('JOO', `kolm Laudurit minuti jooksul (${S().laudur.length}/3)`, { kaes: true }) : vota('laua'),
      seen: () => G.S.hand == 'seen' ? siin('SÖÖ ÄRA', 'vajuta Söö', { kaes: true }) : lahim(G.spin.filter(e => e.k == 'seen' && e.o.visible).map(e => samm(e.p, 'KÄRBSESEEN', 'seened kasvavad metsas', { otsi: true }))) || oota('seened kasvavad tagasi'),
      clothes: () => lahim(G.items.filter(e => !G.found.has(e.id) && e.holder.visible).map(e => samm(e.holder.position, 'RIIDED', 'riided ja soengud on majas ja õues laiali', { otsi: true }))),
      liha, lihaj: () => ['good', 'brown', 'burnt', 'wet'].some(G.have) ? lahim(guests.filter((g, i) => !g.off && !g.tub && !g.burn && !g.pt && !g.sh && !(g.ko > 0) && !S().li?.eat.includes(i)).map(g => samm(g.p, nameOf(g).toUpperCase(), `anna talle liha (${S().li?.eat.length || 0}/4)`, { kaes: true }))) : liha(),
      grill: liha,
      lihat: () => { if (G.li.fire > 0) return samm(G.G.pos, 'GRILL PÕLEB', `${nupuga('Kuse')} või kalla õlut peale`); if (!G.G.slots.some(Boolean)) return G.have('raw') ? samm(G.G.pos, 'GRILL', 'pane liha grillile', { kaes: true }) : vota('raw'); return S().hand == 'laua' ? samm(G.G.pos, 'GRILL', 'kalla Laudurit peale', { kaes: true }) : vota('laua', 'võta Laudur ja kalla grillile'); },
      opel: () => {
        const k = G.rp.k; if (k) {
          if (k == 1) return G.have('noor') ? samm(G.SITE, 'NÖÖR', 'pane nöör järve äärde maha', { kaes: true }) : samm(G.ropeO.position, 'NÖÖR', 'võta nöör põllult');
          if (k == 2) return lahim(crew.filter(g => g.rs == 'ootel').map(g => samm(g.p, nameOf(g).toUpperCase(), 'kutsu appi'))) || oota('poisid tulevad', G.SITE);
          if (k == 3) return samm(G.diver().p, nameOf(G.diver()).toUpperCase(), 'räägi temaga');
          if (k == 5) return samm(G.SITE, 'NÖÖR', 'kutsu poisid tõmbama');
          if (k < 8) return oota('vaata mis juhtub', G.SITE);
          return P.car ? samm(G.GOAL, 'LEVEL 2', 'sõida LEVEL 2 poole') : samm(car.p, 'OPEL', 'istu rooli');
        }
        if (S().opel < 2) return oota('keegi tuleb', car.p); const l = crew.filter(g => !g.pt && !g.fly && !g.held); if (l.length) return lahim(l.map(g => samm(g.p, nameOf(g).toUpperCase(), 'kutsu Opelisse'))); if (crew.some(g => g.pt != 'sees')) return samm(car.p, 'OPEL', 'oota poisse auto juures'); return P.car ? samm(jarv, 'JÄRV', 'sõida auto järve') : samm(car.p, 'OPEL', 'istu rooli');
      }
    };
    // what has to be done before: the task that is in the way
    const ENNE = { ohver: 'leia', vlaud: 'pickle', znero: 'vlaud', zlaud: 'znero', kamp: 'zlaud', laud: 'kamp', hiis: 'ohver', kutsu: 'hiis', kalev: 'kutsu', planks: 'kalev', b112: 'bkeris', bpalja: 'b112', barst: 'bpalja', pkoju: 'prapla', lend: 'laud' };
    function enne(k) { if (D()[k]) return ''; if ((k == 'kamp' || k == 'laud') && G.noPits()) return 'too pitsid Raplast'; if (k == 'lend') return S().big > 0 || D().laud && S().prop ? '' : 'tee viis shotti'; const e = ENNE[k]; return e && !D()[e] && G.tekst(e) || ''; }
    const sammOf = k => { const e = !D()[k] && ENNE[k] && !D()[ENNE[k]] && k != 'lend' && !['znero', 'zlaud', 'kamp', 'laud', 'vlaud', 'pkoju'].includes(k) ? ENNE[k] : k; return SAMM[e]?.() || null; };
    const avatud = () => [...G.MAIN, ...G.SIDE].flatMap(([n, l]) => { const q = l.map(q => q[0]).filter(k => !D()[k]); return n == 'Hiis' || n == 'Viru Vägev' ? q.slice(0, 1) : q; });
    // things that cannot wait
    function kiire() {
      if (S().opel || G.rp.k) return 'opel';
      if (G.li.fire > 0) return 'lihat';
      if (G.who == 'boge' && D().bkeris && !D().barst) return !D().b112 ? 'b112' : !D().bpalja ? 'bpalja' : 'barst';
      if (G.pitsK() == 4 && !D().pkoju) return 'pkoju';
    }
    const patsient = () => G.who == 'boge' && D().barst && S().ars && !S().ars.ok && S().ars.g >= 0 && samm(guests[S().ars.g].p, 'HAIGE', 'mine ravi ära');
    SAMM.ravi = () => patsient() || null;
    // a drink before the stress kills
    const joogile = () => { if (S().stress <= 85) return null; if (G.S.hand == 'beer' || G.S.hand == 'longero') return siin('STRESS', 'joo ära, muidu kärvad', { kaes: true }); const q = lahim([vota('beer'), vota('longero')].filter(q => q && !q.oota)); return q && { ...q, n: 'STRESS', t: 'võta juua, muidu kärvad' }; };
    let M = null, viim = '';
    const jaotis = k => G.MAIN.find(c => c[1].some(t => t[0] == k)), hind = (k, jatk) => { const q = sammOf(k), c = jaotis(k); return q && d2(q) + (q.otsi ? 45 : 0) + (q.oota ? 200 : 0) - (q.kaes ? 45 : 0) + (c ? 0 : 12) + (['hiis', 'sein', 'lend', 'clothes', 'blackout', 'bmons'].includes(k) ? 30 : 0) - (c && c[0] === jatk ? 60 : 0); };
    const sules = () => { const h = G.S.hand; return h == 'viru' && !D().vlaud ? 'vlaud' : h == 'znero' && !D().zlaud ? 'zlaud' : P.box == 'beer' && !D().calm && G.who != 'vargas' ? 'calm' : P.box == 'plank' && !D().planks ? 'planks' : h && G.relics.some(r => r.k == h) && !D().kalev ? 'kalev' : G.who == 'vargas' && P.carry?.o.woman && !D().anaine ? 'anaine' : ''; };
    function vali() {
      const k = kiire() || !S().kasi && sules(); if (k && (k == 'opel' || !S().kasi)) return k; const q = S().siht; if (q && q != 'opel' && !D()[q] && SAMM[q]) { const s = sammOf(q); if (s && (S().kasi || !s.oota)) return q; } S().kasi = 0; const jatk = q && D()[q] ? jaotis(q)?.[0] : null;
      const l = avatud().map(k => [hind(k, jatk), k]).filter(a => a[0] !== null), h = patsient(); if (h) l.push([d2(h) - 40, 'ravi']); return l.sort((a, b) => a[0] - b[0])[0]?.[1] || '';
    }
    function votta(k) { if (!SAMM[k] || D()[k] && !(k == 'lihat' && G.li.fire > 0)) return; S().siht = k; S().kasi = 1; T = 0; G.fx('pick'); }
    function jargmine() { if (nupp.hidden) return; const l = avatud().filter(k => sammOf(k)); if (!l.length) return; const a = [...l.filter(k => !sammOf(k).oota)]; if (a.length) votta(a[(a.indexOf(S().siht) + 1) % a.length]); }
    nupp.addEventListener('click', () => { nupp.blur(); jargmine(); }); addEventListener('keydown', e => { if (e.code == 'KeyV' && !e.repeat && S().mode == 'play') jargmine(); });

    // ---------- the way there: through the doors and up the stairs of the house, around it from outside
    const tasa = p => p.y > 2.6 && p.y < 5.9 && Math.abs(p.z) < 4.6 && p.x > -6.1 && p.x < 8.1 ? 2 : G.inHouse(p) ? 1 : 0, NURK = [[-7.8, -5.8], [7.3, -5.8], [7.3, 5.8], [-7.8, 5.8]];
    const labi = (ax, az, bx, bz) => { let t0 = 0, t1 = 1; for (const [a, d, r] of [[ax, bx - ax, 6.1], [az, bz - az, 4.6]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(a) > r) return false; continue; } const u = (-r - a) / d, v = (r - a) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } return t0 < t1 - 1e-4; };
    function umber(a, b) {
      if (!labi(a.x, a.z, b.x, b.z)) return []; let parim = [], pl = 1e9;
      for (let i = 0; i < 4; i++) for (const j of [-1, (i + 1) % 4, (i + 3) % 4]) { const l = j < 0 ? [NURK[i]] : [NURK[i], NURK[j]]; let x = a.x, z = a.z, s = 0, ok = true; for (const [u, v] of [...l, [b.x, b.z]]) { if (labi(x, z, u, v)) ok = false; s += Math.hypot(u - x, v - z); x = u; z = v; } if (ok && s < pl) { pl = s; parim = l; } }
      return parim.map(([x, z]) => V(x, 0, z));
    }
    const UKS = V(-1, .2, 5.6), punktid = l => l.length > 1 ? l.map(([x, z, y]) => V(x, y ?? .2, z)) : [];
    const ALL = V(-5.05, .2, -3.8), YLAL = V(-.4, 3.2, -3.8), trepil = () => P.p.x > -4.75 && P.p.x < (P.p.y > 2 ? -.3 : -1) && P.p.z < -3.15 && P.p.z > -4.45 && P.p.y < 3.4 && G.inHouse(P.p);
    const naeb = q => { const dx = q.x - P.p.x, dz = q.z - P.p.z, d = Math.hypot(dx, dz); if (Math.abs(q.y - P.p.y) > 1.2) return false; for (let s = .25; s < d - .8; s += .25) if (G.hits(P.p.x + dx * s / d, P.p.y + .5, P.p.z + dz * s / d, .2, 1)) return false; return true; };
    function rada(o, q) { const a = tasa(o), b = tasa(q); return !a && !b ? G.onRoof() ? [] : umber(o, q) : !a ? [...umber(o, UKS), UKS, ...punktid(G.route(UKS, q))] : !b ? [...punktid(G.route(o, UKS)), UKS, ...umber(UKS, q)] : punktid(G.route(o, q)); }
    function tee(q) {
      const yles = tasa(q) == 2, l = trepil() ? yles ? [YLAL, ...rada(YLAL, q)] : [ALL, ...rada(ALL, q)] : rada(P.p, q); l.push(q);
      if (!trepil()) for (let i = Math.min(l.length - 1, 7); i > 0; i--) if (naeb(l[i])) { l.splice(0, i); break; }
      while (l.length > 1 && Math.hypot(l[0].x - P.p.x, l[0].z - P.p.z) < .9 && Math.abs(l[0].y - P.p.y) < 1.2) l.shift();
      let d = 0, x = P.p.x, z = P.p.z; for (const p of l) { d += Math.hypot(p.x - x, p.z - z); x = p.x; z = p.z; }
      return [l[0], d];
    }

    let nurk = 0, T = 0, otsiT = 0, vanaK = '';
    function tick(dt) {
      if (S().mode != 'play' || G.pits.on || S().inv) { nupp.hidden = true; return; }
      if ((T -= dt) < 0) { T = .4; const k = vali(); if (k != S().siht) { S().siht = k; G.drawTodo(); } const q = k == 'opel' || k && !D()[k] || k == 'lihat' && G.li.fire > 0 ? sammOf(k) : null; M = G.li.fire > 0 && sammOf('lihat') || joogile() || G.mainDone() && patsient() || q; const v = k + (k == 'kalev' ? M?.n : ''); if (v != vanaK) { vanaK = v; otsiT = 0; G.drawTodo(); } }
      const q = M; nupp.hidden = !q; if (!q) return;
      const otsib = q.otsi && (otsiT += dt) < 40, [n, l] = tee(q.p), siin = q.p === P.p || l < 1.8 && Math.abs(q.p.y - P.p.y) < 1.8;
      const a = otsib || q.oota ? 0 : siin ? Math.PI : wrap(cv.yaw - Math.atan2(n.x - P.p.x, n.z - P.p.z)); nurk += wrap(a - nurk) * Math.min(1, dt * 10); nool.style.transform = `rotate(${nurk.toFixed(2)}rad)`; nupp.classList.toggle('otsi', !!(otsib || q.oota));
      const u = tasa(q.p), a0 = tasa(P.p), trepp = siin || otsib || q.oota ? '' : q.p.y > 5 && P.p.y < 5 ? ' ↑ redelist' : u == 2 && a0 != 2 ? ' ↑ trepist' : a0 == 2 && u != 2 ? ' ↓ trepist' : '';
      const h = `<b>${q.n}<em>${otsib ? 'otsi' : siin ? q.oota ? '' : 'siin' : `${Math.round(l)} m`}${trepp}</em>${touch ? '' : ' <kbd>V</kbd>'}</b><small>${q.t}</small>`; if (h !== viim) txt.innerHTML = viim = h;
    }
    return { tick, votta, jargmine, enne, sammOf, tee };
  }
};
