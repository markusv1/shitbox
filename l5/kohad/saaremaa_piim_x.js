// Saaremaa dairy on Pikk street ("Saare Võimu"): the works of the map stay; our sign at its door and a tasting table in the yard with cheese wheels, a butter tub, milk churns and a cow. Frame: the door, +z into the yard.
{
  const T = THREE, PI = Math.PI, SI = 0x1f5a8a, VA = 0xf2f0e8, KO = 0xe8c450, PU = 0x8a5c36;
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const asjad = K => { const I = K.G?.item; if (!I) return; const teeb = (n, f) => ({ n, sook: 1, make: () => { const g = new T.Group(), [geo, col] = f(), m = new T.Mesh(geo, K.mat(col)); m.position.y = .07; g.add(m); return g; } }); I.kuressaare_voi ||= teeb('saare või', () => [new T.BoxGeometry(.16, .08, .1), 0xf6dc70]); I.kuressaare_juustuketas ||= teeb('juusturatas', () => [new T.CylinderGeometry(.14, .14, .09, 12), 0xe0b040]); };
  function valis(K) {
    asjad(K); const G = () => K.G, o = K.o, y = maa(K, 0, 4), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), cyl = (r0, r1, h, x, Y, z, c, n = 10) => K.mesh(K.cyl(r0, r1, h, n), K.mat(c), x, Y, z);
    { const s = K.silt('SAARE VÕIMU\nvõi ja juust omalt saarelt', 9, 2.2, { bg: '#1f5a8a', fg: '#ffffff' }); s.position.set(0, y + 4.6, .2); }
    // table under a striped roof
    box(-2.6, y + .82, 4, 2.6, y + .9, 5, PU); box(-2.55, y + .25, 4.95, 2.55, y + .82, 5.02, SI); for (const x of [-2.5, 2.5]) for (const z of [4.05, 4.95]) box(x - .05, y - .5, z - .05, x + .05, y + .82, z + .05, PU);
    K.takista(-2.6, y - .5, 4, 2.6, y + 1, 5.05);
    for (const x of [-2.75, 2.75]) box(x - .05, y - .5, 3.5, x + .05, y + 2.6, 3.6, VA, true);
    for (let i = 0; i < 11; i++) box(-3 + i * .55, y + 2.6, 3.2, -2.45 + i * .55, y + 2.68, 5.4, i % 2 ? SI : VA);
    for (const [x, n] of [[-2, 3], [-1.35, 2], [-.75, 1]]) for (let k = 0; k < n; k++) cyl(.28, .28, .14, x, y + .98 + k * .15, 4.5, k % 2 ? 0xd8a838 : KO, 14);
    box(.3, y + .9, 4.3, 1, y + 1.1, 4.7, 0xf6dc70); box(1.5, y + .9, 4.35, 2.3, y + .94, 4.7, VA); for (let i = 0; i < 5; i++) box(1.57 + i * .15, y + .94, 4.45, 1.65 + i * .15, y + 1.01, 4.55, KO);
    // churns, the butter barrel and the cow
    for (const [x, z] of [[-4, 3.2], [-4.6, 3.7], [-3.9, 4.1]]) { const h = maa(K, x, z); cyl(.24, .26, .8, x, h + .4, z, 0xb8bec4); cyl(.13, .22, .18, x, h + .88, z, 0xb8bec4); cyl(.15, .15, .08, x, h + 1.01, z, 0x8a9096); K.ring(x, z, .28); }
    { const h = maa(K, 3.6, 4.4); cyl(.45, .38, 1, 3.6, h + .5, 4.4, PU); cyl(.4, .4, .12, 3.6, h + 1.04, 4.4, 0xf6dc70); K.ring(3.6, 4.4, .5); }
    const lx = 7, lz = 4.5, ly = maa(K, lx, lz);
    box(lx - .9, ly + .7, lz - .4, lx + .7, ly + 1.45, lz + .4, VA); for (const [a, b, s] of [[-.6, -.41, .45], [.15, .39, .35], [-.2, -.2, .5]]) box(lx + a, ly + (s > .4 && b > -.3 ? 1.44 : .95), lz + b, lx + a + s, ly + (s > .4 && b > -.3 ? 1.47 : 1.3), lz + b + .02, 0x202020);
    for (const a of [-.75, .45]) for (const b of [-.3, .18]) box(lx + a, ly - .4, lz + b, lx + a + .14, ly + .7, lz + b + .14, VA);
    box(lx + .7, ly + 1.1, lz - .26, lx + 1.3, ly + 1.75, lz + .26, VA); box(lx + 1.3, ly + 1.12, lz - .2, lx + 1.48, ly + 1.38, lz + .2, 0xe8a0a0); for (const b of [-.3, .22]) box(lx + .85, ly + 1.75, lz + b, lx + .95, ly + 1.95, lz + b + .08, 0xc8b890); box(lx - .15, ly + .55, lz - .18, lx + .25, ly + .7, lz + .18, 0xe8a0a0); for (const b of [-.18, .1]) box(lx + 1.3, ly + 1.5, lz + b, lx + 1.33, ly + 1.58, lz + b + .08, 0x202020);
    K.takista(lx - .9, ly - .4, lz - .45, lx + 1.5, ly + 1.6, lz + .45);
    const tadi = K.inimene({ x: 0, z: 3.4, y, a: 0, pose: 'seisab', nimi: 'meier Maie', look: { woman: true, top: 0xf2f0e8, hair: 0xb0803a, age: 52 }, jutt: ['maitse julgelt, lehm ei näe', 'või peab olema paks nagu vend', 'juust seisis kuus kuud. kannatlik mees', 'mandri või on margariini sugulane', 'lehma nimi on Mustik'] });
    const tee = (id, x, z, label, fn) => K.tegu({ id, x, z, y: maa(K, x, z), r: 1.2, label, fn: () => fn(G()) });
    const maits = (g, id, utle) => { g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(25, 'maitsesid saare piimakraami'); if (o.juust && o.voi && o.keefir) g.add(100, 'kogu laud proovitud'); } };
    tee('juust', -1.4, 5.8, 'Maitse juustu', g => maits(g, 'juust', K.pick(['see on päris juust', 'veel üks. teaduse jaoks', 'soolane ja hea'])));
    tee('voi', .6, 5.8, 'Maitse võid', g => maits(g, 'voi', K.pick(['puhas või. ilma leivata', 'sulab enne kui mõtlen', 'arst ei pea teadma'])));
    tee('keefir', 2.2, 5.8, 'Joo keefiri', g => maits(g, 'keefir', K.pick(['pohmellile rohi', 'vuntsid on valged'])));
    tee('osta_voi', -3, 6, 'Osta võipakk, 3 €', g => { if (!g.maksa?.(3)) return g.say(tadi, 'võlgu võid ei anna', 2.4); g.take?.('kuressaare_voi'); g.say(tadi, 'ära päikese kätte jäta', 2.4); });
    tee('osta_juust', 3.4, 5.9, 'Osta juusturatas, 8 €', g => { if (!g.maksa?.(8)) return g.say(tadi, 'ratas on kallim kui su ratas', 2.4); g.take?.('kuressaare_juustuketas'); g.say(tadi, 'kanna kahe käega', 2.4); });
    tee('lehm', 7.2, 6, 'Silita lehma', g => { g.fx?.('kroox'); g.say(g.P, K.pick(['MUUU ütlesin mina', 'ta on kipsist. ikka armas', 'tema vaikib, mina austan']), 2.4); if (!o.lehm) { o.lehm = 1; g.add(20, 'silitasid lehma'); } });
  }
  Koht({ id: 'saaremaa_piim_x', nimi: 'Saaremaa piimatööstus', x: -130581.5, z: 128288.1, a: 1.082, r: 20, kaugus: 350, etak: [175840], jata: true, takso: [-130548, 128300, .5], tapp: [], valis });
}
