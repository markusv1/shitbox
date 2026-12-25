// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Sirje', look: { naine: 1, vanus: 52, hair: 0x5a3020, top: 0xc9a63c, bottom: 0x3a3a3e },
      jutt: R('tudengid maksavad sendides, loen üle | eksam on homme, seega kaks pudelit | ärge laske end kaamerast häirida, see on katki. või ei ole'),
      arvab: { viin: R('see on kolme toa peale v. ühe'), longero: R('tubli, lahjem valik, võta kuus'), muu: R('õppimiseks hea, unustamiseks parem') } };
  Koht({ id: 'alko_musta', nimi: 'Mutimäe Viin', x: -4292.7, z: 3331.1, a: 1 * Math.PI / 180, r: 10, kaugus: 150, etak: [592487], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x8a6a1a), false); const s = K.silt('MUTIMÄE VIIN', 3.2, .62, { bg: '#8a6a1a', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_musta', nimi: 'MUTIMÄE VIIN', varv: 0x8a6a1a, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
