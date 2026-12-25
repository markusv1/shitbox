// "Jääauk": one go in the hole against the stopwatch of Ken-Marten, again and again. The record is S.sulps.parim, the same one as without the story. S.lugu.o: { eel the old record, n seconds, t }
Lugu(G => {
  const { P, pick } = G, A = G.varu.sulps, o = () => G.S.lugu.o ||= {}, L = [-1.5, .4, -12]; let kaib = 0;
  const mark = () => { const s = A.s, q = s.riie == 'ujukad' ? A.pt(...L) : A.pt(-3.4, 2.2, -3.2); return A.ruum() ? null : [q.x, q.y, q.z, s.riie == 'ujukad' ? 'REDEL' : 'RIIDED']; }, siht = () => Math.min(90, Math.max(12, (o().eel || 0) + 1)), hoia = () => { A.sunni('ken', 'kai'); if (!A.vees()) A.enne = null; };
  return {
    id: 'jaaauk', nimi: 'Jääauk',
    sammud: [
      { id: 'valmis', todo: () => A.s.riie == 'ujukad' ? 'mine redeli juurde' : 'pane ujukad jalga', mark, start() { o().eel = A.s.parim || 0; hoia(); A.jutt([['ken', o().eel ? `sinu rekord on ${o().eel}. mu ema teeb ${o().eel + 7}` : 'esimene kord v. ma võtan graafiku lahti'], ['P', A.uus('jaP', ['kus su ema on', 'pane kell käima ja suu kinni', 'ma teen selle ühe jalaga'])], ['ken', 'hinga rahulikult. kes rabeleb, see külmub'], ['endel', 'kes ei rabele, see ka']]); }, cont: hoia, ok: () => { const [x, z] = A.koh(P.p.x, P.p.z); return A.s.riie == 'ujukad' && !A.ruum() && !P.sc && z < -8.2 && x > -4 && x < 1; }, skip() { A.riie('ujukad'); } },
      { id: 'vees', todo: () => A.vees() ? 'hinga kui riba jõuab lõppu, ära kiirusta' : `redelist alla, siht ${siht()} s`, mark: () => A.vees() ? null : mark(), start() { this.cont(); }, cont() { kaib = 0; hoia(); }, tick() { A.enne = q => { if (kaib) return; kaib = 1; A.vette({ ...q, vaja: siht(), lopp: n => { kaib = 0; if (G.S.lugu?.id == 'jaaauk') o().n = Math.max(1, n); } }); }; }, jata() { A.enne = null; }, ok: () => o().n > 0, skip() { o().n = 5; } },
      { id: 'aeg', todo: () => 'kuula mis kell ütleb', cont() { A.enne = null; o().t = 1; }, /* paid already */ start() { const s = o(), r = s.n > s.eel, e = Math.min(15, Math.round(s.n / 3)); s.t = 7; A.enne = null; G.eur = G.S.eur + e; G.fx(r ? 'big' : 'cash'); G.toast(`${s.n} s${r && s.eel ? ', UUS REKORD' : ''}, +${e} €`, 'huge'); A.jutt([['ken', r ? A.uus('jaR', ['see on nüüd tabelis. kõige üleval. minu all', 'ma pean su ära mõõtma. kirstu jaoks']) : A.uus('jaE', [`rekord jäi alles, ${s.eel}. su varbad mitte`, 'graafik läks alla. ma joonistan selle punaseks'])], ['endel', A.uus('jaN', ['kuuekümne esimesel olin ma seal kevadeni', 'tubli. nüüd viina, muidu jääd meelde', 'minu kass oli kauem. ta on seal siiani'])], ['P', A.uus('jaV', ['ma tahan nüüd kohta kus on soe. põrgut näiteks', 'andke mulle midagi. mida iganes', 'kas huuled peavad kaasas käima'])]]); }, tick(dt) { o().t -= dt; }, ok: () => o().t <= 0 }
    ],
    lopp() { A.enne = null; A.sunni('ken', null); }
  };
});
