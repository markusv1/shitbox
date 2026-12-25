// Obinitsa: the Seto museum cottage (tare inside) and the granite song mother on the slope above the lake, 290 m east. Frame: the cottage, +z its door side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tahk = (K, m, p, s = 2) => {
    const V = p.map(q => new T.Vector3(...q)), e = V[1].clone().sub(V[0]).normalize(), n = e.clone().cross(V[V.length - 1].clone().sub(V[0])), f = n.cross(e).normalize(), P = [], U = [];
    for (let i = 1; i < V.length - 1; i++) for (const v of [V[0], V[i], V[i + 1]]) { const d = v.clone().sub(V[0]); P.push(v.x, v.y, v.z); U.push(d.dot(e) / s + V[0].x * e.x / s, v.y * f.y / s + (Math.abs(f.y) < .2 ? d.dot(f) / s : 0)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return K.mesh(g, typeof m == 'number' ? K.mat(m) : m);
  };
  const sein = (K, m, x0, z0, x1, z1, y0, y1, s) => tahk(K, m, [[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]], s);
  const lapp = (K, m, x, y, z, a, w, h, d = .04) => { const c = Math.cos(a), q = Math.sin(a), p = (i, j) => [x + i * c + d * q, y + j, z - i * q + d * c]; const r = tahk(K, m, [p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)]); r.geometry.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); return r; };
  const muster = (K, w, h, f) => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, m = K.tex(w, h, g => f(g, r)); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 30, add, fx, h, kes, hind, sc } = {}) => K.tegu({ id, x, z, y, r, label, sc, fn: () => {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (h) heli(K, h); g.say(kes || g.P, read[(n - 1) % read.length], 2.6); if (add && n == 1) g.add(p, add); } });
  const tuba = (K, x0, z0, x1, z1, h, sm, porand, lagi) => {
    K.box(x0, -.2, z0, x1, 0, z1, porand, false); K.pind(x0, z0, x1, z1, 0); tahk(K, lagi, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]]);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) sein(K, sm, a, b, c, d, 0, h);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const piir = (K, m, pts, y0, y1, s) => { for (let i = 0; i < pts.length; i++) { const a = pts[(i + 1) % pts.length], b = pts[i]; sein(K, m, a[0], a[1], b[0], b[1], y0, y1, s); } };
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const pk = (K, x, z, a, w = 1.8, y = 0, c = 0x7a5530) => { const m = K.mat(c), s = Math.sin(a), q = Math.cos(a); K.kastR(x, z, a, w / 2, .2, y + .38, y + .45, m, false); K.kastR(x - s * .24, z - q * .24, a, w / 2, .03, y + .65, y + .92, m, false); for (const i of [-1, 1]) { K.kastR(x + i * q * (w / 2 - .12), z - i * s * (w / 2 - .12), a, .05, .18, y - .1, y + .38, m, false); K.kastR(x + i * q * (w / 2 - .12) - s * .24, z - i * s * (w / 2 - .12) - q * .24, a, .04, .03, y + .45, y + .7, m, false); } for (let i = -w / 2 + .25; i < w / 2; i += .5) K.ring(x + i * q, z - i * s, .24, y - .2, y + .9); };
  let PALK, KATUS, KIRI;
  const pildid = K => {
    if (PALK) return;
    PALK = muster(K, 256, 256, (g, r) => { g.fillStyle = '#4a3526'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, v = r() * 24 | 0; g.fillStyle = `rgb(${132 + v},${98 + v},${66 + v})`; g.fillRect(0, y + 3, 256, 27); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y + 22, 256, 8); for (let i = 0; i < 9; i++) g.fillRect(r() * 240, y + 5 + r() * 20, 10 + r() * 30, 1.5); } });
    KATUS = muster(K, 256, 256, (g, r) => { g.fillStyle = '#4c4a44'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 12; j++) for (let i = 0; i < 18; i++) { const v = r() * 34 | 0; g.fillStyle = `rgb(${92 + v},${88 + v},${80 + v})`; g.fillRect(i * 15 + (j % 2) * 7, j * 21.3, 13.5, 19); } });
    KIRI = muster(K, 256, 64, g => { g.fillStyle = '#f3efe4'; g.fillRect(0, 0, 256, 64); for (let x = 4; x < 256; x += 16) { g.fillStyle = '#a32a24'; g.fillRect(x, 6, 8, 8); g.fillRect(x + 8, 14, 8, 8); g.fillRect(x, 44, 8, 8); g.fillRect(x + 8, 50, 8, 8); } g.fillRect(0, 26, 256, 12); g.fillStyle = '#f3efe4'; for (let x = 0; x < 256; x += 20) g.fillRect(x, 29, 8, 6); });
  };
  const P = [[7.6, 4.1], [-8.5, 4.2], [-8.5, -3.3], [-5.3, -3.4], [-5.3, -7.5], [1.1, -7.7], [.9, -3.7], [7.3, -3.9], [7.4, -2], [9.6, -1.9], [9.5, 1.8], [7.4, 1.8]];
  const SX = -289, SZ = -9, SA = -2.217;
  const aken = (K, x, y, z, a) => { lapp(K, 0xf3efe4, x, y - .14, z, a, 1.35, 1.6, .05); lapp(K, 0x2c3a46, x, y, z, a, 1.05, 1.3, .08); lapp(K, 0xf3efe4, x, y, z, a, .07, 1.3, .1); lapp(K, 0xf3efe4, x, y + .8, z, a, 1.05, .07, .1); lapp(K, 0x8a2c24, x, y + 1.46, z, a, 1.1, .16, .09); };
  const viil = (K, x0, z0, x1, z1, y, h, i = 0) => { const zc = (z0 + z1) / 2, e = .4; tahk(K, KATUS, [[x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e - i, y + h, zc], [x0 - e + i, y + h, zc]]); tahk(K, KATUS, [[x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e + i, y + h, zc], [x1 + e - i, y + h, zc]]); tahk(K, i ? KATUS : PALK, [[x1, y, z1], [x1, y, z0], [x1 + (i ? e - i : 0), y + h, zc]]); tahk(K, i ? KATUS : PALK, [[x0, y, z0], [x0, y, z1], [x0 - (i ? e - i : 0), y + h, zc]]); };
  const kuju = (K, x, z) => {
    const y = maa(K, x, z), c = Math.cos(SA), s = Math.sin(SA), p = (i, j, k) => [x + i * c + k * s, y + j, z - i * s + k * c];
    const kivi = (i, j, k, rx, ry, rz, col) => { const g = new T.DodecahedronGeometry(1, 0); g.scale(rx, ry, rz); g.rotateY(SA); K.mesh(g, K.mat(col), ...p(i, j, k)); };
    const tyvi = (r0, r1, j, h, col, n = 9) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(col), x, y + j + h / 2, z);
    kivi(0, .05, 0, 1.5, .35, 1.4, 0x6f6c66); tyvi(.85, .62, .2, 1.3, 0x8f8a82); tyvi(.62, .42, 1.45, .75, 0x97928a); kivi(0, 2.15, 0, .5, .3, .38, 0x9c978f); kivi(0, 2.62, .02, .3, .36, .3, 0xa6a198); kivi(0, 2.9, -.04, .38, .16, .36, 0x8a857d); kivi(0, 2.5, -.2, .34, .5, .18, 0x8a857d);
    const soolg = new T.CylinderGeometry(.27, .27, .1, 12); soolg.rotateX(H2); soolg.rotateY(SA); K.mesh(soolg, K.mat(0xc4c0b8), ...p(0, 1.85, .48));
    kivi(0, 1.85, .55, .09, .09, .06, 0x827d76); for (const q of [-1, 1]) { kivi(q * .42, 1.75, .12, .16, .5, .2, 0x928d85); kivi(q * .14, 1.32, .55, .18, .1, .14, 0xa6a198); }
    kivi(0, 2.5, .28, .08, .05, .04, 0x4a4742); for (const q of [-1, 1]) kivi(q * .1, 2.68, .27, .05, .03, .03, 0x55524c);
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + .2, X = x + Math.sin(a) * 3.2, Z = z + Math.cos(a) * 3.2, g = new T.DodecahedronGeometry(.42 + (i % 3) * .12, 0); g.scale(1, .7, 1); K.mesh(g, K.mat(i % 2 ? 0x77736b : 0x86807a), X, maa(K, X, Z) + .15, Z); K.ring(X, Z, .45, y - 1, y + .8); }
    K.ring(x, z, 1.3, y - 1, y + 3);
  };
  Koht({
    id: 'obinitsa_muuseum', nimi: 'Obinitsa Seto muuseum', x: 162578, z: 175200, a: 3.787, r: 310, kaugus: 600, etak: [514783], takso: [162570.2, 175189.6, -0.93],
    valis(K) {
      pildid(K); piir(K, PALK, P, -.6, 3.3, 2.4); piir(K, 0x77736b, P.map(([x, z]) => [x * 1.012, z * 1.012]), -1, .35);
      viil(K, -8.5, -3.8, 7.4, 4.2, 3.3, 3.4, 2.6); viil(K, -5.3, -7.7, 1.1, -3.5, 3.3, 1.9);
      tahk(K, KATUS, [[9.9, 2.9, 2.1], [9.9, 2.9, -2.2], [7.4, 3.5, -2.2], [7.4, 3.5, 2.1]]);
      for (const x of [-6.6, -3.8, -1, 5.7]) aken(K, x, 1.05, 4.2, 0);
      for (const x of [-6, -1.5, 3]) aken(K, x, 1.05, x < 1 && x > -5.3 ? -7.66 : -3.85, PI);
      aken(K, -8.5, 1.05, .4, -H2); aken(K, 9.6, 1.05, 0, H2);
      lapp(K, 0xf3efe4, 3.5, 0, 4.17, 0, 1.55, 2.5, .05); lapp(K, 0x6a3a22, 3.5, 0, 4.17, 0, 1.2, 2.25, .09); lapp(K, 0x222222, 3.9, 1.05, 4.17, 0, .08, .08, .12);
      lapp(K, KIRI, 3.5, 2.55, 4.17, 0, 2.2, .45, .1); const nimi = K.silt('SETO MUUSEUMITARÕ', 3.6, .5, { bg: '#f3efe4', fg: '#7a1c18' }); nimi.position.set(-2.4, 2.9, 4.28); K.g.add(nimi);
      K.box(2.4, -.3, 4.2, 4.6, .12, 5.2, K.mat(0x8a857c), false); K.pind(2.4, 4.2, 4.6, 5.2, .12);
      K.takista(-8.5, -1, -3.8, 7.4, 5, 4.2); K.takista(-5.3, -1, -7.7, 1.1, 5, -3.8); K.takista(7.4, -1, -1.9, 9.6, 3, 1.8);
      K.uks(3.5, 4.35, 0, { to: 'tare', label: 'Astu muuseumisse', w: 1.6 });
      pk(K, -3, 5, 0, 2.2, maa(K, -3, 5)); K.iste(-3, 5, 0, { h: .45, y: maa(K, -3, 5) });
      const giid = K.inimene({ x: 6.2, z: 6.2, y: maa(K, 6.2, 6.2), a: -.3, nimi: 'perenaine Anne', pose: 'seisab', look: { top: 0xf1ede2, legs: 0x1c1c22, hair: 0xe8e2d0, age: 58, female: 1 }, jutt: ['tere, külaline. tule tarre', 'laulumoa seisab järve pool', 'kirikumaja juurest paremale vaata', 'seto leelo kestab kauem kui kohv', 'sõir on värske'] });
      kuju(K, SX, SZ);
      const laul = () => { for (const s of [0, 1.6, 3.2]) hiljem(K, s, () => K.G.fx?.('choir')); };
      const jx = SX + 4.6, jz = SZ + 1, jy = maa(K, jx, jz), M = { y: jy, r: 2.4 };
      pk(K, jx, jz, H2, 2, jy); K.iste(jx, jz, SA, { h: .45, y: jy });
      K.tegu({ id: 'leelo', x: SX + 2.2, z: SZ - 2.2, r: 2.4, y: maa(K, SX + 2.2, SZ - 2.2), label: 'Kuula leelot', fn: () => { const g = K.G; laul(); g.say(g.P, K.o.leelo ? 'eeslaulja ja koor' : 'vot see on hääl', 3); if (!K.o.leelo) { K.o.leelo = 1; g.add(60, 'kuulasid laulumoa juures leelot'); } } });
      nali(K, 'lill', SX - 2.4, SZ + 1.8, 'Pane lill kivile', ['aitäh, laulumoa', 'üks sinilill veel', 'ilus jääb'], { y: maa(K, SX - 2.4, SZ + 1.8), r: 2.4, add: 'viisid laulumoale lille' });
      nali(K, 'jarv', jx + 2.5, jz - 2.5, 'Vaata järve', ['järv on all olemas', 'siin võiks kaua seista', 'Torja ka vaikib. ime'], M);
    },
    sees: {
      tare: { h: 3, valgus: { taevas: 0xfff0d8, maa: 0x7a6248 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, -7.8, -3.4, 6.8, 4.2, 3, PALK, K.mat(0x80603e), 0xc9b28a);
        for (let x = -7; x < 6.5; x += 2) K.box(x, 2.82, -3.4, x + .16, 2.98, 4.2, K.mat(0x5a3f28), false);
        for (const x of [-6, -3, 0]) { lapp(K, 0xf3efe4, x, .95, 4.18, PI, 1.2, 1.3, 0); lapp(K, 0xcfe4f0, x, 1.05, 4.17, PI, 1, 1.1, 0); lapp(K, 0x8a2c24, x, 2.25, 4.17, PI, 1.3, .3, 0); }
        lapp(K, 0x5a3a22, 3.5, 0, 4.18, PI, 1.3, 2.2, 0); K.uks(3.5, 4.05, PI, { to: null, label: 'Mine välja', w: 1.4 });
        lapp(K, KIRI, -7.78, 1.7, .4, H2, 3.6, .6, 0); lapp(K, KIRI, -1, 1.9, -3.38, 0, 4, .6, 0);
        for (const [x, c] of [[-2.6, 0x1d1d24], [-.9, 0x8a1f1c], [.8, 0x1d1d24]]) {
          K.mesh(new T.CylinderGeometry(.2, .42, 1, 10), K.mat(c), x, .5, -2.8); K.mesh(new T.CylinderGeometry(.19, .22, .55, 10), K.mat(0xf1ede2), x, 1.27, -2.8); K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xd8b898), x, 1.7, -2.8); K.mesh(new T.CylinderGeometry(.15, .17, .14, 10), K.mat(0x8a1f1c), x, 1.83, -2.8);
          K.mesh(new T.CircleGeometry(.14, 12), K.mat(0xd8dade), x, 1.33, -2.57); for (let i = 0; i < 6; i++) K.mesh(new T.CircleGeometry(.028, 6), K.mat(0xe8eaee), x - .15 + i * .06, 1.13 + Math.abs(i - 2.5) * .03, -2.56); K.mesh(new T.BoxGeometry(.3, .7, .03), K.mat(0xf1ede2), x, .55, -2.44); K.ring(x, -2.8, .42, 0, 1.9);
        }
        const perenaine = K.inimene({ x: 2.2, z: -1.6, a: -.2, nimi: 'memm Maarja', pose: 'seisab', look: { top: 0xf1ede2, legs: 0x8a1f1c, hair: 0xd8d4c8, age: 72, female: 1 }, jutt: ['suur sõlg näitab rikkust', 'seto naisel on hõbedat kilode kaupa', 'leelos üks alustab, teised järele', 'kuningriigi päeval valitakse ülemsootska', 'käed puhtaks, siis puudud pitsi'] });
        nali(K, 'solg', -.9, -1.6, 'Proovi sõlge', ['raske! kael vajub', 'nüüd olen rikas', 'Kerb tahaks ka. ei saa'], { add: 'kandsid korra suurt hõbesõlge', h: 'klirin', kes: null });
        K.asi('laud', -5.2, 1.3, 0, { w: 1.8 }); pk(K, -5.2, .3, 0, 1.8, 0); K.iste(-5.2, .3, 0, { h: .45 });
        K.mesh(new T.CylinderGeometry(.2, .2, .1, 12), K.mat(0xf2e6b0), -5.4, .82, 1.3); K.mesh(new T.CylinderGeometry(.09, .08, .14, 8), K.mat(0x8a5a30), -4.7, .84, 1.4);
        nali(K, 'soir', -4.2, 1.3, 'Söö sõira', ['köömnetega juust. hea', 'veel üks viil', 'memm vaatab, söö viisakalt'], { fx: 'gulp', add: 'sõid Seto sõira' });
        K.box(4.6, 0, -3.4, 6.8, 1.6, -1.6, K.mat(0xe6e0d2)); K.box(4.9, .5, -1.62, 5.6, 1.1, -1.58, K.mat(0x2a1a10), false); K.box(5.4, 1.6, -3.4, 6.2, 3, -2.8, K.mat(0xe6e0d2), false);
        nali(K, 'ahi', 4.4, -1, 'Soojenda käsi', ['soe nagu memme süli', 'ahi on suurem kui köök', 'jääks siia magama'], {});
        for (const x of [4.4, 5.9]) K.box(x, 0, .9, x + .1, 1.7, 2.7, K.mat(0x6a4a2a), false); K.box(4.4, 1.6, .9, 6, 1.7, 1, K.mat(0x6a4a2a), false); K.box(4.4, 1.6, 2.6, 6, 1.7, 2.7, K.mat(0x6a4a2a), false); K.box(4.5, .85, 1, 5.9, .9, 2.6, K.mat(0xf1ede2), false); K.box(4.5, .9, 2, 5.9, .92, 2.3, K.mat(0x8a1f1c), false); K.takista(4.4, 0, .9, 6, 1.7, 2.7);
        nali(K, 'teljed', 3.7, 1.8, 'Koo vöötriiet', ['klõps. üks rida valmis', 'lõng läks sõlme', 'sada rida veel ja on vöö'], { add: 'kudusid rea kangast', h: 'sammud' });
        K.box(-7.8, 1.5, -3.4, -6.9, 1.56, -2.5, K.mat(0x6a4a2a), false); lapp(K, 0xc9a03a, -7.4, 1.56, -3.36, 0, .45, .6, 0); lapp(K, 0x6a2a20, -7.4, 1.66, -3.36, 0, .2, .38, .01); lapp(K, KIRI, -7.35, 1.2, -3.36, 0, .9, .3, .02);
        const leek = new T.Mesh(new T.ConeGeometry(.035, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-7.05, 1.7, -3); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek); K.box(-7.07, 1.56, -3.02, -7.03, 1.65, -2.98, K.mat(0xf4eede), false);
        K.tegu({ id: 'kuunal', x: -6.8, z: -2.4, r: 1.3, label: 'Süüta küünal', fn: () => { const g = K.G; leek.visible = true; o.kuunal = 1; g.say(g.P, 'pühasenurgas põleb', 2.4); if (!o.k2) { o.k2 = 1; g.add(30, 'süütasid pühasenurgas küünla'); } } });
        K.valgus(-4, 2.6, 1, 0xffe8c0, 6, 9); K.valgus(3, 2.6, 0, 0xffe0b0, 6, 9);
      } }
    }, tapp: []
  });
}
