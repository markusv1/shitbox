// Leiutajate küla near Häädemeeste: an invented inventors' village in the ring of the park paths: a rocket, a workshop, a silly laboratory, an upside down house and machines in the yard. Frame: the middle of the ring, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x9a6a3a, TUME = 0x4a3a2a, HALL = 0x8a9096, KOLL = 0xe8b52c, PUN = 0xc23a30, SIN = 0x2c6aa8, ROH = 0x3f8a5a, VA = 0xf0ead8;
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 10) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const SF = (x, y, z, r, c) => K.mesh(new T.SphereGeometry(r, 8, 6), K.mat(c), x, y, z);
    const COG = (x, y, z, r, c, a = 0) => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(r, r, .1, 10), K.mat(c))); for (let i = 0; i < 8; i++) { const m = new T.Mesh(new T.BoxGeometry(r * .3, .1, r * .3), K.mat(c)), q = i / 8 * PI * 2; m.position.set(Math.sin(q) * r, 0, Math.cos(q) * r); m.rotation.y = q; g.add(m); } g.rotation.set(H2, 0, 0); const o = new T.Group(); o.add(g); o.position.set(x, y, z); o.rotation.y = a; K.g.add(K.lahti(o)); return o; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y || 0, r: o.r || 1.4, label, fn: () => { const G = K.G; if (o.hind && !G.maksa(o.hind)) return G.toast('leiutamine maksab', 'bad'); if (o.fx) G.fx(o.fx); G.say(o.kes || G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    const suits = (x, y, z, n, c, o) => { const [X, Z] = K.linna(x, z); K.G.puff?.(new T.Vector3(X, K.raam.y + y, Z), n, c, o); };
    return { B, CY, SF, COG, silt, tegu, suits };
  };
  // a triangular prism roof: ridge along z
  const katus = (K, x, y, z, w, h, d, c, alla = false) => { const m = K.mesh(new T.CylinderGeometry(1, 1, d, 3), K.mat(c), x, y + h / 2, z); m.rotation.x = alla ? H2 : -H2; m.scale.set(w / 1.732, 1, h / 1.5); m.position.y = y + h * (alla ? 2 / 3 : 1 / 3); return m; };
  function valis(K) {
    const A = abi(K), { B, CY, SF, COG, silt, tegu, suits } = A, G = () => K.G, pyor = [];
    // the gate on the west side
    for (const z of [-2, 2]) { CY(-11.6, -.3, z, .14, .18, 3.6, TUME); K.ring(-11.6, z, .2, -1, 3); } B(-11.7, 3.3, -2.3, -11.5, 4.1, 2.3, KOLL); silt('LEIUTAJATE KÜLA', 4.2, .65, -11.72, 3.7, 0, -H2, { bg: '#2c6aa8' }); silt('välja ei pääse ilma ideeta', 3.2, .4, -11.48, 3.7, 0, H2, { bg: '#c23a30' }); pyor.push([COG(-11.6, 4.55, -1.3, .42, HALL, H2), 1], [COG(-11.6, 4.55, -.45, .42, PUN, H2), -1]);
    // the rocket
    const rakett = new T.Group(), r = (geo, c, x, y, z) => { const m = new T.Mesh(geo, K.mat(c)); m.position.set(x, y, z); rakett.add(m); return m; };
    r(new T.CylinderGeometry(.62, .7, 3, 12), VA, 0, 2.3, 0); r(new T.ConeGeometry(.62, 1.3, 12), PUN, 0, 4.45, 0); r(new T.TorusGeometry(.24, .07, 5, 12), TUME, 0, 2.9, .65); r(new T.CircleGeometry(.22, 12), 0x9ac4d0, 0, 2.9, .66); for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + .5, m = r(new T.BoxGeometry(.1, 1.1, .75), PUN, Math.sin(a) * .92, 1.1, Math.cos(a) * .92); m.rotation.y = a; } K.g.add(K.lahti(rakett));
    CY(0, -.2, 0, 1.6, 1.8, .4, HALL, 12); K.ring(0, 0, 1.3, 0, 5); silt('KUURAKETT nr 7\neelmised kuus on kadunud', 1.9, .7, 0, .9, 1.95, 0); B(-.06, 0, 1.85, .06, .55, 1.93, TUME);
    let lend = -1;
    tegu('rakett', 0, 2.5, 'Käivita kuurakett', ['KOLM... KAKS... ÜKS... MINE!'], { p: [80, 'saatsid raketi teele'], fx: 'boing', tee: () => { if (lend < 0) lend = 0; } });
    // the workshop house: a red plank house with a crooked chimney
    { B(-2.6, 0, -10, 2.6, 2.7, -6, 0xb8563a, true); katus(K, 0, 2.7, -8, 6, 1.9, 4.6, TUME); for (let i = 0; i < 4; i++) { const m = B(.9 + i * .16, 3.4 + i * .42, -8.3, 1.4 + i * .16, 3.9 + i * .42, -7.8, i % 2 ? HALL : PUIT); m.rotation.z = -.2; } B(-.6, 0, -6.02, .6, 2.15, -5.96, VA); B(-.45, 0, -5.98, .45, 2, -5.93, 0x2a5a4a); for (const x of [-1.8, 1.8]) { CY(x, 1.45, -5.99, .45, .45, .01, 0x22343f, 16).rotation.x = H2; const m = K.mesh(new T.TorusGeometry(.47, .07, 5, 16), K.mat(VA), x, 1.45, -5.96); void m; }
      silt('TÖÖTUBA', 1.8, .45, 0, 2.5, -5.94, 0, { bg: '#e8b52c', fg: '#222' }); pyor.push([COG(2.75, 1.8, -7, .55, KOLL, H2), .6], [COG(2.75, 1.05, -7.8, .4, HALL, H2), -.9]); K.uks(0, -5.9, 0, { to: 'tootuba', label: 'Mine töötuppa', w: 1.2 }); }
    // the upside down house
    { const x0 = 5.8, x1 = 9.8, z0 = -1, z1 = 4; K.takista(x0, 0, z0, x1, 4.5, z1); katus(K, 7.8, 0, 1.5, 4.4, 1.6, 5.4, PUN, true); B(x0, 1.5, z0, x1, 4.2, z1, KOLL); B(x0 - .2, 4.2, z0 - .2, x1 + .2, 4.4, z1 + .2, HALL); B(6.4, 4.4, 0, 9, 4.5, 3, ROH); for (const z of [-.3, 2.4]) { B(x0 - .04, 2.3, z, x0, 3.4, z + .9, VA); B(x0 - .06, 2.4, z + .1, x0 - .03, 3.3, z + .8, 0x22343f); } B(x0 - .05, 2.6, 1.05, x0, 4.2, 1.95, TUME); SF(x0 - .1, 3.9, 1.2, .06, KOLL);
      B(x0 - .12, 0, 1, x0 + .1, 2, 2, TUME); silt('AJAM', 1.6, .5, x0 - .08, 4, -.1, -H2, { bg: '#2c6aa8' }).rotation.z = PI; K.uks(x0 - .15, 1.5, -H2, { to: 'tagurpidi', label: 'Mine tagurpidi majja', w: 1.1 }); }
    // the windmill worked by a bicycle
    { const x = -6.5, z = 6.5; CY(x, -.2, z - 1.4, .1, .18, 3.8, TUME); K.ring(x, z - 1.4, .2, 0, 3); const tiib = new T.Group(); for (let i = 0; i < 4; i++) { const h = new T.Group(), m = new T.Mesh(new T.BoxGeometry(.32, 1.4, .05), K.mat(i % 2 ? PUN : VA)); m.position.y = .8; h.add(m); h.rotation.z = i * H2; tiib.add(h); } tiib.position.set(x, 3.5, z - 1.25); K.g.add(K.lahti(tiib)); let kiirus = .4; pyor.push([tiib, () => (kiirus = Math.max(.4, kiirus * .995))]);
      for (const q of [-.6, .6]) { const m = K.mesh(new T.TorusGeometry(.33, .05, 5, 14), K.mat(0x17181a), x + q, .36, z); void m; } B(x - .6, .55, z - .04, x + .6, .63, z + .04, SIN); B(x - .25, .6, z - .03, x - .19, .95, z + .03, SIN); B(x - .38, .93, z - .09, x - .08, 1, z + .09, TUME); B(x + .5, .6, z - .03, x + .56, 1.25, z + .03, SIN); B(x + .5, 1.22, z - .3, x + .56, 1.28, z + .3, TUME); K.takista(x - .9, 0, z - .15, x + .9, 1, z + .15);
      tegu('vanta', x - .2, z + .7, 'Väntta tuulikut', ['tuul tuleb nüüd minu jalgadest', 'higi jookseb, tuulik ei hooli', 'leiutasin väsimuse'], { p: [20, 'tootsid elektrit ühele pirnile'], tee: () => { kiirus = 7; } }); }
    // the boot thrower
    { const x = 6, z = 8; B(x - .7, 0, z - .35, x + .7, .2, z + .35, TUME, true); for (const q of [-.3, .3]) B(x - .08, .2, z + q - .05, x + .08, 1, z + q + .05, PUIT); const hoob = new T.Group(), h = new T.Mesh(new T.BoxGeometry(1.9, .1, .16), K.mat(PUIT)), kauss = new T.Mesh(new T.BoxGeometry(.36, .14, .36), K.mat(HALL)); kauss.position.x = -.9; hoob.add(h, kauss); hoob.position.set(x, 1, z); K.g.add(K.lahti(hoob));
      const saabas = new T.Group(); for (const [w, hh, d, px, py] of [[.2, .34, .2, 0, .17], [.36, .14, .22, .08, 0]]) { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), K.mat(0x2a3a2a)); m.position.set(px, py, 0); saabas.add(m); } K.g.add(K.lahti(saabas)); let t = -1;
      silt('SAAPAVISKAJA 3000', 1.6, .35, x, .55, z + .37, 0); tegu('saabas', x, z + 1, 'Vajuta hoob alla', ['saabas lendab, lootus ka', 'see oli kellegi ainus saabas', 'maandus puu otsas, nagu plaanitud', 'viska kaugemale ei saa, saabas on raske'], { fx: 'swing', p: [30, 'viskasid saapa orbiidile'], tee: () => { t = 0; } });
      K.tick(dt => { if (t >= 0) { t += dt; if (t > 3) t = -1; } const u = t < 0 ? 0 : Math.min(1, t / .2); hoob.rotation.z = .35 - .8 * u; const f = t < 0 ? 0 : Math.min(1, t / 1.6); saabas.position.set(x - .85 + f * 3.4, t < 0 || t > 2.99 ? .77 : Math.max(.05, .8 + 14 * f * (1 - f) - f * .75), z); saabas.rotation.z = f * 12; }); }
    // the bubble machine
    { const x = -6, z = -5.5; B(x - .5, 0, z - .4, x + .5, .9, z + .4, ROH, true); CY(x, .9, z, .3, .14, .5, HALL); for (const q of [-.25, .25]) SF(x + q, .6, z + .42, .07, q < 0 ? PUN : KOLL); silt('MULLIMASIN', 1.1, .26, x, .28, z + .42, 0); tegu('mull', x, z + 1, 'Vända mullimasinat', ['pulbloblop', 'üks mull viis mu mütsi ära', 'mulli sees oli teine mull, teadus', 'maitseb nagu nõudepesu'], { fx: 'splash', tee: () => suits(x, 1.6, z, 26, 0xcdeef8, { sp: 1.2, up: 1.6, g: -.2, s: .14 }) }); }
    const meister = K.inimene({ x: -3.6, z: -3.4, a: .7, look: { top: 0x5a4a8a, pants: 0x2c3440, age: 61, beard: 1, hat: 1 }, nimi: 'meister Nupukas', jutt: ['olen leiutanud 412 asja, kolm töötavad', 'rakett läheb kuule. kuu veel ei tea', 'ära näpi punast nuppu. kõik nupud on punased', 'töötoas on võileivamasin, ära karda'] }); void meister;
    K.inimene({ x: 3.6, z: 5, a: -.5, pose: 'tootab', look: { top: 0xe06a1c, woman: true, age: 34 }, nimi: 'insener Säde', jutt: ['see hoob on testimata, proovi', 'saapa saab tagasi neljapäeval', 'leiutan praegu pausi', 'kui midagi suitseb, siis töötab'] });
    for (const x of [-.45, .45]) B(x - 4 - .05, 0, 9.4, x - 4 + .05, .42, 9.6, TUME); B(-5, .42, 9.25, -3, .5, 9.75, PUIT, true); K.iste(-4, 9.5, PI, { h: .5 });
    K.tick((dt, t) => { for (const [o, s] of pyor) o.rotation.z += dt * (typeof s == 'function' ? s() : s); if (lend >= 0) { lend += dt; rakett.position.set(lend < 1.5 ? Math.sin(t * 40) * .04 : 0, lend < 1.5 ? 0 : lend < 4 ? (lend - 1.5) ** 2 * 3 : Math.max(0, 18.75 - (lend - 4) * 4), 0); if (lend < 3.5 && Math.random() < dt * 14) suits(0, .5, 0, 6, 0xd8d4c8, { sp: 2, up: .8, s: .24 }); if (lend > 8.7) { lend = -1; G().toast('rakett tuli tagasi, kuu oli kinni'); } } });
  }
  function tuba(K, x0, z0, x1, z1, sein, porand, uksed, h = 3) {
    const { B } = abi(K); B(x0, -.2, z0, x1, 0, z1, porand); K.pind(x0, z0, x1, z1, 0); B(x0, h, z0, x1, h + .1, z1, VA);
    const S = K.mat(sein); for (const [a, b, c, d, k] of [[x0, z0, x1, z0, 'n'], [x1, z0, x1, z1, 'e'], [x1, z1, x0, z1, 's'], [x0, z1, x0, z0, 'w']]) K.sein(a, b, c, d, { h, m: S, uks: uksed[k] ? [[uksed[k], 1.2]] : [] });
    K.valgus((x0 + x1) / 2, h - .4, (z0 + z1) / 2, 0xffe2b0, 9, 11);
  }
  function tootuba(K) {
    const A = abi(K), { B, CY, SF, COG, silt, tegu, suits } = A, pyor = [];
    tuba(K, -3.5, -12, 3.5, -6, 0xd8c49a, 0x8a6a4a, { s: 3.5, e: 3 });
    B(-.6, 0, -5.96, .6, 2.1, -5.9, 0x2a5a4a); K.uks(0, -6.1, PI, { to: null, label: 'Mine välja', w: 1.2 }); K.takista(-.62, 0, -5.94, .62, 2.1, -5.8); B(3.5, 0, -9.6, 3.56, 2.1, -8.4, SIN); K.uks(3.45, -9, -H2, { to: 'labor', label: 'Mine laborisse', w: 1.2 });
    // the sandwich machine
    B(-3.4, 0, -11.9, -.6, 1, -11, HALL, true); B(-3.1, 1, -11.85, -2.3, 1.9, -11.2, PUN); CY(-2.7, 1.9, -11.5, .35, .1, .4, KOLL); B(-2.3, 1.2, -11.5, -.9, 1.28, -11.25, TUME); for (let i = 0; i < 4; i++) B(-2 + i * .3, 1.28, -11.55, -1.85 + i * .3, 1.34, -11.2, i % 2 ? 0xe8c89a : 0xd86a5a); pyor.push([COG(-1.4, 1.75, -11.92, .35, KOLL), 1.5], [COG(-.75, 1.55, -11.92, .25, HALL), -2.1]); silt('VÕILEIVAMASIN', 1.8, .35, -2, .55, -10.98, 0);
    tegu('voileib', -2, -10.3, 'Telli võileib', ['võileib tuli lendavalt, püüdsin näoga', 'vorst oli all, leib peal. leiutaja ütleb et õige', 'masin küsis enne: kas soovid leiba v', 'kurk tuli eraldi postiga'], { fx: 'gulp', p: [20, 'sõid leiutatud võileiva'], tee: () => suits(-2.7, 2.4, -11.5, 8, 0xd8d4c8, { sp: .5, up: 1, s: .15 }) });
    // drawings, shelves, the workbench and the fan hat
    silt('PLAAN:\n1. idee\n2. ???\n3. kuulsus', 1.3, 1.1, 1.5, 1.8, -11.92, 0, { bg: '#f0ead8', fg: '#23427a' });
    B(.6, .85, -11.9, 3.3, .95, -11.1, PUIT, true); for (const x of [.7, 3.2]) B(x - .05, 0, -11.55, x + .05, .85, -11.45, TUME); for (let i = 0; i < 5; i++) SF(1 + i * .45, 1.05, -11.6, .1, [PUN, HALL, KOLL, ROH, SIN][i]); CY(2.9, .95, -11.35, .17, .17, .14, ROH); B(2.65, 1.12, -11.37, 3.15, 1.14, -11.33, VA);
    tegu('muts', 2.6, -10.4, 'Proovi ventilaatoriga mütsi', ['juuksed läksid suunda Riia', 'jahutab ühte kõrva, teine keeb', 'patent on ootel, müts on peas'], { fx: 'swing', p: [15, 'proovisid ventilaatormütsi'] });
    B(-3.45, 0, -8.6, -2.7, .5, -6.6, SIN, true); B(-3.45, .5, -8.6, -2.7, .65, -8.1, VA); B(-3.45, 1.4, -7.8, -3.3, 1.9, -7.2, PUN); tegu('voodi', -2.1, -7.6, 'Sea äratuskell', ['äratab ämbritäie veega, ära sea', 'kell heliseb ainult siis kui ärkvel oled', 'voodi viskab üles täpselt kell kuus'], { fx: 'clank' }); K.iste(-2.95, -7.4, H2, { h: .65 });
    const m = K.inimene({ x: 1.7, z: -10.3, a: -.3, pose: 'tootab', look: { top: 0x3f6a8a, age: 24, stache: 1 }, nimi: 'õpipoiss Mutter', jutt: ['meister ütles, et ära puuduta. ma puudutasin', 'kruvisid on üle, järelikult saime parema', 'võileivamasin sõi eile mu käekella'] }); void m;
    K.tick(dt => { for (const [o, s] of pyor) o.rotation.z += dt * s; });
  }
  function labor(K) {
    const A = abi(K), { B, CY, SF, silt, tegu, suits } = A;
    tuba(K, 3.5, -12, 9.5, -6, 0xc8dcd0, 0x6a7276, { w: 3 });
    B(3.44, 0, -9.6, 3.5, 2.1, -8.4, SIN); K.uks(3.55, -9, H2, { to: 'tootuba', label: 'Mine töötuppa tagasi', w: 1.2 });
    B(5, .8, -11.9, 9.3, .9, -11, VA, true); for (const x of [5.1, 9.2]) B(x - .05, 0, -11.5, x + .05, .8, -11.4, HALL);
    for (const [x, c, h] of [[5.4, ROH, .35], [5.8, PUN, .5], [6.2, SIN, .28]]) { CY(x, .9, -11.5, .06, .16, h, c); CY(x, .9 + h, -11.5, .04, .04, .18, 0xd8eef0); }
    K.mesh(new T.ConeGeometry(.55, .7, 10), K.mat(0x6a4a3a), 7.5, 1.25, -11.45); CY(7.5, 1.55, -11.45, .13, .13, .06, PUN);
    silt('TEADUS\nÄRA LAKU', 1.5, .8, 7.5, 2.25, -11.92, 0, { bg: '#c23a30' });
    tegu('vulkaan', 7.5, -10.4, 'Vala äädikat vulkaani', ['SHHHHH, punane vaht igal pool', 'purskas, lagi on nüüd roosa', 'see lõhnab nagu salat'], { fx: 'splash', p: [40, 'purskasid söögisoodavulkaani'], tee: () => suits(7.5, 1.7, -11.3, 30, 0xd84a3a, { sp: 1.2, up: 2.2, s: .12 }) });
    tegu('kolb', 5.7, -10.4, 'Sega kolbe', ['pauk! kulmud läksid puhkusele', 'tuli roheline suits, lõhnab kalja järele', 'midagi mulksatas ja ütles aitäh'], { fx: 'hit', tee: () => suits(5.8, 1.7, -11.5, 18, 0x7ac86a, { sp: .8, up: 1.4, s: .2 }) });
    CY(8.6, 0, -7.4, .45, .55, .2, TUME); CY(8.6, .2, -7.4, .08, .08, 1.3, HALL); SF(8.6, 1.75, -7.4, .34, 0xc8ccd0); K.ring(8.6, -7.4, .5, 0, 2.2);
    tegu('elekter', 7.7, -7.6, 'Puuduta välgukera', ['juuksed püsti, mõtted ka', 'BZZT. nüüd oskan prantsuse keelt, ei oska', 'näpp suitseb, teadus on rahul'], { fx: 'ow', p: [30, 'said elektriga sõbraks'], tee: () => suits(8.6, 2, -7.4, 12, 0x9ad8ff, { sp: 2, up: .5, s: .05 }) });
    B(4.2, .4, -7, 5, .5, -6.3, PUN, true); for (const x of [4.3, 4.9]) B(x - .04, 0, -6.7, x + .04, .4, -6.6, TUME); B(4.2, 1.6, -6.4, 5, 2, -6.1, HALL); K.iste(4.6, -6.65, PI, { h: .5 }); tegu('mote', 4.6, -7.4, 'Lülita mõttekiirendi sisse', ['mõtlesin kaks mõtet korraga, mõlemad õllest', 'kiirendi ütles: sisend puudub', 'meenus, kuhu võtmed jäid. vale auto'], { r: 1, fx: 'clank' });
    const s = K.inimene({ x: 6.6, z: -10.4, a: .2, pose: 'tootab', look: { top: 0xf0ead8, woman: true, age: 52 }, nimi: 'professor Traat', jutt: ['katse nr 88: mis juhtub. juhtus', 'kõik on ohutu, peale asjade', 'mul olid enne kulmud'] }); void s;
  }
  function tagurpidi(K) {
    const A = abi(K), { B, CY, SF, silt, tegu } = A, x0 = 5.8, x1 = 12, z0 = -2, z1 = 5;
    tuba(K, x0, z0, x1, z1, KOLL, 0xf0ead8, { w: z1 - 1.5 });
    B(x0 - .06, 0, .9, x0, 2.1, 2.1, TUME); K.uks(x0 + .1, 1.5, H2, { to: null, label: 'Mine välja, õiget pidi', w: 1.2 });
    // everything that belongs on a floor hangs from the ceiling
    B(x0 + .05, 2.97, z0 + .05, x1 - .05, 3, z1 - .05, 0x8a6a4a); B(7.6, 2.95, 0, 10.6, 2.97, 3, PUN);
    B(8.4, 2.2, .8, 9.8, 2.28, 2.2, PUIT); for (const x of [8.5, 9.7]) for (const z of [.9, 2.1]) B(x - .04, 2.28, z - .04, x + .04, 2.97, z + .04, TUME); CY(9, 1.98, 1.4, .1, .08, .22, VA); SF(9.4, 2.08, 1.7, .13, SIN);
    for (const x of [7.8, 10.4]) { B(x - .25, 2.5, 1.25, x + .25, 2.56, 1.75, SIN); const s = x < 9 ? -.22 : .22; B(x + s - .03, 1.95, 1.25, x + s + .03, 2.5, 1.75, SIN); for (const a of [-.2, .2]) for (const b of [1.3, 1.7]) B(x + a - .02, 2.56, b - .02, x + a + .02, 2.97, b + .02, TUME); }
    B(10.6, 2.35, -1.9, 11.9, 2.75, .3, ROH); B(10.7, 2.3, -1.85, 11.8, 2.35, -1.4, VA); for (const x of [10.65, 11.85]) B(x - .04, 2.75, -1.9, x + .04, 2.97, -1.8, TUME);
    CY(9, 2.4, 3.8, .04, .04, .6, TUME); CY(9, 2.1, 3.8, .12, .34, .3, ROH); K.mesh(new T.ConeGeometry(.3, .35, 8), K.mat(0xf0c84a), 9, .18, .2).rotation.x = PI; CY(9, 0, .2, .02, .02, .06, TUME);
    silt('TERE TULEMAST', 2.4, .5, 9, 1.4, z1 - .08, PI, { bg: '#2c6aa8' }).rotation.z = PI; silt('perefoto', .9, .7, x1 - .08, 1.6, 2.5, -H2, { bg: '#f0ead8', fg: '#333' }).rotation.z = PI;
    const tadi = K.inimene({ x: 10, z: 3.4, y: 2.97, a: -2.2, look: { top: PUN, woman: true, age: 70 } }); tadi.g.rotation.order = 'YXZ'; tadi.g.rotation.z = PI;
    tegu('tadi', 9.6, 2.9, 'Räägi: tädi Kruvi', ['teie seisate laes, ma ei taha midagi öelda', 'kohvi valan alla, see on lihtsam', 'veri käis pähe 1998, harjusin ära', 'põrand on puhas, keegi pole sinna astunud'], { r: 1.8, kes: tadi });
    tegu('lamp', 9, .9, 'Istu lambi otsa', ['lamp kasvab põrandast nagu seen', 'põletasin tagumiku, idee oli halb', 'siin on valgus alt, näen koledam välja'], { r: 1.1, p: [25, 'käisid tagurpidi majas'] });
    tegu('tee', 7.6, 3.6, 'Vala endale teed', ['tee voolas lakke. ei, põrandale. enam ei tea', 'kruus jäi üles, mina jäin alla', 'jõin õhku, ka hea'], { fx: 'gulp', r: 1.6 });
  }
  Koht({ id: 'parnu_viiking', nimi: 'Leiutajate küla', x: -7420.7, z: 125485.5, a: 0, r: 30, kaugus: 300, etak: [], jata: true, valis, sees: { tootuba: { h: 3, tee: tootuba }, labor: { h: 3, tee: labor }, tagurpidi: { h: 3, tee: tagurpidi } }, takso: [-7454.5, 125440.5, 1.4], tapp: [] });
}
