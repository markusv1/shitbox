// Tartu, the old grammar school on Munga 12: a very long pale four-storey house with rows of tall windows, a tall door with a pediment and the founder's bust beside it; inside a classroom. Frame: the main door, +z out to Munga street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117108.5, Z = 113483.3, A = .344;
  const JOON = [[117123.8, 113424], [117140.8, 113471.8], [117076.5, 113494.8], [117066.5, 113474.8], [117065.8, 113474.3], [117056.8, 113455]];
  const SE = 0xe8d6b4, VA = 0xf4f0e6;
  const maja = (K, lahe) => {
    const V = TartuVM, S = V.servad(V.kohal(X, Z, A, JOON)), kl = K.mat(0x3a5468, { emissive: 0x141e26 });
    V.seinad(K, S, 13.6, SE, !!lahe); V.katus(K, S, 13.6, 17, 4, 0x7a4a3c);
    if (!lahe) return;
    const e0 = S.find(e => Math.abs(e.nz - 1) < .1 && Math.abs((e.a[1] + e.b[1]) / 2) < 1.5), u0 = Math.abs(e0.a[0] * e0.dx + e0.a[1] * e0.dz);
    V.vöö(K, S, -2, 2.9, 0x8a8078); V.vöö(K, S, 4, .25, VA, .16); V.vöö(K, S, 13.2, .4, VA, .3);
    for (const e of S) { if (e.L < 3) continue; const f = e == e0; V.aknad(K, e, [1.3], 1.4, 2, 3.2, VA, kl, f ? [[u0 - 2.4, u0 + 2.4]] : []); V.aknad(K, e, [4.8, 7.8, 10.8], 1.4, 2.1, 3.2, VA, kl); }
    for (const s of [-1, 1]) K.box(s * 1.25 - .2, 0, 0, s * 1.25 + .2, 3.4, .25, K.mat(VA), false);
    K.box(-1.7, 3.4, 0, 1.7, 3.65, .35, K.mat(VA), false); V.nelik(K, VA, [-1.7, 3.65, .3], [1.7, 3.65, .3], [0, 4.35, .3], [0, 4.35, .3]);
    V.uks(K, 0, 0, 0, 1.6, 3, 0x5a3420);
    V.silt(K, 'GÜMNAASIUM', 3.6, .5, 0, 4.55, .34, 0, { bg: '#f4f0e6', fg: '#3a3228', font: 'Georgia' });
    K.box(-1.2, -.6, 0, 1.2, .06, .5, K.mat(0x8a8078), false);
    K.box(2.55, -.5, .1, 3.35, .35, .9, K.mat(0x7e7a76)); K.box(2.68, .35, .22, 3.22, 1.55, .78, K.mat(0x9a6a60)); K.box(2.6, 1.55, .15, 3.3, 1.68, .85, K.mat(0x7e7a76), false);
    V.pea(K, 2.95, 1.68, .5, K.mat(0x4f6a58, { emissive: 0x0c120e }), .85);
    V.silt(K, 'asutaja', .46, .16, 2.95, 1.2, .795, 0, { bg: '#4a3a30', fg: '#f4e8c0', font: 'Georgia' });
  };
  Koht({
    id: 'tartu_gymnaasium', nimi: 'Vana gümnaasium', x: X, z: Z, a: A, r: 80, kaugus: 400, etak: [718795], takso: [117109.7, 113487.1, -1.27],
    valis(K) {
      const G = () => K.G, o = K.o;
      maja(K, 1); K.uks(0, .05, 0, { to: 'klass', label: 'Astu koolimajja', w: 1.6 });
      K.tegu({ id: 'tarkus', x: 2.95, z: 1.6, r: 1.1, label: 'Küsi büstilt tarkust', fn() { const g = G(); g.say(g.P, K.pick(['ütle vastused, palun', 'mis on kaheksa korda seitse', 'kas ma pean tagasi tulema v']), 2.4); if (!o.tarkus) { o.tarkus = 1; g.add(30, 'küsisid büstilt nõu'); } } });
      K.inimene({ x: -3.6, z: .8, a: .5, nimi: 'abiturient Kärt', pose: 'seisab', jutt: ['meil käisid kirjanikud koolis', 'enne eksamit hõõrutakse büsti', 'õpetaja näeb aknast kõike'], look: { age: 19, female: 1, top: 0x2a3a6a, hair: 0xd8b060 } });
    },
    kauge(K) { maja(K, 0); },
    sees: {
      klass: { valgus: { taevas: 0xf6f6ee, maa: 0x7a6a50 }, tee(K) {
        const V = TartuVM, G = () => K.G, o = K.o;
        V.tuba(K, -5, -11, 5, 0, 4, 0xd8e0c8, 0x8a6a44);
        V.uks(K, 0, 0, PI, 1.6, 3, 0x5a3420); K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.6 });
        for (const z of [-2.6, -5.6, -8.6]) { K.box(-5, 1, z - .8, -4.96, 3.3, z + .8, K.mat(0x9ac0e0, { emissive: 0x385068 }), false); K.box(-4.96, 1, z - .03, -4.94, 3.3, z + .03, K.mat(VA), false); K.box(-4.96, 2.5, z - .8, -4.94, 2.56, z + .8, K.mat(VA), false); }
        K.box(-2.2, 1, -11, 2.2, 2.7, -10.94, K.mat(0x8a5a34), false); K.box(-2.1, 1.08, -10.94, 2.1, 2.62, -10.92, K.mat(0x1f3a2c), false);
        V.silt(K, 'a² + b² = c²', 1.8, .4, -.7, 2.1, -10.9, 0, { bg: '#1f3a2c', fg: '#f4f4ea', font: 'Georgia' });
        K.asi('oppetoolid', 2.9, -9.3, 0, {});
        for (const x of [-2.6, 0, 2.6]) for (const z of [-3.4, -5.3, -7.2]) { K.asi('koolipink', x, z, PI); K.iste(x, z + .55, PI, { h: .46 }); }
        V.pilt(K, 5, 1.5, -3, -H2, 1.5, 1.1, 0xc8d8a8); V.pilt(K, 5, 1.5, -7, -H2, 1.5, 1.1, 0x8ab0c8);
        const op = K.inimene({ x: 1.5, z: -10, a: 0, nimi: 'õpetaja Reet', pose: 'seisab', jutt: ['istu, tund käib', 'näts prügikasti', 'see kool on vanem kui su vanaisa', 'tagumine pink, ma näen'], look: { age: 52, female: 1, top: 0x6a2a3a, hair: 0x7a7066, glasses: 1 } });
        K.inimene({ x: -2.6, z: -4.75, a: PI, nimi: 'pinginaaber Ott', pose: 'istub', jutt: ['anna kodutöö maha kirjutada', 'kell on katki, tund ei lõpe', 'ta küsib kohe sind'], look: { age: 17, top: 0x3a6a5a, hair: 0x4a3020 } });
        K.tegu({ id: 'tahvel', x: -1, z: -9.6, r: 1.2, label: 'Vasta tahvli juures', fn() { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, ['ee... see oli kolmnurk', 'hüpotenuus on üks loom', 'ma teadsin seda eile'][(n - 1) % 3], 2.4); g.hiljem(2.3, () => g.say(op, ['kaks miinusega', 'istu, mõtle veel', 'kolm, aga ainult julguse eest'][(n - 1) % 3], 2.4)); if (n == 1) g.add(50, 'vastasid tahvli juures'); } });
        K.tegu({ id: 'spikker', x: 1.3, z: -4.3, r: 1.1, label: 'Kirjuta spikker', fn() { const g = G(); g.say(g.P, 'väike paber, suur lootus', 2.2); g.hiljem(2, () => g.say(op, 'too siia see paber', 2.2)); } });
        K.tegu({ id: 'kell', x: 3.8, z: -1.2, r: 1.2, label: 'Helista koolikella', fn() { const g = G(); g.fx?.('choir'); g.toast('TRRRRRR'); g.say(op, 'kell on õpetajale', 2.4); } });
        K.box(4.9, 2.2, -1.35, 5, 2.55, -1.05, K.mat(0xc9a24a), false); K.box(4.96, 1.2, -1.22, 5, 2.2, -1.18, K.mat(0x8a6a2a), false);
        K.valgus(0, 3.6, -5.5, 0xfff8e4, 9, 15);
      } }
    }, tapp: []
  });
}
