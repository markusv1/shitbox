// Drives the roads of level 5 the way a player does: the Opel with its own physics, steered along the road graph (tools/l5/teed.js) by the stick.
// The traffic is taken away (--liiklus keeps it) and the police are told to look elsewhere.
//   tools/l5/lukk.sh node tools/l5/sõida.js [route...] [--andmed=l5/koik/] [--graaf=cache.bin.gz] [--vaike=N] [--max=km] [--from=km] [--punktid="x,z;x,z"]
// Routes: tartu narva parnu voru haapsalu tyri valga saare kuressaare hiiu kardla, river bridges sild_parnu sild_parnu2 sild_tartu sild_tartu2 sild_tartu3 sild_narva sild_lyhike; --vaike=N drives N random small roads in every county. No route = all. Exit 1 when the Opel stopped or fell.
const path = require('path'), fs = require('fs'), { ava, lugemine } = require('../l4/pilt'), T = require('./teed');
const C = { tln: [0, 0], tartu: [117701, 114284], narva: [193259, 863], parnu: [-11480, 116929], voru: [136669, 173623], haapsalu: [-68323, 55177], rapla: [4303, 47638], tyri: [40242, 68372], valga: [80724, 181831],
  // both sides of river bridges
  s_parnu_a: [-13039, 115543], s_parnu_b: [-12951, 116126], s_parnu2_a: [-12223, 115993], s_parnu2_b: [-12226, 115382], s_tartu_a: [118238, 114838], s_tartu_b: [118599, 114512], s_tartu2_a: [117675, 113971], s_tartu2_b: [117714, 113561], s_tartu3_a: [117020, 113156], s_tartu3_b: [117322, 112832], s_narva_a: [196573, -1582], s_narva_b: [197005, -1546], s_lyhike_a: [117182, 113327], s_lyhike_b: [117384, 112945],
  virtsu: [-70537, 95130], kuivastu: [-77255, 95273], kuressaare: [-130066, 131208], rohukyla: [-75087, 58105], heltermaa: [-97000, 62480], kardla: [-114078, 47780] };
const TEED = { tartu: ['tln', 'tartu'], narva: ['tln', 'narva'], parnu: ['tln', 'parnu'], voru: ['tln', 'voru'], haapsalu: ['tln', 'haapsalu'], tyri: ['rapla', 'tyri'], valga: ['tartu', 'valga'],
  sild_parnu: ['s_parnu_a', 's_parnu_b'], sild_parnu2: ['s_parnu2_a', 's_parnu2_b'], sild_tartu: ['s_tartu_a', 's_tartu_b'], sild_tartu2: ['s_tartu2_a', 's_tartu2_b'], sild_tartu3: ['s_tartu3_a', 's_tartu3_b'], sild_narva: ['s_narva_a', 's_narva_b'], sild_lyhike: ['s_lyhike_a', 's_lyhike_b'],
  saare: ['tln', 'virtsu'], kuressaare: ['kuivastu', 'kuressaare'], hiiu: ['tln', 'rohukyla'], kardla: ['heltermaa', 'kardla'] };
const PRAAMILE = { saare: 'kuivastu', hiiu: 'heltermaa' }; // after these the ferry is taken
// a town or two of every county, to pick the small roads around
const MAAKONNAD = { Harju: [20000, 20000], Rapla: [4303, 47638], Järva: [47267, 60176], 'Lääne-Viru': [92401, 7118], 'Ida-Viru': [160000, 2000], Jõgeva: [96389, 73983], Tartu: [110000, 105000], Põlva: [138760, 148691],
  Võru: [145000, 178000], Valga: [95000, 165000], Viljandi: [50639, 118477], Pärnu: [5000, 110000], Lääne: [-55000, 70000], Saare: [-120000, 122000], Hiiu: [-110000, 55000] };

// the ferry from where the Opel stands: the button, then wait until it is ashore
async function praam() {
  const g = game, c = g.car; g.joy.x = g.joy.y = 0; c.s = 0; g.step(1); const nupp = g.op('praam_');
  for (let n = 0; n < 1500; n++) { g.step(1 / 30); await new Promise(ok => setTimeout(ok, 20)); if (n > 30 && !g.siire) break; }
  return { nupp, kohal: [Math.round(c.p.x), Math.round(c.p.z)], y: +c.p.y.toFixed(1), autos: g.P.car, vees: !!World.vees(c.p.x, c.p.y, c.p.z), tee: World.mask(c.p.x, c.p.z) };
}

