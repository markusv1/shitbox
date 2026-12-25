// Virtsu sadam: the queue for the island ferry west of the road, the ferry at the pier, a coffee kiosk and a waiting hut. Frame: +z along the road to the pier, +x away from the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 10) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y ?? maa(x, z), r: o.r || 1.5, label, fn: () => { const G = K.G; if (o.hind && !G.maksa(o.hind)) return G.toast('raha pole, praam ka ei oota', 'bad'); if (o.fx) G.fx(o.fx); G.say(o.kes?.() || G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    return { B, CY, maa, silt, tegu };
  };
  const VARV = [0xb8322c, 0x2c5aa8, 0xe8e6e0, 0x2f3236, 0x3f7a4a, 0xd9a62c, 0x8a8f96, 0x7a2f5a, 0x4aa0b0];
  // cars of the queue: [x, z, colour, kind]; 0 car, 1 van, 2 lorry
  const RIDA = [];
  { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (const [x, z0, z1] of [[-3, -30, 92], [1.2, -24, 78], [5.4, -18, 8]]) for (let z = z0; z < z1;) { const k = r() < .12 ? 2 : r() < .22 ? 1 : 0, l = k == 2 ? 8.4 : k == 1 ? 5 : 4.1; RIDA.push([x, z + l / 2, VARV[r() * VARV.length | 0], k]); z += l + 1.4 + (r() < .12 ? 3 : 0); } }
  function auto(K, A, x, z, c, k, solid) {
    const { B, maa } = A, y = maa(x, z), l = (k == 2 ? 8.4 : k == 1 ? 5 : 4.1) / 2, w = k == 2 ? 1.2 : .9;
    for (const s of [-1, 1]) for (const q of [-l + .75, l - .75]) { const m = K.mesh(new T.CylinderGeometry(.34, .34, .24, 8), K.mat(0x17181a), x + s * (w - .08), y + .34, z + q); m.rotation.z = H2; }
    if (k == 2) { B(x - w, y + .55, z - l, x + w, y + .8, z + l, 0x33383c); B(x - w, y + .8, z - l, x + w, y + 3.3, z + l - 2.4, 0xe4e6e8); B(x - w, y + .8, z + l - 2.1, x + w, y + 2.9, z + l, c); B(x - w + .08, y + 1.9, z + l, x + w - .08, y + 2.6, z + l + .03, 0x24323c); }
    else { B(x - w, y + .34, z - l, x + w, y + (k ? 1 : .9), z + l, c); const h = k ? 2.05 : 1.45, a = k ? -l + .1 : -l + .9, b = k ? l - .9 : l - 1.35; B(x - w + .08, y + (k ? 1 : .9), z + a, x + w - .08, y + h - .1, z + b, 0x24323c); B(x - w + .1, y + h - .1, z + a + .08, x + w - .1, y + h, z + b - .08, c); if (k) B(x - w, y + 1, z + a, x + w, y + 1.9, z - .2, c); }
    for (const s of [-.55, .55]) { B(x + s - .14, y + .6, z + l, x + s + .14, y + .74, z + l + .02, 0xfff0c0); B(x + s - .14, y + .62, z - l - .02, x + s + .14, y + .76, z - l, 0xc02a22); }
    if (solid) K.takista(x - w, y - .5, z - l, x + w, y + 1.5, z + l);
  }
  // the ferry at the pier, drawn from the water up (the sea is at world 0)
  function praam(K, far) {
    const v = -K.raam.y, x = -39.5, z0 = 134, z1 = 190, B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, v + y0, z0, x1, v + y1, z1, K.mat(c), false);
    B(x - 6.5, -1, z0 + 3, x + 6.5, 2.2, z1 - 3, 0x1f3f7a); B(x - 6.6, 1.5, z0 + 2.9, x + 6.6, 1.9, z1 - 2.9, 0xc23a30);
    for (const [a, b] of [[z0, z0 + 3], [z1 - 3, z1]]) B(x - 4.5, -1, a, x + 4.5, 2.2, b, 0x1f3f7a);
    for (const s of [-1, 1]) B(x + s * 5.4 - .9, 2.2, z0 + 10, x + s * 5.4 + .9, 6, z1 - 10, 0xe8eaec);
    B(x - 6.3, 6, z0 + 12, x + 6.3, 8.4, z1 - 12, 0xf2f3f4); B(x - 3.5, 8.4, z0 + 22, x + 3.5, 11, z1 - 22, 0xf2f3f4); B(x - 3.6, 9.4, z0 + 21.9, x + 3.6, 10.5, z1 - 21.9, 0x22343f);
    for (const q of [z0 + 17, z1 - 17]) { B(x - .9, 8.4, q - 1.2, x + .9, 12, q + 1.2, 0xd9a62c); B(x - .95, 11.2, q - 1.25, x + .95, 11.7, q + 1.25, 0x1b1c1e); }
    if (far) return;
    for (let z = z0 + 13; z < z1 - 13; z += 2.4) B(x + 6.3, 6.7, z, x + 6.34, 7.8, z + 1.5, 0x22343f);
    B(x - 4, 2.2, z0 - 3, x + 4, 2.35, z0 + 1, 0x8a9096);
    for (let z = z0 + 6; z < z1 - 5; z += 6) B(x + 6.4, 2.2, z, x + 6.5, 3.3, z + .12, 0xe8eaec); B(x + 6.4, 3.2, z0 + 6, x + 6.5, 3.3, z1 - 6, 0xe8eaec);
    K.takista(x - 6.6, v - 2, z0 - 3, x + 6.6, v + 8, z1);
  }
  const majad = [[13, 2, 3, 2.6], [12.5, 17, 5.4, 7]]; // kiosk and hut: centre x, z, width, depth
  function valis(K) {
    const A = abi(K), { B, CY, maa, silt, tegu } = A, G = () => K.G;
    for (const [x, z, c, k] of RIDA) auto(K, A, x, z, c, k, true);
    praam(K);
    { const v = -K.raam.y, m = silt('OOTAJA', 14, 2, -32.85, v + 4.2, 160, H2, { bg: '#e8eaec', fg: '#1f3f7a' }); m.userData.kaugelt = 1; silt('TUULE LIINID', 12, 1.3, -33.14, v + 7.4, 160, H2, { bg: '#f2f3f4', fg: '#c23a30' }); }
    // kiosk
    { const x = 13, z = 2, y = maa(x, z); B(x - 1.5, y, z - 1.3, x + 1.5, y + 2.6, z + 1.3, 0xd9a62c, true); B(x - 1.75, y + 2.6, z - 1.55, x + 1.75, y + 2.8, z + 1.55, 0x7a2f24); B(x - 1.53, y + 1.1, z - .85, x - 1.5, y + 2.1, z + .85, 0x22343f); B(x - 1.85, y + 1, z - 1, x - 1.5, y + 1.1, z + 1, 0x9a6a3a); silt('KOHV JA SAI', 2.4, .45, x - 1.56, y + 2.35, z, -H2, { bg: '#7a2f24', fg: '#ffe6b8' }); CY(x - 1.7, y + 1.1, z + .5, .08, .06, .2, 0xf4f2ea, 8);
      const mm = K.inimene({ x: x - 2.4, z: z + 1.9, y: maa(x - 2.4, z + 1.9), a: -H2 + .7, pose: 'joob', look: { top: 0x3f5a46, beard: 1, age: 58, hat: 1 }, nimi: 'ootaja Arvo', jutt: ['olen siin teisipäevast', 'järgmine praam on alati järgmine', 'auto aku sai tühjaks, mina veel mitte', 'Kuivastus oodatakse ka. vastu'] });
      tegu('kohv', x - 2.3, z, 'Osta kohv, 2 €', ['kuum nagu auto armatuur', 'kohv maitseb nagu praamitekk', 'kolmas tass, ikka ootan'], { hind: 2, fx: 'gulp', p: [20, 'ostsid sadamakohvi'] });
      tegu('sai', x - 2.3, z - 1.1, 'Osta viineripirukas, 3 €', ['viiner on eilse laevaga', 'krõbe koht oli serval', 'sõin autot vaadates'], { hind: 3, fx: 'gulp' });
      void mm; }
    // waiting hut
    { const x0 = 10, x1 = 15, z0 = 14, z1 = 20, y = maa(12.5, 17); B(x0, y - .4, z0, x1, y + 2.8, z1, 0x6a8a9a, true); B(x0 - .3, y + 2.8, z0 - .3, x1 + .3, y + 3.05, z1 + .3, 0x394046); B(x0 - .04, y, 16.4, x0, y + 2.15, 17.6, 0x3a2a20); for (const z of [14.6, 18.2]) B(x0 - .04, y + 1, z, x0, y + 2, z + 1.2, 0x22343f); silt('OOTESAAL', 2.4, .45, x0 - .07, y + 2.5, 17, -H2, { bg: '#1f3f7a' }); K.uks(x0 - .05, 17, -H2, { to: 'oote', label: 'Mine ootesaali', y, w: 1.2 }); }
    // the gate lane: signs, barrier, light
    { const y = maa(9, 40); for (const x of [-5.2, 7.2]) B(x - .1, maa(x, 96), 95.9, x + .1, maa(x, 96) + 4.4, 96.1, 0x55595d, true); B(-5.2, maa(1, 96) + 4.3, 95.9, 7.2, maa(1, 96) + 5.3, 96.1, 0x1f3f7a); silt('VIRTSU SADAM', 9, .85, 1, maa(1, 96) + 4.8, 95.86, PI, { bg: '#1f3f7a' }); silt('SAAREMAA JA MUHU\nJÄRJEKORD SIIA', 3.4, 1.2, 9.2, y + 2.2, -12, PI, { bg: '#ffffff', fg: '#1f3f7a' }); B(9.14, maa(9.2, -12), -11.98, 9.26, y + 1.6, -11.9, 0x55595d, true); CY(9, y, 40, .12, .12, 2.6, 0x55595d); B(8.82, y + 2.6, 39.82, 9.18, y + 3.4, 40.18, 0x222426); B(8.92, y + 3.05, 39.79, 9.08, y + 3.25, 39.82, 0xd03a2a); tegu('foor', 9, 39, 'Vaata foori', ['punane', 'ikka punane', 'ta ei lähe iialgi roheliseks', 'vilkus, ei, ainult päike'], { p: [10, 'vaatasid foori ära'] }); }
    { const x = -1, z = -26.5; tegu('koputa', -1, -5, 'Koputa autoaknale', ['mees magab, praam ei tule enne', 'naine lahendab ristsõna: saar, neli tähte', 'koer haugub tagaistmel', 'keegi avas akna ja küsis, mis kell on'], { r: 2.2, fx: 'clank' }); tegu('loe', 3.3, 30, 'Loe autod üle', ['seitseteist, kaheksateist, jäin sassi', 'kõik ees. mitte üks ei liigu', 'kolmkümmend ja üks veoauto', 'sinu auto pole nende seas'], { r: 2.2, p: [30, 'lugesid järjekorra üle'] }); tegu('praam', -8, 70, 'Küsi, millal praam', ['mingi vend ütles, et kohe', 'graafik ütleb üks asi, meri teine', 'see seal ongi praam, ta mõtleb', 'järgmine läheb siis, kui see siin täis on'], { r: 2.5 }); tegu('tuut', 3.2, -15, 'Tuututa järjekorras', ['TUUUUT', 'kakskümmend autot vaatab sind', 'praam vastas sama viisakalt'], { fx: 'horn', p: [15, 'tuututasid, keegi ei liikunud'] }); void x; void z; }
    K.inimene({ x: 8.6, z: -6, y: maa(8.6, -6), a: -H2, look: { top: 0xf2a21a, pants: 0x26282f, age: 40, stache: 1 }, nimi: 'sadamamees Tiit', jutt: ['rida kolm, mitte rida neli', 'pilet ette näidata. ei ole? siis oota', 'mootor välja, siin pole Ralli', 'mina pole praam, ära minu otsa sõida'] });
    K.inimene({ x: -1.1, z: 79.5, y: maa(-1.1, 79.5), a: PI + .4, pose: 'seisab', look: { top: 0xb8322c, woman: true, age: 66 }, nimi: 'memm Saaremaalt', jutt: ['kodu paistab juba, ei paista', 'kalad autos, lähevad soojaks', 'enne sõideti jääd pidi, kiirem oli'] });
  }
  function oote(K) {
    const A = abi(K), { B, maa, silt, tegu } = A, y = maa(12.5, 17), x0 = 10, x1 = 17, z0 = 13, z1 = 21;
    B(x0, y - .2, z0, x1, y, z1, 0x8a7a66); K.pind(x0, z0, x1, z1, y); B(x0, y + 3, z0, x1, y + 3.1, z1, 0xd8d4c8);
    const S = K.mat(0xcfdbd6); for (const [a, b, c, d, u] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0, 1]]) K.sein(a, b, c, d, { h: 3, y, m: S, uks: u ? [[4, 1.2]] : [] });
    B(x0 - .12, y, 16.4, x0 - .06, y + 2.1, 17.6, 0x3a2a20); K.uks(x0 + .06, 17, H2, { to: null, label: 'Mine välja', y, w: 1.2 });
    const pink = x => { B(x - .3, y + .4, 14.6, x + .3, y + .48, 19.4, 0x2c5aa8); B(x + .24, y + .48, 14.6, x + .32, y + 1.05, 19.4, 0x2c5aa8); for (const z of [14.8, 17, 19.2]) B(x - .2, y, z - .05, x + .2, y + .4, z + .05, 0x55595d); K.takista(x - .3, y, 14.6, x + .32, y + .9, 19.4); };
    pink(16.3); for (const z of [15.2, 17.8]) K.iste(16.3, z, -H2, { h: .48, y });
    K.asi('automaat', 14.5, 20.6, PI, { y }); silt('GRAAFIK\nVirtsu - Kuivastu\n07.00  läks\n09.00  läks\n11.00  täis\n13.00  vaatame', 2.2, 1.7, 12.4, y + 1.8, z0 + .09, 0, { bg: '#ffffff', fg: '#1b2a3a' });
    silt('ÄRA ÜTLE\n"KOHE"', 1.4, .8, 16.9, y + 1.9, 17, -H2, { bg: '#c23a30' });
    B(11, y + 2.1, z1 - .16, 13, y + 2.2, z1 - .06, 0x9a6a3a); for (const x of [11.3, 11.9, 12.5]) K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xd9d4c4), x, y + 2.34, z1 - .11);
    K.inimene({ x: 16.3, z: 16.4, y, a: -H2, pose: 'istub', look: { top: 0x44546a, age: 72, beard: 1 }, nimi: 'vanaisa Juhan', jutt: ['ootasin siin juba enne tammi ehitamist', 'saarlane ei kiirusta. ta lihtsalt ei saa', 'mandril on kõik nii suur', 'istu, jalad väsivad enne kui praam tuleb'] });
    const k = K.inimene({ x: 11, z: 14, y, a: .7, look: { top: 0x3f7a4a, woman: true, age: 45 }, nimi: 'piletimüüja', jutt: ['piletid on netis, netti siin pole', 'eelisjärjekord on neil, kes varem tulid', 'vahetusraha pole, kommi on'] });
    tegu('pilet', 11.8, 14.6, 'Küsi pilet praamile', ['müüdud. kõik. ka seisukohad', 'saad piletile järjekorranumbri 312', 'tule homme, homme on sama'], { y, kes: () => k, p: [20, 'küsisid piletit, julge tegu'] });
    tegu('graafik', 12.4, 14, 'Loe graafikut', ['kell 13 vaatame, väga kindel', '"läks" on siin kõige sagedam sõna'], { y });
    tegu('tukk', 14.5, 19.6, 'Toksi kommiautomaati', ['kommi ei tulnud, tuli mõte', 'viskas välja eelmise kliendi mündi'], { y, fx: 'clank' });
    K.valgus(13.5, y + 2.7, 17, 0xfff0d0, 7, 9);
  }
  Koht({ id: 'virtsu_sadam', nimi: 'Virtsu sadam', x: -70520, z: 95240, a: -2.646, r: 200, kaugus: 420, etak: [], jata: true, valis, kauge(K) { praam(K, true); }, sees: { oote: { h: 3, tee: oote } }, takso: [-70470.2, 95297.7, -2.65], tapp: [] });
}
