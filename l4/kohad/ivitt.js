// iVitt on the ground floor of Tartu mnt 52: the house stays, the sign and the shop window are ours, the shop inside is built by hand. Frame: the middle of the door, +z out to Tartu mnt, +x to the right when one looks in.
{
  const PI = Math.PI, T = THREE, R = s => s.split(' | '), eur = n => `${n % 1 ? n.toFixed(2).replace('.', ',') : n} €`;
  const muuja = { nimi: 'Raimo, müüja', look: { age: 34, naine: 0, muscle: 1, w: 1.55, height: 1.08, belly: -.3, hairStyle: 'kiilas', habe: 1, skin: 0xc98a5a, top: 0x101114, bottom: 0x2b2d33, kasivars: 1 },
    jutt: R('ma ei ole suur, ruum on väike | kael läks ära aastal 17, enam ei otsi | proovi enne, sure pärast | mul on selg nagu kapiuks, ei käi kinni | pulbrit ei tohi nuusutada. küsi kuidas ma tean | ma söön kella kohta, iga minut | sinu biitsepsil on ema nägu | allahindlus on neile, kes tõstavad') };
  const VAENE = R('raha ka. lihast ma ei võta | sa maksad sentides ja ma loen kätekõverdustega | kaart ütles ei ja tegi ühe kükki | vaene keha on tasuta, pulber mitte');
  const MAKSIS = R('tubli. nüüd ära sure mu poes | kviitungit ei anna, anna käsi | see purk on su uus isa | raha läks, veen tuli');
  const TOMBED = R('ÜKS | KAKS | see oli peaaegu lõug | NELI, ema näeks | jalad siputavad, ei loe | KUUS, biitseps küsib advokaati | SEITSE, näen Ülemistet | KAHEKSA, käed lahkusid töölt | ÜHEKSA, see pole enam mina | KÜMME, loll nagu kang | ÜKSTEIST, keegi filmigu | KAKSTEIST, ma olen nüüd ahv');
  const PEEGEL = R('see mees tahab mult midagi | vasak biitseps on ilusam, ära ütle paremale | peegel näitab rohkem kui teenin | homme alustan. jälle | mine pekki, ma olen ilus');

  function valis(K) {
    const I = K.G?.varu?.ivitt; if (!I) return K.uks(0, .35, 0, { to: 'pood', label: 'Mine iVitti', w: 1.2 });
    const B = I.ehitaja(), H = I.ehitaja();
    B.kast(-4.3, 3.05, .02, 4.3, 4.45, .16, '#101116'); H.silt('nimi', 5.6, 0, 3.87, .17); H.silt('all', 6.2, 0, 3.24, .17);
    for (const [y, c] of [[3.07, '#ff4fd0'], [4.42, '#3dffd0']]) H.kast(-4.3, y - .025, .16, 4.3, y + .025, .2, c);
    for (const s of [-1, 1]) {
      B.kast(s * 1.05 - .06, 0, .02, s * 1.05 + .06, 2.9, .12, '#2a2c33').kast(Math.min(s * 1.1, s * 4.2), 0, .02, Math.max(s * 1.1, s * 4.2), .5, .32, '#17181d').kast(Math.min(s * 1.1, s * 4.2), .5, .02, Math.max(s * 1.1, s * 4.2), 2.9, .06, '#141a24');
      ['valk', 'sult', 'kodu', 'harg'].forEach((id, i) => B.purk(id, s * (1.5 + i * .72), .5, .2, .8)); ['volt', 'podra', 'monster', 'volt', 'podra', 'monster', 'volt'].forEach((id, i) => B.purk(id, s * (1.5 + i * .39), 1.42, .14, 1.2));
      B.kast(Math.min(s * 1.2, s * 4.1), 1.36, .02, Math.max(s * 1.2, s * 4.1), 1.42, .24, '#c9ced1');
      for (const y of [.52, 2.86]) H.kast(Math.min(s * 1.12, s * 4.18), y, .06, Math.max(s * 1.12, s * 4.18), y + .04, .09, s < 0 ? '#3dffd0' : '#ff4fd0'); H.silt(s < 0 ? 'valk' : 'energia', 2.4, s * 2.65, 2.45, .07);
    }
    B.kast(-.95, 0, .02, .95, 2.7, .07, '#1d2a33').kast(-.03, 0, .06, .03, 2.7, .09, '#c9ced1').kast(-.2, 1, .07, -.14, 1.25, .12, '#c9ced1'); H.silt('pre', 1.8, 0, 2.45, .08);
    K.g.add(B.mesh(I.lit), H.mesh(I.helk));
    K.uks(0, .35, 0, { to: 'pood', label: 'Mine iVitti', w: 1.2 });
  }

  function pood(K) {
    const G = K.G; if (!G?.varu?.ivitt) { K.pind(-8, -11.5, 8, -.4, 0); K.uks(0, -.85, PI, { to: null, label: 'Mine välja' }); return; }
    const I = G.varu.ivitt, { P, say, toast, add } = G, B = I.ehitaja(), H = I.ehitaja(), X0 = -8, X1 = 8, Z0 = -11.5, Z1 = -.4, KH = 3.6;
    const sein = '#30333f', must = '#14151a', hall = '#585c66', kroom = '#c9ced1', roosa = '#ff4fd0', tyrk = '#3dffd0', kollane = '#ffe14a';
    K.pind(X0, Z0, X1, Z1, 0); for (const [a, b, c, d] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) K.takista(a, 0, b, c, KH, d);
    B.kast(X0, -.1, Z0, X1, 0, Z1, '#474b56').kast(X0, KH, Z0, X1, KH + .1, Z1, '#0c0d10').kast(X0 - .2, 0, Z0, X0, KH, Z1, sein).kast(X1, 0, Z0, X1 + .2, KH, Z1, sein).kast(X0, 0, Z0 - .2, X1, KH, Z0, sein).kast(X0, 0, Z1, X1, KH, Z1 + .2, sein);
    for (let x = X0 + 1; x < X1; x += 1) B.kast(x, .001, Z0, x + .015, .004, Z1, '#72778a'); for (let z = Z0 + 1; z < Z1; z += 1) B.kast(X0, .001, z, X1, .004, z + .015, '#72778a');
    for (const s of [-1.3, 1.3]) H.kast(s - .03, .005, -8.6, s + .03, .012, -1.2, s < 0 ? tyrk : roosa);
    // neon round the top and in the corners, lamps in the ceiling
    H.kast(X0, 3.25, Z0, X1, 3.31, Z0 + .04, tyrk).kast(X0, 3.25, Z0, X0 + .04, 3.31, Z1, roosa).kast(X1 - .04, 3.25, Z0, X1, 3.31, Z1, roosa).kast(X0, 3.25, Z1 - .04, X1, 3.31, Z1, tyrk);
    for (const [x, z] of [[X0, Z0], [X1, Z0], [X0, Z1], [X1, Z1]]) H.kast(x - .05, .1, z - .05, x + .05, 3.3, z + .05, tyrk);
    for (const x of [-4.5, 0, 4.5]) for (const z of [-3, -6, -9]) H.kast(x - .7, KH - .03, z - .07, x + .7, KH - .01, z + .07, '#dfe8ff');
    // front wall: the door and two dark windows
    B.kast(-.75, 0, Z1 - .04, .75, 2.5, Z1 - .01, '#2d4250').kast(-.02, 0, Z1 - .06, .02, 2.5, Z1 - .03, kroom).kast(.1, 1, Z1 - .09, .16, 1.3, Z1 - .04, kroom); for (const x of [-4.6, 4.6]) B.kast(x - 2, .9, Z1 - .03, x + 2, 2.7, Z1 - .01, '#18222e');
    H.silt('nimi', 2.6, -4.6, 2, Z1 - .04, PI); H.silt('vargus', 2.4, 4.6, 2, Z1 - .04, PI);
    for (const x of [-.95, .95]) B.kast(x - .06, 0, -1.25, x + .06, 1.3, -1.19, kroom); H.kast(-1.01, 1.3, -1.25, -.89, 1.36, -1.19, '#ff5040').kast(.89, 1.3, -1.25, 1.01, 1.36, -1.19, '#ff5040');
    K.uks(0, -.85, PI, { to: null, label: 'Mine välja', w: 1.2 });

    // the things one takes: a mesh of its own, gone while it is in the hand
    const votavad = [];
    function asi(id, x, y, z, ry, k, sx, sz, on) {
      const p = I.KAUP[id], m = I.mudel(id); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(k); K.g.add(m); K.lahti(m); votavad.push({ id, m });
      const minu = () => G.S.hand == 'iv_' + id + '_m';
      K.tegu({ id: 'vota_' + id, x: sx, z: sz, r: .75, on: () => !P.sc && !P.drink && (!on || on()), label: () => minu() ? 'Pane tagasi' : `Võta ${p.nimi}`, fn: () => { if (minu()) { G.setHand(null); G.fx('hit'); return; } G.take('iv_' + id + '_m'); if (G.S.hand == 'iv_' + id + '_m') { say(P, p.liik == 'v' ? 'raske nagu Greg' : p.liik == 'e' ? p.all + '. huvitav' : 'külm, sõrmed kleepusid', 2); toast(`${p.nimi}, ${eur(p.hind)}. maksa letis`, ''); } } });
    }
    // the wall of tubs, four kinds in blocks, and the podium in front of it
    const valgud = ['valk', 'sult', 'kodu', 'harg'];
    B.kast(-5.8, 0, Z0, 3.2, 2.95, Z0 + .05, must); for (const x of [-5.8, -3.55, -1.3, .95, 3.14]) B.kast(x, 0, Z0, x + .06, 2.95, Z0 + .5, hall);
    for (let r = 0; r < 4; r++) { const y = .28 + r * .66; B.kast(-5.8, y - .05, Z0, 3.2, y, Z0 + .5, hall); H.kast(-5.8, y - .045, Z0 + .5, 3.2, y - .015, Z0 + .52, r % 2 ? roosa : tyrk); for (let i = 0; i < 20; i++) B.purk(valgud[(i / 5 | 0) % 4], -5.55 + i * .442, y, Z0 + .27, 1.1); }
    K.takista(-5.8, 0, Z0, 3.2, 2.9, Z0 + .52); H.silt('valk', 4.4, -1.3, 3.0, Z0 + .53);
    B.kast(-3.3, 0, -10.2, .7, .62, -9.5, '#17181d'); H.kast(-3.3, .56, -9.5, .7, .6, -9.48, kollane); K.takista(-3.3, 0, -10.2, .7, .62, -9.5);
    valgud.forEach((id, i) => { const x = -2.8 + i * 1; asi(id, x, .62, -9.82, 0, 1.15, x, -9.05); });

    // the fridge: two glass doors that swing
    const F0 = -4.9, F1 = -2.3, FX = -7.2;
    B.kast(X0, 0, F0 - .08, FX, .18, F1 + .08, must).kast(X0, 2.15, F0 - .08, FX + .05, 2.55, F1 + .08, must).kast(X0, 0, F0 - .08, FX, 2.15, F0, must).kast(X0, 0, F1, FX, 2.15, F1 + .08, must);
    H.kast(X0 + .01, .18, F0, X0 + .03, 2.15, F1, '#8fc8e8'); H.silt('energia', 2.3, FX + .07, 2.35, (F0 + F1) / 2, PI / 2);
    const joogid = ['volt', 'monster', 'podra'];
    for (const y of [.55, 1, 1.45]) { B.kast(X0, y - .03, F0, FX - .08, y, F1, kroom); joogid.forEach((id, c) => { for (let i = 0; i < 4; i++) for (let d = 0; d < 2; d++) if (!(y == 1.45 && i == 1 && !d)) B.purk(id, FX - .18 - d * .22, y, F0 + .14 + c * .87 + i * .19, 1.1, PI / 2); }); }
    K.takista(X0, 0, F0 - .08, FX, 2.5, F1 + .08);
    const klaas = new T.MeshBasicMaterial({ color: 0x9ad8ff, transparent: true, opacity: .16, depthWrite: false }); klaas.userData.oma = 1;
    const uksed = [[F0, 1], [F1, -1]].map(([z, s]) => { const g = new T.Group(), D = I.ehitaja(), w = (F1 - F0) / 2 - .02; g.position.set(FX + .03, 0, z); for (const [a, b] of [[0, .06], [w - .06, w]]) D.kast(-.025, .18, Math.min(a * s, b * s), .025, 2.15, Math.max(a * s, b * s), kroom); for (const y of [.18, 2.09]) D.kast(-.025, y, Math.min(0, w * s), .025, y + .06, Math.max(0, w * s), kroom); D.kast(.025, .95, s * (w - .14) - .02, .07, 1.45, s * (w - .14) + .02, must); g.add(D.mesh(I.lit)); const q = new T.Mesh(new T.PlaneGeometry(w - .12, 1.9), klaas); q.rotation.y = PI / 2; q.position.set(0, 1.16, s * w / 2); g.add(q); K.g.add(g); K.lahti(g); return { g, s }; });
    let lahti = 0, kalle = 0; const kylmas = () => { const [x, z] = G.W.kohalik(K.raam || K, P.p.x, P.p.z); return Math.hypot(x - FX, z - (F0 + F1) / 2); };
    K.tegu({ id: 'kylmik', x: FX + .9, z: (F0 + F1) / 2, r: 1.7, on: () => !P.sc && !P.drink && !lahti, label: 'Tee külmik lahti', fn: () => { lahti = 1; G.fx('open'); if (Math.random() < .5) say(P, G.pick(['külm õhk, tere vana sõber', 'siin võiks elada', 'purgid vaatavad vastu']), 2); } });
    joogid.forEach((id, c) => { const z = F0 + .14 + c * .87 + .19; asi(id, FX - .18, 1.45, z, PI / 2, 1.1, FX + .65, z, () => lahti); });

    // pre-workouts
    B.kast(X0, 0, -9, X0 + .06, 2.4, -6.2, must); for (const z of [-9, -6.26]) B.kast(X0, 0, z, X0 + .5, 2.4, z + .06, hall);
    const enne = ['jorr', 'orav', 'tirts'];
    for (const y of [.5, 1.05, 1.6]) { B.kast(X0, y - .04, -9, X0 + .5, y, -6.2, hall); H.kast(X0 + .5, y - .035, -9, X0 + .52, y - .008, -6.2, kollane); enne.forEach((id, c) => { for (let i = 0; i < 3; i++) if (!(y == 1.05 && i == 1)) B.purk(id, X0 + .3, y, -8.72 + c * .93 + (i - 1) * .24, 1.3, PI / 2); }); }
    K.takista(X0, 0, -9, X0 + .52, 2.4, -6.2); H.silt('pre', 2.6, X0 + .08, 2.6, -7.6, PI / 2);
    enne.forEach((id, c) => { const z = -8.72 + c * .93; asi(id, X0 + .36, 1.05, z, PI / 2, 1.4, X0 + 1.15, z); });

    // the shaker bar with the three powders nobody has named
    B.kast(5.6, 0, -6.8, 6.3, 1.02, -2.2, '#1b1c22').kast(5.5, 1.02, -6.9, 6.4, 1.08, -2.1, '#a8743c'); H.kast(5.57, .12, -6.8, 5.6, .16, -2.2, roosa).kast(5.57, .9, -6.8, 5.6, .93, -2.2, tyrk); H.silt('baar', 2.2, 5.57, .55, -3.5, -PI / 2);
    K.takista(5.6, 0, -6.8, 6.3, 1.1, -2.2); K.takista(6.3, 0, -6.8, X1, 1.1, -6.6);
    [['#e8e05a', -6.35], ['#d85a9a', -5.75], ['#7ad8c8', -5.15]].forEach(([c, z]) => { B.toru(5.85, 1.17, z, .13, .17, c, 12).toru(5.85, 1.285, z, .14, .05, kroom, 12).toru(5.8, 1.1, z + .2, .012, .1, kroom, 5, PI / 2); });
    H.silt('abc', 1.5, 5.57, .72, -5.75, -PI / 2);
    for (const [z, c] of [[-4.2, '#3dd0a0'], [-3.9, '#e8661c'], [-2.5, '#e8e6df']]) B.toru(5.9, 1.17, z, .055, .18, c, 10).toru(5.9, 1.28, z, .058, .04, must, 10);
    B.kast(5.75, 1.08, -3.2, 6.1, 1.2, -2.85, must).toru(5.92, 1.38, -3.02, .1, .36, '#9ab8c8', 10).toru(5.92, 1.59, -3.02, .11, .06, must, 10); // the blender
    B.kast(X1 - .35, 0, -6.6, X1, .9, -2.4, must); for (const y of [1.5, 2.05]) { B.kast(X1 - .3, y - .04, -6.6, X1, y, -2.4, hall); for (let i = 0; i < 11; i++) B.purk(enne[(i + (y > 2 ? 1 : 0)) % 3], X1 - .16, y, -6.35 + i * .37, 1.4, -PI / 2); } H.silt('baar', 3, X1 - .02, 2.65, -4.5, -PI / 2);
    const raimo = K.inimene({ x: 7, z: -4.4, a: -PI / 2, pose: 'seisab', ...muuja }), ut = (s, t = 3) => say(raimo, s, t);
    const kaes = () => G.S.hand?.startsWith('iv_') && G.S.hand.endsWith('_m') && G.S.hand.slice(3, -2);
    K.tegu({ id: 'maksa', x: 4.9, z: -3.6, r: 1.4, on: () => !P.sc && !P.drink && !!kaes(), label: () => { const p = I.KAUP[kaes()]; return p ? `Maksa ${p.nimi}, ${eur(p.hind)}` : 'Maksa'; }, fn: () => {
      const id = kaes(), p = I.KAUP[id]; if (!p) return; const ei = I.kontroll?.(id); if (ei?.ei) return ut(ei.ei, 3.4);
      if (!ei?.volg && !G.maksa(p.hind)) return ut(G.pick(VAENE), 3); G.setHand(id == 'monster' ? 'monster' : 'iv_' + id); G.fx('cash'); if (!ei?.volg) toast(`-${p.hind} €  ${p.nimi}`, ''); add(20, `ostsid: ${p.nimi}`);
      ut(ei?.volg || (p.liik == 'e' ? 'segasin ära. joo, enne kui settib' : G.pick(MAKSIS)), 3); } });
    K.tegu({ id: 'alusta', taga: 1, x: 4.9, z: -2.4, r: 1.4, on: () => !P.sc && !!G.ules?.saab('ivitt') && !kaes(), label: 'Küsi trennieelset', fn: () => G.ules.alusta('ivitt') });

    // the corner for trying it out: rubber floor, dumbbells, a bar to pull oneself up on, the mirror
    B.kast(3.5, .002, Z0, X1, .02, -7.5, '#46282c'); H.kast(3.5, .02, -7.55, X1, .028, -7.5, '#ff5040'); H.silt('joud', 2.4, 5, 2.7, Z0 + .03);
    const hantel = (D, x, y, z, r = .09) => D.toru(x, y, z, .025, .34, kroom, 6, PI / 2).toru(x, y, z - .15, r, .08, '#8d929c', 10, PI / 2).toru(x, y, z + .15, r, .08, '#8d929c', 10, PI / 2);
    for (const [y, z] of [[.45, -10.95], [.9, -11.2]]) { B.kast(3.7, y - .05, z - .2, 5.9, y, z + .2, '#8a2a24'); for (let i = 0; i < 6; i++) hantel(B, 3.9 + i * .37, y + .09 + i * .006, z, .07 + i * .008); } for (const x of [3.7, 5.84]) B.kast(x, 0, -11.4, x + .06, .9, -10.75, hall); K.takista(3.7, 0, Z0, 5.9, 1.05, -10.75);
    const PY = 2.33, PX = 6.9, PZ = -9.7; for (const x of [PX - .7, PX + .7]) { B.toru(x, (PY + .1) / 2, PZ, .045, PY + .1, '#c72a25', 8).kast(x - .06, 0, PZ - .5, x + .06, .05, PZ + .5, must); K.ring(x, PZ, .08); } B.toru(PX, PY, PZ, .028, 1.5, kroom, 8, 0, PI / 2);
    B.kast(X1 - .03, .15, -11.2, X1 - .01, 2.6, -8, '#8fa8b8').kast(X1 - .06, .1, -11.25, X1 - .02, .15, -7.95, kroom).kast(X1 - .06, 2.6, -11.25, X1 - .02, 2.65, -7.95, kroom); for (const z of [-11.2, -9.6, -8]) B.kast(X1 - .06, .15, z - .025, X1 - .02, 2.6, z + .025, kroom); for (const [y, z, l] of [[1.9, -10.6, .7], [1.6, -10.3, 1.1], [1.4, -8.9, .6]]) H.geo(new T.BoxGeometry(.005, .035, l), '#e8f4ff', X1 - .035, y, z, 0, .8);
    K.g.add(B.mesh(I.lit), H.mesh(I.helk));
    for (const [x, y, z, c, p] of [[-4.5, 3, -6.5, 0xcfe0ff, 9], [1.5, 2.8, -9, 0xffa0e0, 6], [5, 2.8, -4, 0xfff0d8, 7]]) K.valgus(x, y, z, c, p, 9);

    // lifting: the player is held by P.sc until he lets go
    let harj = null;
    const lopeta = () => { if (!harj) return; const h = harj; harj = null; for (const m of h.m) m.removeFromParent(); if (P.sc === h.sc) G.pysti(); };
    function alusta(liik, x, z, a, cam, pose) {
      if (G.S.hand) G.setHand(null); const q = G.koht(K, x, z, a), sc = P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, eye: 1.5, cam: [q.face + PI + cam[0], cam[1], cam[2]], out: [P.p.x, P.p.y, P.p.z, P.face], pose: (m, t) => { if (harj) pose(m, t, harj.q, harj); } }; harj = { liik, sc, q: 0, t: 0, n: 0, m: [] }; return harj;
    }
    const lae = () => G.S.ivitt?.boost > 0;
    K.tegu({ id: 'tombed', x: PX, z: PZ + 1, r: 1.3, on: () => !P.sc && !P.drink, label: 'Tee lõuatõmbeid', fn: () => { alusta('loug', PX, PZ, 0, [-.5, .12, 3.4], (m, t, q) => {
      const s = m.suurus || 1; G.pose(m, t, 0); m.body.position.y = (PY + .04) / s - 2.04 * m.body.scale.y + q * .5; for (const [a, k] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-3.05 + q * 1.35, 0, k * (.12 + q * .35)); a.userData.k.rotation.x = -q * 2.1; } for (const l of [m.legL, m.legR]) { l.rotation.x = .1; l.userData.k.rotation.x = .5 + q * .4 + (lae() ? Math.sin(t * 9) * .12 : 0); } m.head.rotation.x = -.25 * q; }); say(P, lae() ? 'ma tõmban terve maja üles' : 'see toru on kõrgemal kui eile', 2); } });
    K.tegu({ id: 'tomba', sc: 1, x: PX, z: PZ, r: 3, on: () => harj?.liik == 'loug', label: 'Tõmba', fn: () => { if (harj.t > 0) return; harj.t = lae() ? .9 : 1.3; harj.T = harj.t; G.fx('swing'); } });
    K.tegu({ id: 'hantlid', x: 4.8, z: -10.1, r: 1.3, on: () => !P.sc && !P.drink, label: 'Võta hantlid', fn: () => { const h = alusta('hantel', 4.8, -10.2, 0, [-.35, .12, 2.8], (m, t, q, h) => { G.pose(m, t, 0); [[m.armL, 0], [m.armR, 1]].forEach(([a, i]) => { const v = h.n % 2 == i ? q : .05; a.rotation.set(-.12 - v * .2, 0, i ? -.2 : .2); a.userData.k.rotation.x = -.15 - v * 2.1; }); m.torso.rotation.x = -.08 * q; }); const m = G.ALL[G.who].m; for (const p of [m.hand, m.armL.userData.k]) { const D = I.ehitaja(); hantel(D, 0, 0, 0, .085); const o = D.mesh(I.lit); o.rotation.y = PI / 2; o.position.y = p === m.hand ? -.02 : -.34; p.add(o); h.m.push(o); } G.fx('clank'); } });
    K.tegu({ id: 'tosta', sc: 1, x: 4.8, z: -10.2, r: 3, on: () => harj?.liik == 'hantel', label: 'Tõsta', fn: () => { if (harj.t > 0) return; harj.t = lae() ? .8 : 1.2; harj.T = harj.t; G.fx('swing'); } });
    K.tegu({ id: 'aitab', sc: 1, x: 5.8, z: -10, r: 4, on: () => !!harj, label: () => harj?.liik == 'hantel' ? 'Pane hantlid tagasi' : 'Lase lahti', fn: () => { const h = harj; lopeta(); G.fx(h.liik == 'hantel' ? 'clank' : 'hit'); if (h.n) add(10 * h.n, h.liik == 'loug' ? `${h.n} lõuatõmmet` : `${h.n} korda biitsepsit`); } });
    K.tegu({ id: 'peegel', x: 7.1, z: -9, r: 1.1, on: () => !P.sc && !P.drink, label: 'Poseeri peeglis', fn: () => { const h = alusta('peegel', 6.9, -9, PI / 2, [PI + .75, .14, 2.8], (m, t) => { G.pose(m, t, 0); for (const [a, k] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(0, 0, k * 1.55); a.userData.k.rotation.set(-.1, 0, k * (1.7 + Math.sin(t * 6) * .12)); } }); say(P, G.pick(PEEGEL), 2.6); G.hiljem(2.8, () => { if (harj === h) lopeta(); }); } });

    let oli = 0;
    K.tick(dt => {
      for (const q of votavad) q.m.visible = G.S.hand != 'iv_' + q.id + '_m';
      if (lahti && kylmas() > 3.2) { lahti = 0; G.fx('hit'); }
      if (kalle != lahti) { kalle = lahti ? Math.min(1, kalle + dt * 2.2) : Math.max(0, kalle - dt * 2.8); for (const u of uksed) u.g.rotation.y = u.s * 1.75 * kalle * kalle * (3 - 2 * kalle); }
      if (!harj) return; if (P.sc !== harj.sc) { lopeta(); return; }
      if (harj.t > 0) { harj.t -= dt; harj.q = Math.sin(PI * Math.min(1, 1 - harj.t / harj.T)); if (harj.t < harj.T / 2 && oli <= 0) { oli = 1; say(P, TOMBED[Math.min(harj.n, TOMBED.length - 1)], 1.2); } if (harj.t <= 0) { harj.q = 0; oli = 0; harj.n++; if (harj.liik == 'loug' && harj.n >= (lae() ? 12 : 7)) { const n = harj.n; lopeta(); G.fx('hit'); toast('kukkusid alla nagu kartulikott', 'bad'); add(10 * n, `${n} lõuatõmmet`); } } }
    });
    if (Math.random() < .7) G.hiljem(1.2, () => { if (G.tuba?.r.id == 'ivitt') ut(G.pick(['tere. kingad võib jalga jätta, lihased ka', 'täna on uus maitse: maitsetu', 'mis me kasvatame täna', 'proovi enne ei küsi, pärast ei mäleta']), 3); });
  }

  Koht({ id: 'ivitt', nimi: 'iVitt, toidulisandid', x: 1848.4, z: -231.5, a: 141.5 * PI / 180, r: 12, kaugus: 180, etak: [7033473], jata: true, takso: [1856, -241, -38.5 * PI / 180], tapp: ['ivitt', 'toidulisand', 'valk', 'pre-workout', 'energiajook'],
    valis, sees: { pood: { valis: false, h: 3.6, valgus: { taevas: 0xe4e8ff, maa: 0x8a70a0, jou: 2.3 }, tee: pood } } });
}
