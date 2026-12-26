// Kuressaare turg: a little market in the lane east of the weigh house, stalls with woollen socks, smoked fish, juniper things and black bread, sellers who haggle. Frame: the middle of the lane, +z towards the square (south).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x7a5030, PUU2 = 0x4a2e1c, VA = 0xf2eee0;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const KAUP = [
    { id: 'sokk', x: -5.4, z: -3.6, s: 1, silt: 'VILLASED SOKID', c: 0xb8332c, nimi: 'sokimemm Leeni', uus: 'sokid', hind: 12, min: 7, p: 'ostsid turult villased sokid', look: { woman: true, top: 0x5a6a4a, hair: 0xe0e0e0, age: 72 }, jutt: ['oma lamba vill', 'jalg soe, pea selge', 'torkavad ainult esimesed kümme aastat'], tingi: ['lammas ei ole nõus', 'no olgu, sa oled kõhn', 'vähem ei saa, vardad kuluvad'], ost: 'kanna terveks' },
    { id: 'kala', x: -5.4, z: 3.4, s: 1, silt: 'SUITSUKALA', c: 0x2f5a7a, nimi: 'kalamees Priidu', uus: 'suitsulatikas', hind: 8, min: 5, sook: 1, p: 'ostsid sooja suitsukala', look: { top: 0x3a4a5a, hair: 0x8a6a3a, age: 49 }, jutt: ['hommikul veel ujus', 'lepaga suitsutatud', 'nina ütleb kas on värske'], tingi: ['kala solvus', 'võta, hakkab jahtuma', 'alla selle söön ise ära'], ost: 'ära paberit söö' },
    { id: 'lusikas', x: 1.6, z: -3.6, s: -1, silt: 'KADAKAKRAAM', c: 0x3a6a3a, nimi: 'puumees Arvo', uus: 'kadakalusikas', hind: 6, min: 3, p: 'ostsid kadakast võinoa', look: { top: 0x6a5a38, hair: 0xc8c8c8, age: 65 }, jutt: ['kadakas lõhnab kakskümmend aastat', 'sellega saab võid ja lööki anda', 'igaüks on ise nägu'], tingi: ['puu kasvas 80 aastat ja sina tingid', 'hea küll, see on kõver', 'ei. siis viin koju'], ost: 'ära nõudepesumasinasse pane' },
    { id: 'leib', x: 1.6, z: 3.4, s: -1, silt: 'SAARE LEIB', c: 0xd8a02a, nimi: 'perenaine Ülle', uus: 'leivakäär', hind: 4, min: 2, sook: 1, p: 'ostsid musta leiba', look: { woman: true, top: 0x2a4a6a, hair: 0x6a4a2a, age: 41 }, jutt: ['juuretis on vanem kui sina', 'või peale ja ongi õhtu', 'mandri leib on sai'], tingi: ['leivaga ei kaubelda. olgu, natuke', 'viimane käär, võta', 'nüüd aitab'], ost: 'head isu' }];
  const cell = i => { const b = 1 - (i * 64 + 63) / 256, d = 1 - (i * 64 + 1) / 256; return [[.004, b], [.996, b], [.996, d], [.004, d]]; };
  let MA;
  const pildid = K => { if (MA) return; MA = K.tex(512, 256, g => KAUP.forEach((q, i) => { g.fillStyle = '#3a2a1c'; g.fillRect(0, i * 64, 512, 64); g.fillStyle = '#f0dca0'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.silt, 256, i * 64 + 34, 490); })); MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .1; };
  const asjad = K => { const I = K.G.item; if (!I) return; const teeb = f => () => { const g = new T.Group(); f((geo, col, x, y, z) => { const m = new T.Mesh(geo, K.mat(col)); m.position.set(x, y, z); g.add(m); return m; }); return g; };
    I.kuressaare_sokk ||= { n: 'villased sokid', make: teeb(o => { for (const x of [-.04, .04]) { o(new T.BoxGeometry(.06, .2, .05), 0xb8332c, x, .12, 0); o(new T.BoxGeometry(.06, .05, .13), VA, x, .02, .04); } }) };
    I.kuressaare_kala ||= { n: 'suitsulatikas', sook: 1, make: teeb(o => { o(new T.SphereGeometry(.1, 8, 6), 0xb0782a, 0, .06, 0).scale.set(.35, .7, 1.7); o(new T.ConeGeometry(.06, .1, 4), 0x8a5a1a, 0, .06, -.2).rotation.x = H2; }) };
    I.kuressaare_lusikas ||= { n: 'kadakalusikas', make: teeb(o => { o(new T.CylinderGeometry(.015, .015, .22, 6), 0xc89a5a, 0, .11, 0); o(new T.SphereGeometry(.045, 7, 5), 0xc89a5a, 0, .24, 0).scale.set(1, 1.2, .4); }) };
    I.kuressaare_leib ||= { n: 'leivakäär', sook: 1, make: teeb(o => { o(new T.BoxGeometry(.14, .1, .04), 0x3a2414, 0, .06, 0); o(new T.BoxGeometry(.12, .08, .045), 0x5a3a22, 0, .06, 0); }) }; };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  function valis(K) {
    pildid(K); asjad(K); const P = Pliiats(K), o = K.o, W = World, Y0 = W.ground(-130929, 130039), maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - Y0; };
    o.h ||= {}; o.t ||= {}; o.ost ||= {};
    KAUP.forEach((q, i) => {
      const { x, z, s } = q, y = maa(x, z), f = x + s * .46;
      // table, four posts, striped awning, the board
      P.kast(PUU, x - .45, y + .82, z - 1.3, x + .45, y + .9, z + 1.3); P.kast(q.c, x - .47, y + .3, z - 1.32, x + .47, y + .82, z + 1.32);
      for (const a of [-.45, .45]) for (const b of [-1.3, 1.3]) P.kast(PUU2, x + a - .04, y - .4, z + b - .04, x + a + .04, y + 2.35, z + b + .04);
      for (let k = 0; k < 6; k++) { const z0 = z - 1.5 + k * .5, m = k % 2 ? q.c : VA, a = [x + s * .85, y + 2.15, z0], b = [x + s * .85, y + 2.15, z0 + .5], c = [x - s * .65, y + 2.6, z0 + .5], d = [x - s * .65, y + 2.6, z0]; P.nel(m, a, b, c, d); P.nel(m, b, a, d, c); }
      { const X = x + s * .87, a = [X, y + 1.9, z + s * 1.1], b = [X, y + 1.9, z - s * 1.1], c = [X, y + 2.15, z - s * 1.1], d = [X, y + 2.15, z + s * 1.1]; P.nel(MA, a, b, c, d, cell(i)); }
      // the goods
      for (let k = 0; k < 8; k++) { const Z = z - 1.05 + k * .3, X = x + (k % 2) * .24 - .12, Y = y + .9;
        if (i == 0) { const m = [0xb8332c, 0xf2eee0, 0x3a5a8a, 0x5a5a5a][k % 4]; P.kast(m, X - .14, Y, Z - .09, X + .14, Y + .05, Z + .09); P.kast(VA, X - .14, Y + .05, Z - .09, X - .06, Y + .08, Z + .09); }
        else if (i == 1) { P.kast(0xb0782a, X - .22, Y, Z - .05, X + .16, Y + .06, Z + .05); P.kolm(0x8a5a1a, [X + .14, Y + .03, Z], [X + .26, Y + .05, Z + .08], [X + .26, Y + .05, Z - .08]); }
        else if (i == 2) { P.kast(0xc89a5a, X - .18, Y, Z - .015, X + .1, Y + .03, Z + .015); P.toru(0xc89a5a, X + .13, Y, Z, .07, .05, .05, 7); }
        else P.toru(k % 3 ? 0x3a2414 : 0x6a4628, X, Y, Z, .13, .08, .14, 7); }
      K.takista(x - .5, y - 1, z - 1.35, x + .5, y + 1, z + 1.35);
      const sx = x - s * 1.15, myyja = K.inimene({ x: sx, z, y: maa(sx, z), a: s * H2, nimi: q.nimi, pose: 'seisab', jutt: q.jutt, look: q.look });
      const hind = () => o.h[q.id] ?? q.hind, koht = { x: x + s * 1.1, z, y: maa(x + s * 1.1, z), r: 1.6 };
      K.tegu({ id: 'ost_' + q.id, ...koht, label: () => `Osta ${q.uus}, ${hind()} €`, fn: () => { const g = K.G; if (!g.maksa?.(hind())) return g.say(myyja, 'raha loe enne üle', 2.2); g.take?.('kuressaare_' + q.id); g.say(myyja, q.ost, 2.2); heli(K, 'klirin'); o.h[q.id] = q.hind; o.t[q.id] = 0; if (!o.ost[q.id]) { o.ost[q.id] = 1; g.add(30, q.p); if (Object.keys(o.ost).length == 4) g.add(120, 'ostsid turu tühjaks'); } } });
      K.tegu({ id: 'tingi_' + q.id, ...koht, label: 'Tingi hinda', fn: () => { const g = K.G, n = o.t[q.id] = (o.t[q.id] || 0) + 1, h = hind(); heli(K, 'sammud'); g.say(g.P, ['odavamalt saab v', 'sõbrahind v', 'mul on ainult opel'][(n - 1) % 3], 1.8);
        g.hiljem?.(1.4, () => { if (n > 3) { o.h[q.id] = q.hind + 1; o.t[q.id] = 0; return g.say(myyja, 'NÜÜD ON KALLIM', 2.4); } const u = Math.max(q.min, h - Math.ceil((q.hind - q.min) / 3)); o.h[q.id] = u; g.say(myyja, q.tingi[n - 1], 2.4); if (u == q.min && h > u && !o.kaup) { o.kaup = 1; g.add(80, 'tingisid turul hinna alla'); } }); } });
    });
    P.lopp();
  }
  Koht({ id: 'kuressaare_turg', nimi: 'Kuressaare turg', x: -130929, z: 130039, a: .46, r: 14, kaugus: 250, etak: [], takso: [-130933, 130071, PI], tapp: [], valis });
}
