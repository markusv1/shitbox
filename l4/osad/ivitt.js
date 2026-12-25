// iVitt, the supplement shop on Tartu mnt: what it sells (our own names and labels), how the things look, what a pre-workout and an energy drink do, throwing them. The shop is l4/kohad/ivitt.js.
// G.varu.ivitt = { KAUP, mudel(id), ehitaja(), lit, helk, kontroll(id), joodi(id), hoia, joud() }. S.ivitt = { boost, kiire, doos, dt } in seconds and tubs.
{
  const T = THREE, PI = Math.PI, R = s => s.split(' | ');
  // kind e: pre-workout, v: protein tub, j: energy drink. tunne: what its powder does in the mouth, written on the tub
  const KAUP = {
    jorr: { liik: 'e', nimi: 'JORRR 300', all: 'kõrvad vilistavad', hind: 12, c: '#17181c', f: '#ffe14a' },
    orav: { liik: 'e', nimi: 'HULL ORAV', all: 'jalad jooksevad ära', hind: 10, c: '#e8661c', f: '#fff' },
    tirts: { liik: 'e', nimi: 'TIRTS ZERO', all: 'nina läheb tuimaks', hind: 9, c: '#2f9f5a', f: '#fff' },
    valk: { liik: 'v', nimi: 'MASSIIVNE', all: '100% valk, 0% mõte', hind: 25, c: '#c22b30', f: '#fff' },
    sult: { liik: 'v', nimi: 'SÜLDIVALK', all: 'vanaema retsept', hind: 19, c: '#d8c49a', f: '#3a2410' },
    kodu: { liik: 'v', nimi: 'KOHUKE MAX', all: 'kodujuust, kange', hind: 22, c: '#2456a8', f: '#fff' },
    harg: { liik: 'v', nimi: 'HÄRG 5000', all: 'kaalutõstja puder', hind: 29, c: '#1d1d20', f: '#ff5040' },
    volt: { liik: 'j', nimi: 'VILGAS VOLT', all: 'süda ees, sina taga', hind: 3, c: '#1a5ad0', f: '#e8ff3a' },
    podra: { liik: 'j', nimi: 'PÕDRAPIIM', all: 'energy, metsa maitse', hind: 2.5, c: '#d8d0f0', f: '#4a2a7a' },
    monster: { liik: 'j', nimi: 'Monster', all: '', hind: 2, c: '#101410', f: '#7dd03a' }
  };
  const SILDID = { nimi: [0, 288, 512, 96, 'iVITT', '#0b0c10', '#3dffd0', 92], all: [0, 384, 512, 32, 'TOIDULISANDID · ENERGIA · VALK · HÄBI', '#0b0c10', '#ff4fd0', 24],
    pre: [0, 416, 256, 32, 'ENNE TRENNI', '#0b0c10', '#ffe14a', 26], valk: [256, 416, 256, 32, 'VALK ÄMBRIGA', '#0b0c10', '#3dffd0', 26], energia: [0, 448, 256, 32, 'ENERGIA, KÜLM', '#0b0c10', '#6ab8ff', 26], baar: [256, 448, 256, 32, 'ŠEIKERIBAAR', '#0b0c10', '#ff4fd0', 26],
    joud: [0, 480, 192, 32, 'JÕUNURK', '#0b0c10', '#ff5040', 26], vargus: [192, 480, 192, 32, 'PROOVI, ÄRA LAKU', '#f4f0e6', '#111', 19], abc: [384, 480, 96, 32, 'A  B  C', '#f4f0e6', '#111', 24] };
  const cell = id => { const i = Object.keys(KAUP).indexOf(id); return [i % 4 * 128, (i / 4 | 0) * 96, 128, 96]; };
  let kaart = null, lit = null, helk = null;
  function materjalid() {
    if (lit) return; const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); g.textAlign = 'center'; g.textBaseline = 'middle';
    const font = h => `${h}px "Lilita One","Arial Black",sans-serif`;
    for (const [id, p] of Object.entries(KAUP)) { const [x, y, w, h] = cell(id); g.fillStyle = p.c; g.fillRect(x, y, w, h); g.strokeStyle = p.f; g.lineWidth = 3; g.strokeRect(x + 4, y + 4, w - 8, h - 8); g.fillStyle = p.f; const s = p.nimi.toUpperCase().split(' '); g.font = font(s.length > 1 ? 30 : 25); s.forEach((t, i) => g.fillText(t, x + w / 2, y + (s.length > 1 ? 23 + i * 29 : 36), w - 14)); g.font = '13px "Arial Black",Arial,sans-serif'; g.fillText(p.all, x + w / 2, y + 80, w - 10); }
    for (const [x, y, w, h, t, bg, fg, s] of Object.values(SILDID)) { g.fillStyle = bg; g.fillRect(x, y, w, h); g.fillStyle = fg; g.font = font(s); g.fillText(t, x + w / 2, y + h * .55, w - 10); }
    kaart = new T.CanvasTexture(c); kaart.colorSpace = T.SRGBColorSpace; kaart.anisotropy = 4;
    lit = new T.MeshLambertMaterial({ map: kaart, vertexColors: true }); helk = new T.MeshBasicMaterial({ map: kaart, vertexColors: true });
  }
  // one mesh out of many shapes: colour by vertex, a label by its rectangle of the sheet, plain parts look at a white corner
  function ehitaja() {
    const P = [], N = [], C = [], U = [], col = new T.Color(), M = new T.Matrix4(), E = new T.Euler(), O = { n: 0 };
    O.geo = (g, c, x, y, z, ry = 0, rx = 0, rz = 0, ruut) => { const q = g.index ? g.toNonIndexed() : g; q.applyMatrix4(M.makeRotationFromEuler(E.set(rx, ry, rz, 'YXZ')).setPosition(x, y, z)); const p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv; col.set(c); for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(col.r, col.g, col.b); if (ruut) U.push((ruut[0] + u.getX(i) * ruut[2]) / 512, 1 - (ruut[1] + (1 - u.getY(i)) * ruut[3]) / 512); else U.push(.75, .531); } g.dispose(); if (q !== g) q.dispose(); O.n++; return O; };
    O.kast = (x0, y0, z0, x1, y1, z1, c) => O.geo(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    O.toru = (x, y, z, r, h, c, n = 10, rx, rz) => O.geo(new T.CylinderGeometry(r, r, h, n), c, x, y, z, 0, rx, rz);
    O.silt = (nimi, w, x, y, z, ry = 0, rx = 0) => { const s = SILDID[nimi], h = w * s[3] / s[2]; return O.geo(new T.PlaneGeometry(w, h), '#fff', x, y, z, ry, rx, 0, s); };
    O.purk = (id, x, y, z, k = 1, ry = 0) => { const p = KAUP[id], [r, h] = p.liik == 'v' ? [.17, .4] : p.liik == 'e' ? [.075, .17] : [.035, .17], s = cell(id), R2 = r * k, H = h * k; if (p.liik == 'j') { O.toru(x, y + H / 2, z, R2, H, p.c, 9); O.toru(x, y + H + .005 * k, z, R2 * .82, .012 * k, '#c9ced1', 9); } else { O.toru(x, y + H / 2, z, R2, H, p.liik == 'v' ? p.c : '#e8e6df', 12); O.toru(x, y + H + H * .08, z, R2 * .84, H * .16, p.liik == 'v' ? '#1b1b1e' : p.c, 12); }
      return O.geo(new T.CylinderGeometry(R2 * 1.02, R2 * 1.02, H * .68, p.liik == 'j' ? 6 : 10, 1, true, -1.35, 2.7), '#fff', x, y + H * .5, z, ry, 0, 0, s); };
    O.mesh = m => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); return new T.Mesh(g, m); };
    return O;
  }
  const geod = {};
  // the thing by itself, standing on 0: a tub, a can, or (a pre-workout that is paid for) the shaker it was mixed in
  function mudel(id, seks) {
    materjalid(); const p = KAUP[id], v = id + (seks ? '_s' : ''); if (!geod[v]) { const B = ehitaja(); if (seks) { B.toru(0, .08, 0, .045, .16, p.c, 10).toru(0, .175, 0, .048, .035, '#1b1b1e', 10).toru(.018, .2, 0, .014, .025, p.c, 8); B.geo(new T.CylinderGeometry(.046, .046, .075, 10, 1, true, -1.2, 2.4), '#fff', 0, .08, 0, 0, 0, 0, cell(id)); } else B.purk(id, 0, 0, 0); geod[v] = B.mesh(lit).geometry; geod[v].userData.yhine = 1; }
    return new T.Mesh(geod[v], lit);
  }

  const JOON = {
    jorr: R('JORRR | kõrvades käib laulupidu | ma näen oma selga, ilus selg'), orav: R('jalad läksid enne mind | ma võiks joosta Tartusse ja tagasi, kaks korda | põsed täis pähkleid, vist'), tirts: R('nina lahkus kehast | ma ei tunne huuli, räägin mälu järgi | zero suhkrut, zero nägu'),
    volt: R('süda klõpsas teise käigu sisse | maitseb nagu patarei lakkumine, hea | ma kuulen elektrit'), podra: R('põder ei kommenteeri | maitseb nagu sammal ja lootus | see oli kindlasti piim v')
  };
  const SOBRAD = R('sul silmad käivad eraldi | miks sa nii kiiresti pilgutad | anna mulle ka. ei, ära anna | ta rääkis just kolm lauset korraga | ära mind puutu, sa surised');

  Osa(G => {
    const { P, W, add, op, say, toast, pick, clamp } = G;
    const J = () => (G.S.ivitt ||= { boost: 0, kiire: 0, doos: 0, dt: 0 });
    materjalid();
    for (const [id, p] of Object.entries(KAUP)) {
      const ule = (k, s) => () => { const g = new T.Group(), m = mudel(id, s); m.position.y = p.liik == 'v' ? -.2 : .04; g.add(m); return g; };
      G.item['iv_' + id + '_m'] = { n: p.nimi, two: p.liik == 'v' ? 1 : 0, make: ule(id) };
      if (id != 'monster') G.item['iv_' + id] = { n: p.liik == 'e' ? p.nimi + ' šeik' : p.nimi, two: p.liik == 'v' ? 1 : 0, joob: p.liik == 'v' ? undefined : 0, make: ule(id, p.liik == 'e') };
    }
    const sobrad = () => G.crew.filter(g => !g.own && g.f === P.f && g.m.g.visible && g.p.distanceTo(P.p) < 10);
    function joodud(id) {
      const s = J(), p = KAUP[id]; G.hiljem(.4, () => say(P, pick(JOON[id]), 2.6));
      if (p.liik == 'j') { G.S.drunk = Math.max(0, G.S.drunk - 6); s.kiire = 40; add(25, `jõid ${p.nimi}, süda teeb ületunde`); return; }
      s.boost = 100; s.doos++; s.dt = 120; api.joodi?.(id); toast(s.doos < 2 ? 'TRENNIEELNE: jalad kiired, käed kõvad' : s.doos < 3 ? 'teine purk otsa, käed värisevad' : 'SINU KÕHT TEGI OTSUSE, KOHE', s.doos < 3 ? 'huge' : 'bad'); add(60, 'nahk sügeleb, seega töötab');
      if (s.doos >= 2) G.hiljem(3, () => say(P, pick(['ma ei värise, maja väriseb', 'käed teevad oma trenni', 'miks mu silmalaud jooksevad']), 2.8));
      if (s.doos >= 3) { if (G.varu.nupud) G.varu.nupud.kusi += 45; G.hiljem(6, () => say(P, pick(['ma pean KOHE minema, mitte pärast', 'sisikond kutsus koosoleku kokku', 'kus on põõsas. ükskõik milline põõsas']), 3)); }
      const g = pick(sobrad()); if (g) G.hiljem(5, () => say(g, pick(SOBRAD), 2.6));
    }
    // throwing: it flies where one looks, a tub bursts into powder
    let lend = null; const jaanud = [];
    function viska() {
      const k = G.S.hand, id = k?.slice(3), p = KAUP[id]; if (!p || lend) return; G.setHand(null); G.fx('swing'); let d = .8; for (let s = .8; s <= 7; s += .4) { if (W.hits(P.p.x + Math.sin(P.face) * s, P.p.y + 1, P.p.z + Math.cos(P.face) * s, .12, .2, P.f)) break; d = s; }
      const x = P.p.x + Math.sin(P.face) * d, z = P.p.z + Math.cos(P.face) * d; let y = W.support(x, z, P.p.y + .8, P.f); if (!(Math.abs(y - P.p.y) < 2.5)) y = P.p.y; const m = mudel(id, p.liik == 'e'); G.scene.add(m); lend = { m, p, t: 0, a: [P.p.x, P.p.y + 1.3, P.p.z], b: [x, y, z] };
      say(P, pick(['püüa', 'valk lendab', 'see oli aegunud', 'kulturist viskab, teaduslik']), 1.8);
    }
    function maha() {
      const { m, p, b } = lend; lend = null; G.fx(p.liik == 'v' ? 'hit' : 'clank'); G.puff(new T.Vector3(b[0], b[1] + .2, b[2]), p.liik == 'v' ? 40 : 10, p.liik == 'v' ? 0xf0e6d0 : p.c, { sp: p.liik == 'v' ? 2.6 : 1.4, up: 2.2, s: .07, life: 1.1 });
      const g = [...sobrad(), ...(P.f ? P.f.inimesed : [])].find(g => g.p && Math.hypot(g.p.x - b[0], g.p.z - b[2]) < 1.3); if (g) { say(g, pick(['AI, see oli mu silm', 'mul on nüüd valk kõrvas', 'viska veel, ma püüan suuga. ei püüa', 'sa maksad mu riided kinni']), 2.6); add(20, 'viskasid inimest toidulisandiga'); }
      else if (p.liik == 'v') say(P, pick(['kakskümmend viis eurot, nüüd põrandal', 'koristaja nutab juba', 'lakkuda v']), 2.2);
      m.rotation.set(PI / 2, P.face, 0); m.position.set(b[0], b[1] + .08, b[2]); jaanud.push({ m, t: 12 });
    }
    const ara = () => { lend?.m.removeFromParent(); lend = null; for (const q of jaanud.splice(0)) q.m.removeFromParent(); };

    let ekraan = null, aeg = 0, vP = null;
    function surin(v) { if (!ekraan) { if (!v) return; ekraan = document.createElement('div'); ekraan.id = 'ivSurin'; ekraan.style.cssText = 'position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 70px 14px #b8ff3a;z-index:2'; document.body.append(ekraan); } ekraan.style.opacity = v; }
    const api = G.varu.ivitt = { KAUP, mudel, ehitaja, get lit() { return lit; }, get helk() { return helk; }, kontroll: null, joodi: null, hoia: false, joud: () => G.S.ivitt?.boost > 0 ? 1.6 : 1 };
    const puhas = () => { vP = null; api.kontroll = api.joodi = null; api.hoia = false; ara(); surin(0); if (P.kiirus === 1.4 || P.kiirus === 1.2) P.kiirus = 0; };
    return {
      id: 'ivitt', seesKa: 1, fresh: () => ({ boost: 0, kiire: 0, doos: 0, dt: 0 }), start: puhas, cont() { vP = null; ara(); },
      tick(dt) {
        const s = J(), S = G.S; aeg += dt;
        if (s.boost > 0 && !api.hoia) s.boost = Math.max(0, s.boost - dt); if (s.kiire > 0) s.kiire = Math.max(0, s.kiire - dt); if (s.doos > 0 && (s.dt -= dt) <= 0) { s.doos--; s.dt = 120; }
        const v = s.boost > 0 ? 1.4 : s.kiire > 0 ? 1.2 : 0, oma = P.kiirus === 1.4 || P.kiirus === 1.2; if (v && (!P.kiirus || P.kiirus === 1 || oma)) P.kiirus = v; else if (!v && oma) P.kiirus = 0;
        surin(s.boost > 0 && S.mode == 'play' ? .22 + .14 * Math.sin(aeg * 2 * PI * 1.1) : 0);
        if (s.boost > 0 && s.doos >= 2 && !P.car) G.cv.yaw += Math.sin(aeg * 14) * dt * .09;
        if (s.boost > 0 && s.doos >= 4 && !P.car && !P.sc && !(P.komist > 0) && Math.hypot(P.v.x, P.v.z) > 4 && Math.random() < dt * .08) { P.komist = 1.2; say(P, 'jalad läksid vaidlema', 2); }
        const h = s.boost > 0 && G.varu.hcgym?.H?.(); if (h && h.st == 'alla' && h.q > 0) h.q = Math.min(1, h.q + dt * .22);
        const d = P.drink; if (d && d !== vP) { vP = d; const id = d.k?.startsWith('iv_') && d.k.slice(3); if (KAUP[id]) { const fn = d.fn; d.fn = () => { fn?.(); joodud(id); }; } } if (!d) vP = null;
        // an unpaid thing does not get through the gate
        if (S.hand?.startsWith('iv_') && S.hand.endsWith('_m') && !(P.f?.r?.id == 'ivitt') && !G.siire) { G.setHand(null); G.fx('tuut'); toast('turvavärav karjus, asi läks tagasi riiulile', 'bad'); }
        if (lend) { const l = lend; l.t += dt * 1.8; const k = Math.min(1, l.t); l.m.position.set(l.a[0] + (l.b[0] - l.a[0]) * k, l.a[1] + (l.b[1] - l.a[1]) * k + Math.sin(k * PI) * .9, l.a[2] + (l.b[2] - l.a[2]) * k); l.m.rotation.set(k * 9, k * 4, 0); if (k >= 1) maha(); }
        for (let i = jaanud.length - 1; i >= 0; i--) if ((jaanud[i].t -= dt) <= 0) jaanud.splice(i, 1)[0].m.removeFromParent();
      },
      valja: ara, sisse: ara,
      opts(o) { const k = G.S.hand; if (!P.sc && !P.car && !P.drink && k?.startsWith('iv_') && !k.endsWith('_m')) o.push({ ...op('iv_viska', 'Viska', viska), taga: 1 }); }
    };
  });
}
