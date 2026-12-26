// Three stalls are sold out, the last cake is with a pensioner (swap, beg, race or share), and Alx must get it before he starts eating something else
Lugu(G => {
  const P = G.P, T = G.T, W = G.W, o = () => G.S.lugu.o, K = () => G.varu.kaubad, R = s => s.split(' | '), olenAlx = () => G.who == 'vargas';
  const KOHAD = { a: [-215, -1500], b: [-190, -1480], c: [-200, -1452], m: [-178, -1446], v: [-212, -1470] };
  const koht = k => { const q = o().koh ||= {}; if (!q[k] && W.on(...KOHAD[k])) q[k] = W.vaba(...KOHAD[k]).map(v => Math.round(v * 10) / 10); return q[k] || KOHAD[k]; };
  const maa = (x, z) => W.support(x, z, W.ground(x, z) + 1), mark = (k, nimi) => { const [x, z] = koht(k); return [x, maa(x, z) + 2.6, z, nimi]; }, ligi = (k, r = 3) => { const [x, z] = koht(k); return !P.car && Math.hypot(P.p.x - x, P.p.z - z) < r; };
  const asjad = new Map(), matid = [];
  function silt(text, bg) { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff6df'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 34); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.MeshBasicMaterial({ map: t }); matid.push(m, t); return new T.Mesh(new T.PlaneGeometry(2, .5), m); }
  const inimene = (look, n) => { const m = G.varu.rahvas?.kuju?.({ ...look, pose: 'seisab' }, W.juhus(n)) || G.kuju({ look, pose: 'seisab' }, W.juhus(n)); m.g.visible = true; return m; };
  function putka(k, nimi, varv, look, n) { // a booth with its seller, facing where one comes from
    if (asjad.has(k) || !W.on(...KOHAD[k])) return; const [x, z] = koht(k), g = new T.Group(), mat = G.mat(varv), puit = G.mat(0x8a6a44), a = Math.atan2(KOHAD.a[0] - x - 6, KOHAD.a[1] - z + 6), bx = x - Math.sin(a) * 1.5, bz = z - Math.cos(a) * 1.5;
    const kast = (w, h, d, m, X, Y, Z) => G.mesh(new T.BoxGeometry(w, h, d), m, X, Y, Z, g); kast(2.2, 1, .25, puit, 0, .5, .45); kast(2.3, .08, .45, mat, 0, 1.04, .5); kast(2.2, 2.3, .12, mat, 0, 1.15, -.65); for (const s of [-1.1, 1.1]) kast(.1, 2.3, 1.2, mat, s, 1.15, -.05); kast(2.5, .12, 1.6, mat, 0, 2.36, 0); const s = silt(nimi, '#8a2a22'); s.position.set(0, 2.66, .7); g.add(s);
    const m = inimene(look, n); m.g.position.set(0, 0, -.15); g.add(m.g); g.position.set(bx, maa(x, z), bz); g.rotation.y = a; G.scene.add(g); asjad.set(k, { g, p: g.position.clone().setY(maa(x, z)) });
  }
  const POED = () => { putka('a', 'SAIAKE', 0x2f6f9c, { age: 52, woman: true }, 3); putka('b', 'LEHT JA LIMPS', 0x3f7a4a, { age: 30, stache: true }, 8); putka('c', 'LETI ALL', 0xc98a2a, { age: 61, woman: true }, 12); };
  function memm() { let q = asjad.get('memm'); if (!q) { if (!W.on(...KOHAD.m)) return null; const m = inimene({ age: 82, woman: true }, 21), [x, z] = koht('m'); const kook = K().mudel('meekook'); kook.position.set(0, -.08, .06); (m.hand || m.g).add(kook); const g = m.g; g.position.set(x, maa(x, z), z); G.scene.add(g); asjad.set('memm', q = { g, m, p: g.position, kook }); } return q; }
  const myy = k => asjad.get(k), utle = (k, t, s = 2.8) => { const q = myy(k); q ? G.say({ p: q.p, name: k == 'memm' ? 'memm' : 'müüja' }, t, s) : G.toast(t); };
  const nupp = (l, id, silt, fn) => l.unshift(G.op('mk_' + id, silt, fn));
  function saiKoogi() { o().kook = 1; if (!K().anna('meekook')) { G.setHand(null); K().anna('meekook'); } G.fx('big'); G.toast('VIIMANE MEEKOOK on sinu', 'huge'); }
  const TUHNI = R('kastis on kaks sokki ja arve aastast 2011 | kastis magab kass, kass ei ole müügiks | kastis on puru ja kiri: Alx oli siin');
  const PISAR = R('oh. mu mees nuttis ka nii, enne kui suri | oh, vaeseke, kas sul kodu pole | oh issand, hea küll, võta see neetud kook');
  return {
    id: 'meekook', nimi: 'Alxi meekook',
    sammud: [
      { id: 'pood1', todo: () => 'küsi Saiakese aknast meekooki', mark: () => mark('a', 'SAIAKE'), start() { POED(); const a = G.ALL.vargas; if (olenAlx()) G.say(P, 'ma tahan meekooki. ma tahan seda kohe', 3); else { G.say(a, 'kutid. mul on isu', 2.4); G.hiljem(2.7, () => G.say(a, 'meekooki. kui ma ei saa, ma söön midagi muud ja see on teie süü', 3.4)); } },
        cont() { POED(); }, tick() { POED(); }, opts(l) { if (ligi('a') && !o().p1) nupp(l, 'a', 'Küsi meekooki', () => { o().p1 = 1; utle('a', 'otsas. üks pikk tüüp ostis eile kuus tükki ja nuttis', 3.4); G.hiljem(2, () => G.say(P, olenAlx() ? 'see olin mina' : 'see oli Alx', 2)); G.fx('bad'); }); }, ok: () => o().p1 && (o().t1 ||= G.S.t + 3.5) < G.S.t },
      { id: 'pood2', todo: () => o().k ? `tuhni kastid läbi, ${3 - (o().tuh || 0)} veel` : 'proovi Lehte ja Limpsi', mark: () => mark('b', 'LEHT JA LIMPS'), start() { POED(); }, cont() { POED(); }, tick() { POED(); },
        opts(l) { if (!ligi('b') || (o().tuh || 0) >= 3) return; if (!o().k) nupp(l, 'b', 'Küsi meekooki', () => { o().k = 1; utle('b', 'kuskil kastides võib olla. ma sinna ei lähe, seal liigub', 3.4); }); else nupp(l, 't', `Tuhni ${(o().tuh || 0) + 1}. kasti`, () => { const i = o().tuh || 0; o().tuh = i + 1; G.fx('hit'); G.say(P, TUHNI[i], 3); if (i == 2) G.hiljem(2.4, () => utle('b', 'noh ma ütlesin et võib. ei pruugi ka', 2.6)); }); }, ok: () => (o().tuh || 0) >= 3 && (o().t2 ||= G.S.t + 4.5) < G.S.t },
      { id: 'pood3', todo: () => 'viimane lootus on LETI ALL', mark: () => mark('c', 'LETI ALL'), start() { POED(); }, cont() { POED(); }, tick() { POED(); },
        opts(l) { if (ligi('c') && !o().p3) nupp(l, 'c', 'Küsi meekooki', () => { o().p3 = 1; utle('c', 'viimase viis just memm. näe, seal ta on, jookseb nagu pensioni järele', 3.6); G.fx('heart'); memm(); }); }, ok: () => o().p3 && (o().t3 ||= G.S.t + 3) < G.S.t },
      { id: 'memm', todo: () => ({ undefined: 'memmel on viimane meekook, räägi temaga', vaheta: K().on('paber') ? 'anna memmele wc-paber' : 'too memmele wc-paberit, LETI ALL müüb', anu: `nuta kui ta ohkab, ${o().pisar || 0}/3`, voidu: 'jookse postini enne memme' })[o().v], mark: () => o().v == 'voidu' ? mark('v', 'POST') : o().v == 'vaheta' && !K().on('paber') ? mark('c', 'LETI ALL') : mark('m', 'MEMM'),
        start() { POED(); memm(); }, cont() { POED(); delete o().v; delete o().pisar; },
        tick(dt) {
          POED(); const q = memm(), s = o(); if (!q || s.kook) return;
          if (s.v == 'anu') { s.faas = ((s.faas || 0) + dt) % 2.6; if (s.faas < dt) utle('memm', 'oh...', 1); }
          if (s.v == 'voidu') { const [x, z] = koht('v'); if (!q.post) { q.post = G.mesh(new T.CylinderGeometry(.09, .11, 3, 8), G.mat(0xf2c832), x, maa(x, z) + 1.5, z, G.scene); } s.t = (s.t || 0) + dt; const dx = x - q.p.x, dz = z - q.p.z, d = Math.hypot(dx, dz); if (s.t > 2 && d > .5) { const k = Math.min(1, dt * Math.min(3.4, 1 + Math.hypot(...[KOHAD.v[0] - KOHAD.m[0], KOHAD.v[1] - KOHAD.m[1]]) / 14) / d); q.p.x += dx * k; q.p.z += dz * k; q.p.y = maa(q.p.x, q.p.z) + Math.abs(Math.sin(s.t * 9)) * .05; q.g.rotation.y = Math.atan2(dx, dz); }
            if (ligi('v', 2.5)) { utle('memm', 'sa jooksid. häbi. vanainimese vastu. võta', 3); saiKoogi(); } else if (d <= .5) { utle('memm', 'mina võitsin. mul on uus puusa. proovi uuesti või muud moodi', 3.4); G.fx('bad'); const [mx, mz] = koht('m'); q.p.set(mx, maa(mx, mz), mz); delete s.v; delete s.t; } }
          else if (P.p.distanceTo(q.p) < 9) q.g.rotation.y = Math.atan2(P.p.x - q.p.x, P.p.z - q.p.z);
        },
        opts(l) {
          const q = asjad.get('memm'), s = o(); if (!q || s.kook) return; const juures = !P.car && P.p.distanceTo(q.p) < 3.8;
          if (s.v == 'vaheta') { if (juures && K().on('paber')) nupp(l, 'anna', 'Anna memmele wc-paber', () => { K().votaUks('paber'); utle('memm', 'kolmekihiline. sa oled hea laps. halva näoga, aga hea', 3.4); saiKoogi(); }); else if (ligi('c') && !K().on('paber')) nupp(l, 'osta', G.eur >= 3 ? 'Osta wc-paber, 3 €' : 'Küsi paberit võlgu', () => { if (G.eur >= 3) G.maksa(3); else utle('c', 'võlgu ei anna. no võta, see on märg', 2.6); if (!K().anna('paber')) { G.setHand(null); K().anna('paber'); } G.fx('pick'); }); }
          if (s.v == 'anu' && juures) nupp(l, 'pisar', 'Poeta pisar', () => { if ((s.faas || 0) < 1.3) { const n = s.pisar || 0; utle('memm', PISAR[n], 3); s.pisar = n + 1; s.faas = 1.4; if (n == 2) saiKoogi(); } else { G.say(P, G.pick(['nuuks... liiga vara', 'silm jäi kuivaks', 'see kõlas nagu peer']), 2); utle('memm', 'ära näitle, ma vaatan seriaale', 2.4); } });
          if (!s.v && juures) { nupp(l, 'jaga', 'Paku pooleks', () => { s.pool = 1; G.fx('pick'); utle('memm', 'pooleks. ma lõikan. mina valin, mina suurema', 3.2); saiKoogi(); }); nupp(l, 'voidu', 'Jookse võidu', () => { s.v = 'voidu'; s.t = 0; utle('memm', 'kes enne kollase posti juures, selle kook. üks, kaks...', 3.2); }); nupp(l, 'anu', 'Anu põlvili', () => { s.v = 'anu'; s.faas = 1.3; utle('memm', 'nuta siis korralikult. kui ma ohkan, siis pisar', 3.2); }); nupp(l, 'vaheta', 'Paku vahetust', () => { s.v = 'vaheta'; utle('memm', 'mul on kodus paber otsas, kolmandat päeva. too rull', 3.4); }); }
        }, ok: () => !!o().kook },
      { id: 'vii', todo: () => o().valmis ? 'Alx sööb, ära sega' : !K().on('meekook') ? 'kook on kadunud, LETI ALL on leti all veel üks' : olenAlx() ? `söö kooki posti juures, ${Math.ceil(o().aeg ?? 45)} s enne viinerit` : `vii Alxile, ${Math.ceil(o().aeg ?? 45)} s enne kui ta viinerit sööb`, mark: () => o().valmis ? null : K().on('meekook') ? mark('v', olenAlx() ? 'PINK' : 'ALX') : mark('c', 'LETI ALL'),
        start() { POED(); o().aeg = 45; this.cont(); G.say(olenAlx() ? P : G.ALL.vargas, olenAlx() ? 'keegi müüb seal viinereid. kiiresti' : 'ma ootan posti juures. seal müüakse viinereid. ma ei vastuta', 3.4); },
        cont() { POED(); const a = G.ALL.vargas; if (!olenAlx() && a) { const [x, z] = koht('v'); if (a.job?.by != 'meekook') { a.p.set(x, maa(x, z), z); G.go(a, x, z, { by: 'meekook', tt: 1e9, sp: 3 }); } } },
        tick(dt) {
          POED(); const q = asjad.get('memm'); if (q) q.kook.visible = false; const s = o(); if (s.valmis) return; if (!olenAlx() && G.ALL.vargas.job?.by != 'meekook') this.cont(); if (!K().on('meekook')) return;
          if (!P.sc && (s.aeg = (s.aeg ?? 45) - dt) <= 0) { s.aeg = 45; s.viiner = (s.viiner || 0) + 1; G.fx('kroox'); G.say(olenAlx() ? P : G.ALL.vargas, R('sõin viineri ära. nüüd on uus isu. meekoogi isu | teine viiner. ma ei ole uhke | kolmas. ma olen nüüd viiner')[Math.min(2, s.viiner - 1)], 3); }
        },
        opts(l) {
          if (!K().on('meekook')) { if (ligi('c')) nupp(l, 'uus', G.eur >= 10 ? 'Osta leti alt, 10 €' : 'Nuta leti ees', () => { if (G.eur >= 10) G.maksa(10); utle('c', 'see oli mu enda õhtusöök. võta ja häbene', 3); if (!K().anna('meekook')) { G.setHand(null); K().anna('meekook'); } }); return; }
          const a = G.ALL.vargas, siin = olenAlx() ? ligi('v', 3) : !P.car && a.p.distanceTo(P.p) < 3; if (siin && !o().valmis) nupp(l, 'vii', olenAlx() ? 'Söö meekook ära' : 'Anna Alxile meekook', () => { K().votaUks('meekook'); o().valmis = 1; o().lopp = G.S.t + 10; K().soob(olenAlx() ? null : a); if (o().pool) G.hiljem(8.6, () => G.say(olenAlx() ? P : a, 'see oli pool. kus teine pool on. KUS', 3)); });
        }, ok: () => o().valmis && G.S.t > o().lopp }
    ],
    lopp() { for (const q of asjad.values()) { q.g.removeFromParent(); q.post?.removeFromParent(); } asjad.clear(); for (const m of matid.splice(0)) m.dispose(); G.vaba(G.ALL.vargas, 'meekook'); }
  };
});
