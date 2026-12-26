// "Külaviktoriin" in Pubi Kaamel: a table of pensioners, questions about the gang's shames and made up local facts, the answer sheet under the quizmaster's beer, a round that blurs the letters, a phone call from the toilet, tie-break karaoke, and the ham that Virsik takes.
// State: S.lugu.o = { nimi, mina, nemad, k1, k2, spikker, leht, vahele, ring, tellvead, greg, super, laul, katsed, sink, tiris }. Seats, figures, props and the games are made again from it.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, pick, clamp } = G, PI = Math.PI, H2 = PI / 2, say = M.say, o = () => (G.S.lugu.o ||= {});
  const op = (id, l, fn) => ({ ...G.op('rplvik:' + id, l, fn), pea: 1, jrk: -2 });
  const VIIS = ['habe', 'kerb', 'euro', 'vargas', 'boge'], NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' }, muud = () => VIIS.filter(q => q != G.who);
  // a line of the friend who is the player goes to somebody else
  const kes = k => k == G.who ? muud()[0] : k;
  // the talk goes a bit quicker than usual: there is a lot of it
  const jutt = (l, fn) => M.jutt(l.map(q => Array.isArray(q) ? [q[0], q[1], q[2] || .95 + q[1].length * .033] : q), fn);
  const oeldud = {}, uus = (k, l) => l[(oeldud[k] = (oeldud[k] ?? -1) + 1) % l.length];
  const UKS = [3726.8, 46983.5], sees = () => W.tuba?.r.id == 'rapla_pubi' && W.tuba.r.room == 'baar' ? W.tuba.K : null;
  const R = (x, z, y = 0, a = 0) => G.koht(sees(), x, z, a, y), koh = () => W.kohalik(W.tuba, P.p.x, P.p.z), ligi = (x, z, r) => { if (!sees()) return false; const [a, b] = koh(); return Math.hypot(a - x, b - z) < r; };
  const mark = (x, z, h, t) => { const c = R(x, z, h); return [c.x, c.y, c.z, t]; }, uksMark = () => [UKS[0], W.ground(...UKS) + 2.6, UKS[1], 'PUBI KAAMEL'];

  // ---------- the questions. The right one is r; a whisper of a friend goes with every option
  const V1 = [
    { q: 'kus Torja eelmisel jaanipäeval ärkas', v: ['koera kuudis', 'saunalaval', 'Alu bussipeatuses'], r: 0, peale: 'koer magas sel ööl toas, voodis' },
    { q: 'mida Boge viimati opereeris', v: ['pimesoolt', 'frikadelli', 'oma varbaküünt kahvliga'], r: 2, peale: 'patsient elab. küüs ei ela' },
    { q: 'mitu aastat on Kerb koerakuuti projekteerinud', v: ['pool', 'neli, ust veel pole', 'kuut sai valmis'], r: 1, peale: 'koer on vahepeal vanaks jäänud' },
    { q: 'miks Alxi Volvo ülevaatuselt tagasi saadeti', v: ['pidureid polnud', 'pagasnikus elas siil', 'saia oli sees rohkem kui autot'], r: 1, peale: 'siil on nüüd arvel kui lisavarustus' }];
  const V2 = [
    { q: 'mitu ametlikku lompi on Raplas', v: ['seitse', 'üks, aga väga suur', 'lombid on eraomandis'], r: 2, peale: 'vallavanem ujub seal ainult loaga' },
    { q: 'mis on Rapla vallas pühapäeviti keelatud', v: ['niita enne lõunat', 'kutsuda lehma härraks', 'vaadata kartulit üle kolme minuti'], r: 1, peale: 'lehm on solvunud juba aastast kolm' },
    { q: 'kes valiti Alu aasta meheks', v: ['üks traktor', 'postkast nr 4', 'Heino, kuigi ta ei kandideerinud'], r: 0, peale: 'traktor kõnet ei pidanud, aga suitsu tegi' }];
  const SUPER = { q: 'mida Kak kirjutas maksuametile hobide lahtrisse', v: ['kuludokumendid', 'sõbrad', 'mitte midagi, see maksab'], r: 0, peale: 'amet vastas südamega' };
  const TAHT = ['A', 'B', 'C'];
  // the right friend mumbles, the others are sure. Who is right changes with every question
  const KINDEL = [v => `${v}. SAJA PROTSENDIGA`, v => `ma olin ise kohal. ${v}`, v => `${v}, vannun ema peale`, v => `kindel ${v}. kihla v`], EBA = [v => `ee… äkki ${v}`, v => `ma ei tea. ${v} vist`, v => `ära mind kuula. ${v}`];
  const sosin = (q, n) => { const m = muud(), l = [0, 1, 2].map(i => m[(n + i) % m.length]), valed = [0, 1, 2].filter(i => i != q.r), read = l.map((id, i) => i == n % 3 ? [id, EBA[n % 3](TAHT[q.r])] : [id, KINDEL[(n + i) % 4](TAHT[valed[(i > n % 3 ? i - 1 : i) % 2]])]); jutt(read); };

  // the lead in the quiz makes the song easier, a lost quiz makes it harder
  const vaja = () => Math.round(clamp(.4 - ((o().mina || 0) - (o().nemad || 0)) * .05, .1, .65) * 100);

  // ---------- drunk letters: two inner letters of a longer word change places
  const sogane = (s, jou) => s.split(' ').map((w, i) => { if (w.length < 4) return w; const a = w.split(''); for (let k = 0; k < jou; k++) { const j = 1 + (i + k * 2) % (a.length - 2 - 1 || 1); [a[j], a[j + 1]] = [a[j + 1], a[j]]; } return a.join(''); }).join(' ');

  // ---------- the card with the words, over the picture
  const stiil = M.el('style', 'rvS', document.head), kaart = M.el('div', 'rvK'), tokk = M.el('div', 'rvT', document.getElementById('moodikud') || document.body);
  stiil.textContent = `#rvK{position:fixed;left:50%;top:calc(126px + env(safe-area-inset-top,0px));width:min(92vw,400px);box-sizing:border-box;transform:translateX(-50%);pointer-events:none;background:#241811ee;border-radius:10px;padding:8px 12px 10px;z-index:2;color:#fff6df;font:700 15px/1.3 "PT Sans",Arial,sans-serif;box-shadow:0 3px 14px #0008}#rvK h4{margin:0 0 4px;font:400 15px "Lilita One","Arial Black",sans-serif;color:#ffd23f;display:flex;justify-content:space-between;gap:8px}#rvK p{margin:4px 0 6px;font-size:17px}#rvK div{margin:3px 0}#rvK b{color:#ffd23f;margin-right:7px}#rvK i{display:block;margin-top:6px;font-size:13px;color:#9fd0ff}#rvK u{display:block;height:14px;margin:6px 0;border-radius:7px;background:linear-gradient(90deg,#5aa84a var(--p),#5b4a3a var(--p))}#rvK s{display:block;text-decoration:none;text-align:center;font:400 24px "Lilita One","Arial Black",sans-serif;padding:6px;border-radius:8px}
#rvK[hidden],body:not(.playing) #rvK{display:none}@media(orientation:landscape) and (max-height:500px){#rvK{top:calc(6px + env(safe-area-inset-top,0px));width:min(46vw,330px);font-size:13px;padding:6px 10px}#rvK p{font-size:14px;margin:2px 0 4px}#rvK div{margin:1px 0}}`;
  kaart.hidden = true; tokk.style.cssText = 'position:fixed;display:none';
  let kirjas = '';
  const naita = html => { if (html != kirjas) kaart.innerHTML = kirjas = html; kaart.hidden = false; document.body.classList.add('lm'); };
  // an unseen box where the card is: the core keeps speech bubbles off it
  const tokiPilt = () => { const c = !kaart.hidden && kaart.getBoundingClientRect(); if (!c || !c.width) return void (tokk.style.display = 'none'); const d = tokk.getBoundingClientRect(), dx = tokk.style.left ? d.left - parseFloat(tokk.style.left) : 0, dy = tokk.style.top ? d.top - parseFloat(tokk.style.top) : 0; tokk.style.cssText = `position:fixed!important;visibility:hidden;pointer-events:none;margin:0!important;left:${c.left - dx}px!important;top:${c.top - dy}px!important;width:${c.width}px;max-width:none!important;height:${c.height}px`; };
  const mang = q => { q.joon ||= 0; M.alusta(q); document.body.classList.add('lm'); return q; };

  // ---------- what the story puts into the room: tables, the desk, the toilet door, the microphone, the ham, the dog, the people
  let toa = null, asjad = null, rahvas = null, koer = null, kt = 0, silm = 0;
  const kast = (g, c, w, h, d, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c), x, y, z, g), sili = (g, c, r0, r1, h, x, y, z) => G.mesh(new T.CylinderGeometry(r0, r1, h, 12), G.mat(c), x, y, z, g);
  const grupp = (x, z, a = 0, y = 0) => { const c = R(x, z, y, a), g = new T.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = c.face; G.scene.add(g); return g; };
  const tool = (x, z, a) => { const g = grupp(x, z, a); kast(g, 0x54361f, .42, .06, .42, 0, .43, 0); kast(g, 0x54361f, .42, .5, .05, 0, .72, -.2); for (const s of [-1, 1]) for (const t of [-1, 1]) kast(g, 0x35251a, .05, .42, .05, s * .17, .21, t * .17); W.sulata(g); return g; };
  const laud = (x, z, r, c) => { const g = grupp(x, z); sili(g, c, r, r, .06, 0, .74, 0); sili(g, 0x35251a, .06, .09, .72, 0, .37, 0); for (const [u, v] of [[.2, .1], [-.18, .2], [-.05, -.22]]) { sili(g, 0xe09a24, .045, .04, .14, u, .84, v); sili(g, 0xfdf6e0, .047, .047, .03, u, .925, v); } W.sulata(g); return g; };
  const TOOLID = [[-.65, -3, H2], [1.05, -3, -H2], [-.45, -2.35, 2.36]], VANAD = [[-3.2, -1.3, PI], [-3.9, -2, H2], [-2.5, -2, -H2]], MINA = [.2, -2.15, PI];
  function ehita() {
    const l = [laud(.2, -3, .55, 0x8a5a32), laud(-3.2, -2, .5, 0x6a4a5a), ...[...TOOLID, ...VANAD, MINA].map(q => tool(...q))];
    const d = grupp(-.4, -6.05); kast(d, 0x3f2e21, 1.1, .07, .55, 0, 1.02, 0); kast(d, 0x2a1c12, .9, 1, .06, 0, .5, .2); W.sulata(d);
    const klaas = grupp(-.65, -5.95, 0, 1.06); sili(klaas, 0xe09a24, .07, .06, .19, 0, .1, 0); sili(klaas, 0xfdf6e0, .072, .072, .04, 0, .21, 0); W.sulata(klaas);
    const leht = grupp(-.65, -5.95, .25, 1.06); kast(leht, 0xf4efe2, .26, .008, .34, 0, .004, 0); for (let i = 0; i < 5; i++) kast(leht, 0x3a3a44, .18, .003, .018, 0, .009, -.11 + i * .055); W.sulata(leht);
    const sink = grupp(-.1, -6, 0, 1.06); G.mesh(new T.SphereGeometry(.15, 12, 9), G.mat(0xb4544a), 0, .12, 0, sink).scale.set(1.35, .85, 1); sili(sink, 0xf2e6d0, .035, .035, .17, .24, .12, 0).rotation.z = H2; sili(sink, 0xc2413a, .15, .15, .03, -.04, .12, 0).rotation.z = H2; W.sulata(sink);
    const wc = grupp(-4.95, -6.1, H2); kast(wc, 0x35251a, 1.02, 2.2, .04, 0, 1.1, 0); kast(wc, 0x6f8a9a, .9, 2.1, .06, 0, 1.06, .01); G.mesh(new T.PlaneGeometry(.46, .24), W.label(128, 64, c => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#241811'; c.font = 'bold 46px Arial,sans-serif'; c.textAlign = 'center'; c.fillText('WC', 64, 48); }), 0, 1.65, .05, wc); kast(wc, 0xd8c46a, .1, .05, .08, .32, 1.05, .07); W.sulata(wc);
    const mik = grupp(-2.9, -7); sili(mik, 0x22242a, .18, .2, .04, 0, .02, 0); sili(mik, 0x9aa0a6, .018, .018, 1.35, 0, .7, 0); G.mesh(new T.SphereGeometry(.065, 10, 8), G.mat(0x3a3d44), 0, 1.42, 0, mik); W.sulata(mik);
    asjad = { l: [...l, d, klaas, leht, sink, wc, mik], klaas, sink };
    const f = W.tuba.y, fig = (x, z, a, y, nimi, look, pose) => { const c = R(x, z, 0); const q = M.inimene({ x: c.x, z: c.z, y: f + y, a: sees() && G.koht(sees(), x, z, a).face, nimi, look, pose }); q.ise = 1; return q; };
    rahvas = {
      helmut: fig(-.4, -6.6, 0, 0, 'viktoriinijuht Helmut', { top: 0x6a2a3a, pants: 0x2a2a2e, age: 61, belly: 1.3, glasses: 1, hairStyle: 'bald' }, 'seisab'),
      laine: fig(...VANAD[0], .38, 'Laine, 81', { top: 0x8a6aa0, female: 1, age: 81, hair: 0xd8d8e0, glasses: 1 }, 'istub'),
      heino: fig(...VANAD[1], .38, 'Heino, 77', { top: 0x5a6e50, age: 77, hair: 0xb8b8b8, beard: 1 }, 'istub'),
      vaike: fig(...VANAD[2], .38, 'Vaike, 79', { top: 0xa8584a, female: 1, age: 79, hair: 0xc0c0c8 }, 'istub')
    };
  }
  const lammuta = () => { if (asjad) for (const g of asjad.l) g.removeFromParent(); asjad = null; koer?.g.removeFromParent(); koer = null; if (rahvas) for (const q of Object.values(rahvas)) M.rahvasAra(q); rahvas = null; };
  const F = k => rahvas?.[k] || null;
  // the friends sit at our table, Greg is not here: he is the one on the phone
  function sobrad() {
    if (!sees()) { for (const id of muud()) if (G.ALL[id].own?.lm) M.vabaks(G.ALL[id]); return; }
    muud().forEach((id, n) => { const g = G.ALL[id], q = TOOLID[n] || [1.85, -3.9, -1.3], c = R(q[0], q[1], n < 3 ? .48 : 0, q[2]); if (g.rv !== toa || !g.own?.lm) { g.rv = toa; M.laval(g, { x: c.x, y: c.y, z: c.z, face: c.face, pose: n < 3 ? m => G.sit(m, 0) : null }); } });
    M.peida(G.ALL.geg);
  }
  function tuba(dt, t) {
    if (!sees()) { if (toa) { toa = null; lammuta(); sobrad(); } return; }
    if (toa !== sees()) { lammuta(); toa = sees(); ehita(); }
    sobrad(); const x = o(); silm += dt;
    asjad.sink.visible = !x.sink;
    const h = F('helmut'); if (h) { const m = M.nyyd, a = m?.nimi == 'spikker' ? m.olek == 0 ? PI + .2 : m.olek == 1 ? H2 : 0 : Math.sin(silm * .5) * .35; h.g.rotation.y += G.wrap(G.koht(sees(), 0, 0, a).face - h.g.rotation.y) * Math.min(1, dt * 7); }
    if (x.sink && !x.tiris) jooks(dt, t); else if (x.tiris) lebab();
  }

  // ---------- Virsik with the ham: round and round, stopping to chew
  const RING = [.3, -4.45, .8];
  const teeKoer = () => { if (koer) return koer; const m = G.varu.virsik.kuju(); G.scene.add(m.g); const s = new T.Group(); G.mesh(new T.SphereGeometry(.12, 10, 8), G.mat(0xb4544a), 0, 0, 0, s).scale.set(1.4, .85, 1); G.mesh(new T.CylinderGeometry(.028, .028, .14, 8), G.mat(0xf2e6d0), .2, 0, 0, s).rotation.z = H2; s.position.set(0, .3, .38); m.g.add(s); m.sink = s; m.k = 0; m.x = RING[0] + RING[2]; m.z = RING[1]; return koer = m; };
  const jooks = (dt, t) => { const q = teeKoer(), seis = M.nyyd?.nimi == 'vahel' || (kt += dt) % 7 > 3.5, x0 = q.x, z0 = q.z; if (!seis) q.k += dt * 1.5; q.x = RING[0] + Math.cos(q.k) * RING[2]; q.z = RING[1] + Math.sin(q.k) * RING[2]; const c = R(q.x, q.z, 0); q.g.position.set(c.x, c.y + (seis ? 0 : Math.abs(Math.sin(t * 11)) * .05), c.z); if (!seis) q.g.rotation.y = G.koht(sees(), 0, 0, Math.atan2(q.x - x0, q.z - z0)).face; q.jalad?.forEach((j, i) => j.u.rotation.x = seis ? 0 : Math.sin(t * 14 + (i % 3 ? PI : 0)) * .7); q.saba.forEach(s => s.rotation.y = Math.sin(t * 12) * .5); };
  const lebab = () => { const q = teeKoer(), c = R(-4.2, -3.6, 0, H2); q.g.position.set(c.x, c.y, c.z); q.g.rotation.y = c.face; q.saba.forEach(s => s.rotation.y = Math.sin(silm * 6) * .5); };

  // ---------- sitting down and getting up
  const istu = () => { const c = R(MINA[0], MINA[1], .48, MINA[2]), a = R(1.3, -.55, 2.25), b = R(-.6, -4.6, 1.35); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose: G.sit, vaade: (v => (cam, dt) => { v(cam, dt); if (!kaart.hidden) cam.rotateX(cam.aspect < 1 ? .2 : .07); })(M.vaade([a.x, a.y, a.z], [b.x, b.y, b.z], [80, 58])) }, { out: ((q) => [q.x, q.y, q.z, q.face])(R(.2, -1.45, 0, PI)) }); G.fx('pick'); };
  const seis = (mis, x) => `<h4><span>${mis}</span><span>meie ${x.mina || 0} : ${x.nemad || 0} Pantrid</span></h4>`;
  let selge = 0;
  const kysimus = (q, mis, extra) => {
    const x = o(), jou = x.ring && mis != 'SUPERKÜSIMUS' && !(selge > 0) ? G.S.drunk > 40 ? 2 : 1 : 0, s = t => jou ? sogane(t, jou) : t;
    naita(seis(mis, x) + `<p>${s(q.q)}</p>` + q.v.map((v, i) => `<div><b>${TAHT[i]}</b>${s(v)}</div>`).join('') + (extra ? `<i>${extra}</i>` : ''));
  };
  // one question on the card; fn(chosen) after the answer
  const kysi = (q, n, mis, extra, fn, soss) => {
    mang({ nimi: 'kysimus', oige: q.r, tick() { kysimus(q, mis, extra); }, nupud: () => [...TAHT.map((l, i) => [`Vasta ${l}`, () => { M.lopp(); kaart.hidden = true; fn(i); }]), o().ring && mis != 'SUPERKÜSIMUS' ? ['Hõõru silmi', () => { selge = 3.5; say('P', uus('silm', ['tähed seisavad paigal. hetkeks', 'miks neid ridu kaks on', 'silm käib ringi']), 1.8); }] : null, ['Tõuse püsti', () => { M.lopp(); M.lase(); }]].filter(Boolean) });
    soss ? soss() : sosin(q, n);
  };
  const vastus = (q, i) => {
    const x = o(), ok = i == q.r; if (ok) { x.mina = (x.mina || 0) + 1; G.add(40, 'arvasid ära'); } else x.nemad = (x.nemad || 0) + 1;
    M.toon(ok ? 660 : 130, .2, .12, ok ? 'triangle' : 'square');
    jutt([[F('helmut'), ok ? uus('oi', ['ÕIGE. kahjuks', 'õige. keegi on teile rääkinud', 'õige, Laine vaata kuidas tehakse']) : `vale. õige oli ${TAHT[q.r]}`], [F('helmut'), q.peale], ok ? [F('laine'), uus('la', ['need on petised', 'see poiss liigutas huuli', 'minu ajal häbeneti oma häbi'])] : [F('heino'), uus('he', ['HAA', 'piim veel huultel', 'meie Vaikega teame kõike. peale oma aadressi'])]]);
    G.save();
  };

  // ---------- what every step does
  let oota = 0;
  const samm = q => ({
    ...q,
    tick(dt, t) { if (!sees() && (M.nyyd || M.hoiab)) { M.lopp(); M.lase(); P.peidus = 0; } /* out of the room nothing of it goes on */ M.tick(dt, t); tuba(dt, t); if (selge > 0) selge -= dt; if (oota > 0) oota -= dt; if (!M.nyyd || M.nyyd.joon) { kaart.hidden = true; if (!M.nyyd) document.body.classList.remove('lm'); } if (P.peidus && M.nyyd?.nimi != 'kemps') P.peidus = 0; tokiPilt(); if (sees() && !G.siire) q.tick?.(dt, t); },
    mark() { if (M.nyyd) return null; if (!sees()) return P.f ? null : uksMark(); return q.siht(); },
    todo: () => !sees() ? 'mine Pubi Kaamlisse tagasi' : q.tekst(),
    opts(l) { if (M.opts(l)) return; if (!sees()) return; if (!M.raagib || q.lauas) q.nupud?.(l); }
  });
  // a step at the table: the arrow and the button until he sits, then the questions
  const lauas = q => samm({
    ...q, lauas: 1, siht: () => M.hoiab ? null : mark(MINA[0], MINA[1], 1.7, 'MEIE LAUD'),
    nupud(l) { if (!P.sc && ligi(MINA[0], MINA[1], 1.5)) l.push(op('istu', 'Istu laua taha', istu)); else if (M.hoiab) l.push({ ...M.op('yles', 'Tõuse püsti', M.lase), lopp: 1 }); }
  });

  const NIMED = ['Kuiv Kraav', 'Virsiku Fännid', 'Võlgu Mehed'];
  const lauda = lauas({
    id: 'laud', tekst: () => 'istu viktoriinilaua taha ja pane kambale nimi', start() { G.S.kell = 19.3; }, cont() { },
    tick() {
      const x = o(); if (!x.tere && !M.raagib) { x.tere = 1; jutt([[F('helmut'), 'TERE ÕHTUST. auhind on see sink'], [F('helmut'), 'majareegel: lõpus otsustab laul. kes juhib, laulab vähem'], [F('laine'), 'see sink on juba meie oma'], ['habe', 'koer on mul näljane, võidame ära'], [kes('euro'), 'kui palju see sink rahas on']]); }
      if (M.hoiab && !M.nyyd && !M.raagib && !x.nimi) mang({ nimi: 'nimi', tick() { naita('<h4><span>LAUA NIMI</span></h4><p>mille alla Helmut teid kirja paneb</p>' + NIMED.map(n => `<div><b>·</b>${n}</div>`).join('')); }, nupud: () => NIMED.map(n => [`Vali ${n}`, () => { x.nimi = n; M.lopp(); G.add(30, `olete nüüd ${n}`); jutt([[F('helmut'), `${n}. ma kirjutan väikeselt`], [F('vaike'), 'meie oleme Hallid Pantrid. aastast seitsekümmend'], [kes('kerb'), 'pantrid. rulaatoriga']]); G.save(); }]) });
    },
    ok: () => !!o().nimi && !M.raagib && !!sees(), skip() { o().tere = 1; o().nimi = NIMED[0]; M.lopp(); }
  });
  const voor = (id, list, key, mis, avang, extra) => lauas({
    id, tekst: () => `${mis}: istu laua taha ja vasta, küsimus ${Math.min(list.length, (o()[key] || 0) + 1)}/${list.length}`, start() { }, cont() { },
    tick() {
      const x = o(), n = x[key] || 0; if (!M.hoiab || M.nyyd || M.raagib || n >= list.length || oota > 0) return;
      if (!x['a' + key]) { x['a' + key] = 1; return jutt(avang()); }
      kysi(list[n], n + (key == 'k2' ? 2 : 0), `${mis} ${n + 1}/${list.length}`, extra?.(list[n]), i => { x[key] = n + 1; vastus(list[n], i); oota = .6; });
    },
    ok: () => (o()[key] || 0) >= list.length && !M.raagib && !!sees(), skip() { o()[key] = list.length; M.lopp(); }
  });
  const voor1 = voor('voor1', V1, 'k1', 'MEIE HÄBI', () => [[F('helmut'), 'esimene voor. küsimused teie endi kohta'], ['P', 'kust sa need said'], [F('helmut'), 'teie emad on jutukad'], [muud()[0], 'ma sosistan. kuula ainult mind']]);

  // ---------- the answer sheet under the quizmaster's beer
  const nihuta = () => {
    let t = 0, olek = 0, kestab = 2.6, n = 0, luk = 0, teade = '';
    const c = R(-.95, -5.45, 0, 2.6), a = R(1.1, -4.7, 1.9), b = R(-.6, -6.3, 1.2); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose: m => { m.armR.rotation.x = -1.25 - (luk > 0 ? .25 : 0); m.armR.userData.k.rotation.x = -.3; m.torso.rotation.x = .25; }, vaade: M.vaade([a.x, a.y, a.z], [b.x, b.y, b.z], [70, 52]) }, { out: ((q) => [q.x, q.y, q.z, q.face])(R(-.4, -5.2, 0, PI)) });
    const lopp = () => { M.lopp(); kaart.hidden = true; M.lase(); };
    mang({ nimi: 'spikker', get olek() { return olek; }, get luk() { return luk; }, get n() { return n; },
      tick(dt) {
        t += dt; luk -= dt; if (t > kestab) { t = 0; olek = (olek + 1) % 3; const v = o().vahele || 0; kestab = olek == 0 ? 2 + Math.random() * .6 + v * .7 : olek == 1 ? .8 : Math.max(.7, 1.3 - v * .3); if (olek == 2) M.toon(180, .25, .1, 'sawtooth'); }
        naita(`<h4><span>VASTUSTE LEHT ÕLLE ALL</span><span>${n}/5</span></h4><s style="background:${['#3f7a3a', '#a8741e', '#a8332c'][olek]}">${['loeb telefoni', 'krõksutab kaela…', 'VAATAB SIIA'][olek]}</s><u style="--p:${n * 20}%"></u><i>${teade || 'nihuta ainult siis, kui ta ei vaata'}</i>`);
        if (asjad) { const q = R(-.65 + n * .05, -5.95, 1.06); asjad.klaas.position.set(q.x, q.y, q.z); }
      },
      nupud: () => [['Nihuta klaasi', () => {
        if (luk > 0) return; luk = .45; const x = o();
        if (olek == 2) { x.vahele = (x.vahele || 0) + 1; n = Math.max(0, n - 2); olek = 0; t = 0; kestab = 3; if (x.vahele >= 3) { lopp(); x.leht = 1; G.save(); return jutt([[F('helmut'), 'KÄPAD'], [muud()[1], 'Helmut, räägi mulle oma põlvest'], [F('helmut'), 'no kuule, see algas aastal kaheksakümmend']]); } teade = 'vahele jäid. Helmut unustas juba pooled'; M.toon(110, .3, .15, 'square'); say(F('helmut'), uus('kinni', ['KUS SU KÄSI ON', 'see on minu õlu', 'ma näen sind. kahte sind']), 2.2); say(muud()[2], 'ta otsib salvrätti', 1.8); return; }
        n++; G.fx('pick'); teade = uus('nih', ['klaas krigiseb', 'paber liigub', 'vaht loksub', 'veel natuke']); if (n >= 5) { lopp(); x.leht = 1; G.add(100, 'sikutasid vastused õlle alt välja'); G.save(); }
      }], ['Lase klaas olla', lopp]]
    });
  };
  const spikker = samm({
    id: 'spikker', tekst: () => o().leht ? 'loe vastused ära' : 'järgmise vooru vastused on Helmuti õlle all, hiili ligi', start() { M.lase(); }, cont() { }, siht: () => o().leht ? null : mark(-.65, -5.95, 1.9, 'ÕLU JA LEHT'),
    tick() {
      const x = o(); if (!x.idee && !M.raagib) { x.idee = 1; jutt([[muud()[0], 'teine voor on kohalik elu. me ei tea Raplast midagi'], [muud()[1], 'vaata, mis tal klaasi all on'], ['P', 'aus mäng on nõrkadele']]); }
      if (x.leht && !x.spikker && !M.nyyd && !M.raagib) { M.paber({ nimi: 'VASTUSED, ÄRA VAATA', read: [...V2.map((q, i) => [`${i + 1}. ${q.v[q.r]}`, TAHT[q.r]]), ['sink: Lainele, niikuinii', '']], nupp: 'Kirjuta käe peale', fn: () => { x.spikker = 1; G.save(); jutt([['P', 'käe peal. pastakas jooksis natuke'], [muud()[2], 'see sink lõhnab kokkumängu järele']]); } }); }
    },
    nupud(l) { if (!o().leht && !P.sc && ligi(-.4, -5.4, 1.5)) l.push(op('hiili', 'Hiili õlle kallale', nihuta)); else if (M.hoiab) l.push({ ...M.op('yles', 'Tõuse püsti', M.lase), lopp: 1 }); },
    ok: () => !!o().spikker && !M.raagib && !!sees(), skip() { o().leht = o().spikker = 1; M.lopp(); }
  });

  // ---------- a round at the bar
  const telli = () => {
    const l = [G.who, ...muud()].slice(0, 5);
    say(F('helmut'), 'pausi ajal joomine on kohustuslik', 2.2);
    M.kandik({ kes: l.map(k => [k, k == G.who ? 'sina' : NIMI[k]]), valik: ['õlu', 'pits'], kysi: n => n == 'sina' ? 'mida sa ise võtad' : `mida saab ${n}`, lopp: s => {
      const x = o(), i = l.indexOf('habe'); if (i >= 0 && s[i] == 0 && (x.tellvead = (x.tellvead || 0) + 1) < 3) { say(G.who == 'habe' ? 'P' : 'habe', uus('olu', ['õlu on supp. teeme parem shotte', 'kas pitsi pole v', 'sellest saab ainult pissihäda']), 2.6); G.toast('telli uuesti', 'bad'); return; }
      const maksis = G.maksa(12); x.ring = 1; G.add(80, maksis ? 'tegid ringi välja' : 'ring läks Virsiku arvele'); G.drink(G.who == 'habe' ? 'laua' : 'beer'); G.S.drunk = Math.min(100, G.S.drunk + 14); G.fx('gulp'); G.save();
      jutt([[muud()[0], 'klõmm'], [muud()[1], 'veel üks ja ma näen vastuseid ette'], [F('helmut'), 'teine voor. loen aeglaselt, teil on näha kuidas te joote'], ['P', 'tähed hakkasid ujuma']]);
    } });
  };
  const ring = samm({
    id: 'ring', tekst: () => 'vaheaeg: mine leti juurde ja telli kambale ring', start() { M.lase(); }, cont() { }, siht: () => mark(2.4, -5.9, 1.9, 'LETT'),
    nupud(l) { if (!o().ring && ligi(2.4, -5.7, 1.5)) l.push(op('ring', 'Telli ring', telli)); },
    ok: () => !!o().ring && !M.raagib && !P.drink && !!sees(), skip() { o().ring = 1; M.lopp(); }
  });
  const voor2 = voor('voor2', V2, 'k2', 'KOHALIK ELU', () => [[F('helmut'), 'teine voor. mida iga Rapla inimene teab'], [muud()[0], 'me pole iga Rapla inimene']], q => `käe peal, veidi määrdunud: ${TAHT[q.r]}`);

  // ---------- the call from the toilet
  const GREG = ['halloo. ma olen vannis', 'Kak v. see mees ei oska midagi', 'oota, mul on tal üks kiri siin laual', 'vastus on C. ma olen täiesti kindel'];
  const helista = () => {
    let t = 0, koputab = 0, kuni = 2.6, n = 0, luk = 0, teade = 'uks on riivis, Greg võtab toru';
    const c = R(-4.4, -6.1, 0, H2), a = R(-2.3, -5.3, 1.9), b = R(-5, -6.15, 1.2); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, vaade: M.vaade([a.x, a.y, a.z], [b.x, b.y, b.z], [70, 52]) }, { out: ((q) => [q.x, q.y, q.z, q.face])(R(-4.1, -6.1, 0, H2)) }); P.peidus = 1;
    const valja = () => { M.lopp(); kaart.hidden = true; P.peidus = 0; M.lase(); };
    const vahel = mis => { const x = o(); x.koputus = (x.koputus || 0) + 1; koputab = 0; t = 0; kuni = 3; teade = x.koputus >= 3 ? 'Helmut läks õue põõsasse. enam ei koputa' : mis; M.toon(110, .3, .15, 'square'); };
    mang({ nimi: 'kemps', get koputab() { return koputab; }, get luk() { return luk; },
      tick(dt) {
        t += dt; luk -= dt; if ((o().koputus || 0) < 3 && t > kuni) { if (koputab) vahel('Helmut kuulis: "TOAS ON TELEFON"'); else { koputab = 1; t = 0; kuni = 2.6; G.fx('hit'); M.toon(90, .12, .2, 'square'); M.toon(90, .12, .2, 'square', .22); say(F('helmut'), uus('kop', ['kas seal räägitakse v', 'kaua sa seal oled', 'mul on ka häda', 'telefonid on keelatud']), 2); } }
        naita(`<h4><span>KÕNE KEMMERGUST</span><span>${n}/4</span></h4><s style="background:${koputab ? '#a8332c' : '#33546a'}">${koputab ? 'KOPP KOPP KOPP' : 'vaikus ukse taga'}</s><div><b>Greg</b>${n ? GREG[n - 1] : '…tuut…'}</div><i>${koputab ? 'tõmba vett, muidu ta kuuleb' : teade}</i>`);
      },
      nupud: () => [['Küsi Gregilt', () => { if (luk > 0) return; luk = .7; if (koputab) return vahel('rääkisid koputuse peale. Helmut kuulis'); n++; G.fx('pick'); teade = uus('sos', ['sosistasid nagu maksupettur', 'Greg karjub vastu', 'aku on kaks protsenti']); if (n >= 4) { const x = o(); x.greg = 1; valja(); G.add(90, 'helistasid peldikust sõbrale'); G.save(); jutt([['P', 'Greg ütles C'], [muud()[0], 'Gregil pole elus kordagi õigus olnud'], ['P', 'siis see on kõike muud kui C']]); } }], ['Tõmba vett', () => { if (!koputab) { teade = 'vesi läks raisku'; return G.fx('splash'); } koputab = 0; t = 0; kuni = 2.4 + Math.random() * 1.5; G.fx('splash'); teade = uus('vesi', ['Helmut: „no tõmba jah“', 'paagis enam vett ei ole. ta usub ikka', 'kohin kattis kõik']); }], ['Tule välja', valja]]
    });
  };
  const kemps = samm({
    id: 'kemps', tekst: () => o().greg ? 'istu laua taha ja vasta superküsimus' : 'superküsimus: mine kempsu ja helista salaja Gregile', start() { M.lase(); }, cont() { }, siht: () => o().greg ? M.hoiab ? null : mark(MINA[0], MINA[1], 1.7, 'MEIE LAUD') : mark(-4.7, -6.1, 2.4, 'KEMMERG'),
    tick() {
      const x = o(); if (!x.teatas && !M.raagib) { x.teatas = 1; jutt([[F('helmut'), 'seis on kahtlane. tuleb SUPERKÜSIMUS'], [F('helmut'), `${SUPER.q}. mõtlemiseks üks häda`], [muud()[1], 'Greg teab. mine helista peldikust']]); }
      if (x.greg && !x.super && M.hoiab && !M.nyyd && !M.raagib) kysi(SUPER, 0, 'SUPERKÜSIMUS', 'Greg, täiesti kindlalt: C', i => { x.super = 1; vastus(SUPER, i); }, () => jutt([[muud()[0], 'mõtle. Greg ütles C'], [muud()[2], 'jah. ükskõik mis, ainult mitte see']]));
    },
    nupud(l) { const x = o(); if (!x.greg) { if (!P.sc && ligi(-4.3, -6.1, 1.3)) l.push(op('kemps', 'Lukusta end kempsu', helista)); } else if (!P.sc && ligi(MINA[0], MINA[1], 1.5)) l.push(op('istu', 'Istu laua taha', istu)); if (M.hoiab) l.push({ ...M.op('yles', 'Tõuse püsti', () => { P.peidus = 0; M.lase(); }), lopp: 1 }); },
    ok: () => !!o().super && !M.raagib && !!sees(), skip() { o().greg = o().super = 1; M.lopp(); }
  });

  // ---------- the tie-break song
  const LAUL = ['sink2 on1 me1 sü2 da0 me0', 'Lai-2 ne1 pa0 ne1 pro2 tee-1 sid0 pih0 ku1', 'pant1 ri2 hammas1 on0 klaa1 sis2', 'ja1 meie1 joo2 me2 võl1 gu0'];
  const laulma = () => {
    const c = R(-2.9, -7.4, 0, 0), a = R(-1.6, -5.3, 1.8), b = R(-2.9, -7.3, 1.5); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose: (m, t) => { m.armR.rotation.set(-1.5, 0, .3); m.armR.userData.k.rotation.x = -1.6; m.armL.rotation.set(-2.2 + Math.sin(t * 3) * .4, 0, .5); m.torso.rotation.z = Math.sin(t * 2) * .12; }, vaade: M.vaade([a.x, a.y, a.z], [b.x, b.y, b.z], [72, 52]) }, { out: ((q) => [q.x, q.y, q.z, q.face])(R(-2.9, -6.4, 0, PI)) });
    const x = o();
    const piir = vaja(); M.laul({ nimi: `VAJA ${piir}%`, read: LAUL, tempo: .55 + (x.katsed || 0) * .08, votta: () => say(F('laine'), 'see pole ükski päris laul', 2), lopp: osa => {
      M.lase(); x.katsed = (x.katsed || 0) + 1; const hea = osa * 100 >= piir;
      if (!hea && x.katsed < 3) { G.toast('Helmut ei nutnud, proovi uuesti', 'bad'); jutt([[F('helmut'), 'see oli hädakisa. uuesti, aeglasemalt']]); return G.save(); }
      x.laul = 1; G.add(hea ? 150 : 60, hea ? 'laulsid Pantrid lauast välja' : 'Helmut andis haletsusest võidu'); G.save();
      jutt([[F('vaike'), hea ? 'Heino nutab. reetur' : 'see oli nii halb, et ma ei suuda vastu vaielda'], [F('helmut'), `VÕITJA ON ${(x.nimi || NIMED[0]).toUpperCase()}`], [F('laine'), 'ma kaeban valda'], ['P', 'sink siia']]);
    } });
  };
  const laul = samm({
    id: 'laul', tekst: () => `otsustab laul, teil on vaja ${vaja()}%: mine mikrofoni juurde`, start() { M.lase(); }, cont() { }, siht: () => mark(-2.9, -7, 1.9, 'MIKROFON'),
    tick() { const x = o(); if (!x.viik && !M.raagib) { x.viik = 1; const s = (x.mina || 0) - (x.nemad || 0); jutt([[F('helmut'), `seis on ${x.mina || 0} : ${x.nemad || 0}. punkte kontrollib mu naine telefoni teel`], [F('helmut'), s > 0 ? 'ta ütleb, et juhite. majareegel: võit kehtib alles siis, kui juht on laulnud' : s < 0 ? 'ta ütleb, et kaotate. majareegel: kaotaja laulab, et võitjal oleks ka lõbus' : 'ta ütleb VIIK. majareegel: viigi korral laul'], [F('heino'), s > 0 ? 'meie ajal juhtimine ei lugenud' : s < 0 ? 'meie ajal sellise seisuga mindi koju. jala' : 'viik on meie ajal kaotus'], [F('helmut'), s < 0 ? `hea laul ja võit on ikka teie. vaja ${vaja()} protsenti, ma ei tee reegleid` : `laulust on teil vaja ${vaja()} protsenti. mikrofon on seal`]]); } },
    nupud(l) { if (!o().laul && !P.sc && ligi(-2.9, -6.6, 1.5)) l.push(op('mik', 'Võta mikrofon', laulma)); },
    ok: () => !!o().laul && !M.raagib && !!sees(), skip() { o().laul = 1; M.lopp(); }
  });

  // ---------- the ham
  const koerKoht = () => koer ? [koer.x, koer.z] : [RING[0] + RING[2], RING[1]];
  const tiri = () => { const [kx, kz] = koerKoht(), c = R(kx + .75, kz + .1, 0, -H2), a = R(kx + .5, kz + 2, 1.9), b = R(kx + .2, kz, .2); M.hold({ x: c.x, y: c.y, z: c.z, face: c.face, pose(m, t) { m.torso.rotation.x = .5 + Math.sin(t * 6) * .1; for (const k of [m.armL, m.armR]) k.rotation.x = -1.2; }, vaade: M.vaade([a.x, a.y, a.z], [b.x, b.y, b.z], [72, 52]) }, { out: [P.p.x, P.p.y, P.p.z, P.face] }); if (koer) koer.g.rotation.y = R(kx, kz, 0, H2).face; M.vahel({ nimi: 'SINK: SINU v VIRSIKU', nupud: ['Tiri', 'Meelita'], mitu: 12, teeb: k => { if (koer && Math.random() < .35) say({ p: koer.g.position, sy: -1.2, id: 'rvk' }, pick(['urr', 'URRR', 'mmmrh']), 1); }, lopp: () => {
    const x = o(); M.lase(); x.tiris = 1; G.add(150, 'sul on nüüd singi nöör'); G.fx('nom'); G.save();
    jutt([['P', 'ma sain nööri kätte'], ['habe', 'TUBLI PENI. see on minu koer'], [kes('euro'), 'see sink oli kuus eurot kilo'], [F('laine'), 'koer võitis. seda ma suudan taluda']]);
  } }); };
  const sink = samm({
    id: 'sink', tekst: () => o().sink ? 'Virsik viis singi ära, püüa kinni' : 'võta Helmuti laualt auhind', start() { }, cont() { },
    siht: () => { if (!o().sink) return mark(-.1, -6, 1.9, 'SINK'); if (o().tiris) return null; const [x, z] = koerKoht(); return mark(x, z, 1.1, 'VIRSIK'); },
    nupud(l) {
      const x = o(); if (!x.sink) { if (ligi(-.4, -5.4, 1.5)) l.push(op('sink', 'Võta sink', () => { x.sink = 1; G.fx('hit'); say({ p: V(), ...F('helmut') }, 'palju õnne. hoia kõvasti', 2); jutt([['P', 'kust see koer tuli'], [kes('habe'), 'ta tunneb singi auhinnatseremooniat'], [kes('kerb'), 'jookseb ringi. klassika']]); G.save(); })); }
      else if (!x.tiris && koer && ligi(koer.x, koer.z, 1.7)) l.push(op('haara', 'Haara singist', tiri));
    },
    ok: () => !!o().tiris && !M.raagib && !!sees(), skip() { o().sink = o().tiris = 1; M.lopp(); }
  });

  return {
    id: 'rapla_viktoriin', nimi: 'Külaviktoriin', sammud: [lauda, voor1, spikker, ring, voor2, kemps, laul, sink],
    lopp() { M.kinni(); P.peidus = 0; lammuta(); toa = null; for (const g of Object.values(G.ALL)) g.rv = null; kaart.remove(); tokk.remove(); stiil.remove(); document.body.classList.remove('lm'); }
  };
});
