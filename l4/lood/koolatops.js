// "Koolatops": 70 seconds at a table in McDonald's Viru, pouring into the soda cup while nobody looks. The game itself is in osad/burks.js, it can also be played at any other burger table without this story.
Lugu(G => {
  const B = G.varu.burks, { W, P } = G, o = () => G.S.lugu.o, sees = () => { const r = B.siin(); return r && r.q.kett ? r : null; }, istub = () => !!P.sc?.iste && !!sees();
  const laud = () => { const r = sees(), s = r?.q.oma?.[0]; if (!s) return [541.3, P.p.y + 2, -983, 'MÄKK']; const [x, z] = W.linna(r.K.raam, s.x, s.z); return [x, r.K.raam.y + 1.9, z, 'MEIE LAUD']; }, alga = () => B.koolatops({ lopp: z => { if (G.S.lugu?.id != 'koolatops') return; if (!z.ml && z.why != 'tabas') return G.toast('mitte tilkagi. istu ja vala', 'bad'); /* giving up at once is not a game played */ o().z = z; } });
  return { id: 'koolatops', nimi: 'Koolatops', sammud: [
    { id: 'istu', todo: () => sees() ? 'istu laua taha, selg kaamera poole' : 'mine tagasi Mäkki', mark: laud, start() { B.say('P', 'üks laud, üks tops, null tunnistajat'); }, ok: istub },
    { id: 'vala', todo: () => B.mang ? 'vala kui kõik kolm mujale vaatavad' : istub() ? 'nüüd vala' : 'istu tagasi laua taha', mark: () => istub() ? null : laud(), start() { alga(); }, cont() { }, opts(l) { if (!B.mang && istub()) l.unshift({ ...G.op('kt_alga', 'Alusta valamist', alga), sc: 1 }); }, ok: () => !!o().z, jata() { B.lopeta(); }, skip() { B.lopeta(); o().z = { ml: 0 }; } },
    { id: 'lopp', todo: () => 'ohka kergendatult', cont() { o().t = 1; }, start() { const z = o().z || { ml: 0 }, r = Math.min(40, Math.floor(z.ml / 8)); o().t = 3.4; if (r) { G.eur += r; G.toast(`poisid vedasid kihla sinu peale, ${r} €`); } B.say('P', z.why == 'tabas' ? 'kolm paari silmi, üks süütu nägu' : z.ml > 200 ? 'see ei ole enam koola, see on arstiabi' : z.ml > 90 ? 'koristaja ütles et ma olen eeskuju' : 'mullid jäid alles, au ka', 3); }, tick(dt) { o().t -= dt; }, ok: () => !(o().t > 0) }
  ], lopp() { B.lopeta(); } };
});
