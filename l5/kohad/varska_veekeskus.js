// Värska water and mud-cure house in the pines under a twisted name: entrance hall, pool and mud bath. Frame: +z east, the entrance side.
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
  let KR, PL, ME;
  const pildid = K => {
    if (KR) return;
    KR = muster(K, 256, 256, (g, r) => { g.fillStyle = '#e6e0d0'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(120,110,90,.12)'; g.fillRect(r() * 256, r() * 256, 3, 3); } });
    PL = muster(K, 128, 128, (g, r) => { g.fillStyle = '#e8eef0'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = r() * 22 | 0; g.fillStyle = `rgb(${120 + v},${186 + v},${200 + v})`; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } });
    ME = muster(K, 256, 256, (g, r) => { g.fillStyle = '#cfe8f2'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d8c890'; g.fillRect(0, 222, 256, 34); for (let i = 0; i < 9; i++) { const x = i * 29 + r() * 14, h = 120 + r() * 80; g.fillStyle = '#8a5232'; g.fillRect(x, 232 - h, 6, h); g.fillStyle = ['#2e5a38', '#3a6a3e'][i % 2]; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + 3, 232 - h + k * 16, 16 + k * 3, 10, 0, 0, 7); g.fill(); } } g.fillStyle = '#f4f4ee'; for (const x of [0, 126, 250]) g.fillRect(x, 0, 6, 256); g.fillRect(0, 70, 256, 5); });
  };
  const P = [[28.2, -4.2], [23.5, -3], [25, -1.2], [24.7, 4.5], [27, 4.5], [26.7, 11], [24.7, 11], [24.7, 16.8], [-9, 16.3], [-8.8, 10.3], [-26.8, 9.8], [-26.8, .5], [-28.5, .3], [-29.5, -.5], [-30, -2.5], [-30, -3.5], [-28.8, -5.2], [-26.5, -5.5], [-26.5, -15.2], [10.2, -14.5], [10.2, -11.5], [16, -11.2], [16, -10.2], [17.7, -10.2], [23.7, -9]];
  const lame = (K, pts, y, c) => { const s = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z))), g = new T.ShapeGeometry(s); g.rotateX(-H2); K.mesh(g, K.mat(c), 0, y, 0); };
  const vesi = (K, x0, z0, x1, z1, y, c = 0x3aa6c8, o = .62) => { const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-H2), new T.MeshLambertMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); K.g.add(m); K.lahti(m); return m; };
  const aar = (K, x0, z0, x1, z1) => { for (const [a, b, c, d] of [[x0 - .35, z0 - .35, x1 + .35, z0], [x0 - .35, z1, x1 + .35, z1 + .35], [x0 - .35, z0, x0, z1], [x1, z0, x1 + .35, z1]]) K.box(a, 0, b, c, .42, d, PL, false), K.pind(a, b, c, d, .42); };
  const silt = (K, t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  Koht({
    id: 'varska_veekeskus', nimi: 'Virska veemaja', x: 172200, z: 155040, a: H2, r: 45, kaugus: 600, etak: [6838948], takso: [172215.5, 155058.0, 3.14],
    valis(K) {
      pildid(K);
      piir(K, KR, P, -.8, 8.6, 4); piir(K, 0x8a5232, P.map(([x, z]) => [x * 1.004, z * 1.008]), -.9, .7); piir(K, 0x1f8aa0, P.map(([x, z]) => [x * 1.006, z * 1.01]), 8, 8.8); lame(K, P, 8.6, 0x6a6e70);
      const riba = (x0, x1, z, a, y, h) => { for (let x = x0; x < x1 - 1; x += 3.2) { lapp(K, 0xf4f4ee, x + 1.3, y - .1, z, a, 2.7, h + .2, .05); lapp(K, 0x3a6f8a, x + 1.3, y, z, a, 2.5, h, .08); lapp(K, 0xf4f4ee, x + 1.3, y, z, a, .08, h, .1); } };
      riba(-8, 23.5, 16.65, 0, 1.2, 4.6); riba(-25, -23, 10, 0, 1.4, 2); riba(-13, -10, 10.25, 0, 1.4, 2); riba(-25.5, -9.5, 10.1, 0, 5, 1.8); riba(-25, 9, -15, PI, 1.4, 2); riba(-25, 9, -15, PI, 5, 1.8);
      lapp(K, 0x2a4a5a, -18, 0, 10.08, 0, 3.4, 3.2, .06); for (const x of [-19.7, -18, -16.3]) lapp(K, 0xd8dade, x, 0, 10.08, 0, .1, 3.2, .1);
      K.box(-21.5, 3.4, 10, -14.5, 3.7, 13, K.mat(0x1f8aa0), false); for (const x of [-21.2, -14.8]) { K.box(x - .1, -.4, 12.6, x + .1, 3.4, 12.8, K.mat(0xd8dade), false); K.ring(x, 12.7, .15, -1, 3); }
      silt(K, 'VIRSKA VEEMAJA', 6.4, .85, -18, 4.3, 13.02, 0, { bg: '#f4f4ee', fg: '#14647a' }); silt(K, 'MUDA · MINERAALVESI · SAUN', 9, .7, 8, 7, 16.9, 0, { bg: '#1f8aa0', fg: '#ffffff' });
      K.mesh(new T.CylinderGeometry(3.2, 3.2, 12.5, 14), K.mat(0x1f8aa0), -28, 5.6, -2); K.mesh(new T.ConeGeometry(3.6, 1.6, 14), K.mat(0xf4f4ee), -28, 12.6, -2);
      const toru = new T.CatmullRomCurve3([[-28, 10.5, 1.2], [-31.6, 8.5, -.5], [-31.4, 6, -5], [-27.5, 4, -6.8], [-25, 2.5, -4]].map(p => new T.Vector3(...p))); K.mesh(new T.TubeGeometry(toru, 30, .8, 8), K.mat(0xf2b01e)); K.ring(-28, -2, 3.4, -1, 12);
      K.takista(-26.8, -1, -15.2, 23.7, 9, 10); K.takista(-8.8, -1, 10, 24.7, 9, 16.6);
      K.uks(-18, 10.25, 0, { to: 'fuajee', label: 'Astu veemajja', w: 2.6 });
      for (const [x, z] of [[-10.5, 13.5], [27.5, 14], [-24, 13]]) { const y = maa(K, x, z); K.mesh(new T.CylinderGeometry(.18, .28, 9, 7), K.mat(0x8a5232), x, y + 4.4, z); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(2 - i * .4, 1.7, 8), K.mat(0x2e5a38), x, y + 7.6 + i * 1.1, z); K.ring(x, z, .3, y - 1, y + 4); }
      const py = maa(K, -22.5, 14); pk(K, -22.5, 14.5, H2, 2, py); K.iste(-22.5, 14.5, H2, { h: .45, y: py });
      nali(K, 'ohk', -14, 14.5, 'Hinga männiõhku', ['kopsud ei saa aru', 'vaik ja järvemuda', 'tervem juba'], { y: maa(K, -14, 14.5), add: 'hingasid männiõhku', p: 10 });
      K.inimene({ x: -12.5, z: 12, y: maa(K, -12.5, 12), a: -.3, nimi: 'hommikumantlis onu', pose: 'seisab', look: { top: 0xf4f4ee, legs: 0xf4f4ee, hair: 0x9a9a9a, age: 68 }, jutt: ['kümme päeva tuusikut, põlv juba painub', 'muda on järvest, mitte aiast', 'vett joo, aga mitte basseinist', 'õhtul on tantsuõhtu. põlved otsustavad'] });
    },
    sees: {
      fuajee: { h: 4, valgus: { taevas: 0xf4fbff, maa: 0x8a8478 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, -24, -1, -12, 10, 3.6, KR, PL, 0xf4f4ee);
        lapp(K, 0x2a4a5a, -18, 0, 9.98, PI, 3, 2.8, 0); K.uks(-18, 9.85, PI, { to: null, label: 'Mine välja', w: 2.6 });
        lapp(K, ME, -23.98, .6, 6, H2, 5, 2.6, 0);
        K.box(-16, 0, 4, -13.4, 1.05, 5, K.mat(0x8a5232)); K.box(-16.1, 1.05, 3.9, -13.3, 1.12, 5.1, K.mat(0xf4f4ee), false);
        const reet = K.inimene({ x: -14.6, z: 6, a: PI, nimi: 'administraator Reet', pose: 'seisab', look: { top: 0x1f8aa0, hair: 0x8a5a2a, age: 39, female: 1 }, jutt: ['käepael käele, mitte pähe', 'bassein vasakul, muda paremal', 'kõige soojem on jutt saunas', 'mineraalvesi on tasuta. imelik maitse kah'] });
        K.tegu({ id: 'pael', x: -14.6, z: 3, r: 1.4, label: 'Osta käepael (8 €)', fn: () => { const g = K.G; if (o.pael) return g.say(reet, 'sul on juba käes', 2); if (!g.maksa?.(8)) return g.say(reet, 'kaheksa eurot, kallis', 2); o.pael = 1; heli(K, 'klirin'); g.say(reet, 'mõnusat likku!', 2.4); g.add(30, 'ostsid käepaela'); } });
        K.box(-23.6, 0, 1, -22.6, 1, 2, K.mat(0xd8dade)); K.mesh(new T.CylinderGeometry(.04, .04, .4, 6), K.mat(0x9aa0a6), -23.1, 1.2, 1.5); K.box(-23.3, 1.38, 1.46, -23.05, 1.44, 1.54, K.mat(0x9aa0a6), false); silt(K, 'MINERAALVESI nr 5', 1.8, .3, -23.97, 1.9, 1.5, H2, { bg: '#14647a', fg: '#fff' });
        nali(K, 'vesi', -22, 1.5, 'Joo mineraalvett', ['soolane! ime küll', 'pohmell kohkus ära', 'kolmas klaas, nüüd jookse', 'maitseb nagu tervis'], { fx: 'gulp', add: 'jõid allikast mineraalvett' });
        for (let i = 0; i < 5; i++) { K.box(-21 + i * .9, 0, -1, -20.2 + i * .9, 1.9, -.4, K.mat(i % 2 ? 0x1f8aa0 : 0x2aa0b0)); K.box(-20.4 + i * .9, 1.1, -.4, -20.34 + i * .9, 1.3, -.37, K.mat(0xd8dade), false); }
        nali(K, 'kapp', -18.6, .5, 'Ava kapp', ['võõras plätu', 'siin on märg rätik aastast eile', 'Kaku sokk. kindlasti'], { r: 1.2 });
        pk(K, -20, 6.5, 0, 2, 0); K.iste(-20, 6.5, 0, { h: .45 });
        silt(K, '← BASSEIN', 2, .4, -23.97, 2.9, 3, H2, { bg: '#14647a', fg: '#fff' }); silt(K, 'MUDARAVI →', 2, .4, -12.03, 2.9, 2, -H2, { bg: '#5a4030', fg: '#fff' });
        lapp(K, 0x2aa0b0, -23.98, 0, 3, H2, 1.3, 2.4, 0); K.uks(-23.85, 3, H2, { to: 'bassein', label: 'Mine basseini', w: 1.3 });
        lapp(K, 0x6a4a34, -12.02, 0, 2, -H2, 1.3, 2.4, 0); K.uks(-12.15, 2, -H2, { to: 'muda', label: 'Mine mudavanni', w: 1.3 });
        K.valgus(-18, 3.2, 4, 0xfff4e0, 8, 14);
      } },
      bassein: { h: 6, valgus: { taevas: 0xeaf8ff, maa: 0x6a9aa8 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, -8, -12, 18, 10, 6, KR, PL, 0xe8f0f2);
        for (let x = -5.5; x < 17; x += 5) lapp(K, ME, x, .5, 9.98, PI, 4.8, 4.6, 0);
        aar(K, -3, -7, 9, 2); const v = vesi(K, -3, -7, 9, 2, .34); for (let x = -.6; x < 8; x += 2.4) K.box(x, .012, -6.8, x + .12, .02, 1.8, K.mat(0x14647a), false);
        aar(K, 12, -10, 16, -6); vesi(K, 12, -10, 16, -6, .4, 0x8ad8e0, .8);
        const mull = new T.InstancedMesh(new T.SphereGeometry(.07, 6, 4), new T.MeshBasicMaterial({ color: 0xf4ffff }), 14), D = new T.Object3D(); K.g.add(mull); K.lahti(mull);
        K.tick((dt, t) => { v.position.y = .34 + Math.sin(t * 1.3) * .015; for (let i = 0; i < 14; i++) { D.position.set(12.4 + (i * 1.37) % 3.2, .3 + (t * .5 + i * .31) % .35, -9.6 + (i * 2.11) % 3.2); D.updateMatrix(); mull.setMatrixAt(i, D.matrix); } mull.instanceMatrix.needsUpdate = true; });
        const torud = new T.CatmullRomCurve3([[17.6, 5, 6], [13, 3.8, 7.5], [10, 2.8, 4], [11.5, 1.6, 0], [9.2, .8, -1]].map(p => new T.Vector3(...p))); K.mesh(new T.TubeGeometry(torud, 30, .55, 8), K.mat(0xf2b01e)); K.box(16, 0, 5, 18, 5, 7, K.mat(0x9aa0a6));
        nali(K, 'toru', 15.2, 6, 'Lase torust alla', ['VIUHHH', 'püksid jäid alles. napilt', 'veel kord!'], { add: 'lasid liutorust alla', p: 50, h: 'sammud', r: 1.6 });
        nali(K, 'pomm', 3, 2.9, 'Hüppa pommi', ['PLÄRTS', 'kõik said märjaks', 'vetelpäästja kirjutas su üles'], { add: 'tegid basseinis pommi', y: .42 });
        nali(K, 'uju', 3, -2.5, 'Uju koera', ['pea püsib kuival', 'kaks meetrit. olümpia', 'põhi on jalge all niikuinii'], { r: 3 });
        K.iste(14, -9.4, 0, { h: .2 }); K.iste(13, -9.4, 0, { h: .2 }); nali(K, 'mullid', 14, -9.4, 'Naudi mulle', ['aaaaah', 'selg sulab ära', 'see mull polnud minu'], { sc: 1, r: 2 });
        for (const z of [-9, -6, -3]) { K.box(-7.6, 0, z, -5.8, .4, z + .9, K.mat(0xf4f4ee)); K.box(-7.6, .4, z, -7.1, .8, z + .9, K.mat(0x1f8aa0), false); } K.iste(-6.4, -2.55, H2, { h: .4 });
        K.inimene({ x: 6, z: -4, a: -1, nimi: 'vesivõimleja Silvi', pose: 'tantsib', look: { top: 0xc83c7a, hair: 0x7a4a2a, age: 63, female: 1 }, jutt: ['üks, kaks, puusad!', 'vees on kõik kerged', 'tule kaasa, ära häbene'] });
        K.inimene({ x: -6, z: 5, a: 1.6, nimi: 'vetelpäästja Marko', pose: 'seisab', look: { top: 0xd83a2a, legs: 0xd83a2a, hair: 0xc8a860, age: 24 }, jutt: ['joosta ei tohi', 'see on neljandat korda', 'põhjas on muster, mitte münt'] });
        lapp(K, 0x2aa0b0, -7.98, 0, 3, H2, 1.3, 2.4, 0); K.uks(-7.85, 3, H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.3 });
        K.valgus(3, 5, -3, 0xeafaff, 10, 22); K.valgus(13, 3, -8, 0xdffaff, 5, 9);
      } },
      muda: { h: 3.2, valgus: { taevas: 0xfff0e0, maa: 0x6a5444 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, -12, -4, -3, 6, 3.2, PL, K.mat(0x9a8a7a), 0xf0ece4);
        for (const z of [-2.4, 1.2]) { for (const [a, b, c, d] of [[-7.4, z, -4.6, z + .2], [-7.4, z + 1.2, -4.6, z + 1.4], [-7.4, z + .2, -7.2, z + 1.2], [-4.8, z + .2, -4.6, z + 1.2]]) K.box(a, 0, b, c, .62, d, K.mat(0xf4f4ee)); K.box(-7.2, 0, z + .2, -4.8, .5, z + 1.2, K.mat(0x2e241c), false); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.07 + (i % 3) * .03, 6, 4), K.mat(0x3a2e24), -7 + i * .4, .5, z + .4 + (i % 3) * .3); }
        const siiri = K.inimene({ x: -9, z: -2.6, a: .9, nimi: 'mudaõde Siiri', pose: 'seisab', look: { top: 0xf4f4ee, legs: 0xf4f4ee, hair: 0x5a3a2a, age: 47, female: 1 }, jutt: ['muda on 40 kraadi', 'kakskümmend minutit, mitte kaks tundi', 'järvemuda, parim mis meil on', 'ära söö seda'] });
        K.tegu({ id: 'vann', x: -8.2, z: -1.6, r: 1.4, label: 'Võta mudavann', fn: () => { const g = K.G, c = g.koht?.(K, -6, -1.7, H2), v = g.koht?.(K, -8.2, -1.6, H2); if (!c || g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y + .52, z: c.z, face: c.face, cam: [c.face + PI - .5, .5, 3.4], out: [v.x, v.y, v.z, v.face], pose: (m, t) => g.sitLow?.(m, t) }; g.say(g.P, 'soe ja plöga', 2.4); if (!o.vann) { o.vann = 1; g.add(60, 'võtsid mudavanni'); g.varu?.elu?.lahe?.(30); } hiljem(K, 14, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(v.x, v.y, v.z); g.say(siiri, 'aitab küll, dušši alla', 2.4); } }); } });
        nali(K, 'maari', -6, -1.7, 'Määri muda näkku', ['nüüd olen ilus', 'Torja ei tunne enam ära', 'noorenesin kaks nädalat'], { sc: 1, r: 2.5 });
        K.tegu({ id: 'valja', x: -6, z: -1.7, r: 3, sc: 1, label: 'Roni vannist välja', fn: () => { const g = K.G, q = g.P.sc; if (q?.out) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(siiri, 'dušš on seal', 2); } } });
        K.asi('dussikabiin', -11.2, 5.2, PI);
        nali(K, 'dusch', -11, 3.8, 'Võta dušš', ['muda läks, häbi jäi', 'külm! KÜLM!', 'kõrvad veel pestud'], { h: 'sammud' });
        pk(K, -8, 5.4, PI, 2, 0); K.iste(-8, 5.4, PI, { h: .45 });
        silt(K, 'MITTE HÜPATA MUDASSE', 3, .4, -7.5, 2.4, -3.98, 0, { bg: '#5a4030', fg: '#fff' });
        lapp(K, 0x6a4a34, -3.02, 0, 2, -H2, 1.3, 2.4, 0); K.uks(-3.15, 2, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.3 });
        K.valgus(-7, 2.8, 0, 0xfff0d8, 8, 12);
      } }
    }, tapp: []
  });
}
