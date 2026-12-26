// Pokumaa in the forest: the double-domed mossy log house (Pokukoda) with rooms inside, a trail with our own moss creatures, a swing and a lookout tower. Frame: between the two domes, +z south.
{
  const T = THREE, PI = Math.PI, PALK = 0x8a6238, TUME = 0x4a321c, PUIT = 0xb98a52, SAMBL = 0x6f8a3a, SAMBL2 = 0x8fa648;
  const AX = 5.6, AZ = -.7, AR = 9.6, BX = -8.6, BZ = 3.1, BR = 5.7, Y1 = 4.6;
  let PAL, KATUS, PILT;
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const pildid = K => {
    if (PAL) return; const r = rng(31);
    PAL = K.tex(256, 256, g => { g.fillStyle = '#4a321c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, q = g.createLinearGradient(0, y, 0, y + 30); q.addColorStop(0, '#c99a62'); q.addColorStop(.6, '#9a6e40'); q.addColorStop(1, '#6a4826'); g.fillStyle = q; g.fillRect(0, y + 1, 256, 29); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(60,35,15,.3)'; g.fillRect(r() * 256, y + r() * 28, 8 + r() * 30, 1.5); } } });
    KATUS = K.tex(256, 256, g => { g.fillStyle = '#5f6b30'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { const x = r() * 256, y = r() * 256; g.strokeStyle = ['#48561f', '#7d8c3c', '#9aa24e', '#8a7438', '#6c7a2e'][(r() * 5) | 0]; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + r() * 8 - 4, y + 7, x + r() * 12 - 6, y + 9 + r() * 10); g.stroke(); } });
    for (const m of [PAL, KATUS]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  const uvs = (g, u, v) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u, a.getY(i) * v); return g; };
  const sisse = g => { g.scale(-1, 1, 1); g.computeVertexNormals(); return g; };
  const tala = (K, a, b, r, col, n = 5) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = K.mesh(new T.CylinderGeometry(r, r, d.length(), n), K.mat(col), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
  const silt = (K, text, w, h, x, y, z, ry = 0) => { const s = K.silt(text, w, h, { bg: '#d9c49a', fg: '#3a2a14' }); s.position.set(x, y, z); s.rotation.y = ry; };
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 30, add, fx, heli, kes, hind, fn } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); fn?.(n, g); } });
  const olend = (K, x, y, z, a, s = 1, kyb = 0xb5482e, hoia = 0) => {
    const G = new T.Group(); G.position.set(x, y, z); G.rotation.y = a; K.g.add(G);
    const m = (geo, c, X, Y, Z) => { const q = new T.Mesh(geo, K.mat(c)); q.position.set(X * s, Y * s, Z * s); q.scale.setScalar(s); G.add(q); return q; };
    for (const d of [-.18, .18]) { m(new T.SphereGeometry(.13, 6, 4).scale(1, .6, 1.3), 0x8a867a, d, .07, .05); m(new T.CylinderGeometry(.02, .025, .34, 4), 0xd8d0a8, d * .7, 1.02, .16); m(new T.SphereGeometry(.085, 8, 6), 0xf4f0dc, d * .7, 1.2, .16); m(new T.SphereGeometry(.038, 6, 4), 0x1a1a12, d * .7, 1.21, .235); }
    m(new T.CylinderGeometry(.27, .4, .7, 9), SAMBL, 0, .47, 0); m(new T.SphereGeometry(.27, 9, 5, 0, PI * 2, 0, PI / 2), SAMBL2, 0, .82, 0);
    for (let i = 0; i < 9; i++) { const q = i / 9 * PI * 2; m(new T.SphereGeometry(.08, 5, 3), i % 2 ? SAMBL2 : 0x56702c, Math.sin(q) * .34, .25 + (i % 3) * .14, Math.cos(q) * .34); }
    m(new T.BoxGeometry(.2, .035, .03), 0x2a1a10, 0, .66, .325);
    for (const d of [-1, 1]) { const q = m(new T.CylinderGeometry(.022, .03, .5, 4), TUME, d * .44, .55, .02); q.rotation.z = d * (hoia ? 2.2 : .9); }
    m(new T.CylinderGeometry(.03, .03, .22, 4), 0xd8d0a8, 0, 1.12, -.08); m(new T.SphereGeometry(.24, 10, 5, 0, PI * 2, 0, PI / 2).scale(1, .55, 1), kyb, 0, 1.2, -.08);
    for (let i = 0; i < 4; i++) { const q = i * 1.7; m(new T.SphereGeometry(.03, 5, 3), 0xf4f0dc, Math.sin(q) * .13, 1.31, -.08 + Math.cos(q) * .13); }
    return G;
  };
  const kuppel = (K, cx, cz, R, H, mat, g0) => {
    K.mesh(uvs(new T.CylinderGeometry(R, R + .25, 5 - g0, 18, 1, true), R * 2, (5 - g0) / 2.4), PAL, cx, (5 + g0) / 2, cz);
    const P = [[R + .9, 4.3], [R + .45, 5.6], [R * .9, 5 + (H - 5) * .28], [R * .64, 5 + (H - 5) * .6], [R * .32, 5 + (H - 5) * .9], [.02, H]].map(([x, y]) => new T.Vector2(x, y));
    K.mesh(uvs(new T.LatheGeometry(P, 20), R, 4), mat, cx, 0, cz);
    for (let i = 0; i < R * 6; i++) { const a = i / Math.floor(R * 6) * PI * 2, q = K.mesh(new T.ConeGeometry(.28, .9 + (i % 3) * .3, 4), K.mat(i % 2 ? SAMBL : 0x8a7a38), cx + Math.sin(a) * (R + .8), 4.1, cz + Math.cos(a) * (R + .8)); q.rotation.set(PI, a, 0); }
    for (let i = 0; i < 7; i++) { const a = i * .9, q = K.mesh(new T.ConeGeometry(.2, 1.1, 4), K.mat(i % 2 ? SAMBL2 : 0x8a7a38), cx + Math.sin(a) * .35, H + .25, cz + Math.cos(a) * .35); q.rotation.set(Math.cos(a) * .5, 0, -Math.sin(a) * .5); }
  };
  const aken = (K, x, y, z, a, r) => { for (const [rr, c, d] of [[r + .16, TUME, 0], [r, 0x9fc4d0, .06]]) { const q = K.mesh(new T.CylinderGeometry(rr, rr, .12, 12), K.mat(c), x + Math.sin(a) * d, y, z + Math.cos(a) * d); q.rotation.set(PI / 2, 0, -a, 'ZXY'); q.rotation.set(0, a, 0); q.geometry.rotateX(PI / 2); } for (const [w, h] of [[r * 2, .07], [.07, r * 2]]) { const q = K.mesh(new T.BoxGeometry(w, h, .04), K.mat(TUME), x + Math.sin(a) * .15, y, z + Math.cos(a) * .15); q.rotation.y = a; } };
  const ringid = (K, cx, cz, R, y0, y1, vahele) => { const n = Math.ceil(R * 2 * PI / .55); for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = cx + Math.sin(a) * R, z = cz + Math.cos(a) * R; if (!vahele?.(x, z)) K.ring(x, z, .4, y0, y1); } };
  const ruumisein = (K, cx, cz, R, h, y = 0) => { K.mesh(sisse(uvs(new T.CylinderGeometry(R, R, h, 24, 1, true), R * 2, h / 2.4)), PAL, cx, y + h / 2, cz); };
  const porand = (K, cx, cz, R, y, col) => { K.mesh(new T.CircleGeometry(R, 24).rotateX(-PI / 2), K.mat(col), cx, y, cz); for (let i = -R + .6; i < R; i += .9) { const w = Math.sqrt(R * R - i * i) * 2; K.mesh(new T.PlaneGeometry(.04, w).rotateX(-PI / 2), K.mat(TUME), cx + i, y + .004, cz); } };
  const lagi = (K, cx, cz, R, y, up, m) => K.mesh(sisse(uvs(new T.LatheGeometry([[R, 0], [R * .75, up * .6], [R * .4, up * .92], [.02, up]].map(([x, h]) => new T.Vector2(x, h)), 24), 6, 2)), m, cx, y, cz);

  const taust = (K, cx, cz, R, y) => { K.mesh(sisse(new T.CylinderGeometry(R + 5, R + 5, 14, 20, 1, true)), K.mat(0x1c140c), cx, y + 3, cz); K.mesh(new T.CircleGeometry(R + 5, 24).rotateX(-PI / 2), K.mat(0x1c140c), cx, y - .06, cz); K.mesh(new T.CircleGeometry(R + 12, 24).rotateX(-PI / 2), K.mat(0x1c140c), cx, y - 3, cz); };
  Koht({
    id: 'pokumaa', nimi: 'Pokumaa', x: 111116.4, z: 162762.2, a: 0, r: 100, kaugus: 600, etak: [6133903], takso: [111122, 162789, 1.0],
    kauge(K) { for (const [x, z, r, h] of [[AX, AZ, AR, 16.5], [BX, BZ, BR, 10]]) { K.mesh(new T.CylinderGeometry(r, r, 6, 9), K.mat(PALK), x, 2, z); K.mesh(new T.ConeGeometry(r + .8, h - 4.5, 9), K.mat(0x66702f), x, 4.5 + (h - 4.5) / 2, z); } },
    valis(K) {
      pildid(K); const G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (a, b, c, d, e, f, col, s = true) => K.box(a, b, c, d, e, f, K.mat(col), s);
      const g0 = Math.min(maa(AX - AR, AZ), maa(AX + AR, AZ), maa(AX, AZ - AR), maa(AX, AZ + AR), maa(BX - BR, BZ), maa(BX, BZ + BR)) - .5;
      kuppel(K, AX, AZ, AR, 16.6, KATUS, g0); kuppel(K, BX, BZ, BR, 10.2, KATUS, g0);
      ringid(K, AX, AZ, AR, -2, 7, (x, z) => Math.hypot(x - BX, z - BZ) < BR - .3); ringid(K, BX, BZ, BR, -2, 6, (x, z) => Math.hypot(x - AX, z - AZ) < AR - .3);
      for (const a of [.35, 1.05, 2.3, 3.3, 4.2]) aken(K, AX + Math.sin(a) * (AR + .16), 2.4, AZ + Math.cos(a) * (AR + .16), a, .65);
      for (const a of [-1.9, -.7, .4]) aken(K, BX + Math.sin(a) * (BR + .16), 2.2, BZ + Math.cos(a) * (BR + .16), a, .5);
      for (const [a, y, r] of [[1.55, 8, .9], [.2, 9.5, .7], [-.6, 7.4, .6], [2.8, 8.6, .8], [1.2, 12.3, .5]]) { const rr = AR * (y < 8.3 ? .92 : y < 10 ? .82 : .62); aken(K, AX + Math.sin(a) * rr, y, AZ + Math.cos(a) * rr, a, r); }
      const dx = AX + AR + .25;
      box(dx - .5, -.2, -1.05, dx + .08, 2.6, 1.05, TUME, false); box(dx, 0, -.85, dx + .14, 2.35, .85, 0x6a3a22, false); { const q = K.mesh(new T.CylinderGeometry(.85, .85, .14, 14, 1, false, 0, PI), K.mat(0x6a3a22), dx + .07, 2.35, 0); q.rotation.z = PI / 2; q.rotation.x = -PI / 2; }
      box(dx + .14, 1.05, .45, dx + .22, 1.2, .6, 0xc9a03a, false);
      for (const z of [-1.7, 1.7]) { tala(K, [dx + 1.5, g0, z], [dx + 1.5, 3.1, z], .14, PALK, 7); K.ring(dx + 1.5, z, .16, -1, 3); }
      { const q = K.mesh(new T.ConeGeometry(2.6, 1.3, 7), K.mat(0x66702f), dx + .7, 3.7, 0); q.scale.set(.7, 1, 1); }
      { const a = dx + 1.2, b = a + 2.6, k = x => Math.min(1, Math.max(0, (x - a) / (b - a))), h = (x, z) => Math.max(maa(x, z) + .02, .04 + (maa(b, 0) + .02 - .04) * k(x));
        K.pind(dx - .4, -1.6, b, 1.6, h); box(dx, g0, -1.6, a, .04, 1.6, PUIT, false);
        for (let i = 0; i < 8; i++) { const x = a + i * (b - a) / 8, y = h(x + (b - a) / 16, 0); box(x, Math.min(y, maa(x + .2, 0)) - .3, -1.6, x + (b - a) / 8, y, 1.6, i % 2 ? PUIT : PALK, false); } }
      silt(K, 'POKUKODA', 2, .45, dx + 1.75, 2.85, 0, PI / 2);
      K.uks(AX + AR + .3, 0, PI / 2, { to: 'saal', label: 'Astu pokukotta', w: 1.7 });
      { const y = maa(19, 7); box(18.94, y - .5, 6.34, 19.06, y + 1.6, 6.46, TUME); box(18.94, y - .5, 7.84, 19.06, y + 1.6, 7.96, TUME); box(18.95, y + .8, 6.2, 19.03, y + 1.8, 8.1, PUIT, false); silt(K, 'POKUMAA\nmetsas tasa', 1.7, .85, 19.05, y + 1.3, 7.15, PI / 2);
        nali(K, 'tahvel', 19.8, 7.1, 'Loe silti', ['samblamehi on rajal viis', 'ära astu samblale, nad magavad', 'torn on põhja pool', 'kiik on vaba, proovi'], { y, add: 'lugesid silti' }); }
      const leia = (n, g, i) => { const o = K.o; o.l = o.l || []; if (o.l.includes(i)) return; o.l.push(i); if (o.l.length < 5) g.toast('samblamehi leitud ' + o.l.length + '/5'); else { g.toast('KÕIK VIIS LEITUD', 'huge'); g.add(200, 'leidsid kõik samblamehed'); } };
      for (const [i, x, z, a, s, kyb, hoia, nimi, label, read] of [
        [0, -24, -5, 1.1, 1, 0xb5482e, 0, 'Nups', 'Tervita Nupsu', ['tsau, mina olen Nups', 'ma kasvan millimeetri aastas', 'sul on king lahti']],
        [1, -48, -27, .8, 1.3, 0xc8a22c, 1, 'Kõbi', 'Tervita Kõbit', ['ma hoian taevast üleval', 'käed väsisid juba kevadel', 'võta üks ots']],
        [2, -82, -58, .9, .8, 0x7a4a8a, 0, 'Tilk', 'Tervita Tilka', ['tilk. tilk. olen kõik öelnud', 'vihm on parim söök', 'sa lõhnad õlle järele']],
        [3, -27, 46, 2.9, 1.15, 0x3a6a8a, 0, 'Samblik', 'Tervita Samblikku', ['istu vaikselt, siis näed', 'mul on pohmell kuuskedest', 'see on minu känd']],
        [4, -68, 70, 2.4, .9, 0xd86a2a, 1, 'Mügar', 'Tervita Mügarat', ['HURRAA, KÜLALINE', 'kas sa tõid komme v', 'ma lähen kohe tagasi mättaks']]]) {
        const y = maa(x, z); olend(K, x, y - .04, z, a, s * 1.25, kyb, hoia); K.ring(x, z, .4 * s, y - .5, y + 1.6);
        box(x + 1.02, y - .3, z - .04, x + 1.1, y + .9, z + .04, TUME, false); silt(K, nimi, .7, .28, x + 1.06, y + 1, z + .06);
        nali(K, 'olend' + i, x, z, label, read, { y, r: 2, add: 'said tuttavaks: ' + nimi, p: 20, fn: (n, g) => leia(n, g, i) });
      }
      for (let i = 0; i < 46; i++) { const r = rng(i * 77 + 5); r(); const x = -55 + r() * 100, z = -45 + r() * 90; if (Math.hypot(x - AX, z - AZ) < 17 || Math.hypot(x - BX, z - BZ) < 10) continue; const y = maa(x, z); K.mesh(new T.SphereGeometry(.3 + r() * .5, 7, 4, 0, PI * 2, 0, PI / 2).scale(1, .7, 1), K.mat(i % 3 ? SAMBL : SAMBL2), x, y - .05, z); if (i % 4 == 0) { K.mesh(new T.CylinderGeometry(.05, .06, .25, 5), K.mat(0xe8e0c8), x + .7, y + .1, z); K.mesh(new T.SphereGeometry(.18, 8, 4, 0, PI * 2, 0, PI / 2), K.mat(0xb5382e), x + .7, y + .2, z); } }
      { const x = -30, z = -1, y = maa(x, z); K.mesh(new T.CylinderGeometry(.5, .6, .6, 9), K.mat(PALK), x, y + .25, z); K.ring(x, z, .55, y - .5, y + .55);
        nali(K, 'kand', x, z + 1, 'Uuri kändu', ['aastarõngaid on 80', 'keegi on siia õllekorgi peitnud', 'sipelgas vihastas'], { y, fx: 'pick', add: 'uurisid kändu', p: 15 }); }
      { const x = 24, z = -12, y = maa(x, z);
        for (const s of [-1.3, 1.3]) { for (const d of [-.9, .9]) tala(K, [x + s, maa(x + s, z + d) - .3, z + d], [x + s, y + 3.6, z], .09, PALK, 6); K.ring(x + s, z, .2, y - .5, y + 1); }
        tala(K, [x - 1.5, y + 3.6, z], [x + 1.5, y + 3.6, z], .1, TUME, 6);
        const kiik = new T.Group(); kiik.position.set(x, y + 3.6, z); K.g.add(kiik); K.lahti(kiik);
        const m = (geo, col, X, Y, Z) => { const q = new T.Mesh(geo, K.mat(col)); q.position.set(X, Y, Z); kiik.add(q); };
        for (const s of [-.9, .9]) m(new T.BoxGeometry(.07, 3, .07), TUME, s, -1.5, 0); m(new T.BoxGeometry(2, .1, .8), PUIT, 0, -3, 0);
        let aeg = 0; K.tick((dt, t) => { aeg = Math.max(0, aeg - dt); kiik.rotation.x = Math.sin(t * 1.9) * (aeg ? .6 * Math.min(1, aeg / 2) : .04); });
        nali(K, 'kiik', x, z + 1.8, 'Lükka külakiike', ['HUIII', 'kiik käib, süda ka', 'veel kõrgemale, tra', 'kõht jäi üles'], { y, add: 'lükkasid külakiike', p: 40, fn: () => { aeg = 7; } }); }
      { const x = -6, z = -32, y = maa(x, z), H = 8;
        for (const [a, b] of [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]]) { tala(K, [x + a, maa(x + a, z + b) - .4, z + b], [x + a * .75, y + H + 2.2, z + b * .75], .13, PALK, 6); K.ring(x + a, z + b, .18, y - 1, y + 2.4); }
        for (const h of [2.6, 5.3]) for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) tala(K, [x + a * 1.5, y + h, z + b * 1.5], [x + c * 1.5, y + h, z + d * 1.5], .06, TUME, 4);
        box(x - 1.5, y + H - .2, z - 1.5, x + 1.5, y + H, z + 1.5, PUIT, false); K.mesh(new T.ConeGeometry(2.4, 1.2, 4).rotateY(PI / 4), K.mat(TUME), x, y + H + 2.8, z);
        for (let i = 0; i < 24; i++) box(x + 1.55, y + i * .33, z - .4 + (i % 2) * .02, x + 1.65, y + i * .33 + .06, z + .4, TUME, false);
        K.uks(x + 1.9, z, PI / 2, { to: 'torn', label: 'Roni torni', y });
        silt(K, 'VAATETORN', 1.1, .3, x + .4, y + 2.1, z + 1.75); }
      { const x = 22, z = 6, y = maa(x, z); K.asi?.('pink', x, z, -PI / 2, { y }); K.iste(x, z, -PI / 2, { h: .45, y });
        const m = K.inimene({ x: 21, z: -4, y: maa(21, -4), a: 2.2, nimi: 'giid Liisu', pose: 'seisab', jutt: ['tere, räägi tasa, samblamehed magavad', 'maja on kahe kupliga, väiksem on tuba', 'ma olen kõik viis üles leidnud. kaks korda', 'mätast mitte tallata', 'sinu sõber küsis, kas neid süüa võib'], look: { top: 0x5a7a34, hair: 0xc89a50, age: 34, female: 1 } }); }
    },
    sees: {
      saal: { h: 7, tee(K) {
        pildid(K); const R = AR - .4, G = () => K.G;
        taust(K, AX, AZ, R, 0); porand(K, AX, AZ, R, 0, 0x8a6a44); ruumisein(K, AX, AZ, R, 4.4); lagi(K, AX, AZ, R, 4.4, 3, PAL);
        K.pind(AX - R, AZ - R, AX + R, AZ + R, (x, z) => (x - AX) ** 2 + (z - AZ) ** 2 < R * R ? 0 : -1e9); ringid(K, AX, AZ, R, -1, 5);
        for (const a of [.35, 2.3, 3.3, 4.2]) aken(K, AX + Math.sin(a) * (R - .08), 2.4, AZ + Math.cos(a) * (R - .08), a + PI, .65);
        K.uks(AX + R - .05, 0, -PI / 2, { to: null, label: 'Mine õue', w: 1.7 });
        K.uks(-3.1, 1.65, 1.83, { to: 'tuba', label: 'Mine väikesesse tuppa', w: 1.3 });
        K.mesh(uvs(new T.CylinderGeometry(.8, 1.1, 7, 12, 1, true), 3, 3), PAL, AX, 3.5, AZ); K.ring(AX, AZ, 1.15, -1, 5);
        for (let i = 0; i < 16; i++) { const a = -1.6 + i * .3, q = K.mesh(new T.BoxGeometry(1, .08, .42), K.mat(PUIT), AX + Math.sin(a) * 1.55, .25 + i * .27, AZ + Math.cos(a) * 1.55); q.rotation.y = a + PI / 2; K.mesh(new T.CylinderGeometry(.025, .025, .9, 4), K.mat(TUME), AX + Math.sin(a) * 2.02, .7 + i * .27, AZ + Math.cos(a) * 2.02); }
        for (let i = 0; i < 12; i++) { const a = -1.6 + i * .3; K.ring(AX + Math.sin(a) * 1.7, AZ + Math.cos(a) * 1.7, .35, .6, 3); }
        K.uks(AX + Math.sin(-1.9) * 1.6, AZ + Math.cos(-1.9) * 1.6, -1.9, { to: 'ules', label: 'Mine puutrepist üles', w: 1 });
        PILT = PILT || K.tex(512, 256, g => { const r = rng(9); for (let i = 0; i < 4; i++) { const X = i * 128; g.fillStyle = '#5a3a1e'; g.fillRect(X, 0, 128, 256); g.fillStyle = ['#cfe0d0', '#e8dcb8', '#c8d4e8', '#e4cfc0'][i]; g.fillRect(X + 8, 8, 112, 240); g.fillStyle = '#4a5a2a'; g.fillRect(X + 8, 190, 112, 58); for (let k = 0; k < 40; k++) { g.fillStyle = ['#6f8a3a', '#8fa648', '#56702c'][k % 3]; g.beginPath(); g.arc(X + 64 + (r() - .5) * 46, 135 + r() * 55, 13, 0, 7); g.fill(); } g.strokeStyle = '#d8d0a8'; g.lineWidth = 4; for (const d of [-16, 16]) { g.beginPath(); g.moveTo(X + 64 + d, 120); g.lineTo(X + 64 + d, 82); g.stroke(); g.fillStyle = '#fbf8ea'; g.beginPath(); g.arc(X + 64 + d, 76, 12, 0, 7); g.fill(); g.fillStyle = '#1a1a12'; g.beginPath(); g.arc(X + 64 + d + (i % 2 ? 3 : -3), 76, 5, 0, 7); g.fill(); } g.fillStyle = ['#b5482e', '#c8a22c', '#7a4a8a', '#3a6a8a'][i]; g.beginPath(); g.ellipse(X + 64, 52, 34, 22, 0, PI, 0); g.fill(); g.fillStyle = '#2a1a10'; g.fillRect(X + 50, 158, 28, 4); g.fillStyle = '#2a2414'; g.font = '18px Georgia'; g.textAlign = 'center'; g.fillText(['NUPS', 'KÕBI', 'TILK', 'SAMBLIK'][i], X + 64, 234); } });
        [2.5, 2.85, 3.55, 3.9].forEach((a, i) => { const q = new T.PlaneGeometry(1, 1.8), u = q.attributes.uv; for (let k = 0; k < 4; k++) u.setX(k, (i + u.getX(k)) / 4); const m = K.mesh(q, PILT, AX + Math.sin(a) * (R - .1), 1.9, AZ + Math.cos(a) * (R - .1)); m.rotation.y = a + PI; });
        nali(K, 'pildid', AX + Math.sin(3.2) * (R - 1.3), AZ + Math.cos(3.2) * (R - 1.3), 'Vaata pilte', ['see on Nups, noorena', 'Kõbi näeb välja nagu Kerb', 'silmad käivad mulle järele', 'kunstnik oli kannatlik mees'], { r: 1.8, add: 'käisid näitusel', p: 40 });
        { const x = 8.5, z = 5; K.asi('laud', x, z, 0, { w: 2.2, d: 1.1, col: 0xb98a52 }); for (let i = 0; i < 10; i++) K.mesh(new T.SphereGeometry(.09 + (i % 3) * .03, 6, 4), K.mat([SAMBL, SAMBL2, 0xb5482e, 0xd8d0a8][i % 4]), x - .9 + i * .2, .82, z + ((i % 3) - 1) * .28);
          const uus = K.lahti(olend(K, x, .76, z, PI, .45, 0xd8387a)); uus.visible = !!K.o.meister;
          nali(K, 'meister', x, z - 1.1, 'Meisterda samblamees', ['valmis. natuke viltu', 'silmad läksid kuklasse', 'see on Torja moodi', 'liim on juustes, tra'], { add: 'meisterdasid samblamehe', p: 80, fx: 'pick', fn: (n) => { K.o.meister = 1; uus.visible = true; uus.rotation.y = PI + (n % 3 - 1) * .6; } }); }
        { const x = 9, z = -6.2; K.asi('baarilett', x, z, -.7, { w: 2.4 }); const m = K.inimene({ x: 9.9, z: -7.2, a: -.7, nimi: 'perenaine Maarika', pose: 'tootab', jutt: ['taimetee on kuum, puhu', 'õlut ei ole, siin on lapsed', 'trepp kriiksub, see on normaalne', 'pirukas on seenega, tuttava seenega'], look: { top: 0x8a5a3a, hair: 0x6a4a2a, age: 48, female: 1 } });
          nali(K, 'tee', 8.1, -5.1, 'Joo taimeteed (2 €)', ['maitseb nagu heinamaa', 'soojendab kõhtu', 'see oli vist sammal'], { hind: 2, fx: 'gulp', add: 'jõid metsateed', p: 20 });
          nali(K, 'pirukas', 9.7, -5.4, 'Söö seenepirukas (3 €)', ['kuum, AI', 'seen oli tuttav', 'võtaks teise ka'], { hind: 3, fx: 'gulp', add: 'sõid seenepiruka', p: 20, r: 1 }); }
        K.asi('pink', 3, 6.9, PI, {}); K.iste(3, 6.9, PI, { h: .45 });
        K.valgus(AX + 3, 3.6, AZ + 2, 0xffdfae, 9, 18); K.valgus(AX - 4, 3.4, AZ - 3, 0xffd9a0, 8, 16); K.valgus(AX + 3, 3, AZ - 5, 0xfff0d0, 6, 12);
      } },
      tuba: { h: 5, tee(K) {
        pildid(K); const R = BR - .35;
        taust(K, BX, BZ, R, 0); porand(K, BX, BZ, R, 0, 0x7d6a3e); ruumisein(K, BX, BZ, R, 3.4); lagi(K, BX, BZ, R, 3.4, 2, KATUS);
        K.pind(BX - R, BZ - R, BX + R, BZ + R, (x, z) => (x - BX) ** 2 + (z - BZ) ** 2 < R * R ? 0 : -1e9); ringid(K, BX, BZ, R, -1, 4);
        for (const a of [-1.9, -.7, .4]) aken(K, BX + Math.sin(a) * (R - .08), 2.2, BZ + Math.cos(a) * (R - .08), a + PI, .5);
        K.uks(-3.6, 1.75, -1.31, { to: 'saal', label: 'Mine tagasi saali', w: 1.3 });
        for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1 + (i % 5) * .55; K.mesh(new T.SphereGeometry(.22 + (i % 3) * .08, 7, 4, 0, PI * 2, 0, PI / 2).scale(1, .35, 1), K.mat(i % 2 ? SAMBL : SAMBL2), BX - 1 + Math.sin(a) * r * .8, .01, BZ + Math.cos(a) * r); }
        const u = olend(K, BX - 3.4, 0, BZ - 1.5, 1.1, 1.3, 0x3a6a8a); K.lahti(u); K.ring(BX - 3.4, BZ - 1.5, .5);
        olend(K, BX - 2.2, 0, BZ + 3.4, 2.6, .8, 0xc8a22c, 1); K.ring(BX - 2.2, BZ + 3.4, .35);
        let ars = 0; K.tick((dt, t) => { ars = Math.max(0, ars - dt); u.position.y = ars ? Math.abs(Math.sin(t * 6)) * .35 : 0; u.scale.y = ars ? 1 : .8 + Math.sin(t * 1.4) * .02; });
        nali(K, 'arata', BX - 2.3, BZ - 1, 'Ärata magaja', ['KES, MIS, KEVAD V', 'lase veel kolm kuud', 'mine ära, ma näen und seenest'], { add: 'äratasid talveunest samblamehe', p: 40, fn: () => { ars = 2.5; } });
        K.asi('diivan', BX + .4, BZ - 3.7, 0, { col: 0x5a7a34 }); K.iste(BX + .4, BZ - 3.6, 0, { h: .45 });
        K.asi('raamaturiiul', BX - .5, BZ + 4.4, PI, {});
        nali(K, 'raamat', BX - .5, BZ + 3.3, 'Loe muinasjuttu', ['elas kord mätas, kes tahtis linna', 'mätas jõudis bussi peale', 'lõpp oli ilus: mätas tuli koju'], { add: 'lugesid muinasjutu lõpuni', p: 30 });
        K.valgus(BX, 2.8, BZ, 0xffe8b8, 9, 14);
      } },
      ules: { h: 6, tee(K) {
        pildid(K); const R = 7.6;
        taust(K, AX, AZ, R, Y1); porand(K, AX, AZ, R, Y1, 0x97744a); ruumisein(K, AX, AZ, R, 2.6, Y1); lagi(K, AX, AZ, R, Y1 + 2.6, 4.5, KATUS);
        K.pind(AX - R, AZ - R, AX + R, AZ + R, (x, z) => (x - AX) ** 2 + (z - AZ) ** 2 < R * R ? Y1 : -1e9); ringid(K, AX, AZ, R, Y1, Y1 + 3);
        for (const a of [1.55, .2, 2.8, -.6]) aken(K, AX + Math.sin(a) * (R - .08), Y1 + 1.5, AZ + Math.cos(a) * (R - .08), a + PI, .7);
        K.mesh(uvs(new T.CylinderGeometry(.55, .8, 7, 12, 1, true), 2, 3), PAL, AX, Y1 + 3.5, AZ); K.ring(AX, AZ, .8, Y1, Y1 + 3);
        K.uks(AX - 1, AZ - .4, -1.19, { to: 'saal', label: 'Mine alla', y: Y1, w: 1 });
        for (let i = 0; i < 7; i++) { const a = i * .9, x = AX + Math.sin(a) * 6.6, z = AZ + Math.cos(a) * 6.6; olend(K, x, Y1, z, a + PI, .5 + (i % 3) * .2, [0xb5482e, 0xc8a22c, 0x7a4a8a, 0x3a6a8a, 0xd86a2a][i % 5], i % 2); K.ring(x, z, .3, Y1, Y1 + 1.5); }
        nali(K, 'loe', AX, AZ + 5.4, 'Loenda samblamehed üle', ['seitse', 'kaheksa, sina kaasa', 'seitse ja pool'], { y: Y1, add: 'pidasid loendust', p: 30, r: 1.6 });
        for (const s of [-1, 1]) { K.mesh(new T.CylinderGeometry(.55, .65, .4, 10), K.mat(s < 0 ? 0xb5482e : 0xc8a22c), AX + s * 3.4, Y1 + .2, AZ - 2); K.ring(AX + s * 3.4, AZ - 2, .5, Y1, Y1 + .4); K.iste(AX + s * 3.4, AZ - 2, 0, { h: .4, y: Y1 }); }
        nali(K, 'kusi', AX + 5.6, AZ, 'Sosista puule', ['puu kuulas. puu ei vasta', 'ära räägi Alxile', 'puu kahiseb: jajah'], { y: Y1, add: 'rääkisid puuga', p: 20 });
        K.valgus(AX + 3, Y1 + 2.6, AZ + 2, 0xffe0b0, 9, 16); K.valgus(AX - 3, Y1 + 2.6, AZ - 3, 0xffd8a0, 7, 14);
      } },
      torn: { h: 3, valis: true, auk: false, tee(K) {
        const W = K.G?.W, x = -6, z = -32, y = W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, Y = y + 8;
        for (const [a, b] of [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]]) tala(K, [x + a, y - .4, z + b], [x + a * .75, Y + 2.2, z + b * .75], .13, PALK, 6);
        K.box(x - 1.5, Y - .2, z - 1.5, x + 1.5, Y, z + 1.5, K.mat(PUIT), false); K.pind(x - 1.5, z - 1.5, x + 1.5, z + 1.5, Y);
        for (const [a, b, c, d] of [[-1.5, -1.5, 1.5, -1.5], [1.5, -1.5, 1.5, 1.5], [1.5, 1.5, -1.5, 1.5], [-1.5, 1.5, -1.5, -1.5]]) { tala(K, [x + a, Y + 1, z + b], [x + c, Y + 1, z + d], .05, TUME, 4); K.takista(x + Math.min(a, c) - .05, Y, z + Math.min(b, d) - .05, x + Math.max(a, c) + .05, Y + 1, z + Math.max(b, d) + .05); }
        K.mesh(new T.ConeGeometry(2.4, 1.2, 4).rotateY(PI / 4), K.mat(TUME), x, Y + 2.8, z);
        K.uks(x + 1.45, z, -PI / 2, { to: null, label: 'Roni alla', y: Y, w: 1 });
        nali(K, 'vaade', x, z - .8, 'Vaata metsa', ['mets, mets, soo, mets', 'kuplid paistavad nagu kaks mätast', 'keegi väike lehvitas all', 'siit ei paista ühtegi poodi'], { y: Y, add: 'vaatasid üle metsa', p: 60 });
        nali(K, 'huik', x - .8, z + .6, 'Hõika metsa', ['HUUU', 'kaja ütles: tasa', 'samblamehed pahandavad'], { y: Y, fx: 'baa', add: 'äratasid metsa' });
      } }
    }, tapp: []
  });
}
