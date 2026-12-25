// Türi, the spring capital: the flower fair on the central green by Paide street, four striped stalls, flower beds round the paths, a tulip as tall as a house, an empty bed to plant what you buy. Frame: the middle of the fair, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  let PILT;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 8, 6).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    const silt = (i, w, h, x, y, z, a = 0) => {
      PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    // triangles as one geometry
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const SILT = [['TÜRI LILLELAAT', '#2a6a3a', '#fff4b0'], ['KEVADPEALINN', '#f0ead0', '#c8307a'], ['TULBID', '#f0e8d0', '#a82a20'], ['PELARGOONID', '#f0e8d0', '#a82a20'], ['TOMATITAIMED', '#f0e8d0', '#2a5a2a'], ['KAKTUSED JA MUU', '#f0e8d0', '#2a5a2a'], ['SINU PEENAR', '#8a6a40', '#f8f0d8'], ['ÄRA TALLA', '#8a6a40', '#f8f0d8']];
  const MU = 0x4a3020, RO = 0x3f7a30, PU = 0x8a6238, TU = 0x3a2a1c, VA = 0xf4f0e4, KI = 0x9a968c;
  const VARV = [0xd83830, 0xf0c020, 0xc8307a, 0x8a4ac8, 0xf0f0e8, 0xf07820];
  function valis(K) {
    const { G, maa, box, cyl, kera, say, punkt, jutt, heli, silt } = abi(K);
    const lill = (x, y, z, col, h = .28) => { cyl(RO, x, y, z, .015, .015, h, 4); K.mesh(new T.ConeGeometry(.07, .12, 5).rotateX(PI), K.mat(col), x, y + h + .04, z); };
    const peenar = (x, z, w, d, col) => { const h = maa(x, z); box(KI, x - w / 2 - .1, h - .3, z - d / 2 - .1, x + w / 2 + .1, h + .1, z + d / 2 + .1); box(MU, x - w / 2, h + .1, z - d / 2, x + w / 2, h + .16, z + d / 2); if (col === null) return h; for (let i = 0; i < Math.round(w / .42); i++) for (let j = 0; j < Math.round(d / .42); j++) lill(x - w / 2 + .25 + i * .42, h + .16, z - d / 2 + .25 + j * .42, col ?? VARV[(i + j) % 6], .2 + (i * 3 + j) % 3 * .06); return h; };
    peenar(-14, -3, 4.2, 1.7, VARV[0]); peenar(-8, 8, 4.2, 1.7, VARV[1]); peenar(3, 9, 3.4, 1.7, VARV[2]); peenar(14, -4, 3, 3); peenar(-16, 6, 2.6, 2.6, VARV[3]);
    // the four stalls, open to the south
    const MYYJA = [['Õie', 'TULBID', ['tulp on kevade õlu', 'kollane on rõõm, punane on kallis', 'ämbrist võtad, ämbrisse tagasi ei pane'], { top: 0x3f6a4a, hair: 0xd8d8d8, age: 66, female: 1 }], ['Kalle', 'PELARGOONID', ['pelargoon kannatab kõike, ka sind', 'aknalauale käib, autosse ka', 'kasta, aga ära uputa'], { top: 0x35507a, hair: 0x6a6a6a, age: 57 }], ['Tiiu', 'TOMATITAIMED', ['tomat tahab juttu. räägi temaga', 'juulis tuled tänama', 'see on härjasüda, mitte härg'], { top: 0x8a3a4a, hair: 0x6a3a1a, age: 48, female: 1 }], ['onu Sass', 'KAKTUSED JA MUU', ['kaktust ei pea kastma. ideaalne sulle', 'aiapäkapikk on allahindluses', 'lill närtsib, kaktus mäletab'], { top: 0x5a5a3a, hair: 0x9a9a9a, age: 72 }]];
    const TAIM = [['tulbi', 2, VARV[0]], ['pelargooni', 3, VARV[2]], ['tomatitaime', 2, 0xd83830], ['kaktuse', 4, 0x3a8a4a]];
    MYYJA.forEach(([nimi, , jt, look], i) => {
      const x = -10.5 + i * 6.4, z = -9, h = maa(x, z);
      box(PU, x - 1.9, h - .3, z + .5, x + 1.9, h + .9, z + 1, true); box(VA, x - 2, h + .9, z + .45, x + 2, h + .97, z + 1.1); for (const u of [-1.9, 1.8]) for (const v of [-1.2, .9]) box(TU, x + u, h - .3, z + v, x + u + .1, h + 2.4, z + v + .1);
      for (let k = 0; k < 8; k++) box(k % 2 ? VA : [0xd83830, 0x2a7a4a, 0xc86a20, 0x2a5a9a][i], x - 2.1 + k * .525, h + 2.4, z - 1.4, x - 2.1 + (k + 1) * .525, h + 2.55, z + 1.4);
      silt(2 + i, 3.4, .42, x, h + 2.25, z + 1.42);
      for (let k = 0; k < 7; k++) { const px = x - 1.6 + k * .53; cyl(0xb8663a, px, h + .97, z + .75, .1, .14, .2, 8); if (i == 3) { cyl(0x3a8a4a, px, h + 1.17, z + .75, .08, .07, .16 + k % 3 * .08, 6); if (k % 2) kera(VARV[2], px, h + 1.36 + k % 3 * .08, z + .75, .04); } else if (i == 2) { kera(RO, px, h + 1.3, z + .75, .13, 1, 1.3, 1); kera(0xd83830, px + .08, h + 1.26, z + .85, .045); } else { kera(RO, px, h + 1.22, z + .75, .09); lill(px, h + 1.17, z + .75, i ? VARV[[2, 0, 4][k % 3]] : VARV[k % 3], .22); } }
      for (let k = 0; k < 4; k++) cyl(0x80888c, x - 1.4 + k * .9, h - .1, z + 1.45 - .1, .2, .24, .4, 8);
      const m = K.inimene({ x, z: z - .1, y: h, a: 0, nimi: (i == 3 ? '' : 'aednik ') + nimi, jutt: jt, look });
      const [mis, hind] = TAIM[i];
      K.tegu({ id: 'ost' + i, x, z: z + 2.3, y: maa(x, z + 2.3), r: 1.4, label: `Osta ${mis} (${hind} €)`, fn: () => { const g = G(); if (K.o.taim !== undefined && K.o.taim !== null) return say('enne istuta see ära', m); if (!g.maksa?.(hind)) return say('lill ootab raha', m); K.o.taim = i; heli('klirin'); say(['palun, ära istu peale', 'hoia püsti, ta on tundlik', 'viska vett ka, tasuta', 'ettevaatust, torgib'][i], m); punkt('ost' + i, 30, 'ostsid Türi laadalt ' + mis); } });
    });
    // the gate with the name of the fair
    for (const x of [-4.2, 4.2]) { const h = maa(x, -3.5); cyl(PU, x, h - .3, -3.5, .12, .1, 3.9, 8); K.ring(x, -3.5, .15, h - .3, h + 3.6); for (let k = 0; k < 8; k++) kera(VARV[k % 6], x + (k % 2 ? .14 : -.14), h + .6 + k * .36, -3.4, .1); }
    { const h = maa(0, -3.5); box(0x2a6a3a, -4.3, h + 3.1, -3.56, 4.3, h + 3.75, -3.44); silt(0, 8.2, .6, 0, h + 3.42, -3.43); silt(0, 8.2, .6, 0, h + 3.42, -3.57, PI); }
    // the tulip as tall as a house
    { const x = 9, z = 5, h = maa(x, z); cyl(RO, x, h - .3, z, .16, .12, 3.4, 8); for (const s of [-1, 1]) kera(RO, x + s * .5, h + 1.1, z, .6, .9, 1.5, .18).rotation.z = -s * .6; cyl(0xd83830, x, h + 3, z, .35, .75, .5, 8); cyl(0xd83830, x, h + 3.5, z, .75, .62, .7, 8); for (let k = 0; k < 4; k++) { const a = k * H2 + .4; K.mesh(new T.ConeGeometry(.3, .7, 4), K.mat(0xc02a28), x + Math.sin(a) * .36, h + 4.5, z + Math.cos(a) * .36); } K.ring(x, z, .3, h - .3, h + 3);
      silt(1, 2.2, .34, x, h + .7, z + .22); K.tegu({ id: 'tulp', x, z: z + 1.6, y: maa(x, z + 1.6), r: 1.4, label: 'Nuusuta hiidtulpi', fn: () => { heli('sammud'); say(K.pick(['lõhnab nagu värv', 'ei ulata. ta on kolm meetrit', 'kevad on ametlik']) ); punkt('tulp', 20, 'nuusutasid Türi suurimat tulpi'); } }); }
    // your own bed: what was bought gets planted here
    { const x = -1, z = 3.5, h = peenar(x, z, 3.6, 1.4, null); box(TU, x + 2.1, h - .3, z - .04, x + 2.18, h + .8, z + .04); silt(6, 1.3, .2, x + 2.14, h + .85, z + .05);
      const kohad = [-1.5, -.9, -.3, .3, .9, 1.5].map(u => { const g = new T.Group(); g.position.set(x + u, h + .16, z); K.g.add(g); K.lahti(g); return g; });
      const taim = (g, i) => { g.clear(); const vars = new T.Mesh(new T.CylinderGeometry(.025, .025, .34, 5), K.mat(i == 3 ? 0x3a8a4a : RO)); vars.position.y = .17; const oie = new T.Mesh(i == 3 ? new T.CylinderGeometry(.09, .09, .22, 6) : new T.SphereGeometry(.13, 7, 5), K.mat(TAIM[i][2])); oie.position.y = .4; g.add(vars, oie); };
      let seis = ''; K.tick(() => { const s = String(K.o.aed || ''); if (s == seis) return; seis = s; (K.o.aed || []).forEach((i, k) => taim(kohad[k], i)); });
      K.tegu({ id: 'istuta', x, z: z + 1.5, y: maa(x, z + 1.5), r: 1.4, label: 'Istuta peenrasse', fn: () => { const o = K.o, i = o.taim; if (i === undefined || i === null) return say('pole midagi istutada. mine laadale'); const l = o.aed || []; o.aed = l.length >= 6 ? [i] : [...l, i]; if (l.length >= 6) kohad.forEach(g => g.clear()); o.taim = null; heli('sammud'); say(K.pick(['mulda küünte alla', 'kasva, sõber', 'emale pilt teha'])); if (o.aed.length == 1) punkt('aed1', 50, 'istutasid Türile lille'); if (o.aed.length == 6) punkt('aed6', 150, 'istutasid peenra täis'); } }); }
    // watering, a bench, the jury
    { const x = -11, z = 2, h = maa(x, z); cyl(0x3a6a9a, x, h, z, .22, .2, .36, 10); K.mesh(new T.CylinderGeometry(.03, .05, .4, 6), K.mat(0x3a6a9a), x + .33, h + .3, z).rotation.z = -.9; K.mesh(new T.TorusGeometry(.14, .025, 4, 10, PI), K.mat(0x3a6a9a), x, h + .36, z);
      K.tegu({ id: 'kasta', x, z: z + .9, y: maa(x, z + .9), r: 1.3, label: 'Kasta lilli', fn: () => { heli('tilk'); say(K.pick(['solinal', 'lilled ütlesid aitäh. vist', 'pool läks kingadesse'])); punkt('kasta', 30, 'kastsid linna lilli'); } }); }
    for (const [x, z] of [[-6, 1], [5.5, 1]]) { const h = maa(x, z); box(PU, x - 1.1, h + .42, z - .22, x + 1.1, h + .5, z + .22); box(PU, x - 1.1, h + .6, z - .3, x + 1.1, h + 1, z - .22); for (const u of [-1, .9]) box(TU, x + u, h - .3, z - .18, x + u + .1, h + .42, z + .18); K.takista(x - 1.1, h - .3, z - .3, x + 1.1, h + .46, z + .22); K.iste(x, z, 0, { h: .5, y: h }); }
    const zyrii = K.inimene({ x: 2, z: -1.5, y: maa(2, -1.5), a: .2, nimi: 'kevadezürii Ebe', jutt: ['Türi on kevadpealinn, ära vaidle', 'sinu peenar on veel tühi', 'hindame õisi, mitte su jalanõusid', 'sügisel oleme lihtsalt Türi'], look: { top: 0xc8307a, hair: 0xf0d060, age: 39, female: 1 } });
    K.tegu({ id: 'hinnang', x: 2, z: -.2, y: maa(2, -.2), r: 1.1, taga: 1, label: 'Küsi hinnangut', fn: () => { const n = (K.o.aed || []).length; say(n >= 6 ? 'KÜMME PUNKTI' : n ? n + ' lille. tubli, aga vähe' : 'null lille, null punkti', zyrii); } });
  }
  Koht({
    id: 'tyri_keskus', nimi: 'Türi keskväljak', x: 40606, z: 68345, a: 0, r: 26, kaugus: 250, etak: [], jata: true, takso: [40564.2, 68343.2, 1.53],
    valis, tapp: []
  });
}
