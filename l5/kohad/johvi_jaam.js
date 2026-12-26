// Jõhvi station: the low symmetrical house of 1951 with pilasters and a pediment, waiting hall and buffet, the island platform with a train to Narva and Tallinn. Frame: the middle of the house, +z the tracks (south), -z the town, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 151529, Z = 3320.75;
  const SEIN = 0xd8bd8a, VALGE = 0xf1ece0, SOKKEL = 0x8c8478, KATUS = 0x7b4538, KLAAS = 0x34485c, TUME = 0x2b2622, PUIT = 0x7a4a26, ORANZ = 0xee6b16;
  const tahk = q => { const p = []; for (const f of q) for (const i of f.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...f[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return g; };
  const abi = K => { const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s); return { B, Q: (col, ...q) => K.mesh(tahk(q), K.mat(col)),
    silt: (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; },
    pink: (x, z, a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), h = (u, v, hu, hv, y0, y1, col) => K.kastR(x + u * c + v * s, z - u * s + v * c, a, hu, hv, y + y0, y + y1, K.mat(col), false); h(0, 0, .9, .24, .4, .47, PUIT); h(0, -.27, .9, .03, .6, 1, PUIT); for (const e of [-.75, .75]) h(e, 0, .04, .2, 0, .4, TUME); K.iste(x, z, a, { h: .47, y }); K.takista(x - (Math.abs(c) * .9 + .1), y, z - (Math.abs(s) * .9 + .1), x + Math.abs(c) * .9 + .1, y + .3, z + Math.abs(s) * .9 + .1); },
    aken: (x, y, z, a, w, h, klaas = KLAAS) => { const s = Math.sin(a), c = Math.cos(a), k = (d, u, y0, hu, hh, col) => K.kastR(x + s * d + c * u, z + c * d - s * u, a, hu, .02, y0, y0 + hh, K.mat(col), false); k(.02, 0, y - .14, w / 2 + .16, h + .28, VALGE); k(.04, 0, y, w / 2, h, klaas); k(.07, 0, y, .04, h, VALGE); for (const q of [.34, .68]) k(.07, 0, y + h * q, w / 2, .06, VALGE); k(.09, 0, y - .14, w / 2 + .22, .1, VALGE); } }; };
  const osta = (K, id, x, z, label, hind, kes, read, p, t, o = {}) => K.tegu({ id, x, z, r: 1.3, ...o, label: `${label} ${hind} €`, fn() { const g = K.G, s = K.o; if (!g.maksa(hind)) return g.say(kes, 'raha enne, kullake'); g.fx('gulp'); g.say(g.P, K.pick(read), 2.6); s[id] = (s[id] || 0) + 1; if (s[id] == 1) g.add(p, t); } });
  const utle = (K, id, x, z, label, kes, read, o = {}, p, t) => K.tegu({ id, x, z, r: 1.4, ...o, label, fn() { const g = K.G, s = K.o; g.say(kes || g.P, K.pick(read), 2.6); if (p && !s[id]) { s[id] = 1; g.add(p, t); } } });

  const PROF = [[1.2, .5], [1.44, .8], [1.45, 1.4], [1.45, 1.8], [1.45, 2.7], [1.4, 3.05], [1.15, 3.5], [.7, 3.75], [0, 3.8]];
  function rong(K, x0, x1, z, y) {
    const C = [0x26282b, ORANZ, 0xf2f1ec, 0x1c252e, 0xf2f1ec, 0xf2f1ec, 0x8b9096, 0x8b9096], S = {}, lisa = (c, q) => (S[c] ||= []).push(q.map(([a, b, d]) => [a, b + y, d + z]));
    const sek = (x, kz, ky) => PROF.map(([d, h]) => [x, h < 1.4 ? h : 1.4 + (h - 1.4) * ky, d * kz]), peegel = p => [p[0], p[1], -p[2]];
    const riba = (a, b) => { for (let i = 0; i < 8; i++) { lisa(C[i], [a[i], b[i], b[i + 1], a[i + 1]]); lisa(C[i], [peegel(b[i]), peegel(a[i]), peegel(a[i + 1]), peegel(b[i + 1])]); } };
    const a0 = x0 + 2.4, a1 = x1 - 2.4, N = [[0, 1, 1], [.9, .94, .92], [1.7, .8, .68], [2.3, .55, .32]]; riba(sek(a0, 1, 1), sek(a1, 1, 1));
    for (const s of [-1, 1]) { const x = s > 0 ? a1 : a0; for (let i = 0; i < 3; i++) { const [d0, z0, y0] = N[i], [d1, z1, y1] = N[i + 1], a = sek(x + s * d0, z0, y0), b = sek(x + s * d1, z1, y1); s > 0 ? riba(a, b) : riba(b, a); }
      const e = sek(x + s * 2.3, .55, .32); for (let i = 0; i < 8; i++) { const q = [peegel(e[i]), e[i], e[i + 1], peegel(e[i + 1])]; lisa(i == 2 ? 0x1c252e : ORANZ, s > 0 ? [q[1], q[0], q[3], q[2]] : q); } }
    for (const c in S) K.mesh(tahk(S[c]), K.mat(+c));
    const kast = (x, h, d, w, hh, dd, c) => K.box(x - w / 2, y + h - hh / 2, z + d - dd / 2, x + w / 2, y + h + hh / 2, z + d + dd / 2, K.mat(c), false);
    for (let x = a0 + .5; x < a1; x += 2.1) for (const s of [-1, 1]) kast(x, 2.22, s * 1.455, .22, .97, .02, 0xf2f1ec);
    for (let x = x0 + 9; x < x1 - 6; x += 11) for (const s of [-1, 1]) { kast(x, 1.85, s * 1.47, 1.5, 2.25, .03, ORANZ); for (const d of [-.34, .34]) kast(x + d, 2.2, s * 1.49, .5, 1.2, .02, 0x1c252e); }
    for (let x = x0 + 3.5; x < x1; x += (x1 - x0 - 7) / 5) { kast(x, .45, 0, 3, .4, 2.2, 0x1b1c1e); for (const d of [-.9, .9]) for (const s of [-.78, .78]) K.mesh(new T.CylinderGeometry(.42, .42, .14, 10), K.mat(0x3b3d40), x + d, y + .45, z + s).rotation.x = H2; }
    K.takista(x0 + .3, y - .5, z - 1.5, x1 - .3, y + 3.8, z + 1.5);
  }

  Koht({
    id: 'johvi_jaam', nimi: 'Jõhvi jaam', x: X, z: Z, a: 0, r: 160, kaugus: 450, etak: [289809], takso: [151543, 3290, 0],
    valis(K) {
      const { B, Q, silt, aken, pink } = abi(K), g = () => K.G, maa = (x, z) => World.ground(X + x, Z + z) - World.ground(X, Z);
      K.takista(-20.2, -2, -6.2, 20.2, 7, 6.2);
      B(-20.25, -1.5, -6.25, 20.25, .7, 6.25, SOKKEL);
      for (const [x0, x1, h] of [[-20.2, -7, 5.2], [-7, 7, 6.2], [7, 20.2, 5.2]]) { B(x0, .7, -6.15, x1, h, 6.15, SEIN); B(x0 - .2, h, -6.4, x1 + .2, h + .3, 6.4, VALGE); }
      for (const [x0, x1, h0, h1] of [[-20.5, -7, -17, -7], [7, 20.5, 7, 17]]) { const y = 5.5, t = 8;
        Q(KATUS, [[x0, y, 6.45], [x1, y, 6.45], [h1, t, 0], [h0, t, 0]]); Q(KATUS, [[x1, y, -6.45], [x0, y, -6.45], [h0, t, 0], [h1, t, 0]]); Q(KATUS, [[x0, y, -6.45], [x0, y, 6.45], [h0, t, 0]]); Q(KATUS, [[x1, y, 6.45], [x1, y, -6.45], [h1, t, 0]]); }
      for (const s of [-1, 1]) Q(SEIN, s > 0 ? [[-7, 6.5, 6.2], [7, 6.5, 6.2], [0, 9.1, 6.2]] : [[7, 6.5, -6.2], [-7, 6.5, -6.2], [0, 9.1, -6.2]]);
      Q(KATUS, [[-7.4, 6.45, 6.55], [0, 9.35, 6.55], [0, 9.35, -6.55], [-7.4, 6.45, -6.55]].reverse()); Q(KATUS, [[0, 9.35, 6.55], [7.4, 6.45, 6.55], [7.4, 6.45, -6.55], [0, 9.35, -6.55]].reverse());
      for (const s of [-1, 1]) { const z = s * 6.15, a = s > 0 ? 0 : PI;
        for (const x of [-18, -15, -12, -9, 9, 12, 15, 18]) aken(x, 1.4, z, a, 1.3, 2.6);
        for (const x of [-4.6, 4.6]) aken(x, 1.4, z, a, 1.3, 3.2);
        aken(0, .15, z, a, 2.2, 3.5, PUIT); B(-.04, .15, z + s * .06, .04, 3.6, z + s * .11, TUME);
        for (const x of [-20, -16.5, -13.5, -10.5, 10.5, 13.5, 16.5, 20]) B(x - .25, .7, z - .02, x + .25, 5.2, z + s * .12, VALGE);
        for (const x of [-6.7, -2.5, 2.5, 6.7]) { B(x - .32, .7, z - .02, x + .32, 6.2, z + s * .18, VALGE); B(x - .42, 5.75, z, x + .42, 6.2, z + s * .24, VALGE); }
        K.mesh(new T.CircleGeometry(.55, 14), K.mat(VALGE), 0, 7.45, s * 6.23).rotation.y = a; K.mesh(new T.CircleGeometry(.4, 14), K.mat(KLAAS), 0, 7.45, s * 6.25).rotation.y = a;
        B(-1.8, -.5, Math.min(z, z + s * 1), 1.8, .12, Math.max(z, z + s * 1), 0xb8b0a0); K.pind(-1.8, Math.min(z, z + s), 1.8, Math.max(z, z + s), .12); }
      for (const x of [-20.2, 20.2]) for (const z of [-3, 0, 3]) aken(x, 1.4, z, x < 0 ? -H2 : H2, 1.2, 2.5);
      silt('JÕHVI', 3.6, .85, 0, 5.2, -6.4, PI, { bg: '#f1ece0', fg: '#3a2a1c' }); silt('JÕHVI JAAM', 3.6, .65, 0, 5.2, 6.4, 0, { bg: '#f1ece0', fg: '#3a2a1c' });
      K.uks(0, -6.3, PI, { to: 'saal', label: 'Mine ootesaali', w: 2.2 }); K.uks(0, 6.3, 0, { to: 'saal', label: 'Mine ootesaali', w: 2.2 });
      for (const [x, z, a] of [[-4.4, -7.4, PI], [4.4, -7.4, PI], [-4.4, 7.4, 0], [4.4, 7.4, 0]]) pink(x, z, a, maa(x, z));
      const PZ0 = 36.6, PZ1 = 41.8, x0 = 16, x1 = 148, n = 11, w = (x1 - x0) / n, ph = x => maa(x, 39.2) + .35;
      for (let i = 0; i < n; i++) { const a = x0 + i * w, y = ph(a + w / 2); B(a, y - 1.2, PZ0, a + w, y, PZ1, 0x9a968e); K.pind(a, PZ0, a + w, PZ1, y); B(a, y, PZ0 + .15, a + w, y + .012, PZ0 + .3, 0xe6c22e); B(a, y, PZ1 - .3, a + w, y + .012, PZ1 - .15, 0xe6c22e); }
      for (let x = 24; x < 146; x += 17) { const y = ph(x); B(x - .06, y, 39.1, x + .06, y + 4.2, 39.3, TUME, true); B(x - .35, y + 4.2, 38.9, x + .35, y + 4.5, 39.5, 0xfff0c8); }
      for (const x of [34, 88]) { const y = ph(x); for (const e of [-1.5, 1.5]) B(x + e - .05, y, 39.15, x + e + .05, y + 2.3, 39.25, TUME, true); silt('JÕHVI', 3.2, .75, x, y + 2.3, 39.27, 0, { bg: '#f1ece0', fg: '#17181a' }); silt('JÕHVI', 3.2, .75, x, y + 2.3, 39.13, PI, { bg: '#f1ece0', fg: '#17181a' }); }
      { const y = ph(64); for (const e of [-1.3, 1.3]) B(64 + e - .05, y, 40.3, 64 + e + .05, y + 2.9, 40.4, TUME, true); silt('NARVA 14:05 →\n← TALLINN 14:40', 2.8, 1.2, 64, y + 2.3, 40.29, PI, { bg: '#0b1018', fg: '#ffd23a' }); }
      { const y = ph(58); for (const [a, b] of [[54, 62]]) { for (const x of [a, b]) for (const z of [37.3, 38.6]) B(x - .06, y, z - .06, x + .06, y + 2.6, z + .06, 0x4a5560, true); B(a - .4, y + 2.6, 36.9, b + .4, y + 2.75, 39, 0x4a5560); B(a, y + .9, 37.2, b, y + 1.9, 37.26, 0x9fc4d8, true); } pink(56.5, 37.8, 0, y); pink(59.5, 37.8, 0, y); }
      const ty = maa(116, 34.8); rong(K, 92, 146, 34.75, ty); silt('NARVA', 1.6, .34, 143.3, ty + 2.35, 36.23, 0, { bg: '#0b0d12', fg: '#ffd23a' });
      const saatja = K.inimene({ x: 90, z: 37.6, y: ph(90), a: -H2, pose: 'seisab', nimi: 'vagunisaatja', look: { age: 38, woman: true, hair: 0x2a1c14, top: ORANZ }, jutt: ['narva poole või', 'kohe uksed kinni', 'pilet on v', 'koer tuleb tasuta'] });
      const memm = K.inimene({ x: 50, z: 40.6, y: ph(50), a: PI, pose: 'seisab', nimi: 'memm Ljuda', look: { age: 72, woman: true, hair: 0xd8d4cc, top: 0x6a3a5a }, jutt: ['poeg tuleb Tallinnast', 'rong jääb hiljaks, ikka', 'kurke tahad v', 'Jõhvis on tuul'] });
      utle(K, 'saatja', 90, 38.6, 'Küsi Narva rongi', saatja, ['see siin, hommeni', 'kõigepealt mine lõpuni', 'istu maha, sõidame siis'], { y: ph(90) });
      utle(K, 'memm', 50, 39.8, 'Oota koos memmega', memm, ['oota oota, nii see käib', 'tema ei tule kunagi õigel', 'hea poiss oled, võta komm'], { y: ph(50) }, 25, 'ootasid perroonil');
      utle(K, 'silt', 34, 40.4, 'Loe jaama silti', null, ['jõhvi. ida pool keskel', 'tallinn sinna, narva tänna', 'kõlab nagu köha'], { y: ph(34) }, 20, 'leidsid Jõhvi jaama');
      utle(K, 'rong', 94, 39.5, 'Koputa rongile', null, ['keegi ei vasta', 'juht magab', 'soe on seespool'], { y: ph(94) });
      utle(K, 'maja', 8, -8.4, 'Vaata jaamamaja', null, ['sõjajärgne ja sümmeetriline', 'uus katus, vana tädi', 'sambad on seina küljes kinni']);
    },
    sees: {
      saal: {
        h: 5.4, tee(K) {
          const { B, silt, aken, pink } = abi(K), g = () => K.G, W = 6.9, D = 5.9;
          K.pind(-W, -D, W, D, 0); B(-W, -.2, -D, W, 0, D, 0xc8b496); for (let x = -W; x < W - 1; x += 1.38) for (let z = -D; z < D - 1; z += 1.38) if ((Math.round((x + W) / 1.38) + Math.round((z + D) / 1.38)) % 2) B(x, 0, z, x + 1.38, .006, z + 1.38, 0x9a6a50);
          B(-W, 5.4, -D, W, 5.55, D, 0xf2ecdc);
          for (const [a, b, c, d] of [[-W - .2, -D, -W, D], [W, -D, W + .2, D], [-W, -D - .2, W, -D], [-W, D, W, D + .2]]) B(a, 0, b, c, 5.4, d, 0xe9d8ae, true);
          for (const [z, a] of [[-D, 0], [D, PI]]) { const s = Math.cos(a); for (const x of [-4.6, 4.6]) aken(x, 1.4, z, a, 1.3, 3, 0x9fc4d8); aken(0, .05, z, a, 2.2, 3.3, PUIT); for (const x of [-6.7, -2.6, 2.6, 6.7]) B(x - .25, 0, z, x + .25, 5.4, z + s * .12, VALGE); }
          K.uks(0, -D + .1, 0, { to: null, label: 'Mine linna', w: 2.2 }); K.uks(0, D - .1, PI, { to: null, label: 'Mine perroonile', w: 2.2 });
          B(-W, 0, -.8, -W + .08, 2.6, .8, PUIT); K.uks(-W + .1, 0, H2, { to: 'puhvet', label: 'Mine puhvetisse', w: 1.4 }); silt('PUHVET · БУФЕТ', 1.8, .4, -W + .1, 3, 0, H2, { bg: '#7a2a20', fg: '#f2eee0' });
          B(W - 1.5, 0, -3.8, W, 1.05, -1.6, PUIT, true); B(W - 1.6, 1.05, -3.85, W, 1.12, -1.55, TUME); for (const z of [-3.75, -1.65]) B(W - 1.5, 1.12, z - .05, W - 1.4, 2.5, z + .05, VALGE); silt('KASSA · КАССА', 2, .4, W - 1.52, 2.7, -2.7, -H2, { bg: '#f2eee0', fg: '#7a2a20' });
          const kass = K.inimene({ x: W - .7, z: -2.7, a: -H2, pose: 'tootab', nimi: 'kassapidaja Nina', look: { age: 56, woman: true, hair: 0xb05a30, top: 0x3a5a7a }, jutt: ['tere, здравствуйте', 'kassa ainult vaatab', 'pilet osta rongist', 'lõuna kella ühest'] });
          utle(K, 'kassa', W - 2.3, -2.7, 'Küsi piletit', kass, ['rongist saad, siin ei müü', 'lähen lõunale', 'üks suur v kaks väikest']);
          silt('VÄLJUMINE\nNARVA 14:05\nTALLINN 14:40\nNARVA 18:12\nTALLINN ÄKKI', 2.4, 2, W - .02, 2.6, 2.2, -H2, { bg: '#0b1018', fg: '#ffd23a' });
          utle(K, 'tabloo', W - 1.4, 2.2, 'Loe tabloot', null, ['tallinn äkki, hea küll', 'narva kahe tunni pärast', 'kõik läheb mööda'], {}, 15, 'lugesid sõiduplaani');
          B(-6.6, 0, 3.8, -5.6, 2.8, 5.6, 0x3a6a52, true); B(-6.7, 2.8, 3.7, -5.5, 3, 5.7, VALGE); B(-5.6, .5, 4.4, -5.55, 1.1, 5, TUME); utle(K, 'ahi', -4.8, 4.7, 'Soojenda käsi', null, ['ahi on külm', 'kütmata alates viiekümnendatest', 'peaaegu soe']);
          for (const [x, z, a] of [[-2.8, -1.6, H2], [-2.8, 1.6, H2], [2.8, 1.6, -H2], [2.8, -.6, -H2]]) pink(x, z, a);
          const taat = K.inimene({ x: -2.8, z: 1.6, a: H2, pose: 'istub', nimi: 'vanamees Kolja', look: { age: 70, hair: 0xc8c4bc, beard: true, top: 0x44503a }, jutt: ['istun siin hommikust', 'soe koht, hea rahvas', 'rong või mitte, vahet pole', 'seemneid tahad v'] });
          K.inimene({ x: 2.8, z: 1.6, a: -H2, pose: 'istub', nimi: 'tudeng Kadri', look: { age: 21, woman: true, hair: 0xd8b060, top: 0x8a2a5a }, jutt: ['eksam on homme', 'internet on perroonil', 'ma magan natuke'] });
          utle(K, 'seemned', -1.5, 1.6, 'Võta seemneid', taat, ['võta peotäis', 'kestad taskusse, mitte põrandale', 'päevalill, parim'], {}, 20, 'said jaamas seemneid');
          B(-.02, 4.2, -.02, .02, 5.4, .02, TUME); K.mesh(new T.TorusGeometry(.7, .05, 6, 16), K.mat(0xc9a03a), 0, 4.2, 0).rotation.x = H2; for (let i = 0; i < 8; i++) K.mesh(new T.SphereGeometry(.12, 6, 5), K.mat(0xfff0c0), Math.sin(i * PI / 4) * .7, 4.35, Math.cos(i * PI / 4) * .7);
          for (const x of [-4, 4]) K.valgus(x, 4, 0, 0xfff0d8, 7, 12);
        }
      },
      puhvet: {
        h: 4.2, tee(K) {
          const { B, silt, aken, pink } = abi(K), x0 = -19.9, x1 = -7.1, D = 5.9;
          K.pind(x0, -D, x1, D, 0); B(x0, -.2, -D, x1, 0, D, 0x8a5a3a); for (let x = x0 + .5; x < x1; x += 1) B(x, 0, -D, x + .03, .005, D, 0x6a4028); B(x0, 4.2, -D, x1, 4.35, D, 0xf2ecdc);
          for (const [a, b, c, d] of [[x0 - .2, -D, x0, D], [x1, -D, x1 + .2, D], [x0, -D - .2, x1, -D], [x0, D, x1, D + .2]]) B(a, 0, b, c, 4.2, d, 0xc8d4b0, true);
          for (const [z, a] of [[-D, 0], [D, PI]]) for (const x of [-18, -15, -12, -9]) aken(x, 1.3, z, a, 1.3, 2.4, 0x9fc4d8);
          B(x1 - .08, 0, -.8, x1, 2.6, .8, PUIT); K.uks(x1 - .1, 0, -H2, { to: 'saal', label: 'Mine ootesaali', w: 1.4 });
          B(x0 + 1.4, 0, -3, x0 + 2.2, 1.05, 3, 0x8a2a20, true); B(x0 + 1.3, 1.05, -3.05, x0 + 2.3, 1.12, 3.05, VALGE);
          B(x0, 0, -3, x0 + .4, 2.6, 3, PUIT, true); for (const y of [1.1, 1.7]) for (let i = 0; i < 16; i++) K.mesh(K.cyl(.07, .07, .36, 6), K.mat([0x4a7a3a, 0x8a5a20, 0xd8c040][i % 3]), x0 + .48, y + .18, -2.7 + i * .36);
          for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.13, 6, 4), K.mat(0xc88a40), x0 + 1.8, 1.2, -2.2 + i * .27).scale.y = .6;
          K.mesh(K.cyl(.22, .22, .5, 10), K.mat(0xc0c4c8), x0 + 1.8, 1.37, 1.8);
          silt('PIRUKAS 2 · KOHV 1 · KALI 1', 4, .5, x0 + .02, 3.1, 0, H2, { bg: '#7a2a20', fg: '#f2eee0' });
          const kes = K.inimene({ x: x0 + .9, z: 0, a: H2, pose: 'tootab', nimi: 'puhvetipidaja Valja', look: { age: 52, woman: true, hair: 0xe8d090, top: 0xf2f0e8 }, jutt: ['pirukas on soe', 'kapsaga v lihaga', 'kõhn oled, söö', 'kohv on kange'] });
          osta(K, 'pirukas', x0 + 3, -1.6, 'Osta pirukas', 2, kes, ['kapsas, nagu peab', 'keel kõrbes, hea', 'liha oli ka sees'], 20, 'sõid jaama piruka');
          osta(K, 'kohv', x0 + 3, 1.6, 'Joo kohvi', 1, kes, ['silmad läksid lahti', 'see on tõrv', 'sööb lusika ära'], 15, 'jõid puhvetikohvi');
          for (const [x, z] of [[-13, -2.8], [-13, 2.8], [-9.8, -3]]) { K.mesh(K.cyl(.55, .55, .05, 12), K.mat(VALGE), x, .76, z); K.mesh(K.cyl(.06, .2, .76, 8), K.mat(TUME), x, .38, z); K.ring(x, z, .5, 0, .8); pink(x, z - 1.15, 0); }
          const sofoor = K.inimene({ x: -13, z: -3.95, a: 0, pose: 'istub', nimi: 'vedurijuht Aivo', look: { age: 47, hair: 0x4a3a2a, top: 0x1c2a4a }, jutt: ['pole veel minu aeg', 'rong teab ise teed', 'kakskümmend minutit pausi', 'ära räägi ülemusele'] });
          utle(K, 'juht', -11.6, -3.6, 'Küsi rongi kohta', sofoor, ['keera vasakule, ei saa', 'pidur on parim asi', 'signaali tahad ise teha v'], {}, 20, 'rääkisid vedurijuhiga');
          for (const z of [-2, 2]) K.valgus(-13, 3.4, z, 0xffe6bc, 6, 10);
        }
      }
    }
  });
}
