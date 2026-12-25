// Kõrgessaare viinavabrik: the old limestone vodka works (1881), today a restaurant: three rows of windows, a tall brick chimney and a terrace; inside the dining hall with the copper still, long tables, a bar, food and a taste of vodka. Frame: the real outline, +z out of the door towards the pond.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x7a4a2a, TUME = 0x3a2416, VASK = 0xb8703a, KATUS = 0x6a3a30;
  const Q = [[-17.35, 10.9], [-17.35, -3.4], [-9, -3.4], [-9, -15], [1.4, -15], [1.4, -9.15], [19, -9.15], [19, 4.75], [1.3, 4.75], [1.3, 10.9]];
  const roog = (mat, id, n, col) => ({ n, sook: 1, make: () => { const g = new T.Group(); for (const [r, h, y, c] of [[.13, .02, .01, 0xf4f2ea], [.09, .05, .04, col]]) { const q = new T.Mesh(new T.CylinderGeometry(r, r * .8, h, 10), mat(c)); q.position.y = y; g.add(q); } return g; } });
  Koht({
    id: 'korgessaare_viinakoda', nimi: 'Kõrgessaare viinavabrik', x: -129964, z: 48838, a: -1.012, r: 30, kaugus: 450, etak: [153606], jata: false, takso: [-129989, 48843, 2.13], tapp: [],
    valis(K) {
      const { B, silt, ytle, maa, maja } = LaasKardla(K), L = LAAS_K, P = L.pliiats(K), MK = L.kivi(K), y = maa(-8, 12);
      maja(Q, y + 9.4, 0xa89f8a, []);
      // limestone skin and windows on every wall
      Q.forEach(([ax, az], i) => { const [bx, bz] = Q[(i + 1) % Q.length], l = Math.hypot(bx - ax, bz - az), nx = (bz - az) / l, nz = -(bx - ax) / l, a = Math.atan2(nx, nz), o = .17;
        P.nel(MK, [ax + nx * o, y - .5, az + nz * o], [bx + nx * o, y - .5, bz + nz * o], [bx + nx * o, y + 9.4, bz + nz * o], [ax + nx * o, y + 9.4, az + nz * o], [nx, 0, nz], [[0, 0], [l / 4, 0], [l / 4, 2.5], [0, 2.5]]);
        const n = Math.floor((l - .6) / 2.8); for (let j = 0; j < n; j++) { const q = (l / 2 + (j - (n - 1) / 2) * 2.8) / l, x = ax + (bx - ax) * q + nx * .17, z = az + (bz - az) * q + nz * .17;
          for (const h of [.9, 4, 6.9]) if (!(h < 2 && Math.hypot(x + 8.1, z - 11) < 2.2)) L.aken(P, x, y + h, z, a, 1.1, 1.9, 0x9a4a36); } });
      L.katus(P, -17.35, -3.4, 1.3, 10.9, y + 9.4, y + 13, KATUS, MK, .35); L.katus(P, -9, -15, 1.4, -3.4, y + 9.4, y + 12.4, KATUS, MK, .3); L.katus(P, 1.3, -9.15, 19, 4.75, y + 9.4, y + 12.8, KATUS, MK, .35);
      // the tall chimney
      P.toru(0x9a4a36, 21.5, y - .5, -2, 1.15, .75, 19, 8); P.toru(0x6a3026, 21.5, y + 18.5, -2, .9, .9, .5, 8); K.ring(21.5, -2, 1.2, y - 1, y + 3);
      // the door, its sign and the terrace with barrels
      L.kaar(P, 0x9a4a36, -8.1, y, 11.1, 0, 2, 2.9, .03); L.kaar(P, TUME, -8.1, y, 11.1, 0, 1.6, 2.65, .06); P.kast(0xd8b050, -7.6, y + 1.05, 11.18, -7.5, y + 1.15, 11.24);
      silt('VIINAKÖÖK\nviinavabrik 1881', 2.6, .8, -8.1, y + 3.4, 11.3, 0, { bg: '#4a1e14', fg: '#f2e2b0' });
      for (const [x, z] of [[-11, 11.45], [-5.2, 11.45], [-4.3, 11.45]]) { P.toru(PUU, x, y - .1, z, .3, .37, .55, 10); P.toru(PUU, x, y + .45, z, .37, .3, .55, 10); for (const h of [.15, .8]) P.toru(0x2a2a2e, x, y + h, z, .36, .36, .07, 10); K.ring(x, z, .37, y - 1, y + 1.1); }
      P.lopp(); K.asi('laas_pink', -14, 11.4, 0, { y: maa(-14, 11.4) }); K.iste(-14, 11.45, 0, { h: .48, y: maa(-14, 11.4) });
      K.uks(-8.1, 11.15, 0, { to: 'saal', label: 'Mine restorani', y, w: 1.6 });
      K.tegu({ id: 'korsten', x: -8, z: 14, y, r: 3, label: 'Vaata maja', fn: () => K.G.say(K.G.P, K.pick(['paekivi ja telliskorsten', 'siin aeti viina. nüüd müüakse', 'seinad on meetrised']), 2.6) });
    },
    sees: {
      saal: {
        h: 3.8, tee(K) {
          const { B, silt, ytle, korra } = LaasKardla(K), L = LAAS_K, P = L.pliiats(K), MK = L.kivi(K), G = K.G, o = K.o, x0 = -16.9, x1 = .9, z0 = -2.9, z1 = 10.5, m = c => K.mat(c);
          Object.assign(G.item, { korge_supp: roog(m, 'supp', 'kalasupp', 0xd89a48), korge_praad: roog(m, 'praad', 'seapraad kapsaga', 0x8a5a2a) });
          K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1 + .2, 0x8a6440); B(x0, 3.8, z0, x1, 3.95, z1 + .2, 0xe0d4bc); for (let x = -14; x < 0; x += 3.4) B(x - .15, 3.55, z0, x + .15, 3.8, z1, TUME);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, 0, b, c, 3.8, d, MK, true);
          B(-8.8, 0, z1 - .05, -7.4, 2.4, z1, TUME); B(-7.7, 1, z1 - .09, -7.6, 1.1, z1 - .05, 0xd8b050); K.uks(-8.1, z1, PI, { to: null, label: 'Mine välja' });
          for (const x of [-14, -11, -5, -2]) L.aken(P, x, .9, z1, PI, 1.1, 1.9, 0x9a4a36, 0xa8c4d8);
          // the old copper still in the corner
          const kx = -14.6, kz = -.6; P.toru(0x5a3a30, kx, 0, kz, 1.15, 1.15, .5, 10); P.toru(VASK, kx, .5, kz, 1, 1.1, .9, 10); P.toru(VASK, kx, 1.4, kz, 1.1, .35, .6, 10); P.toru(VASK, kx, 2, kz, .3, .2, .7, 8); P.kast(VASK, kx, 2.55, kz - .08, kx + 2.4, 2.7, kz + .08); P.toru(0x9a5a2a, kx + 2.5, 0, kz, .5, .5, 2.7, 10); K.ring(kx, kz, 1.2); K.ring(kx + 2.5, kz, .55);
          silt('ÄRA KATSU\nsee veel tilgub', 1.2, .5, -12.6, 2.1, z0 + .03, 0, { bg: '#4a1e14', fg: '#f2e2b0' });
          // bar with bottles
          B(-7.4, 0, -1.2, -2.6, 1.05, -.4, PUU, true); B(-7.5, 1.05, -1.3, -2.5, 1.12, -.3, TUME);
          for (const h of [1.3, 1.9]) { B(-7.2, h, z0, -2.8, h + .06, z0 + .35, TUME); for (let i = 0; i < 11; i++) { const x = -7 + i * .39; P.toru([0xbfe0e8, 0x6a9a5a, 0xa86a28][(i + (h > 1.5)) % 3], x, h + .06, z0 + .18, .07, .07, .26, 6); P.toru(0xf0ece0, x, h + .32, z0 + .18, .03, .03, .12, 5); } }
          // long tables with benches
          for (const [x, z] of [[-13.2, 5], [-4, 4.6], [-4, 8]]) { B(x - 1.4, .7, z - .45, x + 1.4, .78, z + .45, PUU); for (const s of [-1, 1]) { B(x + s * 1.1 - .08, 0, z - .3, x + s * 1.1 + .08, .7, z + .3, TUME); B(x - 1.4, .4, z + s * .8 - .18, x + 1.4, .48, z + s * .8 + .18, PUU); B(x - 1.2, 0, z + s * .8 - .08, x - 1.08, .4, z + s * .8 + .08, TUME); B(x + 1.08, 0, z + s * .8 - .08, x + 1.2, .4, z + s * .8 + .08, TUME); } K.takista(x - 1.4, -1, z - .45, x + 1.4, .8, z + .45);
            for (const q of [-.7, .5]) { P.toru(0xf4f2ea, x + q, .78, z, .14, .16, .03, 10); P.toru(0xbfe0e8, x + q + .3, .78, z + .15, .035, .045, .1, 6); } }
          K.iste(-13.2, 5.8, PI, { h: .48 }); K.iste(-4, 3.8, 0, { h: .48 });
          P.lopp();
          const baar = K.inimene({ x: -5, z: -2, a: 0, pose: 'tootab', nimi: 'viinameister Toomas', look: { top: 0xf4f2ea, hair: 0x4a3a2a, age: 49, beard: 1 }, jutt: ['esimene tilk läheb põrandale, vanadele', 'see on rukkist, mitte mandrilt', 'retsept on seina sees', 'kala tuli täna hommikul'] });
          const sooma = (id, x, hind, label) => K.tegu({ id, x, z: .5, r: .9, label: `${label}, ${hind} €`, fn: () => { if (G.item[G.S.hand]) return G.say(baar, 'käed on täis', 2.2); if (!G.maksa(hind)) return G.say(baar, 'raha on otsas', 2.4); G.take('korge_' + id); G.say(baar, id == 'supp' ? 'kuum, puhu peale' : 'kapsas on oma aiast', 2.4); korra(id, 40, 'sõid viinavabrikus'); } });
          sooma('supp', -6.4, 5, 'Telli kalasupp'); sooma('praad', -4.8, 8, 'Telli seapraad');
          K.tegu({ id: 'maitse', x: -3, z: .5, r: .9, label: 'Maitse maja viina, 3 €', fn: () => { if (!G.maksa(3)) return G.say(baar, 'nuusutada saab tasuta', 2.4); G.take('vodka'); G.say(baar, K.pick(['väike pits, suur jutt', 'rukis. tunned v', 'sõbrale ka, ta vaatab nii']), 2.6); korra('maitse', 30, 'maitsesid saare viina'); } });
          K.tegu({ id: 'katel', x: -13.4, z: .9, r: 1.3, label: 'Koputa vaskkatlale', fn: () => { G.fx('clank'); ytle('katel', ['kumiseb. pooltühi', 'soe veel. 1881. aastast saati v', 'meister vaatab. käed taskusse']); } });
          K.inimene({ x: -13.6, z: 4.2, a: 0, pose: 'istub', nimi: 'külaline Malle', jutt: ['supp on siin praami väärt', 'mees läks "korra" katelt vaatama', 'ma joon ainult maitsmise pärast'], look: { top: 0x6a3a5a, hair: 0x8a6a4a, age: 55, woman: true } });
          K.valgus(-13, 3.2, 3, 0xffd8a0, 8, 12); K.valgus(-5, 3.2, 2, 0xffd8a0, 9, 13); K.valgus(-5, 3.2, 8, 0xffd8a0, 7, 11);
        }
      }
    }
  });
}
