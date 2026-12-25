// The old border tavern and post station beside Vastseliina castle: taproom and stable, kali at the tavern table. Frame: +z the road side.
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
  let KV, TL, SN, LD;
  const pildid = K => {
    if (KV) return;
    KV = muster(K, 256, 256, (g, r) => { g.fillStyle = '#d0c8b6'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) for (let x = -r() * 30, w; x < 256; x += w) { w = 24 + r() * 28; const v = r() * 30 | 0, c = r() < .3 ? [150 + v, 104 + v, 90 + v] : [124 + v, 118 + v, 108 + v]; g.fillStyle = `rgb(${c})`; g.fillRect(x + 2, j * 28.4 + 3, w - 4, 23); if (x + w > 256) g.fillRect(x - 254, j * 28.4 + 3, w - 4, 23); } });
    TL = muster(K, 128, 128, (g, r) => { g.fillStyle = '#d4c6b0'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = r() * 30 | 0; g.fillStyle = `rgb(${150 + v},${70 + v / 2 | 0},${50})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); } });
    SN = muster(K, 256, 256, (g, r) => { g.fillStyle = '#3a342c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 10; j++) for (let i = -1; i < 15; i++) { const v = r() * 34 | 0; g.fillStyle = `rgb(${96 + v},${84 + v},${68 + v})`; g.fillRect(i * 18 + (j % 2) * 9, j * 25.6, 16.5, 23); } });
    LD = muster(K, 256, 256, (g, r) => { g.fillStyle = '#5a3a20'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { const v = r() * 30 | 0; g.fillStyle = `rgb(${112 + v},${78 + v},${48 + v})`; g.fillRect(i * 32 + 2, 0, 29, 256); } });
  };
  const P = [[29.3, -7.5], [29, 7.6], [-28.6, 7.3], [-28.4, -7.9], [-14.6, -7.6], [-14.8, -15], [-.3, -15], [-.4, -8]];
  const kaar = (K, m, x, y, z, a, w, h, d) => { lapp(K, m, x, y, z, a, w, h - w / 2, d); const c = Math.cos(a), s = Math.sin(a), q = []; for (let i = 0; i <= 8; i++) { const t = i / 8 * PI, u = Math.cos(t) * w / 2; q.push([x + u * c + d * s, y + h - w / 2 + Math.sin(t) * w / 2, z - u * s + d * c]); } tahk(K, m, q, 1.6); };
  const aken = (K, x, z, a) => { lapp(K, TL, x, 1.1, z, a, 1.5, 1.85, .04); lapp(K, 0xf0ead8, x, 1.25, z, a, 1.15, 1.45, .07); for (const s of [-.27, .27]) for (let j = 0; j < 3; j++) lapp(K, 0x2a3440, x + s * Math.cos(a), 1.32 + j * .45, z - s * Math.sin(a), a, .46, .4, .09); };
  const laud = (K, x, z, y = 0, w = 2.2) => { K.asi('laud', x, z, 0, { w, y, col: 0x7a5530 }); for (const s of [-1, 1]) pk(K, x, z + s * .85, s > 0 ? PI : 0, w, y, 0x6a4a2a); };
  const kruus = (K, x, y, z) => { K.mesh(new T.CylinderGeometry(.09, .08, .18, 8), K.mat(0x8a5a30), x, y + .09, z); K.mesh(new T.CylinderGeometry(.075, .075, .02, 8), K.mat(0x5a2a12), x, y + .185, z); };
  const vaat = (K, x, y, z, r = .4) => { K.mesh(new T.CylinderGeometry(r, r, r * 2.4, 12), K.mat(0x8a5a30), x, y + r * 1.2, z); for (const h of [.3, 2.1]) K.mesh(new T.CylinderGeometry(r + .02, r + .02, .08, 12), K.mat(0x2a2a2a), x, y + r * h, z); K.ring(x, z, r + .05, y - .5, y + r * 2.4); };
  const kali = (K, id, x, z, y = 0, kes) => K.tegu({ id, x, z, y, r: 1.3, label: 'Joo kalja (1 €)', fn: () => { const g = K.G, o = K.o; if (!g.maksa?.(1)) return g.say(kes || g.P, 'euro puudu', 2); g.fx?.('gulp'); const n = o.kali = (o.kali || 0) + 1; g.say(g.P, ['hapu ja hea', 'nagu keskajal', 'mull läks ninna', 'kõht on tünn'][(n - 1) % 4], 2.4); if (n == 1) g.add(40, 'jõid kõrtsis kalja'); } });
  Koht({
    id: 'vastseliina_korts', nimi: 'Piiri kõrts', x: 158188, z: 184414, a: .2967, r: 45, kaugus: 600, etak: [487851], takso: [158179.8, 184438.5, 1.87],
    valis(K) {
      pildid(K);
      piir(K, KV, P, -1.2, 4.1, 2.6); piir(K, TL, P.map(([x, z]) => [x * 1.004, z * 1.008]), 3.7, 4.1, 1.6);
      const x0 = -28.6, x1 = 29.2, z0 = -7.8, z1 = 7.5, y = 4.1, zc = -.15, h = 5.6, i = 4.5, e = .5;
      tahk(K, SN, [[x0 - e, y - .2, z1 + e], [x1 + e, y - .2, z1 + e], [x1 - i, y + h, zc], [x0 + i, y + h, zc]], 2.6); tahk(K, SN, [[x1 + e, y - .2, z0 - e], [x0 - e, y - .2, z0 - e], [x0 + i, y + h, zc], [x1 - i, y + h, zc]], 2.6);
      tahk(K, SN, [[x1 + e, y - .2, z1 + e], [x1 + e, y - .2, z0 - e], [x1 - i, y + h, zc]], 2.6); tahk(K, SN, [[x0 - e, y - .2, z0 - e], [x0 - e, y - .2, z1 + e], [x0 + i, y + h, zc]], 2.6);
      tahk(K, SN, [[-.1, 3.9, -15.4], [-.1, 3.9, -5], [-7.5, 7.2, -5], [-7.5, 7.2, -15.4]], 2.6); tahk(K, SN, [[-15, 3.9, -5], [-15, 3.9, -15.4], [-7.5, 7.2, -15.4], [-7.5, 7.2, -5]], 2.6); tahk(K, KV, [[-.3, 4.1, -15], [-14.8, 4.1, -15], [-7.5, 7.1, -15]], 2.6);
      for (const x of [-18, -4, 12]) { K.box(x - .4, 7, zc - .4, x + .4, 10.6, zc + .4, TL, false); K.box(x - .5, 10.6, zc - .5, x + .5, 10.8, zc + .5, K.mat(0x4a4640), false); }
      for (const x of [-27, -20.5, -17.2, -13.9, -7, -3.5, 1, 4.5, 16, 19.5, 23, 26.5]) aken(K, x, 7.45, 0);
      for (const x of [-25, -20, 5, 11, 17, 23]) aken(K, x, -7.75, PI);
      aken(K, -28.55, -3, -H2); aken(K, -28.55, 3, -H2); aken(K, 29.2, 0, H2);
      for (const [x, w, hh] of [[-23.9, 1.6, 2.7], [10, 3, 3.4]]) { kaar(K, TL, x, 0, 7.45, 0, w + .6, hh + .3, .05); kaar(K, LD, x, 0, 7.45, 0, w, hh, .1); lapp(K, 0x1c1c1c, x, 1.2, 7.45, 0, .06, .2, .13); }
      const s = K.silt('PIIRI KÕRTS', 3.8, .65, { bg: '#3a2a1a', fg: '#f0d890' }); s.position.set(-23.9, 3.4, 7.65); K.g.add(s);
      K.takista(-28.6, -1.5, -7.8, 29.2, 6, 7.4); K.takista(-14.8, -1.5, -15, -.3, 6, -7.8);
      K.uks(-23.9, 7.65, 0, { to: 'korts', label: 'Astu kõrtsi', w: 1.7 }); K.uks(10, 7.65, 0, { to: 'tall', label: 'Astu talli', w: 3 });
      K.box(-25, -.6, 7.4, -22.8, .08, 8.6, K.mat(0x8a857c), false); K.pind(-25, 7.4, -22.8, 8.6, .08);
      const ly = maa(K, -17, 11.5); laud(K, -17, 11.5, ly); K.iste(-17.5, 10.65, 0, { h: .45, y: ly }); K.iste(-16.5, 12.35, PI, { h: .45, y: ly }); kruus(K, -17.6, ly + .76, 11.4); kruus(K, -16.4, ly + .76, 11.6);
      const vy = maa(K, -20, 9); vaat(K, -20, vy, 8.6, .5); vaat(K, -18.9, vy, 8.4, .4);
      kali(K, 'kali', -19.6, 9.7, vy);
      K.inimene({ x: -14.2, z: 10, y: maa(K, -14.2, 10), a: -.6, nimi: 'kõrtsitüdruk Mai', pose: 'seisab', look: { top: 0xf1ede2, legs: 0x5a2a24, hair: 0xb8883a, age: 26, female: 1 }, jutt: ['kali on tünnis, raha letile', 'linnus on sealpool, ära eksi', 'rändur, istu maha', 'mõõka lauale ei panda'] });
      const sy = maa(K, 2, 13); K.box(1.9, sy - .4, 12.9, 2.1, sy + 2.6, 13.1, K.mat(0x5a3a22)); for (const [t, y] of [['RIIA 220', 2.3], ['PIHKVA 90', 1.85]]) { const m = K.silt(t, 1.7, .36, { bg: '#e8dcb8', fg: '#2a1a10' }); m.position.set(2, sy + y, 13.14); K.g.add(m); }
      nali(K, 'post', 2, 14, 'Loe teeviita', ['Riiga jala ei lähe', 'Opeliga ka mitte', 'jääme siia'], { y: sy, p: 10, add: 'lugesid vana teeviita' });
    },
    sees: {
      korts: { h: 4, valgus: { taevas: 0xffe8c0, maa: 0x6a4a30 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, -28, -7, -13, 6.9, 3.6, KV, K.mat(0x6a5038), 0x7a5a3a);
        for (let x = -26; x < -13; x += 3) K.box(x, 3.3, -7, x + .25, 3.58, 6.9, K.mat(0x3a2616), false);
        lapp(K, LD, -23.9, 0, 6.88, PI, 1.5, 2.6, 0); K.uks(-23.9, 6.75, PI, { to: null, label: 'Mine välja', w: 1.6 });
        for (const x of [-20.5, -17.2]) { lapp(K, TL, x, 1.1, 6.88, PI, 1.4, 1.7, 0); lapp(K, 0xcfe0ea, x, 1.25, 6.87, PI, 1.1, 1.4, 0); }
        laud(K, -20, 1.5, 0, 2.6); laud(K, -20, -3.6, 0, 2.6); K.iste(-20.7, 2.35, PI, { h: .45 }); K.iste(-19.4, .65, 0, { h: .45 }); K.iste(-20.7, -2.75, PI, { h: .45 }); K.iste(-19.4, -4.45, 0, { h: .45 });
        for (const [x, z] of [[-20.6, 1.4], [-19.3, 1.6], [-20.3, -3.5]]) kruus(K, x, .76, z); K.mesh(new T.SphereGeometry(.16, 8, 6), K.mat(0x8a5a28), -19.8, .84, 1.5);
        nali(K, 'leib', -18, 1.5, 'Murra leiba', ['must leib, soolane või', 'koorik kräunub', 'viimane tükk. vabandust'], { fx: 'gulp', add: 'murdsid kõrtsilauas leiba' });
        K.asi('baarilett', -15, -1, -H2, { w: 4 }); for (const z of [-4.6, -5.6]) vaat(K, -13.8, 0, z, .45); vaat(K, -13.8, 0, 3, .45);
        const km = K.inimene({ x: -13.8, z: -1, a: -H2, nimi: 'kõrtsmik Jaak', pose: 'seisab', look: { top: 0x6a5a3a, hair: 0x7a4a22, age: 50 }, jutt: ['minu kõrtsis ei kakelda', 'võlgu ei anna, piiskop keelas', 'supp on eilne, maitse homne', 'kali või vesi? vesi on kallim'] });
        kali(K, 'kali', -16.2, -1, 0, km);
        nali(K, 'vaidle', -16.2, .6, 'Küsi võlgu', ['ei', 'ei tähendab ei', 'su isa on ka veel võlgu'], { kes: km });
        K.box(-27.9, 0, -6.9, -25.8, 1.3, -5, K.mat(0xd8d0c0)); K.box(-27.5, .2, -5.02, -26.5, .9, -4.95, K.mat(0x1a100a), false);
        const tuli = new T.Mesh(new T.ConeGeometry(.22, .45, 6), new T.MeshBasicMaterial({ color: 0xff8a28 })); tuli.position.set(-27, .45, -4.98); tuli.scale.z = .3; K.g.add(tuli); K.lahti(tuli); K.tick((dt, t) => { tuli.scale.y = 1 + Math.sin(t * 7) * .1; });
        nali(K, 'tuli', -26.8, -4.2, 'Soojenda jalgu', ['sokid aurasid', 'soe nagu saunas', 'kass oli ees'], { r: 1.4 });
        K.inimene({ x: -23.5, z: -3.6, a: H2, nimi: 'rändur Ott', pose: 'istub', look: { top: 0x3a4a3a, hair: 0x5a4a3a, age: 37 }, jutt: ['Riiast tulen, jalad all', 'linnuses nägin kuuvalgel varju', 'kas su Opel veab heina', 'joo aeglaselt, tee on pikk'] });
        nali(K, 'taring', -22.2, 1.5, 'Veereta täringuid', ['kaks kuut! võit', 'üks ja kaks. häbi', 'täring kukkus põrandapraosse'], { h: 'klirin', add: 'mängisid kõrtsis täringut' });
        K.valgus(-20, 3, 0, 0xffc880, 8, 14); K.valgus(-26.5, 1, -4.4, 0xff9040, 5, 6); K.valgus(-15, 2.8, -2, 0xffd8a0, 5, 8);
      } },
      tall: { h: 4.2, valgus: { taevas: 0xfff0d0, maa: 0x6a5434 }, tee(K) {
        pildid(K); const o = K.o; tuba(K, 1, -7, 19, 6.9, 3.8, KV, K.mat(0x7a6848), 0x6a4a2a);
        lapp(K, LD, 10, 0, 6.88, PI, 3, 3.3, 0); K.uks(10, 6.75, PI, { to: null, label: 'Mine välja', w: 3 });
        for (const x of [4.5, 9, 13.5]) { K.box(x - .08, 0, -7, x + .08, 1.5, -3.6, LD); K.box(x - .1, 0, -3.7, x + .1, 3.8, -3.5, K.mat(0x4a3018)); }
        const PR = K.mat(0x7a4a28), HA = K.mat(0x2a1a10), hx = 6.8, hz = -5.3;
        K.box(hx - .4, .85, hz - 1, hx + .4, 1.5, hz + .6, PR, false); for (const [a, b] of [[-.28, -.85], [.28, -.85], [-.28, .4], [.28, .4]]) K.box(hx + a - .09, 0, hz + b - .09, hx + a + .09, .9, hz + b + .09, PR, false); K.mesh(new T.BoxGeometry(.32, .9, .4).rotateX(.6), PR, hx, 1.75, hz + .75); K.box(hx - .17, 1.9, hz + .85, hx + .17, 2.25, hz + 1.55, PR, false); for (const a of [-.11, .11]) K.box(hx + a - .04, 2.25, hz + .95, hx + a + .04, 2.45, hz + 1.03, HA, false); K.box(hx - .04, 1.5, hz + .4, hx + .04, 2.25, hz + .7, HA, false); K.box(hx - .08, .7, hz - 1.14, hx + .08, 1.45, hz - 1, HA, false); K.takista(hx - .45, 0, hz - 1.15, hx + .45, 2.3, hz + 1.55);
        nali(K, 'hobu', 6.8, -2.8, 'Paita hobust', ['nohiseb rahulolevalt', 'sõi su mütsi ääre', 'vaatab nagu teaks kõike'], { add: 'sõbrunesid posthobusega' });
        K.box(14.5, 0, -6.8, 18, .9, -4.4, K.mat(0xc8a848)); K.box(15, .9, -6.6, 17, 1.4, -5, K.mat(0xd4b458), false);
        nali(K, 'hein', 16, -3.6, 'Viska heinale', ['torgib igalt poolt', 'viis minutit uinakut', 'keegi juba magas siin'], { add: 'puhkasid postijaama heinal', h: 'sammud' });
        K.box(14, .5, 1, 17.4, 1.2, 3, LD, false); for (const x of [14.5, 16.9]) for (const z of [.85, 3.15]) K.mesh(new T.TorusGeometry(.55, .07, 6, 14).rotateY(H2 * 0), K.mat(0x3a2414), x, .62, z); K.takista(13.9, 0, .7, 17.5, 1.3, 3.3);
        nali(K, 'vanker', 13.2, 2, 'Uuri tõlda', ['vedrud puuduvad täiesti', 'Opel on siiski parem', 'ratas on neljakandiline ei ole'], { add: 'uurisid postitõlda', p: 10 });
        K.asi('laud', 3.5, 2.4, 0, { w: 1.6 }); pk(K, 3.5, 3.3, PI, 1.6, 0); K.iste(3.5, 3.3, PI, { h: .45 }); K.box(3, .76, 2.2, 3.5, .8, 2.6, K.mat(0xf0e8d0), false); K.box(3.8, .76, 2.3, 4.1, .9, 2.55, K.mat(0x8a2a20), false);
        const pm = K.inimene({ x: 3.5, z: 1.2, a: 0, nimi: 'postipoiss Juhan', pose: 'seisab', look: { top: 0x24365a, hair: 0xa87838, age: 22 }, jutt: ['kiri Riiga, nädal aega', 'hobune puhkab, mina ka', 'pasun on katki, hüüan suuga', 'tempel on tähtsam kui kiri'] });
        nali(K, 'kiri', 5, 2.4, 'Saada kiri (1 €)', ['jõuab kevadeks', 'kellele? Gregile', 'tempel pandud. PAUH'], { hind: 1, add: 'saatsid kirja hobupostiga', h: 'klirin' });
        K.valgus(10, 3.4, 0, 0xffe8c8, 12, 22); K.valgus(5, 3, -4, 0xffd8a0, 7, 11); K.valgus(15, 3, -3, 0xffe0b0, 6, 9);
      } }
    }, tapp: []
  });
}
