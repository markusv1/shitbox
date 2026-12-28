// "Kaja maks": a bill that comes now and then and is bigger every time, because taxes were raised again. Paid from the phone, or by itself when its time is up.
// Who can not pay owes: what he earns next goes to the debt first, shops and the taxi are dearer and now and then a debt collector walks up. It never blocks a mission, takes no car and traps nobody.
// S.maks = { n: bills so far, t: seconds of play till the next one, arve: the open bill or 0, aeg: seconds left to pay it, volg: the debt, viim: the money last seen, ink: seconds till the collector }
// G.varu.maks = { taksohind(price), rida() its line on the screen }. G.varu.kellad: kaib() time of play runs, vaba() nothing else is going on (l4/osad/paevaotsad.js too).
{
  Osa(G => {
    const { T, P, W, rnd, pick } = G, H = Math.hypot, $ = i => document.getElementById(i), S = () => G.S.maks, r2 = v => Math.round(v * 100) / 100, ID = 'maks';
    const eurot = n => `${n % 1 ? n.toFixed(2).replace('.', ',') : n}\u00a0€`, kell = s => { const n = Math.max(0, Math.ceil(s)); return `${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; };
    const SUMMAD = [20, 30, 42, 56, 72, 90], summa = n => SUMMAD[n] ?? Math.min(250, 90 + (n - 5) * 20), TAHT = 180 /* seconds to pay */, TASKU = 10 /* never taken from a short purse */;
    const MIKS = ['maksud tõsteti. ajutiselt, igavesti', 'jälle tõsteti. seekord õhumaks', 'käibemaks tõusis. sina ei tõuse', 'maksuküür löödi sirgeks, sinu selga', 'nüüd maksustatakse ka keti', 'automaks ka jalakäijale', 'uus maks: maksmise maks', 'Kaja ütles et enam ei tõsta. naeris ise ka'];
    const PAH = ['FAKK, ma just teenisin', 'tra, jälle tõstsid', 'mul pole tööd ka, mis maks', 'kes selle jälle tõstis. ah jaa', 'riik jõi mu õlle ära', 'ma maksan sulle ketiga'], VOLGU = ['tra, olen nüüd riigile võlgu', 'taskus on tuul ja võlg', 'ema, saada raha', 'see on nüüd tuleviku mina mure'];
    const TERE = ['tere. mina olen Kaja inkassost', 'Kaja saadab tervisi ja arve', 'ilus Opel sul. veel', 'ma leidsin su lõhna järgi'], MOLA = ['mul on aega terve elu, sul on võlga', 'ma ei löö, ma kirjutan', 'kas sul sente on, ma võtan ka sente', 'maksud on armastus mida sa ei tellinud', 'ma võin su särgi ka arvele panna', 'mu ema on ka mulle võlgu. käin tema juures teisipäeviti'];
    const AITAH = ['aitäh, riik naeratab', 'üks kivi vähem Kaja südamelt', 'kviitungit ei ole, usu mind'], EIKODU = ['sa seisad mu ees, loll', 'okei. tulen homme. homme on täna', 'panen kirja: pole kodus, haiseb ikka'];

    const kaib = () => G.S.mode == 'play' && !G.varu.kaart?.lahti && !G.varu.telefonLahti && $('inv').hidden, vaba = () => kaib() && !G.S.lugu && !G.lugu1 && !W.ilm && !G.cine && !G.siire && !G.jatkub;
    G.varu.kellad = { kaib, vaba };

    // ---------- dearer while in debt: every price paid through G.maksa (fines and bets pass otse) and the taxi. In a story nothing changes
    const volglane = () => S()?.volg > 0 && !G.S.lugu && !G.lugu1, maksa0 = G.maksa;
    G.maksa = (n, otse) => { const l = !otse && n > 0 && volglane() ? Math.ceil(n * .6) / 2 : 0; if (l && G.S.eur >= r2(n + l) && maksa0(r2(n + l))) { G.toast(`+${eurot(l)} võlglase hind`, 'bad'); return true; } return maksa0(n); };
    const taksohind = n => volglane() ? n + Math.ceil(n * .3) : n;

    // ---------- paying. viim goes down with what is paid here, so it is not mistaken for spending of earnings
    const vahem = v => { G.eur = G.S.eur - v; S().viim = r2(S().viim - v); };
    function arve() {
      const s = S(), a = s.arve; if (!a) return; s.arve = s.aeg = 0; s.t = rnd(900, 1200);
      if (G.S.eur >= a) { vahem(a); G.fx('cash'); G.toast(`-${eurot(a)}  Kaja maks makstud`); }
      else { const v = Math.max(0, Math.floor(G.S.eur - TASKU)); vahem(v); s.volg = r2(s.volg + a - v); s.ink = 40; G.fx('bad'); G.toast(`raha ei jätkunud. võlg ${eurot(s.volg)}`, 'bad'); G.say(P, pick(VOLGU), 3); }
      G.save();
    }
    function tasu() { const s = S(), v = r2(Math.min(s.volg, G.S.eur)); if (!(v > 0)) return 0; vahem(v); s.volg = r2(s.volg - v); G.fx('cash'); G.toast(s.volg ? `-${eurot(v)}, võlga veel ${eurot(s.volg)}` : `-${eurot(v)}  võlg makstud`); G.save(); return v; }
    // what came in since last time goes to the debt first; a story may count on its money, so there it is looked at only after
    function teenis() {
      const s = S(); if (G.S.lugu || G.lugu1) return; const e = G.S.eur;
      if (s.volg > 0 && e > s.viim + .001) { const v = r2(Math.min(s.volg, e - s.viim)); G.eur = e - v; s.volg = r2(s.volg - v); G.toast(s.volg ? `Kaja võttis ${eurot(v)}, võlga veel ${eurot(s.volg)}` : `Kaja võttis ${eurot(v)}. võlg makstud`, s.volg ? 'bad' : 'huge'); }
      s.viim = G.S.eur;
    }

    // ---------- the collector: comes walking, talks, takes what is given and goes. He holds nobody
    let q = null, st = '', aeg = 0, lause = 0, siht = null;
    const LOOK = { kere: .7, top: 0x2b2b33, pyksid: 0x17181c, vurr: 1, lisa: m => G.mesh(new T.BoxGeometry(.3, .22, .09), G.mat(0x5a3418), 0, -.13, .02, m.hand) };
    const ara = () => { q?.ara(); q = null; st = ''; };
    // where he can come from when there is no free way around the player: the kerb of a street nearby
    function tee() { const a = rnd(0, 6.283), t = G.teeAar(P.p.x + Math.sin(a) * 14, P.p.z + Math.cos(a) * 14, 1); return t && H(t.x - P.p.x, t.z - P.p.z) < 30 ? { x: t.x, z: t.z } : null; }
    // where he stops: beside and before the player, so he is not between him and the camera
    function ette() { for (const k of [.75, -.75]) { const a = G.cv.yaw + k, x = P.p.x + Math.sin(a) * 2.1, z = P.p.z + Math.cos(a) * 2.1; if (!W.hits(x, P.p.y + .1, z, .3, 1.5) && !G.autod.some(c => c.g.visible && H(c.p.x - x, c.p.z - z) < c.l + .3)) return [x, z, .5]; } return [P.p.x, P.p.z, 1.9]; }
    function lahku() { const a = Math.atan2(q.p.x - P.p.x, q.p.z - P.p.z); siht = [q.p.x + Math.sin(a) * 14, q.p.z + Math.cos(a) * 14]; st = 'lahkub'; aeg = 0; S().ink = rnd(130, 240); }
    function koguja(dt) {
      const s = S();
      if (!q) {
        if (!(s.volg > 0) || !vaba() || P.car || P.f || P.sc || G.varu.rahu || G.varu.vaikus || G.varu.politsei?.taga || G.varu.seltskond?.vaikne || (s.ink -= dt) > 0) return;
        const O = G.varu.otsad, b = O && (O.leia(null, 16, 34) || O.leia(null, 6, 40) || tee()); if (!b) { s.ink = 6; return; }
        q = O.inimene({ id: 'inkasso', nimi: 'Ants', x: b.x, z: b.z, y: b.y, look: LOOK }); st = 'tuleb'; aeg = 0; lause = 0; return;
      }
      const d = H(q.p.x - P.p.x, q.p.z - P.p.z); aeg += dt;
      if (P.f || G.S.lugu || G.lugu1 || d > 45) { ara(); s.ink = 60; return; }
      if (st != 'lahkub' && (P.car || !(s.volg > 0))) { G.say(q, P.car ? 'SEISA, mul on paberid' : 'ah makstud v. kahju', 2.4); lahku(); }
      if (st == 'tuleb') { const [x, z, stop] = ette(); if (q.mine(x, z, 2.6, dt, G.t, stop) || d < 3 && aeg > 5 || d < 7 && aeg > 14) { /* a fence or a car may be in the way: from where he got to */ st = 'seisab'; aeg = 0; G.say(q, pick(TERE), 3); } else if (aeg > 30) lahku(); }
      else if (st == 'seisab') { if (d > 3.4) { const [x, z, stop] = ette(); q.mine(x, z, 2.2, dt, G.t, stop); } else { q.sp = 0; q.vaata(dt); } if ((lause += dt) > 6) { lause = 0; G.say(q, pick(MOLA), 3.2); } if (aeg > 22) { G.say(q, 'tulen jälle. alati tulen jälle', 3); lahku(); } }
      else if (q.mine(siht[0], siht[1], 1.9, dt, G.t, .8) || aeg > 7) return ara();
      q.pilt(G.t, st == 'seisab' ? m => { m.armL.rotation.x = -.9; m.armL.userData.k.rotation.x = -.9; } : null);
    }
    $('quit').addEventListener('click', ara);

    // ---------- the screen: the debt in red beside the money, the open bill on the line of paevaotsad.js
    const stiil = document.createElement('style'); stiil.textContent = '#clock[data-volg]:not([data-volg=""])::after{content:" " attr(data-volg);color:#ff9a86}'; document.head.append(stiil);
    let naidatud = null; const volgKirja = () => { const v = S().volg > 0 ? `−${Math.ceil(S().volg)}` : ''; if (v !== naidatud) $('clock').dataset.volg = naidatud = v; };

    // ---------- the phone
    function leht(U) {
      const s = S(), l = [U.el('h3', '', 'Kaja maks')];
      if (s.arve) l.push(U.el('p', '', `arve nr ${s.n}: ${eurot(s.arve)}, aega ${kell(s.aeg)}. ${MIKS[(s.n - 1) % MIKS.length]}`), U.nupp(G.S.eur >= s.arve ? `Maksa ära, ${eurot(s.arve)}` : 'Raha ei jätku', () => { arve(); leht(U); }, { c: 'tahtis', kinni: G.S.eur < s.arve, s: G.S.eur < s.arve ? 'tähtajal läheb võlga, taskuraha jääb' : 'muidu võetakse ise, kui aeg saab otsa' }));
      if (s.volg > 0) l.push(U.el('p', '', `võlga ${eurot(s.volg)}. poed ja takso on kallimad, teenitud raha läheb enne võlga`), U.nupp(`Maksa võlga ${eurot(r2(Math.min(s.volg, G.S.eur)))}`, () => { tasu(); leht(U); }, { kinni: !(G.S.eur > 0) }));
      if (!s.arve) l.push(U.el('p', '', `järgmine arve umbes ${Math.max(1, Math.round(s.t / 60))} minuti pärast. maksud ainult tõusevad`));
      U.leht(0, ...l); U.alla(U.tagasi(), U.sulge());
    }
    (G.varu.telefonNupud ||= []).push(U => { if (G.varu.ala) return null; /* a trial of one place has neither */ const s = S(); return U.nupp('Kaja maks', () => leht(U), { s: s.arve ? `arve ${eurot(s.arve)}, aega ${kell(s.aeg)}` : s.volg > 0 ? `võlga ${eurot(s.volg)}` : 'järgmine arve ootab nurga taga', c: s.arve ? 'tahtis' : '' }); });
    (G.varu.telefonLehed ||= {}).maks = leht;
    G.varu.maks = { taksohind, rida: () => { const s = S(); return s.arve ? { b: `Kaja maks ${eurot(s.arve)}`, s: kell(s.aeg), kiire: s.aeg < 40 } : null; } };

    return {
      id: ID, seesKa: 1, fresh: () => ({ n: 0, t: 900, arve: 0, aeg: 0, volg: 0, viim: 69, ink: 40 }),
      start() { ara(); naidatud = null; S().viim = G.S.eur; volgKirja(); }, cont() { ara(); naidatud = null; if (!G.S.lugu) S().viim = G.S.eur; volgKirja(); },
      tick(dt) {
        if (G.varu.ala) return; const s = S(); teenis();
        if (kaib() && !s.arve) s.t -= dt; /* missions count as play too, the bill waits till they are over */
        if (vaba()) { if (!s.arve && s.t <= 0) { s.arve = summa(s.n++); s.aeg = TAHT; G.fx('ring'); G.toast(`KAJA MAKS ${eurot(s.arve)}`, 'huge'); G.toast(MIKS[(s.n - 1) % MIKS.length]); G.hiljem(1.5, () => G.say(P, pick(PAH), 2.8)); G.save(); } else if (s.arve && (s.aeg -= dt) <= 0) arve(); }
        koguja(dt); volgKirja();
      },
      opts(o) {
        if (!q || st == 'lahkub' || P.car || P.sc || !(S().volg > 0) || H(q.p.x - P.p.x, q.p.z - P.p.z) > 3.6) return; const v = r2(Math.min(S().volg, G.S.eur));
        if (v > 0) o.push({ ...G.op('maks_anna', `Anna Antsule ${eurot(v)}`, () => { tasu(); G.say(q, pick(AITAH), 3); lahku(); }), jrk: -.6 });
        o.push({ ...G.op('maks_eikodu', 'Ütle et pole kodus', () => { G.say(P, 'mind pole kodus', 2); const k = q; G.hiljem(1.5, () => { if (q === k) G.say(k, pick(EIKODU), 3); }); lahku(); }), jrk: -.6 });
      }
    };
  });
}
