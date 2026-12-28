// Progress and excitement: the rank from the missions on the board (tabel.js) with its bar under the meters and things to wear, the streak of missions done one after another, the moment a mission is done and the pushes off the board.
// G.varu.auaste.maks(u): ulesValmis asks what the mission pays now, on top of what its story already paid.
{
  const AEG = 480, KORDAJA = [1, 1.5, 2, 2.5, 3], BOONUS = [0, 30, 60, 120, 200, 350, 700];
  const ASI = ['', 'poisid vaatavad juba teisiti', 'nüüd kutsutakse igale poole', 'nüüd on sul kuldkett kaelas', 'nüüd on sul viht seljas', 'nüüd on sul punane keep seljas', 'nüüd hõljub su pea kohal kroon'];
  const HOIGE = ['OHOO, boss', 'vaata kus mees on', 'ma teadsin sind siis kui sa olid keegi', 'nüüd teed välja ka', 'aupaklikult nüüd'];
  const MOODA = ['las vaatab nüüd su selga', 'saada talle pilt', 'ära jää nüüd loorberitele', 'helista ja irvita'];
  const CSS = `#elud>p.aa{grid-column:1/-1;display:grid;grid-template-columns:auto minmax(20px,1fr) auto;align-items:center;gap:5px;height:14px;margin:2px 0 0;max-width:none;line-height:1;white-space:nowrap}#elud>p.aa[hidden]{display:none}.aa strong{color:#ffd23f}.aa var{display:block;height:8px;background:#0009;border:1px solid #fff6df88}.aa var u{display:block;height:100%;width:0;background:#ffd23f}.aa span{font-variant-numeric:tabular-nums}#aaS strong,#aaS var u{color:#ff9a3d}#aaS var u{background:#ff8a30}
#aaK{left:50%;top:96px;transform:translateX(-50%);z-index:5;width:min(78vw,300px);text-align:center;background:#2b2018f0;border:2px solid #ffd23f;border-radius:12px;padding:8px 12px 10px;font:700 14px/1.25 "PT Sans",Arial,sans-serif;text-shadow:none;animation:aaSisse .25s ease-out}#aaK[hidden],#aaU[hidden],#aaK [hidden]{display:none}#aaK p{margin:0;max-width:none}#aaK .t{font-size:12px;letter-spacing:2px;color:#e9d9a4}#aaK h3{margin:1px 0;font:400 20px/1.15 "Lilita One","Arial Black",sans-serif;color:#fff6df;overflow-wrap:anywhere}#aaK .r{display:flex;justify-content:center;align-items:center;gap:10px}#aaK .r b{font:400 40px/1.05 "Lilita One","Arial Black",sans-serif;color:#8ee07a;font-variant-numeric:tabular-nums}#aaK .r em{font:400 26px/1 "Lilita One","Arial Black",sans-serif;font-style:normal;color:#241a12;background:#ff9a3d;border-radius:8px;padding:3px 8px;transform:rotate(-6deg);animation:aaPauk .45s ease-out .9s backwards}#aaK .pt{color:#ffe39a;font-size:16px}#aaK .j{color:#ffb877;font-size:13px}#aaK p.aa{display:grid;grid-template-columns:auto minmax(20px,1fr) auto;align-items:center;gap:6px;margin-top:5px;font-size:12px;white-space:nowrap}#aaK.lyke h3{font-size:19px;color:#ffd23f}#aaK.lyke .j{font-size:15px}
#aaU{position:fixed;inset:0;z-index:6;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;text-align:center;overflow:hidden;background:radial-gradient(circle,#4a2f10e0 0,#1a1008d8 55%,#1a100899 100%);font:700 17px/1.25 "PT Sans",Arial,sans-serif;color:#fff6df;text-shadow:0 2px 4px #000;animation:aaSisse .3s ease-out}#aaU::before{content:"";position:absolute;left:50%;top:50%;width:160vmax;height:160vmax;margin:-80vmax;background:repeating-conic-gradient(#ffd23f22 0 9deg,#0000 9deg 24deg);animation:aaKiir 14s linear infinite;z-index:-1}#aaU p{margin:0;max-width:none}#aaU .t{font:400 clamp(18px,3.4vw,30px)/1 "Lilita One","Arial Black",sans-serif;letter-spacing:3px;color:#fff6df}#aaU h2{margin:0;max-width:100%;font:400 clamp(38px,min(11vw,17vh),104px)/1.02 "Lilita One","Arial Black",sans-serif;color:#ffd23f;-webkit-text-stroke:2px #241a12;animation:aaPauk .55s ease-out}#aaU b{font:400 clamp(40px,min(10vw,14vh),76px)/1 "Lilita One","Arial Black",sans-serif;color:#8ee07a;font-variant-numeric:tabular-nums}#aaU .j{font-size:14px;color:#e9d9a4}
@keyframes aaSisse{from{opacity:0}}@keyframes aaPauk{from{opacity:0;scale:1.7}}@keyframes aaKiir{to{rotate:360deg}}body:not(.playing) :is(#aaK,#aaU),.kino :is(#aaK,#aaU),body.telefonis :is(#aaK,#aaU){visibility:hidden}
@media(max-width:700px) and (min-height:501px){#aaK{top:auto;bottom:calc(290px + var(--na,0px))}}
@media(max-height:500px){#aaK{top:128px;width:220px;padding:3px 10px 5px;line-height:1.15}#aaK .t{font-size:11px}#aaK h3{margin:0;font-size:16px}#aaK .r b{font-size:27px}#aaK .r em{font-size:19px;padding:1px 7px}#aaK .pt{font-size:14px}#aaK .j{font-size:12px}#aaK p.aa{margin-top:2px}#aaK.lyke{top:140px}#aaU{gap:3px}body:has(#moodikud>:not([hidden])) #elud>p.aa{display:none}}
@media(max-width:380px) and (orientation:portrait){#elud>p.aa{max-width:158px;font-size:11px}body.touch.driving:has(#aaR) #toasts{top:170px}}
@media(min-width:701px) and (min-height:501px){body:has(#aaR) #toasts{top:200px}}`;

  Osa(G => {
    const B = window.Tabel; if (!B) return { id: 'auaste' };
    const T = G.T, P = G.P, $ = i => document.getElementById(i), el = (t, cls, ...l) => { const e = document.createElement(t); if (cls) e.className = cls; e.append(...l); return e; };
    const riba = () => { const u = el('u'), v = el('var', '', u), n = el('strong'), s = el('span'), p = el('p', 'aa', n, v, s); return { p, pane(a, b, c) { if (n.textContent != a) n.textContent = a; u.style.width = Math.max(0, Math.min(1, b)) * 100 + '%'; if (s.textContent != c) s.textContent = c; } }; };
    const arv = k => String(k).replace('.', ','), raha = e => `${e % 1 ? e.toFixed(2).replace('.', ',') : e} €`, kell = t => { const s = Math.ceil(t); return `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
    const seest = n => n + (/[aeiouõäöü]$/i.test(n) ? 'st' : 'ist'); // Alx: Alxist, Torja: Torjast
    const astmel = n => { const r = B.auaste(n), [nimi, alt] = B.AUASTMED[r], j = B.AUASTMED[r + 1]; return { r, nimi, osa: j ? (n - alt) / (j[1] - alt) : 1, tekst: j ? `${n}/${j[1]}` : String(n) }; };
    document.head.append(el('style', '', CSS));
    const hudR = riba(), hudS = riba(); hudR.p.id = 'aaR'; hudS.p.id = 'aaS'; hudS.p.hidden = true;
    // the card in the middle: a mission done, or a word about the board
    const K = {}, kRiba = riba(), kaart = el('div', 'hud', K.t = el('p', 't'), K.n = el('h3'), K.r = el('div', 'r', K.raha = el('b'), K.k = el('em')), K.pt = el('p', 'pt'), K.j = el('p', 'j'), kRiba.p); kaart.id = 'aaK'; kaart.hidden = true;
    const U = {}, ekraan = el('div', '', el('p', 't', 'UUS AUASTE'), U.n = el('h2'), U.raha = el('b'), U.asi = el('p'), U.j = el('p', 'j')); ekraan.id = 'aaU'; ekraan.hidden = true;
    document.body.append(kaart, ekraan);

    const jrk = []; let nyyd = null, kT = 0, samm = 0, S0 = null, eur0 = 0, skoor0 = 0, tervita = 0, hudT = 0, auR = 0;
    const menuu = () => !!(G.varu.telefonLahti || G.varu.kaartLahti || !$('inv').hidden || !$('ootel').hidden); // the telephone, the map, a list, a loading screen: no time passes
    const peida = () => { nyyd = null; kaart.hidden = ekraan.hidden = true; };
    const algab = () => { S0 = G.S; jrk.length = 0; peida(); eur0 = G.S.eur; skoor0 = G.S.score; tervita = 7; if (B.kes) B.vaata(); /* the newest board, for the word about who is ahead */ };
    const arvesta = a => { a.e += Math.max(0, G.S.eur - eur0); a.p += Math.max(0, G.S.score - skoor0); eur0 = G.S.eur; skoor0 = G.S.score; };

    // a mission done now raised the count: a new rank, and whoever was just passed
    B.kuula((enne, n) => {
      const r = B.auaste(n);
      if (r > B.auaste(enne)) { const e = BOONUS[r], oli = G.S.eur; G.eur = oli + e; eur0 += G.S.eur - oli; /* not money the story paid */ jrk.push({ liik: 'auaste', r, e }); }
      const m = B.teised().filter(o => o.arv > 0 && o.arv >= enne && o.arv < n).map(o => o.nimi);
      if (m.length) jrk.push({ liik: 'lyke', a: `Möödusid ${m.map(seest).join(' ja ')}!`, b: G.pick(MOODA) });
    });

    function maks(u) {
      const a = G.S.auaste, tasu = u.tasu || 0; if (!a) return tasu;
      const oma = a.u === u.id; if (oma) arvesta(a);
      const n = a.t > 0 ? a.n + 1 : 1, k = KORDAJA[Math.min(n, KORDAJA.length) - 1], e = oma ? a.e : 0, p = oma ? a.p : 0, maha = Math.round((e + tasu) * k - e) /* what the story paid counts too, but is not paid twice */, lisa = Math.round(p * (k - 1));
      Object.assign(a, { n, t: AEG, u: null, e: 0, p: 0 }); if (lisa) G.add(lisa);
      jrk.unshift({ liik: 'ules', nimi: u.nimi, e: Math.round((e + maha) * 100) / 100, p: p + lisa, k, jargmine: KORDAJA[Math.min(n, KORDAJA.length - 1)] });
      return maha;
    }

    function alusta(q) {
      nyyd = q; kT = 0; samm = 0; if (q.liik == 'ules') { const a = astmel(B.arv()); kRiba.pane(a.nimi, a.osa, a.tekst); }
      if (q.liik == 'auaste') {
        const [nimi] = B.AUASTMED[q.r], j = B.AUASTMED[q.r + 1]; U.n.textContent = nimi.toUpperCase(); U.raha.textContent = '+0 €'; U.asi.textContent = ASI[q.r]; U.j.textContent = j ? `järgmine: ${j[0]}, ${j[1]} ülesannet` : 'kõrgemale enam ei saa. joo vett'; ekraan.hidden = false;
        G.fx('big'); G.fx('choir'); [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => G.hiljem(.12 * i, () => Sound.noot(n, .22))); if (!G.S.lugu && !P.sc && !P.lend && P.ground) G.cheer(P); /* it holds him for two seconds: not in the middle of anything */ const s = G.crew.filter(g => !g.own && g.m.g.visible && g.p.distanceTo(P.p) < 12); if (s.length) G.hiljem(.8, () => G.say(G.pick(s), G.pick(HOIGE), 2.6));
      } else {
        const ules = q.liik == 'ules'; kaart.classList.toggle('lyke', !ules); K.t.hidden = K.r.hidden = K.pt.hidden = kRiba.p.hidden = !ules;
        K.t.textContent = 'ÜLESANNE TEHTUD'; K.n.textContent = ules ? q.nimi : q.a; K.j.textContent = ules ? q.k < 3 ? `järgmine 8 minutiga: x${arv(q.jargmine)}` : 'täishoog, x3 kuni jõuad' : q.b;
        if (ules) { K.r.hidden = !q.e && q.k == 1; K.raha.hidden = !q.e; K.raha.textContent = '+0 €'; K.k.hidden = q.k == 1; K.k.textContent = `x${arv(q.k)}`; K.pt.hidden = !q.p; } else G.fx('big');
        kaart.style.animation = 'none'; void kaart.offsetWidth; kaart.style.animation = ''; kaart.hidden = false;
      }
    }
    function liiguta() { // the money and points count up
      if (nyyd.liik == 'lyke') return; const f = 1 - (1 - Math.min(1, kT / 1.3)) ** 3, e = nyyd.e % 1 ? Math.round(nyyd.e * f * 100) / 100 : Math.round(nyyd.e * f), tekst = `+${raha(e)}`;
      if (nyyd.liik == 'auaste') U.raha.textContent = tekst; else { K.raha.textContent = tekst; if (nyyd.p) K.pt.textContent = `+${Math.round(nyyd.p * f)} punkti`; }
      if (nyyd.e && kT < 1.3 && kT > samm * .12) Sound.noot(64 + 2 * samm++, .1); else if (nyyd.e && kT >= 1.3 && samm < 99) { samm = 99; G.fx('cash'); }
      if (nyyd.liik == 'auaste' && kT < 2.4 && kT > (nyyd.puhv || 0) * .5) { nyyd.puhv = (nyyd.puhv || 0) + 1; for (const c of [0xffd23f, 0xd6342c, 0x8ee07a]) G.puff(new T.Vector3(P.p.x, P.p.y + 2.3, P.p.z), 14, c, { sp: 2.6, up: 3, g: 5, s: .05, life: 1.5 }); }
    }

    // ---------- what the higher ranks wear
    let asjad = null;
    function tee() {
      const kuld = new T.MeshLambertMaterial({ color: 0xffc41f, emissive: 0x6e4a00 }), punane = new T.MeshLambertMaterial({ color: 0xc01620, emissive: 0x2a0004, side: T.DoubleSide }), V = (x, y, z) => new T.Vector3(x, y, z);
      const kett = new T.Group(), rada = [V(0, .67, -.15), V(.15, .66, -.05), V(.17, .61, .15), V(.1, .47, .25), V(0, .4, .265), V(-.1, .47, .25), V(-.17, .61, .15), V(-.15, .66, -.05)];
      G.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rada, true), 40, .02, 6, true), kuld, 0, 0, 0, kett); G.mesh(G.cyl(.065, .065, .028, 14).rotateX(Math.PI / 2), kuld, 0, .34, .275, kett);
      const viht = new T.Group(), v = Models.viht(); v.scale.setScalar(1.1); v.position.set(0, -.3, 0); viht.add(v); G.W.sulata(viht);
      // the cape: from the shoulders to the knees, wider at the bottom, a gold hem
      const riie = (a, b, m) => { const g = new T.PlaneGeometry(1, 1, 8, 8), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), t = a + (b - a) * (.5 - q.getY(i)); q.setXYZ(i, x * (.5 + .22 * t), -.95 * t, -.12 * t + x * x * .4 * (1 - .5 * t)); } g.computeVertexNormals(); return new T.Mesh(g, m); };
      const keep = new T.Group(); keep.add(riie(0, .93, punane), riie(.93, 1, kuld)); G.mesh(new T.BoxGeometry(.42, .045, .05), kuld, 0, 0, .02, keep);
      const kroon = new T.Group(); G.mesh(new T.CylinderGeometry(.135, .125, .065, 14, 1, true), new T.MeshLambertMaterial({ color: 0xffc41f, emissive: 0x6e4a00, side: T.DoubleSide }), 0, 0, 0, kroon); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = Math.sin(a) * .13, z = Math.cos(a) * .13; G.mesh(new T.ConeGeometry(.032, .09, 6), kuld, x, .075, z, kroon); G.mesh(G.sph(.018, 6, 5), G.mat(0xd6342c, { emissive: 0x600000 }), x, .125, z, kroon); }
      return [[3, 'torso', kett], [4, 'torso', viht], [5, 'torso', keep], [6, 'head', kroon]];
    }
    function selga(dt, t) {
      if (auR < 3 && !asjad) return; asjad ||= tee(); const m = G.ALL[G.who].m, suur = G.who == 'habe', autos = P.car && !P.sc;
      for (const [alates, kus, o] of asjad) { if (auR < alates) o.removeFromParent(); else if (o.parent !== m[kus]) m[kus].add(o); }
      const [kett, viht, keep, kroon] = asjad.map(q => q[2]), taga = suur ? -.3 : -.255;
      kett.scale.set(suur ? 1.18 : 1, 1, suur ? 1.16 : 1); keep.position.set(0, .63, taga); keep.scale.x = suur ? 1.3 : 1; viht.position.set(.02, .24, taga - (auR >= 5 ? .09 : .02)); viht.rotation.set(0, 0, .65);
      viht.visible = keep.visible = !autos; const v = Math.min(.55, Math.hypot(P.v.x, P.v.z) * .08 + (P.ground || P.sc ? 0 : .35)); keep.rotation.x += (v + (v > .1 ? Math.sin(t * 9) * .04 : 0) - keep.rotation.x) * Math.min(1, dt * 6);
      kroon.position.set(0, .71 + Math.sin(t * 2) * .02, 0); kroon.rotation.y = t * .9;
    }

    G.varu.auaste = { maks };
    return {
      id: 'auaste', seesKa: 1, ilmaKa: 1, fresh: () => ({ n: 0, t: 0, u: null, e: 0, p: 0 }), start: algab, cont: algab,
      tick(dt, t) {
        dt = Math.min(dt, .1); const S = G.S, a = S.auaste; if (S !== S0) algab(); const vaba = S.mode == 'play' && !menuu();
        const id = S.lugu ? S.lugu.ules || (G.W.ules[S.lugu.id] ? S.lugu.id : null) : null; if (a.u !== id) { a.u = id; a.e = a.p = 0; } else if (id) arvesta(a); eur0 = S.eur; skoor0 = S.score;
        if (a.t > 0 && vaba && (a.t -= dt) <= 0) { if (a.n > 1) G.toast('hoog sai otsa, jälle x1', 'bad'); a.t = a.n = 0; }
        if (tervita > 0 && vaba && (tervita -= dt) <= 0) { const minu = B.arv(), o = B.teised().filter(o => o.arv > minu).sort((a, b) => a.arv - b.arv || a.nimi.localeCompare(b.nimi, 'et'))[0]; if (o) jrk.push({ liik: 'lyke', a: `${o.nimi} on sinust ${o.arv - minu} ${o.arv - minu == 1 ? 'ülesanne' : 'ülesannet'} ees`, b: 'tee midagi' }); }
        if (nyyd) { if (vaba) { kT += dt; liiguta(); if (kT > (nyyd.liik == 'auaste' ? 5 : 4)) peida(); } } else if (jrk.length && vaba && !G.cine && !G.siire) alusta(jrk.shift());
        if ((hudT -= dt) <= 0) {
          hudT = .25; const n = B.arv(), q = astmel(n), e = $('elud'); auR = q.r; if (e && hudR.p.parentNode !== e) e.append(hudR.p, hudS.p); hudR.pane(q.nimi, q.osa, q.tekst);
          hudS.p.hidden = !(a.t > 0); if (a.t > 0) hudS.pane(`järgmine x${arv(KORDAJA[Math.min(a.n, KORDAJA.length - 1)])}`, a.t / AEG, kell(a.t));
        }
        selga(dt, t);
      }
    };
  });
}
