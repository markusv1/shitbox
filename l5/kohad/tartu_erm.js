// Eesti Rahva Muuseum at Raadi (2016): the 355 m glass wedge with white cornflower stars, low at the old runway, high at the west entrance under the folded canopy; inside the lobby with the first flag, the Finno-Ugric hall and the bread cupboard. Frame: middle of the house, +z the high front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PIIR = [[47, 177.5], [47, 91.4], [28.7, 91.5], [28.7, 90.4], [22.2, 91.2], [21.6, 64.4], [31.1, 64.1], [31.8, 88.5], [46.7, 88.6], [45.8, -167.5], [23.5, -167.5], [23.8, -111.5], [-3.3, -111.4], [-3.4, -178], [-25.6, -177.7], [-24.9, 66.8], [-8.8, 66.6], [-8.8, 67.9], [1.7, 67.9], [2.2, 99.1], [-11.1, 99.2], [-11.4, 69.5], [-24.8, 69.6], [-24.6, 136.6], [-9.9, 136.5], [-9.8, 138], [1.3, 137.9], [-12.3, 147.9], [-12.2, 139.6], [-24.6, 139.5], [-24.3, 177.5]];
  const H = z => 4 + (z + 178) / 355.5 * 8.3;
  const Pen = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      silt(m, u, x, y, z, a, w, h) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c, y + j, z - i * s]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { nimi: cell(0, 0, 512, 64), ugri: cell(0, 64, 384, 48), leib: cell(0, 112, 384, 48), lipp: cell(384, 64, 128, 84), kohv: cell(0, 160, 384, 48), erm: cell(384, 160, 128, 64), tekst: cell(0, 208, 384, 48), vyo: cell(0, 256, 512, 48), taht: cell(0, 304, 128, 128), mets: cell(128, 304, 384, 192) };
  let MA, MS;
  const taht = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, q = i % 2 ? r * .42 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
  const pildid = K => {
    if (MA) return;
    MA = K.tex(256, 256, g => {
      const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#8ea6ba'); q.addColorStop(.5, '#4a6278'); q.addColorStop(1, '#6c8598'); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
      g.fillStyle = 'rgba(255,255,255,.9)'; let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) taht(g, i * 42.7 + 14 + (j % 2) * 20, j * 42.7 + 20, 5 + r() * r() * 17);
      g.fillStyle = '#d8dfe4'; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 1.6, 256); g.fillRect(0, 0, 256, 3);
    });
    MA.map.wrapS = MA.map.wrapT = T.RepeatWrapping; MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
    MS = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#f4f4f0', 0, 0, 512, 512); t('EESTI RAHVA MUUSEUM', 256, 34, 490, 40, '#23282e');
      F('#3a2c22', 0, 64, 384, 48); t('SOOME-UGRI RAHVAD', 192, 89, 370, 30, '#f0dcae'); F('#8a5a2a', 0, 112, 384, 48); t('LEIVAKAPP', 192, 137, 370, 32, '#fff0d0');
      F('#1c6ac4', 384, 64, 128, 28); F('#15151a', 384, 92, 128, 28); F('#f8f8f4', 384, 120, 128, 28);
      F('#23282e', 0, 160, 384, 48); t('PILETID · KOHVIK', 192, 185, 370, 30, '#fff'); F('#23282e', 384, 160, 128, 64); t('ERM', 448, 194, 110, 44, '#fff');
      F('#f1ebda', 0, 208, 384, 48); t('esimene sinimustvalge, 1884', 192, 233, 370, 26, '#2a2a30');
      F('#eee6d4', 0, 256, 512, 48); for (let i = 0; i < 16; i++) { g.fillStyle = '#a82a24'; taht(g, 16 + i * 32, 280, 14); F('#1d1d22', i * 32, 258, 16, 5); F('#1d1d22', 16 + i * 32, 297, 16, 5); }
      F('#23282e', 0, 304, 128, 128); g.fillStyle = '#e8eef2'; taht(g, 64, 368, 60);
      const q = g.createLinearGradient(0, 304, 0, 496); q.addColorStop(0, '#2c3a5c'); q.addColorStop(1, '#c98a58'); F(q, 128, 304, 384, 192);
      for (let i = 0; i < 26; i++) { const x = 134 + i * 14.6, h = 50 + (i * 37 % 60); g.fillStyle = '#16241c'; g.beginPath(); g.moveTo(x - 16, 496); g.lineTo(x, 496 - h); g.lineTo(x + 16, 496); g.fill(); }
      g.fillStyle = '#f6e8c0'; g.beginPath(); g.arc(440, 344, 18, 0, 7); g.fill();
    });
    MS.emissive = new T.Color(0xffffff); MS.emissiveMap = MS.map; MS.emissiveIntensity = .15;
  };
  const uv = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const katus = (P, pts, y, m) => { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [pts[i][0], y(pts[i][1]), pts[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const sein = (P, m, p, q, y0, y1, u = 0) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); P.nel(m, [q[0], y0[1], q[1]], [p[0], y0[0], p[1]], [p[0], y1[0], p[1]], [q[0], y1[1], q[1]], [[u / 10, y0[1] / 10], [(u + L) / 10, y0[0] / 10], [(u + L) / 10, y1[0] / 10], [u / 10, y1[1] / 10]]); };
  const takk = (K, p, q, y0, y1) => { const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz); K.kastR((p[0] + q[0]) / 2 - dz / L * .25, (p[1] + q[1]) / 2 + dx / L * .25, Math.atan2(-dz, dx), L / 2, .25, y0, y1, null); };
  const tuba = (K, P, x0, x1, z0, z1, h, sm, pm, lm = 0xf2f2ee) => {
    P.nel(pm, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    P.nel(sm, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(sm, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); P.nel(sm, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(sm, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .5, 0, z0 - .5, x1 + .5, h, z0); K.takista(x0 - .5, 0, z1, x1 + .5, h, z1 + .5); K.takista(x0 - .5, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .5, h, z1);
  };
  const uks = (P, x, z, a, sild) => { const c = Math.cos(a), s = Math.sin(a); P.silt(0x2b2f36, undefined, x, 0, z, a, 2.6, 3.1); P.silt(0x8fb0c4, undefined, x + s * .01, .05, z + c * .01, a, 2.1, 2.85); if (sild) P.silt(MS, sild, x + s * .02, 3.3, z + c * .02, a, 3.6, .48); };
  const G = K => ({ say: (o, t, s = 2.4) => K.G.say(o, t, s), mina: (t, s = 2.4) => K.G.say(K.G.P, t, s), punkt: (n, t) => K.G.add(n, t), heli: n => K.G.fx?.(n), hiljem: (s, f) => K.G.hiljem(s, f), kord: (k, l) => { const i = K.o[k] = ((K.o[k] ?? -1) + 1) % l.length; return l[i]; }, suu: (x, y, z) => ({ p: K.g.localToWorld(new T.Vector3(x, y, z)) }) });
  const ese = (K, id, n, joob, col, w, h, sook) => { if (!K.G.item) return; K.G.item[id] ||= { n, joob, sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.BoxGeometry(w, h, w * .8), K.mat(col))); return g; } }; sook ? K.G.drink(id) : K.G.take(id); };

  Koht({
    id: 'tartu_erm', nimi: 'Eesti Rahva Muuseum', x: 118546, z: 111886, a: -1.13, r: 185, kaugus: 420, etak: [6709497], takso: [118328, 111989, 2.01],
    valis(K) {
      pildid(K); const P = Pen(K), g = G(K), maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; }, all = p => Math.max(-4.5, maa(p[0], p[1]) - .4);
      const VALGE = 0xeef0ee, LAGI = 0xc9ccd0;
      let u = 0;
      for (let i = 0; i < PIIR.length - 1; i++) {
        const p = PIIR[i], q = PIIR[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 16));
        for (let j = 0; j < n; j++) {
          const a = [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n], b = [p[0] + (q[0] - p[0]) * (j + 1) / n, p[1] + (q[1] - p[1]) * (j + 1) / n], y0 = [all(a), all(b)], y1 = [H(a[1]), H(b[1])];
          sein(P, MA, a, b, y0, y1, u); sein(P, VALGE, a, b, [y1[0] - .5, y1[1] - .5], [y1[0] + .25, y1[1] + .25]); u += L / n;
          takk(K, a, b, Math.min(...y0), Math.max(...y1));
        }
      }
      katus(P, PIIR, z => H(z), 0xdfe2e4);
      for (let z = 72; z <= 136; z += 16) for (const x of [-22, -12, 12, 30, 43]) if (!(z < 100 && x > -11 && x < 22) && maa(x, z) < -3) P.toru(0x9a9ea2, x, maa(x, z) - .5, z, .5, .5, -3.6 - maa(x, z), 6);
      const h = H(177.5), y = maa(11, 166), F = 177.5, B = 165;
      for (const [x0, x1] of [[-24.3, -14], [37, 47]]) { sein(P, MA, [x1, F], [x0, F], [all([x1, F]), all([x0, F])], [h, h], 0); takk(K, [x1, F], [x0, F], -5, h); }
      sein(P, VALGE, [47, F], [-24.3, F], [h - 1.6, h - 1.6], [h + .25, h + .25]);
      sein(P, MA, [37, B], [-14, B], [y - .5, y - .5], [7, 7]); takk(K, [37, B], [-14, B], y - .5, 9);
      for (const [a, b] of [[[37, F], [37, B]], [[-14, B], [-14, F]]]) { sein(P, VALGE, a, b, [y - 1, y - 1], a[1] > b[1] ? [h - 1.4, 7] : [7, h - 1.4]); takk(K, a, b, y - 1, h); }
      P.nel(LAGI, [-14, 7, B], [37, 7, B], [37, h - 1.6, F], [-14, h - 1.6, F]);
      for (const x of [-7, 1, 21, 29]) { const t = .35; P.nel(0xfff6da, [x, 7 + t * 2 - .03, B + 4], [x + .5, 7 + t * 2 - .03, B + 4], [x + .5, 7 + (h - 8.6) * .8 - .03, B + 10], [x, 7 + (h - 8.6) * .8 - .03, B + 10]); }
      P.silt(MS, C.nimi, 11, h - 1.45, F + .06, 0, 24, 1.5);
      for (const x of [9, 11, 13]) P.silt(0x22303c, undefined, x, y, B + .05, 0, 1.8, 3); P.silt(0xf4f4f0, undefined, 11, y + 3.05, B + .08, 0, 6.2, .25); P.silt(MS, C.erm, 11, y + 3.4, B + .09, 0, 3, 1.5);
      const sz = 196, sy = maa(-4, sz); P.kast(0x23282e, -5.2, sy - .3, sz - .2, -2.8, sy + 2.6, sz + .2); P.silt(MS, C.erm, -4, sy + 1.3, sz + .22, 0, 2.2, 1.1); K.takista(-5.2, sy - .5, sz - .2, -2.8, sy + 2.6, sz + .2);
      P.lopp();
      K.uks(11, B + .3, 0, { to: 'fuaje', label: 'Astu muuseumi', w: 3, y });
      const vana = K.inimene({ x: 17, y: maa(17, 171), z: 171, a: -.5, nimi: 'muuseumivaht Juhan', pose: 'seisab', look: { top: 0x3b4a5a, hair: 0x999999, age: 60 }, jutt: ['pool kilomeetrit maja, veerand tundi otsingut', 'see katus on lennuraja pikendus', 'tähed klaasil on rukkililled', 'lumega kaob maja ära', 'sisse saab siit, välja ka vahel'] });
      K.tegu({ id: 'klaas', x: -18, z: F + 2, y: maa(-18, F + 2), r: 2.5, label: 'Loenda tähti', fn: () => { g.mina(g.kord('taht', ['üks, kaks, kolm, liiga palju', 'jäin neljasaja juures kinni', 'see täht vaatab mind'])); g.punkt(30, 'lugesid klaasitähti'); if (K.o.taht == 2) g.say(vana, 'neid on tuhandeid, mine sisse', 2.6); } });
    },
    kauge(K) {
      pildid(K); const P = Pen(K), L = [[47, 178], [47, -178], [-25, -178], [-25, 178]];
      for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i + 1) % 4], y1 = [H(p[1]), H(q[1])]; sein(P, MA, p, q, [-4, -4], y1); sein(P, 0xeef0ee, p, q, [y1[0] - .5, y1[1] - .5], [y1[0] + .3, y1[1] + .3]); }
      katus(P, L, z => H(z), 0xdfe2e4); P.lopp();
    },
    sees: {
      fuaje: { h: 9, valgus: { taevas: 0xf6f8fa, maa: 0x8a8880 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, -10, 34, 120, 163, 9, 0xe9ebe8, 0xb8b4ac);
        for (const [x, z] of [[11, 150], [4, 141], [19, 135], [-2, 130], [26, 154]]) P.nel(MS, [x - 1, .01, z + 1], [x + 1, .01, z + 1], [x + 1, .01, z - 1], [x - 1, .01, z - 1], C.taht);
        P.nel(MA, [30, 0, 162.9], [-8, 0, 162.9], [-8, 8, 162.9], [30, 8, 162.9], uv(0, 0, 3.8, .8));
        P.silt(MS, C.nimi, 11, 6.4, 120.05, 0, 20, 2.2); P.silt(MS, C.mets, 11, 1.6, 120.05, 0, 9, 4.5);
        for (const x of [-4, 26]) for (const z of [128, 155]) { P.toru(0xd8dcd8, x, 0, z, .3, .3, 9, 8); K.ring(x, z, .35, 0, 9); }
        uks(P, 11, 162.85, PI); uks(P, -9.95, 140, H2, C.ugri); uks(P, 33.95, 140, -H2, C.leib);
        K.uks(11, 162.4, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(-9.4, 140, H2, { to: 'ugri', label: 'Mine soome-ugri saali', w: 2 }); K.uks(33.4, 140, -H2, { to: 'leib', label: 'Mine leivakapi juurde', w: 2 });
        P.kast(0x2e3238, 9, 0, 124.4, 13, .9, 125.6); P.kast(0x2e3238, 9.1, .9, 124.9, 9.2, 3, 125); P.kast(0x2e3238, 12.8, .9, 124.9, 12.9, 3, 125); P.silt(MS, C.lipp, 11, 1.15, 125, 0, 3.4, 2.1); P.silt(MS, C.tekst, 11, .3, 125.62, 0, 2.6, .34); K.takista(9, 0, 124.4, 13, 3, 125.6);
        K.tegu({ id: 'lipp', x: 11, z: 127.2, r: 2, label: 'Vaata lippu', fn: () => { g.mina(g.kord('lipp', ['aastast 1884', 'vana ja päris', 'siin ollakse vaikselt'])); g.punkt(40, 'nägid esimest lippu'); } });
        K.asi('vastuvott', 24, 147, -H2); P.silt(MS, C.kohv, 33.9, 3.6, 150, -H2, 5, .62);
        const kass = K.inimene({ x: 25.6, z: 147, a: -H2, nimi: 'piletimüüja', pose: 'seisab', look: { top: 0x8a2a30, skirt: 1 }, jutt: ['pilet on täna sõbrahinnaga', 'garderoob on seal, müts jätta', 'saal on pikk, võta vett kaasa', 'leivakapp on paremal', 'soome-ugri on vasakul'] });
        K.tegu({ id: 'pilet', x: 22.8, z: 147, r: 1.6, label: () => K.o.pilet ? 'Näita piletit' : 'Osta pilet, 3 €', fn: () => { if (K.o.pilet) { g.say(kass, g.kord('nait', ['auk on juba sees', 'kehtib küll', 'seda piletit olen näinud'])); return; } if (!K.G.maksa(3)) return g.say(kass, 'raha otsas, vaata niisama'); K.o.pilet = 1; g.heli('cash'); g.punkt(60, 'ostsid muuseumipileti'); g.say(kass, 'head kõndimist'); } });
        K.tegu({ id: 'kali', x: 22.8, z: 150.5, r: 1.5, label: 'Osta kali, 2 €', fn: () => { if (!K.G.maksa(2)) return g.say(kass, 'kali küsib raha'); g.heli('cash'); ese(K, 'kali', 'kali', 0, 0x5a3418, .09, .17); } });
        for (const [x, z] of [[18, 156], [23, 158], [28, 150]]) { K.asi('laud_ymar', x, z); K.asi('tool', x - .9, z, H2); K.asi('tool', x + .9, z, -H2); K.iste(x - .9, z, H2); K.iste(x + .9, z, -H2); }
        K.inimene({ x: 18.9, z: 156, a: -H2, nimi: 'külaline', pose: 'istub', look: { top: 0x3a6a52 }, jutt: ['ma olen siin kolmandat päeva', 'jalad andsid alla', 'kali on külm, hea'] });
        K.kobar('nagi', [[-8.8, 150, H2], [-8.8, 152.5, H2], [-8.8, 155, H2]]);
        K.tegu({ id: 'nagi', x: -7.6, z: 152.5, r: 1.5, label: 'Tuhla garderoobis', fn: () => { g.heli('open'); g.mina(g.kord('nagi', ['võõras müts, proovisin pähe', 'kinnas ilma paarita', 'taskus oli kommipaber'])); g.punkt(15, 'uurisid garderoobi'); } });
        for (const z of [132, 136]) { P.kast(0x8a6a48, -1, 0, z, 3, .45, z + .7); K.takista(-1, 0, z, 3, .45, z + .7); K.iste(1, z + .35, 0); }
        K.valgus(11, 7, 150, 0xfff4e0, 14, 30); K.valgus(11, 6, 128, 0xfff4e0, 14, 26); K.valgus(28, 5, 145, 0xffe6c0, 6, 14); P.lopp();
      } },
      ugri: { h: 7, valgus: { taevas: 0xfff0d8, maa: 0x8a6a48 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, -36, -10, 122, 158, 7, 0x4a3b30, 0x6a5138, 0x221c18);
        P.silt(MS, C.mets, -35.9, .4, 140, H2, 22, 6); P.silt(MS, C.ugri, -23, 4.6, 122.05, 0, 9, 1.1);
        for (const [z, a] of [[122.06, 0], [157.94, PI]]) P.silt(MS, C.vyo, -23, 3.6, z, a, 24, .7);
        uks(P, -10.05, 140, -H2); K.uks(-10.6, 140, -H2, { to: 'fuaje', label: 'Mine fuajeesse', w: 2 });
        const kx = -28, kz = 130; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2; if (i == 1 || i == 0) continue; P.kolm(i % 2 ? 0x8a6a4a : 0x9a7a56, [kx + Math.sin(a) * 2.2, 0, kz + Math.cos(a) * 2.2], [kx + Math.sin(b) * 2.2, 0, kz + Math.cos(b) * 2.2], [kx, 3.6, kz]); P.kolm(0x3a2a1c, [kx + Math.sin(b) * 2.15, 0, kz + Math.cos(b) * 2.15], [kx + Math.sin(a) * 2.15, 0, kz + Math.cos(a) * 2.15], [kx, 3.5, kz]); }
        P.toru(0x3a3430, kx, 0, kz, .6, .5, .2, 8); P.toru(0xffa030, kx, .2, kz, .3, 0, .7, 5); P.toru(0xffd860, kx, .2, kz, .17, 0, .45, 5); K.takista(kx - 1.9, 0, kz - 1.9, kx + .3, 3, kz + .4); K.valgus(kx + .4, 1.2, kz + .8, 0xff9a40, 8, 9);
        K.tegu({ id: 'koda', x: kx + 1.6, z: kz + 2.2, r: 1.6, label: 'Piilu kotta', fn: () => { g.mina(g.kord('koda', ['sees on soe ja suitsune', 'keegi norskab nahkade all', 'kohv keeb, mitte minu oma'])); g.punkt(30, 'käisid koja uksel'); } });
        const px = -29, pz = 149, PR = 0x8a735a; P.kast(PR, px - 1, 1, pz - .4, px + .8, 1.8, pz + .4); P.kast(0xd8ccb8, px + .5, 1, pz - .42, px + .9, 1.7, pz + .42); for (const x of [-.9, .6]) for (const z of [-.3, .2]) P.kast(0x5a4632, px + x, 0, pz + z, px + x + .14, 1, pz + z + .12);
        P.kast(PR, px + .8, 1.6, pz - .16, px + 1.15, 2.4, pz + .16); P.kast(PR, px + .95, 2.2, pz - .18, px + 1.6, 2.55, pz + .18); P.kast(0x2a1e16, px + 1.58, 2.25, pz - .1, px + 1.68, 2.4, pz + .1);
        for (const s of [-1, 1]) { P.kast(0xc8b490, px + 1, 2.55, pz + s * .15 - .04, px + 1.08, 3.3, pz + s * .15 + .04); for (const y of [2.85, 3.2]) P.kast(0xc8b490, px + 1.08, y, pz + s * .15 - .03, px + 1.5, y + .07, pz + s * .15 + .03); }
        K.takista(px - 1.1, 0, pz - .5, px + 1.7, 2.4, pz + .5);
        K.tegu({ id: 'hirv', x: px + 2.4, z: pz, r: 1.5, label: 'Paita põhjapõtra', fn: () => { g.heli('hit'); g.say(g.suu(px + 1.3, 2.9, pz), g.kord('hirv', ['MÖÖ', 'ta on topis, aga solvunud', 'sarv jäi pihku, pane tagasi'])); g.punkt(25, 'paitasid põhjapõtra'); } });
        P.toru(0x3a2a1c, -16, 0, 127, .12, .12, 1, 6); P.toru(0x8a5a30, -16, 1, 127, .7, .7, .22, 12); P.toru(0xe4cfa0, -16, 1.22, 127, .62, .62, .02, 12); P.toru(0x9a3a22, -16, 1.245, 127, .14, .14, .005, 8); K.ring(-16, 127, .75, 0, 1.4);
        K.tegu({ id: 'trumm', x: -16, z: 129, r: 1.6, label: 'Tümista trummi', fn: () => { g.heli('hit'); const n = K.o.trumm = (K.o.trumm || 0) + 1; g.say(g.suu(-16, 2, 127), 'TUMM', 1); g.hiljem(.5, () => g.heli('hit')); g.hiljem(1.2, () => { g.mina(['vihma ei tulnud', 'kuskil ärkas karu', 'kõrvad jäid lukku'][n % 3]); g.punkt(35, 'trummisid vaime'); }); } });
        for (const [i, c, v] of [[0, 0xa8302a, 0xf0e8d8], [1, 0x24508a, 0xd8b050], [2, 0xf0ead8, 0xa8302a], [3, 0x2e2e38, 0xc04030]]) { const x = -32 + i * 3.2; P.toru(0x2c2620, x, 0, 156.4, .7, .7, .25, 10); P.toru(c, x, .25, 156.4, .48, .24, .95, 8); P.toru(v, x, .45, 156.4, .46, .45, .1, 8); P.toru(v, x, 1.2, 156.4, .24, .28, .6, 8); P.toru(0xd8b090, x, 1.82, 156.4, .14, .14, .28, 8); P.toru(c, x, 2.08, 156.4, .2, .12, .16, 8); K.ring(x, 156.4, .7, 0, 2); }
        K.tegu({ id: 'riie', x: -27, z: 154, r: 2, label: 'Uuri rahvarõivaid', fn: () => { g.mina(g.kord('riie', ['udmurdi põll, uhke värk', 'mari münte on kilode kaupa', 'see sobiks mulle, ainult kitsas', 'vöö on pikem kui mina'])); g.punkt(20, 'uurisid rõivaid'); } });
        P.kast(0x4a3424, -16.5, 0, 150, -12, 2.6, 150.4); P.kast(0x4a3424, -16.5, 0, 150.4, -16.1, 2.6, 156); P.kast(0x5a4030, -16.6, 2.6, 149.8, -11.9, 2.85, 156.2); for (let i = 0; i < 7; i++) P.kast(0x2a1c12, -16.5, .2 + i * .36, 149.96, -12, .25 + i * .36, 150); P.kast(0x8a6a48, -15.8, 0, 154.8, -12.5, .5, 155.7); P.toru(0x4a4a4c, -12.8, 0, 151.4, .5, .45, .7, 7); K.takista(-16.6, 0, 149.9, -12, 2.6, 150.4); K.takista(-16.6, 0, 150.4, -16, 2.6, 156); K.takista(-13.4, 0, 150.9, -12.2, .7, 151.9); K.iste(-14, 155.2, PI);
        K.tegu({ id: 'leil', x: -13, z: 153, r: 1.4, label: 'Viska leili', fn: () => { g.heli('hit'); K.G.puff?.(g.suu(-12.8, .9, 151.4).p, 14, 0xe8e8e8, { sp: .8, up: 1.4, g: -.3, s: .16 }); g.mina(g.kord('leil', ['OI kui kuum', 'muuseumis saunas, nii peabki', 'vaht vaatab kurjalt'])); g.punkt(40, 'viskasid muuseumis leili'); } });
        const giid = K.inimene({ x: -21, z: 140, a: H2, nimi: 'giid Marja', pose: 'seisab', look: { top: 0x8a2a2a, skirt: 1, hair: 0x5a3a20 }, jutt: ['meie sugulased elavad Uuralini', 'trummi võib lüüa, ettevaatlikult', 'komi keeles on metsal sada nime', 'põhjapõder ei hammusta enam', 'saun on kõigil ühine asi'] });
        K.tegu({ id: 'sugu', x: -19.5, z: 140, r: 1.4, label: 'Küsi sugulastest', fn: () => { g.say(giid, g.kord('sugu', ['ungarlased on kauge onupoeg', 'soomlased saadavad tervisi', 'sina oled ka veidi mari moodi']), 3); g.punkt(20, 'said sugulasi juurde'); } });
        K.valgus(-23, 5.5, 140, 0xffd8a0, 14, 30); K.valgus(-28, 4, 153, 0xffd8a0, 6, 12); P.lopp();
      } },
      leib: { h: 6, valgus: { taevas: 0xffeccc, maa: 0x6a4a28 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K), PU = 0x9a6a3a, TU = 0x6a4424;
        tuba(K, P, 34, 56, 128, 154, 6, 0xd8c49a, 0x8a6840, 0x5a4028);
        P.silt(MS, C.vyo, 45, 4.4, 128.05, 0, 21, .8); P.silt(MS, C.vyo, 45, 4.4, 153.95, PI, 21, .8);
        uks(P, 34.05, 140, H2); K.uks(34.6, 140, H2, { to: 'fuaje', label: 'Mine fuajeesse', w: 2 });
        P.kast(TU, 54.4, 0, 134, 56, .5, 146); P.kast(TU, 54.4, 3.9, 134, 56, 4.3, 146); P.kast(TU, 55.7, .5, 134, 56, 3.9, 146); for (const z of [134, 138, 142, 145.7]) P.kast(PU, 54.4, .5, z, 55.7, 3.9, z + .3);
        for (const y of [1.6, 2.7]) P.kast(PU, 54.5, y, 134.3, 55.7, y + .12, 145.7);
        for (const y of [.5, 1.72, 2.82]) for (let z = 134.9; z < 145.5; z += 1) if (Math.abs(z - 138.15) > .5 && Math.abs(z - 142.15) > .5) { P.toru(0x5a3416, 55, y, z, .36, .3, .22, 8); P.toru(0x6e4420, 55, y + .22, z, .3, .12, .12, 8); }
        P.silt(MS, C.leib, 54.35, 4.3, 140, -H2, 8, 1);
        K.takista(54.3, 0, 134, 56, 4.3, 146);
        const ukse = [134.1, 146].map((z, i) => { const o = new T.Group(); o.position.set(54.3, .5, z); const d = i ? -1 : 1, m = K.mesh(new T.BoxGeometry(.1, 3.4, 3.9), K.mat(0x8a5a2e), 0, 1.7, d * 1.95, o); m.add(new T.Mesh(new T.BoxGeometry(.14, .3, .12), K.mat(0x2a2a2c))); m.children[0].position.z = d * 1.7; K.g.add(o); K.lahti(o); return o; });
        const lahti = () => K.o.lahti; let k = lahti() ? 1 : 0; const pane = () => { ukse[0].rotation.y = -k * 1.9; ukse[1].rotation.y = k * 1.9; }; pane();
        K.tick(dt => { const s = lahti() ? 1 : 0; if (k != s) { k = s > k ? Math.min(s, k + dt * 1.3) : Math.max(s, k - dt * 1.3); pane(); } });
        K.tegu({ id: 'kapp', x: 52, z: 140, r: 1.8, label: () => lahti() ? 'Pane kapp kinni' : 'Ava leivakapp', fn: () => { K.o.lahti = !K.o.lahti; g.heli('open'); g.mina(K.o.lahti ? g.kord('kapp', ['lõhn lööb jalust', 'siin on terve küla leib', 'vaata kui palju pätse']) : 'uks kriuksus nagu memm'); if (K.o.lahti) g.punkt(30, 'avasid leivakapi'); } });
        K.tegu({ id: 'leib', x: 52.5, z: 143.5, r: 1.4, on: () => !!lahti(), label: 'Võta leiba', fn: () => { ese(K, 'leib', 'leib', 0, 0x5a3416, .17, .1, 1); g.say(memm, g.kord('votta', ['kummarda leivale, siis söö', 'maha ei pilla', 'või on laua peal'])); } });
        const memm = K.inimene({ x: 49, z: 133, a: .4, nimi: 'leivamemm Liisu', pose: 'seisab', look: { top: 0xe8e0d0, skirt: 1, hair: 0xd0d0d0, age: 70 }, jutt: ['leib on püha, muu on lisand', 'juuretis on vanem kui sina', 'ahi on kuum, näpud eemale', 'söö midagi, oled kõhn', 'kapp on alati täis'] });
        K.asi('ahi', 37, 130, 0); K.tegu({ id: 'ahi', x: 37.5, z: 132.2, r: 1.5, label: 'Piilu ahju', fn: () => { g.heli('crank'); g.mina(g.kord('ahi', ['pätsid kerkivad, ilus', 'kulmud kõrbesid ära', 'kass tahtis ka sisse vaadata'])); g.punkt(20, 'vaatasid ahju'); } });
        P.kast(PU, 41, 0, 150, 41.3, .7, 151); P.kast(PU, 43.7, 0, 150, 44, .7, 151); P.kast(TU, 40.8, .7, 149.9, 44.2, 1.1, 151.1); P.kast(0xcbb088, 41.1, 1.1, 150.1, 43.9, 1.16, 150.9); K.takista(40.8, 0, 149.9, 44.2, 1.15, 151.1);
        K.tegu({ id: 'taigen', x: 42.5, z: 148.6, r: 1.5, label: 'Sõtku tainast', fn: () => { const n = K.o.tainas = (K.o.tainas || 0) + 1; g.heli('hit'); g.mina(['mätsin mis jõuan', 'käed on küünarnukini sees', 'valmis, pane ahju'][(n - 1) % 3]); if (n % 3 == 0) { g.punkt(70, 'sõtkusid pätsi valmis'); g.say(memm, 'tubli poiss, saad kooriku'); } } });
        P.kast(TU, 43, .72, 139, 47, .82, 141.4); for (const x of [43.2, 46.6]) P.kast(TU, x, 0, 139.3, x + .2, .72, 141.1); P.toru(0x5a3416, 45, .82, 140.2, .4, .3, .24, 8); P.toru(0xe8d890, 46.2, .82, 139.8, .15, .15, .12, 8); K.takista(43, 0, 139, 47, .85, 141.4);
        for (const z of [138.4, 142]) { P.kast(PU, 43, 0, z - .25, 47, .45, z + .25); K.takista(43, 0, z - .25, 47, .45, z + .25); for (const x of [44, 46]) K.iste(x, z, z < 140 ? 0 : PI); }
        K.inimene({ x: 46, z: 142, a: PI, nimi: 'sööja', pose: 'istub', look: { top: 0x4a5a3a }, jutt: ['kolmas päts läheb', 'ma ainult maitsen', 'siit ära ei lähe'] });
        K.valgus(45, 4.6, 140, 0xffd8a0, 12, 20); K.valgus(52, 3.5, 140, 0xffc070, 6, 10); K.valgus(38, 2, 132, 0xff9a40, 4, 7); P.lopp();
      } }
    }
  });
}
