// Trains along the lines and buses between the towns (l5/andmed/jaamad.json, made by tools/l5/andmed/jaamad.py): a button at every station, a short black ride with the crew talking, and one stands at the other end. The car stays where it was left. Nothing is paid before arriving, so closing the page midway leaves one where the ride began. Rapla and Balti jaam also have a button straight to each other.
Osa(G => {
  const HIND = 4, JAAMA = { rong: 60, buss: 45 }; // the fare between Rapla and Tallinn; how near a station its button is
  // station frames; ala: where the button is, maha: where one gets off (both in the metres of the station)
  const J = {
    rapla: { koht: 'rapla_jaam', x: 5854.2, z: 48318.95, a: 2.128, ala: [[-30, 13.8, 46, 19.9]], maha: [8, 17.6], suund: Math.PI, sinna: 'tln', nupp: 'Sõida Tallinna', nimi: 'Rapla' },
    tln: { koht: 'perroonid', x: -215.99, z: -1382.6, a: .5751, ala: [[20, 17.6, 66, 24]], maha: [52, 21], suund: Math.PI / 2, sinna: 'rapla', nupp: 'Sõida Raplasse', nimi: 'Balti jaam' },
    narva: { koht: 'narva_jaam', x: 196637.2, z: -660.7, a: -.365, ala: [[-30, 9.5, 40, 18.4]], maha: [12, 14], suund: Math.PI, sinna: 'tln', nupp: 'Sõida Tallinna', nimi: 'Narva', hind: 16 },
    johvi: { koht: 'johvi_jaam', x: 151529, z: 3320.75, a: 0, ala: [[16, 36.6, 148, 41.8]], maha: [50, 39.2], suund: Math.PI, sinna: 'tln', nupp: 'Sõida Tallinna', nimi: 'Jõhvi', hind: 13 },
    kivioli: { koht: 'kivioli_jaam', x: 126643, z: 4816.8, a: .1012, ala: [[-28, -4.6, 28, -1.8]], maha: [8, -2.4], suund: Math.PI, sinna: 'tln', nupp: 'Sõida Tallinna', nimi: 'Kiviõli', hind: 11 }
  };
  const maailma = (j, [x, z]) => [j.x + x * Math.cos(j.a) + z * Math.sin(j.a), j.z - x * Math.sin(j.a) + z * Math.cos(j.a)];
  const kohal = (j, p) => { const dx = p.x - j.x, dz = p.z - j.z, x = dx * Math.cos(j.a) - dz * Math.sin(j.a), z = dx * Math.sin(j.a) + dz * Math.cos(j.a); return j.ala.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1); };
  // the whole network; the two handmade stations keep their own frames
  const KASITSI = { r_rapla: 'rapla', r_tallinn: 'tln', r_narva: 'narva', r_johvi: 'johvi', r_kivioli: 'kivioli' }; let jaam = new Map(), liinid = {};
  fetch('l5/andmed/jaamad.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => { for (const j of d.jaamad) jaam.set(j.id, KASITSI[j.id] ? Object.assign(J[KASITSI[j.id]], { id: j.id, k: j.k }) : { ...j, nimi: j.n }); liinid = d.liinid; }).catch(e => G.viga('jaamad.json', e));
  const olemas = j => G.W.olemas.has(Math.floor(j.x / 256) * 4096 + Math.floor(j.z / 256)); // nowhere to go where the map has nothing
  const km = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) / 1000;
  // where one can go from here and what it costs: by train along the lines through this station, by bus to any other bus station
  function sihid(a) {
    const m = new Map();
    if (a.k == 'buss') for (const b of jaam.values()) { if (b.k == 'buss') m.set(b, km(a, b) * 1.2); }
    else for (const l of Object.values(liinid)) { const i = l.indexOf(a.id); if (i < 0) continue; for (const d of [1, -1]) for (let n = i + d, t = 0; n >= 0 && n < l.length; n += d) { const b = jaam.get(l[n]); if (!b) continue; t += km(jaam.get(l[n - d]) || a, b); if (!(m.get(b) <= t)) m.set(b, t); } }
    m.delete(a); return [...m].filter(([b]) => olemas(b)).map(([b, t]) => ({ b, hind: Math.max(1, Math.round(t * (a.k == 'buss' ? .07 : .08))) }));
  }
  function valik(a, koik) {
    const l = sihid(a), nimi = (p, q) => p.b.nimi.localeCompare(q.b.nimi, 'et'), suured = new Set([...jaam.values()].filter(j => j.suur).map(j => j.n)); suured.add('Balti jaam');
    const lopud = new Set(Object.values(liinid).flatMap(q => [q[0], q.at(-1)])), tahtis = a.k == 'buss' || l.length <= 8 ? l : l.filter(q => suured.has(q.b.nimi) || lopud.has(q.b.id));
    const ees = koik || !tahtis.length ? l : tahtis, rida = q => ({ label: `${q.b.nimi} ${q.hind} €`, fn: () => alusta(a, q.b, q.hind) });
    G.vali(`${a.k == 'buss' ? 'Bussiga' : 'Rongiga'}, ${a.nimi}`, [...ees.sort(nimi).map(rida), ...(ees.length < l.length ? [{ label: `Kõik peatused, ${l.length}`, fn: () => valik(a, true) }] : [])]);
  }
  // where one gets off: on the platform of a handmade station, else at the side of the nearest road, else by the station itself
  function maha(j) {
    if (j.ala) { const [x, z] = maailma(j, j.maha); return [x, z, j.a + j.suund]; }
    let best = null, bd = 40;
    for (const t of G.W.tiles.values()) if (t.r) for (const r of t.r) if (!r.lvl) for (let i = 1; i < r.pts.length; i++) { const ax = t.x + r.pts[i - 1][0], az = t.z + r.pts[i - 1][1], dx = t.x + r.pts[i][0] - ax, dz = t.z + r.pts[i][1] - az, u = G.clamp(((j.x - ax) * dx + (j.z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), x = ax + dx * u, z = az + dz * u, d = Math.hypot(j.x - x, j.z - z); if (d < bd) { bd = d; const o = Math.min(d, Math.max(0, r.w / 2 - .7)) / (d || 1); best = [x + (j.x - x) * o, z + (j.z - z) * o]; } }
    const [x, z] = best || [j.x, j.z]; return [x, z, Math.atan2(j.x - x, j.z - z)];
  }
  const JUTUD = {
    tln: [[['saatja', 'uksed sulguvad'], ['mees', 'kas õlu sai kaasa v'], ['mees', 'õlu jäi perroonile'], ['saatja', 'järgmine peatus Kohila']], [['mees', 'ma magan Ülemisteni'], ['mees', 'sa ei ärka kunagi'], ['saatja', 'pilet v'], ['mees', 'tema maksab']], [['saatja', 'palun jalad istmelt'], ['mees', 'need pole minu jalad'], ['mees', 'Lelle poole ei sõida v'], ['saatja', 'see on vale suund, istu']]],
    rapla: [[['saatja', 'rong sõidab Raplasse'], ['mees', 'tagasi koju'], ['mees', 'sa ei ela Raplas'], ['mees', 'täna elan']], [['saatja', 'Nõmme, uksed paremal'], ['mees', 'mis on parem'], ['mees', 'see käsi millega sa jood'], ['saatja', 'Rapla varsti']], [['mees', 'vaata lehm'], ['mees', 'see on auto'], ['mees', 'vaata auto'], ['saatja', 'palun vaiksemalt']]]
  };
  const MUJAL = {
    rong: [[['saatja', 'uksed sulguvad'], ['mees', 'kuhu me läheme v'], ['mees', 'sina ostsid pileti'], ['mees', 'mis pileti']], [['saatja', 'pilet v'], ['mees', 'kohe otsin'], ['mees', 'ta otsib Lellest saati'], ['saatja', 'ma ootan']], [['mees', 'vaata mets'], ['mees', 'veel mets'], ['mees', 'jälle mets'], ['saatja', 'see on Eesti']]],
    buss: [[['juht', 'turvavööd peale'], ['mees', 'kus siin vöö on'], ['mees', 'see on minu püksirihm'], ['juht', 'käib küll']], [['mees', 'juht, tee peatus'], ['juht', 'mille jaoks'], ['mees', 'kusele'], ['juht', 'kannata']], [['mees', 'raadio valjemaks'], ['juht', 'raadiot pole'], ['mees', 'ma laulan siis ise'], ['juht', 'EI']]]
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
  // the stations in reach of his feet
  const siin = () => {
    const tuba = G.kus.sees; if (tuba) return tuba.id == 'rapla_jaam' && tuba.room == 'vagun' ? { otse: 'rapla', l: [jaam.get('r_rapla')] } : { l: [] };
    const otse = Object.keys(J).find(k => kohal(J[k], G.P.p)) || null, l = otse ? [jaam.get(J[otse].id || 'r_' + (otse == 'tln' ? 'tallinn' : otse))] : [];
    for (const j of jaam.values()) if (!j.ala && !l.some(q => q?.k == j.k) && Math.hypot(G.P.p.x - j.x, G.P.p.z - j.z) < JAAMA[j.k]) l.push(j);
    return { otse, l };
  };
  // hold him where he stands while the other end is built; a save meanwhile keeps the place he left from
  const hoia = (x, z, a, out) => { const W = G.W, y = W.on(x, z) ? W.support(x, z, W.ground(x, z) + 1) : 0; G.P.sc = { x, y, z, face: a, out, vaade: c => { c.position.set(x, y + 30, z); c.lookAt(x + 1, y, z + 1); } }; };
  function alusta(a, b, hind) {
    if (!voib()) return; const ots = G.kus.sees ? null : [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face];
    if (!ots) { const [x, z, f] = maha(a); G.tele(x, z, f); } const out = ots || [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face];
    const jutud = a == J.rapla && b == J.tln ? JUTUD.tln : a == J.tln && b == J.rapla ? JUTUD.rapla : MUJAL[a.k || 'rong']; let n = Math.random() * jutud.length | 0; if (n == eelmine) n = (n + 1) % jutud.length; eelmine = n;
    soit = { S: G.S, a, b, out, hind, buss: a.k == 'buss', t: 0, osa: 0, i: 0, read: jutud[n] };
    hoia(out[0], out[2], out[3], out); kast.replaceChildren(rida('b', `${a.nimi} - ${b.nimi}`), rida('i', ''), rida('p', ''), rida('p', ''), rida('small', 'puuduta, et kiiremini')); kast.hidden = false; G.fx('horn');
  }
  function kohale() {
    const s = soit, b = s.b, [x, z, f] = maha(b); lopp(); G.tele(x, z, f);
    const maksis = G.eur >= s.hind && G.maksa(s.hind), amet = s.buss ? 'juht' : 'saatja'; G.toast(maksis ? `-${s.hind} €  ${s.buss ? 'buss' : 'rong'}` : `sõitsid jänest, ${amet} kirjutas üles`, maksis ? '' : 'bad'); Z().soite++; G.add(25, b == J.tln ? 'jõudsid rongiga Tallinna' : b == J.rapla ? 'jõudsid rongiga Raplasse' : `jõudsid kohale: ${b.nimi}`);
    G.hiljem(1.2, () => { const l = G.crew.filter(g => !g.own && !g.job); G.say(G.pick(l) || G.P, G.pick(b == J.tln ? ['suur linn, hoia rahakotti', 'haiseb nagu pealinn', 'kus siin kõige lähem burks on'] : b == J.rapla ? ['Rapla õhk, lõpuks', 'auto on ikka alles v', 'kodu lõhnab nagu liiprid'] : ['kus me üldse oleme', 'auto jäi maha v', 'siin lõhnab teistmoodi', 'kus siin lähim pood on']), 2.8); });
    G.save();
  }
  function tick(dt) {
    if (!soit) return; const s = soit; if (s.S !== G.S) return lopp(); s.t += dt; const P = G.P, W = G.W;
    if (s.osa == 0 && s.t > .5 && !G.siire) { const [x, z, f] = maha(s.b); G.tele(x, z, f); hoia(x, z, f, s.out); s.osa = 1; }
    const r = s.read[Math.floor((s.t - .4) / 1.3)]; if (r && s.i <= s.read.indexOf(r)) { s.i = s.read.indexOf(r) + 1; const p = kast.querySelectorAll('p'); p[0].textContent = p[1].textContent; p[1].textContent = `${r[0] == 'mees' ? 'seltskond' : r[0]}: ${r[1]}`; }
    if (s.osa == 1 && s.t > 2 && !s.ootab) { s.ootab = 1; W.oota(P.p.clone(), true).then(ok => { if (!ok) s.ootab = 0; }); } // the far end has to be fetched
    if (s.osa == 1) { const k = s.b.koht && W.kohtS.get(s.b.koht), valmis = W.koik(P.p, true) && W.on(P.p.x, P.p.z) && (!s.b.koht || k?.st > 1 || s.t > 14);
      if (valmis && (s.kiire || s.t > s.read.length * 1.3 + .8)) return kohale();
      if (s.t > 45) { lopp(); G.tele(s.out[0], s.out[2], s.out[3]); return G.toast(`${s.buss ? 'buss' : 'rong'} jäi teele, proovi uuesti`, 'bad'); } }
  }
  return {
    id: 'rong', fresh: () => ({ soite: 0 }), start: lopp, cont: lopp, quiet: () => !!soit, tick,
    opts(o) {
      if (!voib()) return; const { otse, l } = siin(); if (otse) { const a = J[otse]; o.push(G.op('rong_' + otse, `${a.nupp} ${a.hind || HIND} €`, () => alusta(a, J[a.sinna], a.hind || HIND))); }
      for (const j of l) if (j && sihid(j).length > (otse && j.ala ? 1 : 0)) o.push(G.op('soit_' + j.k, `Sõida ${otse && j.ala ? 'mujale ' : ''}${j.k == 'buss' ? 'bussiga' : 'rongiga'}`, () => valik(j)));
    }
  };
});
