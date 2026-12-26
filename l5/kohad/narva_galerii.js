// Narva art gallery: the old whitish provisions warehouse with a steep red roof and deep arched windows; inside the picture hall and the room with the model of old Narva. Frame: +z out of the end with the door, the house runs back along -z.
{
  const PI = Math.PI, H2 = PI / 2, OX = 196356.9, OZ = -2183.9, L = 29.6, B = 8.5;
  const SE = 0xe6d9b4, RA = 0xf4efe0, KI = 0x8f8674, KA = 0xa5482f, KL = 0x3c4650, US = 0x5a3822;
  const maja = (K, P, lahe) => {
    P.plokk(SE, -B, -.3, -L, B, 9.2, L); P.viil(KA, SE, -B, -L, B, L, 9.2, 14.6);
    if (!lahe) return;
    for (const [y, h, m] of [[-.3, 1.2, KI], [4.9, .22, RA], [8.95, .3, RA]]) P.plokk(m, -B - .12, y, -L - .12, B + .12, y + h, L + .12);
    const aken = (x, y, z, a, w, h) => { P.kaar(RA, x, y - .18, z, a, w + .45, h + .42, .04); P.kaar(KL, x, y, z, a, w, h, .08); P.ruut(RA, x, y, z, a, .09, h - .1, .1); P.ruut(RA, x, y + h * .45, z, a, w, .09, .11); };
    for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const z = -L + 3.2 + i * 5.3; aken(s * B, 1.6, z, s * H2, 1.3, 2.3); aken(s * B, 5.8, z, s * H2, 1.3, 2); }
    for (const [z, a] of [[L, 0], [-L, PI]]) { for (const x of [-5.4, 5.4]) { aken(x, 1.6, z, a, 1.3, 2.3); aken(x, 5.8, z, a, 1.3, 2); } aken(0, 5.8, z, a, 1.3, 2); aken(0, 10.2, z, a, 1, 1.6); }
    for (let z = -L + 6; z < L - 4; z += 12) for (const s of [-1, 1]) P.plokk(KI, s * 3.6 - .5, 9.5, z, s * 3.6 + .5, 13.4, z + 1);
    P.kaar(KI, 0, 0, L, 0, 3.1, 3.9, .06); P.kaar(US, 0, .02, L, 0, 2.3, 3.4, .1); P.ruut(0x2a1a10, 0, .02, L, 0, .07, 3.3, .12); for (const x of [-.3, .3]) P.ruut(0xc9a03a, x, 1.3, L, 0, .12, .12, .13);
  };
  const pildid = [];
  const maal = (K, i) => pildid[i] ||= K.tex(128, 128, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, ring = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    if (i == 0) { F('#8fb4d6', 0, 0, 128, 70); F('#4f7a3c', 0, 70, 128, 58); F('#3a6a9a', 0, 88, 128, 14); F('#f2f2ee', 20, 20, 30, 10); F('#e8e4da', 82, 42, 16, 30); F('#7a3a2a', 79, 36, 22, 8); ring('#2e5a30', 24, 68, 16); ring('#2e5a30', 42, 72, 11); }
    else if (i == 1) { F('#2c2a32', 0, 0, 128, 128); ring('#e2b896', 64, 52, 24); F('#3a3f6a', 30, 76, 68, 52); F('#6a4a2a', 38, 22, 52, 14); ring('#222', 55, 50, 3); ring('#222', 73, 50, 3); F('#7a4a30', 46, 62, 36, 7); F('#f2ece0', 56, 78, 16, 12); }
    else if (i == 2) { F('#b88a5a', 0, 0, 128, 80); F('#5a3a24', 0, 80, 128, 48); F('#d8d0c0', 44, 46, 26, 46); ring('#c03a2a', 90, 84, 14); ring('#d8a03a', 76, 92, 10); ring('#6a8a3a', 57, 34, 16); ring('#e06a5a', 48, 40, 7); }
    else { F('#22324a', 0, 0, 128, 66); F('#e8eef4', 0, 66, 128, 62); ring('#f4e8b0', 98, 22, 10); for (const [x, h] of [[18, 40], [38, 56], [104, 34]]) { g.fillStyle = '#1e3a2c'; g.beginPath(); g.moveTo(x - 13, 80); g.lineTo(x, 80 - h); g.lineTo(x + 13, 80); g.fill(); } F('#6a3a28', 58, 66, 26, 18); F('#f2c060', 66, 72, 7, 7); }
  });
  const raam = (K, P, i, x, y, z, a, w, h) => { P.ruut(0xb8923a, x, y - .13, z, a, w + .26, h + .26, .03); const m = K.mesh(new THREE.PlaneGeometry(w, h), maal(K, i), x + Math.sin(a) * .06, y + h / 2, z + Math.cos(a) * .06); m.rotation.y = a; };
  const punkt = (K, id, n, t) => { if (!K.o[id]) { K.o[id] = 1; K.G?.add?.(n, t); } };
  Koht({
    id: 'narva_galerii', nimi: 'Narva kunstigalerii', x: OX, z: OZ, a: Math.atan2(196336.7 - OX, -2205.4 - OZ), r: 36, kaugus: 350, etak: [635660], takso: [196333, -2209, 2.4],
    valis(K) {
      const P = IDAN.pen(K); maja(K, P, 1); P.porand(0x9a9282, -2, L, 2, L + 2.2, .05); P.lopp();
      K.takista(-B, -2, -L, B, 14, L); K.pind(-2, L - .2, 2, L + 2.2, .06);
      const s = K.silt('KUNSTIGALERII', 5.2, .72, { bg: '#2f3a48', fg: '#f4ecd0' }); s.position.set(0, 4.45, L + .2);
      K.uks(0, L, 0, { to: 'saal', label: 'Astu galeriisse', w: 2.3 });
      K.inimene({ x: 3.4, z: L + 1.6, a: -.4, nimi: 'kunstnik Vova', look: { top: 0x44506a, hair: 0x2a2a2a }, jutt: ['ladu enne, nüüd kunst', 'seinad meeter paksud', 'sees on soe ja maalid', 'ma maalin ainult esmaspäeviti'] });
    },
    kauge(K) { World.ground(OX, OZ); const P = IDAN.pen(K); maja(K, P, 0); P.lopp(); },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = IDAN.pen(K), G = () => K.G, o = K.o, utle = (t, s = 2.4) => G()?.say(G().P, t, s), Z0 = L - 17, Z1 = L - .5;
        IDAN.tuba(K, P, -7, Z0, 7, Z1, 4.6);
        P.porand(0x7a2e30, -1.1, Z0, 1.1, Z1 - 1, .012);
        for (const z of [Z0 + 3, Z0 + 7.5, Z0 + 12]) { raam(K, P, (z | 0) % 4, -6.98, 1.3, z, H2, 2.2, 1.6); raam(K, P, ((z | 0) + 2) % 4, 6.98, 1.3, z, -H2, 2.2, 1.6); P.kast(0xfff2c8, -6.9, 3.2, z - .5, -6.6, 3.3, z + .5); P.kast(0xfff2c8, 6.6, 3.2, z - .5, 6.9, 3.3, z + .5); }
        raam(K, P, 1, -4.6, 1.2, Z0 + .02, 0, 1.3, 1.8); raam(K, P, 3, 4.6, 1.2, Z0 + .02, 0, 1.9, 1.5);
        P.kaar(US, 0, 0, Z0, 0, 2.2, 3.2, .05); P.kaar(US, 0, 0, Z1, PI, 2.3, 3.3, .05);
        for (const z of [Z0 + 5.5, Z0 + 10.5]) { K.asi('pink', 3, z, H2); K.iste(3, z, H2, { h: .46 }); }
        P.plokk(0xf4f1e8, -3.4, 0, Z0 + 8.6, -2.6, 1.05, Z0 + 9.4); P.toru(0x8a9aa8, -3, 1.05, Z0 + 9, .2, .34, .35, 7); P.toru(0x8a9aa8, -3, 1.4, Z0 + 9, .34, .1, .3, 7); K.takista(-3.45, 0, Z0 + 8.55, -2.55, 1.8, Z0 + 9.45);
        P.lopp(); K.valgus(0, 4, Z0 + 5, 0xfff0d4, 9, 16); K.valgus(0, 4, Z1 - 4, 0xfff0d4, 9, 16);
        const valvur = K.inimene({ x: 5.2, z: Z1 - 2.4, a: -1.9, nimi: 'saalivalvur Galina', look: { top: 0x6a4a6a, hair: 0xc8c0b8, age: 63 }, jutt: ['näpud taskusse', 'need kogus üks kaupmees', 'vaata kaugemalt, näed rohkem', 'teises toas on terve linn'] });
        K.tegu({ id: 'maalid', x: -5.4, z: Z0 + 7.5, r: 1.8, label: 'Vaata maali', fn: () => { const n = o.maal = (o.maal || 0) + 1; utle(['see mees vaatab vastu', 'jõgi on siin ilusam', 'õunad. kõht läks tühjaks', 'mina oleks rohkem punast pannud'][(n - 1) % 4]); if (n == 3) punkt(K, 'kultuur', 40, 'vaatasid kolm maali ära'); } });
        K.tegu({ id: 'kuju', x: -3, z: Z0 + 10.2, r: 1.4, label: 'Puuduta vaasi', fn: () => { G()?.say(valvur, K.pick(['EI PUUDUTA', 'ma näen sind', 'see on vanem kui sina']), 2.4); utle('ainult õhku puudutasin'); } });
        K.uks(0, Z1, PI, { to: null, label: 'Mine välja', w: 2.3 });
        K.uks(0, Z0, 0, { to: 'makett', label: 'Vaata linnamaketti', w: 2.2 });
      } },
      makett: { h: 4.6, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = IDAN.pen(K), G = () => K.G, o = K.o, utle = (t, s = 2.4) => G()?.say(G().P, t, s), Z1 = L - 17, Z0 = L - 30;
        IDAN.tuba(K, P, -7, Z0, 7, Z1, 4.6, { sein: 0xd8d2c2 });
        P.kaar(US, 0, 0, Z1, PI, 2.2, 3.2, .05);
        const zc = Z0 + 6.5; P.plokk(0x5a3822, -3, 0, zc - 2.2, 3, .8, zc + 2.2); P.porand(0x8a9a5a, -2.9, zc - 2.1, 2.9, zc + 2.1, .82); P.porand(0x4a7aa0, 1.7, zc - 2.1, 2.5, zc + 2.1, .83); K.takista(-3, 0, zc - 2.2, 3, 1.4, zc + 2.2);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { if (i == 2 && j == 3) continue; const x = -2.7 + i * .66, z = zc - 1.95 + j * .58, h = .14 + ((i * 7 + j * 3) % 5) * .03; P.plokk([0xf0e2c0, 0xd8a878, 0xe8d8b0, 0xc89878][(i + j) % 4], x, .82, z, x + .38, .82 + h, z + .34); P.viil(0xa5482f, 0xd8c8a0, x, z, x + .38, z + .34, .82 + h, .96 + h, 'z', .02); }
        P.plokk(0xf0e6cc, -1.36, .82, zc - .2, -1.02, 1.55, zc + .14); P.toru(0x3f6a5a, -1.19, 1.55, zc - .03, .2, 0, .45, 6);
        P.plokk(0xe0dccc, 1.15, .82, zc + .6, 1.62, 1.14, zc + 1.2); P.plokk(0xf4f0e4, 1.26, .82, zc + .75, 1.5, 1.6, zc + 1); P.toru(0xa5482f, 1.38, 1.6, zc + .87, .19, 0, .24, 4);
        P.plokk(0x8a8478, 2.55, .82, zc + .6, 2.85, 1.16, zc + 1.2);
        P.plokk(0xb08a58, -6.9, .7, Z0 + 2, -5.7, .8, Z0 + 4.2); for (const z of [Z0 + 2.1, Z0 + 4]) P.plokk(0x8a6a40, -6.8, 0, z, -6.7, .7, z + .1); for (const [z, c] of [[Z0 + 2.6, 0xf4f1e8], [Z0 + 3.5, 0xf4f1e8]]) P.porand(c, -6.6, z - .3, -6, z + .3, .81); for (let i = 0; i < 6; i++) P.kast([0xc03a2a, 0x2a5a9a, 0x3a7a3a, 0xd8a03a][i % 4], -6.5 + i * .12, .815, Z0 + 3, -6.45 + i * .12, .84, Z0 + 3.2); K.takista(-7, 0, Z0 + 1.9, -5.7, .9, Z0 + 4.3);
        raam(K, P, 0, 6.98, 1.3, zc - 2, -H2, 2.4, 1.7); raam(K, P, 2, 6.98, 1.3, zc + 2, -H2, 1.6, 1.6); raam(K, P, 3, 0, 1.4, Z0 + .02, 0, 3, 1.9);
        P.lopp(); K.valgus(0, 3.6, zc, 0xfff0d4, 9, 14); K.valgus(0, 4, Z1 - 3, 0xfff0d4, 6, 12);
        const s = K.silt('VANA NARVA', 2, .34, { bg: '#2f3a48', fg: '#f4ecd0' }); s.position.set(0, .55, zc + 2.22);
        K.inimene({ x: 4.6, z: zc - 1, a: -H2, nimi: 'maketimeister Jüri', look: { top: 0x5a6a4a, hair: 0x9a9a9a, age: 58 }, jutt: ['iga maja liimisin ise', 'see linn oli enne sõda', 'torn kukkus kaks korda. laualt', 'ära aevasta, palun'] });
        K.tegu({ id: 'makett', x: 0, z: zc + 2.9, r: 1.8, label: 'Uuri maketti', fn: () => { utle(K.pick(['pisikesed punased katused', 'kus mu maja oleks', 'linnus on õiges kohas', 'ma olen siin hiiglane'])); punkt(K, 'uuris', 30, 'uurisid vana Narva maketti'); } });
        K.tegu({ id: 'joonista', x: -5, z: Z0 + 3.1, r: 1.5, label: 'Joonista pilt', fn: () => { const n = o.joon = (o.joon || 0) + 1; G()?.fx?.('pick'); utle(K.pick(['see on opel. usu mind', 'koer või laev', 'joonistasin Torja habeme', 'meistritöö, raami ära'])); if (n == 2) punkt(K, 'kunstnik', 40, 'joonistasid galeriis meistritöö'); } });
        K.uks(0, Z1, PI, { to: 'saal', label: 'Tagasi saali', w: 2.2 });
      } }
    }
  });
}
