// Iloni Imedemaa: the yellow old house on Kooli street as a picture-book world; gallery, drawing studio and play loft with invented characters, big figures in the yard. Frame: +z Kooli street, -z the yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe8c060, VALGE = 0xf6f0dc, KATUS = 0x9a4634, KLAAS = 0x33495a, PUIT = 0x8a5a34, MUST = 0x25201c;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const kord = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const tahk = (K, q, col, two) => { const p = [], add = l => { for (let i = 1; i < l.length - 1; i++) p.push(...l[0], ...l[i], ...l[i + 1]); }; add(q); if (two) add([...q].reverse()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
  // our own characters: what you can draw
  const KEHA = [['ümmargune', '#e8842a'], ['pikk', '#4a9a5a'], ['karvane', '#8a5aaa']], PEAS = ['kastrul', 'kolm juuksekarva', 'kukeseen'], KAES = ['õhupall', 'kala', 'kaalikas'], NIMED = ['Pontu', 'Vurr-Villem', 'Kaalika-Kadi', 'Sokk-Sass', 'Nupsik', 'Tõrvik-Tiina'];
  const kuju = (g, x, y, s, [k, p, a]) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 6; g.strokeStyle = '#3a2a20'; g.lineCap = 'round'; const oval = (ox, oy, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(ox, oy, rx, ry, 0, 0, 7); g.fill(); g.stroke(); }, joon = (...q) => { g.beginPath(); g.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); g.stroke(); };
    joon(-25, 60, -30, 110, -48, 112); joon(25, 60, 30, 110, 48, 112); joon(-45, 5, -85, 30); joon(45, 5, 80, -25);
    if (k == 0) oval(0, 10, 62, 60, KEHA[0][1]); else if (k == 1) oval(0, 0, 42, 82, KEHA[1][1]); else { for (let i = 0; i < 22; i++) { const q = i / 22 * PI * 2; joon(Math.sin(q) * 50, 8 + Math.cos(q) * 55, Math.sin(q) * 76, 8 + Math.cos(q) * 80); } oval(0, 8, 58, 64, KEHA[2][1]); }
    for (const e of [-18, 18]) { oval(e, -12, 13, 15, '#fff'); oval(e + 3, -10, 4, 5, '#222'); } g.beginPath(); g.arc(0, 16, 22, .2, PI - .2); g.stroke(); oval(0, 6, 8, 7, '#e85a5a');
    const Y = k == 1 ? -80 : -52; if (p == 0) { g.fillStyle = '#9aa4ac'; g.fillRect(-38, Y - 34, 76, 36); g.strokeRect(-38, Y - 34, 76, 36); joon(38, Y - 22, 70, Y - 30); } else if (p == 1) for (const e of [-22, 0, 22]) joon(e / 2, Y, e, Y - 30, e * 1.6, Y - 38); else { oval(0, Y - 4, 48, 20, '#e8b030'); }
    if (a == 0) { joon(80, -25, 92, -75); oval(92, -100, 22, 27, '#d83a4a'); } else if (a == 1) { oval(96, -35, 28, 13, '#6a9ab8'); joon(124, -48, 118, -35, 124, -22); } else { oval(94, -44, 24, 24, '#c8b0d8'); joon(94, -68, 82, -90); joon(94, -68, 104, -92); }
    g.restore(); };
  const leht = (K, w, h, joon) => K.tex(w, h, (g, W, H) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, W, H); joon(g, W, H); });
  // a room: floor, walls, ceiling, lamps
  const tuba = (K, X0, Z0, X1, Z1, sein, porand) => { const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s); K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, porand); for (let z = Z0 + .4; z < Z1; z += .4) B(X0, 0, z, X1, .003, z + .015, 0x6a4628); B(X0, 3.3, Z0, X1, 3.45, Z1, VALGE);
    for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.3, z1, sein, true); const cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2; B(cx - .25, 3.2, cz - .25, cx + .25, 3.3, cz + .25, 0xfff6e0); K.valgus(cx, 2.9, cz, 0xffeccc, 9, 14); return B; };

  Koht({
    id: 'iloni_imedemaa', nimi: 'Iloni Imedemaa', x: -68434, z: 53463, a: .509, r: 30, kaugus: 350, etak: [199637], takso: [-68440, 53484, -1.06], tapp: [],
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-68434, 53463) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      const maja = (x0, z0, x1, z1, h) => { B(x0, -1, z0, x1, h, z1, SEIN, true); B(x0 - .06, -1, z0 - .06, x1 + .06, .6, z1 + .06, 0x8a857a); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .16, -.2, z - .16, x + .16, h, z + .16, VALGE); for (const y of [3.4, h - .25]) B(x0 - .08, y, z0 - .08, x1 + .08, y + .2, z1 + .08, VALGE); };
      maja(-18.6, -1.2, 8.1, 12.9, 7.2); maja(0, -4.8, 7, -1.2, 7.2);
      const x0 = -19.2, x1 = 8.7, z0 = -1.8, z1 = 13.5, m = (z0 + z1) / 2; tahk(K, [[x0, 7.1, z1], [x1, 7.1, z1], [x1, 10.6, m], [x0, 10.6, m]], KATUS); tahk(K, [[x1, 7.1, z0], [x0, 7.1, z0], [x0, 10.6, m], [x1, 10.6, m]], KATUS); for (const x of [-18.6, 8.1]) tahk(K, [[x, 7.2, -1.2], [x, 7.2, 12.9], [x, 10.4, m]], SEIN, 1); tahk(K, [[x0, 7.1, z0], [x1, 7.1, z0], [x1, 7.1, z1], [x0, 7.1, z1]], MUST);
      B(-.2, 7.2, -5, 7.2, 7.4, -1.2, KATUS);
      const aken = (x, z, s, y, col = 0x3a7a8a) => { const k = (a, b, d, e, f, g, co) => B(a, d, Math.min(z + s * f, z + s * g), b, e, Math.max(z + s * f, z + s * g), co); k(x - .75, x + .75, y - .14, y + 1.74, 0, .07, VALGE); k(x - .6, x + .6, y, y + 1.6, .07, .09, KLAAS); k(x - .03, x + .03, y, y + 1.6, .09, .11, VALGE); k(x - .6, x + .6, y + 1, y + 1.06, .09, .11, VALGE); for (const e of [-1.1, .8]) k(x + e, x + e + .3, y, y + 1.6, .02, .1, col); };
      for (let i = 0; i < 7; i++) { const x = -16.4 + i * 3.6, col = [0xc8483a, 0x3a7a8a, 0x4a8a4a][i % 3]; aken(x, 12.9, 1, 4.4, col); if (Math.abs(x + 5.6) > 2) aken(x, 12.9, 1, 1.1, col); }
      for (const x of [-16.4, -12.8, -9.2]) { aken(x, -1.2, -1, 4.4); aken(x, -1.2, -1, 1.1); } for (const x of [2, 5]) { aken(x, -4.8, -1, 4.4); aken(x, -4.8, -1, 1.1); }
      for (const [z, s] of [[12.9, 1], [-1.2, -1]]) { const x = -5.6, k = (w, h, a, b, col) => B(x - w, 0, Math.min(z + s * a, z + s * b), x + w, h, Math.max(z + s * a, z + s * b), col); k(1.05, 2.85, 0, .08, VALGE); k(.85, 2.65, .08, .1, 0x3a7a8a); k(.025, 2.65, .1, .11, MUST); for (const e of [-.5, .5]) { const d = K.mesh(new T.CylinderGeometry(.24, .24, .04, 14), c(0xe8c24a), x + e, 1.75, z + s * .11); d.rotation.x = H2; } }
      teksti(K, 'ILONI IMEDEMAA', -5.6, 3.55, 13.06, 0, 8, .8, { bg: '#f6f0dc', fg: '#c8483a' });
      teksti(K, 'ILONI IMEDEMAA\nsissepääs hoovist ka', -5.6, 3.55, -1.36, PI, 4.4, .9, { bg: '#f6f0dc', fg: '#3a7a8a' });
      // big invented figures on the wall by the yard door
      for (const [x, q] of [[-2.2, [0, 0, 0]], [-14.6, [2, 1, 1]]]) { const p = K.mesh(new T.PlaneGeometry(1.7, 2), leht(K, 256, 300, g => kuju(g, 112, 160, 1.05, q)), x, 2.2, -1.32); p.rotation.y = PI; }
      // the yard: a teapot with a door, a walking carrot, a one-eyed furball
      const pall = (x, y, z, r, col) => K.mesh(new T.SphereGeometry(r, 12, 9), c(col), x, y, z);
      { const y = maa(-11, -8); pall(-11, y + 1.05, -8, 1.1, 0x3a8a9a); K.mesh(new T.CylinderGeometry(.45, .7, .3, 12), c(0x2a6a7a), -11, y + 2.15, -8); pall(-11, y + 2.45, -8, .2, 0xe8c24a); const n = K.mesh(new T.CylinderGeometry(.1, .24, 1.3, 8), c(0x3a8a9a), -9.7, y + 1.45, -8); n.rotation.z = -.9; const s = K.mesh(new T.TorusGeometry(.5, .11, 8, 14), c(0x3a8a9a), -12.15, y + 1.15, -8); s.scale.y = 1.2; B(-11.3, y, -6.98, -10.7, y + .9, -6.9, PUIT); for (const e of [-.3, .3]) { pall(-11 + e, y + 1.45, -6.98, .15, VALGE); pall(-11 + e, y + 1.45, -6.85, .06, MUST); } K.ring(-11, -8, 1.25, y - .5, y + 2.5); }
      { const y = maa(-3.5, -9); const k = K.mesh(new T.ConeGeometry(.55, 1.9, 10), c(0xe8802a), -3.5, y + 1.45, -9); k.rotation.x = PI; for (const e of [-.22, .22]) { B(-3.5 + e - .07, y, -9.07, -3.5 + e + .07, y + .65, -8.93, PUIT); B(-3.5 + e - .12, y, -9.07, -3.5 + e + .12, y + .1, -8.7, MUST); pall(-3.5 + e * .7, y + 1.95, -8.55, .12, VALGE); pall(-3.5 + e * .7, y + 1.95, -8.44, .05, MUST); } for (let i = -2; i <= 2; i++) { const l = K.mesh(new T.ConeGeometry(.09, .8, 5), c(0x4a8a3a), -3.5 + i * .16, y + 2.7, -9); l.rotation.z = -i * .28; } K.ring(-3.5, -9, .6, y - .5, y + 2.5); }
      const ky = maa(2, -8); const karv = new T.Group(); { const m = (g, col, x, y, z) => { const q = new T.Mesh(g, c(col)); q.position.set(x, y, z); karv.add(q); return q; }; m(new T.IcosahedronGeometry(.8, 1), 0x8a5aaa, 0, .85, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + .5) / 26), v = new T.Vector3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)), h = m(new T.ConeGeometry(.08, .34, 4), 0x9a6aba, v.x * .85, .85 + v.y * .85, v.z * .85); h.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v); } m(new T.SphereGeometry(.3, 10, 8), VALGE, 0, 1.05, .68); m(new T.SphereGeometry(.12, 8, 6), MUST, 0, 1.05, .96); } karv.position.set(2, ky, -8); K.g.add(karv); K.lahti(karv); K.ring(2, -8, .9, ky - .5, ky + 2);
      let hyppab = 0; K.tick(dt => { hyppab = Math.max(0, hyppab - dt); karv.position.y = ky + Math.abs(Math.sin(hyppab * 7)) * Math.min(1, hyppab) * .5; });
      const tadi = K.inimene({ x: -7.6, z: -3.4, y: maa(-7.6, -3.4), a: PI - .4, nimi: 'piletitädi Luule', pose: 'seisab', jutt: ['uks on lahti, astu muinasjuttu', 'teekannu sisse ei mahu', 'karvane on sõbralik, enamasti', 'suured poisid võivad ka joonistada', 'saapad puhtaks'], look: { top: 0xc8483a, hair: 0xb8a888, glasses: 1, age: 63, female: 1 } });
      K.tegu({ id: 'karv', x: 2, z: -6.4, y: maa(2, -6.4), r: 1.4, label: 'Sügavale karvast', fn() { const g = G(), [n, s] = kord(K, 'karv', ['ta hüppab!', 'nurrub nagu traktor', 'jäin karvadesse kinni']); hyppab = 2.5; g.fx('pick'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'kohtusid Karvasega'); } });
      K.tegu({ id: 'kann', x: -11, z: -5.8, y: maa(-11, -5.8), r: 1.4, label: 'Koputa teekannule', fn() { const g = G(), [n, s] = kord(K, 'kann', ['seest vastati: kohe', 'kõmm. tühi vist', 'keegi ütles: olen vannis']); g.fx('clank'); g.say(g.P, s, 2.4); if (n == 3) g.say(tadi, 'jäta ta rahule', 2.2); } });
      K.tegu({ id: 'porgand', x: -3.5, z: -7.6, y: maa(-3.5, -7.6), r: 1.3, label: 'Suru porgandil kätt', fn() { const g = G(), [n, s] = kord(K, 'porg', ['tal pole kätt. kallistasin', 'oranž jäi külge', 'ta ei liigu. viisakas']); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'tervitasid Porgandipreilit'); } });
      K.uks(-5.6, -1.35, PI, { to: 'galerii', label: 'Mine Imedemaale', w: 1.7 }); K.uks(-5.6, 13.05, 0, { to: 'galerii', label: 'Mine Imedemaale', w: 1.7 });
    },
    sees: {
      galerii: {
        h: 3.3, tee(K) {
          const G = () => K.G, B = tuba(K, -13, -1.2, 3, 8, 0xf0dca8, 0xa87848);
          const pildid = [[[0, 0, 0], 'Pontu'], [[1, 2, 1], 'Vurr-Villem'], [[2, 1, 2], 'Sokk-Sass'], [[1, 0, 2], 'Kaalika-Kadi']];
          const atlas = leht(K, 512, 512, g => pildid.forEach(([q, n], i) => { const x = i % 2 * 256, y = (i >> 1) * 256; g.fillStyle = ['#cfe4ec', '#f6dcc0', '#dce8c4', '#ead8ee'][i]; g.fillRect(x + 6, y + 6, 244, 244); kuju(g, x + 115, y + 122, .78, q); g.fillStyle = '#3a2a20'; g.textAlign = 'center'; g.font = '26px "Lilita One",sans-serif'; g.fillText(n, x + 128, y + 240); }));
          [[-9.8, -1.17, 0], [-2, -1.17, 0], [-9.8, 7.97, PI], [-2, 7.97, PI]].forEach(([x, z, a], i) => { const geo = new T.PlaneGeometry(1.7, 1.7), u = geo.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) + i % 2) / 2, (u.getY(k) + 1 - (i >> 1)) / 2); const s = Math.sin(a), q = Math.cos(a); B(x - .95, .82, z - .03, x + .95, 2.68, z + .03, PUIT); const p = K.mesh(geo, atlas, x + s * .04, 1.75, z + q * .04); p.rotation.y = a; });
          B(-6.2, 0, 2.6, -4.2, .42, 3.6, 0xc8483a, true); K.iste(-5.7, 3.1, PI, { h: .42 }); K.iste(-4.7, 3.1, 0, { h: .42 });
          // the giant book on its stand
          B(.8, 0, 4.6, 2.2, .9, 5.6, PUIT, true); for (const s of [-1, 1]) { tahk(K, [[1.5, .94, 4.55], [1.5 + s * .8, 1.06, 4.55], [1.5 + s * .8, 1.06, 5.65], [1.5, .94, 5.65]], VALGE, 1); for (let i = 0; i < 5; i++) B(1.5 + s * .4 - .25, 1.015, 4.75 + i * .17, 1.5 + s * .4 + .25, 1.02, 4.79 + i * .17, MUST); }
          teksti(K, 'PILDID, MIS VEEL RAAMATUSSE EI JÕUDNUD', -6, 3.02, -1.16, 0, 6, .4, { bg: '#c8483a', fg: '#f6f0dc' });
          teksti(K, '← ATELJEE     MÄNGUTUBA →', -6, 3.02, 7.96, PI, 4.6, .4, { bg: '#3a7a8a', fg: '#f6f0dc' });
          const giid = K.inimene({ x: -.6, z: 1.2, a: -1.9, nimi: 'giid Triin', pose: 'seisab', jutt: ['kunstnik joonistas, meie imestame', 'Pontu kardab tolmuimejat', 'ateljees saad ise teha', 'pilte ei laku', 'mängutoas on kiikhobune, kannatab suurt ka'], look: { top: 0x3a7a8a, hair: 0xd8a85a, age: 34, female: 1 } });
          K.tegu({ id: 'raamat', x: 1.5, z: 3.7, r: 1.4, label: 'Loe hiigelraamatut', fn() { const g = G(), [n, s] = kord(K, 'raam', ['"Pontu pani kastruli pähe ja läks poodi"', '"poes öeldi: kastruleid ei teenindata"', '"Pontu võttis kastruli maha ja oli keegi teine"', 'LÕPP. tahan teist osa']); g.say(g.P, s, 3); if (n == 4) g.add(60, 'lugesid raamatu läbi'); } });
          K.tegu({ id: 'vaata', x: -9.8, z: .4, r: 1.5, label: 'Vaata pilti', fn() { const g = G(), [n, s] = kord(K, 'pilt', ['see on nagu Torja hommikul', 'ilusad värvid', 'ta vaatab vastu']); g.say(g.P, s, 2.4); if (n == 1) g.say(giid, 'see on Pontu, mitte su sõber', 2.4); } });
          K.uks(-5.6, -1.12, 0, { to: null, label: 'Mine hoovi', w: 1.7 }); K.uks(-5.6, 7.92, PI, { to: null, label: 'Mine tänavale', w: 1.7 });
          K.uks(-12.92, 3, H2, { to: 'ateljee', label: 'Mine ateljeesse', w: 1.3 }); K.uks(2.92, 3, -H2, { to: 'mang', label: 'Mine mängutuppa', w: 1.3 });
        }
      },
      ateljee: {
        h: 3.3, tee(K) {
          const G = () => K.G, B = tuba(K, -24, -1, -13, 8, 0xd8e6d0, 0x9a6a40);
          const paber = leht(K, 256, 320, () => {}), maali = () => { const cv = paber.map.image, g = cv.getContext('2d'), W = cv.width, H = cv.height, q = K.o.joonis; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, W, H); g.fillStyle = '#3a2a20'; g.textAlign = 'center'; g.font = '30px "Lilita One",sans-serif'; if (!q) g.fillText('tühi leht', W / 2, H / 2); else { kuju(g, W / 2 - 14, H * .46, W / 256 * .95, q.q); g.fillText(q.n, W / 2, H - 18); } paber.map.needsUpdate = true; }; maali();
          const v = K.mesh(new T.PlaneGeometry(1.6, 2), paber, -23.9, 1.7, 3.5); v.rotation.y = H2; K.lahti(v); B(-24, .66, 2.65, -23.93, 2.74, 4.35, PUIT);
          // drawing table, stools, paint pots, sheets on a line
          B(-20, .68, 2.4, -17, .76, 4.6, 0xc89a60, true); for (const x of [-19.9, -17.2]) for (const z of [2.5, 4.4]) B(x, 0, z, x + .1, .68, z + .1, PUIT); B(-19.2, .76, 3, -18.2, .765, 3.9, 0xfbf6e8);
          for (let i = 0; i < 6; i++) { const x = -17.9 + (i % 3) * .26, z = 2.7 + (i / 3 | 0) * .28; K.mesh(new T.CylinderGeometry(.08, .07, .16, 8), K.mat([0xd83a3a, 0xe8c24a, 0x3a7a8a, 0x4a9a4a, 0x8a5aaa, MUST][i]), x, .84, z); }
          for (const [x, z, a] of [[-20.6, 3.5, H2], [-18.5, 5.2, PI], [-18.5, 1.8, 0]]) { B(x - .22, .38, z - .22, x + .22, .45, z + .22, 0xc8483a); B(x - .05, 0, z - .05, x + .05, .38, z + .05, PUIT); K.iste(x, z, a, { h: .45 }); }
          B(-23, 2.3, 7.9, -15, 2.32, 7.92, MUST); for (let i = 0; i < 8; i++) { const x = -22.6 + i; B(x, 1.6 - (i % 2) * .1, 7.88, x + .7, 2.3, 7.9, 0xfbf6e8); for (let j = 0; j < 3; j++) B(x + .1 + j * .18, 1.75 + (i + j) % 3 * .12, 7.87, x + .25 + j * .18, 1.9 + (i + j) % 3 * .12, 7.88, [0xd83a3a, 0x3a7a8a, 0x4a9a4a, 0xe8c24a][(i + j) % 4]); }
          teksti(K, 'ATELJEE\nvärv suhu ei käi', -18.5, 2.7, -.97, 0, 3, .75, { bg: '#4a9a4a', fg: '#f6f0dc' });
          const opet = K.inimene({ x: -15.6, z: 5.6, a: -2.2, nimi: 'joonistusõpetaja Mall', pose: 'seisab', jutt: ['pole valesid jooni', 'alusta kehast', 'eile joonistas keegi opeli', 'kastrul on alati hea müts', 'pese pintsel puhtaks'], look: { top: 0x8a5aaa, hair: 0x5a3a2a, glasses: 1, age: 49, female: 1 } });
          K.tegu({ id: 'joonista', x: -18.5, z: 1, r: 1.6, label: 'Joonista oma tegelane', fn() { const g = G(), valik = (t, l, edasi) => g.vali(t, l.map((label, i) => ({ label, fn: () => edasi(i) })));
              valik('Milline keha', KEHA.map(k => k[0]), k => g.hiljem(.1, () => valik('Mis peas', PEAS, p => g.hiljem(.1, () => valik('Mis käes', KAES, a => { const n = NIMED[(k * 9 + p * 3 + a) % NIMED.length]; K.o.joonis = { q: [k, p, a], n }; maali(); g.fx('pick'); g.say(g.P, 'valmis! see on ' + n, 2.8); if (!K.o.joonistas) { K.o.joonistas = 1; g.add(150, 'joonistasid oma tegelase'); } g.hiljem(2.8, () => g.say(opet, K.pick(['paneme seinale', 'ta näeb su moodi välja', 'julge töö', 'jalad on natuke viltu']), 2.6)); }))))); } });
          K.tegu({ id: 'varv', x: -16.6, z: 2.6, r: 1.2, label: 'Näpi värve', fn() { const g = G(), [, s] = kord(K, 'varv', ['sõrm on sinine', 'nina ka sinine', 'see ei tule maha']); g.say(g.P, s, 2.2); g.puff(g.P.p.clone().setY(g.P.p.y + 1.2), 12, 0x3a7a8a, { sp: 1, up: .6, g: 6, s: .05, life: .6 }); } });
          K.uks(-13.08, 3, -H2, { to: 'galerii', label: 'Mine galeriisse', w: 1.3 });
        }
      },
      mang: {
        h: 3.3, tee(K) {
          const G = () => K.G, B = tuba(K, 3, -1, 15, 9, 0xbcd8e4, 0xb8875a), c = K.mat;
          B(5, .004, 2, 12, .012, 7, 0xc8483a); B(5.6, .012, 2.6, 11.4, .016, 6.4, 0xe8c24a);
          // rocking horse of no particular breed
          const hobu = new T.Group(); { const m = (w, h, d, col, x, y, z) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), c(col)); q.position.set(x, y, z); hobu.add(q); }; for (const s of [-.3, .3]) m(.08, .1, 1.7, 0xc8483a, s, .07, 0); for (const x of [-.22, .22]) for (const z of [-.4, .4]) m(.09, .42, .09, PUIT, x, .32, z); m(.55, .32, 1.1, VALGE, 0, .66, 0); m(.3, .65, .3, VALGE, 0, 1.05, .55); m(.3, .3, .55, VALGE, 0, 1.42, .72); for (const e of [-.1, .1]) m(.07, .18, .07, 0x3a7a8a, e, 1.65, .55); m(.08, .5, .2, 0x3a7a8a, 0, 1.2, .38); m(.12, .4, .12, 0x3a7a8a, 0, .65, -.62); for (const e of [-.16, .16]) m(.04, .07, .07, MUST, e, 1.47, .85); } hobu.position.set(8.5, 0, 4.5); K.g.add(hobu); K.lahti(hobu); K.takista(8.1, 0, 3.6, 8.9, .9, 5.4);
          // puppet theatre, toy chest, block tower
          B(12.6, 0, 7.6, 14.6, 1.3, 8.1, 0x8a2a3a, true); for (const x of [12.6, 14.35]) B(x, 1.3, 7.75, x + .25, 2.5, 7.95, 0x8a2a3a); B(12.5, 2.5, 7.7, 14.7, 2.85, 8, 0xe8c24a);
          const nukk = [0x4a9a4a, 0x8a5aaa].map((col, i) => { const q = new T.Group(); const k = new T.Mesh(new T.ConeGeometry(.18, .4, 8), c(col)), p = new T.Mesh(new T.SphereGeometry(.13, 10, 8), c(0xf0c8a0)); p.position.y = .3; q.add(k, p); q.position.set(13.2 + i * .8, 1.2, 7.85); K.g.add(q); K.lahti(q); return q; });
          let etendus = 0, kiik = 0; K.tick((dt, t) => { etendus = Math.max(0, etendus - dt); kiik = Math.max(0, kiik - dt); nukk.forEach((q, i) => q.position.y = etendus ? 1.45 + Math.abs(Math.sin(t * 5 + i * 1.6)) * .15 : 1.15); hobu.rotation.x = kiik ? Math.sin(t * 3.2) * .16 : 0; const s = G().P.sc; if (s?.hobu) { if (!kiik) lopp(); } });
          B(3.3, 0, 7.6, 5, .65, 8.6, PUIT, true); for (let i = 0; i < 4; i++) B(3.5 + i * .36, .65, 7.9, 3.8 + i * .36, .9 + (i % 2) * .1, 8.2, [0xd83a3a, 0xe8c24a, 0x3a7a8a, 0x4a9a4a][i]);
          const torn = new T.Group(); [0xd83a3a, 0xe8c24a, 0x3a7a8a, 0x4a9a4a, 0x8a5aaa].forEach((col, i) => { const q = new T.Mesh(new T.BoxGeometry(.34, .3, .34), c(col)); q.position.set((i % 2) * .05, .15 + i * .3, 0); torn.add(q); }); torn.position.set(13.6, 0, 1.2); K.g.add(torn); K.lahti(torn); let pikali = false;
          const lopp = () => { const g = G(), s = g.P.sc; if (!s?.hobu) return; kiik = 0; hobu.rotation.x = 0; g.P.sc = null; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.v.set(0, 0, 0); };
          teksti(K, 'MÄNGUTUBA\nvanus piiramata, kaal natuke', 9, 2.6, -.97, 0, 4.2, .85, { bg: '#c8483a', fg: '#f6f0dc' });
          const vanaema = K.inimene({ x: 11.4, z: 1.4, a: -.7, nimi: 'vanaema Hilda', pose: 'istub', jutt: ['mängi, aga klotsid pane tagasi', 'hobune on vanem kui sina', 'nukuteatrit teeb see, kes julgeb', 'mina ainult puhkan jalgu'], look: { top: 0x6a3a5a, hair: 0xe8e4dc, glasses: 1, age: 82, female: 1 } });
          B(11.1, 0, 1.1, 11.7, .42, 1.6, PUIT);
          K.tegu({ id: 'hobu', x: 7.4, z: 4.5, r: 1.4, label: 'Kiigu hobusel', fn() { const g = G(); if (g.P.sc) return; const q = g.koht(K, 8.5, 4.45, 0, .82), o = g.koht(K, 7.3, 4.5, -H2, 0); g.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, hobu: 1, cam: [q.face + PI - .9, .3, 3.6], out: [o.x, o.y, o.z, o.face], pose: (m, t) => g.sit(m, t) }; kiik = 8; g.say(g.P, 'IHAA', 2.2); if (!K.o.hobu) { K.o.hobu = 1; g.add(80, 'ratsutasid kiikhobusel'); } } });
          K.tegu({ id: 'maha', x: 8.5, z: 4.5, r: 4, sc: 1, on: () => !!K.G.P.sc?.hobu, label: 'Roni hobuselt maha', fn: lopp });
          K.tegu({ id: 'nukud', x: 13.6, z: 6.6, r: 1.5, label: 'Tee nukuteatrit', fn() { const g = G(), [n, s] = kord(K, 'nukk', ['"kes mu moosi sõi?" "mina ei söönud, mul pole suud"', '"lähme merele!" "mul on viltjalad"', '"tere" "head aega" ...lühike etendus']); etendus = 4; g.say(g.P, s, 3.4); if (n == 1) g.add(60, 'andsid nukuetenduse'); g.hiljem(3.5, () => g.say(vanaema, 'braavo, kulla mees', 2.2)); } });
          K.tegu({ id: 'torn', x: 12.6, z: 1.2, r: 1.3, label: () => pikali ? 'Ehita torn uuesti' : 'Lükka torn ümber', fn() { const g = G(); pikali = !pikali; torn.children.forEach((q, i) => { q.position.set(pikali ? Math.sin(i * 2.4) * .7 : (i % 2) * .05, pikali ? .15 : .15 + i * .3, pikali ? Math.cos(i * 2.4) * .7 : 0); q.rotation.y = pikali ? i : 0; }); g.fx(pikali ? 'clank' : 'click'); g.say(g.P, pikali ? 'KOLIN' : 'jälle püsti', 2); } });
          K.uks(3.08, 3, H2, { to: 'galerii', label: 'Mine galeriisse', w: 1.3 });
        }
      }
    }
  });
}
