// "Enne trenni": Raimo lets one taste three powders nobody has named, one has to hold them down, then buy the tub that does what one of them did, drink it and pull three reps at HC Gym before it wears off.
// Saved in S.lugu.o: { jrk (which drink each letter was), oige (the letter asked for), m {letter: tasted}, sai (bought), joi, tostis, vale (wrong tubs) }.
Lugu(G => {
  const { P, W, op, say, toast, add, pick } = G, o = () => G.S.lugu.o, I = () => G.varu.ivitt, R = s => s.split(' | '), KAUPLUS = [1849, -232.3], JOUSAAL = [2577, 264], TAHT = ['A', 'B', 'C'], ID = ['jorr', 'orav', 'tirts'];
  const toas = () => P.f?.r?.id == 'ivitt', gymis = () => P.f?.r?.id == 'hcgym', kohal = (x, z) => { const [a, b] = W.kohalik(P.f, P.p.x, P.p.z); return Math.hypot(a - x, b - z); };
  const mees = () => toas() && P.f.inimesed[0], ut = (s, t = 3) => { const m = mees(); if (m) say(m, s, t); else toast('Raimo: ' + s); }, sober = () => pick(G.crew.filter(g => !g.own && g.f === P.f && g.m.g.visible));
  const jutt = l => l.forEach(([k, s], i) => G.hiljem(.2 + i * 2.6, () => k == 'r' ? ut(s, 2.5) : say(k == 'P' ? P : sober() || P, s, 2.5)));
  const oige = () => o().jrk[o().oige], mark = (x, z, nimi) => toas() ? [...(([X, Z]) => [X, P.p.y + 2.2, Z])(W.linna(P.f, x, z)), nimi] : [KAUPLUS[0], P.p.y + 3, KAUPLUS[1], 'IVITT'];
  const TAKSO = () => ({ ...op('iv_takso', G.eur >= 5 ? 'Takso HC Gymi, 5 €' : 'Takso HC Gymi võlgu', () => { if (G.eur >= 5) G.maksa(5); G.tele(2555.8, 248.6, .934); G.hiljem(1, () => say(P, 'taksojuht küsis miks ma värisen. ütlesin trenn', 3)); }) });
  const TUNNE = { jorr: ['kõrvad hakkasid vilistama', 'keegi helistab mulle. kõrva sisse'], orav: ['jalad tahavad ilma minuta minna', 'ma istun ja ikka jooksen'], tirts: ['nina läks täiesti tuimaks', 'kas mul on veel nina v'] };
  let riba = null, m = null; const ribaAra = () => { riba?.remove(); riba = null; };
  const ribal = (tais, aeg) => { if (!riba) { riba = document.createElement('div'); riba.id = 'ivRiba'; riba.style.cssText = 'position:fixed;left:50%;top:27%;width:min(230px,60vw);transform:translateX(-50%);z-index:4;pointer-events:none;font:700 15px sans-serif;color:#fff;text-align:center;text-shadow:0 1px 3px #000'; riba.innerHTML = '<span>HOIA SEES, toksi nuppu</span><div style="height:14px;border:2px solid #fff;border-radius:8px;overflow:hidden;background:#000a"><div style="height:100%;background:#7dd03a"></div></div><div style="height:5px;margin-top:4px;background:#ff5040"></div>'; document.body.append(riba); } riba.children[1].firstChild.style.width = tais * 100 + '%'; riba.children[2].style.width = aeg * 100 + '%'; };
  const lopetaMaitse = () => { if (m && P.sc === m.sc) G.pysti(); m = null; ribaAra(); };
  function maitse(i) {
    const id = o().jrk[i]; G.fx('gulp'); const q = [P.p.x, P.p.y, P.p.z, P.face], sc = P.sc = { x: q[0], y: q[1], z: q[2], face: P.face, eye: 1.5, out: q, pose: (mm, t) => { G.pose(mm, t, 0); const k = m ? 1 - m.n / 12 : 0; mm.head.rotation.x = .3 * k; mm.head.rotation.z = Math.sin(t * 11) * .16 * k; mm.torso.rotation.x = .25 * k; mm.armL.rotation.set(-1.1, 0, -.4); mm.armL.userData.k.rotation.x = -1.6; } };
    m = { i, id, n: 0, t: 9, sc }; say(P, `pulber ${TAHT[i]}. ${pick(['maitseb nagu aku', 'see põleb kurgus', 'köhh, ma näen värve'])}`, 2.6);
  }
  const hooks = () => {
    const i = I(); i.hoia = !!o().joi && !o().tostis;
    i.kontroll = id => { if (G.S.lugu.i != 2) return null; if (I().KAUP[id].liik != 'e') return null; if (id != oige()) { o().vale = (o().vale || 0) + 1; return { ei: pick(['see pole see. sa nägid ise mis pulber ' + TAHT[o().oige] + ' tegi', 'vale purk. maitsmälu on sul nagu kalal', 'loe purgi pealt mis see teeb, loll']) }; } o().sai = 1; return G.eur < I().KAUP[id].hind ? { volg: 'raha pole. olgu, võlgu. vastu jääb sinu au, see on väike', ei: null } : null; };
    i.joodi = id => { if (id == oige() && G.S.lugu.i >= 2) { o().joi = 1; i.hoia = true; } };
  };
  return {
    id: 'ivitt', nimi: 'Enne trenni',
    sammud: [
      { id: 'kysi', todo: () => 'kuula Raimot', mark: () => mark(5, -4.4, 'RAIMO'), start() { const q = o(); q.jrk = ID.slice().sort(() => Math.random() - .5); q.oige = Math.random() * 3 | 0; q.m = {}; q.t = 8; hooks(); jutt([['P', 'meil on vaja midagi enne trenni'], ['r', 'enne trenni ei võeta midagi. võetakse KÕIKE'], ['r', 'aga enne maitsed kolm nimetut pulbrit. kui ellu jääd, müün']]); }, cont() { hooks(); o().t = Math.min(o().t, 2); }, tick(dt) { o().t -= dt; }, skip() { o().t = 0; }, ok: () => o().t <= 0 },
      { id: 'maitse', todo: () => `maitse leti ääres pulbreid, ${Object.keys(o().m).length}/3`, mark: () => mark(4.9, -5.75, 'PULBRID'), start: hooks, cont() { m = null; hooks(); },
        tick(dt) { if (!m) return; if (P.sc !== m.sc) { m = null; ribaAra(); return; } m.t -= dt; ribal(Math.min(1, m.n / 12), Math.max(0, m.t / 9));
          if (m.n >= 12) { const { i, id } = m; lopetaMaitse(); o().m[i] = 1; G.fx('big'); add(40, `pulber ${TAHT[i]} jäi sisse`); toast(`${TAHT[i]}: ${TUNNE[id][0]}`, 'huge'); G.hiljem(.6, () => say(P, TUNNE[id][1], 2.8)); if (Object.keys(o().m).length == 3) G.hiljem(3.4, () => jutt([['r', 'kõik elus. haruldane'], ['r', `trenni jaoks on see mis pulber ${TAHT[o().oige]}. võta riiulilt ja maksa`]])); }
          else if (m.t <= 0) { lopetaMaitse(); G.fx('kroox'); toast('tuli välja. puhas plats', 'bad'); if (G.varu.nupud) G.varu.nupud.kusi += 8; say(P, pick(['see tuli nina kaudu tagasi', 'ma aevastasin kakskümmend eurot laiali', 'põrand on nüüd suurem kui mina']), 2.8); G.hiljem(2.8, () => ut('uuesti. pulbrit on mul ämbriga, väärikust sul ei ole', 3)); } },
        opts(l) { if (!toas()) return; if (m) return void l.unshift({ ...op('iv_hoia', 'HOIA SEES', () => { m.n++; if (m.n % 4 == 1) G.fx('pick'); }), sc: 1 }); if (P.sc || P.drink || kohal(4.9, -5.75) > 1.7) return; const jaanud = [0, 1, 2].filter(i => !o().m[i]); l.unshift(...jaanud.map(i => op('iv_pulber' + i, `Maitse pulbrit ${TAHT[i]}`, () => maitse(i)))); },
        jata: lopetaMaitse, skip() { lopetaMaitse(); o().m = { 0: 1, 1: 1, 2: 1 }; }, ok: () => !m && Object.keys(o().m).length == 3 },
      { id: 'vali', todo: () => `osta see purk mis tegi nagu pulber ${TAHT[o().oige]}`, mark: () => G.S.hand?.startsWith('iv_') ? mark(4.9, -3.6, 'KASSA') : mark(-6.8, -7.7, 'PURGID'), start: hooks, cont: hooks, skip() { o().sai = 1; G.take('iv_' + oige()); }, ok: () => !!o().sai },
      { id: 'joo', todo: () => G.S.hand == 'iv_' + oige() ? 'joo šeik ära' : 'šeik on kadunud, küsi letist uus', mark: () => mark(4.9, -3.6, 'RAIMO'), start: hooks, cont: hooks,
        opts(l) { if (toas() && !P.sc && !P.drink && G.S.hand != 'iv_' + oige() && kohal(4.9, -3.6) < 1.8) l.unshift(op('iv_uus', 'Küsi uus šeik', () => { G.take('iv_' + oige()); ut('see on viimane. homme on jälle viimane', 3); })); }, skip() { o().joi = 1; G.setHand(null); I().hoia = true; G.S.ivitt.boost = 100; }, ok: () => !!o().joi },
      { id: 'sali', todo: () => 'mine HC Gymi, pulber ei oota', mark: () => toas() ? null : [JOUSAAL[0], P.p.y + 4, JOUSAAL[1], 'HC GYM'], start() { hooks(); G.hiljem(3, () => say(sober() || P, pick(['takso. ma ei jookse, mul on šeik kurgus', 'kiiresti, ta silmad käivad juba eraldi']), 3)); }, cont: hooks,
        opts(l) { if (toas()) return; if (!P.f && !P.car && !P.sc && Math.hypot(P.p.x - JOUSAAL[0], P.p.z - JOUSAAL[1]) > 60) l.unshift(TAKSO()); }, skip() { if (P.f) G.valja(); G.tele(2555.8, 248.6, .934); }, ok: gymis },
      { id: 'tosta', todo: () => gymis() ? 'tee ükskõik mis jaamas kolm kordust' : 'mine tagasi HC Gymi', mark: () => gymis() ? null : [JOUSAAL[0], P.p.y + 4, JOUSAAL[1], 'HC GYM'], start: hooks, cont: hooks,
        tick(dt) { const K = gymis() && P.f.K; if (K && !K.o.pilet) { K.o.pilet = 1; K.o.kapp = 7; toast('letis on Raimo sõber, pilet tasuta', ''); } const h = G.varu.hcgym?.H?.(); if (h && h.n >= 3 && !o().tostis) { o().tostis = 1; o().t = 1; I().hoia = false; G.fx('big'); toast('KOLM PUHAST. pulber töötas', 'huge'); jutt([['P', 'ma olen masin'], ['s', 'sa oled šeik kahe jalaga'], ['P', 'raimo ütles et laen on nüüd tema käes'], ['s', 'mis laen']]); o().t = 11; } if (o().tostis) o().t -= dt; },
        skip() { o().tostis = 1; o().t = 0; }, ok: () => !!o().tostis && o().t <= 0 }
    ],
    lopp() { lopetaMaitse(); const i = I(); if (i) { i.kontroll = i.joodi = null; i.hoia = false; } }
  };
});
