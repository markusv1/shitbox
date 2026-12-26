// Paide bussijaam: the two floors of the station house with big windows, a canopy and stops in front, a green coach that comes and goes, the post that says here is the middle of Estonia; inside the waiting hall with the ticket window and the pie counter. Frame: the middle of the house, +z out of the door to the stops.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  let PILT;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 8, 6).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    const silt = (i, w, h, x, y, z, a = 0) => {
      PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    // triangles as one geometry
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const SILT = [['PAIDE BUSSIJAAM', '#1f5a8a', '#f4f0e4'], ['EESTI KESKPUNKT', '#f0d030', '#2a1a10'], ['1  TALLINN   2  TÜRI', '#14181c', '#ffd24a'], ['3  JÄRVA-JAANI  4  ?', '#14181c', '#ffd24a'], ['KASSA', '#3a2a1c', '#f0dca0'], ['PIRUKAD', '#a82a20', '#fff4e0'], ['VILKA LIINID', '#2a7a4a', '#f4f0e4'], ['KÄIMLA 0,50', '#f0ead0', '#2a1a10']];
  const SE = 0xd8d2c4, PA = 0x8a867c, KA = 0x4a4a50, TU = 0x2a2a2e, VA = 0xf4f0e4, PU = 0x8a6238, RO = 0x2a7a4a, SI = 0x1f5a8a;
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, silt, aken, uks2 } = abi(K), H = 7.4;
    for (const [x0, z0, x1, z1] of [[-18.15, -9.6, -3.2, 6.7], [-3.2, -8.1, 12.3, 4.4]]) { box(SE, x0, -1.5, z0, x1, H, z1, true); box(PA, x0 - .07, -1.5, z0 - .07, x1 + .07, .6, z1 + .07); box(KA, x0 - .3, H, z0 - .3, x1 + .3, H + .35, z1 + .3); box(VA, x0 - .05, 3.4, z0 - .05, x1 + .05, 3.55, z1 + .05); }
    for (const y of [2, 5.3]) { for (const x of [-16, -12.6, -5]) aken(x, y, 6.7, 0, 2.2, 1.8); if (y > 3) aken(-8.6, y, 6.7, 0, 2.2, 1.8); for (const x of [0, 4, 8.5]) aken(x, y, 4.4, 0, 2.2, 1.8); for (const x of [-15, -10, -5, 1, 7]) aken(x, y, x < -3 ? -9.6 : -8.1, PI, 1.8, 1.6); for (const z of [-5, 1]) { aken(-18.15, y, z, -H2, 1.8, 1.6); aken(12.3, y, z, H2, 1.8, 1.6); } }
    uks2(-7.9, 6.7, 0, 1.8, 2.6, SI); silt(0, 8.5, 1, -10.6, 3.95, 6.8);
    // canopy along the front
    { const h = maa(0, 9); box(KA, -12, h + 3, 6.7, 8, h + 3.2, 9.4); for (const x of [-11.6, -2, 7.6]) { cyl(TU, x, h - .4, 9.1, .08, .08, 3.4, 6); K.ring(x, 9.1, .12, h - .4, h + 3); } }
    // timetable, bench, bin
    { const x = -3, z = 8.4, h = maa(x, z); box(TU, x - 1.3, h + 1.2, z - .06, x + 1.3, h + 2.3, z); for (const u of [-1.2, 1.1]) box(TU, x + u, h - .3, z - .06, x + u + .08, h + 1.2, z); silt(2, 2.4, .42, x, h + 1.98, z + .02); silt(3, 2.4, .42, x, h + 1.5, z + .02); K.takista(x - 1.3, h - .3, z - .1, x + 1.3, h + 2.3, z + .04);
      K.tegu({ id: 'plaan', x, z: z + 1.1, y: maa(x, z + 1.1), r: 1.2, label: 'Loe sõiduplaani', fn: () => { say(K.pick(['järgmine buss läks just', 'neljas liin on küsimärk', 'pühapäeviti sõidab lootus'])); punkt('plaan', 20, 'lugesid sõiduplaani'); } }); }
    for (const x of [2, 5]) { const z = 7.6, h = maa(x, z); box(PU, x - 1, h + .42, z - .2, x + 1, h + .5, z + .22); for (const u of [-.9, .8]) box(TU, x + u, h - .3, z - .15, x + u + .1, h + .42, z + .15); K.takista(x - 1, h - .3, z - .22, x + 1, h + .46, z + .24); K.iste(x, z, 0, { h: .5, y: h }); }
    // the middle of Estonia
    { const x = 14, z = 11, h = maa(x, z); cyl(PA, x, h - .3, z, .7, .6, .6, 10); cyl(TU, x, h + .3, z, .07, .07, 2.4, 8); box(0xf0d030, x - 1.1, h + 2.2, z - .06, x + 1.1, h + 2.6, z + .06); silt(1, 2.1, .34, x, h + 2.4, z + .075); silt(1, 2.1, .34, x, h + 2.4, z - .075, PI); K.ring(x, z, .72, h - .3, h + 2.6);
      K.tegu({ id: 'kesk', x, z: z + 1.6, y: maa(x, z + 1.6), r: 1.4, label: 'Seisa Eesti keskel', fn: () => { heli('kell'); say(K.pick(['nüüd olen täpselt keskel', 'siit on igale poole sama igav', 'keskpunkt nihkus, astusin peale'])); punkt('kesk', 80, 'seisid Eesti keskpunktis'); } }); }
    { const x = -14, z = 10, h = maa(x, z); cyl(RO, x, h - .2, z, .3, .34, 1.1, 10); K.ring(x, z, .34, h - .2, h + .9); jutt('prygi', x, 11.2, 'Piilu prügikasti', ['üks kinnas ja pilet', 'pirukapaber, soe veel', 'ei võta midagi. seekord'], { y: maa(x, 11.2) }); }
    // the coach: it stands, hoots, drives off and comes back round
    const buss = new T.Group(); { const osa = new Map(), k = (col, w, h, d, x, y, z) => { let l = osa.get(col); if (!l) osa.set(col, l = []); const g = new T.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(); l.push(g); };
      k(RO, 10.5, 1.1, 2.5, 0, 1.05, 0); k(0x1c2a34, 10.3, .95, 2.46, 0, 2.08, 0); for (let x = -5.1; x < 5.2; x += 1.45) k(RO, .12, .95, 2.52, x, 2.08, 0); k(VA, 10.5, .42, 2.5, 0, 2.76, 0); k(VA, 10.52, .14, 2.52, 0, 1.45, 0);
      for (const x of [-3.5, 3.5]) for (const z of [-1.15, 1.15]) { const g = new T.CylinderGeometry(.5, .5, .3, 10).rotateX(H2).translate(x, .5, z).toNonIndexed(); if (!osa.has(TU)) osa.set(TU, []); osa.get(TU).push(g); }
      k(0xf8e8a0, .04, .22, .4, 5.27, .9, .8); k(0xf8e8a0, .04, .22, .4, 5.27, .9, -.8); k(0xc83028, .04, .22, .4, -5.27, .9, .8); k(0xc83028, .04, .22, .4, -5.27, .9, -.8);
      for (const [col, l] of osa) { const p = [], n = [], u = []; for (const g of l) { p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); g.dispose(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); buss.add(new T.Mesh(g, K.mat(col))); } }
    const BZ = 15, by = maa(0, BZ); buss.position.set(0, by, BZ); K.g.add(buss); K.lahti(buss);
    K.takista(-5.3, by - .5, BZ - 1.3, 5.3, by + 3, BZ + 1.3);
    let aeg = 99; K.tick(dt => { aeg += dt; const t = aeg; buss.visible = !(t > 6 && t < 16); buss.position.x = t <= 6 ? t * t * .9 : t < 21 && t >= 16 ? -((21 - t) ** 2) * 1.3 : 0; });
    K.tegu({ id: 'lehvita', x: 0, z: 12.4, y: maa(0, 12.4), r: 1.5, label: 'Lehvita bussijuhile', fn: () => { if (aeg < 22) return say('oota, ta alles tuli', null, 2); aeg = 0; heli('tuut'); say(K.pick(['HEI OOTA', 'ta lehvitas vastu ja sõitis ära', 'see oli minu buss v'])); punkt('lehvita', 30, 'lehvitasid bussile järele'); } });
    K.inimene({ x: -7, z: 8.6, y: maa(-7, 8.6), a: .1, nimi: 'ootaja Vaike', jutt: ['ootan Tallinna bussi aastast eile', 'pirukad on sees, soojad', 'buss tuleb siis, kui suitsu paned', 'siin on Eesti keskpunkt, mina olen tema ääres'], look: { top: 0x6a4a7a, hair: 0xe0e0e0, age: 74, female: 1, glasses: 1 } });
    K.uks(-7.9, 6.8, 0, { to: 'saal', label: 'Astu ootesaali', w: 1.7 });
  }
  function saal(K) {
    const { G, box, cyl, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-6.5, -5, 6.5, 5, 3.3, 0xe0dccc, 0x8a8a84);
    uks2(0, 4.9, PI, 1.6, 2.5, SI); K.uks(0, 4.85, PI, { to: null, label: 'Mine perroonile', w: 1.6 });
    for (const x of [-4, 4]) aken(x, 1.9, 4.9, PI, 2.2, 1.7, VA, 0xa8c8e0);
    // the ticket window
    box(PU, -6.3, 0, -3.2, -3.4, 1.05, -2.6, true); box(0x9fc0c8, -6.3, 1.6, -2.95, -3.4, 2.3, -2.92); box(PU, -6.3, 2.3, -3.1, -3.4, 2.7, -2.8); silt(4, 2, .3, -4.85, 2.5, -2.78); box(PU, -3.45, 0, -4.9, -3.35, 2.7, -2.8, true);
    const kassa = K.inimene({ x: -4.9, z: -3.9, a: 0, nimi: 'kassapidaja Reet', jutt: ['kuhu. täpsemalt', 'pilet on 3 eurot, igale poole, täna', 'raha loen kaks korda, sind üks', 'aken on kinni, aga ma kuulen'], look: { top: 0x1f5a8a, hair: 0xc0a080, age: 52, female: 1, glasses: 1 } });
    const SIHT = [['Türile', 40580, 68345, H2], ['Järva-Jaani', 66255, 41481, H2], ['Imaveresse', 60296, 76184, 0]];
    K.tegu({ id: 'pilet', x: -4.9, z: -1.6, r: 1.3, label: 'Sõida bussiga (3 €)', fn: () => { const g = G(); g.vali?.('Kuhu sõidad v', SIHT.map(([nimi, x, z, a]) => ({ label: nimi, fn: () => { if (!g.maksa?.(3)) return say('kolm eurot, kallis', kassa); K.o.soit = (K.o.soit || 0) + 1; if (K.o.soit == 1) g.add(60, 'sõitsid maaliinibussiga'); heli('tuut'); g.toast('PÕRR PÕRR... ' + nimi); g.tele(x, z, a); g.W.oota?.(g.P.p).then(() => g.tele(x, z, a)); } }))); } });
    // the pie counter
    box(0xa82a20, 2.2, 0, -3.4, 6, 1, -2.8, true); box(VA, 2.1, 1, -3.5, 6.1, 1.06, -2.7); silt(5, 2.2, .34, 4.1, 2.4, -4.86);
    for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.11, 8, 5).scale(1.3, .6, .8), K.mat(0xc8903a), 2.6 + i * .2 + (i > 3 ? .2 : 0), 1.13, -3.05);
    cyl(0xc8ced2, 5.4, 1.06, -3.15, .22, .22, .55, 10); for (let i = 0; i < 3; i++) cyl(VA, 4.6 + i * .18, 1.06, -2.9, .05, .06, .11, 8);
    const tadi = K.inimene({ x: 4, z: -4, a: 0, nimi: 'pirukatädi Maimu', jutt: ['lihapirukas, sooja veel', 'buss ootab, kui ma ütlen', 'kapsaga on tervislik, võta kaks', 'kohv on must nagu Jaama tänav'], look: { top: 0xf4f0e4, hair: 0x9a6a3a, age: 59, female: 1 } });
    for (const [id, x, z, label, hind, utle, p, t] of [['pirukas', 3, -1.8, 'Söö pirukas (2 €)', 2, ['liha on täiesti olemas', 'põletasid suulae', 'see oli parim asi Paides täna'], 40, 'sõid bussijaama piruka'], ['kohv', 5.2, -1.8, 'Joo kohvi (1 €)', 1, ['silmad lahti', 'põhjast leidsid paksu', 'nüüd jaksad oodata'], 30, 'jõid ootesaali kohvi']]) K.tegu({ id, x, z, r: 1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return say('raha enne, sõber', tadi); g.fx?.('gulp'); say(K.pick(utle)); punkt(id, p, t); } });
    // rows of seats and the clock
    for (const z of [.2, 1.8]) for (const x0 of [-4.6, 2]) { box(0x3a6a9a, x0, .4, z - .22, x0 + 2.6, .47, z + .22); box(0x3a6a9a, x0, .55, z + .24, x0 + 2.6, 1, z + .32); for (const u of [.1, 2.4]) box(TU, x0 + u, 0, z - .15, x0 + u + .1, .4, z + .15); K.takista(x0, 0, z - .22, x0 + 2.6, .45, z + .32); for (const u of [.6, 2]) K.iste(x0 + u, z, PI, { h: .47 }); }
    K.inimene({ x: -3.3, z: .2, a: H2, pose: 'magab', y: .47, nimi: 'magaja Ats', jutt: ['zzz... Tartu... zzz', 'mitte veel, mitte minu peatus', 'kas buss on juba läinud. eile'], look: { top: 0x5a5a3a, hair: 0x4a2a14, age: 33 } });
    cyl(VA, 0, 2.55, -4.9, .38, .38, .06, 16, H2); const os = new T.Mesh(new T.BoxGeometry(.04, .3, .02), K.mat(TU)); os.geometry.translate(0, .13, 0); os.position.set(0, 2.58, -4.83); K.g.add(os); K.lahti(os); K.tick((dt, t) => { os.rotation.z = -t * .1; });
    jutt('kell', 0, -3.7, 'Vaata kella', ['kell käib, buss mitte', 'veerand enne midagi'], { r: 1.1 });
    // the toilet door
    uks2(6.4, 1, -H2, 1, 2.2, 0xd8d0b8); silt(7, 1.2, .18, 6.34, 2.45, 1, -H2);
    jutt('vets', 5.4, 1, 'Koputa käimlasse', ['HÕIVATUD', 'ikka veel hõivatud', 'seest küsiti paberit'], { tee: n => n == 3 && punkt('vets', 30, 'koputasid kolm korda') });
    K.valgus(-3, 2.8, 0, 0xfff0d0, 9, 11); K.valgus(3, 2.8, 0, 0xfff0d0, 9, 11);
  }
  Koht({
    id: 'paide_bussijaam', nimi: 'Paide bussijaam', x: 47690, z: 59720, a: 3.56, r: 30, kaugus: 300, etak: [258926], takso: [47704.5, 59697.9, -0.58],
    valis, sees: { saal: { h: 3.3, tee: saal } }, tapp: []
  });
}
