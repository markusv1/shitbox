// Lihula: a little museum in the manor house and the limestone ruins of the old castle on the hill behind it, with a ramp up the tower for the view. Frame: the manor's front door, +z out of it.
{
  const T = THREE, PI = Math.PI, OX = -51323.7, OZ = 82041.3, A = 1.518, CA = Math.cos(A), SA = Math.sin(A);
  const L = (X, Z) => [(X - OX) * CA - (Z - OZ) * SA, (X - OX) * SA + (Z - OZ) * CA];
  const RIDA = ['LIHULA MUUSEUM', 'LINNUS  u 1242', 'ÄRA RONI (ronivad kõik)', 'PILET 2 €', 'LINNUSE MAKETT', 'AARDED (väikesed)'];
  let AT, KV;
  const atlas = K => AT ||= K.tex(512, 384, g => RIDA.forEach((t, i) => { g.fillStyle = '#efe6cc'; g.fillRect(0, i * 64, 512, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 6; g.strokeRect(3, i * 64 + 3, 506, 58); g.fillStyle = '#3a2010'; g.font = 'bold 36px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 480); }));
  const kivi = K => { if (KV) return KV; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; KV = K.tex(256, 256, g => { g.fillStyle = '#8c8674'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 14; j++) { let x = -r() * 20; while (x < 256) { const w = 18 + r() * 34, v = 150 + r() * 60 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 26})`; g.fillRect(x, j * 18.3 + 1, w - 2, 16); if (x + w > 256) g.fillRect(x - 256, j * 18.3 + 1, w - 2, 16); x += w; } } for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(80,110,50,.35)'; g.fillRect(r() * 256, r() * 256, 3 + r() * 9, 3 + r() * 4); } }); KV.map.wrapS = KV.map.wrapT = T.RepeatWrapping; return KV; };
  const silt = (K, i, x, y, z, w, h, a = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let k = 0; k < u.count; k++) u.setY(k, (u.getY(k) * 64 + 320 - i * 64) / 384); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.y = a; return m; };
  // a block of masonry along a local angle, its stones 2.4 m to a picture
  const plokk = (K, x, y, z, w, h, d, a = 0) => { const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv, m = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < u.count; i++) { const [p, q] = m[i / 4 | 0]; u.setXY(i, u.getX(i) * p / 2.4 + x * .13, u.getY(i) * q / 2.4); } const o = K.mesh(g, kivi(K), x, y + h / 2, z); o.rotation.y = a; return o; };
  const maaF = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  // broken wall from one world point to another, its top jagged
  const muur = (K, maa, X0, Z0, X1, Z1, hs, t = 1.1) => {
    const [x0, z0] = L(X0, Z0), [x1, z1] = L(X1, Z1), d = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(d / 2)), w = d / n;
    for (let i = 0; i < n; i++) { const k = (i + .5) / n, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, y = maa(x, z), h = hs[i % hs.length]; plokk(K, x, y - .6, z, w + .02, h + .6, t, a); if (h > .7) plokk(K, x + (x1 - x0) / d * w * .2, y + h, z + (z1 - z0) / d * w * .2, w * .4, .3, t * .8, a); K.kastR(x, z, a, w / 2, t / 2, y - 1, y + h, kivi(K), false); }
    for (let i = 0; i < n * 3; i++) { const k = (i + .5) / n / 3, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, y = maa(x, z), h = hs[(i / 3 | 0) % hs.length]; K.ring(x, z, t / 2 + .05, y - 1, y + h); }
  };
  function valis(K) {
    const o = K.o, G = () => K.G, M = c => K.mat(c), maa = maaF(K);
    // the manor door: sign and a board on the lawn
    { silt(K, 0, 0, 3.5, .3, 3.2, .42); const h = maa(2.6, 2.2); plokk(K, 2.6, h - .3, 2.2, .15, 1.5, .15); silt(K, 3, 2.6, h + 1.45, 2.3, 1.2, .24); }
    K.uks(0, .2, 0, { to: 'muuseum', label: 'Mine muuseumi', w: 1.6 });
    // the ruins: south wall with the way in, sides, a lower north wall
    muur(K, maa, -51356, 81946, -51336, 81946, [2.6, 3.4, 1.8, 2.9, 1.2]); muur(K, maa, -51328, 81946, -51304, 81946, [1.4, 2.2, .9, 1.7]);
    muur(K, maa, -51356, 81945, -51356, 81915, [3, 2.1, 4, 1.5, 2.5]); muur(K, maa, -51304, 81945, -51304, 81925, [1.1, .7, 1.9, .5]);
    muur(K, maa, -51355, 81914, -51330, 81914, [1, 1.6, .6, 2.2, .8]); muur(K, maa, -51322, 81914, -51308, 81914, [.6, 1.1, .5]);
    // two arched windows left standing high
    { const [x, z] = L(-51346, 81946), y = maa(x, z), a = Math.atan2(-(L(-51336, 81946)[1] - z), L(-51336, 81946)[0] - x); for (const q of [-1.3, 0, 1.3]) plokk(K, x + Math.cos(a) * q, y + 2.4, z - Math.sin(a) * q, .55, 2, 1.1, a); plokk(K, x, y + 4.4, z, 3.2, .6, 1.1, a); }
    // the tower stump: a solid drum with a ramp up its south side and a parapet round the top
    { const [tx, tz] = L(-51347, 81922), y = maa(tx, tz), H = 3.4, R = 3;
      const x0 = tx - R, x1 = tx + R, z0 = tz - R, z1 = tz + R, len = 9, rz = z1 + .8;
      plokk(K, tx, y - 1, tz, 2 * R, H + 1, 2 * R); K.takista(x0, y - 1, z0, x1, y + H - .06, z1);
      K.pind(x0, z0, x1, z1, y + H); K.pind(x0, z1 - .01, x0 + 1.6, z1 + 1.6, y + H); K.pind(x0 - len, z1, x0 + .01, z1 + 1.6, x => y + H * Math.max(0, 1 - (x0 - x) / len) + (x < x0 - len + 1 ? Math.min(0, maa(x, rz) - y) : 0));
      const rinn = (ax, az, bx, bz) => { plokk(K, (ax + bx) / 2, y + H - .05, (az + bz) / 2, bx - ax, 1, bz - az); K.takista(ax, y + H - .05, az, bx, y + H + 1.3, bz); };
      rinn(x0, z0, x1, z0 + .35); rinn(x0, z0, x0 + .35, z1); rinn(x1 - .35, z0, x1, z1); rinn(x0 + 1.6, z1 - .35, x1, z1); rinn(x0 + 1.35, z1, x0 + 1.6, z1 + 1.6); rinn(x0, z1 + 1.6, x0 + 1.35, z1 + 1.85);
      for (let i = 0; i < len; i++) { const xb = x0 - i, hh = H * (1 - (i + .5) / len); plokk(K, xb - .5, y - 1, z1 + .8, 1.02, hh + 1 - .15, 1.6); for (const zz of [z1 - .15, z1 + 1.75]) { plokk(K, xb - .5, y - 1, zz, 1.02, hh + 1.55, .3); K.takista(xb - 1, y - 1, zz - .15, xb, y + hh + 1.4, zz + .15); } plokk(K, xb - .5, y + hh - .2, z1 + .8, .5, .14, 1.55); }
      K.tegu({ id: 'vaade', x: tx - .8, z: tz - 1, y: y + H, r: 1.7, label: 'Vaata üle Lihula', fn: () => { const g = G(); g.say(g.P, K.pick(['kogu Lihula, kaks korda vaadata ei jõua', 'seal on turg, lõhn tuleb siiani', 'mõis paistab, mõisnik mitte', 'meri on kuskil sealpool', 'Matsalu haned lendavad ilma praamita']), 2.8); if (!o.vaade) { o.vaade = 1; g.add(120, 'vaatasid linnamäelt'); } } });
      silt(K, 2, x0 - len - .2, maa(x0 - len - .2, z1 + 2.2) + 1.1, z1 + 2.2, 1.6, .2, -PI / 2); plokk(K, x0 - len - .15, maa(x0 - len, z1 + 2.2) - .3, z1 + 2.2, .08, 1.4, .08); }
    // board, a dig, a fallen stone to sit on, a guide
    { const [x, z] = L(-51330, 81950), y = maa(x, z); for (const q of [-.7, .7]) plokk(K, x, y - .3, z + q, .1, 1.6, .1); silt(K, 1, x + .08, y + 1.45, z, 1.8, .3, PI / 2); silt(K, 1, x - .08, y + 1.45, z, 1.8, .3, -PI / 2);
      K.tegu({ id: 'silt', x: x + 1, z, y, r: 1.3, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, ['siin oli piiskopi ja ordu linnus', '1220 tulid saarlased. rootslastel läks halvasti', 'kivid viidi hiljem uutesse majadesse', 'nii et pool linna on linnus'][((o.silt = (o.silt || 0) + 1) - 1) % 4], 3); if (o.silt == 4) g.add(80, 'lugesid sildi lõpuni'); } }); }
    { const [x, z] = L(-51318, 81928), y = maa(x, z); K.mesh(K.cyl(1.1, 1.2, .08, 12), M(0x5a4028), x, y + .04, z); K.mesh(K.cyl(.04, .04, 1.1, 5), M(0x8a6038), x + .9, y + .45, z + .5).rotation.z = .5;
      K.tegu({ id: 'kaeva', x, z: z + .2, y, r: 1.4, label: 'Kaeva aaret', fn: () => { const g = G(), n = o.kaeva = (o.kaeva || 0) + 1; g.fx('pick'); g.say(g.P, ['pudelikork, keskaegne v', 'kivi. jälle kivi', 'AARE! viieeurone', 'ainult muld ja vihmauss', 'keegi on siin enne käinud'][Math.min(n - 1, 4)], 2.4); if (n == 3) { g.eur += 5; g.fx('cash'); g.add(70, 'kaevasid viieka välja'); } } }); }
    { const [x, z] = L(-51323, 81936), y = maa(x, z); plokk(K, x, y - .1, z, .8, .55, 1.6); K.takista(x - .4, y - .2, z - .8, x + .4, y + .45, z + .8); K.iste(x, z, PI / 2, { h: .45, y }); }
    { const [x, z] = L(-51326, 81940), y = maa(x, z); const v = K.inimene({ x, z, y, a: 1.6, nimi: 'harrastusajaloolane Valdur', pose: 'seisab', look: { top: 0x5a6a3a, hair: 0x8a8a8a, glasses: 1, age: 63, hat: 1 }, jutt: ['see müür on vanem kui su opel. natuke', 'torni saab üles, tee läheb lõunaküljelt', 'maa all on käik. sissepääsu ei leia keegi', 'ma käin siin metallita otsijaga. nimelt silmadega', 'mõis ehitati hiljem, aknad on paremad'] });
      K.tegu({ id: 'kaik', x: x + .2, z: z + 1.3, y, r: 1.3, taga: 1, label: 'Küsi salakäigust', fn: () => { const g = G(); g.say(v, K.pick(['käik viib otse sööklasse, räägitakse', 'vanaonu läks sisse, tuli välja Virtsus', 'kui leiad, ütle mulle enne ajalehte']), 2.8); if (!o.kaik) { o.kaik = 1; g.add(40, 'kuulsid salakäigu juttu'); } } }); }
  }
  function muuseum(K) {
    const o = K.o, G = () => K.G, c = (col, e = .16) => K.mat(col, { emissive: new T.Color(col).multiplyScalar(e).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const cyl = (r0, r1, h, col, x, y, z, n = 10) => K.mesh(K.cyl(r0, r1, h, n), c(col), x, y, z), Y = 3.9, SE = 0xd5e0d0;
    box(-8.5, -.2, -15, 8.5, 0, -.2, 0x9a7248, false); K.pind(-8.5, -15, 8.5, -.2, 0); box(-8.5, Y, -15, 8.5, Y + .15, -.2, 0xf4f1e8, false);
    box(-8.7, 0, -15.2, 8.7, Y, -15, SE); box(-8.7, 0, -15, -8.5, Y, -.2, SE); box(8.5, 0, -15, 8.7, Y, -.2, SE); box(-8.5, 0, -.2, -.8, Y, -.05, SE); box(.8, 0, -.2, 8.5, Y, -.05, SE); box(-.8, 2.8, -.2, .8, Y, -.05, SE, false); box(-.76, 0, -.12, .76, 2.8, -.06, 0x6a3a22);
    for (const x of [-6, -3, 3, 6]) { box(x - .6, .8, -.23, x + .6, 2.8, -.2, 0xbfe0f0, false); box(x - .03, .8, -.25, x + .03, 2.8, -.23, 0xf4f1e8, false); box(x - .6, 1.9, -.25, x + .6, 1.96, -.23, 0xf4f1e8, false); }
    box(-.7, 0, -14.9, .7, .012, -.4, 0x8a2a30, false);
    // the ticket desk
    box(3, 0, -3.2, 5, 1, -2.6, 0x6b4423); box(2.9, 1, -3.3, 5.1, 1.06, -2.5, 0xd8c8a0, false); silt(K, 3, 4, .65, -2.57, 1.5, .28);
    const tadi = K.inimene({ x: 4, z: -4, a: 0, nimi: 'muuseumitädi Virve', pose: 'seisab', look: { top: 0x6a3a5a, hair: 0xd8d8d8, glasses: 1, age: 69, female: 1 }, jutt: ['käed taskus, vitriin on uus', 'mõisnik läks ära, mööbel jäi', 'linnus on õues, tasuta, tuul ka', 'pilet kehtib kogu päeva, kui jaksate', 'WC on mõisaaegne. ärge lootke'] });
    K.tegu({ id: 'pilet', x: 4, z: -1.8, r: 1.1, label: () => o.pilet ? 'Näita piletit' : 'Osta pilet, 2 €', fn: () => { const g = G(); if (o.pilet) return g.say(tadi, 'ma ju ise müüsin', 2.2); if (!g.maksa(2)) return g.say(tadi, 'no vaadake siis ühe silmaga', 2.6); o.pilet = 1; g.fx('cash'); g.say(tadi, 'head uudistamist', 2); g.add(40, 'ostsid muuseumipileti'); } });
    // the model of the castle on its table
    box(-1.7, 0, -9.3, 1.7, .8, -6.9, 0x54361f); box(-1.6, .8, -9.2, 1.6, .86, -7, 0x5a7a3a, false);
    for (const [x0, z0, x1, z1, h] of [[-1.2, -8.9, 1.2, -8.75, .3], [-1.2, -7.45, 1.2, -7.3, .3], [-1.2, -8.75, -1.05, -7.45, .3], [1.05, -8.75, 1.2, -7.45, .3], [-.5, -8.55, .4, -8, .42]]) box(x0, .86, z0, x1, .86 + h, z1, 0xc8c0a8, false);
    for (const [x, z] of [[-1.12, -8.82], [1.12, -7.38]]) { cyl(.2, .22, .55, 0xc8c0a8, x, 1.13, z); cyl(0, .26, .3, 0xa03c32, x, 1.55, z); } cyl(0, .5, .3, 0xa03c32, -.05, 1.43, -8.27, 4); silt(K, 4, 0, .55, -6.87, 1.8, .24);
    const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
    tegu('makett', 0, -6.2, 'Uuri maketti', () => { const g = G(); g.say(g.P, K.pick(['nii väike, et Kerb ei mahuks', 'kus siin peldik on', 'torn on seal, kus õues kivi', 'selle ehitaks õllekastidest ka']), 2.6); if (!o.makett) { o.makett = 1; g.add(40, 'uurisid linnuse maketti'); } });
    // showcases
    for (const [x, z] of [[-6.5, -5], [-6.5, -9]]) { box(x - .8, 0, z - .5, x + .8, .85, z + .5, 0x6b4423); K.mesh(new T.BoxGeometry(1.5, .5, .9), K.mat(0xbfe0f0, { transparent: true, opacity: .22, depthWrite: false }), x, 1.1, z); }
    for (let i = 0; i < 7; i++) cyl(.07, .07, .02, i % 3 ? 0xd8b23a : 0xb8c0c6, -7 + i % 4 * .32, .87, -5.2 + (i >> 2) * .35);
    cyl(.18, .12, .24, 0xa8522a, -6.8, .97, -9); cyl(.04, .04, .5, 0x8a8a82, -6.2, .89, -9.1).rotation.z = PI / 2; cyl(.1, .1, .03, 0x9a7a2a, -6.1, .88, -8.75); silt(K, 5, -6.5, .5, -4.47, 1.5, .24);
    tegu('mundid', -5, -5, 'Vaata münte', () => { const g = G(); g.say(g.P, K.pick(['need ei kõlba õlleks', 'hõbe. või vähemalt hall', 'keegi kaotas taskust, 700 aastat tagasi']), 2.6); if (!o.mundid) { o.mundid = 1; g.add(30, 'vaatasid aardeid'); } });
    tegu('pott', -5, -9, 'Vaata potti', () => { const g = G(); g.say(g.P, K.pick(['kiviaja supipott', 'mõrane, nagu meil kodus', 'sees pole midagi, vaatasin']), 2.4); });
    // armour and a stone ball
    { const x = 7, z = -13.4; box(x - .45, 0, z - .35, x + .45, .2, z + .35, 0x54361f); for (const q of [-.14, .14]) cyl(.1, .11, .8, 0x9aa0a8, x + q, .6, z); cyl(.3, .2, .7, 0xaab0b8, x, 1.35, z); cyl(.14, .16, .26, 0x9aa0a8, x, 1.86, z); cyl(0, .15, .18, 0xaab0b8, x, 2.08, z); for (const q of [-.38, .38]) cyl(.07, .08, .75, 0x9aa0a8, x + q, 1.3, z); cyl(.025, .025, 2.2, 0x6a4a2a, x + .5, 1.2, z); cyl(0, .08, .25, 0xd8dce0, x + .5, 2.42, z); K.ring(x, z, .55, 0, 2.2);
      tegu('ruu', 6, -12.4, 'Koputa raudrüüd', () => { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['tühi. vist', 'rüütel oli lühem kui mina', 'kõlab nagu opeli uks']), 2.4); if (!o.ruu) { o.ruu = 1; g.add(40, 'koputasid rüütlile'); } }); }
    cyl(.35, .4, .5, 0x54361f, 6.8, .25, -8.6); K.mesh(new T.SphereGeometry(.28, 10, 8), c(0x8c8674), 6.8, .76, -8.6); K.ring(6.8, -8.6, .45, 0, 1);
    tegu('kuul', 5.8, -8.6, 'Tõsta kivikuuli', () => { const g = G(), n = o.kuul = (o.kuul || 0) + 1; g.fx('hit'); g.say(g.P, ['uhh. ei liigu', 'selg ütles naks', 'ikka ei liigu, aga häälega'][(n - 1) % 3], 2.2); if (n == 3) g.say(tadi, 'pange tagasi, mida te ei tõstnud', 2.6); if (n == 1) g.add(30, 'proovisid kivikuuli'); });
    // portraits on the far wall, a baron's chair, the historian's bookshelf
    for (const [x, v] of [[-4, 0x7a2830], [0, 0x1c2a50], [4, 0x4a5a30]]) { box(x - .7, 1.4, -15, x + .7, 3.2, -14.95, 0xb8903a, false); box(x - .58, 1.52, -14.95, x + .58, 3.08, -14.93, 0x2a2420, false); box(x - .38, 1.52, -14.93, x + .38, 2.2, -14.92, v, false); box(x - .17, 2.25, -14.93, x + .17, 2.7, -14.91, 0xe0b490, false); box(x - .2, 2.68, -14.92, x + .2, 2.82, -14.9, 0x6a4a2a, false); }
    box(-.45, 0, -13.9, .45, .46, -13.1, 0x7a2430); box(-.45, .46, -13.95, .45, 1.4, -13.8, 0x7a2430); K.iste(0, -13.45, 0, { h: .48 });
    tegu('portree', -3, -13.6, 'Imetle portreesid', () => { const g = G(); g.say(g.P, K.pick(['see vaatab mind, liigun, ikka vaatab', 'keskmine on Boge nägu', 'kolm parunit, null naeratust']), 2.6); });
    K.asi('raamaturiiul', -8.25, -13, PI / 2);
    K.inimene({ x: -3, z: -7.6, a: PI / 2, nimi: 'ekskursant Jüri', pose: 'seisab', look: { top: 0x2f5f9a, hair: 0x6a4a2a, age: 44, belly: .4 }, jutt: ['buss läks ilma minuta. juba teist korda', 'ma tulin ainult peldikusse', 'makett on ilus, päris oli suurem', 'kas siin kohvi ka saab v. ei saa'] });
    K.uks(0, -.25, PI, { to: null, label: 'Mine välja', w: 1.6 });
    K.valgus(-4, 3.3, -7, 0xffe6bc, 9, 14); K.valgus(4, 3.3, -7, 0xffe6bc, 9, 14); K.valgus(0, 3, -13, 0xffdca8, 5, 8);
  }
  Koht({ id: 'lihula_linnus', nimi: 'Lihula mõis ja linnus', x: OX, z: OZ, a: A, r: 60, kaugus: 450, etak: [192946], jata: true, takso: [-51300, 82079, -1.9], valis, sees: { muuseum: { h: 4.2, tee: muuseum } }, tapp: [] });
}
