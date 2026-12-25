// Munalaiu sadam: the terminal house with its waiting room, the queue for the Kihnu and Manilaid boats, the ferry in the basin. Frame: the middle of the terminal, +z its door (to the road).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VARV = [0xb8322c, 0x2c5aa8, 0xe8e6e0, 0x2f3236, 0x3f7a4a, 0xd9a62c, 0x8a8f96, 0x7a2f5a];
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 8) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y ?? maa(x, z), r: o.r || 1.5, label, fn: () => { const G = K.G; if (o.hind && !G.maksa(o.hind)) return G.toast('raha pole, paat ei oota', 'bad'); if (o.fx) G.fx(o.fx); if (read) G.say(o.kes?.() || G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    return { B, CY, maa, silt, tegu };
  };
  function auto(K, A, x, z, c, k) {
    const { B, maa } = A, y = maa(x, z), l = k ? 2.5 : 2.05;
    for (const s of [-1, 1]) for (const q of [-l + .75, l - .75]) { const m = K.mesh(new T.CylinderGeometry(.34, .34, .24, 8), K.mat(0x17181a), x + s * .82, y + .34, z + q); m.rotation.z = H2; }
    B(x - .9, y + .34, z - l, x + .9, y + (k ? 1 : .9), z + l, c); const h = k ? 2.05 : 1.45, a = k ? -l + .9 : -l + 1.3, b = k ? l - .1 : l - .9; B(x - .82, y + (k ? 1 : .9), z + a, x + .82, y + h - .1, z + b, 0x24323c); B(x - .8, y + h - .1, z + a + .08, x + .8, y + h, z + b - .08, c);
    for (const s of [-.55, .55]) { B(x + s - .14, y + .6, z - l - .02, x + s + .14, y + .74, z - l, 0xfff0c0); B(x + s - .14, y + .62, z + l, x + s + .14, y + .76, z + l + .02, 0xc02a22); }
    K.takista(x - .9, y - .5, z - l, x + .9, y + 1.5, z + l);
  }
  // the small ferry in the basin, from the water up (the sea is at world 0), its ramp to the quay
  function praam(K, far) {
    const v = -K.raam.y, x = 15.8, z0 = -66, z1 = -34, B = (x0, y0, a, x1, y1, b, c) => K.box(x0, v + y0, a, x1, v + y1, b, K.mat(c), false);
    B(x - 5, -1, z0 + 2.5, x + 5, 1.6, z1 - 2.5, 0x1f4f8a); B(x - 5.1, 1, z0 + 2.4, x + 5.1, 1.3, z1 - 2.4, 0xc23a30);
    for (const [a, b] of [[z0, z0 + 2.5], [z1 - 2.5, z1]]) B(x - 3.4, -1, a, x + 3.4, 1.6, b, 0x1f4f8a);
    B(x + 2.2, 1.6, z0 + 6, x + 4.8, 5, z1 - 9, 0xf2f3f4); B(x + 1.9, 5, z0 + 8, x + 5, 6.8, z0 + 14, 0xf2f3f4); B(x + 1.85, 5.6, z0 + 7.95, x + 5.05, 6.4, z0 + 14.05, 0x22343f); B(x + 2.8, 5, z1 - 14, x + 4, 7.2, z1 - 12, 0xc23a30);
    if (far) return;
    for (let z = z0 + 7; z < z1 - 11; z += 2.2) B(x + 2.16, 3, z, x + 2.2, 4.1, z + 1.4, 0x22343f);
    for (let z = z0 + 5; z < z1 - 3; z += 3) B(x - 4.95, 1.6, z, x - 4.85, 2.7, z + .1, 0xe8eaec); B(x - 4.95, 2.65, z0 + 5, x - 4.85, 2.75, z1 - 3, 0xe8eaec);
    B(x - 2.2, 1.5, z1 - .2, x + 2.2, 1.75, z1 + 6, 0x8a9096); K.takista(x - 5.2, v - 2, z0 - .2, x + 5.2, v + 8, z1 + 6.2);
  }
  function valis(K) {
    const A = abi(K), { B, CY, maa, silt, tegu } = A, G = () => K.G;
    praam(K);
    { const v = -K.raam.y, m = silt('KIHNU VIRVE', 8, 1.1, 10.7, v + .5, -50, -H2, { bg: '#1f4f8a', fg: '#ffffff' }); m.userData.kaugelt = 1; }
    K.uks(0, 4.8, 0, { to: 'oote', label: 'Mine ootesaali', y: 0, w: 1.3 });
    silt('MUNALAIU SADAM', 6.4, .75, 0, 3.3, 4.9, 0, { bg: '#1f4f8a' });
    // the queue of cars beside the quay road and the people waiting with bags
    { let i = 0; for (const x of [12.5, 16.5]) for (let z = -23; z < (x > 14 ? 6 : 22); z += 5.8) auto(K, A, x, z, VARV[i++ * 5 % 8], i % 4 == 1); }
    for (const [x, z] of [[11.6, -5.2], [17.8, 7]]) { const y = maa(x, z); B(x - .25, y, z - .15, x + .25, y + .55, z + .15, 0x7a4a2a); }
    const rahvas = [['memm Kihnust', 0x2a5a3a, 1, 72, ['mandril käisin, jahu toomas', 'körti ei pesta laupäeval', 'mootorratas ootab sadamas', 'kas sina oled see uus kaluri naine v']], ['turist', 0xf2a21a, 0, 34, ['kas Kihnus on wifi', 'ma tulin naisi vaatama. kultuuri!', 'kus see jalgratas rendile on']], ['kalur Jaak', 0x34506a, 0, 56, ['naine ütles, et toogu silku ei maksa', 'meri on täna märg', 'paat läheb, kui läheb']]];
    rahvas.forEach(([nimi, top, woman, age, jutt], i) => { const x = 9.3, z = -16 + i * 1.3; K.inimene({ x, z, y: maa(x, z), a: -H2 + (i - 1) * .4, nimi, jutt, look: { top, woman: !!woman, age, pants: 0x26282f } }); });
    // ticket prices board and the two boats
    { const x = 5, z = 9, y = maa(x, z); for (const s of [-1.2, 1.2]) B(x + s - .05, y - .2, z - .05, x + s + .05, y + 2.3, z + .05, 0x55595d, true); silt('PRAAM KIHNU\nPAAT MANILAIULE\ngraafik: kui tuul lubab', 2.6, 1.3, x, y + 1.7, z + .07, 0, { bg: '#ffffff', fg: '#1f3f7a' }); silt('ÄRA ROOLI\nRAMBI PEAL', 2.6, 1.3, x, y + 1.7, z - .07, PI, { bg: '#c23a30' });
      tegu('graafik', x, z + 1.2, 'Loe graafikut', ['graafik ütleb: kui tuul lubab', 'Kihnu paat seisab ja mõtleb', 'keegi on juurde kirjutanud "homme"'], { r: 1.6 });
      tegu('manilaid', x - 2.4, z + .4, 'Küsi Manilaiu paati', ['läks just. naine lehvitas', 'Manilaiul on 40 inimest ja nad kõik on paadis', 'paadimees magab, ära sega', 'ujuda saab ka, 2 kilomeetrit'], { r: 1.3, p: [10, 'ootasid Manilaiu paati'] }); }
    tegu('koputa', 14.5, -8, 'Koputa autoaknale', ['mees magab pudel süles', 'praam tuleb, kui mees ärkab', 'koer haugub tagaistmel', 'naine küsib, kas sul kaablid on'], { r: 1.6, fx: 'clank' });
    tegu('vaata', 3, -16, 'Vaata merd', ['meri, meri, siis Kihnu', 'kajakas tahab mu saia', 'tuul viis mütsi, mütsi polnudki'], { r: 2, p: [10, 'vaatasid Liivi lahte'] });
    { const x = -1, z = -20, y = maa(x, z); CY(x, y, z, .14, .17, .5, 0x26282b); CY(x, y + .5, z, .24, .24, .12, 0x26282b); K.ring(x, z, .25, y - .3, y + .6); tegu('poller', x, z + 1, 'Seo end pollari külge', ['nüüd ei vii tuul ära', 'sõlm läks iseendale', 'mõni hoiab kinni ja mõni istub peal'], { r: 1.2 }); }
  }
  function oote(K) {
    const A = abi(K), { B, silt, tegu } = A;
    B(-6.3, -.2, -4.5, 6.3, .02, 4.7, 0x8a8478); K.pind(-6.2, -4.4, 6.2, 4.6, .02); B(-6.3, 3.1, -4.5, 6.3, 3.2, 4.7, 0xe4e2da);
    const S = K.mat(0xd4dee2), h = 3.1; K.sein(-6.2, -4.4, 6.2, -4.4, { h, m: S }); K.sein(6.2, -4.4, 6.2, 4.6, { h, m: S }); K.sein(6.2, 4.6, -6.2, 4.6, { h, m: S }); K.sein(-6.2, 4.6, -6.2, -4.4, { h, m: S });
    B(-.65, 0, 4.46, .65, 2.15, 4.52, 0x3a4a5a); K.uks(0, 4.5, PI, { to: null, label: 'Mine välja', w: 1.3, y: 0 });
    for (const x of [-3.6, -1.2, 1.2, 3.6]) B(x - .9, 1, -4.33, x + .9, 2.4, -4.29, 0x7ab0d0);
    const pink = (x, z) => { B(x - 1.3, .4, z - .28, x + 1.3, .48, z + .28, 0x2c5aa8); B(x - 1.3, .48, z + .2, x + 1.3, 1, z + .28, 0x2c5aa8); for (const s of [-1.1, 1.1]) B(x + s - .05, 0, z - .2, x + s + .05, .4, z + .2, 0x55595d); K.takista(x - 1.3, 0, z - .28, x + 1.3, .9, z + .28); for (const s of [-.7, .7]) K.iste(x + s, z - .05, PI, { h: .48 }); };
    pink(-3.2, .6); pink(-3.2, 2.6);
    K.asi('automaat', 5.7, -1.4, -H2); silt('VÄLJUMISED\nKIHNU   kohe\nKIHNU   varsti\nMANILAID   läks', 2.4, 1.6, -6.1, 1.9, -1.8, H2, { bg: '#10304e', fg: '#ffd98a' });
    silt('PÄÄSTEVEST EI OLE\nKAASAVÕETAV SUVENIIR', 2.6, .8, 6.09, 2.1, 2.2, -H2, { bg: '#e86a1a' });
    for (const z of [2.6, 3.2, 3.8]) { const m = K.mesh(new T.TorusGeometry(.24, .08, 5, 12), K.mat(0xe86a1a), 6.05, 1.1, z); m.rotation.y = H2; }
    B(2, 0, -3, 4.6, 1.05, -2.3, 0x9a6a3a, true); B(1.9, 1.05, -3.05, 4.7, 1.12, -2.25, 0x5a4230); silt('PILETID', 1.6, .4, 3.3, .75, -2.27, 0, { bg: '#1f4f8a' });
    const m = K.inimene({ x: 3.3, z: -3.6, a: 0, look: { top: 0x1f4f8a, woman: true, age: 49 }, nimi: 'piletimüüja Ene', jutt: ['autokohad on kevadeni täis', 'jalgsi mahub alati', 'vahetusraha pole, on silk', 'praam on uks maja taga, mina pole praam'] });
    tegu('pilet', 3.3, -1.5, 'Küsi autopiletit', ['broneeri aasta ette', 'sinu romu loeme reisijaks', 'järjekord number 87, praegu on 3'], { y: 0, kes: () => m, p: [20, 'küsisid autopiletit, julge'] });
    tegu('kala', -5, -3.4, 'Nuusuta kalakasti', ['värske. oli', 'see kast sõidab Kihnust edasi-tagasi', 'silk vaatas mind'], { y: 0, p: [10, 'nuusutasid kala'] });
    B(-5.8, 0, -4.2, -4.6, .45, -3.6, 0x3a6a9a, true); for (let i = 0; i < 6; i++) B(-5.7 + i * .18, .45, -4.1, -5.6 + i * .18, .49, -3.7, 0xc8ccd0);
    tegu('supp', 4.9, -1.4, 'Osta automaadist kalasupp, 3 €', ['supp on leige ja soolane', 'masin ragises ja andis lusika', 'sees ujus terve kala'], { y: 0, hind: 3, fx: 'gulp', p: [15, 'sõid automaadist kalasuppi'] });
    K.inimene({ x: -2.5, z: .55, y: 0, a: PI, pose: 'istub', look: { top: 0x44546a, age: 70, beard: 1 }, nimi: 'vanaisa Mihkel', jutt: ['istun siin, kodus on naised', 'Kihnus sõidab külgkorviga vanaema, mitte mina', 'jää peal sai vanasti jalgsi'] });
    K.valgus(0, 2.8, 0, 0xfff0d8, 8, 12);
  }
  Koht({ id: 'munalaiu_sadam', nimi: 'Munalaiu sadam', x: -35075.2, z: 133702.9, a: 3.805, r: 75, kaugus: 420, etak: [5388925], jata: true, valis, kauge(K) { praam(K, true); }, sees: { oote: { h: 3.1, tee: oote } }, takso: [-35109, 133662, .12], tapp: [] });
}
