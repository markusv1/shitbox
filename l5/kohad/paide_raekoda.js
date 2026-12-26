// Paide raekoda on the north side of the old square side: a pale yellow two-floor house of about 1920 in late art nouveau, high hipped roof, a middle bay with a curved gable, the flag over the door; inside the waiting room where one asks for a paper, and the mayor's study. Frame: the middle of the house, +z out to Keskväljak.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const abi = (K, SILT) => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 7, 5).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const loe = k => K.o[k] = (K.o[k] || 0) + 1;
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = loe('n_' + id); say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    let pilt;
    const silt = (i, w, h, x, y, z, a = 0) => {
      pilt ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 448 - i * 64) / 512);
      const m = K.mesh(q, pilt, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, A, B, C); tri(l, A, C, D); tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, loe, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const KO = 0xe2c878, VA = 0xf4efe0, PA = 0x8d897e, KA = 0x7a3a2c, TU = 0x3a2416, PU = 0x8a5a30, RO = 0x2f5a3a, SI = 0x1d63b0;
  const SILT = [['PAIDE LINNAVALITSUS', '#2a2a30', '#f0e8d0'], ['1  PABERID', '#f4f0e4', '#1a1a20'], ['2  TEMPLID', '#f4f0e4', '#1a1a20'], ['LINNAPEA', '#3a2416', '#f0dca0'], ['OOTA OMA JÄRJEKORDA', '#c8282a', '#ffffff'], ['PAIDE ON KESKEL', '#f0e8d0', '#3a2418']];
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, silt, aken, tahud, katus, uks2 } = abi(K, SILT), H = 8.6;
    box(KO, -13.9, -2, -6.8, 13.9, H, 6.8, true); box(PA, -13.98, -2, -6.88, 13.98, 1, 6.88); box(VA, -14, 4.5, -6.9, 14, 4.7, 6.9); box(VA, -14.15, H - .3, -7.05, 14.15, H, 7.05);
    katus(-13.9, -6.8, 13.9, 6.8, H, 5.2, KA, KO, true, 6, .5);
    // the middle bay with its curved gable
    box(KO, -4, -2, 6.8, 4, H, 7.3, true); box(PA, -4.08, -2, 6.8, 4.08, 1, 7.38); box(VA, -4.1, 4.5, 6.8, 4.1, 4.7, 7.42); box(VA, -4.25, H - .3, 6.8, 4.25, H, 7.5);
    { const l = [[-4, H], [-3.4, H + 1.3], [-2, H + 1.8], [-1.3, H + 2.9], [0, H + 3.3], [1.3, H + 2.9], [2, H + 1.8], [3.4, H + 1.3], [4, H]], p = [], b = [];
      for (let i = 0; i < l.length - 1; i++) { const [ax, ay] = l[i], [bx, by] = l[i + 1]; p.push(0, H, 7.3, bx, by, 7.3, ax, ay, 7.3); b.push(0, H, 6.9, ax, ay, 6.9, bx, by, 6.9); p.push(ax, ay, 7.3, bx, by, 7.3, bx, by, 6.9, ax, ay, 7.3, bx, by, 6.9, ax, ay, 6.9); }
      tahud(KO, p); tahud(KO, b); for (let i = 0; i < l.length - 1; i++) { const [ax, ay] = l[i], [bx, by] = l[i + 1], m = K.mesh(new T.BoxGeometry(Math.hypot(bx - ax, by - ay) + .1, .14, .55), K.mat(VA), (ax + bx) / 2, (ay + by) / 2 + .03, 7.1); m.rotation.z = Math.atan2(by - ay, bx - ax); }
      cyl(VA, 0, H + 1.5, 7.31, .6, .6, .05, 14, H2); cyl(0x2a3a48, 0, H + 1.5, 7.35, .45, .45, .05, 14, H2); }
    for (const y of [2.5, 6.4]) { for (const x of [-12, -9.2, -6.4, 6.4, 9.2, 12]) aken(x, y, 6.8, 0, 1.4, y > 4 ? 2.2 : 1.9); for (const x of [-12, -8, -4, 0, 4, 8, 12]) aken(x, y, -6.8, PI, 1.3, 1.9); for (const x of [-13.9, 13.9]) for (const z of [-3.4, 0, 3.4]) aken(x, y, z, x < 0 ? -H2 : H2, 1.3, 1.9); }
    for (const x of [-2.4, 0, 2.4]) aken(x, 6.4, 7.3, 0, 1.5, 2.5); for (const x of [-2.7, 2.7]) aken(x, 2.5, 7.3, 0, 1.2, 1.9);
    for (const x of [-8, 7.5]) { box(0x9a5a44, x, H + 2, -.4, x + .8, H + 5.8, .4); box(TU, x - .06, H + 5.8, -.46, x + .86, H + 5.95, .46); }
    // door, steps, sign, flag
    const h = maa(0, 8.4);
    uks2(0, 7.3, 0, 2, 3, TU, h); box(PA, -2, h - .6, 7.3, 2, h + .1, 8.2); silt(0, 4.6, .55, 0, h + 3.65, 7.45);
    cyl(PA, 0, h + 4.1, 7.5, .04, .04, 2.2, 5, .9); { const zz = 8.9, yy = h + 4.7; box(SI, -.02, yy + .5, 7.8, .02, yy + .9, zz + .3); box(0x14141a, -.02, yy + .1, 7.8, .02, yy + .5, zz + .3); box(VA, -.02, yy - .3, 7.8, .02, yy + .1, zz + .3); }
    // bench, bin, a flower tub and an old man
    { const x = -7, z = 8.3, y = maa(x, z); box(PU, x - 1.1, y + .42, z - .22, x + 1.1, y + .5, z + .22); for (const u of [-1, .9]) box(TU, x + u, y - .3, z - .18, x + u + .1, y + .42, z + .18); K.takista(x - 1.1, y - .3, z - .24, x + 1.1, y + .46, z + .24); K.iste(x, z, 0, { h: .5, y }); }
    for (const x of [-3, 3]) { const y = maa(x, 8.1); cyl(PA, x, y - .2, 8.1, .28, .4, .7, 8); for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.13, 6, 4), K.mat(i % 2 ? 0xd84a5a : 0x4a7a3a), x + Math.sin(i * 1.26) * .22, y + .58, 8.1 + Math.cos(i * 1.26) * .22); K.ring(x, 8.1, .4, y - .2, y + .7); }
    K.inimene({ x: 5, z: 8.4, y: maa(5, 8.4), a: -.4, nimi: 'onu Heino', pose: 'seisab', jutt: ['tulin kaebama. unustasin, mille üle', 'siit loeti kunagi suur paber ette', 'lipp on puhas, mina mitte', 'sisse saab, välja saab paberiga'], look: { top: 0x4a4a3a, hair: 0xd0d0d0, age: 77, glasses: 1 } });
    K.uks(0, 7.4, 0, { to: 'saal', label: 'Astu linnavalitsusse', w: 1.9, y: h });
  }
  function saal(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT), o = K.o;
    tuba(-7, -5, 7, 5.5, 3.6, 0xe4dcc4, 0x8a6a48);
    uks2(0, 5.4, PI, 1.8, 2.8, TU); K.uks(0, 5.35, PI, { to: null, label: 'Mine välja', w: 1.8 });
    for (const x of [-4.4, 4.4]) aken(x, 2, 5.4, PI, 1.6, 2, VA, 0xa8c8e0);
    // two windows over one counter
    for (const [x, i] of [[-3.6, 1], [1.2, 2]]) { box(PU, x - 1.6, 0, -3.1, x + 1.6, 1.05, -2.6, true); box(VA, x - 1.7, 1.05, -3.2, x + 1.7, 1.1, -2.5); silt(i, 2, .3, x, 2.55, -2.9); for (const u of [-1.55, 1.55]) box(TU, x + u - .04, 1.1, -2.95, x + u + .04, 2.75, -2.87); box(TU, x - 1.6, 2.7, -2.95, x + 1.6, 2.75, -2.87); box(0x2a2a30, x + .5, 1.1, -2.95, x + 1.1, 1.5, -2.9); }
    silt(5, 3, .4, -2, 3.1, -4.86);
    const a1 = K.inimene({ x: -3.6, z: -3.8, a: 0, nimi: 'ametnik Kaja', jutt: ['lõuna on kaksteist kuni homme', 'see pole minu aken', 'kirjutage avaldus avalduse kohta'], look: { top: 0x5a3a6a, hair: 0x8a5a2a, age: 48, female: 1, glasses: 1 } });
    const a2 = K.inimene({ x: 1.2, z: -3.8, a: 0, nimi: 'templimees Rein', jutt: ['tempel on püha', 'ilma numbrita ma sind ei näe', 'padi on kuiv, hingan peale'], look: { top: 0x2a4a5a, hair: 0x9a9a9a, age: 59 } });
    // the paper: a number, the window, the stamp, the paper
    box(0xc8282a, 4.3, 0, 2.7, 4.7, 1.15, 3.1, true); silt(4, 2.4, .26, 6.88, 2.2, 2.9, -H2);
    K.tegu({ id: 'number', x: 4.5, z: 2, r: 1, label: 'Võta number', fn: () => { heli('klirin'); if (!o.samm) o.samm = 1; say(o.samm > 1 ? 'number on juba taskus' : 'number 347. kutsutakse 12'); } });
    K.tegu({ id: 'paber', x: -3.6, z: -1.8, r: 1.1, label: 'Küsi paberit', fn: () => { const s = o.samm || 0; if (!s) return say('number enne, noormees', a1); if (s == 1) { o.samm = 2; return say('tempel kõrvalaknast, siis tagasi', a1, 2.8); } if (s == 2) return say('tempel puudub. kõrvalaken', a1); if (s == 3) { o.samm = 4; o.paber = 1; say('siin on. ära kurruta', a1, 2.8); return punkt('paber', 150, 'said paberi kätte'); } say(K.pick(['sul on juba paber', 'teist paberit küsi homme'])); } });
    K.tegu({ id: 'tempel', x: 1.2, z: -1.8, r: 1.1, label: 'Küsi templit', fn: () => { const s = o.samm || 0; if (s < 2) return say('millele. paberit pole', a2); if (s == 2) { o.samm = 3; heli('klirin'); G().toast?.('TUMP'); return say('nüüd tagasi esimesse aknasse', a2); } say('rohkem ei mahu', a2); } });
    // waiting chairs
    for (const z of [.6, 2.4]) for (const x of [-5.4, -4.6, -3.8, -3]) { K.asi('tool', x, z, PI, {}); if (x < -5 || x > -3.5) K.iste(x, z, PI, { h: .46 }); }
    K.inimene({ x: -4.6, z: .6, a: PI, pose: 'istub', nimi: 'ootaja Elmar', jutt: ['number 12. olen siin reedest', 'habe kasvas järjekorras', 'ära koo, võtab aega'], look: { top: 0x6a5a4a, hair: 0xc8c8c8, age: 72 } });
    K.asi('lill', 6.4, 4.8, 0, {}); K.asi('lill', -6.4, 4.8, 0, {});
    silt(3, 1.6, .26, 6.88, 2.75, -2, -H2); uks2(6.9, -2, -H2, 1.2, 2.4, TU); K.uks(6.85, -2, -H2, { to: 'kabinet', label: 'Mine linnapea juurde', w: 1.2 });
    K.valgus(-3, 3, 0, 0xfff0d0, 9, 11); K.valgus(3, 3, 0, 0xfff0d0, 9, 11);
  }
  function kabinet(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT);
    tuba(-3.2, -3.2, 3.2, 3.2, 3.6, 0x9ab09a, 0x6a4a30);
    uks2(-3.1, 0, H2, 1.2, 2.4, TU); K.uks(-3.05, 0, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.2 });
    aken(0, 2, -3.1, 0, 1.8, 2, VA, 0xa8c8e0);
    box(0x8a2430, -2.2, .002, -1.6, 2.2, .012, 1.8);
    K.asi('kirjutuslaud', 0, -1.3, 0, {}); K.asi('kontoritool', 0, -2.3, 0, {}); K.iste(0, -2.25, 0, { h: .48 });
    K.asi('raamaturiiul', 2.9, -1.6, -H2, {}); K.asi('lill', 2.6, 2.6, 0, {});
    cyl(0x8a867c, -2.4, 0, -2.6, .04, .04, 2.3, 5); box(SI, -2.38, 2.05, -2.62, -1.7, 2.25, -2.58); box(0x14141a, -2.38, 1.85, -2.62, -1.7, 2.05, -2.58); box(VA, -2.38, 1.65, -2.62, -1.7, 1.85, -2.58);
    const pea = K.inimene({ x: 1.7, z: -.6, a: -.9, nimi: 'linnapea', jutt: ['istu, proovi tooli. ma luban', 'Paide on Eesti süda, mina vererõhk', 'raha pole, aga mõtteid on', 'torn on meil, lifti remont ka'], look: { top: 0x1c2438, hair: 0x6a4a2a, age: 45 } });
    K.tegu({ id: 'allkiri', x: -.6, z: -.2, r: 1.1, label: 'Küsi allkirja', fn: () => { if (!K.o.paber) return say('paber enne, siis allkiri', pea); heli('klirin'); say(K.pick(['kirjutasin alla. lugemata', 'tindiplekk on boonus']), pea); punkt('allkiri', 80, 'said linnapea allkirja'); } });
    jutt('tooli', 1.2, -2.2, 'Keeruta linnapea tooli', ['VUHH', 'pea käib ringi, nagu võimul', 'ametlikult nähtud pole'], { r: .9 });
    jutt('kaart', -2.4, 1.6, 'Vaata linnakaarti', ['väljak, torn, tankla. valmis', 'kõik teed viivad tagasi väljakule']);
    box(0xd8e0c8, -3.08, 1.3, 1, -3.06, 2.5, 2.4); box(0x8aa070, -3.06, 1.6, 1.3, -3.05, 2.1, 1.9);
    K.valgus(0, 3, .5, 0xfff0d0, 9, 9);
  }
  Koht({
    id: 'paide_raekoda', nimi: 'Paide raekoda', x: 48497.4, z: 59473.4, a: -3.0805, r: 22, kaugus: 350, etak: [257818], takso: [48497, 59459, 0],
    valis, sees: { saal: { h: 3.6, tee: saal }, kabinet: { h: 3.6, tee: kabinet } }, tapp: []
  });
}
