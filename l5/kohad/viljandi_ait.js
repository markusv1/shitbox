// Pärimusmuusika Ait in Viljandi: the old stone granary under a red tile roof by the castle hills, turned folk music hall, with a concert one can dance to. Frame: the middle of the house, +z out of the long front with the door (north-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, DX = 10.7;
  let MK;
  const korda = m => { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.needsUpdate = true; return m; };
  const kivi = K => MK ||= korda(K.tex(512, 512, g => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#c9bfae'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = -r() * 40; x < 512;) { const w = 30 + r() * 50, v = 130 + r() * 70 | 0; g.fillStyle = r() < .12 ? `rgb(${150 + r() * 40 | 0},80,60)` : `rgb(${v},${v - 8},${v - 24})`; g.beginPath(); g.roundRect(x + 2, y + 2, w - 4, 28, 9); g.fill(); x += w; } }));
  Koht({
    id: 'viljandi_ait', nimi: 'Pärimusmuusika Ait', x: 51415.1, z: 117941.9, a: 2.599, r: 36, kaugus: 350, etak: [220151], takso: [51419, 117929, 1.13],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const pane = (geo, m, x, y, z, ry = 0, rx = 0) => { const q = K.mesh(geo, typeof m == 'number' ? M(m) : m, x, y, z); q.rotation.set(rx, ry, 0, 'YXZ'); return q; };
      const kast = (m, x, y, z, w, h, d, ry = 0, rx = 0) => pane(new T.BoxGeometry(w, h, d), m, x, y + h / 2, z, ry, rx);
      const KM = kivi(K), TEL = 0x9a4a36, KATUS = 0xa8432c, PU = 0x6a4326, KLAAS = 0x3a5668, VA = 0xe8e0cc, A = -2;
      const sein = (x0, z0, x1, z1, h) => { const g = new T.BoxGeometry(x1 - x0, h - A, z1 - z0), u = g.attributes.uv, d = [z1 - z0, z1 - z0, x1 - x0, x1 - x0, x1 - x0, x1 - x0]; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * d[i >> 2] / 6, u.getY(i) * ((i >> 2) == 2 || (i >> 2) == 3 ? z1 - z0 : h - A) / 6); pane(g, KM, (x0 + x1) / 2, (h + A) / 2, (z0 + z1) / 2); K.takista(x0, A - 1, z0, x1, h, z1); };
      sein(-23.7, -7.5, 22.2, 9.5, 8); sein(-11.1, -14.8, 4.1, -7.5, 6); sein(22.2, -4.5, 26.6, 4.9, 4);
      const viil = (x0, x1, z0, z1, y, h, ov = .5) => { const zc = (z0 + z1) / 2, hz = (z1 - z0) / 2 + ov, l = Math.hypot(hz, h), a = Math.atan2(h, hz); for (const s of [-1, 1]) kast(KATUS, (x0 + x1) / 2, y + h / 2 - .1, zc + s * hz / 2, x1 - x0 + .6, .2, l, 0, s * a); for (const x of [x0 + .1, x1 - .1]) { const g = new T.BufferGeometry(), e = x > (x0 + x1) / 2 ? [z1, z0] : [z0, z1]; g.setAttribute('position', new T.Float32BufferAttribute([x, y, e[0], x, y, e[1], x, y + h * (1 - ov / hz), zc], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, (z1 - z0) / 6, 0, (z1 - z0) / 12, h / 6], 2)); g.computeVertexNormals(); pane(g, KM, 0, 0, 0); } kast(TEL, (x0 + x1) / 2, y + h - .1, zc, x1 - x0 + .7, .22, .4); };
      viil(-23.7, 22.2, -7.5, 9.5, 8, 6);
      { const x0 = -11.1, x1 = 4.1, xc = (x0 + x1) / 2, hx = (x1 - x0) / 2 + .4, h = 4, a = Math.atan2(h, hx); for (const s of [-1, 1]) { const m = kast(KATUS, xc + s * hx / 2, 6 + h / 2 - .1, -10.6, Math.hypot(hx, h), .2, 9); m.rotation.z = -s * a; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x1 - .1, 6, -14.7, x0 + .1, 6, -14.7, xc, 9.7, -14.7], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2.5, 0, 1.25, .6], 2)); g.computeVertexNormals(); pane(g, KM, 0, 0, 0); }
      { const m = kast(KATUS, 24.6, 4.3, .2, 5, .2, 10); m.rotation.z = -.14; }
      const aken = (x, y, z, ry, w = 1.1, h = 1.5) => { const c = Math.cos(ry), s = Math.sin(ry), at = (u, v) => [x + u * c + v * s, z - u * s + v * c], k = (m, u, yy, v, ww, hh, d) => { const [px, pz] = at(u, v); kast(m, px, yy, pz, ww, hh, d, ry); }; k(TEL, 0, y - .12, 0, w + .36, h + .36, .1); k(KLAAS, 0, y, .04, w, h, .08); k(VA, 0, y, .08, .07, h, .04); k(VA, 0, y + h * .55, .08, w, .07, .04); k(TEL, 0, y - .2, .08, w + .5, .14, .2); };
      for (let x = -21; x <= 6; x += 3.85) { aken(x, 1.2, 9.5, 0); aken(x, 4.8, 9.5, 0); }
      for (let x = 14.6; x <= 21; x += 3.6) { aken(x, 1.2, 9.5, 0); aken(x, 4.8, 9.5, 0); } aken(DX, 4.8, 9.5, 0, 2.6, 2);
      for (let x = -20; x <= 20; x += 5) { if (x < -11.6 || x > 4.6) aken(x, 4.8, -7.5, PI); }
      for (const z of [-3, 1, 5]) { aken(-23.7, 4.8, z, -H2); aken(22.2, 5, z, H2); } aken(-23.7, 10, 1, -H2, 1, 1.3); aken(22.2, 10, 1, H2, 1, 1.3);
      for (const x of [-8, -3.5, 1]) aken(x, 2.5, -14.8, PI);
      for (const x of [-14, -2, 12]) kast(TEL, x, 12.6, 1, .9, 2.2, .9);
      { const y = maa(DX, 10.4); kast(PU, DX, y - .5, 9.53, 3.4, 3.6, .08); for (const q of [-1, 0, 1]) kast(KLAAS, DX + q * 1.02, y + .1, 9.58, .92, 2.6, .06); for (const q of [-.16, .16]) kast(0xd8b45c, DX + q, y + 1.1, 9.64, .05, .35, .05);
        kast(PU, DX, y + 3.2, 10.2, 4.2, .14, 1.5); for (const q of [-1.95, 1.95]) { kast(PU, DX + q, y - .5, 10.85, .14, 3.8, .14); K.ring(DX + q, 10.85, .12, y - 1, y + 3); }
        const s = K.silt('PÄRIMUSMUUSIKA AIT', 5.4, .55, { bg: '#2a1a10', fg: '#f0d890' }); s.position.set(DX, y + 3.75, 9.62); K.g.add(s);
        K.uks(DX, 9.5, 0, { to: 'saal', label: 'Astu aita', y }); }
      for (const x of [-16, -8, 0]) K.asi('pink', x, 11, 0, { y: maa(x, 11) });
      { const x = 5.6, z = 10.6, y = maa(x, z); kast(PU, x, y - .3, z, 1.2, 2, .1); const s = K.silt('TÄNA: SIMMAN', 1.1, .34, { bg: '#f4ece0', fg: '#8a1f24' }); s.position.set(x, y + 1.4, z + .07); K.g.add(s); const s2 = K.silt('tantsida võib', 1.1, .24, { bg: '#f4ece0', fg: '#2a1a10' }); s2.position.set(x, y + 1, z + .07); K.g.add(s2); K.takista(x - .6, y - .5, z - .06, x + .6, y + 1.7, z + .06);
        K.tegu({ id: 'afisha', x, z: z + 1, y, r: 1, label: 'Loe kuulutust', fn: () => G().say(G().P, K.pick(['simman iga õhtu. täna on iga õhtu', 'sissepääs: üks polka', 'viisakas riietus. susside keeld']), 2.8) }); }
      for (const [x, z] of [[14.5, 10.6], [15.4, 11]]) { const y = maa(x, z); pane(new T.CylinderGeometry(.42, .38, 1, 10), PU, x, y + .4, z); for (const q of [.2, .65]) pane(new T.CylinderGeometry(.44, .44, .06, 10), 0x3a3a3c, x, y + q, z); K.ring(x, z, .45, y - .5, y + 1); }
      { const y = maa(7.5, 11.5), m = K.inimene({ x: 7.5, z: 11.5, y, a: .3, nimi: 'Mihkel', pose: 'seisab', look: { top: 0x3a4a2a, hair: 0x5a3a1a, age: 29 }, jutt: ['sees on palav, väljas on lossimäed', 'astusin kolm korda varbale. ühele inimesele', 'mine sisse, nad just alustasid'] });
        K.tegu({ id: 'vile', x: 7.5, z: 12.6, y, r: 1.1, label: 'Küsi kuidas sees on', fn: () => G().say(m, K.pick(['nagu saun aga lõõtsaga', 'põrand õõtsub, järelikult hea', 'võta joogid enne kaasa. või pärast']), 2.6) }); }
    },
    sees: { saal: { tee(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), PU = 0x8a6038, TU = 0x4a3020, X0 = -10, X1 = 13, Z0 = -6, Z1 = 9, H = 5.4;
      const pane = (geo, m, x, y, z, ry = 0, rx = 0, rz = 0) => { const q = K.mesh(geo, typeof m == 'number' ? M(m) : m, x, y, z); q.rotation.set(rx, ry, rz, 'YXZ'); return q; };
      const kast = (m, x, y, z, w, h, d, ry = 0, rz = 0) => pane(new T.BoxGeometry(w, h, d), m, x, y + h / 2, z, ry, 0, rz);
      const utle = (kes, t, s = 2.6) => G().say(kes || G().P, t, s), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
      for (let z = Z0; z < Z1; z += .5) kast(Math.round(z * 2) % 2 ? 0xa87c4c : 0x9a7044, (X0 + X1) / 2, -.12, z + .25, X1 - X0, .12, .5);
      K.pind(X0, Z0, X1, Z1, 0);
      const KM = kivi(K), seina = (w, x, z, ry) => { const g = new T.PlaneGeometry(w, H), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / 6, u.getY(i) * H / 6); pane(g, KM, x, H / 2, z, ry); };
      seina(X1 - X0, 1.5, Z0, 0); seina(X1 - X0, 1.5, Z1, PI); seina(Z1 - Z0, X0, 1.5, H2); seina(Z1 - Z0, X1, 1.5, -H2);
      for (const [a, b, c, d] of [[X0 - .3, Z0 - .3, X1 + .3, Z0], [X0 - .3, Z1, X1 + .3, Z1 + .3], [X0 - .3, Z0, X0, Z1], [X1, Z0, X1 + .3, Z1]]) K.takista(a, -1, b, c, H, d);
      pane(new T.PlaneGeometry(X1 - X0, Z1 - Z0), 0x3a2a1e, 1.5, H, 1.5, 0, H2);
      for (let x = X0 + 2; x < X1; x += 4) { kast(TU, x, H - .35, 1.5, .25, .3, Z1 - Z0); for (const z of [Z0 + .12, Z1 - .12]) if (Math.abs(x - DX) > 1.6 || z < 0) { kast(TU, x, 0, z, .24, H - .3, .24); K.takista(x - .12, 0, z - .12, x + .12, H, z + .12); } }
      { kast(TU, DX, 0, Z1 - .04, 1.6, 2.5, .06); K.uks(DX, Z1, PI, { to: null, label: 'Mine õue' }); const s = K.silt('VÄLJA', .8, .22, { bg: '#1a5a2a', fg: '#ffffff' }); s.position.set(DX, 2.75, Z1 - .08); s.rotation.y = PI; K.g.add(s); }
      kast(TU, -8.3, 0, 1.5, 3.4, .45, 9); K.pind(-10, -3, -6.6, 6, .45); kast(0x8a2230, -9.93, .45, 1.5, .1, 3.6, 9);
      { const s = K.silt('AIDA SIMMAN', 5, .7, { bg: '#8a2230', fg: '#f4e0a0' }); s.position.set(-9.82, 3.4, 1.5); s.rotation.y = H2; K.g.add(s); }
      const viiul = K.inimene({ x: -7.3, z: -1.4, y: .45, a: H2, nimi: 'viiuldaja Liis', pose: 'tootab', look: { top: 0xd8d0c0, hair: 0xc8a050, age: 27, female: 1 }, jutt: ['üks keel läks, kolm on veel', 'seda lugu õpetas vanaema naabrinaine', 'kiiremini v'] });
      const loots = K.inimene({ x: -7.3, z: 1.5, y: .45, a: H2, nimi: 'lõõtsamees Tõnis', pose: 'tootab', look: { top: 0x6a2a22, hair: 0x4a3a2a, age: 52 }, jutt: ['lõõts on kopsud, mina olen lisaks', 'ma ei peatu enne kui keegi kukub', 'see on polka. kõik on polka'] });
      K.inimene({ x: -7.3, z: 4.4, y: .45, a: H2, nimi: 'kandlemängija Saima', pose: 'tootab', look: { top: 0x2a4a6a, hair: 0xe0e0e0, age: 72, female: 1 }, jutt: ['mina mängin vaikselt. keegi peab', 'kannel on vanem kui see saal', 'jalg lööb ise kaasa, ma ei vastuta'] });
      kast(0xa86a2a, -6.9, 1.5, -1.25, .12, .2, .5, .5); kast(TU, -6.85, 1.56, -.9, .05, .05, .4, .5);
      kast(0x8a2a2a, -6.9, 1.2, 1.25, .2, .45, .16); kast(0x8a2a2a, -6.9, 1.2, 1.75, .2, .45, .16); for (let k = 0; k < 5; k++) kast(k % 2 ? 0x2a2a2e : 0xd8c8a0, -6.9, 1.22, 1.36 + k * .07, .18, .41, .07);
      kast(TU, -6.95, .45, 4.4, .7, .7, .9); kast(0xc8a060, -6.95, 1.15, 4.4, .6, .08, 1); for (let k = 0; k < 5; k++) kast(0xe8e8e8, -7.15 + k * .11, 1.232, 4.4, .012, .012, .8);
      K.takista(-10, 0, -3, -6.6, 2, 6);
      for (let i = 0; i < 36; i++) pane(new T.SphereGeometry(.07, 6, 4), new T.MeshBasicMaterial({ color: [0xffd890, 0xff9060, 0xfff0c0][i % 3] }), X0 + 1 + (i % 12) * 1.9, H - .7 - Math.sin((i % 12) / 11 * PI) * .35, -3 + (i / 12 | 0) * 4.5);
      K.valgus(-6, 3.6, 1.5, 0xffc080, 8, 14); K.valgus(3, 4, 1.5, 0xffd8a0, 9, 18); K.valgus(10, 3.5, -2, 0xffd0a0, 5, 10);
      const noot = [...Array(8)].map((_, i) => { const q = new T.Group(), m = new T.MeshBasicMaterial({ color: [0xffd040, 0xff6080, 0x60d0ff, 0x90e060][i % 4] }), a = new T.Mesh(new T.SphereGeometry(.08, 6, 4).scale(1.2, .9, .5), m), b = new T.Mesh(new T.BoxGeometry(.025, .3, .025), m); b.position.set(.08, .15, 0); q.add(a, b); K.g.add(q); K.lahti(q); return q; });
      K.tick((dt, t) => noot.forEach((q, i) => { const f = (t * .25 + i / 8) % 1; q.position.set(-7.2 + f * 2 + Math.sin(f * 9 + i) * .3, 2 + f * 2.6, -1.5 + (i % 4) * 2); q.rotation.y = H2; q.scale.setScalar(1 - f * .5); }));
      const tantsija = (x, z, a, nimi, look, jutt) => K.inimene({ x, z, a, nimi, pose: 'tantsib', look, jutt });
      tantsija(-3, -1.5, .8, 'Ene', { top: 0xc04050, hair: 0x8a5a2a, age: 46, female: 1 }, ['mu mees istub. ma ei istu', 'astu kaasa või astu eest', 'kolmas paar susse sel suvel']);
      tantsija(-2.2, -.6, -2.3, 'Toomas', { top: 0x3a6a4a, hair: 0x6a6a6a, age: 55 }, ['ma tegelikult ei oska', 'põlv ütles ei, lõõts ütles jah', 'vasak. teine vasak']);
      tantsija(-3.5, 4.5, 2, 'Rasmus', { top: 0xe0c040, hair: 0x3a2a1a, age: 22 }, ['see on mu oma samm', 'tulin linna ühe õlle pärast. kolm päeva tagasi', 'HEI']);
      let tants = null;
      const lopeta = () => { const g = G(), u = tants.sc.out; if (g.P.sc === tants.sc) g.P.sc = null; g.P.p.set(u[0], u[1] + .05, u[2]); tants = null; };
      const alusta = kiire => { const g = G(), q = g.koht(K, 1, 1.5, 0, 0); tants = { t: 0, kiire, sc: { x: q.x, y: q.y, z: q.z, face: q.face, cam: [g.cv?.yaw ?? 0, .35, 4.5], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { const s = Math.sin(t * 8 * kiire); m.legL.rotation.x = s * .55; m.legR.rotation.x = -s * .55; m.armL.rotation.set(-1.3 + s * .2, 0, .4); m.armR.rotation.set(-1.3 - s * .2, 0, -.4); } } }; g.P.sc = tants.sc; g.fx?.('accordion'); };
      K.tick(dt => { if (!tants) return; const g = G(); if (g.P.sc !== tants.sc) { tants = null; return; } tants.t += dt; const a = tants.t * .8 * tants.kiire, q = g.koht(K, 1 + Math.sin(a) * 3, 1.5 + Math.cos(a) * 3, a + H2 + tants.t * 3 * tants.kiire, 0); Object.assign(tants.sc, { x: q.x, y: q.y + Math.abs(Math.sin(tants.t * 8 * tants.kiire)) * .1, z: q.z, face: q.face });
        if (tants.t % 3.7 < dt) g.fx?.('accordion'); if (tants.t > 8 && !tants.p) { tants.p = 1; punkt(tants.kiire > 1 ? 'kiire' : 'polka', tants.kiire > 1 ? 150 : 90, tants.kiire > 1 ? 'pidasid kiire polka vastu' : 'tantsisid aidas polkat'); } });
      tegu('polka', 1, 1.5, 'Tantsi polkat', () => { alusta(1); utle(0, K.pick(['nüüd läheb', 'hoidke eest', 'üks kaks üks kaks'])); }, 2.6);
      tegu('kiire', 1, 5.5, 'Tantsi kiiret lugu', () => { alusta(1.7); utle(loots, 'SINA KÜSISID'); }, 1.4);
      K.tegu({ id: 'aitab', sc: 1, x: 1, z: 1.5, r: 6, on: () => !!tants && G().P.sc === tants.sc, label: 'Jää seisma', fn: () => { lopeta(); utle(0, K.pick(['pea käib ringi', 'ma vajan vett. või õlut', 'põrand liigub veel'])); } });
      tegu('lugu', -5.6, 1.5, 'Telli lugu', () => { const g = G(), n = o.lugu = (o.lugu || 0) + 1; g.fx?.('accordion'); utle([loots, viiul][n % 2], ['see on vana lugu. vanem kui sina', 'seda ma ei tea, mängin teise', 'kolmas kord sama. olgu', 'viimane lugu. nagu eelmised neli'][(n - 1) % 4]); punkt('lugu', 30, 'tellisid loo'); });
      tegu('plaks', -5.6, -2, 'Plaksuta kaasa', () => { const g = G(); g.cheer?.(g.P); utle(0, K.pick(['HEI', 'takti mööda. peaaegu', 'veel veel'])); punkt('plaks', 20, 'plaksutasid bändile'); });
      kast(TU, 8, 0, -4, 4, 1.05, .7); kast(0xd8c8a0, 8, 1.05, -4, 4.2, .08, .85); K.takista(5.9, 0, -4.4, 10.1, 1.15, -3.6);
      kast(PU, 8, 1.9, -5.85, 4, .08, .3); for (let k = 0; k < 12; k++) pane(new T.CylinderGeometry(.07, .08, .3, 7), [0x6a4a1a, 0x2a5a2a, 0xa86a20][k % 3], 6.3 + k * .31, 2.13, -5.85);
      for (const x of [6.6, 7.4]) { pane(new T.CylinderGeometry(.3, .3, .6, 10), PU, x, 1.43, -4.05, 0, H2); }
      const baar = K.inimene({ x: 9, z: -5, a: 0, nimi: 'Piret', pose: 'tootab', look: { top: 0x2a2a30, hair: 0x2a1a10, age: 34, female: 1 }, jutt: ['kali on oma pruulitud, ära küsi kes', 'tantsijale vesi tasuta', 'klaas tagasi, muidu lähed lõõtsa mängima'] });
      tegu('kali', 7, -2.9, 'Joo kalja (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return utle(baar, 'vett saab tasuta'); g.fx?.('gulp'); utle(0, K.pick(['nagu vanaema keldris', 'mullid ninas', 'jalad saavad jõudu'])); punkt('kali', 30, 'jõid aidas kalja'); }, 1);
      tegu('vesi', 8.6, -2.9, 'Joo vett', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); utle(baar, 'tubli. enne polkat teine ka'); }, 1);
      for (const x of [-4, 0, 4]) { kast(PU, x, .4, 8.4, 2.4, .08, .45); for (const q of [-1, 1]) kast(TU, x + q, 0, 8.4, .12, .4, .4); K.takista(x - 1.2, 0, 8.18, x + 1.2, .48, 8.62); K.iste(x, 8.4, PI, { h: .48 }); }
      kast(PU, 10, .72, 2.5, 1.6, .08, 1); kast(TU, 10, 0, 2.5, .2, .72, .2); K.takista(9.2, 0, 2, 10.8, .8, 3);
      for (const q of [-1, 1]) { kast(PU, 10, .4, 2.5 + q * .95, 1.6, .08, .4); kast(TU, 10, 0, 2.5 + q * .95, .15, .4, .3); K.takista(9.2, 0, 2.3 + q * .95, 10.8, .48, 2.7 + q * .95); K.iste(10, 2.5 + q * .95, q > 0 ? PI : 0, { h: .48 }); }
      const vana = K.inimene({ x: 11.2, z: 2.5, a: -H2, nimi: 'vana Juhan', pose: 'seisab', look: { top: 0x5a5a4a, hair: 0xf0f0f0, age: 81 }, jutt: ['mina tantsisin siin kui see veel vilja täis oli', 'noored tallavad valesti', 'istu maha, sa higistad mu peale'] });
      tegu('juttu', 11.2, 3.9, 'Kuula vanameest', () => utle(vana, K.pick(['aidas hoiti vilja. nüüd hoitakse lugusid', 'hiired läksid ära kui lõõts tuli', 'mu naine leidis mu siit. kaks korda']), 3), 1.1);
    } } }, tapp: []
  });
}
