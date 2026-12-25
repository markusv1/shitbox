// Narva station: the long yellow house of the fifties with tall arched windows and a four-column portico to the town, the platform behind and the orange train to Tallinn. Frame: the middle of the house, +z the tracks, -z the street, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const KOLL = 0xe2bc72, VALGE = 0xf2eee0, HALL = 0x8d877c, KLAAS = 0x34485c, KATUS = 0x5c6e66, TUME = 0x2b2622, PUIT = 0x7a4a26, ORANZ = 0xee6b16;
  const A = { nimi: [0, 0, 512, 80], tabel: [0, 80, 256, 160], siht: [256, 80, 256, 48], kassa: [256, 128, 256, 48], puhvet: [256, 176, 256, 48], kell: [0, 240, 128, 128], plakat: [128, 240, 160, 208], vn: [288, 240, 224, 56] };
  const atlas = K => { const m = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); }, joon = (w, x0, y0, x1, y1) => { g.strokeStyle = '#17181a'; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    F('#f2eee0', 0, 0, 512, 80); S('NARVA', 256, 43, 66, '#3a2a1c', 480);
    F('#0b1018', 0, 80, 256, 160); S('VÄLJUMINE', 128, 98, 22, '#ffd23a', 240); [['06:58 TALLINN', 'õigel ajal'], ['09:30 TALLINN', 'peaaegu'], ['13:12 JÕHVI', 'juht sööb'], ['18:45 TALLINN', 'äkki']].forEach(([a, b], i) => { g.textAlign = 'left'; g.font = 'bold 15px monospace'; g.fillStyle = '#fff'; g.fillText(a, 8, 128 + i * 30); g.fillStyle = '#8fe08a'; g.fillText(b, 160, 128 + i * 30, 92); });
    F('#0b0d12', 256, 80, 256, 48); S('TALLINN', 384, 105, 34, '#ffd23a', 240);
    F('#f2eee0', 256, 128, 256, 48); S('PILETID · КАССА', 384, 153, 28, '#7a2a20', 240);
    F('#7a2a20', 256, 176, 256, 48); S('PUHVET · БУФЕТ', 384, 201, 28, '#f2eee0', 240);
    g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc(64, 304, 63, 0, 7); g.fill(); g.fillStyle = '#f6f4ee'; g.beginPath(); g.arc(64, 304, 55, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; joon(4, 64 + Math.sin(a) * 44, 304 - Math.cos(a) * 44, 64 + Math.sin(a) * 52, 304 - Math.cos(a) * 52); } joon(7, 64, 304, 38, 290); joon(5, 64, 304, 90, 268);
    F('#2a5a7a', 128, 240, 160, 208); F('#f2eee0', 136, 248, 144, 192); S('NARVA JÕGI', 208, 272, 20, '#2a5a7a', 136); F('#8a8478', 160, 310, 40, 60); F('#c8502a', 160, 300, 40, 10); F('#5a9ac0', 140, 370, 136, 30); S('kaks linnust', 208, 418, 17, '#33261b', 136);
    F('#f2eee0', 288, 240, 224, 56); S('НАРВА', 400, 270, 42, '#3a2a1c', 210);
  }); m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  const kit = K => { const c = col => typeof col == 'number' ? K.mat(col) : col; return { c, B: (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), Q: (col, ...q) => K.mesh(tyk(q), c(col)) }; };
  const aken = (K, x, y, z, a, w, h, raam = VALGE, klaas = KLAAS) => {
    const { c } = kit(K), dx = Math.sin(a), dz = Math.cos(a), lapp = (d, yy, ww, hh, col) => { const m = K.mesh(new T.PlaneGeometry(ww, hh), c(col), x + dx * d, yy, z + dz * d); m.rotation.y = a; }, kaar = (d, yy, r, col) => { const m = K.mesh(new T.CircleGeometry(r, 10, 0, PI), c(col), x + dx * d, yy, z + dz * d); m.rotation.y = a; };
    lapp(.04, y + h / 2, w + .36, h, raam); kaar(.04, y + h, w / 2 + .18, raam); lapp(.06, y + h / 2, w, h - .2, klaas); kaar(.06, y + h - .1, w / 2, klaas);
    lapp(.08, y + h / 2, .08, h - .2, raam); for (const k of [.36, .68]) lapp(.08, y + h * k, w, .07, raam); lapp(.08, y + h - .1, w, .09, raam); lapp(.09, y + .02, w + .5, .14, VALGE);
  };

  const PROF = [[1.2, .45], [1.44, .75], [1.45, 1.35], [1.45, 1.75], [1.45, 2.7], [1.4, 3.05], [1.15, 3.5], [.7, 3.75], [0, 3.8]];
  function rong(K, P, at, L) {
    const C = [0x26282b, ORANZ, 0xf2f1ec, 0x1c252e, 0xf2f1ec, 0xf2f1ec, 0x8b9096, 0x8b9096], S = {}, lisa = (c, q) => (S[c] ||= []).push(q);
    const sek = (x, kz, ky) => PROF.map(([z, y]) => [x, y < 1.4 ? y : 1.4 + (y - 1.4) * ky, z * kz]), peegel = p => [p[0], p[1], -p[2]];
    const riba = (a, b) => { for (let i = 0; i < 8; i++) { lisa(C[i], [a[i], b[i], b[i + 1], a[i + 1]]); lisa(C[i], [peegel(b[i]), peegel(a[i]), peegel(a[i + 1]), peegel(b[i + 1])]); } };
    const x0 = -L / 2 + 2.4, x1 = L / 2 - 2.4; riba(sek(x0, 1, 1), sek(x1, 1, 1));
    const NINA = [[0, 1, 1], [.9, .94, .92], [1.7, .8, .68], [2.3, .55, .32]];
    for (const s of [-1, 1]) {
      const x = s > 0 ? x1 : x0; for (let i = 0; i < 3; i++) { const [d0, z0, y0] = NINA[i], [d1, z1, y1] = NINA[i + 1], a = sek(x + s * d0, z0, y0), b = sek(x + s * d1, z1, y1); s > 0 ? riba(a, b) : riba(b, a); }
      const e = sek(x + s * 2.3, .55, .32); for (let i = 0; i < 8; i++) { const q = [peegel(e[i]), e[i], e[i + 1], peegel(e[i + 1])]; lisa(i == 2 ? 0x1c252e : ORANZ, s > 0 ? [q[1], q[0], q[3], q[2]] : q); }
    }
    for (const c in S) P.add(new T.Mesh(tyk(S[c]), K.mat(+c)));
    const kast = (x, y, z, w, h, d, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(x, y, z); P.add(m); };
    for (let x = x0 + .5; x < x1; x += 2.1) for (const s of [-1, 1]) kast(x, 2.22, s * 1.455, .22, .97, .02, 0xf2f1ec);
    for (const x of [-L / 6 - .2, L / 6 + .2]) kast(x, 2.1, 0, .5, 2.9, 2.96, 0x2b2e32);
    for (const x of [-18, -11, 18]) for (const s of [-1, 1]) { kast(x, 1.85, s * 1.47, 1.5, 2.25, .03, x == -11 && s < 0 ? 0x14171b : ORANZ); if (!(x == -11 && s < 0)) for (const d of [-.34, .34]) kast(x + d, 2.2, s * 1.49, .5, 1.2, .02, 0x1c252e); }
    for (const x of [-L / 2 + 3, -L / 6 - 3, -L / 6 + 3, L / 6 - 3, L / 6 + 3, L / 2 - 3]) { kast(x, .45, 0, 3, .4, 2.2, 0x1b1c1e); for (const d of [-.9, .9]) for (const s of [-.78, .78]) { const w = new T.Mesh(new T.CylinderGeometry(.42, .42, .14, 10), K.mat(0x3b3d40)); w.rotation.x = H2; w.position.set(x + d, .45, s); P.add(w); } }
    for (const s of [-1, 1]) { const k = new T.Mesh(tyk([[[-.7, -.16, 0], [.7, -.16, 0], [.7, .16, 0], [-.7, .16, 0]]], [auv('siht')]), at); k.position.set(s * (L / 2 - .47), 2.32, 0); k.rotation.y = s * H2; P.add(k); }
  }
  const RZ = 20.25, DX = -6;

  const R = {
    saatja: { nimi: 'vagunisaatja', look: { age: 41, woman: true, hair: 0x2a1c14, top: 0xe06a1c, skin: 0xe4b08c }, jutt: ['pilet v', 'tallinnani kolm tundi', 'uks sulgub, käed ära', 'aken lahti ei käi', 'viimane peatus on pealinn'] },
    vera: { nimi: 'kassapidaja Vera', look: { age: 58, woman: true, hair: 0xb05a30, top: 0x3a5a7a, skin: 0xecc4a4 }, jutt: ['tere, здравствуйте', 'tallinna pilet v', 'ma räägin mõlemat keelt', 'raha loe ise üle', 'kohe on lõuna'] },
    oleg: { nimi: 'Oleg', look: { age: 66, hair: 0xc8c4bc, beard: true, top: 0x44503a, skin: 0xd9a27c }, jutt: ['ma ei sõida kuhugi', 'kala hakkas täna hästi', 'male on tõsine asi', 'vaata, mitte puutu', 'jõgi on ilus täna'] },
    mari: { nimi: 'Mari', look: { age: 23, woman: true, hair: 0xd8b060, top: 0x8a2a5a, skin: 0xf0c8a8 }, jutt: ['käin siin koolis', 'vene keel läheb paremaks', 'kolm tundi magada', 'mul on eksam homme'] },
    puhvet: { nimi: 'Galja', look: { age: 52, woman: true, hair: 0xe8d090, top: 0xf2f0e8, skin: 0xecc0a0 }, jutt: ['pirukas on soe', 'kapsaga v lihaga', 'ennast peab söötma', 'kõhn oled, söö'] }
  };

  Koht({
    id: 'narva_jaam', nimi: 'Narva jaam', x: 196637.2, z: -660.7, a: -.365, r: 45, kaugus: 450, etak: [630929], takso: [196643, -681, -.365],
    valis(K) {
      const { c, B, Q } = kit(K), at = atlas(K), G = () => K.G, H = 6.4;
      const X0 = -30.7, X1 = 31, KX0 = -5.5, KX1 = 7.3, MX = .9;
      K.takista(X0, -1, -7, X1, 8, 7);
      for (const [x0, x1, h] of [[X0, KX0, H], [KX0, KX1, 8.6], [KX1, X1, H]]) { B(x0, -.4, -6.98, x1, h, 6.98, KOLL); B(x0 - .2, h, -7.2, x1 + .2, h + .35, 7.2, VALGE); }
      B(X0 - .05, -.4, -7.04, X1 + .05, .8, 7.04, HALL);
      for (const [x0, x1, hx0, hx1] of [[X0 - .2, KX0, X0 + 4, KX0], [KX1, X1 + .2, KX1, X1 - 4]]) { const y = H + .35, t = 9.4;
        Q(KATUS, [[x0, y, 7.2], [x1, y, 7.2], [hx1, t, 0], [hx0, t, 0]]); Q(KATUS, [[x1, y, -7.2], [x0, y, -7.2], [hx0, t, 0], [hx1, t, 0]]); Q(KATUS, [[x0, y, -7.2], [x0, y, 7.2], [hx0, t, 0]]); Q(KATUS, [[x1, y, 7.2], [x1, y, -7.2], [hx1, t, 0]]); }
      for (const s of [-1, 1]) { const x = s < 0 ? KX0 : KX1; Q(KOLL, s < 0 ? [[x, 6.7, -7], [x, 8.95, -7], [x, 8.95, 7], [x, 6.7, 7]] : [[x, 6.7, 7], [x, 8.95, 7], [x, 8.95, -7], [x, 6.7, -7]]); }
      for (const [z, s] of [[7.15, 1], [-7.15, -1]]) Q(KOLL, s > 0 ? [[KX0, 8.95, z], [KX1, 8.95, z], [MX, 11.2, z]] : [[KX1, 8.95, z], [KX0, 8.95, z], [MX, 11.2, z]]);
      Q(KATUS, [[KX0 - .2, 8.95, 7.3], [MX, 11.35, 7.3], [MX, 11.35, -7.3], [KX0 - .2, 8.95, -7.3]].reverse()); Q(KATUS, [[MX, 11.35, 7.3], [KX1 + .2, 8.95, 7.3], [KX1 + .2, 8.95, -7.3], [MX, 11.35, -7.3]].reverse());
      B(MX - .06, 11.3, -.06, MX + .06, 13.4, .06, TUME); K.mesh(new T.SphereGeometry(.22, 8, 6), c(0xc9a03a), MX, 13.5, 0);
      for (const [z, a] of [[-7, PI], [7, 0]]) { const s = Math.cos(a);
        for (let x = -28.2; x < -7; x += 3.6) aken(K, x, 1.3, z, a, 1.5, 3.7);
        for (let x = 10.2; x < 29; x += 3.6) aken(K, x, 1.3, z, a, 1.5, 3.7);
        for (let x = -30.3; x < -6; x += 3.6) B(x - .22, .8, z + s * .02, x + .22, H, z + s * .16, VALGE);
        for (let x = 8.4; x < 31; x += 3.6) B(x - .22, .8, z + s * .02, x + .22, H, z + s * .16, VALGE);
        for (const x of [-3.2, MX, 5]) aken(K, x, 6.9, z, a, .9, .8);
        for (const x of [-3.2, 5]) aken(K, x, 1.3, z, a, 1.5, 3.7);
        aken(K, MX, 0, z, a, 2.4, 3.9, VALGE, PUIT); B(MX - .03, 0, z + s * .09, MX + .03, 3.8, z + s * .12, TUME); for (const e of [-.3, .3]) B(MX + e - .04, 1.1, z + s * .09, MX + e + .04, 1.5, z + s * .14, 0xc9a03a);
      }
      for (const [x, a] of [[X0, -H2], [X1, H2]]) for (const z of [-3.6, 0, 3.6]) aken(K, x, 1.3, z, a, 1.4, 3.5);
      B(KX0, -.4, -10.6, KX1, .12, -7, 0xb8b0a0); K.pind(KX0, -10.6, KX1, -7, .12);
      for (const x of [MX - 5.6, MX - 2.3, MX + 2.3, MX + 5.6]) { K.mesh(new T.CylinderGeometry(.34, .42, 5.4, 12), c(VALGE), x, 2.9, -9.95); B(x - .55, .12, -10.5, x + .55, .42, -9.4, HALL); B(x - .5, 5.55, -10.45, x + .5, 5.85, -9.45, VALGE); K.ring(x, -9.95, .42, -1, 5); }
      B(KX0 - .1, 5.85, -10.55, KX1 + .1, 6.85, -7, VALGE); B(KX0 - .3, 6.85, -10.75, KX1 + .3, 7.1, -7, VALGE);
      Q(KOLL, [[KX1, 7.1, -10.5], [KX0, 7.1, -10.5], [MX, 9.1, -10.5]]);
      Q(KATUS, [[KX0 - .3, 7.1, -10.75], [KX0 - .3, 7.1, -7], [MX, 9.35, -7], [MX, 9.35, -10.75]]); Q(KATUS, [[MX, 9.35, -10.75], [MX, 9.35, -7], [KX1 + .3, 7.1, -7], [KX1 + .3, 7.1, -10.75]]);
      pilt(K, at, 'kell', MX, 7.85, -10.53, 1.2, 1.2, PI); pilt(K, at, 'nimi', MX, 6.35, -10.57, 5.2, .82, PI);
      pilt(K, at, 'nimi', MX, 5.6, 7.1, 4.4, .7); pilt(K, at, 'vn', MX, 4.85, 7.1, 2.2, .55);
      const pink = (x, z, a, y = 0) => { const s = Math.cos(a); B(x - .9, y + .4, z - .23, x + .9, y + .47, z + .23, PUIT); B(x - .9, y + .65, z - s * .26 - .03, x + .9, y + 1, z - s * .26 + .03, PUIT); for (const e of [-.75, .75]) B(x + e - .04, y, z - .2, x + e + .04, y + .4, z + .2, TUME); K.iste(x, z, a, { h: .47, y }); };
      pink(-12, -7.8, PI); pink(14, -7.8, PI);
      B(-34, -.5, 9.5, 44, .4, 18.35, 0x9a968e, true); K.pind(-34, 9.5, 44, 18.35, .4);
      B(-34, .4, 18.2, 44, .412, 18.35, 0xe8e6e0); B(-34, .4, 17.55, 44, .412, 17.68, 0xe6c22e);
      for (let x = -30; x <= 42; x += 12) { B(x - .06, .4, 11.95, x + .06, 4.6, 12.05, TUME, true); B(x - .3, 4.6, 11.75, x + .3, 4.95, 12.25, c(0xfff0c8, { emissive: 0x665c40 })); }
      for (const x of [-22, 24]) { for (const e of [-1.5, 1.5]) B(x + e - .05, .4, 10.95, x + e + .05, 2.5, 11.05, TUME, true); B(x - 1.7, 1.9, 10.93, x + 1.7, 2.7, 11.07, VALGE); pilt(K, at, 'nimi', x, 2.3, 11.09, 3.2, .5); pilt(K, at, 'vn', x, 2.3, 10.91, 2.4, .6, PI); }
      pink(-16, 11, 0, .4); pink(12, 11, 0, .4); pink(16, 11, 0, .4);
      const rg = new T.Group(); rg.position.set(5, 0, RZ); rg.rotation.y = .0048; K.g.add(rg); rong(K, rg, at, 54);
      K.takista(-22, -.5, 18.75, 32, 3.8, 21.8);
      B(DX - .75, .5, 18.72, DX + .75, .58, 18.84, 0x9aa0a6); for (const s of [-1, 1]) B(DX + s * .75 - .1, .55, 18.7, DX + s * .75 + .1, 2.95, 18.78, ORANZ); B(DX - .85, 2.95, 18.7, DX + .85, 3.1, 18.8, ORANZ);
      K.uks(DX, 18.55, PI, { to: 'vagun', label: 'Astu Tallinna rongi', y: .4, w: 1.2 });
      K.uks(MX, -7.05, PI, { to: 'saal', label: 'Mine ootesaali', w: 2.4 }); K.uks(MX, 7.05, 0, { to: 'saal', label: 'Mine ootesaali', w: 2.4 });
      const saatja = K.inimene({ x: -8, z: 17, y: .4, a: PI, pose: 'seisab', ...R.saatja }); K.inimene({ x: 12, z: 11, y: .4, a: 0, pose: 'istub', ...R.mari });
      K.tegu({ id: 'saatja', x: -8, z: 16, y: .4, r: 1.5, label: 'Küsi millal läheb', fn() { G().say(saatja, K.pick(['kohe läheb, istu', 'kui juht tuleb', 'sina viimane, siis läheb', 'kella vaata, seal'], ), 2.8); } });
      K.tegu({ id: 'silt', x: -22, z: 12.4, y: .4, r: 1.5, label: 'Loe jaama silti', fn() { const g = G(), s = K.o; g.say(g.P, K.pick(['narva. ja teiselt poolt narva', 'kaugemale rong ei lähe', 'idapoolseim peatus, uhke']), 2.6); if (!s.silt) { s.silt = 1; g.add(30, 'käisid rongitee lõpus'); } } });
      K.tegu({ id: 'veerem', x: 33, z: 17.4, y: .4, r: 2, label: 'Lehvita rongile', fn() { G().say(G().P, K.pick(['rong ei lehvita vastu', 'vedurijuht tegi näo', 'head teed, mina jään'], ), 2.4); } });
    },
    sees: {
      saal: {
        h: 6, tee(K) {
          const { c, B } = kit(K), at = atlas(K), G = () => K.G, X0 = -9.1, X1 = 10.9, Z = 6.6, MX = .9, SEIN = 0xe9cf96;
          K.pind(X0, -Z, X1, Z, 0); B(X0, -.2, -Z, X1, 0, Z, 0xc8b496);
          for (let x = X0; x < X1; x += 1) for (let z = -Z; z < Z - .5; z += 1) if ((Math.round(x - X0) + Math.round(z + Z)) % 2) B(x, 0, z, x + 1, .006, z + 1, 0x9a6a50);
          B(X0, 6, -Z, X1, 6.15, Z, 0xf2ecdc);
          for (const [x0, z0, x1, z1] of [[X0 - .2, -Z, X0, Z], [X1, -Z, X1 + .2, Z], [X0, -Z - .2, X1, -Z], [X0, Z, X1, Z + .2]]) B(x0, 0, z0, x1, 6, z1, SEIN, true);
          for (const [z, a] of [[-Z, 0], [Z, PI]]) { const s = Math.cos(a); for (const x of [MX - 6.4, MX - 3.4, MX + 3.4, MX + 6.4]) aken(K, x, 1.4, z, a, 1.4, 3.2, VALGE, 0x9fc4d8); aken(K, MX, 0, z, a, 2.4, 3.4, VALGE, PUIT); B(MX - .03, 0, z + s * .09, MX + .03, 3.3, z + s * .12, TUME); B(X0, 0, z, MX - 1.6, 1.1, z + s * .05, PUIT); B(MX + 1.6, 0, z, X1, 1.1, z + s * .05, PUIT); B(X0, 5.6, z, X1, 6, z + s * .2, VALGE); }
          for (const x of [X0 + .1, X1 - .1]) { B(x - .14, 5.6, -Z, x + .14, 6, Z, VALGE); for (const z of [-Z + .2, 0, Z - .2]) B(x - .12, 0, z - .2, x + .12, 5.6, z + .2, VALGE); }
          K.uks(MX, -Z + .08, 0, { to: null, label: 'Mine linna', w: 2.4 }); K.uks(MX, Z - .08, PI, { to: null, label: 'Mine perroonile', w: 2.4 });
          B(MX - .02, 4.6, -.02, MX + .02, 6, .02, TUME); K.mesh(new T.TorusGeometry(.8, .05, 6, 16), c(0xc9a03a), MX, 4.6, 0).rotation.x = H2; for (let i = 0; i < 8; i++) K.mesh(new T.SphereGeometry(.13, 6, 5), c(0xfff0c0), MX + Math.sin(i * PI / 4) * .8, 4.75, Math.cos(i * PI / 4) * .8);
          for (const x of [-5, 1, 7]) K.valgus(x, 4.4, 0, 0xfff0d8, 7, 12);
          B(X0, 0, -3.6, -7.4, 1.05, -1.2, PUIT, true); B(X0, 1.05, -3.65, -7.3, 1.12, -1.15, TUME); for (const z of [-3.55, -1.25]) B(-7.48, 1.12, z - .05, -7.4, 2.5, z + .05, VALGE); B(-7.5, 2.5, -3.6, -7.4, 2.6, -1.2, VALGE); pilt(K, at, 'kassa', -7.39, 2.9, -2.4, 2.3, .45, H2);
          const vera = K.inimene({ x: -8.2, z: -2.4, a: H2, pose: 'tootab', ...R.vera });
          K.tegu({ id: 'kassa', x: -6.8, z: -2.4, r: 1.3, label: 'Küsi piletit', fn() { G().say(vera, K.pick(['rongist saad, mine perroonile', 'üks suur v kaks väikest', 'viisakas küsimine, tubli', 'spasiibo, aga raha rongis']), 2.8); } });
          B(X0, 2.3, 1.2, X0 + .09, 4, 3.9, 0x17181a); pilt(K, at, 'tabel', X0 + .1, 3.15, 2.55, 2.5, 1.56, H2);
          K.tegu({ id: 'tabloo', x: -7.6, z: 2.55, r: 1.3, label: 'Loe tabloot', fn() { G().say(G().P, K.pick(['tallinn varsti, äkki', 'kõik läheb ühele poole', 'jõhvi, juht sööb']), 2.6); } });
          B(8.6, 0, 1.4, 9.4, 1.05, 5.2, 0x8a2a20, true); B(8.5, 1.05, 1.35, 9.45, 1.12, 5.25, VALGE); pilt(K, at, 'puhvet', X1 - .05, 3, 3.3, 2.8, .52, -H2);
          B(10.3, 0, 1.6, X1, 2.3, 2.6, 0x9aa0a6, true); for (const y of [.9, 1.5]) B(10.25, y, 1.7, 10.3, y + .35, 2.5, KLAAS);
          B(8.75, 1.12, 4.2, 9.2, 1.55, 4.6, 0xc9a03a); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.13, 6, 4), c(0xc88a40), 8.95, 1.2, 1.8 + i * .28).scale.y = .6;
          const galja = K.inimene({ x: 9.9, z: 3.5, a: -H2, pose: 'tootab', ...R.puhvet });
          const osta = (id, z, label, hind, fx, read, p, t) => K.tegu({ id, x: 7.8, z, r: 1.1, label: `${label} ${hind} €`, fn() { const g = G(), s = K.o; if (!g.maksa(hind)) return g.say(galja, 'raha enne, kullake'); g.fx(fx); g.say(g.P, K.pick(read), 2.6); s[id] = (s[id] || 0) + 1; if (s[id] == 1) g.add(p, t); } });
          osta('pirukas', 2.2, 'Osta pirukas', 2, 'gulp', ['kapsas, nagu peab', 'keel kõrbes, hea', 'liha oli ka sees'], 20, 'sõid jaama piruka');
          osta('kali', 4.5, 'Joo kalja', 1, 'gulp', ['külm ja pruun', 'kali on peaaegu õlu', 'mullid läksid ninna'], 15, 'jõid kalja');
          const pink = (x, z, a) => { const s = Math.sin(a); B(x - .3, .42, z - 1.1, x + .3, .49, z + 1.1, PUIT); B(x - s * .34 - .04, .5, z - 1.1, x - s * .34 + .04, 1.15, z + 1.1, PUIT); for (const e of [-.9, .9]) B(x - .25, 0, z + e - .04, x + .25, .42, z + e + .04, TUME); K.takista(x - .38, 0, z - 1.1, x + .38, .9, z + 1.1); for (const e of [-.55, .55]) K.iste(x, z + e, a, { h: .49 }); };
          pink(-3.6, -1, -H2); pink(5.2, -1.6, H2);
          B(-2.6, 0, 3.5, -1.4, .72, 4.5, PUIT, true); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) B(-2.4 + i * .2, .72, 3.6 + j * .2, -2.2 + i * .2, .73, 3.8 + j * .2, (i + j) % 2 ? TUME : VALGE); for (const [x, z, col] of [[-2.3, 3.7, VALGE], [-1.7, 4.3, TUME], [-2.1, 4.1, VALGE], [-1.9, 3.7, TUME]]) K.mesh(new T.ConeGeometry(.06, .2, 6), c(col), x, .83, z);
          B(-3.45, 0, 3.75, -2.95, .45, 4.25, PUIT); const oleg = K.inimene({ x: -3.2, z: 4, a: H2, pose: 'istub', ...R.oleg });
          K.tegu({ id: 'male', x: -.8, z: 4, r: 1.2, label: 'Tee malekäik', fn() { const g = G(), s = K.o; s.male = (s.male || 0) + 1; g.fx('clank'); g.say(oleg, ['see on minu vigur', 'nii ei käi ratsu', 'hm. pole paha', 'MATT. sulle'][Math.min(3, s.male - 1)], 2.6); if (s.male == 4) g.add(40, 'kaotasid males Olegile'); } });
          K.mesh(new T.CylinderGeometry(.35, .25, .6, 8), c(0xa0522a), -7.9, .3, 5.6); for (let i = 0; i < 5; i++) K.mesh(new T.ConeGeometry(.12, 1.5, 5), c(0x2f7a3a), -7.9 + Math.sin(i * 1.26) * .2, 1.2, 5.6 + Math.cos(i * 1.26) * .2).rotation.set(Math.cos(i * 1.26) * .35, 0, -Math.sin(i * 1.26) * .35); K.ring(-7.9, 5.6, .4, 0, 2);
          K.tegu({ id: 'palm', x: -7.2, z: 5, r: 1, label: 'Kasta palmi', fn() { G().fx('splash'); G().say(G().P, K.pick(['joo, joo, roheline', 'muld oli kuiv', 'see on plastist v']), 2.4); } });
          B(X1 - .06, 1.4, -4.4, X1, 3.1, -3.1, TUME); pilt(K, at, 'plakat', X1 - .07, 2.25, -3.75, 1.2, 1.55, -H2);
          K.tegu({ id: 'plakat', x: 9.8, z: -3.75, r: 1.2, label: 'Vaata plakatit', fn() { G().say(G().P, K.pick(['kaks linnust, üks jõgi', 'sinna peab minema']), 2.4); } });
        }
      },
      vagun: {
        h: 3.2, valis: true, auk: false, tee(K) {
          const { c, B } = kit(K), at = atlas(K), G = () => K.G, Y = .6, X0 = -14, X1 = 2, Z0 = RZ - 1.45, Z1 = RZ + 1.45, V = 0xeceae4;
          K.pind(X0, Z0, X1, Z1, Y);
          B(X0, Y - .2, Z0, X1, Y, Z1, 0x4a4e56); B(X0, Y, RZ - .4, X1, Y + .008, RZ + .4, 0x6a6e76); B(X0, Y + 2.45, Z0, X1, Y + 2.55, Z1, V);
          for (const [z0, z1] of [[Z0 - .1, Z0], [Z1, Z1 + .1]]) { const uks = z0 < RZ; for (const [a, b] of uks ? [[X0, DX - .9], [DX + .9, X1]] : [[X0, X1]]) { B(a, Y, z0, b, Y + .85, z1, V); K.takista(a, Y, z0, b, Y + 2.4, z1); } B(X0, Y + 1.95, z0, X1, Y + 2.45, z1, V); for (let x = X0; x <= X1; x += 2) if (!uks || Math.abs(x - DX) > 1.3) B(x - .09, Y + .85, z0, x + .09, Y + 1.95, z1, 0x3a3d42); }
          for (const x of [DX - .9, DX + .9]) B(x - .08, Y, Z0 - .12, x + .08, Y + 1.95, Z0 + .03, ORANZ);
          for (const [x0, x1] of [[X0 - .15, X0], [X1, X1 + .15]]) { B(x0, Y, Z0, x1, Y + 2.45, Z1, V, true); B(x0 - .02, Y, RZ - .45, x1 + .02, Y + 2.1, RZ + .45, 0x5a6068); B(x0 - .03, Y + 1, RZ - .3, x1 + .03, Y + 1.85, RZ + .3, 0x1c252e); }
          for (const z of [RZ - .9, RZ + .9]) B(X0, Y + 2.4, z - .1, X1, Y + 2.45, z + .1, c(0xfff6e0, { emissive: 0xfff0d0 }));
          for (const x of [-11, -6, -1]) K.valgus(x, Y + 2.2, RZ, 0xfff2e0, 3.5, 6);
          K.uks(DX, Z0 + .05, 0, { to: null, label: 'Astu perroonile', y: Y, w: 1.6 });
          const iste = (x, z, a) => { const s = Math.sin(a); B(x - .28, Y + .36, z - .27, x + .28, Y + .48, z + .27, ORANZ); B(x - s * .3 - .07, Y + .48, z - .27, x - s * .3 + .07, Y + 1.25, z + .27, ORANZ); B(x - .06, Y, z - .06, x + .06, Y + .36, z + .06, 0x3a3d42); K.takista(x - .35, Y, z - .27, x + .35, Y + 1, z + .27); K.iste(x, z, a, { h: .48, y: Y }); };
          for (const z of [RZ - 1.1, RZ + 1.1]) for (const x of [-13, -10.7, -9.3, -2.7, -1.3, 1]) iste(x, z, x == -13 || x == -9.3 || x == -1.3 ? H2 : -H2);
          for (const x of [-11.85, -.15]) for (const z of [RZ - 1.1, RZ + 1.1]) B(x - .3, Y + .7, z - .25, x + .3, Y + .74, z + .25, 0x3a3d42);
          pilt(K, at, 'siht', DX, Y + 2.2, Z1 - .02, 1.8, .34, PI); pilt(K, at, 'plakat', X1 - .2, Y + 1.5, RZ - 1, .6, .8, -H2);
          const saatja = K.inimene({ x: -4.4, z: RZ + 1, y: Y, a: -2.6, pose: 'seisab', ...R.saatja }); const oleg = K.inimene({ x: -10.7, z: RZ + 1.1, y: Y, a: -H2, pose: 'istub', ...R.oleg }); K.inimene({ x: -1.3, z: RZ - 1.1, y: Y, a: H2, pose: 'istub', ...R.mari });
          K.tegu({ id: 'pilet', x: -4.6, z: RZ + .1, y: Y, r: 1.2, label: 'Küsi Tallinna kohta', fn() { G().say(saatja, K.pick(['sõit algab perroonilt', 'astu välja, vali peatus', 'seal ostad, siin istud']), 2.8); } });
          K.tegu({ id: 'vobla', x: -9.6, z: RZ + .1, y: Y, r: 1.2, label: 'Küsi kuivatatud kala', fn() { const g = G(), s = K.o; g.say(oleg, K.pick(['võta, ise püüdsin', 'üks veel, siis aitab', 'õlu peab endal olema']), 2.6); g.fx('gulp'); if (!s.kala) { s.kala = 1; g.add(25, 'said rongis kala'); } } });
          K.tegu({ id: 'aken', x: .2, z: RZ, y: Y, r: 1.1, label: 'Vaata aknast', fn() { G().say(G().P, K.pick(['jaam seisab, mitte rong', 'kollane maja vaatab vastu', 'varsti ainult mets']), 2.4); } });
        }
      }
    }
  });
}
