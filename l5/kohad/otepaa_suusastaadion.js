// Tehvandi suusastaadion (Otepää): finiši- ja stardivärav, suusarada ringiga, tribüün, määrdelaud, lasketiir märkidega ja pjedestaal. Raam: finišijoone keskpunkt, +z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 105745, Z0 = 150665;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  const VA = 0xeef2f6, SI = 0x2a6fb0, MU = 0x26282c, PN = 0xc0392b, KO = 0xe8c030, HA = 0x9aa0a6, PU = 0x9a7040, RO = 0x3f8a4a;
  const rada = u => [Math.sin(u) * 15, Math.cos(u) * 34 - 4];
  Koht({
    id: 'otepaa_suusastaadion', nimi: 'Tehvandi suusastaadion', x: X0, z: Z0, a: 0, r: 58, kaugus: 300, jata: true, takso: [105673, 150690, 2.9],
    valis(K) {
      const g = () => K.G, o = K.o, M = c => K.mat(c);
      const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const riba = (pts, w, c, lift) => { const q = [], N = pts.length, kinni = Math.hypot(pts[0][0] - pts[N - 1][0], pts[0][1] - pts[N - 1][1]) < .1, serv = i => { const [x0, z0] = pts[i ? i - 1 : kinni ? N - 2 : 0], [x1, z1] = pts[i < N - 1 ? i + 1 : kinni ? 1 : N - 1], [x, z] = pts[i], L = Math.hypot(x1 - x0, z1 - z0), nx = (z1 - z0) / L * w / 2, nz = -(x1 - x0) / L * w / 2; return [1, -1].map(k => [x + nx * k, maa(x + nx * k, z + nz * k) + lift, z + nz * k]); }; for (let i = 0; i + 1 < N; i++) { const [a, d] = serv(i), [f, e] = serv(i + 1); q.push(...a, ...f, ...e, ...a, ...e, ...d, ...a, ...e, ...f, ...a, ...d, ...e); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q, 3)); G.computeVertexNormals(); K.mesh(G, M(c)); };
      const ring = []; for (let i = 0; i <= 40; i++) ring.push(rada(i / 40 * 2 * PI));
      riba(ring, 5, VA, .15); for (const s of [-.9, .9]) riba(ring.map(([x, z]) => [x * (1 + s / 15), -4 + (z + 4) * (1 + s / 34)]), .18, 0xaab8c8, .19);
      riba([[11, 0], [19, 0]], .5, PN, .22);
      const varav = (x, z, tekst, c) => { const y = maa(x, z); for (const s of [-4, 4]) b(x + s - .25, y - .3, z - .25, x + s + .25, y + 4.6, z + .25, c, true); b(x - 4.3, y + 3.6, z - .2, x + 4.3, y + 4.8, z + .2, c); for (const [d, ry] of [[.22, 0], [-.22, PI]]) { const s = K.silt(tekst, 6.5, 1, { bg: '#ffffff', fg: '#c0392b' }); s.position.set(x, y + 4.2, z + d); s.rotation.y = ry; } };
      varav(15, 0, 'FINIŠ', PN); varav(-15, -4, 'START', SI);
      for (let i = 0; i < 24; i++) { const u = i / 24 * 2 * PI, x = Math.sin(u) * 19, z = Math.cos(u) * 39 - 4; if (x < -16 && Math.abs(z - 8) < 22) continue; const y = maa(x, z); K.mesh(K.cyl(.04, .04, 1.6, 5), M(HA), x, y + .8, z); b(x, y + 1.1, z - .02, x + .55, y + 1.5, z + .02, [PN, SI, KO][i % 3]); }
      { const y = maa(-27, 8); for (let i = 0; i < 5; i++) { const x0 = -23.5 - i * 1.3, top = y + .45 * (i + 1); b(x0 - 1.3, y - .3, -6, x0, top - .06, 22, HA, true); b(x0 - 1.3, top - .06, -6, x0, top, 22, i % 2 ? SI : KO); K.pind(x0 - 1.3, -6, x0, 22, top); }
        K.pind(-23.5, -6, -22.9, 22, y + .2);
        for (const x of [-30.3]) for (let z = -6; z <= 22; z += 7) b(x - .1, y - .3, z - .1, x + .1, y + 5.2, z + .1, MU, true);
        b(-31, y + 5.2, -6.8, -25, y + 5.4, 22.8, 0x3a4450); const s = K.silt('TEHVANDI STAADION', 8, 1, { bg: '#1d3557' }); s.position.set(-30.15, y + 4.4, 8); s.rotation.y = H2;
        for (const [x, z, nimi, jutt, look] of [[-24.6, 2, 'fänn Tiit', ['MINE MINE MINE', 'ma ei tea, kes juhib', 'vorst on külm, süda soe', 'lippu lehvitan ma juhuks'], { top: 0x2a6fb0, hair: 0x6a4a2a, age: 33 }], [-25.9, 12, 'fänn Liis', ['meie omad on viimased, aga ilusad', 'kellad käivad, mina mitte', 'kas sa ka suusatad v'], { top: 0xe8e8f0, hair: 0xd8b060, age: 27, female: 1 }]]) K.inimene({ x, z, y: y + .45 * (Math.floor((-23.5 - x) / 1.3) + 1), a: H2, nimi, jutt, look });
        K.tegu({ id: 'hyua', x: -23.9, z: 8, y: y + .45, r: 1.8, label: 'Ela kaasa', fn: () => { g().cheer(g().P); g().say(g().P, K.pick(['MINE MEHEED', 'HOIA TEMPOT', 'KES JUHIB', 'EESTI EESTI']), 2.4); if (!o.hyud) { o.hyud = 1; g().add(30, 'elasid staadionil kaasa'); } } }); }
      { const y = maa(-24, -18); b(-26, y - .3, -21, -22, y + 2.8, -16, 0xd8d4c8, true); b(-26.3, y + 2.8, -21.3, -21.7, y + 3, -15.7, MU); b(-22, y + 1.2, -20, -21.95, y + 2.4, -17, 0x6fa8c8);
        const s = K.silt('KOMMENTAATOR', 3, .5, { bg: '#c0392b' }); s.position.set(-21.93, y + 2.6, -18.5); s.rotation.y = H2;
        K.tegu({ id: 'kuuluta', x: -21, z: -18.5, y, r: 1.4, label: 'Haara mikrofon', fn: () => g().say(g().P, K.pick(['JA RAJAL ON KERB, TA SEISAB', 'PARKLAS SEISAB VANA OPEL, TULED PÕLEVAD', 'LEITUD ON ÜKS KINNAS', 'ESIMENE ON JUBA SAUNAS']), 3) }); }
      { const x = 24, z = 14, y = maa(x, z); for (const dz of [-1.4, 1.4]) b(x - .05, y - .3, z + dz - .05, x + .05, y + .9, z + dz + .05, MU, true); b(x - .45, y + .9, z - 1.7, x + .45, y + 1, z + 1.7, PU, true); [PN, SI, KO, RO].forEach((c, i) => b(x - .3 + i * .18, y + 1, z - 1.3, x - .2 + i * .18, y + 1.05, z + 1.3, c)); b(x - .2, y + 1.05, z + .3, x + .2, y + 1.2, z + .6, HA);
        const m = K.inimene({ x: x + 1.3, z, y, a: -H2, nimi: 'määrdemees Priit', jutt: ['täna läheb sinine', 'ilm muutub, määre muutub, mina ei muutu', 'kui ei libise, on suusa süü', 'salajane segu. selles on küünal'], look: { top: 0x1d3557, hair: 0x8a8a8a, age: 55 } });
        K.tegu({ id: 'maari', x: x - 1.3, z, y, r: 1.4, label: 'Määri suuski', fn: () => { g().say(g().P, K.pick(['triigin nagu särki', 'lõhnab nagu küünal', 'panin paksult']), 2.2); g().hiljem(2, () => g().say(m, K.pick(['liiga palju', 'see oli mu võileiva määre', 'no nüüd lendab']), 2.2)); if (!o.maare) { o.maare = 1; g().add(40, 'määrisid suuski'); } } }); }
      { const z = -48, y0 = maa(0, z); b(-9, y0 - .4, z - 3, 9, y0 + 3, z - 2.6, PU, true);
        const lauad = [-4, -2, 0, 2, 4].map(x => { const y = maa(x, z); b(x - .55, y + .7, z - 2.6, x + .55, y + 1.8, z - 2.55, VA); b(x - .22, y + 1.03, z - 2.55, x + .22, y + 1.47, z - 2.52, MU); const kaas = K.mesh(new T.BoxGeometry(.5, .5, .03), M(0xfafafa), x, y + 1.25, z - 2.49); K.lahti(kaas); kaas.visible = false; return kaas; });
        for (let x = -5; x <= 5; x += 2) { const y = maa(x, -36); b(x - .5, y, -37, x + .5, y + .06, -35.8, RO); }
        const s = K.silt('LASKETIIR', 4, .7, { bg: '#1d3557' }); s.position.set(0, y0 + 2.6, z - 2.5);
        const tr = K.inimene({ x: 7, z: -35, y: maa(7, -35), a: -H2, nimi: 'treener Kalev', jutt: ['hinga välja, siis päästik', 'viis märki, viis padrunit', 'kui mööda, teed trahviringi', 'püss on paukpüss, rahu'], look: { top: PN, hair: 0x555555, age: 48 } });
        K.tegu({ id: 'lase', x: 0, z: -35, y: maa(0, -35), r: 1.8, label: 'Lase märki', fn: () => { if (o.lasud >= 5) { o.lasud = 0; o.tabas = 0; lauad.forEach(k => k.visible = false); } const i = o.lasud || 0, p = K.rnd() < .65; o.lasud = i + 1; if (p) { o.tabas = (o.tabas || 0) + 1; lauad[i].visible = true; } g().say(g().P, p ? 'PIHTAS' : 'mööda', 1.4); if (i == 4) { const n = o.tabas || 0; g().hiljem(1.4, () => g().say(tr, n == 5 ? 'PUHAS. olümpiale' : n + ' viiest. trahviring ootab', 2.8)); if (n == 5) g().add(150, 'tabasid kõik viis märki'); else if (!o.lask) { o.lask = 1; g().add(30, 'proovisid lasketiiru'); } } } }); }
      { const x = 27, z = -10, y = maa(x, z); for (const [dz, h, t] of [[0, 1, '1'], [-1.3, .7, '2'], [1.3, .45, '3']]) { b(x - .65, y - .2, z + dz - .65, x + .65, y + h, z + dz + .65, VA, true); K.pind(x - .65, z + dz - .65, x + .65, z + dz + .65, y + h); const s = K.silt(t, .4, .4, { bg: '#c0392b' }); s.position.set(x - .66, y + h / 2, z + dz); s.rotation.y = -H2; }
        K.tegu({ id: 'poodium', x: x - 1.6, z, y, r: 1.4, label: 'Astu pjedestaalile', on: () => !g().P.sc, fn: () => { const G = g(), [X, Z] = K.linna(x, z), [ox, oz] = K.linna(x - 1.8, z); G.P.sc = { x: X, y: K.raam.y + y + 1, z: Z, face: -H2, cam: [H2, .2, 4.5], out: [ox, K.raam.y + y, oz, -H2], pose: (m, t) => G.cheer(m, t) }; G.say(G.P, K.pick(['tänan ema ja Opelit', 'esikoht. kedagi teist polnud', 'kus šampus on']), 2.6); if (!o.poodium) { o.poodium = 1; G.add(40, 'seisid pjedestaalil'); } } });
        K.tegu({ id: 'maha', sc: 1, x, z, y, r: 4, label: 'Tule maha', on: () => !!g().P.sc && !soit, fn: () => { const G = g(), s = G.P.sc; if (!s) return; G.P.sc = null; G.P.p.set(...s.out.slice(0, 3)); G.P.v.set(0, 0, 0); } }); }
      const suusad = new T.Group(); for (const x of [-.2, .2]) K.mesh(new T.BoxGeometry(.1, .05, 2.1), M(KO), x, 0, 0, suusad); suusad.userData.kaugelt = 1; K.g.add(suusad); K.lahti(suusad); suusad.visible = false;
      let soit = null;
      const lopp = () => { const G = g(), s = soit.sc; soit = null; suusad.visible = false; if (G.P.sc !== s) return; G.P.sc = null; G.P.p.set(...s.out.slice(0, 3)); G.P.v.set(0, 0, 0); };
      K.tick(dt => {
        if (!soit) return; const G = g(); if (G.P.sc !== soit.sc) { soit = null; suusad.visible = false; return; }
        soit.t += dt; const u = Math.min(1, soit.t / 14), q = H2 + u * 2 * PI, [x, z] = rada(q), [x2, z2] = rada(q + .05), a = Math.atan2(x2 - x, z2 - z), y = maa(x, z), [X, Z] = K.linna(x, z), s = soit.sc;
        s.x = X; s.y = K.raam.y + y; s.z = Z; s.face = a; s.cam = [a, .3, 5]; G.cv.yaw = a; suusad.position.set(x, y + .22, z); suusad.rotation.y = a;
        if (u == 1) { const sek = Math.round(48 + K.rnd() * 20); G.toast(sek + ' sekundit!', 'huge'); if (!(o.parim <= sek)) { o.parim = sek; G.add(100, 'sõitsid staadioniringi'); } G.say(G.P, K.pick(['kopsud on suus', 'uuesti ei tee', 'nagu olümpial']), 2.4); lopp(); }
      });
      K.tegu({ id: 'ring', x: 13, z: -4, y: maa(13, -4), r: 2, label: 'Suusata ring', on: () => !g().P.sc, fn: () => { const G = g(), [ox, oz] = K.linna(13, -4), Y = K.raam.y + maa(13, -4); const sc = { x: ox, y: Y, z: oz, face: 0, cam: [0, .3, 5], out: [ox, Y, oz, -H2], pose: (m, t) => { const s = Math.sin(t * 6); m.body.rotation.x = .35; m.body.position.y = 0; for (const [l, a, k] of [[m.legL, m.armL, 1], [m.legR, m.armR, -1]]) { l.rotation.set(s * .5 * k, 0, 0); a.rotation.set(-.6 - s * .9 * k, 0, 0); } } }; soit = { sc, t: 0 }; G.P.sc = sc; suusad.visible = true; G.say(G.P, 'HOP HOP HOP', 2); } });
      K.tegu({ id: 'katkesta', sc: 1, x: 13, z: -4, r: 90, label: 'Katkesta sõit', on: () => !!soit, fn: () => { lopp(); g().say(g().P, 'mul tuli pisik sisse', 2); } });
      for (const [x, z, a] of [[21, 22, -H2], [21, -24, -H2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
    }
  });
}
