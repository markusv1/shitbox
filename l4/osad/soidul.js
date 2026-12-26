// "Löö" on the way: at the wheel the one beside him or the dashboard gets it, on a scooter whoever he passes, in a bus or tram a passenger or the seat (the third time he is put out), in the taxi and the train of the
// ride cards and on the blindfold way there is a line. A press while he drinks or a card or the phone is open is done right after. G.varu.soidul = { votab(), lyyk(), reisil(), kusi(), meeles(mis, fn) }
{
  const juh = Math.random, pick = l => l[juh() * l.length | 0];
  const KAASA = [['AI MU KÕRV', 'mine nahhui, ma magasin'], ['MIKS MINA', 'sa sõida, ära vehi'], ['AUU, lollakas', 'ma ei teinud midagi'], ['mu nina, kurat', 'järgmine kord istud pagasis'], ['AI', 'vaata teed, mitte mind']];
  const PARAST = ['see oli armastusest', 'käsi läks ise', 'sul oli sääsk', 'vaikus autos', 'ma kontrollisin, kas sa elad', 'rool hakkas igavaks'];
  const ARMATUUR = ['armatuur sai, mis armatuur tahtis', 'rool ei löönud vastu, seekord', 'võtsin kojamehe käest aru', 'auto ei süüdistanud kedagi'];
  const REISIJA = ['AI, ma olen siin ainult peatuseni', 'mida vittu, mees', 'mul on kott täis mune', 'ma karjun kohe', 'vanasti löödi ainult nädalavahetusel', 'ma maksin pileti, mitte selle eest'];
  const ISTE = ['iste sai peksa', 'seljatugi andis alla', 'iste ei kaeba', 'tabasid posti. post ei liikunud'];
  const JUHT = [['EI MINGIT PEKSMIST', 'kuule, seal taga'], ['viimane hoiatus, poiss', 'ma näen sind peeglist'], ['AITAB. järgmises peatuses välja', 'välja. järgmises. ise v saapaga']];
  const KUSI = ['KES SEAL KUSEB', 'põrand oli just pestud', 'see voolab juhi poole', 'mul on uued kingad, mees', 'vaadake, tal on püksid lahti', 'ma istun nüüd mujale'];
  const KAART = ['taksojuht: käed rahule, iste on liisingus', 'taksojuht: veel üks ja sõidad jala'], RONG = ['saatja: pingid on riigi omad', 'saatja: veel üks ja ma kutsun mendid'], PIME = ['lõid pimedust. pimedus ei pannud tähele', 'kuskil ütles keegi ai'], JUTT = ['praegu ei ulatu', 'pärast. ma panin kirja', 'käed on hõivatud'];
  Osa(G => {
    const { P, W } = G, varu = G.varu, $ = i => document.getElementById(i);
    const nupp = document.createElement('button'), rida = document.createElement('p'), st = document.createElement('style'); nupp.id = 'bRool'; nupp.textContent = 'Löö'; rida.id = 'roolRida';
    st.textContent = '#bRool{display:none;position:fixed;right:40px;bottom:162px;width:92px;height:38px;border-radius:20px;border:2px solid #fff6df88;background:#2b2018d8;color:#fff6df;font-weight:700;font-size:15px;padding:0;z-index:4;touch-action:none;translate:calc(-1*var(--np)) calc(-1*var(--na))}@media(orientation:portrait){#bRool{right:84px;width:80px}}.touch.playing:is(.driving,.ylesoit) #bRool{display:block}@media(orientation:landscape) and (max-height:500px){#bRool{bottom:168px;height:46px}}.telefonis #bRool{display:none!important}.ylesoit #bRool{right:12px;top:12px;bottom:auto;width:64px;height:64px;border-radius:50%;z-index:9;translate:none}#roolRida{display:none;position:fixed;left:16px;right:16px;top:84px;margin:0;text-align:center;color:#ffe39a;font-weight:700;text-shadow:0 1px 4px #000;z-index:9;pointer-events:none}.ylesoit #roolRida{display:block}';
    document.head.append(st); document.body.append(nupp, rida); nupp.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); varu.kaklus?.lyyk(); });
    const kaart = () => !!document.querySelector('#kaart.soit:not([hidden])'), rong = () => !!document.querySelector('#rong:not([hidden])'), pime = () => !!varu.teleport?.kaib;
    const tramm = () => { const s = varu.trammid?.soit; return s && P.sc === s.sc ? s : null; }, buss = () => { const r = varu.yhistu?.ride; return r && P.sc === r.sc ? r : null; }, soit = () => tramm() || buss();
    const kinni = () => !!(P.drink || varu.telefon?.lahti || !$('inv').hidden), siin = (x = 0, z = 0, y = 1) => ({ p: new THREE.Vector3(P.p.x + Math.sin(P.face) * z + Math.cos(P.face) * x, P.p.y + y, P.p.z + Math.cos(P.face) * z - Math.sin(P.face) * x) });
    let ootel = null, aeg = 0, viimK = 0, politsei = 0, kaarte = 0, S0 = null, lajad = 0, lajaT = -1e9;
    const meeles = (mis, fn) => { ootel ||= {}; ootel[mis] = { fn, t: aeg }; };
    const utle = t => { rida.textContent = t; rida.t = aeg + 3; }, puhas = () => { ootel = null; politsei = 0; kaarte = 0; lajad = 0; utle(''); };
    function punktid(t) { if (aeg - lajaT > 180) lajad = 0; if (lajad++ < 3) { G.add(10, t); lajaT = aeg; } else if (lajad == 4) G.toast('see nali on tehtud, punkte enam ei saa'); } // a slap scores three times, then not for some minutes
    function peks(s) { // a ride: somebody answers, the driver shouts, the third time he is put out at the next stop
      const n = s.lyoke = (s.lyoke || 0) + 1; G.hiljem(.9, () => soit() === s && G.say(siin(0, 3.5, 1.4), pick(JUHT[Math.min(n, 3) - 1]), 2.6));
      if (n >= 3 && !s.visatakse) { s.visatakse = 1; G.toast('järgmises peatuses visatakse välja', 'bad'); }
    }
    function sobrale(c) { // in his own car
      const l = G.crew.filter(g => !g.peidus && g.m && (g.st == 'sees' || g.m.g.visible && g.p.distanceTo(c.p) < 2.5));
      if (l.length) { const g = pick(l), q = pick(KAASA); G.fx('slap'); G.hiljem(.12, () => G.fx('ow')); G.say(g, q[juh() * q.length | 0], 2.4); G.hiljem(1.3, () => G.say(P, pick(PARAST), 2)); punktid('lajatasid sõbrale'); }
      else { G.fx('hit'); G.fx('horn'); G.say(P, pick(ARMATUUR), 2.2); $('raadio').click(); }
      const k = (juh() < .5 ? -1 : 1) * .07; G.cv.yaw += k; if (Math.abs(c.s) > 1 && !c.oma) c.face += k * .5; G.hiljem(.18, () => { G.cv.yaw -= k; if (G.car === c && P.car && !c.oma && Math.abs(c.s) > 1) c.face -= k * .4; });
    }
    function toukelt(c) {
      let b = null, bd = 2.6; for (const q of [...varu.rahvas?.inimesed || [], ...varu.politsei?.mehed || []]) { const d = Math.hypot(q.p.x - c.p.x, q.p.z - c.p.z); if (d < bd && q.st != 'maas' && q.st != 'lend' && Math.abs(q.p.y - c.p.y) < 1.5 && varu.kaklus.saab(q)) { bd = d; b = q; } }
      G.fx('swing'); if (b) varu.kaklus.loo(b, { soidul: 1 }); else if (juh() < .5) G.say(P, pick(['vehkisin tuult', 'käsi ei ulatu', 'kes lähemale tuleb, saab']), 1.6);
    }
    function lyyk() {
      if (G.S.mode != 'play') return false; if (kinni()) { meeles('loo', () => varu.kaklus.lyyk()); return true; } if (G.siire || aeg < viimK) return false; viimK = aeg + .7; varu.tegi = G.t;
      if (kaart() || rong()) { const r = rong(), l = r ? RONG : KAART; G.fx('slap'); if (!r && kaarte == 2 && varu.kaart?.viska?.()) { kaarte = 0; utle('taksojuht: VÄLJA. kõik. siia'); return true; } utle(l[Math.min(kaarte++, l.length - 1)]); if (kaarte == 3) politsei = 1; return true; }
      if (pime()) { utle(pick(PIME)); G.fx('swing'); return true; }
      const s = soit(); if (s) { G.fx('slap'); if (juh() < .7) { G.fx('ow'); G.say(siin(juh() < .5 ? -.9 : .9, .6), pick(REISIJA), 2.4); punktid('lajatasid reisijale'); } else G.say(P, pick(ISTE), 2.2); peks(s); return true; }
      if (P.car) { const c = G.car; if (G.cine || c.oma || c.lend) { G.say(P, pick(JUTT), 1.8); return true; } if (varu.puha?.()) { varu.puhaRida('siin ei lööda'); return false; } if (c.touks) toukelt(c); else sobrale(c); return true; }
      G.say(P, pick(JUTT), 1.8); return true;
    }
    function kusi() { const s = soit(); if (!s) return; G.add(40, 'kusid ühistranspordis'); G.say(siin(juh() < .5 ? -.9 : .9, .8), pick(KUSI), 2.6); peks(s); }
    varu.soidul = { votab: () => !!(kinni() || P.car || G.cine || kaart() || rong() || pime() || P.sc && !P.sc.iste && !P.sc.kk), lyyk, reisil: () => !!soit(), kusi, meeles };
    return {
      id: 'soidul', seesKa: 1, ilmaKa: 1, start: puhas, cont: puhas,
      tick(dt) {
        aeg += dt; if (S0 !== G.S) { S0 = G.S; puhas(); }
        const y = kaart() || rong() || pime(); document.body.classList.toggle('ylesoit', y); document.body.classList.toggle('reisil', !!soit()); if (rida.t < aeg) { rida.textContent = ''; rida.t = 1e9; }
        if (ootel && !kinni() && G.S.mode == 'play') { const l = Object.values(ootel); ootel = null; viimK = 0; for (const q of l) if (aeg - q.t < 30) q.fn(); }
        if (politsei && !y && G.S.mode == 'play') { politsei = 0; kaarte = 0; varu.politsei?.alga(null, 'kaklus'); }
        if (!y) kaarte = 0;
      }
    };
  });
}