// ---------- the driver, in the page. tee = [[x, z, class, level, width]]
async function soida({ tee, nimi, piir, liiklus }) {
  const W = World, g = game, H = Math.PI, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), S = [0]; for (let i = 1; i < tee.length; i++) S.push(S[i - 1] + Math.hypot(tee[i][0] - tee[i - 1][0], tee[i][1] - tee[i - 1][1]));
  const L = S.at(-1); let ix = 0; const at = s => { let i = ix; while (i > 0 && S[i] > s) i--; while (i < tee.length - 2 && S[i + 1] < s) i++; const a = tee[i], b = tee[i + 1], l = S[i + 1] - S[i] || 1, u = Math.max(0, Math.min(1, (s - S[i]) / l)), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, dx, dz, i, lvl: b[3], w: b[4], c: b[2] }; };
  const paremal = q => { const o = Math.max(0, Math.min(1.7, q.w / 2 - 1.3)); return [q.x - q.dz * o, q.z + q.dx * o]; };
  // how fast it may be driven at s: the sharpest bend within braking distance
  const luba = s => { let v = 33; for (let d = 0; d < 130; d += 6) { const a = at(s + d), b = at(s + d + 12), k = Math.abs(wrap(Math.atan2(b.dx, b.dz) - Math.atan2(a.dx, a.dz))); if (k < .06) continue; const R = 12 / k * .6, u = Math.max(5, (-1 + Math.sqrt(1 + .56 * R)) / .16); v = Math.min(v, Math.sqrt(u * u + 2 * 8 * d)); } return v; };
  const juhtum = [], lisa = (liik, x, z, mis) => { const v = juhtum.find(q => q.liik == liik && Math.hypot(q.x - x, q.z - z) < 25); if (v) v.n++; else juhtum.push({ liik, x: Math.round(x), z: Math.round(z), km: +(sn / 1000).toFixed(2), mis, n: 1 }); };
  const kirjelda = o => !o ? '?' : o.b ? `maja ${o.b.id} ${o.b.k}` : W.liikuv.has(o) ? 'liiklus' : o.l !== undefined && o.dx !== undefined ? 'sein' : o.r !== undefined ? `post/puu r${(+o.r).toFixed(1)}` : o.koht || o.x0 !== undefined ? `kast ${(o.x1 - o.x0).toFixed(1)}x${(o.z1 - o.z0).toFixed(1)} y ${o.y0?.toFixed(1)}..${o.y1?.toFixed(1)}${o.tais ? ' täis' : ''}` : 'muu';
  let kontakt = null; const kokku = W.autoKokku_ || (W.autoKokku_ = W.autoKokku); W.autoKokku = (P3, y, r, oma) => { const c = kokku(P3, y, r, oma); if (c && oma) kontakt = c; return c; };
  if (!liiklus) { g.G.varu.liiklus?.tyhjaks(); if (World.OSAD.liiklus) World.OSAD.liiklus.tick = () => {}; g.G.varu.maanteel?.moot?.splice(0).forEach(c => { c.m.forEach(m => m.removeFromParent()); c.k.forEach(q => W.liikuv.delete(q)); }); if (World.OSAD.maanteel) World.OSAD.maanteel.tick = () => {}; } /* the follower can not overtake: the traffic stays home */
  const algus = at(0), dx0 = at(8), a0 = Math.atan2(dx0.x - algus.x, dx0.z - algus.z), [x0, z0] = paremal(algus);
  let sn = 0; await A3.auto(x0, z0, a0); const c = g.car; let kaader = 0, seis = 0, viimane = 0, ootas = 0, t = 0, vmax = 0, sildu = 0; g.S.drunk = 0; g.G.varu.rahu = true; /* no police: the roads are tried, not the law */
  const hoia = async () => { for (const d of [0, 60, 130]) { const q = at(sn + d); if (!W.on(q.x, q.z)) { if (W.puudub(q.x, q.z)) { lisa('ruutu pole', q.x, q.z, `ruut ${Math.floor(q.x / 256)}_${Math.floor(q.z / 256)}`); return false; } ootas++; await W.oota(c.p); if (!W.on(q.x, q.z) && d == 0) { lisa('ruut ei lae', q.x, q.z, 'oota ei toonud'); return false; } } } return true; };
  const tosta = async d => { const q = at(sn + d), [x, z] = paremal(q), y = W.on(x, z) ? null : 1; if (y) await g.mine(x, z, 0, {}); c.p.set(x, W.support(x, z, W.ground(x, z) + (q.lvl > 0 ? 30 : 1)), z); c.face = Math.atan2(q.dx, q.dz); c.s = 0; c.st = 0; c.hop = c.vy = 0; c.uju = 0; c.kuivad = []; sn += d; };
  while (sn < L - 8 && juhtum.length < 60 && (!piir || sn < piir)) {
    if (!await hoia()) { await tosta(300); continue; }
    if (!g.P.car) { lisa('autost väljas', c.p.x, c.p.z, `${g.S.mode} sc ${JSON.stringify(g.P.sc && Object.keys(g.P.sc))} ${document.body.innerText.replace(/\s+/g, ' ').slice(0, 300)}`); g.S.mode = 'play'; g.P.sc = null; g.autosse(); if (!g.P.car) { await g.mine(c.p.x, c.p.z, 0, {}); g.autosse(); } }
    // nearest point of the route ahead
    { let best = 1e9, bs = sn; for (let s = Math.max(0, sn - 6); s <= Math.min(L, sn + 25); s += 1) { const q = at(s), d = (q.x - c.p.x) ** 2 + (q.z - c.p.z) ** 2; if (d < best) { best = d; bs = s; } } sn = Math.max(sn, bs); ix = at(sn).i; if (best > 14 ** 2) { lisa('teelt maas', c.p.x, c.p.z, `${Math.sqrt(best).toFixed(0)} m teest, y ${c.p.y.toFixed(1)}`); await tosta(5); } }
    const sp = Math.abs(c.s), q = at(sn + 4 + sp * .45), [tx, tz] = paremal(q), err = wrap(Math.atan2(tx - c.p.x, tz - c.p.z) - c.face), v = Math.abs(err) > .5 ? 6 : luba(sn);
    g.joy.x = -Math.max(-1, Math.min(1, err * 4)); g.joy.y = c.s < v - 1 ? 1 : c.s > v + 2 ? -1 : .001; kontakt = null; g.S.health = 100; g.S.stress = 0;
    const y0 = c.p.y, s0 = c.s; g.step(1 / 30); kaader++; t += 1 / 30; vmax = Math.max(vmax, Math.abs(c.s));
    const siin = at(sn);
    if (Math.abs(s0) > 3 && c.s * s0 <= 0) lisa('põrge', c.p.x, c.p.z, kontakt ? kirjelda(kontakt.o) : 'vesi ees v ruut');
    { const w = W.vesi(c.p.x, c.p.z); if (w !== null && c.p.y < w - .1) lisa('vee all', c.p.x, c.p.z, `${(w - c.p.y).toFixed(1)} m vee all, lvl ${siin.lvl}, y ${c.p.y.toFixed(1)}`); } /* below the water surface is a fault, on a bridge too */
    if (c.uju > .3) { lisa('vette', c.p.x, c.p.z, `lvl ${siin.lvl}, y ${c.p.y.toFixed(1)}`); await tosta(40); }
    if (c.p.y < y0 - 1.2) lisa('kukkus', c.p.x, c.p.z, `${y0.toFixed(1)} -> ${c.p.y.toFixed(1)}, lvl ${siin.lvl}`);
    if (c.p.y > y0 + 1.2) lisa('hüpe üles', c.p.x, c.p.z, `${y0.toFixed(1)} -> ${c.p.y.toFixed(1)}, lvl ${siin.lvl}`);
    if (siin.lvl > 0 && c.p.y > W.ground(c.p.x, c.p.z) + 2) sildu++;
    if (sn > viimane + 4) { viimane = sn; seis = 0; } else if ((seis += 1 / 30) > 6) { const k = kontakt || W.autoKokku_([1.35, 0, -1.35].map(o => [c.p.x + Math.sin(c.face) * o, c.p.z + Math.cos(c.face) * o]), c.p.y, .95, c); lisa('kinni', c.p.x, c.p.z, `${k ? kirjelda(k.o) : 'miski muu'}, lvl ${siin.lvl}, mask ${W.mask(c.p.x, c.p.z)}, y ${c.p.y.toFixed(1)}, maa ${W.ground(c.p.x, c.p.z).toFixed(1)}, s ${c.s.toFixed(1)}, sc ${!!g.P.sc}, inp ${g.joy.y} ${g.joy.x.toFixed(2)}, ees ${[2, 4].map(d => +W.on(c.p.x + Math.sin(c.face) * d, c.p.z + Math.cos(c.face) * d))}, auto ${g.P.car}, ${[...document.querySelectorAll('#toasts *, .toast, .bubble')].map(e => e.textContent).filter(Boolean).slice(-3).join('/')}, klass ${siin.c}, laius ${siin.w}`); await tosta(15); viimane = sn; seis = 0; }
    if (kaader % 8 == 0) await new Promise(ok => setTimeout(ok, 0));
    if (kaader % 900 == 0) await window.teade?.(`${nimi}: ${(sn / 1000).toFixed(1)}/${(L / 1000).toFixed(1)} km, juhtumeid ${juhtum.length}`);
  }
  g.joy.x = g.joy.y = 0; W.autoKokku = kokku;
  return { nimi, km: +(L / 1000).toFixed(1), sõidetud: +(sn / 1000).toFixed(1), mänguaeg_min: +(t / 60).toFixed(1), tippkiirus: +(vmax * 3.6).toFixed(0), ootas_ruutu: ootas, sillal_s: +(sildu / 30).toFixed(0), juhtum };
}

