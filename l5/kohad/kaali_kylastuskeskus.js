// Kaali visitor centre by the crater village: the meteorite exhibition with a space stone to touch, and the inn counter; the house itself stays.
{
  const PI = Math.PI;
  Koht({
    id: 'kaali_kylastuskeskus', nimi: 'Kaali külastuskeskus', x: -119703.3, z: 117081, a: 24 * PI / 180, r: 30, kaugus: 300, etak: [189594], jata: true, takso: [-119706.1, 117104.2, 24 * PI / 180],
    valis(K) {
      const S = LaasSaare(K), y = S.maa(-9.9, 12);
      S.silt('KAALI KÜLASTUSKESKUS\nmeteoriit ja kõrts', 4.2, 1, -9.9, 4.6, 10.95);
      K.uks(-9.9, 10.95, 0, { to: 'naitus', label: 'Astu sisse' });
      // a boulder "from space" and the inn's board by the door
      const yk = S.maa(-4, 13); K.mesh(new THREE.DodecahedronGeometry(.7, 0), K.mat(0x4a4440), -4, yk + .45, 13.4); K.ring(-4, 13.4, .7, yk - .5, yk + 1.2);
      S.silt('TÄNA: seljanka\nja kraatriõlu', 1, .8, -13, y + 1, 11.6, 0, { bg: '#2c2a26', fg: '#f4ecd0' }); S.kast(-13.04, y - .2, 11.5, -12.96, y + .7, 11.58, 0x5a4028);
      K.tegu({ id: 'kivi', x: -4, z: 14.5, y: yk, r: 1.4, label: 'Koputa kivi', fn: () => S.ytle('k', ['see on tavaline kivi', 'ikka tavaline', 'päris asi on sees']) });
    },
    sees: {
      naitus: { h: 3.6, tee(K) {
        const T = THREE, S = LaasSaare(K), G = () => K.G, x0 = -14, x1 = -5.4;
        S.tuba(x0, x1, -11, 10.8, 3.5, -9.9, 0x9a7048, 0xd9d2c0);
        for (const z of [6.5, 1, -5]) S.kast(-10.9, 3.42, z - .12, -8.9, 3.5, z + .12, 0xfff8e8);
        // the exhibition: dark wall with the falling fireball, the stone on its plinth, show cases
        S.kast(x0, 0, -11, x1, 3.5, -10.9, 0x14182c);
        for (let i = 0; i < 40; i++) { const x = x0 + .2 + K.rnd() * 8.2, y = .3 + K.rnd() * 3; S.kast(x, y, -10.9, x + .04, y + .04, -10.88, 0xf4f0d8); }
        for (let i = 0; i < 7; i++) K.mesh(new T.CircleGeometry(.5 - i * .06, 10), K.mat([0xfff2b0, 0xffcc50, 0xff9a30, 0xf06a20, 0xc84018, 0x90280f, 0x601808][i]), -11.8 + i * .5, 1.5 + i * .27, -10.86 + i * .002);
        S.silt('TA TULI ÜLEVALT\numbes 3500 aastat tagasi', 2.6, .7, -7.6, 1.1, -10.85, 0, { bg: '#14182c', fg: '#f4ecd0' });
        S.kast(-10.3, 0, -7.6, -9.1, .9, -6.4, 0x2c2c32, true);
        const kivi = K.mesh(new T.DodecahedronGeometry(.42, 0), new T.MeshLambertMaterial({ color: 0x57504a, emissive: 0x000000 }), -9.7, 1.25, -7); K.lahti(kivi);
        S.silt('KOSMOSEKIVI\nkatsuda lubatud', 1, .34, -9.7, .62, -6.38);
        for (const z of [-7.5, -3.5]) for (const x of [-13.4, -6]) { S.kast(x - .45, 0, z - .8, x + .45, .9, z + .8, 0x6a4a30, true); S.kast(x - .42, .9, z - .77, x + .42, .93, z + .77, 0x2a3a48); for (let i = -1; i <= 1; i++) K.mesh(new T.IcosahedronGeometry(.1 + K.rnd() * .06, 0), K.mat([0x6e6a62, 0x8a5a3a, 0xc8c2a8][i + 1]), x, 1.03, z + i * .45); }
        let hele = 0;
        K.tick(dt => { if (hele > 0) { hele -= dt; kivi.material.emissive.setRGB(0, .35, .5).multiplyScalar(Math.max(0, Math.min(1, hele))); kivi.rotation.y += dt * .8; } });
        K.tegu({ id: 'katsu', x: -9.7, z: -5.6, r: 1.6, label: 'Katsu kosmosekivi', fn: () => { hele = 2.5; G().fx('pick'); S.ytle('katse', ['külm. ja raske', 'ta vist susises', 'nüüd olen natuke kosmosest', 'sõrmed lõhnavad raua järele']); S.korra('katsu', 90, 'katsusid tähelt tulnud kivi'); } });
        K.tegu({ id: 'vitriin', x: -12.4, z: -3.5, r: 1.3, label: 'Vaata vitriini', fn: () => S.ytle('v', ['killud kraatrist, pisikesed', 'rauda ja niklit', 'see on küll tavaline paekivi', 'silt ütleb: ära hinga klaasile']) });
        const teadja = K.inimene({ x: -7.4, z: -7, a: -PI / 2, nimi: 'giid Maarika', pose: 'seisab', jutt: ['üheksa auku, suurim on järv', 'kivi võib katsuda, taskusse ei pista', 'lendas siia kosmosest, piletit polnud', 'pauk oli kuulda üle mere'], look: { woman: true, top: 0x2f4a6a, hair: 0x8a5a2a } });
        // the inn
        K.asi('baarilett', -6.6, 4, -PI / 2, { w: 3.6 }); K.asi('pudeliriiul', -5.6, 4, -PI / 2, { w: 3 });
        const emand = K.inimene({ x: -6, z: 4.4, a: -PI / 2, nimi: 'kõrtsiemand Helgi', pose: 'tootab', jutt: ['seljanka on kuum, taevakivi kuumem', 'istu maha, ma ei hammusta', 'meteoriidikooki sai otsa, tee uus auk'], look: { woman: true, top: 0x7a2f30, hair: 0xc0a070, age: 52 } });
        for (const z of [2, 7]) { K.asi('laud', -12.4, z, 0, { w: 1.4 }); K.asi('tool', -12.4, z - .8, 0); K.asi('tool', -12.4, z + .8, PI); K.iste(-12.4, z - .8, 0, { h: .46 }); }
        K.tegu({ id: 'seljanka', x: -7.7, z: 3.2, r: 1.4, label: 'Söö seljankat, 4 €', fn: () => { if (!S.ost(4, emand)) return; G().fx('gulp'); S.ytle('s', ['kuum kuum kuum', 'hapukurk päästis', 'kõht tänab'], G().P); S.korra('seljanka', 30, 'sõid Kaali kõrtsis seljankat'); } });
        K.tegu({ id: 'olu', x: -7.7, z: 4.9, r: 1.4, label: 'Võta kraatriõlu, 3 €', fn: () => { if (G().who == 'habe') return G().say(emand, 'sulle ainult viina, tean küll', 2.4); if (!S.ost(3, emand)) return; G().take('beer'); G().say(emand, 'põhjas on auk, nagu järvel', 2.4); } });
        S.lopp();
      } }
    }, tapp: []
  });
}
