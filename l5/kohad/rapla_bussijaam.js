// Rapla bussijaam: the low curved station house of 1999 on its real outline, the canopy and platforms on the yard side, a waiting bus; inside the waiting room with the ticket window, the timetable, the coffee machine and benches. One ticket takes you just anywhere. Frame: the data centre of the house, +z the bus yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xece8dc, SE = 0xd9cfae, SI = 0x2a5a8a, KL = 0x35566a, TU = 0x2e3238, PU = 0x9a6a3a, KO = 0xf2b92a, H = 4.6;
  const R = [[14.4, 3.3], [14.5, 1.8], [-2.3, -.2], [-2.5, 1.1], [-4.6, 1.3], [-3.5, 6.4], [-9, 7.9], [-13.8, 10.5], [-21.2, -.4], [-16.3, -3.3], [-9.4, -5.9], [-1.4, -7.1], [2.8, -7.5], [12, -6.1], [19.6, -3], [16.4, 4.4]];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const jutt = (K, id, x, z, label, l, r = 1.3, tee) => K.tegu({ id, x, z, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  // the ride to just any bus station: dark while the far end is fetched, then beside the nearest road there
  async function loosisoit(G) {
    if (G.siire || G.P.sc || G.P.car) return; if (!G.maksa(3)) return G.say(G.P, 'kolm eurot pole', 2.2);
    let l; try { l = (await (await fetch('l5/andmed/jaamad.json')).json()).jaamad; } catch (e) { G.eur += 3; return G.toast('buss ei tulnud', 'bad'); }
    l = l.filter(j => j.k == 'buss' && j.id != 'b_rapla' && G.W.olemas.has(Math.floor(j.x / 256) * 4096 + Math.floor(j.z / 256))); if (!l.length) { G.eur += 3; return G.toast('täna ei sõida keegi', 'bad'); }
    const j = G.pick(l); if (G.kus.sees) await G.valja();
    const P = G.P, ots = [P.p.x, P.p.y, P.p.z, P.face], hoia = () => { const x = P.p.x, y = P.p.y, z = P.p.z; G.P.sc = { x, y, z, face: P.face, out: ots, vaade: c => { c.position.set(x, y + 40, z); c.lookAt(x + 1, y, z + 1); } }; };
    hoia(); G.fx('horn'); G.toast('buss sõidab... kuskile'); G.tele(j.x, j.z, 0); hoia(); const sc = P.sc;
    const ok = await G.W.oota(P.p.clone(), true); if (P.sc !== sc) return;
    P.sc = null; if (!ok) { G.tele(ots[0], ots[2], ots[3]); return G.toast('buss jäi teele', 'bad'); }
    const q = G.teeAar(j.x, j.z, 1); G.tele(q?.x ?? j.x, q?.z ?? j.z, q?.a ?? 0); G.toast(`jõudsid: ${j.n}`, 'huge'); G.add(40, 'sõitsid ükskõik kuhu'); G.say(P, G.pick(['miks ma siin olen', 'ilus koht. vist', 'auto jäi Raplasse', 'siin haiseb teistmoodi']), 3); G.save();
  }
  function valis(K) {
    const P = Pliiats(K), G = () => K.G;
    for (let i = 0; i < R.length; i++) {
      const [x0, z0] = R[i], [x1, z1] = R[(i + 1) % R.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx);
      let nx = -dz / L, nz = dx / L; if (ala((x0 + x1) / 2 + nx * .1, (z0 + z1) / 2 + nz * .1)) { nx = -nx; nz = -nz; }
      const at = (t, y, o = 0) => [x0 + dx * t / L + nx * o, y, z0 + dz * t / L + nz * o], lai = (c, t0, t1, y0, y1, o) => { const a0 = at(t0, y0, o), a1 = at(t1, y0, o), b1 = at(t1, y1, o), b0 = at(t0, y1, o); (dz * nx - dx * nz < 0) ? P.nel(c, a0, a1, b1, b0) : P.nel(c, a1, a0, b0, b1); };
      lai(0x8a8a86, 0, L, -.4, .45, .001); lai(SE, 0, L, .45, H, 0); lai(SI, 0, L, 3.4, 4, .03);
      K.kastR((x0 + x1) / 2 - nx * .2, (z0 + z1) / 2 - nz * .2, a, L / 2, .2, -.4, H, null);
      const yard = nz > .2, n = Math.floor((L - .6) / 2.2);
      for (let k = 0; k < n; k++) { const t = L / 2 + (k - (n - 1) / 2) * 2.2; if (i == 5 && Math.abs(at(t, 0)[0] + 7) < 1.7) continue; lai(VA, t - .8, t + .8, yard ? .45 : 1.1, 2.9, .04); lai(KL, t - .72, t + .72, yard ? .53 : 1.18, 2.82, .06); lai(VA, t - .04, t + .04, yard ? .53 : 1.18, 2.82, .08); }
    }
    // flat roof
    const tri = T.ShapeUtils.triangulateShape(R.map(q => new T.Vector2(...q)), []);
    for (const t of tri) { const [a, b, c] = t.map(i => [R[i][0], H, R[i][1]]); const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0; P.kolm(TU, a, up ? b : c, up ? c : b); }
    for (let i = 0; i < R.length; i++) { const [x0, z0] = R[i], [x1, z1] = R[(i + 1) % R.length]; K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(z0 - z1, x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2 + .2, .3, H - .05, H + .3, K.mat(VA), false); }
    // the door, the sign
    { const g = new T.Group(); g.position.set(-7, 0, 7.35); g.rotation.y = .266; K.g.add(g); const b = (w, h, c, x, y, z) => K.mesh(new T.BoxGeometry(w, h, .08), K.mat(c), x, y, z, g); b(2.3, 2.7, VA, 0, 1.35, .02); for (const q of [-.52, .52]) b(.94, 2.45, KL, q, 1.25, .06); for (const q of [-.12, .12]) b(.06, .4, KO, q, 1.2, .12); const m = K.silt('RAPLA BUSSIJAAM', 5.2, .7, { bg: '#2a5a8a', fg: '#ffffff' }); g.add(m); m.position.set(0, 3.75, .14); }
    // canopies on posts over the platforms by the house
    const varju = (pts, h) => { const [a, b, c, d] = pts.map(([x, z]) => [x, h, z]); P.nel(TU, a, d, c, b); const [e, f, g, i] = pts.map(([x, z]) => [x, h - .16, z]); P.nel(VA, e, f, g, i); for (const [p, q] of [[c, d]]) P.nel(KO, [q[0], h - .22, q[2]], [p[0], h - .22, p[2]], p, q); for (const [x, z] of [pts[3], pts[2], [(pts[2][0] + pts[3][0]) / 2, (pts[2][1] + pts[3][1]) / 2]]) { P.kast(TU, x - .09, -.2, z - .09, x + .09, h - .1, z + .09); K.takista(x - .1, -.2, z - .1, x + .1, h, z + .1); } };
    varju([[-2.3, -.2], [14.5, 1.8], [13.8, 6.4], [-2.6, 4.6]], 3.2); varju([[-13.8, 10.5], [-3.5, 6.4], [-1.8, 9.8], [-12, 14]], 3.15);
    for (const x of [1.5, 7.5]) { const z = .1 + (x + 2.3) * .12 + .7; P.kast(PU, x, .4, z, x + 2.2, .48, z + .45); P.kast(PU, x, .55, z - .12, x + 2.2, .95, z - .04); for (const u of [x + .1, x + 2]) P.kast(TU, u, 0, z + .05, u + .1, .4, z + .4); K.takista(x, 0, z - .12, x + 2.2, .45, z + .45); K.iste(x + 1.1, z + .25, 0, { h: .48, y: 0 }); }
    // platforms: kerbs, numbers
    const numbrid = K.tex(192, 64, g => { g.fillStyle = '#f2b92a'; g.fillRect(0, 0, 192, 64); g.fillStyle = '#14181e'; g.font = 'bold 50px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 3; i++) g.fillText(i + 1, 32 + i * 64, 35); });
    for (const [i, x] of [[1, -11], [2, 0], [3, 11]]) { P.kast(0xbcb8ac, x - 4.5, -.3, 15.3, x + 4.5, .09, 15.8); P.kast(TU, x + 3.8, 0, 15.3, x + 3.92, 2.5, 15.42); K.takista(x + 3.75, 0, 15.25, x + 3.95, 2.5, 15.45); for (const a of [0, PI]) { const q = new T.PlaneGeometry(.7, .7), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) + i - 1) / 3); K.mesh(q, numbrid, x + 3.86, 2.75, 15.36 + (a ? -.08 : .08)).rotation.y = a; } }
    // the bus at the second platform
    { const x0 = -5.5, x1 = 5.5, z0 = 16.2, z1 = 18.75; P.kast(0xf2f0e8, x0, .45, z0, x1, 3, z1); P.kast(SI, x0 - .01, .45, z0 - .01, x1 + .01, 1.15, z1 + .01); P.kast(KO, x0 - .02, 1.15, z0 - .02, x1 + .02, 1.3, z1 + .02);
      for (let x = x0 + .4; x < x1 - 2.6; x += 1.45) for (const [a, b] of [[z0 - .03, z0], [z1, z1 + .03]]) P.kast(KL, x, 1.55, a, x + 1.25, 2.6, b);
      P.kast(KL, x1, 1.4, z0 + .15, x1 + .03, 2.65, z1 - .15); P.kast(KL, x0 - .03, 1.7, z0 + .3, x0, 2.6, z1 - .3); P.kast(TU, x1 - 1.9, .5, z0 - .05, x1 - .8, 2.6, z0 - .02);
      for (const x of [x0 + 1.7, x1 - 2.7]) for (const z of [z0 + .1, z1 - .1]) { const r = K.mesh(new T.CylinderGeometry(.5, .5, .34, 12), K.mat(0x1c1c1e), x, .5, z); r.rotation.x = H2; }
      const m = K.silt('ÜKSKÕIK KUHU', 2.2, .34, { bg: '#0b0d12', fg: '#ffd23a' }); m.position.set(x1 + .05, 2.83, (z0 + z1) / 2); m.rotation.y = H2; K.takista(x0, 0, z0, x1, 3, z1); }
    P.lopp();
    K.uks(-7, 7.35, .266, { to: 'sees', label: 'Mine ooteruumi', w: 2 });
    K.tegu({ id: 'buss', x: 3.6, z: 15.2, r: 1.6, label: 'Sõida ükskõik kuhu, 3 €', fn: () => loosisoit(G()) });
    jutt(K, 'ratas', -3.8, 15, 'Löö rehvi', ['kumm mis kumm', 'juht vaatas peeglist. halvasti', 'sain aru, rehv on korras'], 1.3, () => heli(K, 'kolks'));
    K.inimene({ x: 4.8, z: 14.4, a: PI + .5, nimi: 'bussijuht Arvo', jutt: ['ma ei tea ka, kuhu me läheme', 'pilet enne, küsimused pärast', 'jäätisega sisse ei saa', 'viimane buss läks. see on eelviimane'], look: { top: 0x2a4a7a, hair: 0x8a8a8a, age: 56 } });
  }
  // is the point inside the outline
  function ala(x, z) { let s = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const [a, b] = R[i], [c, d] = R[j]; if (b > z != d > z && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; }
  // ---------- the waiting room
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -13.5, x1 = -4.8, z0 = -3.4, z1 = 5.2, h = 3.3;
    const sein = (a, b, c, d, q = {}) => K.sein(a, b, c, d, { h, t: .2, m: K.mat(0xe6dfc8), piit: K.mat(TU), ...q });
    sein(x0, z0, x1, z0, { aken: [[2.2, 1.8, 1, 2.5], [6.4, 1.8, 1, 2.5]] }); sein(x0, z1, x1, z1, { aken: [[1.4, 1.8, .9, 2.5], [3.8, 1.8, .9, 2.5]] }); sein(x0, z0, x0, z1); sein(x1, z0, x1, z1);
    P.nel(0xb4aea0, [x0, .01, z1], [x1, .01, z1], [x1, .01, z0], [x0, .01, z0]); P.nel(VA, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); K.pind(x0 - .3, z0 - .3, x1 + .3, z1 + .5, 0);
    for (let x = x0 + .4; x < x1; x += 1.2) for (let z = z0 + .4; z < z1; z += 1.2) if ((Math.round(x * 5 + z * 5) & 1) == 0) P.nel(0x9a9488, [x, .015, z + .6], [x + .6, .015, z + .6], [x + .6, .015, z], [x, .015, z]);
    P.kast(TU, -8.15, 0, z1 - .14, -5.85, 2.5, z1 - .11); for (const q of [-.52, .52]) P.kast(KL, -7 + q - .46, .08, z1 - .17, -7 + q + .46, 2.35, z1 - .14); K.uks(-7, z1, PI, { to: null, label: 'Mine perroonile', w: 2 });
    for (const x of [-11.5, -7]) P.kast(0xfff6dc, x - .7, h - .05, .4, x + .7, h - .02, .7);
    // ticket window
    P.kast(SI, x0 + .1, 0, -2.2, x0 + 1.3, 1.05, .2); P.kast(PU, x0 + .1, 1.05, -2.3, x0 + 1.42, 1.12, .3); K.takista(x0 + .1, 0, -2.2, x0 + 1.3, 1.1, .2); for (const z of [-2.2, -1, .15]) P.kast(TU, x0 + 1.24, 1.12, z - .03, x0 + 1.3, 2.3, z + .03); P.kast(TU, x0 + 1.24, 2.3, -2.23, x0 + 1.3, 2.38, .18);
    { const m = K.silt('PILETID', 2.2, .42, { bg: '#f2b92a', fg: '#14181e' }); m.position.set(x0 + 1.32, 2.65, -1); m.rotation.y = H2; }
    const kassa = K.inimene({ x: x0 + .5, z: -1.6, a: H2, nimi: 'kassapidaja Silvi', jutt: ['kuhu? ükskõik kuhu on kolm eurot', 'sularaha, palun', 'Tallinna buss läks just', 'ma lõpetan viis minutit varem', 'ära koputa klaasile'], look: { top: 0x6a2a4a, hair: 0xb8702a, age: 52, female: 1, glasses: 1 } });
    K.tegu({ id: 'pilet', x: x0 + 2.1, z: -.4, r: 1.2, label: 'Osta pilet ükskõik kuhu, 3 €', fn: () => loosisoit(G()) });
    // timetable
    { const m = K.silt('VÄLJUMISED\nTALLINN  peaaegu\nPÄRNU  oli\nTARTU  homme\nÜKSKÕIK KUHU  kohe', 2.8, 1.8, { bg: '#0b1018', fg: '#ffd23a' }); m.position.set(-9, 1.9, z0 + .12); }
    jutt(K, 'graafik', -9, -2.2, 'Uuri sõiduplaani', ['Tartu buss: homme', 'Pärnu buss: oli', 'keegi on 7 ära kraapinud', 'kõik teed viivad Kohilasse'], 1.2, () => punkt(K, 'graafik', 20, 'said sõiduplaanist aru'));
    // benches, back to back
    for (const [z, a] of [[1.2, PI], [1.75, 0]]) { for (let i = 0; i < 4; i++) { const x = -11.2 + i * .6; P.kast(KO, x, .4, z - .24, x + .52, .48, z + .24); P.kast(KO, x, .48, a ? z + .2 : z - .27, x + .52, .95, a ? z + .27 : z - .2); P.kast(TU, x + .22, 0, z - .1, x + .3, .4, z + .1); } K.takista(-11.2, 0, z - .24, -8.8, .45, z + .24); K.iste(-10.9, z, a, { h: .48, y: 0 }); K.iste(-9.1, z, a, { h: .48, y: 0 }); }
    K.inimene({ x: -10, z: 1.75, y: 0, a: 0, pose: 'istub', nimi: 'ootaja Harri', jutt: ['ootan Haapsalu bussi. teisipäevast', 'zzz... mis peatus', 'kott on minu padi', 'ära istu selle nätsu peale'], look: { top: 0x4a5a3a, hair: 0xa8a8a0, age: 67 } });
    // coffee machine, pies, the toilet door
    P.kast(0x8a2a24, x1 - .85, 0, -2.9, x1 - .12, 2, -1.9); P.kast(TU, x1 - .88, .9, -2.75, x1 - .85, 1.3, -2.25); P.kast(VA, x1 - .88, 1.45, -2.75, x1 - .85, 1.85, -2.05); K.takista(x1 - .85, 0, -2.9, x1, 2, -1.9);
    const tops = new T.Mesh(new T.CylinderGeometry(.05, .04, .12, 8), K.mat(VA)); tops.position.set(x1 - .92, .97, -2.5); tops.visible = false; K.g.add(tops); K.lahti(tops);
    K.tegu({ id: 'kohv', x: x1 - 1.6, z: -2.4, r: 1.1, label: 'Võta automaadikohv, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'münti pole', 2); tops.visible = true; heli(K, 'klirin'); hiljem(K, 1.4, () => { tops.visible = false; g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu münt', 'kuum! AI', 'see oli supp v']), 2.4); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); punkt(K, 'kohv', 30, 'jõid bussijaama kohvi'); }); } });
    P.kast(PU, x1 - .9, 0, .2, x1 - .12, 1, 2.2); P.kast(VA, x1 - 1, 1, .15, x1 - .1, 1.05, 2.25); K.takista(x1 - .9, 0, .2, x1, 1.05, 2.2); for (let i = 0; i < 9; i++) P.kast(0xc8883a, x1 - .75 + (i % 3) * .2, 1.05, .5 + (i / 3 | 0) * .45, x1 - .6 + (i % 3) * .2, 1.14, .75 + (i / 3 | 0) * .45);
    K.tegu({ id: 'pirukas', x: x1 - 1.6, z: 1.2, r: 1.1, label: 'Osta pirukas, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(g.P, 'pirukas jääb ootama', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['eilne, aga julge', 'kapsaga. vist', 'see reisib minuga kaasa']), 2.4); punkt(K, 'pirukas', 30, 'sõid jaamapiruka'); } });
    P.kast(0x5a6a7a, -12.9, 0, z1 - .14, -11.9, 2.1, z1 - .11); { const m = K.silt('WC', .5, .28, { bg: '#ffffff', fg: '#14181e' }); m.position.set(-12.4, 1.7, z1 - .16); m.rotation.y = PI; }
    jutt(K, 'wc', -12.4, 4.2, 'Proovi WC ust', ['kinni', 'seest öeldi: KINNI', 'võti on kassas. kassa on lõunal'], 1.1, () => heli(K, 'kolks'));
    P.lopp(); K.valgus(-9.2, 2.9, .8, 0xfff2d8, 10, 12);
  }
  Koht({ id: 'rapla_bussijaam', nimi: 'Rapla bussijaam', x: 3692, z: 46539, a: -2.356, r: 30, kaugus: 350, etak: [5766039], takso: [3661.8, 46548.9, 1.89], valis, sees: { sees: { h: 3.3, valis: true, tee } }, tapp: [] });
}
