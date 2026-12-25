// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Niina', look: { naine: 1, vanus: 70, hairStyle: 'krunn', hair: 0xb8b4ac, top: 0x8a5ab0, bottom: 0x4a3a2a, prillid: 1 },
      jutt: R('ma olen siin olnud kauem kui maja | söö midagi peale, sa oled läbipaistev | su isa jäi mulle 40 krooni võlgu | joo terviseks, mul seda enam pole'),
      arvab: { viin: R('külmalt, kurgiga, nagu inimene'), liker: R('see on minu öörohi, võta ettevaatlikult'), muu: R('noored joovad värve, minu ajal joodi asja') } };
  Koht({ id: 'alko_sitsi', nimi: 'Sitsi Märjuke', x: -2519.3, z: -2606.4, a: 217 * Math.PI / 180, r: 10, kaugus: 150, etak: [588933], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x6a3a8a), false); const s = K.silt('SITSI MÄRJUKE', 3.2, .62, { bg: '#6a3a8a', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_sitsi', nimi: 'SITSI MÄRJUKE', varv: 0x6a3a8a, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
