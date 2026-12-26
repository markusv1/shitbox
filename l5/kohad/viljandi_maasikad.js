// Viljandi maasikad: three of the giant red strawberry sculptures on the green behind the sports halls and a girl who is collecting them all. Frame: the middle of the green, +z south.
{
  const PI = Math.PI;
  Koht({
    id: 'viljandi_maasikad', nimi: 'Viljandi maasikad', x: 51308, z: 117584, a: 0, r: 28, kaugus: 250, takso: [51229, 117584, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const M = [[-4, -4, 1, 0, 'väike'], [3, 6, 1.5, 0, 'suur'], [-7, 11, 1.1, 1, 'pikali']];
      const JUTT = [['betoonist. hambad ütlesid seda', 'lõhnab nagu linn'], ['suurem kui mu korter', 'sellest saaks moosi terveks sajandiks'], ['väsis ära', 'keegi on siin juba istunud']];
      M.forEach(([x, z, s, p, nimi], i) => {
        const y = maa(x, z) - .04; K.asi('louna_maasikas', x, z, i * 1.3 * (p ? 0 : 1), { y, s, pikali: p });
        K.tegu({ id: 'patsu' + i, x, z: z + (p ? 1.5 : 1.3 * s), y: maa(x, z + 1.5), r: 1.3, label: ['Nuusuta maasikat', 'Kallista maasikat', 'Koputa maasikale'][i], fn: () => { const g = G(), n = o['n' + i] = (o['n' + i] || 0) + 1; g.say(g.P, JUTT[i][(n - 1) % 2], 2.4); if (n == 1) { g.add(30, 'leidsid maasika: ' + nimi); if (M.every((_, j) => o['n' + j]) && !o.koik) { o.koik = 1; g.hiljem?.(1.2, () => g.add(150, 'kõik kolm maasikat käes')); } } } });
        K.tegu({ id: 'hamm' + i, x: x + (p ? 1.6 : 1.2 * s), z, y: maa(x + 1.5, z), r: 1.1, label: 'Hammusta maasikat', fn: () => { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['AI MU HAMMAS', 'küps ei ole', 'maitseb nagu kõnnitee']), 2.2); if (!o.hammas) { o.hammas = 1; g.add(20, 'hammustasid betooni'); } } });
      });
      K.iste(-7, 11.85, 0, { h: .48, y: maa(-7, 12.4) });
      const y = maa(-1, 2), tudruk = K.inimene({ x: -1, z: 2, y, a: -.6, nimi: 'Triinu', pose: 'seisab', look: { top: 0xd4232a, hair: 0x7a4a2a, age: 24, female: 1 }, jutt: ['neid on linnas kaheksa. ma olen leidnud seitse', 'kaheksas on raudteejaamas. vist', 'kunstnik joonistas maasikasööjad. linn võttis tõsiselt', 'ära söö, need on linna omad'] });
      K.tegu({ id: 'kaart', x: -1, z: 3.2, y, r: 1.1, label: 'Küsi kaheksandat', fn: () => G().say(tudruk, K.pick(['rannas üks, väljakul teine', 'muuseumi juures. küsi kuju käest', 'kui leiad, ära ütle. ma tahan ise']), 2.8) });
      { const x = 3, z = -3, h = maa(x, z); K.box(x - .06, h - .2, z - .06, x + .06, h + 1.4, z + .06, K.mat(0x54361f)); const s = K.silt('MAASIKAJAHT  8 TK', 1.7, .4, { bg: '#f4ece0', fg: '#a01822' }); s.position.set(x, h + 1.55, z + .08); K.g.add(s); }
    }, tapp: []
  });
}
