// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Vova', look: { naine: 0, vanus: 50, top: 0x1f3a6c, bottom: 0x26272a, muts: 1, belly: .6 },
      jutt: R('davai, mida võtame | paneeli peal on see ravim | mul on naabriga sama maitse ja sama trepp | lift ei tööta, joo all ära'),
      arvab: { viin: R('õige mees, õige pudel'), olu: R('kuus korrust, kuus õlut'), muu: R('proovi, siis räägi') } };
  Koht({ id: 'alko_lasna', nimi: 'Ida Märg', x: 4776.9, z: -495.1, a: 110 * Math.PI / 180, r: 10, kaugus: 150, etak: [591634], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x3f8f45), false); const s = K.silt('IDA MÄRG', 3.2, .62, { bg: '#3f8f45', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_lasna', nimi: 'IDA MÄRG', varv: 0x3f8f45, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
