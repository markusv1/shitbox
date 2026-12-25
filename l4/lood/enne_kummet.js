// "Enne kümmet": it is 21:52, everybody says once what he wants, the shop closes at ten. Buy it from memory and bring it back. Shelves and till are the shop's own (l4/osad/alko.js).
Lugu(G => {
  const { P, say, toast, pick } = G, o = () => G.S.lugu.o, A = () => G.varu.alko, AEG = 120, PIKAD = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' };
  const MAITSE = { habe: ['Laudur', 'Metsavaht', 'Karu Kurk', 'Kalamaja Selge', 'Põhjakonn'], kerb: ['Kange Vanaema õlu', 'Sadama õlu', 'Kerbi Köhaõlu', 'Must Konn tume õlu'], euro: ['Vaese Mehe Kristall', 'Alkovaba õlu', 'Sadama õlu', 'Kali Vana Hea'], vargas: ['Monster must', 'Monster roheline', 'Longero arbuus', 'Buss nr 3'], boge: ['Longero klassik', 'Saunalongero', 'Koorekummitus', 'Ürdiõudus'] };
  const UTLEB = { habe: k => `mulle ${k}. õlut tood, tõstan sind üle katuse`, kerb: k => `${k}, ja ära loksuta`, euro: k => `${k}. odav. ma ütlesin odav`, vargas: k => `jorr. ${k}`, boge: k => `${k}, arsti käsul` };
  const OIGE = { habe: 'SEE. SEE ON SEE', kerb: 'ilus mees, mäletab', euro: 'ja raha tagasi v', vargas: 'JORRR', boge: 'ravi saabus' }, VALE = { habe: 'mis supp see on', kerb: 'ma ei joo seda. joon küll', euro: 'sa maksid ja VALE', vargas: 'tao pihku, see pole see', boge: 'ma lähen pikali, sinu süü' };
  const nimi = id => PIKAD[id] || id, leht = () => G.vali('Jäta meelde', o().soov.map(([id, k]) => ({ label: `${nimi(id)}: ${A().leia(k).nimi}`, fn: () => { say(P, pick(['meeles. vist', 'kordan peas, pea on mujal', 'selge nagu Laudur']), 2); o().luges = 1; } })));
  function uus() {
    const s = o(), kes = ['habe', 'boge', 'vargas', 'euro', 'kerb'].filter(id => id != G.who).sort(() => Math.random() - .5).slice(0, 3), v = [];
    s.soov = kes.map(id => { let n; do n = pick(MAITSE[id]); while (v.includes(n)); v.push(n); return [id, A().KAUP.find(p => p.nimi == n).k]; }); s.t = 0; s.luges = 0; s.korv = []; s.ostetud = 0;
    s.soov.forEach(([id, k], i) => G.hiljem(.3 + i * 2.2, () => { const g = G.crew.find(g => g.id == id); if (g && !o().luges) say(g, UTLEB[id](A().leia(k).nimi), 2.4); }));
  }
  const kell = () => { const h = 21 + (52 + Math.min(AEG, o().t || 0) / AEG * 8) / 60; G.S.kell = h; G.varu.kellSeis = true; }, kella = () => `21:${String(52 + Math.min(7, (o().t || 0) / AEG * 8 | 0)).padStart(2, '0')}`;
  function uuesti(miks) { say(P, miks, 3); toast('uuesti: kell on jälle 21:52', 'bad'); G.S.lugu.i = 0; uus(); G.hiljem(3.5, () => { if (G.S.lugu?.id == 'enne_kummet' && !o().luges) leht(); }); }
  // the shop asks these while the story is on
  function konksud() {
    if (!A()) return;
    A().korv = p => { const s = o(); if (s.korv.length >= 5) return toast('korv on täis', 'bad'); s.korv.push(p.k); G.fx('clank'); toast(`korvis: ${p.nimi}`, ''); };
    A().maksa = ut => { const s = o(); if (s.ostetud) return ut('juba makstud, mine', 2.4); if (!s.korv.length) return ut('tühi korv. kas see ongi su tellimus', 3); if (s.korv.length < s.soov.length) return ut(`neid on ${s.soov.length} sõpra, mitte ${s.korv.length}. ma oskan lugeda`, 3); G.vali('Korvis', [{ label: `Maksa: ${s.korv.map(k => A().leia(k).nimi).join(', ')}`, fn: () => { s.ostetud = 1; G.fx('cash'); ut(pick(['poiste raha v. sul endal sellist pole', 'kott kaks senti, häbi tasuta', 'kell on napilt. jookse']), 3); } }, { label: 'Tühjenda korv', fn: () => { s.korv = []; ut('pane ise tagasi. ei pane? muidugi', 3); } }]); };
  }
  const poes = () => G.kus?.sees?.id == 'cityalko', jookseb = dt => { o().t += dt; kell(); if (o().t >= AEG && !o().ostetud) { say(P, 'KELL ON KÜMME LÄBI', 3); uuesti('Galina keeras luku, mina jäin klaasi taha nutma'); } };
  const uks = () => [-285, G.ground(-285, -1567) + 2, -1567, 'CITYALKO'];
  return {
    id: 'enne_kummet', nimi: 'Enne kümmet',
    sammud: [
      { id: 'meelde', todo: () => 'jäta meelde, mida poisid tahavad', start() { G.S.ek ??= G.S.kell; uus(); konksud(); kell(); G.hiljem(7, () => { if (G.S.lugu && !o().luges) leht(); }); }, cont() { konksud(); kell(); }, tick() { kell(); },
        opts(l) { l.unshift(G.op('ek_selge', 'Selge, jooksen', () => { o().luges = 1; }), G.op('ek_leht', 'Ütle uuesti', leht)); }, ok: () => !!o().luges },
      { id: 'pood', todo: () => `jookse CityAlkosse, kell ${kella()}`, mark: uks, start() { konksud(); say(P, 'jalad, nüüd on teie aeg', 2.4); }, cont() { konksud(); kell(); }, tick: jookseb, ok: poes },
      { id: 'ostud', todo: () => `riiulitelt korvi ja kassasse (${o().korv?.length || 0} / ${o().soov?.length || 3}), kell ${kella()}`, mark: () => poes() ? null : uks(), start() { konksud(); }, cont() { konksud(); kell(); }, tick: jookseb, ok: () => !!o().ostetud },
      { id: 'vii', todo: () => poes() ? 'mine välja, poisid ootavad' : 'vii kott poistele tagasi', mark: () => poes() ? null : [-330, G.ground(-330, -1560) + 2, -1560, 'POISID'], start() {}, cont() { kell(); }, tick() { kell(); },
        opts(l) {
          if (poes() || Math.hypot(P.p.x + 330, P.p.z + 1560) > 9) return;
          l.unshift(G.op('ek_jaga', 'Jaga kott laiali', () => {
            const s = o(), j = [...s.korv]; let oiged = 0;
            s.soov.forEach(([id, k], i) => { const n = j.indexOf(k), on = n >= 0; if (on) { j.splice(n, 1); oiged++; } const g = G.crew.find(g => g.id == id); G.hiljem(.2 + i * 1.3, () => say(g || P, (on ? OIGE : VALE)[id], 2.2)); });
            if (oiged < s.soov.length) return G.hiljem(4.4, () => uuesti(oiged ? `${oiged} õiget, ülejäänu oli luule` : 'mitte ühtegi. ma ostsin endale meeldiva koti'));
            s.valmis = 1;
          }));
        }, ok: () => !!o().valmis },
      { id: 'lopp', todo: () => 'joo ära, mis üle jäi', start() { o().t2 = 5; G.hiljem(4.2, () => say(P, 'kõik õige. esimene kord elus, pange kuupäev kirja', 3)); G.hiljem(.5, () => G.fx('big')); }, cont() { o().t2 = 2; }, tick(dt) { o().t2 -= dt; }, ok: () => o().t2 <= 0 }
    ],
    lopp() { G.varu.kellSeis = false; if (A()) A().korv = A().maksa = null; G.S.kell = G.S.ek ?? 16; G.S.ek = null; }
  };
});
