// Narva St Anthony's Catholic church: a modest pale chapel with a plain gable, tall narrow windows and a cross, a small porch; inside pews, the altar, candles. Frame: +z out of the entrance gable.
{
  const PI = Math.PI, H2 = PI / 2, OX = 196165.3, OZ = -2033, L = 15.4, B = 7.1;
  const SE = 0xefe7d2, RA = 0xfaf6ea, KI = 0x9a8a78, KA = 0x6a4038, KL = 0x4a6a86, US = 0x6a3e24, KU = 0xc9a03a;
  const rist = (P, x, y, z, h, m = 0x3c3c40) => { P.kast(m, x - .09, y, z - .09, x + .09, y + h, z + .09); P.kast(m, x - h * .3, y + h * .62, z - .08, x + h * .3, y + h * .76, z + .08); };
  const maja = (P, lahe) => {
    P.plokk(SE, -B, -.3, -L, B, 6.4, L); P.viil(KA, SE, -B, -L, B, L, 6.4, 10.8); rist(P, 0, 10.7, L - .2, 2, lahe ? KU : 0x8a7a50);
    if (!lahe) return;
    P.plokk(KI, -B - .1, -.3, -L - .1, B + .1, .7, L + .1); P.plokk(RA, -B - .1, 6.2, -L - .1, B + .1, 6.45, L + .1);
    const aken = (x, y, z, a, w, h) => { P.kaar(RA, x, y - .15, z, a, w + .3, h + .32, .03); P.kaar(KL, x, y, z, a, w, h, .07); P.ruut(0xd8b050, x, y + .1, z, a, w * .18, h - .5, .08); };
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) aken(s * B, 1.7, -L + 3 + i * 5, s * H2, 1, 3.4);
    for (const x of [-4.6, 4.6]) aken(x, 1.7, L, 0, 1, 3.4); aken(0, 5, L, 0, 1.5, 3); aken(0, 3, -L, PI, 1.6, 3.6);
    for (const s of [-1, 1]) P.plokk(SE, s * 1.9 - .2, -.3, L, s * 1.9 + .2, 3.2, L + 1.5); P.viil(KA, SE, -2.1, L, 2.1, L + 1.5, 3.2, 4.5); P.lagi(RA, -2.1, L, 2.1, L + 1.5, 3.2); rist(P, 0, 4.4, L + 1.4, .7);
    P.kaar(RA, 0, 0, L, 0, 2.4, 3, .04); P.kaar(US, 0, .02, L, 0, 1.9, 2.75, .08); P.ruut(0x3a2010, 0, .02, L, 0, .06, 2.7, .1);
  };
  Koht({
    id: 'narva_katoliku', nimi: 'Narva katoliku kirik', x: OX, z: OZ, a: Math.atan2(196162.9 - OX, -2048.1 - OZ), r: 22, kaugus: 350, etak: [638043], takso: [196162, -2053, H2],
    valis(K) {
      const P = IDAN.pen(K); maja(P, 1); P.porand(0xa89c88, -1.6, L, 1.6, L + 3, .05); P.lopp();
      K.takista(-B, -2, -L, B, 10, L); for (const s of [-1, 1]) K.takista(s * 1.9 - .2, -1, L, s * 1.9 + .2, 3, L + 1.5); K.pind(-1.6, L - .2, 1.6, L + 3, .06);
      const s = K.silt('PÜHA ANTONIUSE KIRIK', 3.4, .34, { bg: '#f4efe0', fg: '#4a3020' }); s.position.set(0, 3.0, L + 1.54);
      K.uks(0, L, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
    },
    sees: {
      kirik: { h: 6.4, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        const P = IDAN.pen(K), G = () => K.G, o = K.o, utle = (t, s = 2.4) => G()?.say(G().P, t, s), X = B - .5, Z0 = -L + .5, Z1 = L - .5;
        IDAN.tuba(K, P, -X, Z0, X, Z1, 6.4);
        P.porand(0x8f2e2c, -.8, Z0 + 4, .8, Z1, .012); P.porand(0xc9c2b2, -4.5, Z0, 4.5, Z0 + 3.6, .02);
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -L + 3 + i * 5; P.kaar(RA, s * X, 1.6, z, -s * H2, 1.3, 3.7, .02); P.kaar(0x9ac0dc, s * X, 1.75, z, -s * H2, 1, 3.4, .05); P.ruut(0xd8b050, s * X, 1.85, z, -s * H2, .18, 2.9, .07); }
        for (let z = Z0 + 4; z < Z1; z += 5) P.plokk(0x7a5030, -X, 6, z, X, 6.3, z + .2);
        P.kaar(US, 0, 0, Z1, PI, 1.9, 2.75, .04);
        P.plokk(0xf4f1e8, -1.4, 0, Z0 + 1.5, 1.4, 1.05, Z0 + 2.4); P.porand(KU, -1.5, Z0 + 1.45, 1.5, Z0 + 2.45, 1.06); K.takista(-1.5, 0, Z0 + 1.4, 1.5, 1.6, Z0 + 2.5);
        P.kaar(0x7a2a30, 0, .6, Z0, 0, 3, 4.8, .03); rist(P, 0, 1.9, Z0 + .2, 2.8, 0x4a2a1a); P.kast(0xe7c7a4, -.1, 2.7, Z0 + .28, .1, 3.8, Z0 + .34); P.kast(0xe7c7a4, -.6, 3.62, Z0 + .28, .6, 3.76, Z0 + .34); P.toru(0xe7c7a4, 0, 3.82, Z0 + .34, .13, .09, .24, 6);
        for (const s of [-1, 1]) { P.toru(KU, s, 1.06, Z0 + 1.9, .1, .04, .35, 6); P.toru(0xffe9a0, s, 1.41, Z0 + 1.9, .05, 0, .16, 5); }
        { const x = -4.6, z = Z0 + 1.2; P.plokk(0xc9c2b2, x - .35, 0, z - .35, x + .35, .9, z + .35); P.toru(0x6a4a30, x, .9, z, .28, .2, 1, 8); P.toru(0xe7c7a4, x, 1.9, z, .15, .11, .3, 7); K.ring(x, z, .55, 0, 2.2); }
        P.plokk(0x2c2c30, 3.9, 0, Z0 + 1.6, 5.3, .9, Z0 + 2.3); for (let i = 0; i < 10; i++) P.toru(0xf4eede, 4.05 + (i % 5) * .28, .9, Z0 + 1.75 + (i / 5 | 0) * .35, .035, .035, .12 + (i % 3) * .04, 5); K.takista(3.85, 0, Z0 + 1.55, 5.35, 1.2, Z0 + 2.35);
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([s * 3, Z0 + 6.5 + i * 2.1, PI]); K.kobar('kirikupink', pk, { w: 3.4, col: 0x9a7248 });
        for (const [x, z] of [[1.9, Z0 + 6.5], [-1.9, Z0 + 12.8], [1.9, Z0 + 19.1]]) K.iste(x, z, PI, { h: .45 });
        P.lopp(); K.valgus(0, 5, Z0 + 3, 0xffe6bc, 9, 14); K.valgus(0, 5.5, 4, 0xfff0d4, 10, 22);
        const flame = K.mesh(new THREE.ConeGeometry(.05, .14, 5), K.mat(0xffcf60, { emissive: 0xffa030 }), 4.33, 1.16, Z0 + 1.75); K.lahti(flame); flame.visible = !!o.kyynal; K.tick((dt, t) => flame.scale.y = 1 + Math.sin(t * 5) * .15);
        const isa = K.inimene({ x: 2.6, z: Z0 + 3.4, a: -.4, nimi: 'isa Andrzej', look: { top: 0x1c1c20, hair: 0x8a7a6a, age: 55 }, jutt: ['tere tulemast, istu natuke', 'Antonius aitab kadunud asju', 'väike kirik, soe kirik', 'kui võtmed kadusid, küsi temalt'] });
        K.tegu({ id: 'kyynal', x: 4.6, z: Z0 + 3, r: 1.4, label: () => o.kyynal ? 'Vaata küünalt' : 'Süüta küünal', fn: () => { if (o.kyynal) return utle('põleb ilusti'); o.kyynal = 1; flame.visible = true; G()?.fx?.('pick'); utle('Opelile. et käima läheks'); G()?.add(30, 'süütasid Opelile küünla'); G()?.hiljem(2.4, () => G().say(isa, 'olen kuulnud hullemaid palveid', 2.6)); } });
        K.tegu({ id: 'kadunud', x: -4.6, z: Z0 + 2.6, r: 1.4, label: 'Küsi kadunud asja', fn: () => { utle(K.pick(['kus mu teine sokk on', 'kus mu mõistus on', 'kus Boge raha on'])); G()?.fx?.('choir'); } });
        K.uks(0, Z1, PI, { to: null, label: 'Mine välja', w: 1.9 });
      } }
    }
  });
}
