// Valga raekoda: the wooden town hall of 1865 with carved lace trim, dormers and the small eight-sided tower. Frame: the middle of the house, +z the street front (west-north-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const A = { pits: [0, 0, 256, 64], silt: [0, 64, 256, 48], kell: [0, 128, 128, 128], kuul: [128, 128, 128, 160], kaart: [0, 288, 256, 160], uks: [256, 0, 256, 48] };
  const atlas = K => { const m = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); };
    g.clearRect(0, 0, 512, 512);
    F('#f6f3ea', 0, 0, 256, 18); for (let x = 0; x < 256; x += 32) { g.fillStyle = '#f6f3ea'; g.beginPath(); g.arc(x + 16, 18, 15, 0, PI); g.fill(); F('#f6f3ea', x, 18, 4, 30); g.beginPath(); g.arc(x + 2, 50, 6, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; for (const [a, b, r] of [[16, 22, 5], [8, 16, 2.5], [24, 16, 2.5]]) { g.beginPath(); g.arc(x + a, b, r, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over'; }
    F('#f6f3ea', 0, 64, 256, 48); S('RAEKODA', 128, 90, 36, '#3a3428');
    g.fillStyle = '#2c2a28'; g.beginPath(); g.arc(64, 192, 63, 0, 7); g.fill(); g.fillStyle = '#f6f4ee'; g.beginPath(); g.arc(64, 192, 53, 0, 7); g.fill(); g.strokeStyle = '#17181a'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 192); g.lineTo(64, 148); g.moveTo(64, 192); g.lineTo(94, 205); g.stroke();
    F('#6a4a2a', 128, 128, 128, 160); F('#2f4236', 136, 136, 112, 144); g.fillStyle = '#e8c49a'; g.beginPath(); g.arc(192, 190, 26, 0, 7); g.fill(); F('#24242a', 160, 214, 64, 66); F('#8a8278', 172, 196, 40, 6); S('TEMA AUSUS', 192, 262, 14, '#d8b040', 100);
    F('#e8e0c8', 0, 288, 256, 160); g.strokeStyle = '#8a7a58'; g.lineWidth = 3; for (const l of [[10, 330, 120, 360, 250, 340], [60, 290, 110, 370, 90, 446], [130, 288, 170, 380, 240, 440]]) { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.lineTo(l[4], l[5]); g.stroke(); } g.setLineDash([8, 6]); g.strokeStyle = '#a22a20'; g.beginPath(); g.moveTo(0, 420); g.lineTo(150, 400); g.lineTo(256, 430); g.stroke(); g.setLineDash([]); S('VALGA', 128, 320, 30, '#3a3428'); S('VALKA', 70, 432, 18, '#a22a20');
    F('#3a3428', 256, 0, 256, 48); S('VALLAVALITSUS JA JUTT', 384, 26, 22, '#f6f3ea');
  }); m.alphaTest = .5; m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  const SEIN = 0xd8b470, VOODI = 0xc9a460, VALGE = 0xf6f3ea, KLAAS = 0x32424e, KATUS = 0x4a5650, TUME = 0x302a24, PUIT = 0x7a5030;
  Koht({
    id: 'valga_raekoda', nimi: 'Valga raekoda', x: 78842.2, z: 182329.7, a: -2.4433, r: 40, kaugus: 450, etak: [382792], jata: false, takso: [78822.2, 182318.2, 2.27], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(30, 7, 13), K.mat(SEIN), 0, 3.5, 0); K.mesh(new T.CylinderGeometry(1.7, 1.9, 6, 8), K.mat(SEIN), 0, 11, 3.5); K.mesh(new T.ConeGeometry(2.1, 5, 8), K.mat(KATUS), 0, 16.5, 3.5); },
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), at = atlas(K), X = 15.15, Z0 = -6.9, Z1 = 6.7;
      B(-X, -.5, Z0, X, 4.6, Z1, SEIN, true); B(-X - .06, -.5, Z0 - .06, X + .06, .6, Z1 + .06, 0x8a867c);
      for (let x = -X + .5; x < X; x += .9) for (const z of [Z0 - .02, Z1 + .02]) B(x - .03, .6, z - .02, x + .03, 4.5, z + .02, VOODI);
      for (let z = Z0 + .5; z < Z1; z += .9) for (const x of [-X - .02, X + .02]) B(x - .02, .6, z - .03, x + .02, 4.5, z + .03, VOODI);
      for (const y of [1.25, 4.25]) B(-X - .08, y, Z0 - .08, X + .08, y + .16, Z1 + .08, VALGE);
      for (const x of [-X, -4.6, 4.6, X]) for (const z of [Z0, Z1]) B(x - .16, .6, z - .1, x + .16, 4.6, z + .1, VALGE);
      const aken = (x, z, y, a) => { const s = Math.sin(a), q = Math.cos(a), k = (u, o, w, y0, y1, col) => K.kastR(x + q * u + s * o, z - s * u + q * o, a, w / 2, .02, y0, y1, c(col), false);
        k(0, .05, 1.4, y - .12, y + 2.05, VALGE); k(0, .08, 1.14, y, y + 1.9, KLAAS); k(0, .11, .06, y, y + 1.9, VALGE); k(0, .11, 1.14, y + 1.3, y + 1.36, VALGE); k(0, .1, 1.7, y + 2.05, y + 2.18, VALGE); k(0, .1, 1.6, y - .25, y - .12, VALGE); k(0, .12, .3, y + 2.18, y + 2.42, VALGE);
        pilt(K, at, 'pits', x + s * .13, y - .42, z + q * .13, 1.5, .34, a); };
      for (const x of [-13, -10.3, -7.6, 7.6, 10.3, 13]) { aken(x, Z1, 1.7, 0); aken(x, Z0, 1.7, PI); } for (const x of [-4, 4]) aken(x, Z0, 1.7, PI);
      for (const z of [-3.6, 0, 3.6]) { aken(X, z, 1.7, H2); aken(-X, z, 1.7, -H2); }
      for (let x = -X; x < X - .1; x += 1.515) { pilt(K, at, 'pits', x + .7575, 4.3, Z1 + .62, 1.515, .5); pilt(K, at, 'pits', x + .7575, 4.3, Z0 - .62, 1.515, .5, PI); }
      for (let z = Z0; z < Z1 - .1; z += 1.36) { pilt(K, at, 'pits', X + .62, 4.3, z + .68, 1.36, .5, H2); pilt(K, at, 'pits', -X - .62, 4.3, z + .68, 1.36, .5, -H2); }
      const e = .7, x0 = -X - e, x1 = X + e, z0 = Z0 - e, z1 = Z1 + e, zm = (Z0 + Z1) / 2, ry = 9.3, hx = 12.6, pool = (ry + 4.55) / 2 + .9, t = (pool - 4.55) / (ry - 4.55), pz0 = z0 + (zm - z0) * t, pz1 = z1 - (z1 - zm) * t;
      K.mesh(tyk([[[x0, 4.55, z1], [x1, 4.55, z1], [x1, pool, pz1], [x0, pool, pz1]], [[x0, pool, pz1], [x1, pool, pz1], [hx, ry, zm], [-hx, ry, zm]], [[x1, 4.55, z0], [x0, 4.55, z0], [x0, pool, pz0], [x1, pool, pz0]], [[x1, pool, pz0], [x0, pool, pz0], [-hx, ry, zm], [hx, ry, zm]], [[x1, pool, pz1], [x1, pool, pz0], [hx, ry, zm]], [[x0, pool, pz0], [x0, pool, pz1], [-hx, ry, zm]]]), c(KATUS));
      K.mesh(tyk([[[x1, 4.55, z1], [x1, 4.55, z0], [x1, pool, pz0], [x1, pool, pz1]], [[x0, 4.55, z0], [x0, 4.55, z1], [x0, pool, pz1], [x0, pool, pz0]]]), c(SEIN));
      for (const x of [-10.5, -7, 7, 10.5]) for (const s of [1, -1]) { const z = zm + s * 5.5; B(x - .7, 5.6, z - .7, x + .7, 6.9, z + .7, SEIN); B(x - .42, 5.85, z + s * .7, x + .42, 6.65, z + s * .74, KLAAS); B(x - .03, 5.85, z + s * .74, x + .03, 6.65, z + s * .76, VALGE); K.mesh(tyk([[[x - .9, 6.9, z + s * .85], [x, 7.6, z + s * .85], [x, 7.6, z - s * .9], [x - .9, 6.9, z - s * .9]], [[x, 7.6, z + s * .85], [x + .9, 6.9, z + s * .85], [x + .9, 6.9, z - s * .9], [x, 7.6, z - s * .9]]].map(q => s > 0 ? q : [...q].reverse())), c(TUME)); K.mesh(tyk([(q => s > 0 ? q : [...q].reverse())([[x - .7, 6.9, z + s * .7], [x + .7, 6.9, z + s * .7], [x, 7.5, z + s * .7]])]), c(VALGE)); }
      for (const x of [-9, 8.5]) { B(x - .35, 7.5, zm - .35, x + .35, 10.6, zm + .35, 0x8a3a2e); B(x - .45, 10.6, zm - .45, x + .45, 10.8, zm + .45, TUME); }
      B(-4.5, 4.6, 1.5, 4.5, 7.9, Z1 + .3, SEIN); B(-4.5, -.5, Z1, 4.5, 4.6, Z1 + .3, SEIN, true);
      for (const y of [4.55, 7.75]) B(-4.65, y, 1.4, 4.65, y + .18, Z1 + .45, VALGE);
      for (const x of [-4.5, -1.5, 1.5, 4.5]) B(x - .14, .6, Z1 + .3, x + .14, 7.9, Z1 + .42, VALGE);
      for (const x of [-3, 0, 3]) aken(x, Z1 + .32, 5.2, 0); for (const x of [-3, 3]) aken(x, Z1 + .32, 1.7, 0);
      K.mesh(tyk([[[-4.6, 7.9, Z1 + .35], [4.6, 7.9, Z1 + .35], [0, 9.9, Z1 + .35]]]), c(SEIN)); for (const s of [-1, 1]) { const q = [[s * 5, 7.85, Z1 + .75], [0, 10.15, Z1 + .75], [0, 10.15, 1.4], [s * 5, 7.85, 1.4]]; K.mesh(tyk([s > 0 ? q : [...q].reverse()]), c(KATUS)); }
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const k = pilt(K, at, 'pits', s * (4.3 - i * 1.15), 7.95 + i * .5, Z1 + .78, 1.3, .36); k.rotation.z = -s * .43; }
      B(-1.1, 0, Z1 + .3, 1.1, 3.2, Z1 + .36, VALGE); for (const s of [-1, 1]) { B(s * .03, 0, Z1 + .36, s * .9, 2.7, Z1 + .39, PUIT); B(s * .2, 1.4, Z1 + .39, s * .72, 2.4, Z1 + .41, KLAAS); B(s * .1, 1, Z1 + .39, s * .16, 1.25, Z1 + .45, 0xd8b040); }
      pilt(K, at, 'silt', 0, 3.75, Z1 + .46, 3, .56); pilt(K, at, 'pits', 0, 3.25, Z1 + .5, 2.6, .4);
      B(-1.5, -.4, Z1 + .3, 1.5, .1, Z1 + 1.3, 0x9a968c);
      const tz = 3.6, okt = (r0, r1, y0, y1, col) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 8), c(col), 0, (y0 + y1) / 2, tz); m.rotation.y = PI / 8; };
      okt(2, 2, 8.6, 10.2, SEIN); okt(2.2, 2.2, 10.2, 10.45, VALGE); okt(1.65, 1.65, 10.45, 13, SEIN); okt(1.9, 1.9, 13, 13.3, VALGE); okt(2, .5, 13.3, 16, KATUS); okt(.5, .08, 16, 18.2, KATUS);
      for (const a of [0, H2, PI, -H2]) { K.kastR(Math.sin(a) * 1.55, tz + Math.cos(a) * 1.55, a, .34, .03, 10.8, 12.4, c(VALGE), false); K.kastR(Math.sin(a) * 1.58, tz + Math.cos(a) * 1.58, a, .24, .03, 10.9, 12.3, c(KLAAS), false); }
      pilt(K, at, 'kell', 0, 9.45, tz + 1.95, 1.1, 1.1);
      B(-.03, 18, tz - .03, .03, 19.8, tz + .03, TUME); for (const [y, col] of [[19.5, 0x2a6ac0], [19.25, 0x17181a], [19, 0xf2f0ea]]) B(.03, y, tz - .015, 1.1, y + .25, tz + .015, col);
      K.uks(0, Z1 + .5, 0, { to: 'saal', label: 'Astu raekotta', w: 1.8 });
      K.tegu({ id: 'kelluke', x: -3.4, z: Z1 + 2, r: 1.6, label: 'Vaata tornikella', fn() { K.G.say(K.G.P, K.pick(['ametiaeg on läbi', 'kell näitab raha aega', 'pits on ilusam kui mu kardin'])); } });
    },
    sees: {
      saal: {
        h: 3.8, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), at = atlas(K), X = 14.7, Z0 = -6.4, Z1 = 6.7, H = 3.8, TAP = 0xdcc99a, PUNA = 0x8a2a28;
          K.pind(-X, Z0, X, Z1, 0);
          B(-X, -.2, Z0, X, 0, Z1, 0x9a6a3c); for (let x = -X + .6; x < X; x += .6) B(x, 0, Z0, x + .02, .004, Z1, 0x7a5030); B(-X, H, Z0, X, H + .15, Z1, 0xf2ecdc);
          for (const [x0, z0, x1, z1] of [[-X - .2, Z0, -X, Z1], [X, Z0, X + .2, Z1], [-X, Z0 - .2, X, Z0], [-X, Z1, X, Z1 + .2]]) B(x0, 0, z0, x1, H, z1, TAP, true);
          for (const [x0, z0, x1, z1] of [[-X, Z0, X, Z0 + .03], [-X, Z1 - .03, X, Z1], [-X, Z0, -X + .03, Z1], [X - .03, Z0, X, Z1]]) B(x0, 0, z0, x1, 1.1, z1, PUIT);
          for (const x of [-12.5, -9, -6.5, -3, 3, 6.5, 9, 12.5]) for (const [z, s] of [[Z0, 1], [Z1, -1]]) { B(x - .65, 1.2, z, x + .65, 3.15, z + s * .05, VALGE); B(x - .55, 1.3, z, x + .55, 3.05, z + s * .06, 0xbfd8ee); B(x - .03, 1.3, z, x + .03, 3.05, z + s * .07, VALGE); for (const e of [-.72, .52]) B(x + e, 1.15, z, x + e + .2, 3.2, z + s * .1, PUNA); }
          for (const x of [-4.8, 4.8]) K.sein(x, Z0, x, Z1, { h: H, t: .2, m: c(TAP), uks: [[(Z1 - Z0) / 2, 1.8, 2.7]] });
          K.uks(0, Z1 - .08, PI, { to: null, label: 'Mine linna', w: 1.8 });
          for (const x of [-10, 0, 10]) { for (const e of [-.5, .5]) K.mesh(K.sph(.13, 6, 5), c(0xfff0c8, { emissive: 0xffe0a0 }), x + e, 3, 0); B(x - .55, 3.08, -.02, x + .55, 3.12, .02, 0xd8b040); B(x - .02, 3.1, -.02, x + .02, H, .02, TUME); K.valgus(x, 2.8, 0, 0xfff0d8, 6, 11); }
          B(-.9, 1.3, Z0 + .03, .9, 3.2, Z0 + .09, PUIT); pilt(K, at, 'kuul', 0, 2.25, Z0 + .1, 1.5, 1.8);
          B(-4.6, 0, Z0 + .1, -3.4, 3, Z0 + 1.1, 0xe8ecec, true); for (let y = .35; y < 3; y += .35) B(-4.62, y, Z0 + .08, -3.38, y + .02, Z0 + 1.12, 0x9ab0b8); B(-4.3, .5, Z0 + 1.1, -3.7, 1, Z0 + 1.13, TUME);
          B(3.5, .42, -4, 4.3, .5, -2, PUIT); for (const z of [-3.9, -2.1]) B(3.6, 0, z - .05, 4.2, .42, z + .05, TUME); K.takista(3.5, 0, -4, 4.3, .8, -2); K.iste(3.9, -3, -H2, { h: .5 });
          B(2.6, 0, Z0 + .2, 3.6, 1.05, Z0 + .8, PUIT, true); B(2.8, 1.05, Z0 + .35, 3.4, 1.09, Z0 + .65, VALGE);
          K.tegu({ id: 'raamat', x: 3.1, z: Z0 + 1.5, r: 1.1, label: 'Kirjuta külalisraamatusse', fn() { const g = G(), o = K.o; o.raamat = (o.raamat || 0) + 1; g.say(g.P, K.pick(['kirjutasin: ilus maja', 'kirjutasin: TORJA KÄIS SIIN', 'joonistasin Opeli', 'pastakas ei kirjuta, lakkusin']), 2.6); if (o.raamat == 1) g.add(20, 'jätsid Valga raekotta jälje'); } });
          K.tegu({ id: 'ahi', x: -3.9, z: Z0 + 1.9, r: 1.1, label: 'Soojenda käsi', fn() { G().say(G().P, K.pick(['soe nagu vanaema juures', 'selg ka, palun', 'ahi on vanem kui seadus'])); } });
          const malle = K.inimene({ x: -2.6, z: 2.6, a: 2.2, pose: 'seisab', nimi: 'Malle', look: { age: 57, woman: true, hair: 0x8a3a2a, top: 0x3a5a4a, skin: 0xecc4a4 }, jutt: ['vastuvõtt on teisipäeval, täna pole', 'sussid jalga v', 'trepp krigiseb, see on muinsus', 'ametlik kohv on otsas'] });
          K.tegu({ id: 'number', x: -2.2, z: 1.4, r: 1.2, label: 'Võta järjekorranumber', fn() { const g = G(), o = K.o; o.nr = (o.nr || 0) + 1; g.fx('click'); g.say(malle, `number ${40 + o.nr}, ees on üks`, 2.6); } });
          B(6.6, .74, -1.1, 12.4, .82, 1.1, PUIT); B(6.7, .82, -.7, 12.3, .83, .7, 0x2f5a3a); for (const x of [7, 12]) for (const z of [-.8, .8]) B(x - .08, 0, z - .08, x + .08, .74, z + .08, TUME); K.takista(6.6, 0, -1.1, 12.4, .82, 1.1);
          for (let x = 7.4; x < 12; x += 1.5) for (const [z, a] of [[-1.7, 0], [1.7, PI]]) { K.asi('tool', x, z, a); }
          B(13.1, 0, -.5, 13.7, 1.3, .5, PUNA); K.takista(13.1, 0, -.5, 13.7, 1.3, .5); pilt(K, at, 'uks', X - .05, 2.9, 0, 3.6, .68, -H2);
          K.mesh(new T.CylinderGeometry(.04, .13, .18, 8), c(0xd8b040), 12, .92, 0);
          const arvo = K.inimene({ x: 14.1, z: 0, a: -H2, pose: 'tootab', nimi: 'härra Arvo', look: { age: 63, hair: 0xb8b0a4, top: 0x2a2c34, skin: 0xe0ac88 }, jutt: ['istung on avatud', 'kas teil on päevakorras midagi v', 'eelarves pole Opeli jaoks rida', 'üle piiri on teine vallavanem'] });
          K.tegu({ id: 'kell', x: 12.9, z: -1.7, r: 1.2, label: 'Helista istungi kella', fn() { const g = G(), o = K.o; o.istung = (o.istung || 0) + 1; g.fx('clank'); g.say(arvo, K.pick(['ORDU! kes helistas', 'istung läbi, kõik koju', 'poiss, see pole jalgratta kell']), 2.6); if (o.istung == 1) g.add(30, 'avasid Valga volikogu istungi'); } });
          K.tegu({ id: 'ettepanek', x: 6.2, z: 0, r: 1.2, label: 'Esita ettepanek', fn() { G().say(arvo, K.pick(['tasuta õlu? lükkame edasi', 'tee auk kinni? mis auk täpselt', 'võetud teadmiseks', 'kolm poolt, sina vastu']), 2.6); } });
          for (let x = -14.3; x < -10; x += 1.5) { B(x, 0, Z0 + .05, x + 1.35, 2.5, Z0 + .5, PUIT, true); for (let y = .25; y < 2.3; y += .55) for (let q = x + .08, i = 0; q < x + 1.25; q += .17, i++) B(q, y, Z0 + .5, q + .12, y + .4, Z0 + .53, [PUNA, 0x2f5a8a, 0xd8d0b8, 0x3a6a3a][(i + (y * 4 | 0)) % 4]); }
          B(-14.6, 1, -1.2, -14.55, 2.9, 1.8, PUIT); pilt(K, at, 'kaart', -14.53, 1.95, .3, 2.8, 1.75, H2);
          K.asi('kirjutuslaud', -10.5, 2.5, PI); K.asi('tool', -10.5, 3.4, PI);
          B(-12.8, .9, -3.4, -12.3, 1, -2.9, TUME); B(-13, 0, -3.6, -12.1, .9, -2.7, PUIT, true);
          K.tegu({ id: 'tempel', x: -11.6, z: -3.1, r: 1.2, label: 'Löö tempel', fn() { const g = G(), o = K.o; o.tempel = (o.tempel || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['nüüd on ametlik', 'templisin oma käe ära', 'luba õlut juua: kinnitatud']), 2.6); if (o.tempel == 3) g.add(25, 'kolm templit, peaaegu ametnik'); } });
          K.tegu({ id: 'kaart', x: -13.4, z: .3, r: 1.3, label: 'Uuri linna kaarti', fn() { G().say(G().P, K.pick(['üks linn, kaks riiki', 'punane kriips läheb läbi õue', 'Valka on sama linn teise a-ga'])); } });
          K.inimene({ x: -8, z: -3.2, a: .4, pose: 'seisab', nimi: 'Peedu', look: { age: 41, hair: 0x4a3020, beard: true, top: 0x6a5a3a, skin: 0xe4b08c }, jutt: ['ootan luba kuurile, kolmas aasta', 'ära trügi, mul on number üks', 'maja on puust, suitsu ei tee'] });
        }
      }
    }
  });
}
