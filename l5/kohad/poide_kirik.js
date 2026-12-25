// Pöide Maarja kirik: the huge worn fortress church, the west tower as wide as the nave with the old lightning crack, buttresses, narrow lancets; inside bare stone, groin vaults on carved corbels and a rib-vaulted choir. Frame: the real outline, +x east.
{
  const PI = Math.PI, H2 = PI / 2, KA = 0xa89e86, RI = 0x9c927c, PU = 0x46301e, KV = 0x6e4438, PR = 0x3a362e;
  const kere = (K, P, lahe) => {
    const L = LAAS_K, S = LAAS_S, M = lahe ? L.kivi(K) : 0xbdb59e, plokk = (x0, z0, x1, z1, h, top) => S.plokk(K, P, M, x0, z0, x1, z1, h, top);
    // the tower and its low cap
    plokk(-28.3, -2.1, -14, 11.7, 23); P.toru(0x55504a, -21.15, 23, 4.8, 10.3, .2, 7.4, 4, PI / 4);
    // the long nave and choir
    plokk(-14, -2.1, 25.3, 11.2, 12.4); L.katus(P, -14, -2.1, 25.3, 11.2, 12.4, 21, KV, M);
    // what is left against the north side
    plokk(-8.4, -8.6, 4.5, -2.1, 3.8, RI); for (const [x0, x1, h] of [[-8.4, -6, 1.6], [-4.5, -2, .7], [0, 1.6, 2.1], [3.2, 4.5, 1.1]]) P.kast(M, x0, 3.8, -8.6, x1, 3.8 + h, -7.8);
    plokk(23.2, -16.6, 28, -2.1, 4.6, RI); P.kast(M, 23.2, 4.6, -16.6, 25, 6, -13);
    if (!lahe) return;
    for (const x of [-7, 2.5, 12, 21]) S.tugi(K, P, M, x, 11.2, 0, 10, 1.8, 1.6);
    for (const x of [10, 19]) S.tugi(K, P, M, x, -2.1, PI, 9.4, 1.8, 1.5);
    for (const [x, z, a] of [[-27.2, 11.7, 0], [-28.3, 10.6, -H2], [-28.3, -1, -H2], [-27.2, -2.1, PI]]) S.tugi(K, P, M, x, z, a, 9, 1.7, 1.3);
    S.tugi(K, P, M, 25.3, 10.2, H2, 8, 1.6, 1.3); S.tugi(K, P, M, 25.3, -1.2, H2, 8, 1.6, 1.3);
    for (const x of [-2.2, 7, 16.5]) L.aken(P, x, 5, 11.2, 0, .8, 5); for (const x of [13, 21]) L.aken(P, x, 5, -2.1, PI, .8, 5); L.aken(P, 25.3, 4.4, 4.55, H2, 3, 6);
    P.kast(RI, -28.5, 14, -2.3, -13.8, 14.3, 11.9);
    for (const [x, z, a] of [[-21.15, 11.7, 0], [-28.3, 4.8, -H2], [-21.15, -2.1, PI], [-14, 4.8, H2]]) for (const d of [-1.3, 1.3]) { const X = x + d * Math.cos(a), Z = z - d * Math.sin(a); L.kaar(P, KA, X, 17.6, Z, a, 1.3, 2.9, .03); L.kaar(P, 0x26282c, X, 17.75, Z, a, .9, 2.5, .06); }
    // the crack left by the lightning
    { let z = 4.2, y = 23; for (const [dz, dy] of [[.5, -2.4], [-.7, -1.8], [.4, -2.6], [.6, -1.4], [-.4, -2.8], [.3, -2]]) { P.nel(PR, [-28.33, y, z - .09], [-28.33, y, z + .09], [-28.33, y + dy, z + dz + .07], [-28.33, y + dy, z + dz - .07], [-1, 0, 0]); z += dz; y += dy; } }
    L.aken(P, -28.3, 6, 4.8, -H2, 1, 3.6);
    // the stepped portal with its trefoil on the south face of the tower, the bricked one further east
    for (const [w, h, c, d] of [[4, 5, KA, .03], [3.4, 4.6, 0xc2b8a0, .06], [2.8, 4.2, RI, .09]]) L.kaar(P, c, -21, 0, 11.7, 0, w, h, d); L.kaar(P, PU, -21, 0, 11.7, 0, 2, 3.5, .13);
    for (const [x, y] of [[-21.3, 2.9], [-20.7, 2.9], [-21, 3.25]]) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = (i + 1) / 8 * PI * 2; P.kolm(0xd0c6ae, [x, y, 11.86], [x + Math.cos(a) * .3, y + Math.sin(a) * .3, 11.86], [x + Math.cos(b) * .3, y + Math.sin(b) * .3, 11.86], [0, 0, 1]); }
    L.kaar(P, KA, -11, 0, 11.2, 0, 2.6, 3.8, .03); L.kaar(P, 0x8a806c, -11, 0, 11.2, 0, 2, 3.4, .06);
  };
  Koht({
    id: 'poide_kirik', nimi: 'Pöide kirik', x: -97443, z: 102128, a: .075, r: 42, kaugus: 800, etak: [541293], takso: [-97496, 102153, 3],
    valis(K) {
      const P = LAAS_K.pliiats(K); kere(K, P, 1); P.lopp();
      K.uks(-21, 11.85, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      LAAS_S.tekst(K, 'PÖIDE MAARJA KIRIK\nsaare suurim üksiklööv', 2.2, .75, -17.2, 1.7, 11.76, 0);
      K.tegu({ id: 'pragu', x: -31, z: 4.8, r: 2.8, label: 'Vaata pragu', fn: () => { K.G.say(K.G.P, K.pick(['1940 lõi välk sisse', 'see pragu on minust vanem', 'ja torn seisab ikka']), 2.6); if (!K.o.pragu) { K.o.pragu = 1; K.G.add(30, 'leidsid välgu jälje'); } } });
      K.inimene({ x: -18, z: 14.5, a: -.2, nimi: 'külamees Aivar', pose: 'seisab', jutt: ['suur nagu küün, ainult vanem', 'linnus oli siin enne kirikut', 'sees on tühi ja uhke', 'torni otsa ei saa, ära küsi', 'mine võlvide alla, hüüa'], look: { top: 0x54483a, hair: 0x7a6a58, age: 55 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 14, valgus: { taevas: 0xe8ecf0, maa: 0x6a6254 }, tee(K) {
        const L = LAAS_K, S = LAAS_S, P = L.pliiats(K), o = K.o, G = () => K.G, say = (w, s = 2.6) => K.G.say(K.G.P, w, s);
        const SE = L.kivi(K), tk = (x0, z0, x1, z1, y1 = 5) => K.takista(x0, -1, z0, x1, y1, z1);
        K.pind(-27, 0, -15.2, 10.4, 0); K.pind(-15.2, 2.4, -14, 7.2, 0); K.pind(-14, -.8, 8.6, 10, 0); K.pind(8.6, 1.4, 9.6, 8, 0); K.pind(9.6, -.4, 24, 9.6, x => x > 19 ? .17 : 0);
        for (const [x0, x1, z0, z1, y] of [[-27, -15.2, 0, 10.4, 0], [-15.2, -14, 2.4, 7.2, 0], [-14, 8.6, -.8, 10, 0], [8.6, 9.6, 1.4, 8, 0], [9.6, 19, -.4, 9.6, 0], [19, 24, -.4, 9.6, .17]]) { const nx = Math.ceil((x1 - x0) / 1.6), nz = Math.ceil((z1 - z0) / 1.6); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz; P.nel([0x8c8674, 0x9a9380, 0x827b6a, 0x938c7a][(i * 3 + j * 5) % 4], [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]); } }
        // the tower hall
        S.tahk(P, SE, -27, 0, -15.2, 0, 0, 9, [0, 0, 1]); S.tahk(P, SE, -15.2, 10.4, -27, 10.4, 0, 9, [0, 0, -1]); S.tahk(P, SE, -27, 10.4, -27, 0, 0, 9, [1, 0, 0]); P.nel(0x6a5a44, [-27, 9, 0], [-14.6, 9, 0], [-14.6, 9, 10.4], [-27, 9, 10.4], [0, -1, 0]); for (let x = -25.6; x < -15; x += 2.4) P.kast(PU, x - .15, 8.7, 0, x + .15, 9, 10.4);
        tk(-27.6, -.6, -15.2, 0); tk(-27.6, 10.4, -15.2, 11); tk(-27.6, -.6, -27, 11);
        L.sein(K, P, 'z', -14.6, -.8, 10.4, 12.4, { t: 1.2, m: SE, serv: RI, aken: [[4.8, 4.6, 0, 3.4, 2.4]] }); tk(-15.2, -1.4, -14, 0);
        // nave: two square bays of groin vaults and the heavy arch between
        S.tahk(P, SE, -14, -.8, 8.6, -.8, 0, 12.4, [0, 0, 1]); S.tahk(P, SE, 8.6, 10, -14, 10, 0, 12.4, [0, 0, -1]); tk(-14, -1.4, 8.6, -.8); tk(-14, 10, 8.6, 10.6); tk(-14.6, 10, -14, 11);
        S.volv(P, SE, -14, -.8, -2.7, 10, 4.6, 12, undefined, 10); S.volv(P, SE, -2.7, -.8, 8.6, 10, 4.6, 12, undefined, 10);
        const arc = t => 4.6 + 7.4 * (1 - Math.pow(Math.abs(2 * t - 1), 1.7));
        for (let i = 0; i < 16; i++) { const a = i / 16, b = (i + 1) / 16, za = -.8 + 10.8 * a, zb = -.8 + 10.8 * b, ya = arc(a) - .5, yb = arc(b) - .5; P.nel(RI, [-3.2, ya, za], [-2.2, ya, za], [-2.2, yb, zb], [-3.2, yb, zb], [0, -1, 0]); for (const [x, s] of [[-3.2, -1], [-2.2, 1]]) P.nel(KA, [x, ya, za], [x, yb, zb], [x, yb + .5, zb], [x, ya + .5, za], [s, 0, 0]); }
        const PEAD = [[-2.7, -.62, 0], [-2.7, 9.82, PI], [-13.7, -.62, 0], [-13.7, 9.82, PI], [8.3, -.62, 0], [8.3, 9.82, PI]];
        for (const [x, z, a] of PEAD) { P.toru(KA, x, 3.9, z, .16, .42, .7, 6); S.kurat(P, x, 3.55, z + (a ? -.16 : .16), a, 1.1); }
        // choir arch, rib vault on shafts with leaf capitals, niches
        L.sein(K, P, 'z', 9.1, -.8, 10, 12.4, { t: 1, m: SE, serv: RI, aken: [[4.7, 6.6, 0, 4.4, 4]] });
        S.tahk(P, SE, 9.6, -.4, 24, -.4, 0, 12, [0, 0, 1]); S.tahk(P, SE, 24, 9.6, 9.6, 9.6, 0, 12, [0, 0, -1]); S.tahk(P, SE, 24, -.4, 24, 9.6, 0, 12, [-1, 0, 0]); tk(9.6, -1, 24.6, -.4); tk(9.6, 9.6, 24.6, 10.2); tk(24, -1, 24.6, 10.2);
        S.volv(P, SE, 9.6, -.4, 24, 9.6, 4.2, 11.4, RI, 10);
        for (const x of [9.8, 23.8]) for (const z of [-.2, 9.4]) { P.toru(KA, x, 0, z, .24, .24, 4, 8); P.toru(0x8a9468, x, 3.95, z, .26, .46, .45, 8); K.ring(x, z, .3, 0, 5); }
        const kl = K.mat(0xa8bcc8, { emissive: 0x58646e });
        for (const x of [-6.2, 4]) L.aken(P, x, 5, 9.98, PI, .8, 4.6, RI, kl); L.aken(P, 16.5, 5, 9.58, PI, .8, 4.6, RI, kl); for (const x of [13, 21]) L.aken(P, x, 5, -.38, 0, .8, 4.6, RI, kl); L.aken(P, 23.98, 4, 4.6, -H2, 3, 5.8, RI, kl);
        for (const x of [14.5, 19]) { L.kaar(P, KA, x, .9, 9.58, PI, 1.3, 1.6, .03); L.kaar(P, 0x443e32, x, 1, 9.58, PI, 1, 1.35, .06); }
        L.kaar(P, KA, -21, 0, 10.38, PI, 2.8, 3.9, .03); L.kaar(P, PU, -21, 0, 10.38, PI, 2.1, 3.5, .06); K.uks(-21, 10.4, PI, { to: null, label: 'Mine välja', w: 2.2 });
        // a plain altar, the scaffold of the slow repair, fallen stones
        P.kast(KA, 22, .17, 3.4, 23, 1.2, 5.8); P.kast(0xb4ac98, 21.9, 1.2, 3.3, 23.1, 1.3, 5.9); tk(21.9, 3.3, 23.2, 5.9, 1.6); P.kast(PU, 22.4, 1.3, 4.52, 22.52, 2.6, 4.68); P.kast(PU, 22.4, 2.1, 4.1, 22.52, 2.24, 5.1);
        for (const x of [2.4, 5.6]) for (const z of [-.6, .7]) P.kast(0x8a6a42, x - .07, 0, z - .07, x + .07, 5.2, z + .07); for (const y of [1.9, 3.8]) P.kast(0xb08a58, 2.2, y, -.7, 5.8, y + .08, .8); tk(2.2, -.8, 5.8, .85, 5.4);
        P.toru(0x5a5a60, 6.4, 0, .5, .28, .34, .4, 8); P.toru(0xc8c2b0, 6.4, .34, .5, .3, .3, .06, 8); K.ring(6.4, .5, .4, 0, .6);
        for (let i = 0; i < 26; i++) { const x = -12 + K.rnd() * 6, z = 8.6 + K.rnd() * 1.1, r = .1 + K.rnd() * .24; P.toru(i % 3 ? 0x9a927e : 0x827b6a, x, 0, z, r, r * .5, r, 5, i); } tk(-12.2, 8.6, -5.8, 10, .45);
        K.kobar('kirikupink', [[-8, 7, H2], [-6, 7, H2]], { w: 2.6, col: 0x70543a }); K.iste(-6, 6.6, H2, { h: .45 });
        P.lopp(); K.valgus(-21, 6, 5, 0xffe8c4, 8, 16); K.valgus(-3, 8, 4.6, 0xe8f0f8, 13, 28); K.valgus(18, 6, 4.6, 0xffe4b4, 11, 20);
        const linnud = new THREE.Group(), mm = K.mat(0x22262e, { side: THREE.DoubleSide });
        for (let i = 0; i < 4; i++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .14, -.34, .04, -.1, 0, 0, -.05, 0, 0, .14, 0, 0, -.05, .34, .04, -.1], 3)); g.computeVertexNormals(); const q = new THREE.Mesh(g, mm); q.userData = { r: 1.6 + i * .9, f: i * 1.7, y: 7.4 + i % 3 * .6 }; linnud.add(q); } K.g.add(linnud); K.lahti(linnud);
        let hirm = 0; K.tick((dt, t) => { hirm = Math.max(0, hirm - dt); for (const q of linnud.children) { const { r, f, y } = q.userData, a = t * (1.6 / r) * (hirm ? 3 : 1) + f; q.position.set(-3 + Math.cos(a) * r * 2, y + Math.sin(t * 1.3 + f) * .5, 4.6 + Math.sin(a) * r); q.rotation.y = Math.atan2(-Math.sin(a) * 2, Math.cos(a)); } });
        const taastaja = K.inimene({ x: 3.6, z: 2, a: -.4, nimi: 'restauraator Kadri', pose: 'seisab', jutt: ['sada aastat tööd veel', 'iga kivi oma kohale', 'sõda tegi siin kõik tühjaks', 'peakujud vaatavad, kas ma loen', 'tolm on ajalooline, ära pühi'], look: { top: 0x8a8a7a, hair: 0x5a3a20, age: 39, female: 1 } });
        K.tegu({ id: 'huua', x: -9, z: 4.6, r: 3.5, label: 'Hüüa võlvide all', fn: () => { const w = K.pick(['HALLOO', 'KERB', 'ÕLUT', 'TORJA']); hirm = 4; say(w + '!', 1.6); [[1.2, w + '...'], [2.4, w.toLowerCase() + '...'], [3.6, '...' + w.slice(-2).toLowerCase()]].forEach(([s, q]) => G().hiljem(s, () => G().toast(q))); G().hiljem(5, () => G().say(taastaja, 'linnud ehmusid ära', 2.4)); if (!o.huua) { o.huua = 1; G().add(80, 'panid kiriku kajama'); } } });
        PEAD.slice(0, 4).forEach(([x, z], i) => K.tegu({ id: 'pea' + i, x, z: z < 4 ? z + 1.4 : z - 1.4, r: 1.6, label: 'Uuri peakuju', fn: () => { const enne = o.pead || 0; o.pead = enne | 1 << i; let n = 0; for (let k = 0; k < 4; k++) n += o.pead >> k & 1; say(['see vaatab kurjalt', 'sellel on hambavalu', 'see naerab mu soengut', 'see on Kaku moodi'][i], 2.4); if (enne != o.pead) { G().toast('peakujusid vaadatud ' + n + '/4'); if (n == 4) G().add(150, 'tegid peakujudele ringi peale'); } } }));
        K.tegu({ id: 'mort', x: 6.4, z: 1.6, r: 1.4, label: 'Sega mörti', fn: () => { const n = o.mort = (o.mort || 0) + 1; S.heli(K, 'sammud'); G().say(taastaja, ['rahulikumalt, see pole puder', 'juba läheb', 'nii, oled palgal. tasuta'][Math.min(2, n - 1)], 2.4); if (n == 3) G().add(120, 'aitasid kirikut lappida'); } });
        K.tegu({ id: 'kuunal', x: 20.8, z: 4.6, r: 1.6, label: 'Seisa altari ees', fn: () => { say(K.pick(['suur vaikus', 'siin tunned end väikesena', 'poistele tervist']), 2.6); if (!o.altar) { o.altar = 1; G().varu.elu?.lahe(10); G().add(50, 'käisid kiriku lõpuni'); } } });
      } }
    }, tapp: []
  });
}
