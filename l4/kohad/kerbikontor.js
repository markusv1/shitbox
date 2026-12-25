// Where Kerb works: the small architecture office "Kõvernurk" upstairs at Telliskivi 59, with a balcony for smoking. The house is the map's own, here are the door, the sign, the balcony and one room. Office and people are invented.
// Frame: middle of the long front, +z out to the yard. The room's floor is at Y. G.varu.kerbikontor = { K, Y, virn(list, moving), LIIK, KOHT } while the room stands; the missions are lood/kerbimaja.js and lood/maketitorn.js.
{
  const T = THREE, PI = Math.PI, H = PI / 2, X = -628.75, Z = -1448.35, A = 5.685, Y = 4.1, LO = '"Lilita One","Arial Black",sans-serif';
  const kiri = (g, t, x, y, n, c = '#17181a', w = 240, f = LO) => { g.font = `${n}px ${f}`; g.fillStyle = c; g.fillText(t, x, y, w); };
  const read = (l, n = 15, c = '#17181a') => (g, w, h) => l.forEach((t, i) => kiri(g, t, w / 2, h * (i + .6) / (l.length + .2), i ? n * .82 : n, i ? c : '#b0431f', w - 10, i ? 'Arial,sans-serif' : LO));
  const LEHED = {
    nimi: [300, 58, 'KÕVERNURK', '#17181a', '#f4f1e8'], loosung: [300, 30, 'täisnurk on arvamus', '#f4f1e8', '#17181a'], kerb: [120, 40, 'KERB\narhitekt (vist)', '#17181a', '#ffe39a'], aken: [150, 28, 'RÕDU. SUITS JAH', '#17181a', '#fff'],
    reegel: [120, 100, read(['BÜROO REEGLID', '1. must kampsun', '2. ütle "ruum"', '3. uks on kompromiss', '4. tuhk pole materjal'], 13), '#f4f1e8'], kohv: [120, 60, read(['KOHVIMASIN', 'ära puuduta hooba 3', 'keegi ei tea miks'], 13), '#ffe88a'],
    joonis: [200, 140, (g, w, h) => { g.strokeStyle = '#2f5f9a'; g.lineWidth = 2; g.strokeRect(24, 30, 90, 80); g.beginPath(); g.moveTo(24, 30); g.lineTo(80, 8); g.lineTo(114, 30); g.moveTo(130, 110); g.lineTo(178, 40); g.lineTo(150, 118); g.stroke(); kiri(g, 'FASSAAD (vist)', w / 2, 128, 13, '#2f5f9a'); kiri(g, 'uks: hiljem', 160, 20, 13, '#b0431f'); }, '#e8eef4'],
    auhind: [120, 90, read(['AUHIND', 'aasta julgeim sein', 'žürii ei leidnud', 'sissepääsu'], 13), '#e7d9a0'], mina: [170, 110, (g, w, h) => { g.fillStyle = '#cfd8c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#9a9488'; g.beginPath(); g.moveTo(40, 80); g.lineTo(62, 28); g.lineTo(130, 40); g.lineTo(122, 84); g.fill(); g.fillStyle = '#222'; g.fillRect(78, 52, 18, 30); kiri(g, 'SISSE VÕIB', w / 2, 98, 15, '#b0431f'); }, '#fff']
  };
  // what the models are made of: half width along the table, height, colour
  const LIIK = { kast: { w: .52, h: .2, c: 0x6b4a22, n: 'õllekast' }, pakk: { w: .34, h: .13, c: 0xe9e6dc, n: 'suitsupakk' }, kohuke: { w: .4, h: .085, c: 0x4a2a1c, n: 'kohuke' }, tikud: { w: .26, h: .08, c: 0xd8a63a, n: 'tikutoos' } };
  const LAUD = [0, -4.6];
  function valis(K) {
    const silt = World.kontorAbi.pildid(K, { nimi: LEHED.nimi, loosung: LEHED.loosung }, 512), t = K.mat(0x17181a), v = K.mat(0x8f969c);
    K.box(-6.1, 2.55, .02, -3.9, 2.68, 1, t, false); K.box(-5.75, 0, .02, -4.25, 2.45, .14, t, false); K.box(-5.6, .06, .14, -4.4, 2.3, .17, K.mat(0xb0431f), false); K.box(-4.62, 1, .17, -4.55, 1.3, .24, v, false);
    silt('nimi', -5, 3.15, .2, 3.2); silt('loosung', -5, 2.82, .2, 2.2);
    // the balcony, ash on the floor of it and butts under it
    K.box(2.9, Y - .18, 0, 7.6, Y - .04, 1.5, t, false); for (const x of [2.93, 5.25, 7.57]) K.box(x - .03, Y, 1.44, x + .03, Y + 1.05, 1.5, v, false); K.box(2.9, Y + 1, 1.42, 7.6, Y + 1.07, 1.5, v, false); for (const x of [2.93, 7.57]) K.box(x - .03, Y + 1, 0, x + .03, Y + 1.07, 1.44, v, false);
    for (let i = 0; i < 24; i++) K.box(3.4 + K.rnd() * 4, .004, .3 + K.rnd() * 1.6, 3.4 + K.rnd() * 4 + .07, .02, .35 + K.rnd() * 1.6, K.mat(i % 3 ? 0xdad5c8 : 0xc8893a), false);
    K.uks(-5, .4, 0, { to: 'buroo', label: 'Mine Kõvernurka', w: 1.3 });
  }
  function buroo(K) {
    const G = K.G, silt = World.kontorAbi.pildid(K, LEHED), y = Y, h = 3, M = K.mat, x0 = -9.2, x1 = 9.2, z0 = -8.8, z1 = -.3, w = M(0xebe8e0), t = M(0x17181a), puit = M(0xb98f58), valge = M(0xf6f4ee), tuhk = M(0x8d8a84), W3 = (a, b, c, d, o = {}) => K.sein(a, b, c, d, { h, y, m: w, ...o }), asi = (n, x, z, a = 0, o = {}) => K.asi(n, x, z, a, { ...o, y: y + (o.y || 0) }), b = (a, c, d, e, f, g, m, s) => K.box(a, y + c, d, e, y + f, g, m, s);
    K.pind(x0, z0, x1, z1, y); K.box(x0 - .1, y - .25, z0 - .1, x1 + .1, y, z1, M(0x8a7256), false); K.box(x0 - .1, y + h, z0 - .1, x1 + .1, y + h + .1, z1 + .1, valge);
    K.sein(x0, z1, x1, z1, { h, y, m: w, piit: t, uks: [[14.4, 1.4, 2.3]], aken: [[2.4, 2, .8, 2.5], [7.2, 2.6, .8, 2.5], [10.4, 2.2, .8, 2.5], [17, 1.6, .8, 2.5]] }); W3(x0, z1, x0, z0); W3(x1, z1, x1, z0); W3(x0, z0, x1, z0);
    // out on the balcony
    K.pind(2.9, z1, 7.6, 1.5, y); b(2.9, -.2, z1, 7.6, 0, 1.5, t, false); for (const x of [2.93, 7.57]) b(x - .04, 0, .1, x + .04, 1.07, 1.5, t); b(2.9, 0, 1.44, 7.6, 1.07, 1.5, t); silt('aken', 5.2, y + 2.55, z1 - .12, 1.4, 0, PI);
    b(3.2, 0, .9, 3.6, .5, 1.3, puit); K.mesh(K.cyl(.14, .1, .12, 10), M(0x55585e), 3.4, y + .56, 1.1); for (let i = 0; i < 40; i++) { const x = 3 + K.rnd() * 4.4, z = K.rnd() * 1.3; b(x, .002, z, x + .09, .02, z + .025, M(i % 3 ? 0xf2efe6 : 0xc8893a), false); }
    // drawing tables: a slanted board with a drawing, a lamp, a stool
    for (const [x, z] of [[-6.6, -1.6], [-3.4, -1.6], [-.2, -1.6]]) { b(x - .7, 0, z - .3, x - .62, .85, z + .3, t); b(x + .62, 0, z - .3, x + .7, .85, z + .3, t); const l = K.mesh(new T.BoxGeometry(1.6, .05, .9), valge, x, y + 1, z); l.rotation.x = .38; silt('joonis', x, y + 1.04, z, 1, .7, 0, -H + .38); b(x + .6, .9, z - .42, x + .64, 1.55, z - .38, t, false); K.mesh(K.cyl(.05, .12, .14, 10), M(0xb0431f), x + .52, y + 1.55, z - .28); asi('tool', x, z - 1, 0); }
    // houses of card on a shelf along the back wall
    b(-6.2, .85, -8.75, 2.2, .9, -8.1, puit); for (let x = -6, i = 0; x < 1.8; x += .95, i++) { const hh = .2 + K.rnd() * .45, wd = .25 + K.rnd() * .35, c = M([0xf6f4ee, 0xd8cdb4, 0xb0b6ba][i % 3]); b(x, .9, -8.6, x + wd, .9 + hh, -8.28, c, false); const r = K.mesh(new T.ConeGeometry(wd * .72, .18, 4), M(i % 2 ? 0xb0431f : 0x3a3d42), x + wd / 2, y + .99 + hh, -8.44); r.rotation.y = PI / 4; r.rotation.z = (K.rnd() - .5) * .3; }
    for (const x of [-6.1, -2, 2.1]) b(x - .05, 0, -8.7, x + .05, .85, -8.15, t); silt('mina', -2, y + 2.1, -8.73, 1.5); silt('auhind', .6, y + 2.05, -8.73, .8); silt('reegel', -4.6, y + 2.05, -8.73, .9); silt('nimi', -7.3, y + 2.35, -8.73, 2);
    // the table of the models in the middle
    const [lx, lz] = LAUD; b(lx - 1.1, .76, lz - .55, lx + 1.1, .84, lz + .55, puit); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b(lx + sx * 1 - .05, 0, lz + sz * .46 - .05, lx + sx * 1 + .05, .76, lz + sz * .46 + .05, t);
    b(lx - .9, .84, lz - .45, lx + .9, .852, lz + .45, M(0x6f8a4a), false); for (const [a, c] of [[-.82, -.3], [.8, -.35], [.84, .3]]) { b(lx + a - .02, .85, lz + c - .02, lx + a + .02, .93, lz + c + .02, M(0x6a4a2a), false); K.mesh(K.sph(.075, 6, 5), M(0x3f7a3a), lx + a, y + .98, lz + c); }
    // the plotter and the long paper that nobody stopped
    b(-8.9, .55, -7.9, -8.1, 1.05, -6.1, M(0xc9ccd0)); b(-8.85, 1.05, -7.8, -8.3, 1.16, -6.2, t, false); for (const z of [-7.7, -6.3]) b(-8.7, 0, z - .06, -8.5, .55, z + .06, t); b(-8.1, .66, -7.6, -7.5, .67, -6.4, valge, false); b(-7.52, .01, -7.6, -7.5, .66, -6.4, valge, false); b(-7.5, .006, -7.6, -5.9, .016, -6.4, valge, false);
    // the coffee machine nobody understands
    b(-9.15, 0, -4.6, -8.4, .9, -3.2, puit); b(-9, .9, -4.3, -8.5, 1.55, -3.5, M(0xc7ccd2)); for (let i = 0; i < 4; i++) { const z = -4.2 + i * .2; const l = K.mesh(K.cyl(.02, .02, .3, 6), t, -8.42, y + 1.45 + (i % 2) * .16, z); l.rotation.z = -.7 - i * .2; K.mesh(K.sph(.045, 7, 6), M([0xb0431f, 0x17181a, 0x2f7a3f, 0xe8c52e][i]), -8.31, y + 1.55 + (i % 2) * .16, z); } for (const z of [-4.05, -3.75]) { K.mesh(K.cyl(.09, .09, .05, 12), valge, -8.48, y + 1.25, z).rotation.z = H; K.mesh(K.cyl(.03, .03, .16, 8), M(0x55585e), -8.45, y + 1.02, z); } K.mesh(K.cyl(.02, .02, .8, 6), M(0xc8893a), -8.75, y + 1.9, -3.7).rotation.x = .5; silt('kohv', -9.14, y + 2.2, -3.9, .8, 0, H);
    // Kerb's desk under ash
    b(6, .72, -7.6, 8.4, .78, -6.4, puit); for (const x of [6.1, 8.3]) b(x - .05, 0, -7.5, x + .05, .72, -6.5, t); for (const [a, c, r, hh] of [[6.6, -7.1, .45, .3], [7.5, -7, .55, .42], [8, -6.8, .3, .22], [7, -6.7, .28, .14]]) { const k = K.mesh(new T.ConeGeometry(r, hh, 9), tuhk, a, y + .78 + hh / 2, c); k.rotation.y = a * 3; } for (let i = 0; i < 60; i++) { const a = 6 + K.rnd() * 2.6, c = -7.7 + K.rnd() * 1.5, on = a < 8.4 && c < -6.4 ? .79 : .006; const s = K.mesh(K.cyl(.014, .014, .09, 5), M(i % 3 ? 0xf2efe6 : 0xc8893a), a, y + on + K.rnd() * (on > .1 ? .1 : 0), c); s.rotation.z = H; s.rotation.y = K.rnd() * 6; }
    b(7.9, .78, -7.5, 8.3, 1.2, -7.42, t, false); asi('kontoritool', 7.2, -5.8, PI, { v: 1 }); silt('kerb', 7.2, y + 1.9, -8.73, 1);
    asi('kylmik', 4.6, -8.3, 0); asi('laud_ymar', -5.6, -5, 0); asi('tool', -6.6, -5, H); asi('tool', -4.6, -5, -H); asi('nagi', -3.2, -8.2, 0); for (let i = 0; i < 3; i++) { const x = -3.45 + i * .25; b(x, .75, -8.25, x + .2, 1.55, -8.05, t, false); b(x + .05, 1.55, -8.2, x + .15, 1.68, -8.1, t, false); }
    asi('lill', 8.6, -1, 0, { v: 0 }); asi('lill', -8.6, -1, 0, { v: 2 }); asi('diivan', 8.5, -3.6, -H, { w: 1.9, v: 0 });
    if (G.S.tehtud?.kerbimaja) silt('mina', 2.9, y + 2.1, -8.73, 1.1);
    const I = (x, z, a, nimi, jutt, look, pose) => K.inimene({ x, z, a, y, nimi, jutt, look, pose }), must = 0x141416;
    I(-6.6, -3.1, 0, 'büroojuht Marta-Liis', ['kus Kerb on. rõdul. muidugi', 'me ei joonista maju, me küsime neilt küsimusi', 'must kampsun on tööriided ja matuseriided', 'tähtaeg on eile, klient on täna'], { woman: 1, naine: 1, hair: 0x2a1c14, hairStyle: 'lyhike', top: must, age: 46, prillid: 1 }, 'tootab'); I(-.2, -3.1, 0, 'joonestaja Priit-Oskar', ['ma joonistan seda treppi märtsist', 'plotter trükkis juba kilomeetri', 'sein on lihtsalt põrand mis julges', 'kohvi ei saa, hoob kolm'], { hair: 0x8a6a3a, top: must, age: 29, prillid: 1 }, 'tootab');
    let n = 0; const kord = l => l[n++ % l.length]; K.tegu({ id: 'kohvimasin', x: -7.8, z: -3.9, y, r: 1.2, label: 'Proovi kohvimasinat', fn: () => { G.fx('clank'); G.add(10, kord(['tõmbasid hooba. tuli auru ja arve', 'masin ütles "kalibreerin" itaalia keeles', 'sai tilk. üks. väga hea tilk', 'hoob kolm. tuled kustusid kogu majas', 'masin tegi piimavahu. ilma piimata'])); } });
    K.tegu({ id: 'joonista', x: -3.4, z: -2.8, y, r: 1.1, label: 'Joonista üks joon', fn: () => G.add(10, kord(['joon tuli kõver. büroo stiil', 'joonistasid ukse. Marta-Liis kustutas ära', 'see on nüüd kandev sein', 'joonistasid tissid. need läksid konkursile'])) });
    K.tegu({ id: 'plotter', x: -7.2, z: -7, y, r: 1.2, label: 'Vajuta plotterit', fn: () => { G.fx('open'); G.add(5, kord(['plotter trükkis veel 40 meetrit', 'paberilt tuli Kerbi nägu 1:1', 'trükkis: PAPER JAM. suurelt. ilusas kirjas'])); } });
    K.tegu({ id: 'tuhk', x: 6.2, z: -5.9, y, r: 1.2, label: 'Puhu Kerbi laualt tuhka', fn: () => { G.fx('karje'); G.puff(G.V(...(([a, c]) => [a, K.G.tuba.y + y + 1, c])(G.W.linna(G.tuba, 7.2, -6.9))), 24, 0x9a968e, { sp: 1.6, up: 1.4, g: 2 }); G.add(10, kord(['all oli teine tuhk', 'leidsid 2019. aasta projekti. see oli ka tuhk', 'köhisid nagu vana ahi'])); } });
    G.varu.jook?.riiul?.(K, { x: 8.7, y: y + .9, z: -5.4, a: -H, mis: ['beer', 'longero'], n: 4 });
    for (const x of [-4.6, 4.6]) K.valgus(x, y + 2.7, -4.5, 0xfff2dc, 7, 15);
    // the model on the table: what lies on it is drawn anew when the list changes
    const g = new T.Group(); g.position.set(lx, y + .852, lz); K.g.add(g); K.lahti(g); const mats = {}, mt = c => mats[c] ||= new T.MeshLambertMaterial({ color: c }), box = (p, sx, sy, sz, c, x, yy, z) => { const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), mt(c)); m.position.set(x, yy, z); p.add(m); return m; };
    let vana = '';
    function tykk(p, k, x, h0) { const L = LIIK[k], q = new T.Group(); q.position.set(x, h0, 0); p.add(q); box(q, L.w, L.h - .008, L.w * .72, L.c, 0, L.h / 2, 0); if (k == 'kast') { for (const s of [-1, 1]) box(q, L.w * .9, L.h * .34, .006, 0x241708, 0, L.h * .5, s * L.w * .362); for (let i = -1; i < 2; i++) box(q, .06, .09, .06, 0x2f6b3a, i * .14, L.h + .02, 0); } else if (k == 'pakk') box(q, L.w + .004, L.h * .4, L.w * .72 + .004, 0xc22a1e, 0, L.h * .7, 0); else if (k == 'kohuke') box(q, L.w * .4, L.h, L.w * .73, 0xf2d24a, 0, L.h / 2, 0); else box(q, L.w * .7, .006, L.w * .5, 0x1f3f7a, 0, L.h, 0); return q; }
    // list: [[kind, x]] from the bottom; move: [kind, x] of the piece over it (only slid while the rest is the same); burns: how many
    let lendab = null;
    function virn(list = [], move = null, augud = 0) { const key = JSON.stringify([list, move?.[0], augud]); if (key != vana) { vana = key; for (const c of [...g.children]) { g.remove(c); c.traverse(o => o.geometry?.dispose()); } let hh = 0; const tipp = []; for (const [k, x] of list) { tykk(g, k, x, hh); tipp.push([x, hh, LIIK[k]]); hh += LIIK[k].h; } lendab = move && tykk(g, move[0], move[1], hh + .16); for (let i = 0; i < augud && tipp.length; i++) { const [x, at, L] = tipp[[0, 2, 4][i] % tipp.length], s = [-.3, .28, 0][i] * L.w, z = L.w * .36 + .006; box(g, .09, .07, .008, 0x0c0a08, x + s, at + L.h * .5, z); box(g, .045, .035, .01, 0xe8641e, x + s, at + L.h * .5, z); } } if (lendab && move) lendab.position.x = move[1]; }
    K.tick(() => { if (!G.S.lugu) virn(G.S.kerb?.maja || [], null, G.S.kerb?.augud || 0); });
    K.uks(-5, -.35, PI, { to: null, label: 'Mine õue', w: 1.3, y });
    // does the pile stay up: everything above each piece must have its weight over that piece
    const seisab = l => l.every((q, i) => !i || Math.abs(l.slice(i).reduce((s, p) => s + p[1], 0) / (l.length - i) - l[i - 1][1]) <= LIIK[l[i - 1][0]].w / 2);
    G.varu.kerbikontor = { K, Y: y, virn, seisab, LIIK, LAUD };
  }
  Koht({ id: 'kerbikontor', nimi: 'Kõvernurk, Kerbi töö', x: X, z: Z, a: A, r: 11, kaugus: 220, etak: [], jata: true, valis, sees: { buroo: { valis: true, auk: false, valgus: { taevas: 0xffffff, maa: 0xcfc6b4, jou: 2.3 }, tee: buroo } }, takso: [-636.3, -1446.4, 2.5], tapp: ['kerb', 'kõvernurk', 'arhitekt'] });
}
