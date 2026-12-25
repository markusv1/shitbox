// Laudur teleport: the pocket's bottle goes down in one go, everybody drinks, the picture blurs and turns, dark, and the gang wakes up somewhere else. Chosen from a list (button while the Laudur is in the hand) or on the big map beside the taxi.
// It costs about .4 permille and the bottle: the next one is there when the pocket has grown a new Laudur (20 to 30 s). From 2.5 permille on it goes wrong now and then. Nothing is saved on the way: who closes the page then goes on where he drank.
// G.varu.teleport = { mine({ id } or { x, z, nimi }, { halb: 'puksid' | 'poosas' | 0 }?), miks() why not now (null: it works), nimekiri(), kohad(), iganes(), kaib }, always with ?.
{
  const T = THREE, PI = Math.PI, { sin, cos, min, max, abs, hypot: hyp, atan2, random: juh } = Math, R = s => s.split(' | '), rnd = (a, b) => a + juh() * (b - a), pick = l => l[juh() * l.length | 0], clamp = (v, a, b) => max(a, min(b, v)), ease = k => (k = clamp(k, 0, 1), k * k * (3 - 2 * k));
  const OLI = R('me tulime siia trammiga. trammi ei olnud | ma mäletan ainult ust. ust pole ka | keegi kandis mind. ma loodan et inimene | siia sõidab üks buss ja see oli kiirabi | ma tulin ise, jalad tulid hiljem | kell on sama. kuupäev v | mul on taskus kellegi saabas | me peatusime korra, sellest ei räägi | taksojuht nuttis ja andis raha tagasi | geg teab, aga geg ei ütle | viimane mälestus on kork | keegi laulis terve tee, kurk ütleb et mina | siia sai kolm lonksu, tagasi saab neli | ma nägin tunneli lõpus kioskit | me vist ujusime. sokk on märg, üks sokk | teleport töötab, magu jäi eelmisesse kohta | mingi mees näitas teed. tal ei olnud nägu | ma maksin kellelegi mündiga, münt oli nööp | siin ma olengi. kes see mina on | füüsika helistas, ma ei võtnud vastu | google ütleb kakskend minutit, Laudur ütles klõmm | keegi luges meid üle, üks jäi üle | ma ärkasin poole tee peal, keerasin teise külje'),
    TUMEDAS = R('otsin jalgu | keegi kannab kedagi | mis tänav see oli | hoia mu kinga | see ei ole meie buss | loen sõpru üle | üle aia, vist | ära sinna istu | kes laulab'), KOHAL = R('ühe lonksuga üle linna | jõudsid kohale, keegi ei tea kuidas | rekord, tunnistajaid pole | pudel tühi, kilomeetrid täis'),
    MENT = R('KUHU TA KADUS, TA LIHTSALT JÕI | tule tagasi, protokoll on pooleli | kirjuta: kahtlusalune haihtus, lõhn jäi | SEE POLE AUS, MUL POLE LAUDURIT | ma nägin seda. ma ei näinud seda'),
    PUKSID = R('püksid jäid eelmisesse kohta | teleport võttis tasu, püksid | kõik tuli kaasa peale pükste | tuul tuleb altpoolt, miks'), POOSAS = R('see on kellegi põõsas. oli | ma magan siin, põõsas on nõus | peaaegu. kakskend meetrit ja oksad | siil lükkas mind välja, enne magasin tema peal'),
    ERI = { katus: R('me oleme maja peal. maja teab | trepp jäi vahele, katus on käes | levi on siin hea, põlved on halvad'), kaev: R('pesu on tehtud, kingad ka | sada soovi põhjas ja mina peal | purskkaev. ma arvasin et vannituba'), kallas: R('Harku järv. veel üks samm ja oleks kala | vesi nägi mind ja läks kaugemale | siin on rand, siin on perse märg'), aegna: R('see on saar. SEE ON SAAR | viimane laev läks, esimene ka | ümberringi on vesi, viin sai otsa') },
    METS = R('Laudur ei tööta siin, metsas pole levi | jõin ära ja ikka mets | puud hoiavad kinni, teleport ei hammusta'), ILM = R('Laudur ei tööta siin, siin pole isegi levi | siit saab ainult jalgsi, pudel vabandas'), KEELAB = R('praegu ei saa, tööd on vaja kainelt valetada | Laudur ootab, see siin ei oota'), KASI = R('käed on kinni, pudel ootab'), VESI = R('Laudur ei oska ujuda | seal on ainult vesi, viina ei ole');
  // the best known ones after the homes, in this order
  const KODU = ['torjakodu', 'bogekodu', 'kakikodu', 'alxkodu'], TUTTAV = ['kolmlovi', 'hcgym', 'sikupilli', 'raekoja', 'baltijaam', 'toompea', 'pirita_rand', 'teletorn', 'loomaaed', 'lennujaam'], NIMI = { sikupilli: 'Prisma', hcgym: 'HC Gym', pirita_rand: 'Pirita rand', loomaaed: 'Loomaaed', toompea: 'Toompea' };
  const VAIKNE = /^(maarjamem|kalmistupark|metsakalmistu|lindakivi|hirvepark|russalka|vabaduse|pagari|katkenudliin|aegna.*|naissaar|kalevipoeg)$/, KAEVUD = [[320.1, -825.1], [2566.6, -1054.1], [676.4, -977], [-432.8, -545.3]], KATUSED = [[-1200, -1400], [4200, -900], [2300, 200], [-3562, 2650], [5159, -1540], [-500, -400], [1300, -700]], TEE = [20, 21, 25, 26];

  Osa(G => {
    const { P, W, V, say, toast, op } = G, varu = G.varu, $ = i => document.getElementById(i), S = () => G.S.teleport, K = () => varu.kaart, kott = {}, uus = (l, k = l[0]) => { const v = kott[k] ||= []; if (!v.length) v.push(...l.slice().sort(() => juh() - .5)); return v.pop(); }, lugu = () => !!G.S.lugu, tasane = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let s = null, el = null, poosas = null, ilmK = null, eelK = null;
    const lamab = m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.3, 0, 1.2); m.armR.rotation.set(-2.6, 0, -.4); m.legL.rotation.z = .3; }, joob = m => { const k = clamp(min(s?.t * 4, (1.75 - s?.t) * 5) || 0, 0, 1); m.armR.rotation.set(-1.75 * k, 0, .5 * k); m.armR.userData.k.rotation.x = -1.35 * k; m.head.rotation.x = -.42 * k; };

    // ---------- the screen: the picture blurs, grows and turns slowly, then dark with a few words
    function ekraan(k, must, txt) {
      const c = $('c'); if (!el) { if (!k && !must) return; el = document.createElement('div'); el.id = 'tpM'; { const c = document.createElement('style'); c.textContent = 'body:not(.playing) #tpM{visibility:hidden}'; /* the pause menu stays free */ document.head.append(c); } el.style.cssText = 'position:fixed;inset:0;z-index:6;display:grid;place-content:center;gap:12px;text-align:center;padding:0 20px;background:#0b0a10;color:#fff6df;opacity:0;pointer-events:none;touch-action:none'; el.innerHTML = '<b style="font:400 clamp(34px,8vw,84px)/1 \'Lilita One\',\'Arial Black\',sans-serif">LAUDUR<br>TELEPORT</b><span style="font:700 clamp(17px,2.2vw,26px) PT Sans,Arial,sans-serif;color:#ffe39a"></span>'; $('tags').before(el); }
      c.style.transition = k > .01 ? 'none' : ''; c.style.filter = k > .01 ? `blur(${(k * 9).toFixed(1)}px)` : ''; const nurk = k > .01 && !tasane ? sin(ease(k) * PI / 2) * (s?.osa == 'arka' ? -14 : 14) : 0, a = abs(nurk) * PI / 180; c.style.transform = k > .01 ? `rotate(${nurk.toFixed(2)}deg) scale(${(cos(a) + sin(a) * max(innerWidth / innerHeight, innerHeight / innerWidth) + k * .14).toFixed(3)})` : ''; /* the corners never show */ el.style.opacity = clamp(must, 0, 1); el.style.pointerEvents = must > .5 ? 'auto' : 'none'; if (txt !== undefined) el.lastChild.textContent = txt;
    }
    const puhas = () => { s?.pudel?.removeFromParent(); s = null; if (el) ekraan(0, 0, ''); poosas?.g.removeFromParent(); poosas = null; };

    // ---------- may he: null yes, '' no and nothing to say about it, else the line
    function miks() {
      if (s || G.S.mode != 'play' && !K()?.lahti || G.cine || G.siire || G.jatkub) return ''; if (W.ilm) return uus(G.S.ilm == 'mets' ? METS : ILM); if (K()?.keelatud?.()) return uus(KEELAB); if (varu.vaikus || P.sc && !P.sc.iste || G.car.oma || P.drink || P.lend || varu.taskus?.kaib || varu.kaklus?.kannab || varu.kaklus?.maas || varu.nupud?.kuseb) return uus(KASI);
      const n = Math.ceil(G.S.taskus?.tyhi || 0); return n > 0 ? `uus Laudur kasvab, veel ${n} s` : null;
    }

    // ---------- where to
    const meta = id => W.meta.kohad.find(k => k.id == id), kaugus = q => hyp(q.x - P.p.x, q.z - P.p.z), kohaks = (id, o) => { const k = meta(id); return k && { id, nimi: NIMI[id] || k.nimi.split(',')[0], x: k.x, z: k.z, takso: k.takso, a: k.a, ...o }; };
    function esimene() { const m = !W.ilm && G.looMark?.(); if (m && Number.isFinite(m[0]) && Number.isFinite(m[2])) return { id: 'lugu', nimi: String(m[3] || 'ülesanne'), x: m[0], z: m[2] }; const q = G.S.kaart?.siht; if (q) return { id: q.id, nimi: String(q.nimi), x: q.x, z: q.z, takso: meta(q.id)?.takso }; const u = varu.juht?.pakub; return u ? { id: 'ules:' + u.id, nimi: u.nimi, x: u.x, z: u.z } : null; }
    const kohad = () => { const e = esimene(); return { siht: e, kodud: KODU.map(i => kohaks(i)).filter(Boolean), tuttavad: TUTTAV.map(i => kohaks(i)).filter(Boolean) }; };
    function iganes(laad = juh() < .13 ? pick(['katus', 'katus', 'kaev', 'kallas', 'aegna']) : '') { // anywhere: a place he has not been teleported to lately, now and then a silly one
      if (laad == 'katus') { const [x, z] = pick(KATUSED); return { id: 'iga', nimi: 'katus', x, z, laad }; } if (laad == 'kaev') { const [x, z] = pick(KAEVUD); return { id: 'iga', nimi: 'purskkaev', x, z, laad }; } if (laad == 'kallas') return kohaks('harkurand', { laad }); if (laad == 'aegna') return kohaks('aegna', { laad });
      const o = S().olnud, l = W.meta.kohad.filter(k => k.nimi && !VAIKNE.test(k.id) && !o.includes(k.id) && kaugus(k) > 250 && !W.puudub(...(k.takso || [k.x, k.z]))), k = pick(l); o.push(k.id); if (o.length > 25) o.shift(); return kohaks(k.id);
    }
    function nimekiri() { const m = miks(); if (m !== null) { if (m) toast(m, 'bad'); return false; } const q = kohad(), rida = k => ({ label: k.nimi.replace(/^★ /, ''), fn: () => mine(k) }), siin = k => kaugus(k) < 45 || q.siht && k.id == q.siht.id, e = q.siht && kaugus(q.siht) > 12 ? q.siht : null; G.vali('Laudur teleport', [...e ? [{ ...rida(e), label: '★ ' + e.nimi.replace(/^★ /, '') }] : [], { label: 'Kuhu iganes', fn: () => mine(iganes()) }, { peal: 'poiste juures' }, ...q.kodud.filter(k => !siin(k)).map(rida), { peal: 'mujal' }, ...q.tuttavad.filter(k => !siin(k)).map(rida)]); return true; }

    // ---------- a spot to wake up on: dry, open, outside of everything, with a way on from it
    const auto = (x, z) => G.autod.some(c => c.g.visible && hyp(x - c.p.x, z - c.p.z) < 3) || [...W.liikuv].some(c => c.p && hyp(x - c.p.x, z - c.p.z) < max(1.2, (c.l || 0) + .8)), vaba = (x, z, y) => !W.hits(x, y + .05, z, .36, 1.7) && !auto(x, z) && W.paaseb({ x, y, z }, null, null, 12);
    function ok(x, z, tee) { if (!W.on(x, z) || W.hoone(x, z) || W.vesi(x, z) !== null || !tee && TEE.includes(W.mask(x, z))) return null; const g = W.ground(x, z), y = W.support(x, z, g + 1); return abs(y - g) < 1.1 && vaba(x, z, y) ? y : null; }
    function ring(x, z, r0, r1, a = 0, kui) { for (const tee of [0, 1]) for (let r = r0; r <= r1; r += r < 8 ? .6 : 1.5) for (let i = 0, n = r ? Math.ceil(r * 2.4) + 3 : 1; i < n; i++) { const q = a + i / n * PI * 2, X = x + sin(q) * r, Z = z + cos(q) * r; if (kui && !kui(X, Z)) continue; const y = ok(X, Z, tee); if (y !== null) return [X, Z, atan2(x - X, z - Z) || a, y]; } return null; }
    const pind = q => { if (!q) return null; const [x, z, a = 0] = q, y = q[3] ?? W.support(x, z, W.ground(x, z) + 1); return vaba(x, z, y) ? [x, z, a, y] : null; };
    // the door of a handmade place nearest to a mark that lies inside of it
    function uks(x, z) { let b = null; for (const { f } of W.kohtS.values()) for (const u of f?.uksed || []) { if (!u.to || abs(u.y || 0) > 2) continue; const [X, Z] = W.linna(f, u.x + sin(u.a), u.z + cos(u.a)), d = hyp(X - x, Z - z); if (d < 45 && (!b || d < b.d)) b = { d, X, Z, a: f.a + u.a + PI }; } if (!b) return null; const q = ring(b.X, b.Z, 0, 3, b.a); return q && [q[0], q[1], b.a, q[3]]; }
    function katusele(x, z) { // a flat roof of an ordinary house with a way down
      const ro = varu.roni; if (!ro) return null; const l = ro.lahi(x, z, 110).filter(o => o.b && !o.b.koht && o.b.h > 4 && o.b.h < 19 && o.b.obb && min(o.b.obb.w, o.b.obb.d) > 8).sort(() => juh() - .5); for (const o of l.slice(0, 14)) for (const [u, v] of [[0, 0], [.22, 0], [-.22, 0], [0, .2], [0, -.2]]) { const { obb: b } = o.b, X = o.x + b.x + cos(b.a) * b.w * u + sin(b.a) * b.d * v, Z = o.z + b.z - sin(b.a) * b.w * u + cos(b.a) * b.d * v, y = ro.col(o, X, Z), kalle = hyp(...(o.g || [9, 9])); if (!(y > W.ground(X, Z) + 3.5) || kalle > .2) continue; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, c]) => abs(ro.col(o, X + a, Z + c) - y) > .3) || !ro.jalg(X, Z)) continue; return [X, Z, b.a, y]; } return null;
    }
    function leia(q) {
      const [tx, tz, ta = 0] = q.takso || [q.x, q.z, q.a]; if (q.laad == 'katus') return katusele(q.x, q.z) || (q.laad = '', tavaline(q)); if (q.laad == 'kaev') return ring(q.x, q.z, 0, 16); if (q.laad == 'kallas') { const vesi = (x, z) => [0, 1, 2, 3, 4, 5, 6, 7].some(i => W.vesi(x + sin(i * .785) * 2.6, z + cos(i * .785) * 2.6) !== null); return ring(q.x, q.z, 0, 70, 0, vesi) || pind(K().maandu(tx, tz, ta)); } return tavaline(q);
      function tavaline() { if (q.id == 'patkuli') { const w = ring(51, -1178, 0, 8); if (w) return w; } /* at the foot of the way up, not between the walls of the platform */ if (q.id == 'lugu') return ring(q.x, q.z, 1.2, 6) || uks(q.x, q.z) || ring(q.x, q.z, 6, 40) || pind(K().maandu(q.x, q.z, 0)); if (/^(vaba|iga|peatus:)/.test(q.id || 'vaba')) return ring(q.x, q.z, 0, 14) || pind(K().maandu(q.x, q.z, 0)) || ring(q.x, q.z, 14, 90); return pind(K().juurde(q.id, [tx, tz])) || ring(tx, tz, 0, 12, ta) || pind(K().maandu(tx, tz, ta)); }
    }
    // missed by a bit: some 12 to 30 m off, on open ground and with a free way straight to the right place, so he never wakes in a walled yard
    function sirge(q, x, z) { const l = hyp(x - q[0], z - q[1]), n = Math.ceil(l / .35); let y = q[3]; for (let i = 1; i <= n; i++) { const X = q[0] + (x - q[0]) * i / n, Z = q[1] + (z - q[1]) * i / n, g = W.support(X, Z, y + .4); if (abs(g - y) > .42 || W.hits(X, g + .05, Z, .34, 1.6)) return false; y = g; } return true; }
    function mooda(q) { for (let i = 0; i < 160; i++) { const a = rnd(0, 6.283), r = rnd(12, 30), x = q[0] + sin(a) * r, z = q[1] + cos(a) * r, y = ok(x, z); if (y !== null && abs(y - q[3]) < 4 && sirge(q, x, z)) return [x, z, a + PI, y]; } return q; }
    function istuta(x, y, z) { const g = new T.Group(), m = G.mat(0x4a6b38), n = G.mat(0x39572c); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = i < 7 ? .72 : .4, o = new T.Mesh(new T.IcosahedronGeometry(rnd(.34, .5), 1), i % 3 ? m : n); o.position.set(sin(a) * r, i < 7 ? rnd(.2, .42) : .2, cos(a) * r); o.rotation.set(a, i, 0); g.add(o); } g.position.set(x, y, z); G.scene.add(g); poosas?.g.removeFromParent(); poosas = { g, t: 0 }; }

    // ---------- the way there
    const hoia = (x, z, a, out) => { P.sc = s.sc = { tp: 1, x, y: W.on(x, z) ? W.support(x, z, W.ground(x, z) + 1) : 0, z, face: a, out, vaade: c => { c.position.set(x, P.sc.y + 40, z); c.lookAt(x + 1, P.sc.y, z + 1); } }; };
    function mine(siht, o = {}) {
      const m = miks(); if (m !== null) { if (m) toast(m, 'bad'); return false; } const [tx, tz] = siht?.takso || [siht?.x, siht?.z]; if (!Number.isFinite(tx) || W.puudub(tx, tz)) { toast(uus(VESI), 'bad'); return false; } if (P.sc) G.pysti(); let oma = null; if (P.car) { oma = G.car.lisa ? null : G.car.id; G.autost(); }
      const d = G.S.drunk, halb = o.halb ?? (d >= 62.5 && !siht.laad && juh() < .4 ? lugu() || G.S.alasti || juh() < .5 ? 'poosas' : 'puksid' : 0), b = G.item.laua.make(); b.position.set(0, -.12, .03); b.rotation.x = -.2; G.ALL[G.who].m.hand.add(b); if (G.S.hand == 'laua') G.setHand(null); for (const k in G.key) G.key[k] = false;
      s = { S: G.S, siht, halb, oma, pudel: b, osa: 'joo', t: 0, n: 0 }; P.v.set(0, 0, 0); P.sc = s.sc = { tp: 1, x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, eye: 1.5, pose: joob, out: [P.p.x, P.p.y, P.p.z, P.face] };
      for (const g of G.crew) if (!g.own && !g.job && !g.joob && g.m.g.visible && g.st != 'sees') { const k = G.item.laua.make(); k.position.set(0, -.12, .03); g.m.hand.add(k); g.joob = { m: k, t: 1.5 + juh() * .2 }; } G.fx('open'); G.fx('gulp'); G.hiljem(.8, () => s && G.fx('gulp')); return true;
    }
    const osa = n => { s.osa = n; s.t = 0; };
    function kaob() { // the last thing the others see of him
      s.pudel?.removeFromParent(); s.pudel = null; const p = varu.politsei; if (p?.taga) { const q = (p.mehed || []).filter(m => kaugus(m.p) < 40).sort((a, b) => kaugus(a.p) - kaugus(b.p))[0]; p.kadus('nurk'); if (q) { q.sayT = 0; say(q, uus(MENT), 2.6); } } G.fx('heart');
    }
    function samm(dt) {
      s.t += dt; if (s.sc && P.sc !== s.sc && s.osa != 'valja') { /* a story took him over */ s.lase = 1; if (s.osa != 'arka' && s.osa != 'tagasi') return puhas(); }
      if (s.osa == 'joo') { ekraan(ease((s.t - 1.1) / 1.6) * .6, 0); if (s.t > 1.75) { kaob(); osa('kustub'); } }
      else if (s.osa == 'kustub') { ekraan(.6 + ease(s.t / 1.1) * .4, ease((s.t - .2) / .9), s.n ? undefined : (s.n = 1, uus(TUMEDAS))); if (s.t > 1.1) osa('valja'); }
      else if (s.osa == 'valja') { ekraan(1, 1); if (G.siire) return; if (W.tuba) { P.sc = null; G.valja(); return; } const out = s.sc === P.sc && P.sc ? P.sc.out : [P.p.x, P.p.y, P.p.z, P.face], [x, z, a = 0] = s.siht.takso || [s.siht.x, s.siht.z, s.siht.a]; s.out = out; G.tele(x, z, a); hoia(x, z, a, out); s.p = P.p.clone(); osa('laeb'); }
      else if (s.osa == 'laeb') { ekraan(1, 1, s.t > s.n * 2.6 ? (s.n++, uus(TUMEDAS)) : undefined); const k = W.kohtS.get(s.siht.id); if (W.koik(s.p, true) && W.on(s.p.x, s.p.z) && (!meta(s.siht.id) || k?.st > 1 || s.t > 9)) { if (s.t > .5) kohal(); } else if (s.t > 2.5 && !s.ootab) { s.ootab = 1; const c = s; W.oota(s.p, true).then(on => { c.ootab = 0; c.katki = !on; }); } if (s?.osa == 'laeb' && (s.katki || s.t > 12)) tagasi( /* no map from the net: not a minute of black screen */'Laudur eksis ära, sama koht'); }
      else if (s.osa == 'tagasi') { ekraan(1, 1); if (W.koik(P.p, true) && W.on(P.p.x, P.p.z) || s.t > 4) { const [x, y, z, a] = s.out, t = s.txt; G.tele(x, z, a); if (abs(W.support(x, z, y + .5) - y) < 1) P.p.set(x, y, z); puhas(); toast(t, 'bad'); } }
      else if (s.osa == 'arka') { const k = 1 - ease((s.t - .2) / 2); ekraan(k * .9, 1 - ease(s.t / .9)); if (s.t > 2.3 || s.lase || s.t > 1.1 && hyp(G.inp.x, G.inp.y) > .3) { const [x, z, , y] = s.koht; if (P.sc === s.sc) { P.sc = null; P.p.set(x, y, z); P.v.set(0, 0, 0); P.wasG = true; } for (const g of G.crew) G.vaba(g, 'tele'); poosas && (poosas.t = 0); const c = s; puhas1(); G.save(); jutt(c); } }
    }
    const puhas1 = () => { const p = poosas; poosas = null; puhas(); poosas = p; };
    function tagasi(txt) { const o = s.out; G.tele(o[0], o[2], o[3]); hoia(o[0], o[2], o[3], o); P.p.set(o[0], o[1], o[2]); s.txt = txt; osa('tagasi'); }
    function kohal() {
      const c = s, q0 = c.siht; let q = null; try { q = leia(q0); } catch (e) { G.viga('teleport', e); } if (!q) return tagasi(uus(VESI)); if (c.halb && q0.laad) c.halb = 0; if (c.halb) q = mooda(q); const [x, z, a, y] = q; c.koht = q; G.tele(x, z, a); P.p.set(x, y, z); if (c.oma) { const t = G.teeAar(x, z, 1); if (t && t.d < 80) G.kutsu(c.oma, x, z); else c.oma = null; }
      if (c.halb == 'puksid') { G.alasti(true); G.S.politsei && (G.S.politsei.riided = 1); } if (c.halb == 'poosas') istuta(x, y, z); if (q0.laad == 'kaev') G.hiljem(.6, () => G.fx('splash'));
      G.S.drunk = min(100, G.S.drunk + 10); G.S.joodud = (G.S.joodud || 0) + 1; S().n++; varu.taskus?.kogu?.(rnd(20, 30)); P.sc = c.sc = { tp: 1, x, y, z, face: a, eye: .7, pose: c.halb == 'poosas' ? G.sitLow : lamab, out: [x, y, z, a] }; G.cv.pitch = .3;
      if (q0.laad != 'katus') G.crew.filter(g => !g.own && !g.job).slice(0, 2).forEach((g, i) => { const X = x + cos(a) * (i ? 1.7 : -1.7), Z = z - sin(a) * (i ? 1.7 : -1.7); if (!W.hits(X, y + .05, Z, .3, 1.5) && abs(W.support(X, Z, y + .6) - y) < .3) { G.put(g, X, Z, a); g.uus = 0; G.go(g, X, Z, { by: 'tele', tt: .1, face: a + (i ? .5 : -.4), pose: lamab }); } }); varu.juht?.lahti?.(); osa('arka'); G.save();
    }
    // one line, no more: about how they got here
    function jutt(c) {
      const l = c.halb == 'puksid' ? PUKSID : c.halb == 'poosas' ? POOSAS : ERI[c.siht.laad] || OLI, oma = c.halb || c.siht.laad == 'katus', g = oma || juh() < .5 ? P : pick(G.crew.filter(g => !g.own && !g.job && g.id != 'geg')) || P; G.hiljem(.35, () => say(g, uus(l), 3.4)); const j = varu.jutupaus; if (j) j.jargmine = max(j.jargmine, j.aeg + 9); G.add(c.S.teleport.n < 12 ? 30 : 10, uus(KOHAL)); if (c.S.teleport.n == 1) toast('LAUDUR TELEPORT', 'huge'); if (c.halb == 'puksid') G.hiljem(4, () => toast('riided on siinsamas, nupp all'));
    }

    varu.teleport = { mine, miks, nimekiri, kohad, iganes, get kaib() { return !!s; }, get koht() { return s?.koht || null; }, KAEVUD, KATUSED, laused: () => [OLI, TUMEDAS, KOHAL, MENT, PUKSID, POOSAS, ERI, METS, ILM, KEELAB, KASI, VESI] };
    setInterval(() => { if ((s || el?.style.opacity > 0) && (!s || s.S !== G.S || G.S.mode == 'menu')) puhas(); }, 400);
    return {
      id: 'teleport', seesKa: 1, ilmaKa: 1, fresh: () => ({ n: 0, olnud: [] }), start: puhas, cont: puhas, quiet: () => !!s,
      tick(dt) {
        dt = min(dt, .1); const h = G.S.hand; if (W.ilm && h == 'laua' && eelK != 'laua' && ilmK !== W.ilm) { ilmK = W.ilm; G.hiljem(2.4, () => W.ilm && !G.cine && say(P, uus(G.S.ilm == 'mets' ? METS : ILM), 3)); } if (!W.ilm) ilmK = null; eelK = h;
        if (s && s.S !== G.S) puhas(); if (s) samm(dt); if (poosas && !s) { const d = kaugus(poosas.g.position); if ((poosas.t += dt) > 60 && d > 8 || d > 40 || P.f) { poosas.g.removeFromParent(); poosas = null; } }
      },
      opts(o) { if (G.S.hand != 'laua' || s || W.ilm || P.car || P.drink || P.lend || P.sc && !P.sc.iste || varu.taskus?.kaib) return; o.push({ ...op('tp_teleport', 'LAUDUR TELEPORT', nimekiri), jrk: G.S.lugu ? .05 : -.8, ...P.sc ? { sc: 1 } : {} }); }
    };
  });
}