(async () => {
  const A = lugemine(process.argv.slice(2)), andmed = A.andmed || 'l5/koik/';
  console.log('loen teid'); const G = await T.graaf(andmed, A.graaf), O = T.osad(G), suur = O.suurus.indexOf(Math.max(...O.suurus));
  const read = [];
  if (A.punktid) read.push(['punktid', A.punktid.split(';').map(s => s.split(',').map(Number))]);
  else for (const n of A._.length ? A._ : A.vaike ? [] : Object.keys(TEED)) { if (!TEED[n]) throw Error('no route ' + n); read.push([n, TEED[n].map(k => C[k])]); }
  if (A.vaike) { // small roads: from a junction near the county's town to another 3..6 km away, over streets and yard roads
    let s = +(A.seeme || 1); const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [m, [x, z]] of Object.entries(MAAKONNAD)) for (let k = 0; k < +A.vaike; k++) { const lahedal = []; for (let n = 0; n < G.X.length; n++) if (Math.abs(G.X[n] - x) < 12000 && Math.abs(G.Z[n] - z) < 12000 && G.A[n].some(e => e[2] == 1)) lahedal.push(n); if (!lahedal.length) continue; const a = lahedal[Math.floor(r() * lahedal.length)], kaugel = lahedal.filter(n => { const d = Math.hypot(G.X[n] - G.X[a], G.Z[n] - G.Z[a]); return d > 2000 && d < 4000 && O.kamp[n] == O.kamp[a]; }); if (!kaugel.length) { k--; continue; } const b = kaugel[Math.floor(r() * kaugel.length)]; read.push([`${m}-${k + 1}`, [[G.X[a], G.Z[a]], [G.X[b], G.Z[b]]]]); }
  }
  const M = await ava({ url: `eesti.html?andmed=${andmed}#test` }); M.p.setDefaultTimeout(0); await M.p.exposeFunction('teade', s => console.log(s)); let halb = 0; const koik = [];
  if (A.kohad) { const m = []; for (const [nimi, P] of read) for (const km of A.kohad.split(',')) if (km.split(':')[0] == nimi) m.push([nimi, P, +km.split(':')[1]]); read.length = 0; read.push(...m); } // --kohad=parnu:13.6,... only 400 m around each of these kilometres
  for (const [nimi, P, km] of read) {
    let tee = []; for (let i = 1; i < P.length; i++) { const q = T.marsruut(G, P[i - 1], P[i]); if (!q) { tee = null; break; } tee.push(...q.slice(tee.length ? 1 : 0)); }
    if (!tee) { console.log(nimi, 'TEED POLE', JSON.stringify(P)); halb++; continue; }
    const alates = km === undefined ? +(A.from || 0) : Math.max(0, km - .2); if (alates) { let s = 0, i = 1; for (; i < tee.length - 2 && s < alates * 1000; i++) s += Math.hypot(tee[i][0] - tee[i - 1][0], tee[i][1] - tee[i - 1][1]); tee = tee.slice(i - 1); }
    try { const R = await M.p.evaluate(soida, { tee, nimi, piir: km === undefined ? A.max ? +A.max * 1000 : 0 : 450, liiklus: !!A.liiklus }); koik.push(R); console.log(JSON.stringify(R)); if (PRAAMILE[nimi]) console.log(nimi, 'praam', JSON.stringify(await M.p.evaluate(praam))); halb += R.juhtum.filter(q => ['kinni', 'kukkus', 'vette', 'vee all', 'ruutu pole', 'ruut ei lae'].includes(q.liik)).length; } catch (e) { console.log(nimi, 'VIGA', e.message.split('\n').slice(0, 3).join(' | ')); halb++; }
  }
  const v = await M.vead(); if (v.length) console.log('vead:', JSON.stringify(v.slice(0, 15))); await M.sulge(); process.exit(halb ? 1 : 0);
})();
