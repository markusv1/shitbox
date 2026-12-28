// The long drive left out: in a car with a goal more than 1.5 km of road away a button "Maga sihtkohani". Another of the gang takes the wheel, dark, a few lines and the kilometres, and the car with everybody in it stands on the street at the goal. The clock, the drink and the bladder go on by the time the drive takes.
// Saved when he presses and never on the way, so closing the page means waking where he fell asleep. G.varu.magama = { mine({ x, z }), sobib(m), miks(), kaib }. A step of a story may say magama: false when the drive itself is the task.
Osa(G => {
  const { P, W } = G, H = Math.hypot, KAUGE = 1500, KMH = 80, $ = i => document.getElementById(i), pick = l => l[Math.random() * l.length | 0], R = s => s.split(' | '), eel = new Map(), uus = l => { const k = l.filter(s => s !== eel.get(l)), s = pick(k.length ? k : l); eel.set(l, s); return s; };
  // steps where the driving is what is done: a race, passengers, things that fall off, the clock
  const ISE = { voidusoit: /^soit$/, taksojuht: /^(rool|klient)/, savisaar: /^buss$/, esmaspaev: /^vedu$/, kulleriots: /^tellimus/, ylevaatus: /^(test|tagasi)$/, parnu_pakime: /^soit$/ };
  const KEELAB = {
    mendid: R('mendid on sabas, kes siis magab | politsei taga, silmad lahti'), ise: R('see sõit ongi ülesanne, silmad lahti | seda peab ise sõitma, vabandust | maga pärast, praegu sõida'),
    teed: R('sinna ei vii ükski tee, isegi mitte halb | tee sinna on veel ehitamata, lint on juba lõigatud'), paak: R('paak on tühi, unes ka ei sõida'), ligi: R('see on siinsamas, isegi silm ei jõua kinni vajuda'),
    ootab: R('kaart alles tuleb, keera seniks külge | keegi otsib alles kaarti, proovi kohe uuesti'),
    kadus: R('juht keeras ringi ja ärkasid samas kohas | keegi ei leidnud teed üles, sama koht')
  };
  // R: the one at the wheel, M: another one, P: he himself, A: the car
  const JUTT = [
    [['R', 'anna rool siia, sa juba norskad'], ['P', 'ma ei maga, ma vaatan sissepoole'], ['R', 'kolmandat kilomeetrit järjest']],
    [['R', 'kes selle istme nii taha lükkas'], ['M', 'seal oli kasti koht'], ['R', 'kast sõidab nüüd ees']],
    [['M', 'kas me oleme juba seal'], ['R', 'me pole veel parklast väljas'], ['M', 'aga nüüd']],
    [['R', 'kaart ütleb paremale'], ['M', 'see on raadio'], ['R', 'raadiol oli õigus']],
    [['P', 'hrrrr püüü'], ['M', 'ta norskab teises käigus'], ['R', 'panen siis kolmanda']],
    [['M', 'pea kinni, mul on häda'], ['R', 'sa just käisid'], ['M', 'see oli eelmine häda']],
    [['R', 'mis see punane tuli siin on'], ['M', 'see on foor'], ['R', 'ei, armatuuril']],
    [['M', 'miks kõik signaali lasevad'], ['R', 'nad tunnevad meid'], ['M', 'sellepärast lasevadki']]
  ], MAAL = [
    [['R', 'vasakul on põld'], ['M', 'paremal ka'], ['R', 'siis oleme õigel teel']],
    [['M', 'vaata, põder'], ['R', 'kus kohas'], ['M', 'enam mitte kuskil, ta kartis meid']],
    [['R', 'loe mulle silte ette'], ['M', 'Risti, Rist, Ristiküla'], ['R', 'loe parem vaikselt']]
  ], YKSI = [
    [['A', 'maga, ma tean seda teed'], ['P', 'sa oled auto'], ['A', 'ja sina oled pagas']],
    [['A', 'keeran siit vasakule'], ['P', 'zzz jaa'], ['A', 'küsisin ainult viisakusest']],
    [['P', 'kes seda autot juhib'], ['A', 'mitte keegi'], ['P', 'okei, sõida siis tasa']]
  ], VEEL = R('ikka veel sõidame | küsin korra teed | see ring oli ilus, teeme veel ühe | pood oli teel, viis minutit | kaart on tagurpidi, kohe'), KOHAL = R('tõuse, oleme kohal | kohal. sa ilastasid turvavöö täis | siin see ongi, ise tahtsid | ärka, mul sai kütusest villand'), ISEK = R('auto parkis paremini kui mina | kes mind siia sõitis | magasin nagu pagas');
  const NIMI = { geg: 'Greg', boge: 'Boge', vargas: 'Alx', euro: 'Kakk', habe: 'Torja', kerb: 'Kerb' }, KAINUS = ['geg', 'vargas', 'euro', 'boge', 'habe', 'kerb'];
  const st = document.createElement('style'); st.textContent = '#magama{position:fixed;inset:0;z-index:4;background:#0b0d12;color:#f2efe6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font:22px/1.2 "Lilita One","Arial Black",sans-serif;text-align:center;padding:16px;touch-action:none;transition:opacity .8s}#magama[hidden]{display:none}#magama b{color:#ee6b16;font-size:28px;font-weight:400}#magama i{display:block;width:min(70vw,420px);height:14px;border-radius:7px;background:#2a2d36;overflow:hidden}#magama i u{display:block;height:100%;width:0;background:#ffd98a;border-radius:7px}#magama p{margin:0;min-height:2.4em;max-width:min(86vw,560px)}#magama p em{font-style:normal;color:#ffd98a}#magama small{opacity:.55;font-size:14px}';
  document.head.append(st); const kast = document.createElement('div'), el = (t, s = '') => { const e = document.createElement(t); e.textContent = s; return e; }, pea = el('b'), riba = el('i'), joon = el('u'), kmid = el('span'), rida = el('p'); kast.id = 'magama'; kast.hidden = true; riba.append(joon); kast.append(pea, riba, kmid, rida, el('small', 'puuduta, et kiiremini')); document.body.append(kast);
  let s = null, soov = null; const juht = () => G.varu.juht;
  const kiiremini = () => { if (s && s.t > .8) s.kiire = 1; }; kast.addEventListener('pointerdown', e => { e.preventDefault(); kiiremini(); }); addEventListener('keydown', e => { if (!e.repeat && ['Space', 'Enter', 'KeyE'].includes(e.code)) kiiremini(); });
  const lopp = () => { if (s) { s.valmis?.(); s = null; } soov = null; kast.hidden = true; };
  setInterval(() => { if (s && s.S !== G.S) lopp(); else if (s) kast.hidden = G.S.mode != 'play'; }, 200);

  const sobib = m => m > KAUGE && P.car && !P.sc && !P.lend && !P.drink && !s && !G.siire && !G.cine && !W.ilm && !W.tuba && !G.varu.lada?.soidab && !G.car.oma && !G.car.touks && G.car.liik != 'touks' && !(G.car.uju > 0) && !G.varu.vaikus && !G.varu.nupud?.kuseb;
  function miks() {
    const l = G.S.lugu, q = G.lugu1?.sammud?.[l?.i]; if (G.varu.politsei?.taga) return uus(KEELAB.mendid); if (q && (q.magama === false || ISE[l.id]?.test(q.id)) || G.S.hand == 'r1tort') return uus(KEELAB.ise);
    if (G.car.id == 'volvo' && G.S.volvo?.kytus <= 0) return uus(KEELAB.paak); return '';
  }
  // called from the button or the telephone: it starts when the arrow has the way
  function mine(q) { const m = miks(); if (m) { G.toast(m, 'bad'); return false; } if (!q || !sobib(1e9)) return false; soov = { S: G.S, x: q.x, z: q.z, t: 0 }; return true; }
  function alusta(q, m) {
    const seltsis = G.crew.filter(g => g.st == 'sees' && !g.own), juhib = KAINUS.map(id => seltsis.find(g => g.id == id)).find(Boolean), teine = pick(seltsis.filter(g => g !== juhib)) || (juhib ? P : null), c = G.car, l = juhib ? uus(m > 25000 && Math.random() < .6 ? MAAL : JUTT) : uus(YKSI);
    G.save(); s = { S: G.S, x: q.x, z: q.z, tn: q.tn, m, c, juhib, l: l.map(([k, t]) => [k == 'R' ? NIMI[juhib.id] : k == 'A' ? c.nimi || 'Auto' : k == 'M' && teine !== P ? NIMI[teine.id] : NIMI[G.who], t]), t: 0, n: -1, w: 0, osa: 'sinna', t0: performance.now(), out: [P.p.x, P.p.y, P.p.z, P.face], auto: [c.p.x, c.p.z, c.face], kell: G.S.kell, siht: G.S.kaart?.siht };
    pea.textContent = juhib ? `${NIMI[juhib.id]} võtab rooli` : 'Auto teab ise teed'; rida.textContent = ''; joonista(0); kast.style.opacity = 0; kast.hidden = false; kast.offsetWidth; kast.style.opacity = 1; const s1 = s;
    G.hamar(() => { if (s !== s1) return; W.tuba && G.teeValja(); const [x, z] = q.tn.d > 40 ? [q.tn.x, q.tn.z] : [q.x, q.z]; G.tele(x, z, c.face); hoia(x, z, c.face); s.laeb = 1; W.oota(P.p, true); return new Promise(ok => { s1.valmis = ok; }); }, .8).then(() => { if (G.S !== s1.S || !s1.lopus) return; G.save(); if (s1.lopus !== 1) return G.toast(s1.lopus, 'bad'); G.hiljem(.3, () => G.say(juhib || P, uus(juhib ? KOHAL : ISEK), 3)); });
  }
  const hoia = (x, z, a) => { P.sc = s.sc = { x, y: W.on(x, z) ? W.support(x, z, W.ground(x, z) + 1) : 0, z, face: a, kinni: 1, out: s.out, vaade: c => { c.position.set(x, P.p.y + 40, z); c.lookAt(x + 1, P.p.y, z + 1); } }; P.p.set(x, P.sc.y, z); };
  const km = v => (v / 1000).toFixed(1).replace('.', ','); function joonista(u) { joon.style.width = u * 100 + '%'; kmid.textContent = `${km(s ? s.m * u : 0)} / ${km(s?.m || 0)} km`; }
  const utle = (kes, t) => { const e = el('em', kes ? kes + ': ' : ''); rida.replaceChildren(e, t); };

  // ---------- where to stand: the lane nearest to the goal that is dry, open, free and no tram's
  const roobas = (x, z) => { for (const t of W.tiles.values()) if (t.r && x > t.x - 3 && z > t.z - 3 && x < t.x + 259 && z < t.z + 259) for (const r of t.r) if (r.c == 5 || r.c == 6) for (let i = 1; i < r.pts.length; i++) { const [a, b] = r.pts[i - 1], [c, d] = r.pts[i], u = G.clamp(((x - t.x - a) * (c - a) + (z - t.z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1), 0, 1); if (H(t.x + a + (c - a) * u - x, t.z + b + (d - b) * u - z) < 2.6) return true; } return false; };
  function hea({ x, z, a, jalg, saar }) {
    if (jalg || saar || !W.on(x, z) || W.hoone(x, z) || W.vesi(x, z) !== null) return false; const dx = Math.sin(a), dz = Math.cos(a), y = W.support(x, z, W.ground(x, z) + 1); if (Math.abs(y - W.ground(x, z)) > .6) return false;
    let h = y; for (let u = -2.2; u < 9; u += 1.1) { const X = x + dx * u, Z = z + dz * u, m = W.mask(X, Z); if (!W.on(X, Z) || m < 20 || m > 24) return false; h = W.support(X, Z, h + .5); if (W.hits(X, h + .1, Z, .95, 1.4) || W.vesi(X, Z) !== null || u < 2.5 && roobas(X, Z)) return false; }
    for (const q of W.liikuv) if (q.p !== s?.c.p && H(q.p.x - x, q.p.z - z) < (q.l || 2) + 5) return false; return W.autoPaaseb(x, z, y);
  }
  function koht(gx, gz, tn) { // tn: the street nearest to a goal that has none beside it (in the water, on a beach): of the places there the one from where he can walk nearest to it
    const kaugel = tn?.d > 40, [cx, cz] = kaugel ? [tn.x, tn.z] : [gx, gz];
    const l = [], on = new Set(); for (let r = 0; r <= 170; r += r < 40 ? 8 : 16) for (let i = 0, n = r ? r < 40 ? 8 : 14 : 1; i < n; i++) { const q = G.varu.teed?.lahim(cx + Math.sin(i / n * 6.283) * r, cz + Math.cos(i / n * 6.283) * r); if (!q) continue; const k = Math.round(q.x / 3) + ',' + Math.round(q.z / 3); if (!on.has(k)) { on.add(k); l.push([H(q.x - gx, q.z - gz), q]); } }
    l.sort((a, b) => a[0] - b[0]); if (!kaugel) { for (const [d, q] of l) if (d < 320 && hea(q)) return q; return null; }
    const head = [], p = P.p.clone(); let b = null; for (const [d, q] of l) { if (head.length > 3 || d > 430) break; if (head.some(o => H(o.x - q.x, o.z - q.z) < 45) || !hea(q)) continue; head.push(q); P.p.set(q.x, W.support(q.x, q.z, W.ground(q.x, q.z) + 1), q.z); const t = juht().leitav(gx, gz); P.p.copy(p); if (!b || t.d < b[0] - 8) b = [t.d, q]; if (t.ok || t.d < 6) break; } return b?.[1] || null;
  }

  // ---------- the ride
  const valmis = () => s.laeb && W.koik(P.p, true) && W.on(P.p.x, P.p.z), pane = (x, z, a) => { P.sc = null; G.kutsu(s.c.id, x, z, a); P.p.copy(s.c.p); P.face = a; G.autosse(true, s.c); G.carAt(); }, valja = txt => { const v = s.valmis; s.lopus = txt; s.osa = 'lopp'; kast.style.opacity = 0; const s1 = s; setTimeout(() => { if (s === s1) { s = null; kast.hidden = true; } }, 900); v?.(); };
  function tagasi(txt) { const [x, , z, a] = s.out; s.osa = 'tagasi'; s.txt = txt; s.w = 0; s.t0 = performance.now(); s.aeg = 0; if (G.S.kaart) G.S.kaart.siht = s.siht; G.tele(x, z, a); hoia(x, z, a); W.oota(P.p, true); }
  function kohal(q) { // what the hours do: the same as when the game runs, only nobody passes out or wets himself of it
    const tunnid = s.m / 1000 / KMH, sek = tunnid * 60, S = G.S, n = G.varu.nupud, v = S.volvo; if (!G.varu.kellSeis) { G.varu.magas = 1; S.kell = (s.kell + Math.max(tunnid, s.t / 3600)) % 24; } S.drunk = Math.max(0, S.drunk - sek * (.022 + S.drunk * .0006)); if (n) n.kusi = Math.max(n.kusi, Math.min(88, n.kusi + sek * .05)); if (s.c.id == 'volvo' && v) { v.kytus = Math.max(Math.min(v.kytus, .12), v.kytus - s.m / 12000); v.km = (v.km || 0) + s.m / 1000; }
    pane(q.x, q.z, q.a); joonista(1); G.varu.juht?.lahti?.(); valja(1);
  }
  function samm(dt) {
    s.t += dt; if (s.osa == 'lopp') return; const kestab = s.l.length * 2.1 + .9, nyyd = performance.now(), aeg = s.aeg = (s.aeg || 0) + Math.min(1, (nyyd - s.t0) / 1000); s.t0 = nyyd; /* a locked phone is no slow map */ if (P.sc !== s.sc && s.laeb) { if (!P.car) hoia(P.p.x, P.p.z, P.face); else return lopp(); } // a story moved him
    if (s.osa == 'tagasi') { if (valmis() || aeg > 8) { const [x, z, a] = s.auto; pane(x, z, a); valja(s.txt); } return; }
    const n = Math.floor((s.t - .9) / 2.1); if (n >= 0 && n != s.n) { s.n = n; if (n < s.l.length) utle(...s.l[n]); else if (n > s.l.length) utle('', uus(VEEL)); }
    joonista(Math.min(.96, s.t / kestab * .96)); if (aeg > 32 || s.t > 90) return tagasi(uus(KEELAB.kadus)); if (!valmis() || !s.kiire && s.t < kestab) return;
    if ((s.w -= dt) > 0) return; s.w = .25; s.proov = (s.proov || 0) + 1; let q = null; try { q = koht(s.x, s.z, s.tn); } catch (e) { G.viga('magama', e); } if (!q) return void (s.proov > 24 && tagasi(uus(KEELAB.teed)));
    if (H(q.x - P.p.x, q.z - P.p.z) > 22) { hoia(q.x, q.z, q.a); s.w = .1; return; } kohal(q); // the last streets are looked at from near
  }
  G.varu.magama = { mine, miks, sobib, koht, hea, KAUGE, get kaib() { return !!s; }, laused: () => [JUTT, MAAL, YKSI, VEEL, KOHAL, ISEK, KEELAB] };
  return {
    id: 'magama', start: lopp, cont: lopp, quiet: () => !!s,
    tick(dt) {
      if (s) return samm(dt); if (!soov) return; if (soov.S !== G.S || !sobib(1e9)) return void (soov = null); const j = juht(), q = j?.siht, m = j?.autoga || soov.t > 3 && { m: j.maa(soov) }, tn = q && j.tanavani(soov); soov.t += dt; if (q && H(q.x - soov.x, q.z - soov.z) < 90 && m && tn !== undefined) { const v = soov; soov = null; if (!tn) return G.toast(uus(KEELAB.teed), 'bad'); if (m.m < KAUGE) return G.toast(uus(KEELAB.ligi), 'bad'); alusta({ ...v, tn }, m.m); } else if (soov.t > 12) { soov = null; G.toast(uus(KEELAB.ootab), 'bad'); } /* the map of the streets has not come yet */
    },
    opts(o) { const j = P.car && !G.car.lend && juht(), q = j && j.siht; if (!q || q.liik == 'pakub' || !sobib(j.maa(q)) || !j.tanavani(q) /* no street near it: not offered at all */ || o.some(n => /^(Sõida |Pane Pärnu|Keri linnast)/.test(n.label))) return; /* a story's own way of leaving the drive out goes before this */ o.push({ ...G.op('magama', 'Maga sihtkohani', () => mine({ x: q.x, z: q.z })), jrk: 1.9, lopp: 1 }); }
  };
});
