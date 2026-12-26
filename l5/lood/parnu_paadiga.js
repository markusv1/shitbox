// "Piletita festivalile": find the leak, row out, keep the snacks from a seal, (cut) Kerb is the sail, steer by the bass, lie flat when the lifeguard looks, bury the boat, shake dry in front of the guard.
// S.lugu.o: { b: the boat of G.varu.paat5, koht, leitud, auk, katse, h: {n, v}, hyl, cut, puri, bass, vaht, lama, kukk, liiv, lipp, kuiv, koh, valmis }. The games are not saved: their step or button starts them again.
{
  Lugu(G => {
    const { T, W, P, V, mat, mesh, cyl, clamp, wrap, pick, toast, add, puff } = G, M = Samm.lovi_mang(G), PI = Math.PI, { sin, cos, min, max, abs, hypot } = Math, rnd = (a, b) => a + Math.random() * (b - a);
    const o = () => G.S.lugu?.o || {}, P5 = () => G.varu.paat5, KP = () => G.varu.kummipaat, F = () => G.varu.festival, mina = () => G.who == 'kerb';
    const SILD = [-15260.4, 139257.8], PAAT = [-15259.2, 139261], A = -1.823, FX = -13064, FZ = 117479, FA = -.405, L = (x, z) => [FX + x * cos(FA) + z * sin(FA), FZ - x * sin(FA) + z * cos(FA)];
    const MERI = [PAAT[0] + sin(A) * 42, PAAT[1] + cos(A) * 42], PURI0 = L(4, 176), PURI1 = L(0, 108), BASS = L(-28, 74), RAND = L(-6, 37), KALDAL = L(-6, 14), PEIT = L(-6, 18), VALVUR = L(0, 8), RAHVAS = L(-4, 3), TORN = L(14, 24.7);
    const d2 = (q, x, z) => hypot(q.x - x, q.z - z), ligi = (p, r) => hypot(P.p.x - p[0], P.p.z - p[1]) < r, maa = (x, z) => W.on(x, z) ? W.ground(x, z) : 0, mk = (p, nimi, h = 2) => [p[0], maa(...p) < 0 ? h : maa(...p) + h, p[1], nimi];
    const boat = () => { const q = o(); q.b ||= P5().uus(PAAT[0], PAAT[1], A); return q.b; };
    const soit = (dt, t, x = {}) => { const b = boat(); P5().samm(b, dt, t, { nimi: 'TITANIK', leke: .001, ...x }); if (b.sees) o().pardal = 1; if (b.sees && G.ALL.geg && !G.ALL.geg.peidus && G.who != 'geg') M.peida(G.ALL.geg); return b; };
    const sees = () => !!o().b?.sees;
    // the player fell out or has not got in yet
    const paati = l => { const b = boat(); if (b.sees) return false; if (d2(P.p, b.x, b.z) < 9) l.push(M.op('istu', 'Istu paati', () => { P5().sisse(b, { nimi: 'TITANIK' }); M.say('habe', pick(['kõik peale. lapsed ja Kerb ees', 'mees merel, viis tükki', 'kes kõigub, see ujub']), 2.4); }, 0)); else l.push(M.op('ujupaati', 'Uju paati juurde', () => { P5().sisse(b, { nimi: 'TITANIK' }); G.fx('splash'); }, 0)); return true; };
    const paadiMark = () => { const b = boat(); return [b.x, (b.y || 0) + 1.8, b.z, 'PAAT']; };

    // ---------- own props: seal, sail, lifeguard, buried boat, wet prints
    let hyljes = null, puri = null, priit = null, peit = null, jalg = null, nj = 0, viimJ = null, valvur = null;
    const paneHyljes = () => { if (hyljes) return hyljes; const g = hyljes = new T.Group(), h = mat(0x6b6f74), m = mat(0x1a1a1c), k = mat(0x94979b); mesh(new T.SphereGeometry(.34, 10, 8), h, 0, 0, 0, g).scale.set(1, 1.1, 1); mesh(new T.SphereGeometry(.18, 8, 6), k, 0, -.08, .28, g); mesh(new T.SphereGeometry(.05, 6, 5), m, 0, -.02, .45, g); for (const s of [-1, 1]) { mesh(new T.SphereGeometry(.05, 6, 5), m, s * .14, .14, .29, g); for (const y of [-.07, -.12]) mesh(new T.BoxGeometry(.24, .006, .006), mat(0xf2f2ee), s * .22, y, .36, g).rotation.z = s * (y + .09) * 5; } W.scene.add(g); g.visible = false; return g; };
    const paneKott = g => { const k = new T.Group(); mesh(new T.BoxGeometry(.3, .34, .22), mat(0xb98d56), 0, 0, 0, k); for (const x of [-.07, .02, .09]) mesh(cyl(.028, .028, .24, 6), mat(0x8a3a1e), x, .24, 0, k).rotation.z = x * 2; g.add(k); return k; };
    let kott = null; const panePuri = () => { if (puri) return puri; const g = puri = new T.Group(); const m = new T.MeshLambertMaterial({ color: 0xd8483a, side: T.DoubleSide }), v = new T.MeshLambertMaterial({ color: 0xf2efe6, side: T.DoubleSide }); for (let i = 0; i < 4; i++) mesh(new T.PlaneGeometry(1.9, .22), i % 2 ? v : m, 0, i * .22 - .33, 0, g); W.scene.add(g); return g; };
    const panePeit = () => { if (peit || !W.on(...PEIT)) return; const g = peit = new T.Group(), y = max(.1, W.ground(...PEIT)); g.position.set(PEIT[0], y, PEIT[1]); g.rotation.y = FA + 1.2; const m = KP().mudel('TITANIK'); m.aerud.forEach(q => q.visible = false); m.g.position.y = .08; g.add(m.g); const liiv = mat(0xc9b184); g.userData.kuhi = mesh(new T.SphereGeometry(1, 16, 8, 0, PI * 2, 0, PI / 2), liiv, 0, 0, 0, g); const aer = new T.Group(); mesh(cyl(.025, .025, 1.6, 6), G.mat(0x9a6a3a), 0, .8, 0, aer); mesh(new T.BoxGeometry(.6, .34, .02), mat(0xc8463c), .3, 1.42, 0, aer); aer.position.y = .4; g.add(aer); g.userData.aer = aer; W.scene.add(g); peidu(); };
    const peidu = k => { if (!peit) return; const v = clamp(k ?? (o().liiv || 0) / 14, 0, 1); peit.userData.kuhi.visible = v > .02; peit.userData.kuhi.scale.set(1.6, .05 + v * .72, 2.5); peit.userData.aer.visible = !!o().lipp; };
    const tilk = () => { if (jalg) return; jalg = new T.InstancedMesh(new T.CircleGeometry(.13, 7).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0x3a3226, transparent: true, opacity: .55, depthWrite: false }), 40); jalg.count = 0; jalg.frustumCulled = false; nj = 0; viimJ = null; W.scene.add(jalg); };
    const paneValvur = () => { if (!valvur && W.on(...VALVUR)) valvur = M.inimene({ x: VALVUR[0], z: VALVUR[1], a: FA, nimi: 'turvamees Tõnn', look: { top: 0x1c1c20, pants: 0x1c1c20, belly: 1.3, muscle: 1, hairStyle: 'bald', height: 1.06 } }); };
    const panePriit = () => { if (priit || !W.on(...TORN)) return; F()?.vetelpaastja(false); priit = M.inimene({ x: TORN[0], z: TORN[1] - .1, y: W.ground(...TORN) + 2.6, a: FA, nimi: 'vetelpäästja Priit', look: { top: 0xd8582e, muscle: 1, hair: 0xe8d080 }, pose: 'istub' }); priit.ise = 1; const b = new T.Group(); for (const x of [-.07, .07]) mesh(cyl(.05, .06, .22, 8).rotateX(PI / 2), mat(0x26282b), x, 0, 0, b); b.position.set(0, 1.16, .34); priit.g.add(b); priit.bin = b; };
    const koristus = () => { for (const q of [hyljes, kott, puri, peit, jalg]) q?.removeFromParent(); hyljes = puri = peit = jalg = kott = null; M.rahvasAra(); priit = valvur = null; F()?.vetelpaastja(true); };

    // ---------- friends in poses of the story, else paat5 seats them
    const oma = new Map(), vabaks = () => { for (const [g, f] of oma) if (g.own === f) g.own = null; oma.clear(); };
    const anna = (g, f) => { if (!oma.has(g)) oma.set(g, f); g.own = oma.get(g); g.job = null; };

    // ---------- 1. the leak
    const KOHAD = [['voor', 'Kuula vööri', 0], ['kylg', 'Kuula külge', 1], ['ahter', 'Kuula ahtrit', 2], ['pohi', 'Kuula põhja', 3]], VALE = ['siin ainult loksub', 'kuulsin merd ja oma ema', 'vaikus. kahtlane', 'kuulsin eelmise omaniku nuttu'];
    let kuulT = 0;
    const lapi = () => M.noel({ nimi: 'KLEEBI PLAASTER AUGULE', nupp: 'Vajuta', mitu: 3, vaja: 2, laius: .26 + (o().katse || 0) * .14, kiirus: .9, lopp: (h, i, loobus) => { if (loobus) return; const q = o(); if (h >= 2 || (q.katse = (q.katse || 0) + 1) >= 3) { q.paigas = 1; boat().auk = 0; G.fx('slap'); add(20, h >= 2 ? 'auk kinni, garantii pole' : 'Kerb jättis sõrme auku, loeb küll'); M.jutt(h >= 2 ? [['boge', 'patsient hingab'], ['vargas', 'jorr, lähme enne kui ta meelt muudab']] : [['kerb', 'ma vajan seda sõrme'], ['habe', 'enam mitte']]); } else M.say('boge', pick(['plaaster on kleepunud minu külge', 'see läks mööda, auk naerab', 'veel kord, õde']), 2.4); } });
    const kai = { id: 'kai', todo: () => !o().leitud ? (d2(P.p, ...PAAT) < 7 ? 'paat sisiseb, kuula kust' : 'mine silla otsa paadi juurde') : 'kleebi auk kinni', mark: () => M.nyyd ? null : d2(P.p, ...PAAT) < 6 ? [PAAT[0], 1.6, PAAT[1], 'PAAT'] : [SILD[0], 2, SILD[1], 'PAAT'],
      start() { const q = o(); q.auk ??= Math.random() * 4 | 0; boat().auk = 1; this.cont(); M.jutt([['euro', 'pilet on viisteist eurot'], ['habe', 'kellel on pilet'], 1.2, ['boge', 'ma näitaks arsti tõendit'], ['habe', 'keegi. hästi, läheme meritsi'], ['vargas', 'jorr. kakskümmend kilomeetrit kummist saia peal'], ['kerb', 'ta sisiseb juba']]); },
      cont() { if (!o().paigas) boat().auk = 1; },
      tick(dt, t) { M.tick(dt, t); if (!W.on(...PAAT)) return; soit(dt, t, { leke: 0, sisend: false }); kuulT -= dt; },
      opts(l) { if (M.opts(l)) return; const q = o(); if (q.paigas || d2(P.p, ...PAAT) > 7) return; if (q.leitud) { l.push(M.op('lapi', 'Kleebi plaaster', lapi, 0)); return; }
        for (const [id, nimi, i] of KOHAD) l.push(M.op(id, nimi, () => { if (kuulT > 0) return; kuulT = .5; const q = o(); if (i == q.auk) { q.leitud = 1; G.fx('boing'); toast('SSSSSSSS', 'huge'); M.say('P', pick(['siit. puhus mulle kõrva', 'leidsin. ta susiseb nagu ämm', 'auk. suurem kui lubatud']), 2.4); add(10, 'leidsid augu kõrvaga'); } else { q.mooda = (q.mooda || 0) + 1; M.say('P', VALE[q.mooda % VALE.length], 2.2); if (abs(i - q.auk) == 1) toast('midagi susiseb, mitte siin'); } }, 0)); },
      ok: () => !!o().paigas && !M.nyyd && !M.raagib };

    // ---------- 2. out of the bay
    let jt = 6, ji = 0; const SOUDA = [['habe', 'vasakule. minu vasakule'], ['vargas', 'mu käed on saia'], ['euro', 'see paat on amortiseerunud'], ['boge', 'kui keegi upub, siis järjekorras'], ['kerb', 'ma näen Rootsit. või kemmergut'], ['habe', 'aeruta nagu palka saaks']];
    const pool = (b, p) => { const w = wrap(Math.atan2(p[0] - b.x, p[1] - b.z) - b.a); return w > .45 ? 'keera vasakule' : w < -.45 ? 'keera paremale' : ''; };
    const alla = () => { if (!P.sc?.paat5) return; P.sc.vaade = cam => { const b = o().b; if (!b) return; const s = sin(b.a), c = cos(b.a), y = b.y || 0; cam.position.set(b.x - s * 8.5, y + 4.8, b.z - c * 8.5); cam.lookAt(b.x + s, y + 1.9, b.z + c); }; };
    const lobi = (dt, list) => { if ((jt -= dt) < 0 && !M.raagib && !M.nyyd) { jt = rnd(7, 10); const [k, x] = list[ji++ % list.length]; M.say(k, x, 2.6); } };
    const merele = { id: 'merele', todo: () => !sees() ? 'istu paati' : `aeruta lahest välja, ${Math.round(d2(boat(), ...MERI))} m`, mark: () => sees() ? [MERI[0], 2, MERI[1], 'MERI'] : paadiMark(),
      start() { jt = 3; ji = 0; const b = boat(); b.auk = 0; M.say('habe', 'paati. suund lõuna poolt põhja', 2.6); }, cont() { jt = 4; },
      tick(dt, t) { M.tick(dt, t); if (!W.on(...PAAT)) return; const b = soit(dt, t); if (b.sees) { P5().nool(MERI[0], MERI[1], 'LAHEST VÄLJA'); lobi(dt, SOUDA); } },
      opts(l) { if (M.opts(l) || paati(l)) return; P5().nupud(l, boat(), { kaldale: false, sisse: false }); },
      ok: () => sees() && d2(boat(), ...MERI) < 9 };

    // ---------- 3. the seal
    function hylge() {
      let s = 0, aeg = 0, luk = 1.6;
      const uus = () => { s = Math.random() < .5 ? -1 : 1; aeg = 2.8 + (o().h.v || 0) * .7; G.fx('splash'); }, lopp = tekst => { o().hyl = 1; M.lopp(); add(30, tekst); G.fx('splash'); M.jutt(o().h.v >= 4 ? [['kerb', 'ta võttis kõik'], ['vargas', 'MU SAIAD'], ['habe', 'ta tuleb ka festivalile, tal ka piletit pole']] : [['vargas', 'saiad on alles'], ['boge', 'hüljes solvus, pulss tõusis'], ['habe', 'edasi']]); };
      const otsus = ok => { const h = o().h; if (ok) { h.n++; M.toon(660, .15, .1); toast(pick(['hüljes hammustas õhku', 'mööda. ta vahib sind pikalt', 'vorst pääses'])); } else { h.v++; G.fx('gulp'); toast(pick(['üks vorst läinud', 'hüljes sai suutäie', 'ta limpsas su kätt ka']), 'bad'); } s = 0; luk = 1.3; if (h.n >= 4) lopp('hüljes jäi näljaseks'); else if (h.v >= 4) lopp('toitsid hüljest, ta ei tänanud'); };
      return M.alusta({ nimi: 'hyljes', joon: 1, get s() { return s; }, tick(dt) {
        if (luk > 0) { if ((luk -= dt) <= 0) uus(); } else if ((aeg -= dt) <= 0) otsus(false); if (M.nyyd !== this) return;
        const g = document.getElementById('lmP').getContext('2d'), h = o().h; g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); g.fillStyle = '#2f5f86'; g.fillRect(8, 36, 344, 96); g.fillStyle = '#e9a91e'; g.beginPath(); g.ellipse(180, 84, 52, 44, 0, 0, 7); g.fill(); g.fillStyle = '#59636b'; g.beginPath(); g.ellipse(180, 84, 36, 30, 0, 0, 7); g.fill(); g.fillStyle = '#b98d56'; g.fillRect(168, 72, 24, 26);
        g.textAlign = 'center'; g.font = '20px "Lilita One","Arial Black",sans-serif'; g.fillStyle = '#ffd23f'; g.fillText(s ? (s < 0 ? 'HÜLJES VASAKUL' : 'HÜLJES PAREMAL') : 'ta on vee all...', 180, 26); if (s) { const x = 180 + s * 108; g.fillStyle = '#7a7e84'; g.beginPath(); g.arc(x, 84, 30, 0, 7); g.fill(); g.fillStyle = '#111'; for (const [u, v, r] of [[-10, -8, 4], [10, -8, 4], [0, 8, 6]]) { g.beginPath(); g.arc(x + u, 84 + v, r, 0, 7); g.fill(); } g.fillStyle = '#c2413a'; g.fillRect(x - 30, 122, 60 * clamp(aeg / 2.8, 0, 1), 6); }
        g.fillStyle = '#fff6df'; g.font = '700 14px "PT Sans",Arial,sans-serif'; g.fillText(`hoia kott teisel pool · päästetud ${h.n}/4 · söödud ${h.v}`, 180, 155);
      }, nupud: () => [['Kott vasakule', () => { if (s) otsus(s == 1); }], ['Kott paremale', () => { if (s) otsus(s == -1); }], ['Anna talle kõik', () => { o().h.v = 4; lopp('andsid hülgele kogu koti'); }]] });
    }
    const hyljesS = { id: 'hyljes', mark: () => !sees() ? paadiMark() : [BASS[0], 2, BASS[1], 'FESTIVAL'], todo: () => !sees() ? 'istu paati' : o().hyl ? 'oota, kuni hüljes lahkub' : 'hoia saiad hülge eest',
      start() { o().h = { n: 0, v: 0 }; const b = boat(); b.v = b.w = 0; this.cont(); M.jutt([['kerb', 'vees on keegi'], ['boge', 'kas tal on käepael'], ['vargas', 'ta vaatab MU SAIU']]); }, cont() { o().h ||= { n: 0, v: 0 }; },
      tick(dt, t) { M.tick(dt, t); if (!W.on(...PAAT)) return; const b = soit(dt, t, { sisend: false }); if (!b.sees) return; alla(); b.v = 0; const g = paneHyljes(); if (!o().hyl && !M.nyyd && !M.raagib) hylge(); const s = M.nyyd?.s || 0; g.visible = !!s; if (s) { const [x, y, z] = KP().koht(b, -s * 1.75, 0, .3); g.position.set(x, (b.y || 0) + .12 + sin(t * 3) * .05, z); g.lookAt(b.x, g.position.y, b.z); } if (!kott && !o().hyl) kott = paneKott(W.scene); if (kott) { const [x, y, z] = KP().koht(b, s * .85, .85, .3); kott.position.set(x, y, z); kott.visible = !o().hyl; } },
      opts(l) { if (M.opts(l) || paati(l)) return; },
      ok: () => !!o().hyl && !M.raagib && !M.nyyd };

    // ---------- 4. two hours later: Kerb is the sail
    let loikab = 0;
    async function loige() {
      const q = o(), b = boat(); b.v = b.w = 0; b.sees = 0; P.sc = null; const a = Math.atan2(PURI1[0] - PURI0[0], PURI1[1] - PURI0[1]);
      await M.vii(PURI0[0], PURI0[1], a); if (o() !== q || loikab != 2) return; const n = P5().uus(PURI0[0], PURI0[1], a); q.b = n; P5().sisse(n, { nimi: 'TITANIK' }); n.out = [KALDAL[0], maa(...KALDAL), KALDAL[1], a]; n.kodu = { p: n.out.slice(), b: [n.x, n.z, n.a] }; q.cut = 1; loikab = 0; G.kell = min(17.5, G.kell + 2); M.pime(0);
      M.jutt([['vargas', 'mu käed on surnud'], ['habe', 'meil on veel Kerb'], ['kerb', 'ei'], ['habe', 'sa oled arhitekt. ole purje'], ['boge', 'kerge konstruktsioon, peab tuult']]);
    }
    function purjetus() {
      let w = .6, s = 0, t = 0, kiire = 0, vaht = 3;
      return M.alusta({ nimi: 'puri', joon: 1, get w() { return w; }, get s() { return s; }, get v() { return kiire; }, tick(dt) {
        t += dt; if ((vaht -= dt) < 0) { vaht = rnd(4.5, 6.5); w = (w > 0 ? -1 : 1) * rnd(.3, 1.05); toast('tuul keeras'); M.say('kerb', pick(['mu selg ei ole purjeks tehtud', 'ma tunnen tuult kohtades kus ei tohi', 'kui ma lendan, ärge otsige', 'kaenlaalused püüavad kõige rohkem', 'see pole purje, see on inimene']), 2.4); }
        kiire = 1 + 4.2 * clamp(1 - abs(s - w) * 1.3, 0, 1);
        const g = document.getElementById('lmP').getContext('2d'); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); g.textAlign = 'center'; g.font = '19px "Lilita One","Arial Black",sans-serif'; g.fillStyle = '#ffd23f'; g.fillText('KEERA KERB TUULDE', 180, 24);
        const joon = (a, r, v, c) => { g.strokeStyle = c; g.lineWidth = v; g.beginPath(); g.moveTo(180, 130); g.lineTo(180 + sin(a) * r, 130 - cos(a) * r); g.stroke(); }; g.lineCap = 'round'; joon(w, 90, 14, '#8fd0f0'); joon(s, 70, 6, '#ffd23f'); g.fillStyle = '#d8483a'; g.save(); g.translate(180 + sin(s) * 70, 130 - cos(s) * 70); g.rotate(s); g.fillRect(-28, -5, 56, 10); g.restore();
        g.fillStyle = '#fff6df'; g.font = '700 13px "PT Sans",Arial,sans-serif'; g.fillText('tuul', 180 + sin(w) * 104, 134 - cos(w) * 104); g.fillStyle = '#5b4a3a'; g.fillRect(24, 148, 312, 12); g.fillStyle = kiire > 3.6 ? '#5aa84a' : '#ffd23f'; g.fillRect(24, 148, 312 * clamp((o().puri || 0), 0, 1), 12);
      }, nupud: () => [['Keera vasakule', () => { s = max(-1.2, s - .3); M.toon(330, .08, .08); }], ['Keera paremale', () => { s = min(1.2, s + .3); M.toon(420, .08, .08); }]] });
    }
    const purjes = (m, t, s) => { G.pose(m, t, 0); m.armL.rotation.set(0, 0, 1.5 + sin(t * 6) * .06); m.armR.rotation.set(0, 0, -1.5 - sin(t * 6) * .06); m.legL.rotation.z = .12; m.legR.rotation.z = -.12; m.head.rotation.x = -.25; };
    const puriS = { id: 'puri', mark: () => !o().cut ? null : !sees() ? paadiMark() : [PURI1[0], 2, PURI1[1], 'FESTIVAL'], todo: () => !o().cut ? 'kaks tundi hiljem...' : !sees() ? 'istu paati' : `Kerb on puri, hoia teda tuules, ${Math.round((o().puri || 0) * 100)}%`,
      start() { o().puri = 0; hyljes && (hyljes.visible = false); kott && (kott.visible = false); this.cont(); },
      cont() { loikab = o().cut ? 0 : 1; if (loikab) M.pime(1, 'KAKS TUNDI HILJEM'); },
      tick(dt, t) {
        M.tick(dt, t); if (loikab == 1) { loikab = 2; const b = boat(); b.v = 0; M.siis(1.6, () => loige()); } const q = o(); if (!q.cut) { if (W.on(...PAAT) && !q.b?.sees) return; if (W.on(boat().x, boat().z)) soit(dt, t, { sisend: false }); return; }
        const b = boat(); if (!W.on(b.x, b.z)) return; const a = Math.atan2(PURI1[0] - b.x, PURI1[1] - b.z); soit(dt, t, { sisend: false }); if (!b.sees) return; alla(); b.v = 0; b.a = a; const j = M.nyyd; if (!j && !M.raagib && (q.puri || 0) < 1) purjetus();
        const v = M.nyyd?.v || 0, D = hypot(PURI1[0] - PURI0[0], PURI1[1] - PURI0[1]); if (v) { b.x += sin(a) * v * dt * 1; b.z += cos(a) * v * dt; q.puri = clamp(1 - d2(b, ...PURI1) / D, 0, 1); if (d2(b, ...PURI1) < 3) { q.puri = 1; M.lopp(); add(30, 'Kerb purjetas, arhitektuuriauhind'); M.jutt([['kerb', 'ma ei tunne käsi'], ['habe', 'sul polnud neid ennegi'], ['euro', 'tuul kadus, aerud tagasi']]); } if (Math.random() < dt * v) { const [X, , Z] = KP().koht(b, rnd(-.5, .5), 0, -2.2); puff(V(X, .05, Z), 2, 0xe4f0f4, { sp: .7, up: 1.1, g: 8, s: .06, life: .6 }); } }
        const sail = (q.puri || 0) < 1, s = M.nyyd?.s || 0, p = panePuri(); p.visible = sail; const [x, y, z] = KP().koht(b, 0, mina() ? 1.25 : 1.3, mina() ? .12 : .7), face = b.a - s; p.position.set(x, y, z); p.rotation.set(0, face, 0);
        if (mina()) { if (sail && P.sc?.paat5) { const sc = P.sc; sc.face = face; sc.pose = m => { m.g.position.set(sc.x, sc.y - .15, sc.z); purjes(m, G.t, s); }; } } else { const g = G.ALL.kerb; if (sail) anna(g, (dt, t, g) => { const b = o().b, m = g.m; if (!b) return; const [x, y, z] = KP().koht(b, 0, .2, .55); g.f = null; g.p.set(x, y, z); g.v.set(0, 0, 0); g.face = b.a - (M.nyyd?.s || 0); KP().kere(m); purjes(m, t); m.g.position.copy(g.p); m.g.rotation.set(0, g.face, 0); m.g.visible = true; }); else vabaks(); }
      },
      opts(l) { if (M.opts(l) || !o().cut) return; paati(l); },
      ok: () => (o().puri || 0) >= 1 && !M.raagib && !M.nyyd, jata() { loikab = 0; } };

    // ---------- 5. by ear: the louder the bass, the better the heading
    let tumm = 0, bt = 0, tase = 0;
    const kuulmine = () => { const b = boat(); if ((o().bass || 0) > 40) return [BASS[0], 2, BASS[1], 'BASS']; const a = Math.atan2(BASS[0] - b.x, BASS[1] - b.z) + sin(G.t * .5) * .7; return [b.x + sin(a) * 30, 2, b.z + cos(a) * 30, 'TÜMPS v']; };
    const bassS = { id: 'bass', todo: () => !sees() ? 'istu paati' : `midagi ei näe. keera sinna, kus bass läheb valjemaks, ${Math.round(tase * 100)}%`, mark: () => !sees() ? paadiMark() : kuulmine(),
      start() { vabaks(); if (puri) puri.visible = false; o().bass = 0; const b = boat(); b.a = wrap(Math.atan2(BASS[0] - b.x, BASS[1] - b.z) + 2.3); b.v = b.w = 0; this.cont(); M.jutt([['boge', 'kus me oleme'], ['habe', 'telefon on kotis. kott oli hülgel'], ['vargas', 'ma kuulen tümpsu'], ['habe', 'sinna. kuhu iganes see on']]); }, cont() { bt = tumm = 0; },
      tick(dt, t) {
        M.tick(dt, t); const b = boat(); if (!W.on(b.x, b.z)) return; soit(dt, t); if (!b.sees) { M.siltAra(); return; } alla(); const q = o(); q.bass = (q.bass || 0) + dt; { const [x, , z, n] = kuulmine(); P5().nool(x, z, n); } const d = d2(b, ...BASS), kurss = cos(wrap(Math.atan2(BASS[0] - b.x, BASS[1] - b.z) - b.a)); tase = clamp((kurss + 1) / 2 * .75 + .25 * (1 - d / 70), .02, 1);
        if ((tumm -= dt) < 0) { tumm = .48; M.toon(120, .2, .02 + tase * tase * .3, 'sine', 0, 42); } if ((bt -= dt) < 0) { bt = .25; const n = 1 + Math.round(tase * 7); M.silt('▮'.repeat(n) + '▯'.repeat(8 - n), 'KUULA BASSI', (q.bass > 40 && pool(b, BASS)) || (tase > .8 ? 'VALI. otse sinna' : tase > .5 ? 'läheb valjemaks' : 'vaikne. vale pool')); }
        lobi(dt, [['kerb', 'see on südamelöök. minu oma'], ['boge', 'sada kakskümmend lööki, patsient on lava'], ['euro', 'teine aer, mitte see'], ['vargas', 'mu kõrv on juba piletiga'], ['habe', 'valjemaks on õige']]);
      },
      opts(l) { if (M.opts(l) || paati(l)) return; P5().nupud(l, boat(), { kaldale: false, sisse: false }); },
      ok: () => sees() && d2(boat(), ...BASS) < 9 };

    // ---------- 6. the lifeguard looks: lie flat
    let olek = 'eemal', vt = 4;
    const lamaJa = on => { const q = o(); q.lama = on ? 1 : 0; G.fx(on ? 'hit' : 'swing'); if (on) { const b = boat(); b.v = b.w = 0; } else { vabaks(); } };
    const LAMA = [[-.45, -.2], [.45, -.2], [-.15, .25], [.2, -.55], [0, .4]];
    const vaht = { id: 'vaht', todo: () => !sees() ? 'istu paati' : o().kukk >= 3 ? 'Priit magab, aeruta kaldale' : o().lama ? 'lama vaikselt, kuni ta mujale vaatab' : `aeruta kaldale, kui Priit ei vaata, ${Math.round(d2(boat(), ...RAND))} m`, mark: () => sees() ? [RAND[0], 2, RAND[1], 'KALLAS'] : paadiMark(),
      start() { const q = o(); q.kukk = 0; q.lama = 0; M.siltAra(); this.cont(); M.jutt([['euro', 'vetelpäästjal on binokkel'], ['habe', 'kui ta vaatab, oleme kõik surnud kalad'], ['kerb', 'ma olen seda terve elu harjutanud']]); }, cont() { olek = 'eemal'; vt = 6; M.siltAra(); },
      tick(dt, t) {
        M.tick(dt, t); panePriit(); const b = boat(); if (!W.on(b.x, b.z)) return; const q = o(), magab = q.kukk >= 3; soit(dt, t, { sisend: !q.lama, kiirus: .8 }); if (!b.sees) return; alla(); P5().nool(RAND[0], RAND[1], 'KALLAS');
        if (!magab && !M.raagib && (vt -= dt) < 0) { if (olek == 'eemal') { olek = 'pöörab'; vt = 1.7; toast('PRIIT TÕSTAB BINOKLI'); M.toon(520, .25, .12); M.toon(700, .25, .12, 'triangle', .3); } else if (olek == 'pöörab') { olek = 'vaatab'; vt = 2.6; } else { olek = 'eemal'; vt = rnd(5, 7.5); toast('ta vaatab mujale'); } }
        if (magab) olek = 'eemal';
        if (olek == 'vaatab' && vt < 2.3 && (!q.lama || abs(b.v) > .9)) { q.kukk++; olek = 'eemal'; vt = 6; G.fx('boing'); M.say(priit, pick(['HEI. PAAT. KÄEPAEL KÕRGELE', 'MA NÄEN SIND. JA SEDA ILMA KÄEPAELATA', 'TAGASI. SUPLUSALA ON PILETIGA']), 3); const a = Math.atan2(b.x - RAND[0], b.z - RAND[1]); b.x += sin(a) * 6; b.z += cos(a) * 6; b.v = 0; G.fx('splash'); toast(q.kukk >= 3 ? 'PRIIT VÄSIS JA JÄI MAGAMA' : 'sõudsid ehmatusest tagasi', q.kukk >= 3 ? 'huge' : 'bad'); }
        if (priit) { const vaatab = olek != 'eemal', siht = magab ? FA - 1.9 : vaatab ? Math.atan2(b.x - TORN[0], b.z - TORN[1]) : FA - PI / 2 + sin(t * .4) * .5; priit.g.rotation.y += wrap(siht - priit.g.rotation.y) * min(1, dt * 4); priit.bin.visible = vaatab; priit.g.rotation.z = magab ? .25 : 0; }
        M.silt(magab ? 'z z z' : olek == 'vaatab' ? 'VAATAB' : olek == 'pöörab' ? 'PÖÖRAB...' : 'ei vaata', `PRIIT · kallas ${Math.round(d2(b, ...RAND))} m`, q.lama ? 'viis laipa paadis. teda ei huvita' : olek == 'eemal' ? pool(b, RAND) || 'aeruta' : 'HEIDA PIKALI');
        if (q.lama) { if (P.sc?.paat5) { const sc = P.sc; sc.pose = m => { const [x, y, z] = KP().koht(b, 0, .22, -.25); m.g.position.set(x, y, z); m.g.rotation.set(0, b.a, 0); M.lamab(m, G.t); }; } G.crew.filter(g => g.id != 'geg' && g.id != G.who && g !== P).forEach((g, i) => anna(g, (dt, t, g) => { const b = o().b, m = g.m; if (!b) return; const [dx, dz] = LAMA[i % 5], [x, y, z] = KP().koht(b, dx, .24 + i * .03, dz); g.f = null; g.p.set(x, y, z); g.v.set(0, 0, 0); g.face = b.a + (i % 2 ? PI : 0); KP().kere(m); G.pose(m, t, 0); M.lamab(m, t + i); m.g.position.copy(g.p); m.g.rotation.set(0, g.face, 0); m.g.visible = true; })); }
      },
      opts(l) { if (M.opts(l) || paati(l)) return; if (o().lama) { l.push(M.op('tous', 'Tõuse üles', () => lamaJa(0))); return; } P5().nupud(l, boat(), { kaldale: false, sisse: false }); if (!(o().kukk >= 3)) l.push(M.op('lama', 'Heida pikali', () => lamaJa(1))); },
      ok: () => sees() && !o().lama && d2(boat(), ...RAND) < 8, jata() { vabaks(); } };

    // ---------- 7. the boat into the sand
    function maale() {
      const q = o(), b = boat(); b.sees = 0; q.lama = 0; vabaks(); q.pardal = 0; if (G.ALL.geg) M.vabaks(G.ALL.geg); P5().nool(null); M.siltAra(); P.sc = null; P.p.set(KALDAL[0], maa(...KALDAL), KALDAL[1]); P.v.set(0, 0, 0); P.wasG = true; P.face = G.cv.yaw = FA; P5().ara(); q.maal = 1; G.fx('splash');
      G.crew.forEach((g, i) => { const [x, z] = L(-11 + i * 2.2, 11 - i % 2); G.put(g, x, z, FA, 3); });
    }
    const peida = { id: 'peida', todo: () => !o().liiv ? 'peida paat: mata liiva' : 'pista lipp peale, et üles leiaks', mark: () => M.nyyd ? null : mk(PEIT, 'PAAT') /* the chip of the arrow would lie over the game */,
      start() { o().liiv = 0; o().lipp = 0; o().maal = 0; this.cont(); M.jutt([['habe', 'paat tuleb peita. see on tõend'], ['boge', 'matame ta nagu patsiendi'], ['vargas', 'liiv on tasuta']]); }, cont() { if (W.on(...PEIT)) maale(); },
      tick(dt, t) { M.tick(dt, t); if (!W.on(...PEIT)) return; if (!o().maal) maale(); panePriit(); panePeit(); peidu(M.nyyd?.nimi == 'vahel' ? M.liiv : undefined); },
      opts(l) { if (M.opts(l)) return; if (!ligi(PEIT, 5)) return; if (!o().liiv) l.push(M.op('mata', 'Mata paat liiva', () => { M.liiv = 0; M.vahel({ nimi: 'MATA TITANIK', nupud: ['Kaeva', 'Loobi peale'], mitu: 10, teeb: k => { M.liiv = k; G.fx('pick'); puff(V(PEIT[0] + rnd(-1, 1), maa(...PEIT) + .5, PEIT[1] + rnd(-1.5, 1.5)), 8, 0xd9c58c, { sp: 1.4, up: 2, g: 9, s: .07 }); if (abs(k - .5) < .04) M.say('kerb', 'liiv läks püksi, ja mitte minu oma', 2.4); }, lopp: () => { o().liiv = 14; add(30, 'matsid paadi, vaikuseminut jäi ära'); } }); }, 0));
        else if (!o().lipp) l.push(M.op('lipp', 'Pista lipp peale', () => { o().lipp = 1; G.fx('swing'); toast('liivahunnik lipuga. täiesti tavaline'); add(10, 'maskeering: liiv ja aer'); M.say('euro', 'keegi ei kahtlusta liivahunnikut, millel on aer', 2.6); }, 0)); },
      ok: () => !!o().lipp && !M.raagib && !M.nyyd };

    // ---------- 8. in, dripping
    const rapuvalu = () => M.vahel({ nimi: 'RAPUTA NAGU KOER', nupud: ['Raputa vasakule', 'Raputa paremale'], mitu: 12, teeb: k => { G.fx('swing'); P.face += (Math.random() < .5 ? -.5 : .5); puff(V(P.p.x, P.p.y + 1.1, P.p.z), 14, 0xbfe4f2, { sp: 3, up: 1.5, g: 9, s: .05, life: .6 }); if (valvur && abs(k - .5) < .05) M.say(valvur, 'AI. SILMA', 2); }, lopp: () => { o().kuiv = 1; add(40, 'raputasid turvamehe märjaks'); M.jutt([[valvur, 'nüüd olen mina ka märg'], [valvur, 'kaks märga meest ilma piletita ei saa teineteist välja visata'], ['habe', 'seadus on seadus']]); } });
    const sisseS = { id: 'sisse', todo: () => !o().kuiv ? (o().kysitud ? 'raputa ennast kuivaks' : 'turvamees tuleb vastu, räägi temaga') : 'kõnni lava juurde' /* new words would open the box of the task over the last bubbles */, mark: () => M.nyyd ? null : !o().kuiv ? mk(VALVUR, 'TURVAMEES') : mk(RAHVAS, 'LAVA'),
      start() { o().kuiv = o().kysitud = o().koh = o().valmis = 0; this.cont(); M.jutt([['habe', 'kõnni nagu oleksid siin neljapäevast'], ['boge', 'me tilgume'], ['habe', 'kõik tilguvad. see on festival']]); }, cont() { if (W.on(...KALDAL) && !ligi(VALVUR, 60)) G.tele(KALDAL[0], KALDAL[1], FA); if (o().koh && !o().valmis) lopu(); },
      tick(dt, t) {
        M.tick(dt, t); if (!W.on(...PEIT)) return; panePriit(); panePeit(); peidu(); paneValvur(); tilk();
        if (!viimJ || P.p.distanceTo(viimJ) > .7) { viimJ ||= new T.Vector3(); viimJ.copy(P.p); const d = new T.Object3D(); d.position.set(P.p.x + sin(P.face + 1.57) * (nj % 2 ? .14 : -.14), P.p.y + .03, P.p.z + cos(P.face + 1.57) * (nj % 2 ? .14 : -.14)); d.updateMatrix(); jalg.setMatrixAt(nj % 40, d.matrix); jalg.count = min(40, ++nj); jalg.instanceMatrix.needsUpdate = true; }
        if (!o().kuiv && Math.random() < dt * 8) puff(V(P.p.x + rnd(-.2, .2), P.p.y + 1, P.p.z + rnd(-.2, .2)), 1, 0xbfe4f2, { sp: .1, up: -.2, g: 9, s: .04, life: .5 });
        F()?.lykka(P.p.x, P.p.z, 1.6); if (o().kuiv && !o().koh && !M.raagib && ligi(RAHVAS, 4)) { o().koh = 1; lopu(); }
      },
      opts(l) { if (M.opts(l)) return; if (o().kuiv || !ligi(VALVUR, 3.5) || M.raagib) return; if (!o().kysitud) l.push(M.op('raagi', 'Räägi turvamehega', () => { o().kysitud = 1; M.jutt([[valvur, 'miks te märjad olete'], ['P', 'higi'], [valvur, 'kust te tulite'], ['P', 'kemmergust'], [valvur, 'käepaelad'], ['P', 'meri võttis. kõik kümme']]); }, 0)); else l.push(M.op('raputa', 'Raputa ennast', rapuvalu, 0)); },
      ok: () => !!o().valmis };
    function lopu() { F()?.hyppa(5); G.cheer(P); toast('SEES. TASUTA. PEAAEGU', 'huge'); M.jutt([['habe', 'kakskümmend kolm kilomeetrit, säästsime seitsekümmend viis eurot'], ['euro', 'paat maksis kakssada'], ['vargas', 'kus siin saia müüakse'], ['kerb', 'me peame ju tagasi ka minema'], 1, ['habe', 'ole vait ja tantsi']], () => { o().valmis = 1; }); }

    return {
      id: 'parnu_paadiga', nimi: 'Piletita festivalile', sammud: [kai, merele, hyljesS, puriS, bassS, vaht, peida, sisseS].map(s => { const c = s.cont, st = s.start; return { ...s, start() { G.varu.rahu = G.varu.vait = G.varu.kellSeis = true; if (this.id == 'kai' && (G.kell < 9 || G.kell > 17)) G.kell = 14; if (P.sc) P.sc.vaade = null; vabaks(); M.lopp(); M.siltAra(); P5()?.nool(null); st?.call(s); }, cont() { G.varu.rahu = G.varu.vait = G.varu.kellSeis = true; const q = o(); if (q.pardal && q.b && ['merele', 'hyljes', 'puri', 'bass', 'vaht'].includes(s.id) && (s.id != 'puri' || q.cut) && (!q.b.sees || hypot(P.p.x - q.b.x, P.p.z - q.b.z) > 1.5)) P5().sisse(q.b, { nimi: 'TITANIK' }); c?.call(s); } }; }),
      lopp() { loikab = 0; vabaks(); M.kinni(); koristus(); P5()?.nool(null); if (!G.S.lugu) P5()?.ara(); G.varu.rahu = G.varu.vait = G.varu.kellSeis = false; }
    };
  });
}
