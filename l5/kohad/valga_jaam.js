// Valga station of 1949: the long yellow Stalin-time house with the tall square tower, the high waiting hall with chandeliers and the platform. Frame: the middle of the house, +z the tracks, -z the town, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const A = { jaam: [0, 0, 256, 56], buss: [256, 0, 256, 56], kell: [0, 64, 128, 128], tabel: [256, 64, 256, 160], kassa: [0, 200, 256, 48], kohvik: [0, 256, 256, 48], plakat: [0, 304, 160, 208] };
  const atlas = K => { const m = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250, f = FNT) => { g.fillStyle = c; g.font = `${px}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); };
    g.clearRect(0, 0, 512, 512); F('#f4f2ea', 0, 0, 256, 56); S('VALGA', 128, 30, 44, '#17181a'); F('#1f3550', 256, 0, 256, 56); S('BUSSIJAAM', 384, 30, 34, '#ffffff');
    g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc(64, 128, 63, 0, 7); g.fill(); g.fillStyle = '#f6f4ee'; g.beginPath(); g.arc(64, 128, 55, 0, 7); g.fill(); g.strokeStyle = '#17181a'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 4; g.beginPath(); g.moveTo(64 + Math.sin(a) * 44, 128 - Math.cos(a) * 44); g.lineTo(64 + Math.sin(a) * 52, 128 - Math.cos(a) * 52); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(37, 112); g.lineTo(64, 128); g.lineTo(96, 100); g.stroke();
    F('#0b1018', 256, 64, 256, 160); S('VÄLJUMINE', 384, 82, 22, '#ffd23a'); [['06:05 TARTU', 'õigel ajal'], ['11:30 ELVA', 'vist'], ['16:48 TARTU', 'juht sööb'], ['99:99 RIIA', 'vaata teist ust']].forEach(([a, b], i) => { g.textAlign = 'left'; g.font = 'bold 15px monospace'; g.fillStyle = '#fff'; g.fillText(a, 264, 112 + i * 30); g.fillStyle = '#8fe08a'; g.fillText(b, 408, 112 + i * 30, 100); });
    F('#f4f2ea', 0, 200, 256, 48); S('KASSA SULETUD', 128, 225, 28, '#a22a20'); F('#7a2a20', 0, 256, 256, 48); S('PUHVET', 128, 282, 34, '#ffe0a0');
    F('#2f4a36', 0, 304, 160, 208); F('#f4f2ea', 8, 312, 144, 192); S('SÕIDA RONGIGA', 80, 336, 18, '#2f4a36', 136); F('#e8661a', 22, 380, 116, 46); F('#22262c', 32, 388, 96, 16); g.fillStyle = '#22262c'; for (const x of [46, 114]) { g.beginPath(); g.arc(x, 430, 10, 0, 7); g.fill(); } S('Tartusse', 80, 466, 20, '#33261b', 136); S('istudes', 80, 490, 18, '#33261b', 136);
  }); m.alphaTest = .5; m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  const katus = (K, x0, z0, x1, z1, y, h, col) => { const zm = (z0 + z1) / 2, d = Math.min((z1 - z0) / 2, (x1 - x0) / 2), a = [x0 - .5, y, z1 + .5], b = [x1 + .5, y, z1 + .5], c = [x1 + .5, y, z0 - .5], e = [x0 - .5, y, z0 - .5], p = [x0 + d, y + h, zm], q = [x1 - d, y + h, zm]; K.mesh(tyk([[a, b, q, p], [c, e, p, q], [b, c, q], [e, a, p]]), K.mat(col)); };
  const KOLL = 0xe6c88a, VALGE = 0xf4f0e4, KLAAS = 0x34465a, KATUS = 0x6a3e36, TUME = 0x2b2622, KIVI = 0x8d8a82;
  Koht({
    id: 'valga_jaam', nimi: 'Valga jaam', x: 80139, z: 182487, a: .2, r: 75, kaugus: 700, etak: [394875], jata: false, takso: [80131, 182462, 0.2], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(8, 29, 8), K.mat(KOLL), -12, 14.5, -10.7); K.mesh(new T.ConeGeometry(4, 6, 4), K.mat(KATUS), -12, 32, -10.7).rotation.y = PI / 4; K.mesh(new T.BoxGeometry(76, 8, 15), K.mat(KOLL), 0, 4, -2); },
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), at = atlas(K);
      const plokk = (x0, z0, x1, z1, h) => { B(x0, -.5, z0, x1, h, z1, KOLL, true); B(x0 - .12, -.5, z0 - .12, x1 + .12, .8, z1 + .12, KIVI); B(x0 - .35, h - .45, z0 - .35, x1 + .35, h, z1 + .35, VALGE); B(x0 - .1, h - .9, z0 - .1, x1 + .1, h - .75, z1 + .1, VALGE); };
      plokk(-12.4, -18, 4, -4, 8); plokk(26, -18, 43, -4, 8); plokk(4, -18.6, 26, 5, 12); plokk(-39.7, -7.8, 4, 7, 6.4); plokk(26, -7.8, 37.1, 7, 6.4); plokk(-39.7, 7, -31.7, 9.4, 6.4); B(-16, -.5, -14.7, -12, 8, -7.8, KOLL, true);
      katus(K, -12.4, -18, 4, -4, 8, 3.2, KATUS); katus(K, 26, -18, 43, -4, 8, 3.2, KATUS); katus(K, -39.7, -7.8, 4, 7, 6.4, 3, KATUS); katus(K, 26, -7.8, 37.1, 7, 6.4, 3, KATUS);
      for (const s of [-1, 1]) { const q = [[15 + s * 11.6, 12, 5.5], [15, 15.6, 5.5], [15, 15.6, -19.1], [15 + s * 11.6, 12, -19.1]]; K.mesh(tyk([s < 0 ? q : [...q].reverse()]), c(KATUS)); }
      for (const [z, s] of [[5, 1], [-18.6, -1]]) { const q = [[4, 12, z], [26, 12, z], [15, 15.4, z]]; K.mesh(tyk([s > 0 ? q : [q[1], q[0], q[2]]]), c(KOLL)); K.mesh(new T.CircleGeometry(.8, 12), c(VALGE), 15, 13.3, z + s * .03).rotation.y = s > 0 ? 0 : PI; K.mesh(new T.CircleGeometry(.6, 12), c(KLAAS), 15, 13.3, z + s * .06).rotation.y = s > 0 ? 0 : PI; }
      const aken = (x, z, y, w, h, a, kaar = false) => { const s = Math.sin(a), q = Math.cos(a), k = (u, o, wd, y0, y1, col) => K.kastR(x + q * u + s * o, z - s * u + q * o, a, wd / 2, .02, y0, y1, c(col), false);
        k(0, .04, w + .3, y - .15, y + h + .1, VALGE); k(0, .07, w, y, y + h, KLAAS); k(0, .1, .07, y, y + h, VALGE); k(0, .1, w, y + h * .68, y + h * .68 + .08, VALGE);
        if (kaar) for (const [r, o, col] of [[w / 2 + .15, .05, VALGE], [w / 2, .08, KLAAS]]) { const d = K.mesh(new T.CircleGeometry(r, 10, 0, PI), c(col), x + s * o, y + h + .1, z + q * o); d.rotation.y = a; } };
      for (const x of [7.3, 11.1, 18.9, 22.7]) { aken(x, -18.6, 2.2, 2.2, 6.3, PI, true); aken(x, 5, 2.2, 2.2, 6.3, 0, true); }
      for (const x of [-9, -5.6, -2.2, 1.2, 29, 32.4, 35.8, 39.2]) for (const y of [1.4, 4.7]) aken(x, -18, y, 1.3, 2, PI);
      for (const x of [-29, -25.4, -21.8, -18.2, -14.6, -11, -7.4, -3.8, -.2, 29, 33]) { aken(x, 7, 1.4, 1.5, 2.6, 0); if (x < -16) aken(x, -7.8, 1.4, 1.5, 2.6, PI); }
      for (const x of [-37.6, -33.8]) aken(x, 9.4, 1.4, 1.5, 2.6, 0);
      for (const z of [-4.5, 0, 4.5]) { aken(-39.7, z, 1.4, 1.5, 2.6, -H2); aken(37.1, z, 1.4, 1.5, 2.6, H2); } for (const z of [-15, -11, -7]) for (const y of [1.4, 4.7]) aken(43, z, y, 1.3, 2, H2);
      for (const x of [4.5, 9.2, 13, 17, 20.8, 25.5]) { B(x - .35, .8, -18.82, x + .35, 11, -18.6, VALGE); B(x - .35, .8, 5, x + .35, 11, 5.22, VALGE); }
      for (const x of [12.2, 13.6, 16.4, 17.8]) { K.mesh(new T.CylinderGeometry(.25, .3, 4.4, 10), c(VALGE), x, 2.2, -20.1); K.ring(x, -20.1, .3, -1, 4); } B(11.6, 4.4, -20.5, 18.4, 5.1, -18.6, VALGE);
      B(13.6, 0, -18.7, 16.4, 3.6, -18.64, VALGE); B(13.8, 0, -18.74, 16.2, 3.3, -18.7, 0x6a4020); for (const x of [14.3, 15.7]) B(x - .4, 1, -18.76, x + .4, 2.9, -18.74, KLAAS); B(11.6, -.4, -20.6, 18.4, .1, -18.6, KIVI);
      pilt(K, at, 'jaam', 15, 5.75, -18.85, 4.6, 1, PI); pilt(K, at, 'buss', -24, 4.9, -7.92, 3.6, .8, PI); pilt(K, at, 'jaam', -24, 4.9, 7.12, 3.6, .8);
      const tx = -12, tz = -10.7, kast = (hw, y0, y1, col, s = false) => B(tx - hw, y0, tz - hw, tx + hw, y1, tz + hw, col, s);
      kast(4, -.5, 24.5, KOLL, true); for (const y of [8, 12.2, 16.4, 20.6]) kast(4.15, y, y + .25, VALGE);
      for (const x of [-4, 4]) for (const z of [-4, 4]) B(tx + x - .3, .8, tz + z - .3, tx + x + .3, 24.5, tz + z + .3, VALGE);
      kast(4.5, 24.5, 25.2, VALGE); kast(4.2, 25.2, 25.4, KIVI); for (const s of [-1, 1]) for (let q = -4.1; q <= 4.1; q += .82) { B(tx + q - .07, 25.4, tz + s * 4.15 - .07, tx + q + .07, 26.3, tz + s * 4.15 + .07, VALGE); B(tx + s * 4.15 - .07, 25.4, tz + q - .07, tx + s * 4.15 + .07, 26.3, tz + q + .07, VALGE); }
      for (const s of [-1, 1]) { B(tx - 4.25, 26.3, tz + s * 4.15 - .1, tx + 4.25, 26.45, tz + s * 4.15 + .1, VALGE); B(tx + s * 4.15 - .1, 26.3, tz - 4.25, tx + s * 4.15 + .1, 26.45, tz + 4.25, VALGE); }
      kast(2.8, 25.4, 30, KOLL); kast(3.1, 30, 30.5, VALGE); K.mesh(new T.ConeGeometry(3.9, 3.4, 4), c(KATUS), tx, 32.2, tz).rotation.y = PI / 4; B(tx - .08, 33.8, tz - .08, tx + .08, 36.5, tz + .08, TUME); K.mesh(K.sph(.25), c(0xd8b040), tx, 34.3, tz);
      for (const [x, z, a] of [[0, -4, PI], [4, 0, H2], [-4, 0, -H2], [0, 4, 0]]) { for (const y of [10, 14.2, 18.4]) aken(tx + x, tz + z, y, 1.2, 2, a); aken(tx + x, tz + z, 22, 1.4, 1.6, a, true); aken(tx + x * .7, tz + z * .7, 26.6, 1.2, 2.2, a, true); }
      for (const [x, z, a] of [[0, -4.12, PI], [-4.12, 0, -H2]]) pilt(K, at, 'kell', tx + x, 6.3, tz + z, 2, 2, a);
      B(-44, -.4, 9.4, 50, .35, 16, 0x8d8a84, true); B(-44, .35, 15.85, 50, .362, 16, 0xe8e6e0); B(-44, .35, 15.2, 50, .362, 15.35, 0xe6c22e);
      for (let x = -36; x <= 44; x += 16) { B(x - .07, .35, 10.2, x + .07, 4.6, 10.34, 0x2e4a3a, true); B(x - .45, 4.6, 10.05, x + .45, 4.75, 10.5, VALGE); }
      const pink = (x, z, a) => { const s = Math.sin(a), q = Math.cos(a), k = (o, y0, y1, hw, hd, col) => K.kastR(x + s * o, z + q * o, a, hw, hd, y0, y1, c(col), false); k(0, .76, .83, .9, .23, 0x6a4a28); k(-.24, .9, 1.25, .9, .04, 0x6a4a28); k(0, .35, .76, .75, .18, TUME); K.takista(x - .9, .35, z - .25, x + .9, 1.2, z + .25); K.iste(x, z, a, { h: .48, y: .35 }); };
      for (const x of [-20, -4, 22, 34]) pink(x, 10.6, 0);
      K.mesh(new T.CylinderGeometry(.22, .28, 3.2, 8), c(TUME), 46, 1.9, 14.6); B(44.4, 3.3, 14.45, 46.2, 3.55, 14.75, TUME); K.ring(46, 14.6, .3, 0, 3);
      K.uks(15, -18.85, PI, { to: 'saal', label: 'Mine ootesaali', w: 2 }); K.uks(15, 5.25, 0, { to: 'saal', label: 'Mine ootesaali', w: 2 });
      B(14, 0, 5.04, 16, 3.2, 5.1, VALGE); B(14.15, 0, 5.1, 15.85, 2.95, 5.13, 0x6a4020); B(14.4, 1, 5.13, 15.6, 2.6, 5.15, KLAAS);
      K.tegu({ id: 'torn', x: -17.4, z: -10.7, r: 1.8, label: 'Vaata torni', fn() { K.G.say(K.G.P, K.pick(['seitse korrust, üks mees vaatab', 'kael läks kangeks', 'sealt näeb vist Lätit ja homset'])); } });
      K.tegu({ id: 'kraana', x: 45, z: 13.4, y: .35, r: 1.6, label: 'Keera veekraani', fn() { const g = K.G; g.fx('clank'); g.say(g.P, K.pick(['auruvedur jäi hiljaks', 'tilkagi ei tule', 'rooste jäi pihku'])); } });
    },
    sees: {
      saal: {
        h: 8, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), at = atlas(K), X0 = 3, X1 = 27, Z0 = -18.2, Z1 = 4.6, H = 8, SEIN = 0xe8d6a8, PUIT = 0x7a4c28, MARMOR = 0xd8cfc0;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, MARMOR); for (let x = X0 + 1; x < X1 - 1; x += 1.6) for (let z = Z0 + 1; z < Z1 - 1; z += 1.6) B(x, 0, z, x + .8, .004, z + .8, 0x9a8a78);
          B(X0, H, Z0, X1, H + .15, Z1, 0xf4ecd8); for (let x = X0 + 4; x < X1; x += 4) B(x - .12, H - .3, Z0, x + .12, H, Z1, VALGE); for (let z = Z0 + 4.5; z < Z1; z += 4.5) B(X0, H - .28, z - .12, X1, H, z + .12, VALGE);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, H, z1, SEIN, true);
          for (const [x0, z0, x1, z1] of [[X0, Z0, X0 + .04, Z1], [X1 - .04, Z0, X1, Z1], [X0, Z0, X1, Z0 + .04], [X0, Z1 - .04, X1, Z1]]) { B(x0, 0, z0, x1, 1.3, z1, PUIT); B(x0, H - .7, z0, x1, H - .4, z1, VALGE); }
          for (const x of [7.3, 11.1, 18.9, 22.7]) for (const [z, s] of [[Z0, 1], [Z1, -1]]) { B(x - 1.2, 2, z, x + 1.2, 5.8, z + s * .05, VALGE); B(x - 1.05, 2.15, z, x + 1.05, 5.65, z + s * .07, 0xbfd8ee); B(x - .04, 2.15, z, x + .04, 5.65, z + s * .09, VALGE); B(x - 1.05, 4.4, z, x + 1.05, 4.48, z + s * .09, VALGE); const d = K.mesh(new T.CircleGeometry(1.1, 12, 0, PI), c(0xbfd8ee), x, 5.8, z + s * .06); d.rotation.y = s > 0 ? 0 : PI; }
          for (const x of [8.5, 21.5]) for (const z of [-12.5, -1.5]) { K.mesh(new T.CylinderGeometry(.38, .44, H, 12), c(MARMOR), x, H / 2, z); B(x - .55, 0, z - .55, x + .55, .3, z + .55, VALGE); B(x - .55, H - .5, z - .55, x + .55, H - .2, z + .55, VALGE); K.ring(x, z, .45, 0, H); }
          K.uks(15, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 2 }); K.uks(15, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 2 }); K.uks(X0 + .1, -7, H2, { to: 'torn', label: 'Roni torni', w: 1.2 }); B(X0, 0, -7.7, X0 + .07, 2.5, -6.3, PUIT);
          for (const z of [-11, -3]) { B(14.98, 5.6, z - .02, 15.02, H, z + .02, TUME); for (const [r, y, n] of [[1.3, 5.4, 10], [.75, 6.1, 6]]) { const t = K.mesh(new T.TorusGeometry(r, .06, 6, 18), c(0xd8b040), 15, y, z); t.rotation.x = H2; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; K.mesh(K.sph(.12, 6, 4), c(0xfff0c0, { emissive: 0xffd878 }), 15 + Math.cos(a) * r, y + .18, z + Math.sin(a) * r); K.mesh(new T.ConeGeometry(.05, .25, 5), c(0xe8f4ff, { emissive: 0x506070 }), 15 + Math.cos(a) * r, y - .2, z + Math.sin(a) * r).rotation.x = PI; } } }
          K.valgus(15, 5.2, -11, 0xfff0d0, 9, 18); K.valgus(15, 5.2, -2, 0xfff0d0, 9, 18); K.valgus(5, 3.5, -12, 0xffe8c0, 4, 8);
          pilt(K, at, 'kell', X1 - .08, 4.2, -7, 1.6, 1.6, -H2); pilt(K, at, 'tabel', X1 - .08, 2.4, -7, 2.8, 1.75, -H2);
          K.tegu({ id: 'tabloo', x: X1 - 1.3, z: -7, r: 1.4, label: 'Loe tabloot', fn() { G().say(G().P, K.pick(['Tartu rong läheb, millal ise tahab', 'Riia on tabelis viisakusest', 'kirjas on: juht sööb'])); } });
          B(X0, 0, -15.6, 5.2, 1.05, -12.6, PUIT, true); B(X0, 1.05, -15.65, 5.3, 1.12, -12.55, TUME); for (const z of [-15.55, -12.65]) B(5.1, 1.12, z - .05, 5.2, 2.6, z + .05, VALGE); B(5.1, 2.6, -15.6, 5.2, 2.75, -12.6, VALGE); pilt(K, at, 'kassa', 5.22, 3.05, -14.1, 2.4, .45, H2);
          const kassa = K.inimene({ x: 4.2, z: -14.1, a: H2, pose: 'tootab', nimi: 'Valve', look: { age: 64, woman: true, hair: 0xb8a898, top: 0x4a5a7a, skin: 0xecc4a4 }, jutt: ['pilet rongist, mina olen ajalugu', 'see saal nägi aurikuid', 'jalad pingilt', 'Läti bussi ära minult küsi'] });
          K.tegu({ id: 'kassa', x: 6, z: -14.1, r: 1.3, label: 'Osta pilet kassast', fn() { G().say(kassa, K.pick(['suletud. kirjas ju on', 'rongis müüakse, mine', 'mul on ainult 1987. aasta pilet'])); } });
          B(23.4, 0, -16.2, 23.9, 1.1, -12.4, PUIT, true); B(23.3, 1.1, -16.3, 24, 1.18, -12.3, TUME); B(26.4, 0, -16.2, X1, 2.4, -12.4, PUIT, true); for (const y of [1.2, 1.75]) for (let z = -16; z < -12.5; z += .28) K.mesh(new T.CylinderGeometry(.07, .07, .34, 7), c([0x6a3a10, 0x2f6a3a, 0xc8a040][(z * 7 & 3) % 3]), 26.34, y + .17, z); pilt(K, at, 'kohvik', 23.28, 2.9, -14.3, 2.6, .5, -H2);
          for (const z of [-15.4, -14.6]) K.mesh(new T.CylinderGeometry(.09, .09, .22, 8), c(0xd8dce0), 23.65, 1.3, z);
          const puh = K.inimene({ x: 25.2, z: -14.3, a: -H2, pose: 'tootab', nimi: 'Lembit', look: { age: 49, hair: 0x3a2a1c, beard: true, top: 0xf0ece0, skin: 0xd8a47c }, jutt: ['pirukas on eilne ja uhke', 'laual ei magata', 'soljanka sai otsa koos hommikuga'] });
          K.tegu({ id: 'olu', x: 22.4, z: -15, r: 1.2, label: 'Osta õlu 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(puh, 'raha enne'); g.drink('beer'); g.say(puh, K.pick(['rongiks jõudu', 'klaas tagasi', 'oota istudes'])); } });
          K.tegu({ id: 'pirukas', x: 22.4, z: -13.2, r: 1.2, label: 'Osta pirukas 2 €', fn() { const g = G(), o = K.o; if (!g.maksa(2)) return g.say(puh, 'pirukas maksab'); g.fx('gulp'); o.pirukas = (o.pirukas || 0) + 1; g.say(g.P, K.pick(['kapsas. vist', 'liha jäi teise otsa', 'hea, ära küsi'])); if (o.pirukas == 1) g.add(20, 'sõid Valga jaama piruka'); } });
          for (const z of [-15, -13.6]) K.asi('baaripukk', 22.4, z, 0);
          for (const x of [9, 21]) for (const z of [-8.5, -5.5]) { B(x - 1.6, .42, z - .4, x + 1.6, .49, z + .4, 0xb07838); B(x - 1.6, .5, z - .05, x + 1.6, 1.2, z + .05, 0xb07838); for (const e of [-1.45, 1.45]) B(x + e - .05, 0, z - .4, x + e + .05, .8, z + .4, TUME); K.takista(x - 1.6, 0, z - .4, x + 1.6, 1, z + .4); K.iste(x - .7, z + .22, 0, { h: .49 }); K.iste(x + .7, z - .22, PI, { h: .49 }); }
          const ants = K.inimene({ x: 9.7, z: -5.72, a: PI, pose: 'istub', nimi: 'Koit', look: { age: 58, hair: 0x8a8278, top: 0x4a5a3a, skin: 0xd9a27c }, jutt: ['ootan Tartu rongi teisipäevast', 'kott on kurke täis', 'jaam on suurem kui minu küla', 'torni ei lasta, ütlesid. mina käisin'] });
          K.inimene({ x: 20.3, z: -8.28, a: 0, pose: 'istub', nimi: 'Kadri', look: { age: 24, woman: true, hair: 0xd8b060, top: 0x8a3a6a, skin: 0xf0c8a8 }, jutt: ['ma lähen üle piiri poodi', 'aku on 3%, ära sega', 'lühter teeb ilusaid selfisid'] });
          K.tegu({ id: 'kurk', x: 11.2, z: -4.6, r: 1.2, label: 'Küsi kurki', fn() { const g = G(), o = K.o; if (o.kurk) return g.say(ants, 'üks mehe kohta'); o.kurk = 1; g.fx('gulp'); g.say(ants, 'võta, ära tilguta', 2.6); g.add(15, 'said jaamas hapukurgi'); } });
          pilt(K, at, 'plakat', X0 + .08, 2.3, -2, 1.2, 1.56, H2);
          B(X1 - .7, 0, -2.5, X1, 2.2, .1, 0x5a6a72, true); for (let z = -2.4; z < 0; z += .5) for (let y = .15; y < 2; y += .65) { B(X1 - .73, y, z, X1 - .7, y + .55, z + .42, 0x7a8a92); B(X1 - .76, y + .25, z + .3, X1 - .73, y + .32, z + .36, TUME); }
          K.tegu({ id: 'kapp', x: X1 - 1.6, z: -1.2, r: 1.2, label: 'Proovi pagasikappi', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['kinni, keegi hoiab seal suitsuräime', 'tühi nagu lubadus', 'leidsin ühe kinda'])); } });
        }
      },
      torn: {
        h: 3, valis: true, auk: false, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), Y = 25.4, X0 = -16, X1 = -8, Z0 = -14.7, Z1 = -6.7;
          K.pind(X0, Z0, X1, Z1, Y); B(X0 - .2, Y - .3, Z0 - .2, X1 + .2, Y, Z1 + .2, KIVI);
          for (const [x0, z0, x1, z1] of [[X0, Z0, X1, Z0], [X1, Z0, X1, Z1], [X1, Z1, X0, Z1], [X0, Z1, X0, Z0]]) { const L = Math.hypot(x1 - x0, z1 - z0); for (let q = .4; q < L; q += .8) { const x = x0 + (x1 - x0) * q / L, z = z0 + (z1 - z0) * q / L; B(x - .07, Y, z - .07, x + .07, Y + 1, z + .07, VALGE); } B(Math.min(x0, x1) - .1, Y + 1, Math.min(z0, z1) - .1, Math.max(x0, x1) + .1, Y + 1.16, Math.max(z0, z1) + .1, VALGE); K.takista(Math.min(x0, x1) - .1, Y, Math.min(z0, z1) - .1, Math.max(x0, x1) + .1, Y + 2.4, Math.max(z0, z1) + .1); }
          B(-13.6, Y, -12.3, -10.4, Y + 2.7, -9.1, KOLL, true); B(-13.8, Y + 2.7, -12.5, -10.2, Y + 2.95, -8.9, VALGE); B(-12.6, Y, -9.1, -11.4, Y + 2.2, -9.05, 0x6a4020); B(-12.05, Y + 3, -10.75, -11.95, Y + 6, -10.65, TUME);
          K.uks(-12, -9, 0, { to: 'saal', label: 'Mine alla', y: Y, w: 1.2 });
          K.tegu({ id: 'rongid', x: -12, z: -7.6, y: Y, r: 1.2, label: 'Vaata rööpaid', fn() { G().say(G().P, K.pick(['rööbastel pole kedagi', 'üks kaubavagun magab', 'sealt tuleb... ei, vares'])); } });
          K.tegu({ id: 'lati', x: -15, z: -10.7, y: Y, r: 1.3, label: 'Vaata Lätti', fn() { const g = G(), o = K.o; g.say(g.P, K.pick(['näeb välja nagu Eesti, aga odavam', 'TERE LÄTI', 'keegi lehvitas, vist pood'])); if (!o.lati) { o.lati = 1; g.add(30, 'vaatasid jaamatornist Lätti'); } } });
          K.tegu({ id: 'sylita', x: -9, z: -13.4, y: Y, r: 1.3, label: 'Sülita alla', fn() { const g = G(); g.fx('splash'); g.say(g.P, K.pick(['loendasin kolm sekundit', 'tuul tõi tagasi', 'keegi vaatas üles, peida'])); } });
          B(-9, Y, -14.4, -8.6, Y + 1.3, -14, TUME, true); K.mesh(new T.CylinderGeometry(.11, .14, .6, 8), c(0x8a7038), -8.8, Y + 1.45, -14.2).rotation.x = H2;
        }
      }
    }
  });
}
