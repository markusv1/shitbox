// Tooma soo ilmajaam ja Endla keskus: the pale two-storey 1920s house by the bog, the weather yard with mast and white screen; inside the bog exhibit and the weather room. Frame: the middle of the house, +z the door (east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd8d4c0, VA = 0xf2f0e6, KATUS = 0x56605c, KL = 0x2e404c, PU = 0x8a6440, TU = 0x4a3222, KIVI = 0x928c80, SAMMAL = 0x6a8a3a, TURVAS = 0x3a2a1c, VESI = 0x2a3c48, HALL = 0x8a909a;
  const X0 = -13.8, X1 = 13.9, Z0 = -6.8, Z1 = 6.8, H = 6.8;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    const tahvel = (t, w, h, x, y, z, a = 0, so) => { const m = K.silt(t, w, h, so || { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const nurk = (c, pts, o) => { const p = [], [a, b, d] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], s = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = s < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
    const katus = (c, x0, z0, x1, z1, y, h, inset = 0, gc = c, piki = false) => {
      const P = (u, w, v) => piki ? [v, w, u] : [u, w, v], [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (v0 + v1) / 2, N = (u, w, v) => P(u, w, v);
      nurk(c, [P(u0, y, v0), P(u1, y, v0), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, -1));
      nurk(c, [P(u0, y, v1), P(u1, y, v1), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, 1));
      for (const [u, q, s] of [[u0, u0 + inset, -1], [u1, u1 - inset, 1]]) nurk(inset ? c : gc, [P(u, y, v0), P(u, y, v1), P(q, y + h, m)], N(s, inset ? .5 : 0, 0));
    };
    return { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus };
  };
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, katus } = abi(K);
    box(SEIN, X0, -2.5, Z0, X1, H, Z1, true); box(KIVI, X0 - .08, -2.5, Z0 - .08, X1 + .08, .4, Z1 + .08); box(VA, X0 - .1, 3.4, Z0 - .1, X1 + .1, 3.55, Z1 + .1); box(VA, X0 - .2, H - .25, Z0 - .2, X1 + .2, H, Z1 + .2);
    katus(KATUS, X0 - .5, Z0 - .5, X1 + .5, Z1 + .5, H - .02, 1.9, 4);
    const aken = (x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), tk = (col, w, h, off) => { const m = K.mesh(new T.BoxGeometry(w, h, .08), K.mat(col), x + s * off, y, z + c * off); m.rotation.y = a; }; tk(VA, 1.7, 1.55, 0); tk(KL, 1.5, 1.35, .03); tk(VA, .07, 1.35, .07); tk(VA, .07 + 1.43, .06, .07); };
    for (const y of [1.9, 5]) { for (let x = X0 + 2.2; x < X1 - 1; x += 3.3) { if (Math.abs(x) > 1.8 || y > 3) aken(x, y, Z1 + .03, 0); aken(x, y, Z0 - .03, PI); } for (const z of [-3.5, 3.5]) { aken(X0 - .03, y, z, -H2); aken(X1 + .03, y, z, H2); } }
    box(VA, -1, 0, Z1, 1, 2.65, Z1 + .08); box(PU, -.75, 0, Z1 + .08, .75, 2.45, Z1 + .12); box(KL, -.5, 1.4, Z1 + .12, .5, 2.2, Z1 + .14); box(0x222222, .45, 1.05, Z1 + .12, .55, 1.15, Z1 + .16);
    box(KATUS, -1.7, 2.95, Z1, 1.7, 3.1, Z1 + 1.5); for (const x of [-1.55, 1.55]) { box(VA, x - .07, -.5, Z1 + 1.3, x + .07, 2.95, Z1 + 1.44); K.takista(x - .07, -.5, Z1 + 1.3, x + .07, 2.95, Z1 + 1.44); }
    box(PU, -1.5, -.8, Z1, 1.5, 0, Z1 + 1.6); K.pind(-1.5, Z1, 1.5, Z1 + 1.6, 0); box(PU, -1.7, -1.4, Z1 + 1.6, 1.7, -.22, Z1 + 2.1); K.pind(-1.7, Z1 + 1.6, 1.7, Z1 + 2.1, -.22);
    tahvel('ENDLA LOODUSKESKUS', 3.2, .45, 0, 3.02, Z1 + 1.53);
    const my = maa(-19, 1);
    for (let x = -23; x <= -15; x += 2) for (const z of [-2, 8]) box(VA, x - .05, maa(x, z) - .3, z - .05, x + .05, maa(x, z) + .7, z + .05);
    cyl(HALL, -20, my - .3, 1, .09, .06, 8.3, 6); K.ring(-20, 1, .15, my - 1, my + 8); for (const y of [4, 6.5]) box(HALL, -20.5, my + y, .96, -19.5, my + y + .05, 1.04);
    const tass = new T.Group(); tass.position.set(-20, my + 8.1, 1); K.g.add(tass); K.lahti(tass); for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3, v = new T.Mesh(new T.BoxGeometry(.8, .04, .04), K.mat(HALL)); v.position.set(Math.cos(a) * .4, 0, -Math.sin(a) * .4); v.rotation.y = a; const c = new T.Mesh(new T.SphereGeometry(.13, 8, 6), K.mat(0x2a2e34)); c.position.set(Math.cos(a) * .82, 0, -Math.sin(a) * .82); tass.add(v, c); }
    const lipp = new T.Group(); lipp.position.set(-20, my + 7.2, 1); K.g.add(lipp); K.lahti(lipp); for (const [w, h, x, c] of [[1.3, .05, 0, HALL], [.4, .35, -.7, 0xa8382c], [.2, .16, .7, 0x2a2e34]]) { const m = new T.Mesh(new T.BoxGeometry(w, h, .04), K.mat(c)); m.position.x = x; lipp.add(m); }
    let kiire = 1.6; K.tick((dt, t) => { kiire += (1.6 - kiire) * dt * .4; tass.rotation.y += kiire * dt; lipp.rotation.y = Math.sin((t || 0) * .3) * .5 + .8; });
    const sy = maa(-17, 3); for (const x of [-17.5, -16.5]) for (const z of [2.6, 3.4]) box(VA, x - .04, sy - .3, z - .04, x + .04, sy + 1.2, z + .04);
    box(VA, -17.65, sy + 1.2, 2.45, -16.35, sy + 2.1, 3.55); for (let y = 1.3; y < 2; y += .14) box(0xb8b6aa, -17.67, sy + y, 2.43, -16.33, sy + y + .04, 3.57); box(VA, -17.8, sy + 2.1, 2.3, -16.2, sy + 2.2, 3.7); K.takista(-17.65, sy - 1, 2.45, -16.35, sy + 2.2, 3.55);
    K.tegu({ id: 'kraad', x: -17, z: 4.4, y: maa(-17, 4.4), r: 1.3, label: 'Loe kraade', fn: () => { heli('kolks', .4); say(K.pick(['miinus neli. nina teadis', 'null kraadi, puhas Eesti talv', 'miinus üksteist, sõrmed läksid', 'pluss kaks ja lörts, klassika'])); punkt('kraad', 30, 'lugesid Toomal kraade'); } });
    const gy = maa(-21.5, 5); cyl(HALL, -21.5, gy - .3, 5, .08, .08, 1.3, 6); cyl(0xc8ccd0, -21.5, gy + 1, 5, .2, .28, .45, 12); K.ring(-21.5, 5, .3, gy - 1, gy + 1.5);
    jutt('sademed', -21.5, 6.2, 'Mõõda sademeid', ['lund kolm sentimeetrit', 'pange sees on lumi ja üks leht', 'sademeid on. rohkem kui raha'], { y: maa(-21.5, 6.2), tee: () => punkt('sademed', 30, 'mõõtsid sademeid') });
    jutt('mast', -18.8, -.6, 'Puhu tuulemõõturisse', ['FUUU. kirja läks torm', 'ei ulatu, kaheksa meetrit', 'ilmateade on nüüd sinu süü'], { y: maa(-18.8, -.6), tee: () => { kiire = 12; punkt('puhu', 20, 'tegid Toomale tuult'); } });
    { const x = 6, z = 9.4, y = maa(x, z); box(TU, x - .06, y - .3, z - .06, x + .06, y + 1.5, z + .06); tahvel('MÄNNIKJÄRVE RADA', 2, .4, x, y + 1.55, z + .08); K.ring(x, z, .15, y - 1, y + 1.5); jutt('rada', x, z + 1, 'Vaata raja silti', ['seitse kilomeetrit laudteed', 'rabas on libe, vanker jääb autosse', 'torn on keset sood'], { y: maa(x, z + 1) }); }
    K.asi('pink', -5, 8.6, 0, { y: maa(-5, 8.6) }); K.iste(-5, 8.6, 0, { h: maa(-5, 8.6) + .46 });
    K.uks(0, Z1 + .5, 0, { to: 'soo', label: 'Astu keskusesse', w: 1.4 });
  }
  const tuba = (K, x0, x1, sein) => {
    const { box } = abi(K), h = 3.2, z0 = Z0 + .2, z1 = Z1 - .2;
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .24, m: K.mat(sein) });
    box(PU, x0, -.12, z0, x1, 0, z1); box(VA, x0, h, z0, x1, h + .1, z1); K.pind(x0, z0, x1, z1, 0);
    for (let x = x0 + 2.2; x < x1 - 1; x += 3.3) { box(VA, x - .8, 1.1, z0 + .12, x + .8, 2.6, z0 + .15); box(0xa8c8e0, x - .7, 1.2, z0 + .15, x + .7, 2.5, z0 + .17); box(VA, x - .03, 1.2, z0 + .17, x + .03, 2.5, z0 + .18); }
    K.valgus((x0 + x1) / 2, h - .5, 0, 0xfff0d0, 9, 13);
  };
  function soo(K) {
    const { G, box, cyl, say, punkt, jutt, heli, tahvel } = abi(K);
    tuba(K, -6.5, 6.5, 0xc8d0b8);
    box(VA, -.8, 0, 6.42, .8, 2.45, 6.47); box(PU, -.7, 0, 6.38, .7, 2.35, 6.43); K.uks(0, 6.1, PI, { to: null, label: 'Mine õue', w: 1.2 });
    box(TU, -1.8, 0, -1.2, 1.8, .7, 1, true); box(SAMMAL, -1.75, .7, -1.15, 1.75, .8, .95);
    for (const [x, z, r] of [[-.8, -.3, .45], [.7, .2, .3], [1.1, -.6, .22]]) cyl(VESI, x, .8, z, r, r, .015, 12);
    for (let i = 0; i < 16; i++) { const x = -1.5 + (i * 7 % 30) / 10, z = -1 + (i * 13 % 18) / 10; cyl(0x2e4a2c, x, .8, z, .08, .005, .2 + i % 3 * .07, 6); }
    jutt('makett', 0, 1.8, 'Uuri soo maketti', ['see auk on laugas', 'väike mänd on tegelikult sada aastat vana', 'kus on konn. talveunes'], { tee: () => punkt('makett', 30, 'uurisid soo maketti') });
    for (let i = 0; i < 6; i++) box([SAMMAL, 0x8a6a3a, 0x6a4a2a, 0x4a3420, TURVAS, 0x8a8a80][i], -5.9, 2.4 - (i + 1) * .36, -2.2, -5.6, 2.4 - i * .36, -1.9); box(TU, -6, 0, -2.3, -5.5, .24, -1.8, true);
    tahvel('TURBAPUUR: 1 MM AASTAS', 2, .36, -6.33, 2.75, -2, H2);
    jutt('turvas', -4.8, -2, 'Loe turbakihte', ['alumine kiht on kiviaegne', 'millimeeter aastas. minu kiirus', 'all on vana järve põhi'], { tee: () => punkt('turvas', 30, 'lugesid turbakihte') });
    box(PU, 3.6, 0, -3.6, 5.2, .9, -2.8, true); cyl(0x8a6a2a, 4, .9, -3.2, .18, .18, .4, 10); cyl(VA, 4.8, .9, -3.2, .1, .1, .14, 8);
    K.tegu({ id: 'vesi', x: 4.2, z: -2, r: 1.2, label: 'Joo laukavett', fn: () => { G().fx?.('gulp'); say(K.pick(['maitseb nagu teetass mullaga', 'mõru ja uhke', 'kõht protestib'])); punkt('vesi', 30, 'proovisid laukavett'); } });
    { const x = 5.2, z = 1.4; box(SAMMAL, x - .4, 0, z - .4, x + .4, .12, z + .4); for (const q of [-.1, .1]) cyl(TU, x + q, .1, z, .025, .025, .8, 5); box(HALL, x - .22, .85, z - .35, x + .22, 1.2, z + .25); box(HALL, x - .05, 1.15, z + .15, x + .05, 1.75, z + .25); box(TU, x - .09, 1.68, z + .14, x + .09, 1.84, z + .36); box(0xb83028, x - .05, 1.84, z + .18, x + .05, 1.88, z + .28); K.ring(x, z, .4, 0, 1.5); }
    jutt('kurg', 4.1, 1.4, 'Tee kure häält', ['KRUU KRUU', 'kurg ei vasta, ta on topis', 'giid vaatab imelikult']);
    K.inimene({ x: -2.8, z: 2.6, a: 2.2, nimi: 'loodusgiid Liis', jutt: ['soo on lihtsalt aeglane järv', 'siin on sood uuritud üle saja aasta', 'huulhein sööb kärbseid, ära muretse', 'rappa minnes jää laudteele'], look: { top: 0x3a6a4a, hair: 0xc89850, age: 30 } });
    box(VA, 6.3, 0, -.9, 6.38, 2.4, .5); K.uks(5.9, -.2, -H2, { to: 'jaam', label: 'Mine ilmatuppa', w: 1.2 });
  }
  function jaam(K) {
    const { G, box, cyl, say, punkt, jutt, heli, tahvel } = abi(K);
    tuba(K, 6.7, 13.6, 0xd8ccb4);
    box(VA, 6.82, 0, -.9, 6.9, 2.4, .5); K.uks(7.3, -.2, H2, { to: 'soo', label: 'Tagasi näitusele', w: 1.2 });
    box(PU, 10.4, .72, -4.6, 12.8, .8, -3.4); for (const x of [10.5, 12.6]) box(TU, x, 0, -4.5, x + .1, .72, -3.5); K.takista(10.4, 0, -4.6, 12.8, .8, -3.4);
    box(TU, 10.8, .8, -4.3, 11.5, 1.2, -3.9); box(KIVI, 10.95, .9, -3.9, 11.35, 1.1, -3.87); box(VA, 11.8, .8, -4.1, 12.4, .83, -3.6);
    jutt('raadio', 11.2, -2.6, 'Kuula ilmateadet', ['öösel lumi, hommikul ka', 'tuul edelast, tuju loodest', 'homme on ilm. täpsemalt ei tea', 'jõuludeks lubab sula. muidugi'], { tee: () => punkt('raadio', 20, 'kuulasid ilmateadet') });
    { for (const [c, r, x] of [[KATUS, .42, 13.34], [VA, .34, 13.31]]) K.mesh(new T.CylinderGeometry(r, r, .08, 16).rotateZ(H2), K.mat(c), x, 1.7, 1.2); box(0x222222, 13.25, 1.7, 1.18, 13.27, 1.95, 1.22); }
    jutt('baro', 12.4, 1.2, 'Koputa baromeetrit', ['nõel läks tormi peale', 'rõhk langeb, pea valutab', 'klaas jäi terveks. vedas'], { tee: () => punkt('baro', 20, 'koputasid baromeetrit') });
    tahvel('ILMAPÄEVIK 1950 - ...', 2, .4, 10, 2.5, 6.42, PI);
    box(PU, 8.6, 0, 5.2, 9.6, 1, 6, true); box(VA, 8.75, 1, 5.3, 9.45, 1.05, 5.8);
    jutt('paevik', 9.1, 4.2, 'Kirjuta ilm kirja', ['pilves. nagu alati', 'kirja: külm, väga külm', 'eile unustasid. kirjutan kaks korda'], { tee: () => punkt('paevik', 40, 'pidasid ilmapäevikut') });
    box(TU, 7.2, 0, -5.8, 8.6, .45, -4.8, true); box(0x7a3a30, 7.2, .45, -5.8, 8.6, .55, -4.8); K.iste(7.9, -5, 0, { h: .55 });
    K.inimene({ x: 11.4, z: -5.4, a: .1, nimi: 'ilmavaatleja Ants', jutt: ['mõõdan kolm korda päevas, ka jõululaupäeval', 'põlv ennustab paremini kui arvuti', 'konnad on parem jaam, aga nad magavad', 'kruus on laual, ilm on õues'], look: { top: 0x6a5a48, hair: 0xd8d8d8, age: 68 } });
    box(PU, 12.4, 0, 3.4, 13.4, .9, 4.4, true); cyl(HALL, 12.9, .9, 3.9, .16, .14, .25, 10);
    K.tegu({ id: 'tee', x: 11.6, z: 3.8, r: 1.2, label: 'Võta sooteed', fn: () => { G().fx?.('gulp'); say(K.pick(['sookailu maik, soe', 'soojendab kuni varbad', 'vaatleja oma segu, ära küsi'])); punkt('tee', 20, 'jõid ilmajaama teed'); } });
  }
  Koht({ id: 'tooma_ilmajaam', nimi: 'Tooma ilmajaam', x: 89022.4, z: 59466.1, a: 1.623, r: 30, kaugus: 350, etak: [409826], jata: false, takso: [89056.6, 59464.5, -1.5], valis, sees: { soo: { h: 3.2, tee: soo }, jaam: { h: 3.2, tee: jaam } }, tapp: [] });
}
