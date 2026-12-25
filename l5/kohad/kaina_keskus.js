// The village shop of Käina ("Koobi") near the spa: a sign on the shop's own front, a milk stand, bench, bicycle rack and a notice board in the yard. Frame: +z out of the shop wall to the south.
{
  const PI = Math.PI, H2 = PI / 2, VA = 0xf4f2ea, SIN = 0x1c5aa8;
  Koht({
    id: 'kaina_keskus', nimi: 'Käina alevik', x: -112654.7, z: 66469, a: -.256, r: 20, kaugus: 350, etak: [], takso: [-112662, 66479, PI], tapp: [],
    valis(K) {
      const { B, silt, ytle, korra, maa } = LaasKardla(K), y = maa(0, 3);
      // board over the windows (the wall itself is the map's house, at z = 0)
      silt('KOOBI KÄINA KONSA', 8, .8, .8, y + 3.5, .22, 0, { bg: '#1c5aa8' });
      // milk stand with a striped roof and cans
      B(3, y - .4, 2.2, 5.6, y + 1, 3, 0x8a5c34, true); B(2.9, y + 1, 2.1, 5.7, y + 1.08, 3.1, VA);
      for (const x of [3.05, 5.45]) B(x, y + 1, 2.2, x + .1, y + 2.4, 2.3, 0x5a3a22);
      for (let i = 0; i < 7; i++) B(2.8 + i * .43, y + 2.4, 1.6, 3.23 + i * .43, y + 2.5, 3.3, i % 2 ? VA : 0xc22b24);
      for (const x of [3.5, 4, 4.5]) { K.mesh(K.cyl(.16, .16, .4, 8), K.mat(0xb8c0c6), x, y + 1.28, 2.6); K.mesh(K.cyl(.09, .09, .1, 8), K.mat(0x8a949c), x, y + 1.53, 2.6); }
      silt('PIIM OMA LEHMALT\n1.50 liiter', 2.2, .55, 4.3, y + .62, 3.02, 0, { bg: '#f4f1e8', fg: '#16325c' });
      const myyja = K.inimene({ x: 4.3, z: 1.4, y: maa(4.3, 1.4), a: 0, pose: 'tootab', nimi: 'piimatädi Õie', jutt: ['hommikune, veel soe', 'lehma nimi on Maasik', 'spaast tullakse rätikuga ostma', 'purk too tagasi'], look: { top: 0xf4f2ea, hair: 0x9a8a7a, age: 62, woman: true } });
      K.tegu({ id: 'piim', x: 4.3, z: 4, y, r: 1.3, label: 'Osta piima, 1.50 €', fn: () => { const G = K.G; if (!G.maksa(1.5)) return G.say(myyja, 'võlgu saab ainult lehm', 2.4); G.fx('gulp'); ytle('piim', ['paks koor peal', 'vuntsid valged', 'maitseb nagu vanaema juures'], null); G.varu.elu?.ravi(5); korra('piim', 25, 'ostsid Käinast piima'); } });
      // bench, bicycle rack, notice board
      K.asi('laas_pink', -3.4, 1, 0, { y: maa(-3.4, 1) }); K.iste(-3.4, 1.05, 0, { h: .48, y: maa(-3.4, 1) });
      for (let i = 0; i < 5; i++) B(-7.6 + i * .5, y - .3, 1.6, -7.54 + i * .5, y + .6, 2.6, 0x9da2a8); B(-7.6, y + .54, 1.6, -5.54, y + .6, 1.66, 0x9da2a8); K.takista(-7.6, y - 1, 1.6, -5.5, y + .7, 2.6);
      for (const x of [7.4, 8.8]) B(x, y - .3, 4.4, x + .1, y + 1.1, 4.5, 0x5a3a22); B(7.3, y + .7, 4.38, 9, y + 1.9, 4.46, 0x8a6440, true);
      silt('TEATED\nspaa: ujula avatud\nkadunud: hall kass\npidu reedel, rahvamajas', 1.5, 1.05, 8.15, y + 1.3, 4.48, 0, { bg: '#f4f1e8', fg: '#2b2e34' });
      K.tegu({ id: 'teated', x: 8.1, z: 5.6, y, r: 1.3, label: 'Loe teateid', fn: () => ytle('teated', ['kass on hall. kõik kassid siin', 'reedel pidu. täna pole reede', '"müün paati, vajab põhja"']) });
      K.inimene({ x: -2.2, z: 3.4, y: maa(-2.2, 3.4), a: -.8, nimi: 'Valter spaast', pose: 'seisab', jutt: ['tulin mudavannist, haisen tervislikult', 'kirikul pole katust, poel on', 'jäätis sai otsa juba suvel'], look: { top: 0x44546a, hair: 0xb0a890, age: 69, glasses: 1 } });
    }
  });
}
