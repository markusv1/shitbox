// Adavere tuulik: the big Dutch windmill by the Tallinn-Tartu road with a gallery round its waist, turning sails, and the tavern where one stops to eat. Frame: +z towards the highway.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xeeeade, HL = 0xc4bdac, KT = 0x9a4a32, TU = 0x3a342e, PU = 0x7a5434, TP = 0x4a3020, KO = 0x55504a;
  const CX = 3.6, CZ = 2.5, RO = 6.2, DR = 9.6;
  let KIVI, AT;
  const pildid = K => {
    if (KIVI) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    KIVI = K.tex(256, 256, g => { g.fillStyle = '#8e877a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 12; j++) { let x = -r() * 20; while (x < 256) { const w = 18 + r() * 34, q = r() * 30 - 15 | 0; g.fillStyle = `rgb(${[188, 180, 164].map(k => k + q).join()})`; g.fillRect(x, j * 21.33 + 1.5, w - 3, 18.5); if (x + w > 256) g.fillRect(x - 256, j * 21.33 + 1.5, w - 3, 18.5); x += w; } } });
    KIVI.map.wrapS = KIVI.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, kaar = (c, x, y, w, h) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, PI, 0); g.lineTo(x + w, y + h); g.fill(); };
      F('#cfc8b6', 0, 0, 512, 256); F('#eeeade', 0, 0, 96, 128); F('#5a3a22', 8, 8, 80, 112); F('#26323e', 16, 16, 64, 96); F('#eeeade', 46, 16, 4, 96); F('#eeeade', 16, 62, 64, 4);
      F('#c4bdac', 96, 0, 128, 192); kaar('#5a3a22', 104, 6, 112, 186); for (let i = 1; i < 7; i++) F('#3c2616', 104 + i * 16, 50, 2.5, 142); F('#222', 108, 90, 44, 6); F('#222', 108, 150, 44, 6); F('#d8b050', 190, 122, 8, 8);
      const t = (q, x, y, w, h, z, a, b) => { F(a, x, y, w, h); g.strokeStyle = b; g.lineWidth = 3; g.strokeRect(x + 4, y + 4, w - 8, h - 8); g.fillStyle = b; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x + w / 2, y + h / 2 + 1, w - 20); };
      t('ADAVERE TUULIK', 224, 0, 288, 56, 30, '#3a2416', '#f0dca0'); t('KÕRTS · SÖÖK · ÕLU', 224, 56, 288, 48, 24, '#6a1e1a', '#f4ecd8'); t('RÕDULE', 224, 104, 144, 44, 24, '#2e3a2a', '#eee4c4');
      t('PÄEVAPRAAD 6 €', 224, 148, 288, 44, 24, '#1e2a22', '#e8e8d8');
      F('#4a3020', 0, 128, 96, 128); F('#d8ccb0', 6, 134, 84, 116); g.fillStyle = '#6a5a48'; g.beginPath(); g.moveTo(30, 236); g.lineTo(38, 180); g.lineTo(58, 180); g.lineTo(66, 236); g.fill(); g.strokeStyle = '#3a2c20'; g.lineWidth = 4; for (const a of [.6, 2.17, 3.74, 5.31]) { g.beginPath(); g.moveTo(48, 184); g.lineTo(48 + Math.cos(a) * 36, 184 + Math.sin(a) * 36); g.stroke(); } F('#8a7a5a', 8, 236, 80, 12);
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .08;
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 128), uks: cell(96, 0, 128, 192), silt: cell(224, 0, 288, 56), korts: cell(224, 56, 288, 48), rodu: cell(224, 104, 144, 44), praad: cell(224, 148, 288, 44), pilt: cell(0, 128, 96, 128) };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    const plokk = (m, x0, y0, z0, x1, y1, z1, kaas = m) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); if (kaas !== null) nel(kaas, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const lapp = (u, x, y, z, a, w, h, d = .05, m = AT) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const nurk = (r, i, y) => { const a = (i + .5) / 8 * PI * 2; return [CX + Math.sin(a) * r, y, CZ + Math.cos(a) * r]; };
    const tahk = (m, r0, r1, y0, y1) => { for (let i = 0; i < 8; i++) nel(m, nurk(r0, i - 1, y0), nurk(r0, i, y0), nurk(r1, i, y1), nurk(r1, i - 1, y1), [[0, y0 / 4], [r0 / 5, y0 / 4], [r0 / 5, y1 / 4], [0, y1 / 4]]); };
    const kaas = (m, r, y, alt) => { for (let i = 0; i < 8; i++) alt ? kolm(m, nurk(r, i, y), nurk(r, i - 1, y), [CX, y, CZ]) : kolm(m, nurk(r, i - 1, y), nurk(r, i, y), [CX, y, CZ]); };
    const viil = (m, x0, z0, x1, z1, y, h, telg, ots, e = .4) => {
      if (telg == 'x') { const c = (z0 + z1) / 2; nel(m, [x0 - e, y, z1 + e], [x1, y, z1 + e], [x1, y + h, c], [x0 - e, y + h, c]); nel(m, [x1, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, y + h, c], [x1, y + h, c]); kolm(ots, [x0, y, z0], [x0, y, z1], [x0, y + h, c]); }
      else { const c = (x0 + x1) / 2; nel(m, [x1 + e, y, z1], [x1 + e, y, z0 - e], [c, y + h, z0 - e], [c, y + h, z1]); nel(m, [x0 - e, y, z0 - e], [x0 - e, y, z1], [c, y + h, z1], [c, y + h, z0 - e]); kolm(ots, [x1, y, z0], [x0, y, z0], [c, y + h, z0]); }
    };
    return { kolm, nel, sein, plokk, lapp, nurk, tahk, kaas, viil, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const AP = Math.cos(PI / 8);
  const kere = (P, lahe) => {
    const M = lahe ? KIVI : HL;
    P.tahk(M, 8.8, 8.8, -1, 6); P.tahk(PU, DR, DR, 5.95, 6.25); P.kaas(PU, DR, 6.25); P.kaas(TP, DR, 5.95, 1);
    P.tahk(VA, RO, 4.3, 6.25, 15.2); P.tahk(TU, 4.7, 4.9, 15.2, 16.2); P.tahk(KO, 4.9, 3.6, 16.2, 17.8); P.tahk(KO, 3.6, 1.6, 17.8, 19); P.tahk(KO, 1.6, 0, 19, 19.6); P.kaas(TP, 4.7, 15.2, 1);
    P.plokk(M, -15.7, -1, -3.2, -3, 3.4, 8.6, null); P.viil(KT, -15.7, -3.2, -3, 8.6, 3.4, 2.3, 'x', M);
    P.plokk(M, -4, -1, -16.3, 6.5, 3.4, -5, null); P.viil(KT, -4, -16.3, 6.5, -5, 3.4, 2.3, 'z', M);
    if (!lahe) return;
    for (let i = 0; i < 8; i++) { const b = P.nurk(DR - .1, i, 6.25), c = P.nurk(DR - .1, i - 1, 6.25); for (let k = 0; k < 4; k++) { const px = c[0] + (b[0] - c[0]) * k / 4, pz = c[2] + (b[2] - c[2]) * k / 4; P.plokk(TP, px - .06, 6.25, pz - .06, px + .06, 7.3, pz + .06, null); } for (const [y0, y1] of [[7.3, 7.42], [6.75, 6.83]]) { P.sein(TP, c[0], c[2], b[0], b[2], y0, y1); P.sein(TP, b[0], b[2], c[0], c[2], y0, y1); } }
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, s = Math.sin(a), c = Math.cos(a), at = r => [CX + s * r, CZ + c * r];
      { const [x, z] = P.nurk(8.8, i, 0).filter((v, k) => k != 1), [X, Z] = [P.nurk(DR - .15, i, 0)[0], P.nurk(DR - .15, i, 0)[2]]; P.nel(TP, [x, 4.3, z], [X, 5.95, Z], [X, 5.6, Z], [x, 3.9, z]); P.nel(TP, [x, 3.9, z], [X, 5.6, Z], [X, 5.95, Z], [x, 4.3, z]); }
      if (i && i != 2 && i != 6 && i != 5) { const [x, z] = at(8.8 * AP); P.lapp(C.aken, x, 1.5, z, a, 1.3, 1.8, .06); }
      for (const [y, r] of [[8.2, 5.8], [11.8, 5.05]]) if (i % 2 == (y > 9 ? 1 : 0)) { const [x, z] = at(r * AP + .02); P.lapp(C.aken, x, y, z, a, .9, 1.3, .12); }
    }
    for (const x of [-13, -9.5, -6]) { P.lapp(C.aken, x, 1, 8.6, 0, 1.3, 1.7); P.lapp(C.aken, x, 1, -3.2, PI, 1.3, 1.7); }
    for (const z of [-13.5, -9]) { P.lapp(C.aken, -4, 1, z, -H2, 1.3, 1.7); P.lapp(C.aken, 6.5, 1, z, H2, 1.3, 1.7); }
  };
  const tiivad = (K, lahe) => {
    const g = new T.Group(); g.position.set(CX, 15.6, CZ + 9.2); const kast = (w, h, d, c, x, y, a) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)), q = new T.Group(); q.rotation.z = a; m.position.set(x, y, 0); q.add(m); g.add(q); };
    for (let i = 0; i < 4; i++) { const a = i * H2 + PI / 4; kast(.28, 10.4, .2, TP, 0, 5.2, a); if (!lahe) { kast(1.7, 8, .05, 0xb8a888, .9, 6, a); continue; } for (const x of [.95, 1.75]) kast(.09, 8.2, .08, PU, x, 6, a); for (let k = 0; k < 11; k++) kast(1.8, .09, .07, PU, .9, 2 + k * .8, a); }
    const v = new T.Mesh(new T.BoxGeometry(.7, .7, 6), K.mat(TP)); v.position.set(CX, 15.6, CZ + 6.4); K.g.add(v);
    K.lahti(g); K.g.add(g); return g;
  };

  Koht({
    id: 'adavere_tuulik', nimi: 'Adavere tuulik', x: 66670.5, z: 77615.1, a: 2.356, r: 30, kaugus: 800, etak: [266591], takso: [66691, 77586, 0.94],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o; kere(P, 1);
      const Z = CZ + 8.8 * AP;
      P.lapp(C.uks, CX, 0, Z, 0, 2.4, 3.3, .08); P.lapp(C.silt, CX, 3.45, Z, 0, 5.2, 1, .1); P.lapp(C.korts, -9.5, 2.85, 8.6, 0, 4, .65, .5);
      const RX = CX + 8.8 * AP; P.lapp(C.uks, RX, 0, CZ, H2, 1.8, 2.8, .08); P.lapp(C.rodu, RX, 2.9, CZ, H2, 2, .6, .1);
      const lapp = tiivad(K, 1); let hoog = 0; K.tick(dt => { hoog = Math.max(0, hoog - dt * .15); lapp.rotation.z += dt * (.25 + hoog); });
      const tk = (x0, z0, x1, z1, h = 6) => K.takista(x0, -2, z0, x1, h, z1);
      tk(CX - 8.1, CZ - 3.4, CX + 8.1, CZ + 3.4); tk(CX - 3.4, CZ - 8.1, CX + 3.4, CZ + 8.1); for (const s of [-1, 1]) for (const t of [-1, 1]) K.kastR(CX + s * 4, CZ + t * 4, H2 / 2, 2.4, 2.4, -2, 6, null);
      tk(-15.7, -3.2, -3, 8.6); tk(-4, -16.3, 6.5, -5);
      for (const x of [-11.5, -6.5]) { K.asi('laud', x, 12, 0, {}); for (const s of [-1, 1]) { K.asi('pink', x, 12 + s * .85, s > 0 ? PI : 0, { w: 1.5 }); K.iste(x, 12 + s * .8, s > 0 ? PI : 0, { h: .45 }); } }
      { const m = K.mesh(new T.CylinderGeometry(1, 1, .4, 14), K.mat(0x8a857a), 11.5, 1, 11); m.rotation.set(H2 - .2, 0, 0); K.mesh(new T.CylinderGeometry(.18, .18, .42, 8), K.mat(0x3a3630), 11.5, 1, 11).rotation.set(H2 - .2, 0, 0); K.takista(10.5, -1, 10.6, 12.5, 2, 11.5); }
      for (const x of [8.5, 11.1]) P.plokk(TP, x - .08, -.5, 16, x + .08, 2.6, 16.16); P.plokk(TP, 8.3, 1.5, 15.96, 11.3, 2.5, 16.2); P.lapp(C.praad, 9.8, 1.6, 16.2, 0, 2.8, .8, .02); K.takista(8.3, -1, 15.9, 11.3, 2.6, 16.25);
      P.lopp();
      const mees = K.inimene({ x: -9, z: 12, a: H2, nimi: 'rekkamees Tõnu', pose: 'seisab', jutt: ['Tartusse veel 40 kilti. enne söön', 'seljanka on siin püha', 'rekka ootab, mina mitte', 'tuulik keerleb, järelikult lahti'], look: { top: 0xd86a20, hair: 0x6a5a4a, age: 48 } });
      K.tegu({ id: 'kivi', x: 11.5, z: 12.6, r: 1.5, label: 'Lükka veskikivi', fn: () => { const g = G(), n = o.kivi = (o.kivi || 0) + 1; g.fx?.('hit'); g.say(g.P, ['ei liigu', 'ikka ei liigu', 'selg ütles naks'][(n - 1) % 3], 2.4); if (n == 3) { g.say(mees, 'jäta, see on raskem kui ämm', 2.6); g.add(40, 'ei liigutanud veskikivi'); } } });
      K.tegu({ id: 'tuul', x: 0, z: 14, r: 2.5, label: 'Puhu tiibadesse', fn: () => { const g = G(), n = o.tuul = (o.tuul || 0) + 1; hoog = Math.min(1, hoog + .4); g.fx?.('swing'); g.say(g.P, ['PFFFFF', 'näed, läks kiiremaks', 'mul hakkas pea ringi käima'][(n - 1) % 3], 2.4); if (n == 2) g.add(50, 'puhusid tuulikule hoo sisse'); } });
      K.uks(CX, Z, 0, { to: 'korts', label: 'Astu kõrtsi', w: 2.4 }); K.uks(RX, CZ, H2, { to: 'rodu', label: 'Roni rõdule', w: 1.8 });
    },
    kauge(K) { World.ground(66670.5, 77615.1); const P = Pliiats(K); kere(P, 0); P.lopp(); tiivad(K, 0); },
    sees: {
      korts: { h: 4, valgus: { taevas: 0xffe8c0, maa: 0x5a4432, jou: .9 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, X0 = -15.3, X1 = 9.4, Z0 = -2.6, Z1 = 8.2, H = 3.3;
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 12; i++) { const z = Z0 + i * (Z1 - Z0) / 12, b = z + (Z1 - Z0) / 12; P.nel(i % 2 ? 0x6e4a30 : 0x66442c, [X0, 0, b], [X1, 0, b], [X1, 0, z], [X0, 0, z]); }
        for (const [a, b, c, d] of [[X0, Z1, X0, Z0], [X1, Z0, X1, Z1], [X0, Z0, X1, Z0], [X1, Z1, X0, Z1]]) { P.sein(KIVI, a, b, c, d, 0, 1.3); P.sein(0xe4d8bc, a, b, c, d, 1.3, H); }
        P.nel(0xa88a60, [X0, H, Z0], [X1, H, Z0], [X1, H, Z1], [X0, H, Z1]); for (let x = -12; x < 8; x += 3.6) P.plokk(TP, x, H - .24, Z0, x + .26, H - .01, Z1, null);
        const tk = (x0, z0, x1, z1) => K.takista(x0, -1, z0, x1, 5, z1); tk(X0 - .4, Z0, X0, Z1); tk(X1, Z0, X1 + .4, Z1); tk(X0, Z0 - .4, X1, Z0); tk(X0, Z1, X1, Z1 + .4);
        P.lapp(C.uks, CX, 0, Z1, PI, 2.2, 2.9); for (const x of [-12, -7, -2]) P.lapp(C.aken, x, 1.2, Z1, PI, 1.4, 1.6); P.lapp(C.aken, X0, 1.2, 4.5, H2, 1.4, 1.6);
        for (const x of [-11, -8.8]) P.lapp(C.pilt, x, 1.5, Z0, 0, .85, 1.15); P.lapp(C.praad, 1.5, 2.45, Z0, 0, 2.8, .5, .06);
        P.plokk(PU, 3.35, 0, 2.6, 3.85, H, 3.1, null); tk(3.3, 2.55, 3.9, 3.15); K.mesh(new T.CylinderGeometry(.75, .75, .28, 14), K.mat(0x8a857a), 3.6, 2.6, 2.85); K.mesh(new T.TorusGeometry(.75, .07, 5, 16), K.mat(TP), 3.6, 2.45, 2.85).rotation.x = H2;
        K.asi('baarilett', 1.5, -.7, 0, { w: 3.6 }); K.asi('pudeliriiul', 1.5, -2.35, 0, { w: 3.2 }); K.asi('olletapp', 2.5, -.75, 0, { n: 3, y: 1.1 });
        K.mesh(new T.CylinderGeometry(.24, .2, .34, 10), K.mat(0x55585c), .3, 1.3, -.65); K.mesh(new T.CylinderGeometry(.22, .22, .02, 10), K.mat(0xb8401c), .3, 1.47, -.65);
        const tadi = K.inimene({ x: 1.5, z: -1.55, a: 0, nimi: 'perenaine Sirje', pose: 'seisab', jutt: ['seljanka on kuum ja hapukoorega', 'praad on suur, kaebused väikesed', 'maantee ei lõpe, söö enne ära', 'jahu enam ei jahvata, ainult nalja'], look: { top: 0x8a2a2a, hair: 0xc8a060, age: 52, female: 1 } });
        const roog = (c, r, h) => () => { const g = new T.Group(), a = new T.Mesh(new T.CylinderGeometry(r, r * .7, h, 10), K.mat(0xe8e4d8)), b = new T.Mesh(new T.CylinderGeometry(r * .8, r * .8, .02, 10), K.mat(c)); b.position.y = h / 2; g.add(a, b); return g; };
        if (G()?.item) { G().item.adavere_seljanka = { n: 'seljanka', sook: 1, joob: 0, make: roog(0xb8401c, .1, .08) }; G().item.adavere_praad = { n: 'seapraad', sook: 1, joob: 0, make: roog(0x8a5a2a, .15, .03) }; }
        for (const [id, x, label, hind, ese, utle] of [['supp', -.2, 'Söö seljankat (4 €)', 4, 'adavere_seljanka', 'ettevaatust, keel'], ['praad', 1.2, 'Söö seapraadi (6 €)', 6, 'adavere_praad', 'kartul on tasuta. ei ole'], ['olu', 2.7, 'Võta õlu (3 €)', 3, 'beer', 'roolis ei joo. oled roolis v']]) K.tegu({ id, x, z: .5, r: .75, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(tadi, 'võlgu ei anna, veski peal ka mitte', 2.6); g.drink(ese); g.say(tadi, utle, 2.6); (o.tellis ||= {})[id] = 1; if (Object.keys(o.tellis).length == 3 && !o.koik) { o.koik = 1; g.add(120, 'sõid nagu kaugsõidujuht'); } } });
        for (const [x, z] of [[-12.5, .2], [-12.5, 5.2], [-7.5, .2], [-7.5, 5.2], [7.2, 5.4]]) { K.asi('laud', x, z, 0, {}); for (const s of [-1, 1]) { K.asi('tool', x, z + s * .95, s > 0 ? PI : 0, {}); K.iste(x, z + s * .95, s > 0 ? PI : 0, { h: .46 }); } }
        K.inimene({ x: -12.5, z: -.75, a: 0, pose: 'istub', nimi: 'bussijuht Arvo', jutt: ['kümme minutit peatust. kolmas tund', 'reisijad ootavad. las ootavad', 'kotlett oli nii suur, et panin vöö lahti'], look: { top: 0x2a4a6a, hair: 0x8a8a8a, age: 57 } });
        K.inimene({ x: 7.2, z: 6.35, a: PI, pose: 'istub', nimi: 'matkaja Kadi', jutt: ['tulin Tallinnast jala. peaaegu', 'bussiga, kui aus olla', 'siin lõhnab nagu vanaema juures'], look: { top: 0x3a7a4a, hair: 0x6a3a1a, age: 27, female: 1 } });
        P.plokk(KIVI, X1 - .7, 0, -1.6, X1, 1.5, .8, HL); P.plokk(KIVI, X1 - .45, 1.5, -1, X1, H, .2, null); P.plokk(0x1c1410, X1 - .72, .2, -.9, X1 - .7, 1, .1, null); tk(X1 - .75, -1.6, X1, .8);
        const tuli = [0, 1, 2].map(i => { const m = K.lahti(K.mesh(new T.ConeGeometry(.12, .45, 6), K.mat([0xff6a10, 0xffa020, 0xffd050][i], { emissive: [0xff5000, 0xff8000, 0xffb000][i] }), X1 - .76, .42, -.65 + i * .25)); return m; });
        let loit = 0, t = 0; K.tick(dt => { t += dt; loit = Math.max(0, loit - dt); tuli.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 5 + i * 2) * .15 + loit * .25); });
        K.tegu({ id: 'halg', x: X1 - 1.6, z: -.4, r: 1.1, label: 'Viska halg kaminasse', fn: () => { const g = G(), n = o.halg = (o.halg || 0) + 1; loit = 4; g.fx?.('hit'); g.say(tadi, ['aitäh, nüüd on soe', 'ära tervet riita pane', 'sa oled nüüd kütja'][(n - 1) % 3], 2.4); if (n == 3) g.add(40, 'kütsid kõrtsi soojaks'); } });
        K.asi('jukebox', -14.7, 2.7, H2, {}); K.tegu({ id: 'muss', x: -13.9, z: 2.7, r: .9, label: 'Pane lugu (1 €)', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'vaikus on tasuta', 2); g.fx?.('choir'); g.say(g.P, K.pick(['maanteelaul. kõik ümisevad', 'akordion. jalg hakkas käima', 'sama lugu mis raadios']), 2.6); if (!o.muss) { o.muss = 1; g.add(30, 'panid kõrtsis loo'); } } });
        for (const [x, z] of [[-10, 3], [-1, 3], [6.5, 2]]) K.valgus(x, H - .4, z, 0xffc880, 7, 11);
        P.lopp(); K.uks(CX, Z1, PI, { to: null, label: 'Mine õue', w: 2.2 });
      } },
      rodu: { h: 3, valis: true, auk: false, valgus: { taevas: 0xeaf0ff, maa: 0x8a8070 }, tee(K) {
        const G = () => K.G, o = K.o, y = 6.26, R1 = (DR - .15) * AP, sees = (x, z) => { const dx = Math.abs(x - CX), dz = Math.abs(z - CZ); return Math.max(dx, dz, (dx + dz) / Math.SQRT2) <= R1 + .25 ? y : -1e9; };
        K.pind(CX - DR, CZ - DR, CX + DR, CZ + DR, sees);
        K.ring(CX, CZ, RO + .1, y - 1, y + 3);
        pildid(K); const P = Pliiats(K); kere(P, 1); P.lapp(C.uks, CX + RO * AP, y, CZ, H2, 1.3, 2.3, .06); P.lopp(); const lapp = tiivad(K, 1); K.tick(dt => lapp.rotation.z += dt * .25);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.kastR(CX + Math.sin(a) * (R1 + .1), CZ + Math.cos(a) * (R1 + .1), a, R1 * Math.tan(PI / 8) + .15, .12, y - 1, y + 2, null); }
        const vaata = (id, a, label, read, p, tegi) => K.tegu({ id, x: CX + Math.sin(a) * 8, z: CZ + Math.cos(a) * 8, y, r: 1.3, label, fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; g.say(g.P, read[(n - 1) % read.length], 3); if (n == 1) g.add(p, tegi); } });
        vaata('maantee', 0, 'Loe autosid', ['üks rekka. teine rekka', 'keegi möödub pidevjoonel', 'punane Opel! ei, lihtsalt rooste'], 30, 'lugesid maanteel autosid');
        vaata('pold', PI, 'Vaata põlde', ['põld, põld, mets, põld', 'Põltsamaa poole on ka põld', 'üks toonekurg. või kilekott'], 30, 'vaatasid Kesk-Eestit ülevalt');
        vaata('tiib', -H2 * .5, 'Lehvita rekkale', ['lasi signaali', 'ei näinud. häbi', 'lehvitas vastu kahe käega. roolita'], 40, 'lehvitasid rekkamehele');
        K.asi('tugitool', CX - 7.6, CZ, H2, { y }); K.iste(CX - 7.6, CZ, H2, { h: .42, y });
        K.inimene({ x: CX - 5.5, z: CZ + 5.5, y, a: -H2 / 2, nimi: 'mölder Juhan', pose: 'seisab', jutt: ['tiib käib, pea alla', 'tuul on tasuta, remont mitte', 'kuus korrust. põlved teavad', 'vanasti jahvatas, nüüd poseerib'], look: { top: 0xd8d0c0, hair: 0xe0e0e0, age: 73 } });
        K.uks(CX + RO * AP, CZ, H2, { to: null, label: 'Mine alla', w: 1.3, y });
      } }
    }
  });
}
