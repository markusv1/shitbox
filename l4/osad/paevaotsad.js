// "Päeva otsad": three small jobs at a time, each with money and a clock, a bonus for all three in time, new ones a few minutes later. Each is checked by the game itself and begins within reach.
// The clocks run only while he is free to do them (not in a mission, the map or the phone). One line on the screen shows the most pressing one, or the open bill of maks.js, with its own small arrow; a tap puts the big arrow on it.
// S.paevaotsad = { t: seconds till the next three, l: [job], v: the one picked or -1 }
// job: { k: kind, s: 0 on | 1 done | 2 too late, t: seconds left, T: what it takes, r: pay, x, z: where to, n: name, ... }
// G.varu.paevaotsad = { uued() the next three at once, tehtud(i), lehel() the line's text or null }
{
  Osa(G => {
    const { T, P, W, rnd, pick, clamp, wrap } = G, H = Math.hypot, $ = i => document.getElementById(i), S = () => G.S.paevaotsad, ID = 'paevaotsad', BOONUS = 12;
    const kell = s => { const n = Math.max(0, Math.ceil(s)); return `${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; }, sega = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
    const maa = (x, z) => G.varu.juht?.maa?.({ x, z }) ?? H(x - P.p.x, z - P.p.z), asum = (x, z) => G.varu.kaart?.asum?.(x, z) || '';

    // ---------- where. In Tallinn only places everybody knows, in the other towns every handmade one that is no church, grave or memorial
    const TUNTUD = new Set('teletorn laululava kadriorg president toompea superministeerium viru kaubamaja stockmann linnahall lennusadam kumu noblessner baltijaam estonia kolmlovi sikupilli ylemiste kristiine rocca maiasmokk hotellviru loomaaed kalevipoeg glehniloss kiek linnamyyr margareeta katariina raekoja telliskivi stroomi pirita_rand hcgym t1 solaris depoo jaamaturg tornimae rotermann arsenal mustamaekeskus magistral'.split(' '));
    const VAIKNE = /kirik|kalmist|mälest|memor|kabel|sammas|haud|surnu|KGB|kong|laagr/i, tuntud = k => k.nimi && (TUNTUD.has(k.id) || window.TASE && !window.TASE.tallinnas(k.x, k.z) && !VAIKNE.test(k.nimi));
    // no car gets to these
    const JALGSI = new Set(['narva_linnus', 'narva_pohjaou', 'mannikjarve_raba', 'mohni_tuletorn', 'tolkuse_raba', 'viru_raba_torn']);
    // a known place min to max metres from (x, z); its spot is on the road when it has one
    function koht(min, max, x0 = P.p.x, z0 = P.p.z) {
      const l = W.meta.kohad.filter(k => tuntud(k) && !JALGSI.has(k.id) && !W.puudub(k.x, k.z)).map(k => { const [x, z] = k.takso || [k.x, k.z]; return { k, x, z, d: H(x - x0, z - z0) }; }).filter(q => q.d >= min && q.d <= max);
      return l.length ? pick(l) : null;
    }
    const nimi = k => k.nimi.split(',')[0];
    // a door of an ordinary house with an address, by a street, so that one gets there
    function uks(min, max) {
      const l = W.uksiLigi(P.p.x, P.p.z, max).filter(([u]) => u.b && !u.b.koht && u.b.street && u.b.nr).map(([u, t]) => ({ u, x: t.x + u.x + Math.sin(u.a) * .9, z: t.z + u.z + Math.cos(u.a) * .9, y: u.b.y + u.y })).filter(q => { const d = H(q.x - P.p.x, q.z - P.p.z); return d > min && d < max; });
      for (const q of sega(l).slice(0, 25)) { const t = G.teeAar(q.x, q.z); if (t && t.d < 14) return q; } return null;
    }
    const lahtised = () => G.ules.koik().filter(u => u.saab && !u.tehtud), asumiUlesanne = (j, l = lahtised()) => l.filter(u => !j.a || asum(u.x, u.z) == j.a).sort((a, b) => H(a.x - P.p.x, a.z - P.p.z) - H(b.x - P.p.x, b.z - P.p.z))[0];

    // ---------- the kinds. teeb(): a job or null, T its seconds; kas(j): done, asked while he is free; nimi, seletus for the phone; luhi for the line; siht(j): [x, z] to walk or drive to; jutt: said when done
    const SIHT = j => [j.x, j.z], VEDU = [['pitsa', 'Pitsa'], ['kebab', 'Kebab'], ['kahtlane pakk', 'Pakk'], ['kolm õlut', 'Õlled'], ['vana padi', 'Padi'], ['ema võileivad', 'Võikud']] /* what, and its word on the line */, KES = ['Vello', 'Maie', 'Endel', 'Riina', 'Ülo', 'Aita'];
    const LIIK = {
      kihuta: {
        teeb() { const q = koht(350, 1500); return q && { x: q.x, z: q.z, n: nimi(q.k), T: 100 + maa(q.x, q.z) / 7, r: clamp(Math.round(3 + q.d / 200), 4, 10) }; },
        kas: j => P.car && !G.car.lend /* flying over it does not count */ && H(P.p.x - j.x, P.p.z - j.z) < 25, nimi: j => `Kihuta: ${j.n}`, seletus: () => 'autoga või tõuksiga mööda maad kohale', luhi: j => `Kihuta: ${j.n}`, siht: SIHT,
        jutt: ['kohal. kummid suitsevad', 'Opel suudab veel', 'õigel ajal, esimest korda elus']
      },
      pitsa: {
        teeb() {
          const q = uks(120, 450); if (!q) return null; const [a, l] = pick(VEDU); return { x: q.x, z: q.z, y: q.y, a, l, n: `${q.u.b.street} ${q.u.b.nr}`, T: 100 + maa(q.x, q.z) / 3, r: clamp(Math.round(3 + H(q.x - P.p.x, q.z - P.p.z) / 80), 5, 10) };
        },
        kas: () => false, nimi: j => `Vii ${j.a}: ${j.n}`, seletus: () => 'jala ukse ette ja anna üle', luhi: j => `${j.l}: ${j.n}`, siht: SIHT,
        jutt: ['uksest tuli ainult käsi, rahaga', 'tellija ütles et külm. maksis ikka', 'tellija ei mäletanud et tellis']
      },
      klient: {
        teeb() {
          for (let i = 0; i < 12; i++) {
            const a = rnd(0, 6.283), r = rnd(80, 280), t = G.teeAar(P.p.x + Math.sin(a) * r, P.p.z + Math.cos(a) * r, 1); if (!t || t.d > 60 || W.puudub(t.x, t.z)) continue; const d1 = H(t.x - P.p.x, t.z - P.p.z); if (d1 < 60 || d1 > 350) continue;
            const q = koht(400, 1500, t.x, t.z); if (!q) return null; const d2 = H(q.x - t.x, q.z - t.z); return { f: 0, x: t.x, z: t.z, X: q.x, Z: q.z, n: nimi(q.k), kes: pick(KES), T: 150 + (d1 + d2) / 6, r: clamp(Math.round(5 + d2 / 150), 7, 15) };
          } return null;
        },
        kas(j) {
          if (!P.car || G.car.lend) return false; if (j.f) return H(P.p.x - j.x, P.p.z - j.z) < 25;
          if (H(P.p.x - j.x, P.p.z - j.z) < 9 && Math.abs(G.car.s) < 3) { j.f = 1; j.x = j.X; j.z = j.Z; G.fx('hit'); G.toast(`${j.kes} ronis pagasnikusse`, 'huge'); G.toast(`vii: ${j.n}`); klient = klient?.ara() || null; uusSiht(j); } return false;
        },
        nimi: j => `Takso: ${j.kes}, ${j.n}`, seletus: j => j.f ? `vii ${j.kes} kohale` : `${j.kes} seisab tee ääres, võta autoga peale`, luhi: j => j.f ? `Vii ${j.kes}: ${j.n}` : `Korja ${j.kes} peale`, siht: SIHT,
        jutt: ['maksis müntides ja nuttis', 'klient ronis pagasnikust ja naeratas', 'klient andis viis tärni ja ühe kurgi']
      },
      joo: {
        teeb: () => ({ b: G.S.joodud || 0, T: 420, r: 6 }), kas: j => (G.S.joodud || 0) - j.b >= 2, nimi: () => 'Joo 2 jooki', seletus: j => `ükskõik mis joogid, joodud ${Math.min(2, (G.S.joodud || 0) - j.b)}/2`, luhi: j => `Joo 2 jooki (${Math.min(2, (G.S.joodud || 0) - j.b)}/2)`, siht: () => null,
        jutt: ['janu läbi, pearinglus alles', 'tervis tänab, maks ei']
      },
      kusi: {
        teeb() { const q = koht(60, 900); return q && { x: q.x, z: q.z, X: q.k.x, Z: q.k.z, R: (q.k.r || 30) + 8, n: nimi(q.k), T: 240 + maa(q.x, q.z) / 4, r: clamp(Math.round(5 + q.d / 200), 6, 9) }; },
        kas: j => !!G.varu.nupud?.kuseb && !P.car && !P.f && (H(P.p.x - j.x, P.p.z - j.z) < 32 || H(P.p.x - j.X, P.p.z - j.Z) < j.R), nimi: j => `Kuse: ${j.n}`, seletus: () => 'seal kus kõik näevad. joo enne', luhi: j => `Kuse: ${j.n}`, siht: SIHT,
        jutt: ['linn sai kastetud', 'ajalooline hetk, märg']
      },
      ules: {
        teeb() { const l = lahtised().filter(u => H(u.x - P.p.x, u.z - P.p.z) < 2500); if (!l.length) return null; const u = pick(l.sort((a, b) => H(a.x - P.p.x, a.z - P.p.z) - H(b.x - P.p.x, b.z - P.p.z)).slice(0, 6)); return { b: { ...G.S.tehtud }, a: asum(u.x, u.z), x: u.x, z: u.z, T: 720, r: 15 }; },
        kas: j => Object.entries(G.S.tehtud).some(([id, n]) => n > (j.b[id] || 0) && (!j.a || W.ules[id] && asum(W.ules[id].koht[0], W.ules[id].koht[2]) == j.a)),
        nimi: j => `Ülesanne: ${j.a || 'ükskõik kus'}`, seletus: j => j.a ? `tee üks ülesanne piirkonnas ${j.a}` : 'tee ükskõik mis ülesanne', luhi: j => `Ülesanne: ${j.a || 'ükskõik'}`, siht: SIHT,
        jutt: ['tegid midagi. ime', 'üks ülesanne tehtud, ema on uhke']
      }
    };

    // ---------- three new ones: one with wheels, one on foot or by the throat, then whatever still fits. The clock of the later ones allows for the earlier
    function uued() {
      const s = S(), ratas = sega(['kihuta', 'klient', 'pitsa']), muu = sega(['ules', 'joo', 'kusi']), jrk = [ratas[0], muu[0], ratas[1], muu[1], ratas[2], muu[2]], l = [];
      for (const k of jrk) { if (l.length == 3) break; let j = null; try { j = LIIK[k].teeb(); } catch (e) { W.viga('paevaots ' + k, e); } if (j) l.push({ k, s: 0, ...j }); }
      if (!l.length) { s.t = 30; return false; }
      let enne = 0; for (const j of l.sort((a, b) => a.T - b.T)) { j.T = Math.round(j.T / 10) * 10; j.t = j.T + Math.round(enne * .06) * 10; enne += j.T; }
      s.l = l; s.v = -1; s.t = 0; G.fx('ring'); G.toast('PÄEVA OTSAD', 'huge'); G.toast(`${l.length} otsa, ${l.reduce((a, j) => a + j.r, 0)} € ja boonus. vaata telefonist`); return true;
    }
    const noolMaha = i => { const s = S(); if (i !== s.v) return; if (G.S.kaart?.siht?.id == 'pots') G.varu.kaart?.siht(null); s.v = -1; };
    // the picked job moved (the passenger is in, a mission of the district is done): the big arrow goes along
    function uusSiht(j) { const s = S(), z = LIIK[j.k].siht(j); if (s.l[s.v] === j && z && (!G.S.kaart?.siht || G.S.kaart.siht.id == 'pots')) G.varu.kaart?.siht({ id: 'pots', nimi: LIIK[j.k].luhi(j), x: z[0], z: z[1] }); }
    function lopp() { const s = S(); if (!s.l.every(j => j.s)) return; if (s.l.length == 3 && s.l.every(j => j.s == 1)) { G.eur = G.S.eur + BOONUS; G.fx('big'); G.toast(`KÕIK KOLM! +${BOONUS}\u00a0€ boonust`, 'huge'); G.add(100, null); } s.t = rnd(150, 210); }
    function tehtud(i) { const j = S().l[i]; if (!j || j.s) return; j.s = 1; noolMaha(i); G.eur = G.S.eur + j.r; G.fx('cash'); G.toast(`${LIIK[j.k].nimi(j)}: +${j.r}\u00a0€`, 'huge'); G.toast(pick(LIIK[j.k].jutt)); G.add(j.r * 10, null); lopp(); G.save(); }
    function hilja(i) { const j = S().l[i]; j.s = 2; j.t = 0; noolMaha(i); G.fx('bad'); G.toast(`hilja: ${LIIK[j.k].nimi(j)}`, 'bad'); lopp(); }
    // the one on the line: the picked one, else the one with the least time left
    const pakiline = () => { const s = S(); if (s.l[s.v]?.s === 0) return s.v; let b = -1; s.l.forEach((j, i) => { if (!j.s && (b < 0 || j.t < s.l[b].t)) b = i; }); return b; };
    function vali(i) { const s = S(), j = s.l[i]; if (!j || j.s) return; s.v = i; const z = LIIK[j.k].siht(j); if (!z) return G.toast(LIIK[j.k].seletus(j), 'huge'); G.varu.kaart?.siht({ id: 'pots', nimi: LIIK[j.k].luhi(j), x: z[0], z: z[1] }); G.toast('Nool näitab', 'huge'); }

    // ---------- the one waiting for a taxi, and a pillar of light where one has to go
    let klient = null, sammas = null;
    const klientAra = () => { klient?.ara(); klient = null; };
    function inimesed(j) {
      const on = j && j.k == 'klient' && !j.f, d = on ? H(j.x - P.p.x, j.z - P.p.z) : 1e9;
      if (klient && (!on || d > 140 || klient.kuhu !== j)) klientAra();
      if (!klient && on && d < 100 && G.varu.otsad) { klient = G.varu.otsad.inimene({ id: 'klient', nimi: j.kes, x: j.x, z: j.z, look: { naine: /Maie|Riina|Aita/.test(j.kes), vana: true, top: pick([0x6a3b3b, 0x3f5a46, 0x7a6a4a, 0x44546a]) } }); klient.kuhu = j; }
      if (klient) { klient.vaata(1 / 30); klient.pilt(G.t, (m, t) => { m.armR.rotation.set(-2.6 + Math.sin(t * 6) * .3, 0, -.3); m.armR.userData.k.rotation.x = -.3; }); }
    }
    function post(j) {
      const z = j && !P.f && !W.ilm && LIIK[j.k].siht(j), on = z && H(z[0] - P.p.x, z[1] - P.p.z) < 220 && !(klient && klient.kuhu === j);
      if (!on) { if (sammas) sammas.visible = false; return; }
      if (!sammas) { const g = new T.CylinderGeometry(1, 1, 1, 14, 1, true); g.translate(0, .5, 0); sammas = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0x6fd6ff, transparent: true, opacity: .26, side: T.DoubleSide, depthWrite: false, fog: false })); sammas.renderOrder = 3; G.scene.add(sammas); }
      sammas.visible = true; if (sammas.userData.k !== z[0] + ',' + z[1] || (sammas.userData.t -= .033) < 0) { sammas.userData.k = z[0] + ',' + z[1]; sammas.userData.t = 2; sammas.position.set(z[0], W.support(z[0], z[1], W.ground(z[0], z[1]) + 1.2), z[1]); } sammas.scale.set(1.3, 2.8 + Math.sin(G.t * 2) * .25, 1.3);
    }

    // ---------- the line on the screen
    const stiil = document.createElement('style'); stiil.textContent = `#paevR{left:16px;top:90px;z-index:3;pointer-events:auto;display:grid;grid-template-columns:auto minmax(0,auto) auto;align-items:center;column-gap:7px;min-height:28px;padding:3px 10px 3px 8px;border:0;border-radius:14px;background:#2b2018c4;color:#fff6df;font:700 12px/1.15 "PT Sans",Arial,sans-serif;text-align:left;width:max-content}#paevR::after{content:"";position:absolute;inset:-4px}#paevR i{width:12px;height:14px;background:#6fd6ff;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%)}#paevR i.seisab{clip-path:circle(5px);transform:none!important}#paevR b{color:#6fd6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#paevR small{font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums}#paevR.arve{background:#8d3328e8}#paevR.arve b{color:#ffe39a}#paevR.arve i{background:#ffe39a}#paevR.kiire small{color:#ffb1a0}#paevR.kitsas{grid-template-columns:auto minmax(0,1fr)}#paevR.kitsas i{grid-row:1/3}.kino #paevR,.kinni #paevR,body:not(.playing) #paevR,body.telefonis #paevR,body.ilmas #paevR{display:none}`; document.head.append(stiil);
    const rida = document.createElement('button'), nool = document.createElement('i'), kiri = document.createElement('b'), lisa = document.createElement('small'); rida.id = 'paevR'; rida.dataset.ees = ''; rida.type = 'button'; rida.className = 'hud'; rida.hidden = true; rida.append(nool, kiri, lisa); document.body.append(rida);
    rida.onclick = () => { if (G.S.mode != 'play') return; G.fx('pick'); if (G.varu.maks?.rida()) return void G.varu.telefon?.ava('maks'); const s = S(), i = pakiline(), j = s.l[i]; if (j && LIIK[j.k].siht(j) && !(s.v == i && G.S.kaart?.siht?.id == 'pots')) vali(i); else G.varu.telefon?.ava('otsad'); };
    // the metres along the streets cost a search of them when he has moved, so they are asked only now and then
    let mKey = '', mT = -9, mTxt = ''; const meetrid = z => { const k = z[0] + ',' + z[1]; if (k !== mKey || !(G.t - mT < 1.5)) { mKey = k; mT = G.t; mTxt = G.varu.juht?.maaT?.({ x: z[0], z: z[1] }) ?? ''; } return mTxt; };
    function lehel() {
      const a = G.varu.maks?.rida(); if (a) return { ...a, c: 'arve' }; const j = S().l[pakiline()]; if (!j) return null;
      const z = LIIK[j.k].siht(j); return { b: LIIK[j.k].luhi(j), s: `${kell(j.t)}${z ? ' · ' + meetrid(z) : ''} · +${j.r}\u00a0€`, kiire: j.t < 40, z };
    }
    // it stands where nothing else does: under the things at the top left, else beside them; the messages make way
    const kast = e => { if (!e || e.hidden) return null; const c = e.getBoundingClientRect(); return c.width && c.height && getComputedStyle(e).visibility != 'hidden' ? c : null; };
    const MITTE = /^(c|tags|lipud|says|hurt|fade|uni|toasts|paevR|use|joy|pad|menu|paused|load|tel|kaart|piltra|ootel|mall|jail)$/;
    let lukk = 0, lykke = 0;
    function paiguta() {
      const W1 = innerWidth, H1 = innerHeight, takistus = [], lisaT = e => { const c = kast(e); if (c && !(c.width > W1 * .9 && c.height > H1 * .6) && c.top < H1 * .66) takistus.push(c); return c; };
      for (const e of document.body.children) if (!MITTE.test(e.id) && e.nodeName != 'SCRIPT' && e.nodeName != 'STYLE' && getComputedStyle(e).position == 'fixed') lisaT(e);
      for (const e of document.querySelectorAll('#use button,#pad button,#joy')) lisaT(e);
      const kohas = kast($('kohas')), elud = kast($('elud')), suund = kast($('suund')), x0 = kohas?.left ?? 16, vasakul = c => c && c.left < x0 + 150 && c.top < H1 * .45;
      const all = [kohas, elud, suund, kast($('fx')), kast($('otsM')), kast($('taksoN'))].filter(vasakul), y0 = Math.max(8, ...all.map(c => c.bottom)) + 4;
      const keskel = elud && !vasakul(elud) ? [[elud.left, elud.bottom + 6]] : [] /* a phone held sideways: the meters are in the middle */, koik = [...keskel, [x0, y0], ...(suund ? [[suund.right + 8, suund.top + 6]] : []), ...takistus.filter(c => c.left < x0 + 150 && c.bottom < H1 * .45).map(c => [x0, c.bottom + 4]).sort((a, b) => a[1] - b[1])];
      for (const [x, y] of koik) {
        if (y > H1 * .5) continue; let w = Math.min(330, W1 - x - 8); for (const c of takistus) if (c.top < y + 30 && c.bottom > y && c.right > x && c.left >= x + 40) w = Math.min(w, c.left - x - 6); if (w < 132) continue;
        rida.classList.toggle('kitsas', w < 250); rida.style.maxWidth = w + 'px'; rida.style.left = x + 'px'; rida.style.top = y + 'px';
        const r = rida.getBoundingClientRect(); if (takistus.some(c => c.left < r.right - 1 && c.right > r.left + 1 && c.top < r.bottom - 1 && c.bottom > r.top + 1)) continue;
        rida.style.visibility = ''; return r;
      }
      rida.style.visibility = 'hidden'; return null;
    }
    const lykka = r => { const t = $('toasts'); let n = 0; if (r) { const c = t.getBoundingClientRect(), y = c.top - lykke; if (c.left < r.right && c.left + 200 > r.left && r.bottom > y && r.top < y + 70) n = Math.round(r.bottom + 3 - y); } if (n !== lykke) { lykke = n; t.style.transform = n ? `translateY(${n}px)` : ''; } };
    const peida = () => { if (!rida.hidden) rida.hidden = true; lykka(null); };
    let oige = 0, tekst = '';
    function joonista(dt) {
      const d = G.varu.kellad?.vaba() && !$('todo').classList.contains('open') ? lehel() : null; if (!d) return peida();
      if (rida.hidden) { rida.hidden = false; lukk = 0; }
      if (d.z) { const a = wrap(G.cv.yaw - Math.atan2(d.z[0] - P.p.x, d.z[1] - P.p.z)); oige += wrap(a - oige) * Math.min(1, dt * 10); nool.style.transform = `rotate(${oige.toFixed(2)}rad)`; } nool.classList.toggle('seisab', !d.z);
      if ((lukk -= dt) > 0) return; lukk = .3; const k = d.b + '|' + d.s; if (k !== tekst) { tekst = k; kiri.textContent = d.b; lisa.textContent = d.s; } rida.classList.toggle('arve', d.c == 'arve'); rida.classList.toggle('kiire', !!d.kiire); lykka(paiguta());
    }

    // ---------- the phone
    function leht(U) {
      const s = S(), l = [U.el('h3', '', 'Päeva otsad')];
      s.l.forEach((j, i) => { const K = LIIK[j.k]; l.push(U.nupp(`${j.s == 1 ? '✓' : j.s == 2 ? '✗' : '◆'} ${K.nimi(j)}, +${j.r}\u00a0€`, () => { vali(i); U.kinni(); }, { s: j.s == 1 ? 'tehtud' : j.s == 2 ? 'hilja, läks' : `${K.seletus(j)}. aega ${kell(j.t)}`, c: !j.s && s.v == i ? 'tahtis' : '', kinni: !!j.s })); });
      l.push(U.el('p', '', !s.l.length ? 'esimesed otsad tulevad varsti' : s.l.every(j => j.s) ? `uued otsad umbes ${Math.max(1, Math.ceil(s.t / 60))} minuti pärast` : `kõik kolm õigel ajal: +${BOONUS}\u00a0€ boonust. kell seisab ülesannete ajal`));
      U.leht(0, ...l); U.alla(U.tagasi(), U.sulge());
    }
    (G.varu.telefonNupud ||= []).unshift(U => { if (G.varu.ala) return null; const s = S(), l = s.l.filter(j => !j.s); return U.nupp('päeva otsad', () => leht(U), { s: l.length ? `${s.l.filter(j => j.s == 1).length}/${s.l.length} tehtud, lähim aeg ${kell(Math.min(...l.map(j => j.t)))}` : 'uued tulevad varsti' }); });
    (G.varu.telefonLehed ||= {}).otsad = leht;
    G.varu.paevaotsad = { uued, tehtud, lehel };

    const puhas = () => { klientAra(); if (sammas) sammas.visible = false; peida(); };
    $('quit').addEventListener('click', puhas);
    return {
      id: ID, seesKa: 1, fresh: () => ({ t: 90, l: [], v: -1 }), start: puhas, cont: puhas,
      tick(dt) {
        if (G.varu.ala) return; const s = S();
        if (G.varu.kellad?.vaba()) {
          if (!s.l.some(j => !j.s)) { if ((s.t -= dt) <= 0) uued(); }
          else s.l.forEach((j, i) => { if (j.s) return; if (LIIK[j.k].kas(j)) return tehtud(i); if ((j.t -= dt) <= 0) return hilja(i); if (j.k == 'ules' && (j.vaata = (j.vaata || 0) - dt) < 0) { j.vaata = 3; const u = asumiUlesanne(j); if (u && (u.x != j.x || u.z != j.z)) { j.x = u.x; j.z = u.z; uusSiht(j); } } });
        }
        const j = s.l[pakiline()]; inimesed(G.S.lugu || G.lugu1 ? null : s.l.find(q => q.k == 'klient' && !q.s)); post(G.varu.kellad?.vaba() ? j : null); joonista(dt);
      },
      opts(o) {
        if (G.varu.ala || P.car || P.sc || P.f) return;
        S().l.forEach((j, i) => { if (j.k == 'pitsa' && !j.s && H(P.p.x - j.x, P.p.z - j.z) < 2.8 && Math.abs(P.p.y - j.y) < 2.5) o.push({ ...G.op('pots_anna', `Anna ${j.a} üle`, () => { G.fx('open'); tehtud(i); }), jrk: 0 }); });
      }
    };
  });
}
