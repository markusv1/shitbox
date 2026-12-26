// Tartu vana tähetorn (1810) on the eastern knob of Toomemägi: white classical house with two low wings, a round tower with a railed gallery and a turning white dome; inside the instrument hall and the dome room with the big old refractor one can look through. Frame: the middle of the tower, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf1eee4, KR = 0xfbf9f2, KATUS = 0x76847f, MU = 0x2e3034, PU = 0x5a3a22, KU = 0xc9a03a, HALL = 0x8e8a82;
  let AT;
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 64, 112), uks: cell(64, 0, 80, 128), silt: cell(144, 0, 368, 44), kaart: cell(144, 48, 128, 128), kell: cell(272, 48, 64, 128), silt2: cell(336, 48, 176, 40), kuu: cell(0, 256, 160, 160), saturn: cell(160, 256, 160, 160), opel: cell(320, 256, 160, 160) };
  const pildid = K => {
    if (AT) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    AT = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, a, b = a) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512); F('#f7f4ea', 0, 0, 64, 112); F('#3f5568', 7, 7, 50, 98); F('#62798a', 9, 9, 22, 30); F('#f7f4ea', 30, 7, 4, 98); F('#f7f4ea', 7, 38, 50, 4); F('#f7f4ea', 7, 72, 50, 4);
      F('#6a4a30', 64, 0, 80, 128); F('#3a2616', 103, 0, 2, 128); for (const x of [71, 109]) for (const y of [8, 48, 90]) F('#7d5a3c', x, y, 28, 32); F('#d8b354', 97, 66, 4, 8); F('#d8b354', 108, 66, 4, 8);
      F('#f7f4ea', 144, 0, 368, 44); t('TÄHETORN', 328, 23, 340, 30, '#2a2a30');
      F('#1c2a4a', 144, 48, 128, 128); g.strokeStyle = '#d8c080'; g.lineWidth = 1.5; for (const q of [20, 40, 58]) { g.beginPath(); g.arc(208, 112, q, 0, 7); g.stroke(); } for (let i = 0; i < 70; i++) O('#fff6d0', 150 + r() * 116, 54 + r() * 116, .6 + r() * 1.6); g.beginPath(); for (const [x, y] of [[164, 80], [182, 86], [196, 96], [210, 100], [214, 120], [238, 124], [242, 102], [210, 100]]) g.lineTo(x, y); g.stroke();
      F('#5a3a22', 272, 48, 64, 128); O('#f4efe0', 304, 78, 24); g.strokeStyle = '#222'; g.lineWidth = 2; g.beginPath(); g.moveTo(304, 62); g.lineTo(304, 78); g.lineTo(316, 84); g.stroke(); F('#22140a', 290, 110, 28, 56); F('#d8ac3c', 302, 112, 4, 36); O('#d8ac3c', 304, 150, 9);
      F('#f7f4ea', 336, 48, 176, 40); t('ÄRA NÄPI LÄÄTSE', 424, 69, 164, 18, '#7a2a24');
      for (const x of [0, 160, 320]) { F('#02030a', x, 256, 160, 160); for (let i = 0; i < 40; i++) O('#dfe6ff', x + r() * 160, 256 + r() * 160, .5 + r()); }
      O('#d6d3c8', 80, 336, 66); for (let i = 0; i < 26; i++) { const a = r() * 7, q = Math.sqrt(r()) * 52; O(r() < .5 ? '#aaa79c' : '#bfbcb0', 80 + Math.cos(a) * q, 336 + Math.sin(a) * q, 3 + r() * 11); }
      g.strokeStyle = '#c9a86a'; g.lineWidth = 9; g.beginPath(); g.ellipse(240, 336, 70, 20, -.3, 0, 7); g.stroke(); O('#e6c98c', 240, 336, 36); F('#c9a060', 206, 326, 68, 6); F('#b88a50', 208, 344, 62, 5); g.strokeStyle = '#d8ba7c'; g.lineWidth = 9; g.beginPath(); g.ellipse(240, 336, 70, 20, -.3, 0, PI); g.stroke();
      O('#d6d3c8', 400, 480, 130); g.save(); g.beginPath(); g.rect(320, 256, 160, 160); g.clip(); O('#d6d3c8', 400, 470, 120); F('#8e2f28', 362, 334, 76, 24); F('#8e2f28', 378, 316, 40, 20); F('#9fc4d8', 382, 320, 32, 14); O('#111', 378, 360, 11); O('#111', 424, 360, 11); O('#888', 378, 360, 4); O('#888', 424, 360, 4); t('?!', 450, 300, 40, 30, '#ffd060'); g.restore();
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .12;
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const plaat = (P, m, u, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const aken = (P, x, y, z, a, w, h) => { plaat(P, KR, undefined, x, y - .2, z, a, w + .4, h + .35, .03); plaat(P, KR, undefined, x, y + h + .25, z, a, w + .6, .16, .08); plaat(P, AT, C.aken, x, y, z, a, w, h, .07); };
  const OUT = [[-16.8, 5.3], [-16.8, -5.2], [-4.2, -5.4], [-4.2, -9], [4.2, -9], [4.2, -6.4], [16.5, -6.4], [16.7, 4.4], [4.4, 4.5], [4.5, 9.6], [-4.2, 9.7], [-4.2, 5.2]];
  const maja = (P, lahe) => {
    for (const [x0, z0, x1, z1, h] of [[-16.8, -5.3, -4.2, 5.3, 5.4], [4.2, -6.4, 16.6, 4.4, 5.4], [-4.2, -9, 4.3, 9.7, 8.4]]) {
      for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) P.nel(VALGE, [a[0], -3, a[1]], [b[0], -3, b[1]], [b[0], h, b[1]], [a[0], h, a[1]]);
      P.kast(KR, x0 - .25, h - .35, z0 - .25, x1 + .25, h, z1 + .25);
      const cz = (z0 + z1) / 2, cx = (x0 + x1) / 2, H = h + 1.5, k = h > 6;
      const r0 = k ? [cx, H, z0 + 4] : [x0 + 3, H, cz], r1 = k ? [cx, H, z1 - 4] : [x1 - 3, H, cz];
      if (k) { P.kolm(KATUS, [x0, h, z1], [x1, h, z1], r1); P.kolm(KATUS, [x1, h, z0], [x0, h, z0], r0); P.nel(KATUS, [x1, h, z1], [x1, h, z0], r0, r1); P.nel(KATUS, [x0, h, z0], [x0, h, z1], r1, r0); }
      else { P.kolm(KATUS, [x1, h, z1], [x1, h, z0], r1); P.kolm(KATUS, [x0, h, z0], [x0, h, z1], r0); P.nel(KATUS, [x0, h, z1], [x1, h, z1], r1, r0); P.nel(KATUS, [x1, h, z0], [x0, h, z0], r0, r1); if (lahe) { const m = cx + (cx < 0 ? -1.5 : 1.5); P.kast(MU, m - .28, h + .1, cz - 2.6, m + .28, H + .12, cz + 2.6); } }
    }
    P.toru(VALGE, 0, 8.4, 0, 4.1, 4.1, 4.6, 16); P.toru(KR, 0, 13, 0, 4.9, 4.9, .35, 16);
    if (!lahe) { P.toru(KR, 0, 13.35, 0, 3.7, 3, 2, 12); P.toru(KR, 0, 15.35, 0, 3, 0, 2, 12); return; }
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; aken(P, Math.sin(a) * 4.06, 10, Math.cos(a) * 4.06, a, .8, 1.7); }
    for (let i = 0; i < 32; i++) { const a = i / 32 * PI * 2; P.kast(MU, Math.sin(a) * 4.7 - .03, 13.35, Math.cos(a) * 4.7 - .03, Math.sin(a) * 4.7 + .03, 14.3, Math.cos(a) * 4.7 + .03); }
    P.toru(MU, 0, 14.3, 0, 4.73, 4.73, .09, 32);
    for (const x of [-14.2, -10.6, -7]) { for (const [z, a] of [[5.3, 0], [-5.33, PI]]) aken(P, x, 1.3, z, a, 1.3, 2.5); }
    for (const x of [7, 10.4, 13.8]) { aken(P, x, 1.3, 4.45, 0, 1.3, 2.5); aken(P, x, 1.3, -6.4, PI, 1.3, 2.5); }
    for (const y of [1.3, 5]) for (const x of [-2.3, 0, 2.3]) { aken(P, x, y, 9.7, 0, 1.2, 2.3); aken(P, x, y, -9, PI, 1.2, 2.3); }
    for (const z of [-2.8, 0, 2.8]) aken(P, -16.8, 1.3, z, -H2, 1.3, 2.5);
    for (const z of [-3.6, 1.6]) aken(P, 16.65, 1.3, z, H2, 1.3, 2.5);
    plaat(P, KR, undefined, -8.8, -.7, 5.3, 0, 1.9, 4.2, .04); plaat(P, AT, C.uks, -8.8, -.6, 5.3, 0, 1.5, 3.4, .09); plaat(P, AT, C.silt, -8.8, 4, 5.3, 0, 3.6, .44, .1); P.kolm(KR, [-10.6, 4.5, 5.5], [-7, 4.5, 5.5], [-8.8, 5.25, 5.5]);
  };
  const kuppel = (K, sisse) => {
    const g = new T.Group(), R = sisse ? 4.9 : 3.8, mat = sisse ? K.mat(0xd9d4c6, { side: T.BackSide, emissive: 0x2a2824 }) : K.mat(0xf8f8f4, { emissive: 0x24262a }), osa = (geo, m) => { const q = K.mesh(geo, m, 0, 0, 0); g.add(q); return q; };
    osa(new T.SphereGeometry(R, 20, 8, 0, PI * 2, 0, H2), mat);
    osa(new T.SphereGeometry(sisse ? R - .14 : R + .05, 3, 8, H2 - .16, .32, .06, H2 - .12), K.mat(sisse ? 0x101a38 : 0x25282e, { side: sisse ? T.BackSide : T.FrontSide, emissive: sisse ? 0x0c1430 : 0 }));
    if (!sisse) osa(new T.CylinderGeometry(.05, .12, .9, 6), K.mat(KU)).position.y = R + .35;
    else { for (let i = 0; i < 8; i++) { const q = osa(new T.TorusGeometry(R - .05, .05, 4, 12, H2), K.mat(PU)); q.rotation.y = i * PI / 4 + .25; } for (let i = 0; i < 9; i++) { const a = .25 + (i % 3 - 1) * .07, h = .5 + i * .09; const st = osa(new T.SphereGeometry(.03, 4, 3), K.mat(0xfff6c0, { emissive: 0xfff0a0 })); st.position.set(-Math.sin(a - .25) * Math.cos(h) * (R - .1), Math.sin(h) * (R - .1), Math.cos(a - .25) * Math.cos(h) * (R - .1)); } }
    K.g.add(g); K.lahti(g); return g;
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'tartu_tahetorn', nimi: 'Tartu tähetorn', x: 117092.3, z: 113848, a: 0, r: 30, kaugus: 600, etak: [720542], takso: [117037.6, 113864, H2],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o; maja(P, 1);
      P.toru(HALL, -10, -.6, 9, .7, .6, 1, 10); P.toru(KU, -10, .4, 9, .14, .14, .03, 10); K.ring(-10, 9, .7, -1, .5);
      P.lopp();
      for (const [x0, z0, x1, z1, h] of [[-16.8, -5.3, -4.2, 5.3, 6.5], [4.2, -6.4, 16.6, 4.4, 6.5], [-4.2, -9, 4.3, 9.7, 12]]) K.takista(x0, -4, z0, x1, h, z1);
      const g = kuppel(K, false); g.position.set(0, 13.35, 0); g.rotation.y = o.kuppel || .4;
      K.tick(dt => { const t = o.kuppel || .4; if (Math.abs(g.rotation.y - t) > .01) g.rotation.y += (t - g.rotation.y) * Math.min(1, dt); });
      K.uks(-8.8, 5.4, 0, { to: 'saal', label: 'Astu tähetorni', w: 1.8 });
      K.tegu({ id: 'struve', x: -10, z: 9.8, r: 1.6, label: 'Vaata mõõdupunkti', fn: () => { K.G.say(K.G.P, K.pick(['siit mõõdeti maakera', 'väike nupp, suur töö', 'ma seisan teaduse peal']), 2.6); if (!o.punkt) { o.punkt = 1; K.G.add(40, 'leidsid mõõdupunkti'); } } });
      K.inimene({ x: -5.8, z: 11.8, y: World.ground(...K.linna(-5.8, 11.8)) - K.raam.y, a: -.5, nimi: 'üliõpilane Karl', pose: 'seisab', jutt: ['kuppel on valge, öö on must', 'mine sisse, näed Saturni', 'pilves ilmaga vaatame niisama', 'tähti loetakse öösel, mina magan'] });
    },
    kauge(K) { World.ground(117092.3, 113848); pildid(K); const P = Pliiats(K); maja(P, 0); P.lopp(); },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xfff2dc, maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn }), SE = 0xd9cfb8;
        K.pind(-16.5, -4.9, -4.6, 4.9, 0);
        for (let i = 0; i < 12; i++) P.nel(i % 2 ? 0x9a764e : 0x8d6b46, [-16.6 + i, 0, 5], [-15.6 + i, 0, 5], [-15.6 + i, 0, -5], [-16.6 + i, 0, -5]);
        P.nel(SE, [-4.6, 0, 5], [-16.6, 0, 5], [-16.6, 4.6, 5], [-4.6, 4.6, 5]); P.nel(SE, [-16.6, 0, -5], [-4.6, 0, -5], [-4.6, 4.6, -5], [-16.6, 4.6, -5]); P.nel(SE, [-16.6, 0, 5], [-16.6, 0, -5], [-16.6, 4.6, -5], [-16.6, 4.6, 5]); P.nel(SE, [-4.6, 0, -5], [-4.6, 0, 5], [-4.6, 4.6, 5], [-4.6, 4.6, -5]);
        P.nel(0xece6d6, [-16.6, 4.6, -5], [-4.6, 4.6, -5], [-4.6, 4.6, 5], [-16.6, 4.6, 5]); P.kast(0x101a38, -10.3, 4.55, -4.9, -9.7, 4.6, 4.9);
        tk(-17, -5.4, -4.2, -4.95, 5); tk(-17, 4.95, -4.2, 5.4, 5); tk(-17, -5.4, -16.55, 5.4, 5); tk(-4.55, -5.4, -4.2, 5.4, 5);
        for (const x of [-14.2, -10.6, -7]) { aken(P, x, 1.3, 5, PI, 1.2, 2.3); aken(P, x, 1.3, -5, 0, 1.2, 2.3); }
        plaat(P, AT, C.uks, -8.8, 0, 5, PI, 1.6, 3, .06); K.uks(-8.8, 4.9, PI, { to: null, label: 'Mine välja', w: 1.8 });
        plaat(P, AT, C.uks, -4.6, 0, 0, -H2, 1.8, 3, .03); plaat(P, AT, C.silt, -4.6, 3.2, 0, -H2, 3.4, .42, .04); K.uks(-4.7, 0, -H2, { to: 'torn', label: 'Roni kuplisse', w: 2 });
        plaat(P, AT, C.kaart, -4.6, 1.3, -3, -H2, 1.9, 1.9, .03); plaat(P, AT, C.kaart, -16.6, 1.3, 3, H2, 1.9, 1.9, .03); plaat(P, AT, C.kell, -4.6, .2, 3.2, -H2, 1, 2.4, .2); P.kast(PU, -4.8, 0, 2.6, -4.55, 2.7, 3.8); tk(-4.85, 2.6, -4.5, 3.8);
        for (const s of [-1, 1]) P.kast(HALL, -10 + s * .9 - .3, 0, -.45, -10 + s * .9 + .3, 1.7, .45);
        { const g = new T.Group(); g.position.set(-10, 1.8, 0); K.g.add(g); K.lahti(g); const osa = (geo, m) => { const q = K.mesh(geo, K.mat(m), 0, 0, 0); g.add(q); return q; }; osa(new T.CylinderGeometry(.16, .22, 2.4, 10), KU); osa(new T.CylinderGeometry(.06, .06, 1.9, 6), MU).rotation.z = H2; const ring = osa(new T.TorusGeometry(.55, .04, 5, 20), KU); ring.rotation.y = H2; ring.position.x = .62; g.rotation.x = .5;
          let siht = .5; K.tick(dt => { g.rotation.x += (siht - g.rotation.x) * Math.min(1, dt * 2); }); tk(-11.3, -.6, -8.7, .6, 2.4);
          tegu('meridiaan', -10, 1.4, 'Keera mõõteriista', () => { siht = siht > 0 ? -.7 : .5; heli(K, 'klirin'); G().say(G().P, K.pick(['täpselt lõunasse, umbes', 'krõks. loodetavasti nii peabki', 'mõõtsin ära: lagi on kõrgel']), 2.6); if (!o.mer) { o.mer = 1; G().add(30, 'olid hetke astronoom'); } }, 1.3); }
        for (const [x, z, m] of [[-14.6, -3.4, 0x2a3a6a], [-6.6, -3.4, 0x3f6f94]]) { P.toru(PU, x, 0, z, .4, .12, .75, 6); K.mesh(new T.SphereGeometry(.45, 14, 10), K.mat(m), x, 1.15, z); P.toru(KU, x, 1.14, z, .52, .52, .03, 14); K.ring(x, z, .55, 0, 1.7); }
        tegu('taevas', -14.6, -2.4, 'Otsi oma tähtkuju', () => G().say(G().P, K.pick(['ma olen õllekann', 'minu oma on Suur Vanker, loogiline', 'leidsin Kalevipoja saapa', 'siin pole ühtegi Opelit']), 2.6), 1.3);
        K.asi('kirjutuslaud', -13.8, 3.9, PI, { col: 0x4a2f1f }); K.iste(-13.8, 2.9, 0, { h: .47 }); K.asi('tool', -13.8, 2.9, 0, { col: 0x4a2f1f });
        tegu('paevik', -12.6, 3.3, 'Loe vaatluspäevikut', () => G().say(G().P, K.pick(['"pilves"', '"jälle pilves"', '"nägin komeeti, võis olla lamp"', '"Saturnil on rõngas, naine ei usu"']), 2.8));
        tegu('kellakas', -5.7, 3.2, 'Kuula pendlit', () => { const g = G(); heli(K, 'kell'); g.say(g.P, 'tikk. takk. täpne värk', 2.4); });
        P.lopp(); K.valgus(-10.6, 3.8, 0, 0xfff0d4, 9, 18);
        K.inimene({ x: -7.4, z: -1.8, a: -1.3, nimi: 'astronoom Virve', pose: 'seisab', jutt: ['suur toru on ülakorrusel', 'sellega mõõdeti, kui kaugel tähed on', 'katuses on pilu, sealt paistab taevas', 'öövahetus, päeval ma ei räägi'] });
      } },
      torn: { h: 9, valgus: { taevas: 0xe8ecff, maa: 0x5a5048 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = 0xe4ddca, R = 4.9, NURK = i => [Math.sin(i / 16 * PI * 2) * R, Math.cos(i / 16 * PI * 2) * R];
        K.pind(-4.8, -4.8, 4.8, 4.8, 0);
        for (let i = 0; i < 16; i++) { const [ax, az] = NURK(i), [bx, bz] = NURK(i + 1); P.kolm(i % 2 ? 0x8d6b46 : 0x977450, [0, 0, 0], [ax, 0, az], [bx, 0, bz]); P.nel(SE, [bx, 0, bz], [ax, 0, az], [ax, 2.8, az], [bx, 2.8, bz]); P.nel(PU, [bx * .99, 2.65, bz * .99], [ax * .99, 2.65, az * .99], [ax * .99, 2.85, az * .99], [bx * .99, 2.85, bz * .99]); K.ring(ax * 1.04, az * 1.04, .55, 0, 5); K.ring((ax + bx) / 2 * 1.1, (az + bz) / 2 * 1.1, .6, 0, 5); }
        const g = kuppel(K, true); g.position.y = 2.8; g.rotation.y = o.kuppel || .4;
        K.tick(dt => { const t = o.kuppel || .4; if (Math.abs(g.rotation.y - t) > .01) g.rotation.y += (t - g.rotation.y) * Math.min(1, dt); });
        plaat(P, AT, C.uks, -4.78, 0, 0, H2, 1.6, 2.5, .03); K.uks(-4.5, 0, H2, { to: 'saal', label: 'Roni alla', w: 1.8 });
        plaat(P, AT, C.silt2, 4.66, 1.6, 0, -H2, 2.2, .5, .03);
        P.toru(HALL, .8, 0, -.4, .55, .4, 1.3, 10); P.toru(PU, .8, 1.3, -.4, .3, .3, .5, 8); K.ring(.8, -.4, .8, 0, 4);
        { const t = new T.Group(); t.position.set(.8, 2.05, -.4); K.g.add(t); K.lahti(t); const osa = (geo, m, y) => { const q = K.mesh(geo, K.mat(m), 0, y, 0); t.add(q); return q; }; osa(new T.CylinderGeometry(.24, .19, 3.8, 12), 0x8a4a24, .5); osa(new T.CylinderGeometry(.27, .27, .3, 12), KU, 2.4); osa(new T.CylinderGeometry(.2, .2, .25, 12), KU, -1.45); osa(new T.CylinderGeometry(.06, .06, .5, 8), MU, -1.75); osa(new T.CylinderGeometry(.04, .04, 1.6, 6), KU, -.2).position.z = .34; t.rotation.set(-.2, 0, -.75); }
        for (let i = 0; i < 3; i++) P.kast(PU, -1.9 + i * .28, 0, -.95, -1.55 + i * .28, .5 - i * .14, .15);
        P.lopp(); K.valgus(-2, 3, 2, 0xffe6bc, 6, 12);
        const must = K.mesh(new T.BoxGeometry(12, 12, 14), new T.MeshBasicMaterial({ color: 0x000000, side: T.BackSide, fog: false }), 0, 40, 3); K.lahti(must);
        const sihid = [C.kuu, C.saturn, C.opel].map(u => { const geo = new T.CircleGeometry(1.5, 28), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (u[0][0] + u[1][0]) / 2 + p.getX(i) / 3 * (u[1][0] - u[0][0]), (u[0][1] + u[2][1]) / 2 + p.getY(i) / 3 * (u[2][1] - u[0][1])); const q = K.mesh(geo, new T.MeshBasicMaterial({ map: AT.map, fog: false }), 0, 40, 5); q.rotation.y = PI; K.lahti(q); q.visible = false; return q; });
        must.visible = false;
        const lopp = () => { const g = G(), q = g.P.sc; if (!q?.toru) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1] + .05, q.out[2]); must.visible = false; for (const s of sihid) s.visible = false; };
        const naita = n => { sihid.forEach((s, i) => s.visible = i == n); const g = G(); g.say(g.P, ['kuu on auklik nagu tee', 'Saturn! päris rõngaga', 'mis mu Opel seal teeb'][n], 3); if (n == 2 && !o.opel) { o.opel = 1; g.add(90, 'leidsid Opeli kuu pealt'); } };
        let mis = 0;
        K.tegu({ id: 'vaata', x: -1.4, z: -.4, r: 1.7, label: 'Vaata teleskoopi', fn: () => {
          const g = G(); if (g.P.sc) return; const c = g.koht(K, -1.25, -.4, H2, 0); must.visible = true; mis = 0;
          g.P.sc = { toru: 1, x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: m => { m.body && (m.body.rotation.x = .12); }, vaade: cam => { const f = K.raam || K, [X, Z] = World.linna(f, 0, 0), [X1, Z1] = World.linna(f, 0, 5); cam.position.set(X, f.y + 40, Z); cam.lookAt(X1, f.y + 40, Z1); } };
          naita(0); if (!o.vaatas) { o.vaatas = 1; g.add(60, 'vaatasid tähetornis taevast'); } } });
        K.tegu({ id: 'teine', x: -1.4, z: -.4, r: 5, sc: 1, on: () => G().P.sc?.toru, label: 'Keera teisele', fn: () => naita(mis = (mis + 1) % 3) });
        K.tegu({ id: 'aitab', x: -1.4, z: -.4, r: 5, sc: 1, on: () => G().P.sc?.toru, label: 'Lõpeta vaatamine', fn: lopp });
        K.tegu({ id: 'kuppel', x: 1.4, z: 2.6, r: 1.6, label: 'Keera kuplit', fn: () => { o.kuppel = (o.kuppel || .4) + 1.1; heli(K, 'sammud'); G().say(G().P, K.pick(['käib raskelt, aga käib', 'tähed sõidavad mööda', 'pea hakkas ringi käima']), 2.4); if (!o.keeras) { o.keeras = 1; G().add(30, 'keerasid kuplit'); } } });
        K.inimene({ x: 2.4, z: 2.6, a: -2.4, nimi: 'tudeng Mart', pose: 'seisab', jutt: ['läätse ei tohi näpuga', 'kolmas pilt on kummaline', 'ma olen siin eilsest saati'] });
      } }
    }, tapp: []
  });
}
