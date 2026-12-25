// The train between Rapla and Tallinn: a button on the platform, a short black ride with the crew talking, and one stands at the other station. The car stays where it was left. Nothing is paid before arriving, so closing the page midway leaves one where the ride began.
Osa(G => {
  const HIND = 4;
  // station frames; ala: where the button is, maha: where one gets off (both in the metres of the station)
  const J = {
    rapla: { koht: 'rapla_jaam', x: 5854.2, z: 48318.95, a: 2.128, ala: [[-30, 13.8, 46, 19.9]], maha: [8, 17.6], suund: Math.PI, sinna: 'tln', nupp: 'Sõida Tallinna', nimi: 'Rapla' },
    tln: { koht: 'perroonid', x: -215.99, z: -1382.6, a: .5751, ala: [[20, 17.6, 66, 24]], maha: [52, 21], suund: Math.PI / 2, sinna: 'rapla', nupp: 'Sõida Raplasse', nimi: 'Balti jaam' }
  };
  const maailma = (j, [x, z]) => [j.x + x * Math.cos(j.a) + z * Math.sin(j.a), j.z - x * Math.sin(j.a) + z * Math.cos(j.a)];
  const kohal = (j, p) => { const dx = p.x - j.x, dz = p.z - j.z, x = dx * Math.cos(j.a) - dz * Math.sin(j.a), z = dx * Math.sin(j.a) + dz * Math.cos(j.a); return j.ala.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1); };
  const JUTUD = {
    tln: [[['saatja', 'uksed sulguvad'], ['mees', 'kas õlu sai kaasa v'], ['mees', 'õlu jäi perroonile'], ['saatja', 'järgmine peatus Kohila']], [['mees', 'ma magan Ülemisteni'], ['mees', 'sa ei ärka kunagi'], ['saatja', 'pilet v'], ['mees', 'tema maksab']], [['saatja', 'palun jalad istmelt'], ['mees', 'need pole minu jalad'], ['mees', 'Lelle poole ei sõida v'], ['saatja', 'see on vale suund, istu']]],
    rapla: [[['saatja', 'rong sõidab Raplasse'], ['mees', 'tagasi koju'], ['mees', 'sa ei ela Raplas'], ['mees', 'täna elan']], [['saatja', 'Nõmme, uksed paremal'], ['mees', 'mis on parem'], ['mees', 'see käsi millega sa jood'], ['saatja', 'Rapla varsti']], [['mees', 'vaata lehm'], ['mees', 'see on auto'], ['mees', 'vaata auto'], ['saatja', 'palun vaiksemalt']]]
  };
  const st = document.createElement('style'); st.textContent = '#rong{position:fixed;inset:0;z-index:4;background:#0b0d12;color:#f2efe6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:22px "Lilita One","Arial Black",sans-serif;text-align:center;padding:16px;touch-action:none}#rong[hidden]{display:none}#rong b{color:#ee6b16;font-size:28px}#rong i{display:block;width:min(70vw,420px);height:26px;border-radius:6px;background:repeating-linear-gradient(90deg,#ffd98a 0 30px,#ee6b16 30px 44px);animation:rongsoit .5s linear infinite}@keyframes rongsoit{to{background-position:-44px 0}}#rong p{margin:0;min-height:1.3em}#rong small{opacity:.5;font-size:14px}@media(prefers-reduced-motion:reduce){#rong i{animation:none}}';
  document.head.append(st);
  const kast = document.createElement('div'); kast.id = 'rong'; kast.hidden = true; document.body.append(kast);
  const rida = (tag, t) => { const e = document.createElement(tag); e.textContent = t; return e; };
  let soit = null, eelmine = -1;
  const Z = () => G.S.rong ||= { soite: 0 };
  kast.addEventListener('pointerdown', e => { e.preventDefault(); if (soit && soit.t > .8) soit.kiire = 1; });
  addEventListener('keydown', e => { if (soit && soit.t > .8 && ['Space', 'Enter', 'KeyE'].includes(e.code) && !e.repeat) soit.kiire = 1; });
  setInterval(() => { if (soit && soit.S !== G.S) lopp(); else if (soit) kast.hidden = G.S.mode != 'play'; }, 200);
  const lopp = () => { soit = null; kast.hidden = true; };
  const voib = () => !soit && !G.P.car && !G.P.sc && !G.P.lend && !G.siire && !G.cine && !G.W.ilm && !G.varu.vaikus;
  const siin = () => { const tuba = G.kus.sees; if (tuba) return tuba.id == 'rapla_jaam' && tuba.room == 'vagun' ? 'rapla' : null; return Object.keys(J).find(k => kohal(J[k], G.P.p)) || null; };
  // hold him where he stands while the other end is built; a save meanwhile keeps the place he left from
  const hoia = (x, z, a, out) => { const W = G.W, y = W.on(x, z) ? W.support(x, z, W.ground(x, z) + 1) : 0; G.P.sc = { x, y, z, face: a, out, vaade: c => { c.position.set(x, y + 30, z); c.lookAt(x + 1, y, z + 1); } }; };
  function alusta(kust) {
    if (!voib()) return; const a = J[kust], b = J[a.sinna], [x, z] = maailma(a, a.maha), ots = G.kus.sees ? null : [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face];
    G.tele(x, z, a.a + a.suund); const out = ots || [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face];
    let n = Math.random() * JUTUD[a.sinna].length | 0; if (n == eelmine) n = (n + 1) % JUTUD[a.sinna].length; eelmine = n;
    soit = { S: G.S, a, b, out, t: 0, osa: 0, i: 0, read: JUTUD[a.sinna][n] };
    hoia(x, z, a.a + a.suund, out); kast.replaceChildren(rida('b', `${a.nimi} - ${b.nimi}`), rida('i', ''), rida('p', ''), rida('p', ''), rida('small', 'puuduta, et kiiremini')); kast.hidden = false; G.fx('horn');
  }
  function kohale() {
    const s = soit, [x, z] = maailma(s.b, s.b.maha); lopp(); G.tele(x, z, s.b.a + s.b.suund);
    const maksis = G.eur >= HIND && G.maksa(HIND); G.toast(maksis ? `-${HIND} €  rong` : 'sõitsid jänest, saatja kirjutas üles', maksis ? '' : 'bad'); Z().soite++; G.add(25, s.b.koht == 'perroonid' ? 'jõudsid rongiga Tallinna' : 'jõudsid rongiga Raplasse');
    G.hiljem(1.2, () => { const l = G.crew.filter(g => !g.own && !g.job); G.say(G.pick(l) || G.P, G.pick(s.b.koht == 'perroonid' ? ['suur linn, hoia rahakotti', 'haiseb nagu pealinn', 'kus siin kõige lähem burks on'] : ['Rapla õhk, lõpuks', 'auto on ikka alles v', 'kodu lõhnab nagu liiprid']), 2.8); });
    G.save();
  }
  function tick(dt) {
    if (!soit) return; const s = soit; if (s.S !== G.S) return lopp(); s.t += dt; const P = G.P, W = G.W;
    if (s.osa == 0 && s.t > .5 && !G.siire) { const [x, z] = maailma(s.b, s.b.maha); G.tele(x, z, s.b.a + s.b.suund); hoia(x, z, s.b.a + s.b.suund, s.out); s.osa = 1; }
    const r = s.read[Math.floor((s.t - .4) / 1.3)]; if (r && s.i <= s.read.indexOf(r)) { s.i = s.read.indexOf(r) + 1; const p = kast.querySelectorAll('p'); p[0].textContent = p[1].textContent; p[1].textContent = `${r[0] == 'saatja' ? 'saatja' : 'seltskond'}: ${r[1]}`; }
    if (s.osa == 1 && s.t > 2 && !s.ootab) { s.ootab = 1; W.oota(P.p.clone(), true).then(ok => { if (!ok) s.ootab = 0; }); } // the far end has to be fetched
    if (s.osa == 1) { const k = W.kohtS.get(s.b.koht), valmis = W.koik(P.p, true) && W.on(P.p.x, P.p.z) && (k?.st > 1 || s.t > 14);
      if (valmis && (s.kiire || s.t > s.read.length * 1.3 + .8)) return kohale();
      if (s.t > 45) { lopp(); G.tele(s.out[0], s.out[2], s.out[3]); return G.toast('rong jäi teele, proovi uuesti', 'bad'); } }
  }
  return {
    id: 'rong', fresh: () => ({ soite: 0 }), start: lopp, cont: lopp, quiet: () => !!soit, tick,
    opts(o) { if (!voib()) return; const k = siin(); if (k) o.push(G.op('rong_' + k, `${J[k].nupp} ${HIND} €`, () => alusta(k))); }
  };
});
