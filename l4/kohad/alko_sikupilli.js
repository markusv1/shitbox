// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Kristjan', look: { naine: 0, vanus: 41, prillid: 1, top: 0xe8e0d0, bottom: 0x2b2b30 },
      jutt: R('ma olen veiniõpetaja, keegi ei käi tunnis | tunnete siin keldrit, mõisa ja võlga | enne neelamist keeruta, pärast keeruta ise | kalleim pudel on müümata seitse aastat, oleme sõbrad'),
      arvab: { vein: R('suurepärane, te ei tea üldse mida te teete'), viin: R('viin. ma keeran ära, makske'), muu: R('see läheb hästi kokku teie näoga') } };
  Koht({ id: 'alko_sikupilli', nimi: 'Sikupilli Pudel', x: 2426.7, z: -46.3, a: 76 * Math.PI / 180, r: 10, kaugus: 150, etak: [7554048], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x2b4a7a), false); const s = K.silt('SIKUPILLI PUDEL', 3.2, .62, { bg: '#2b4a7a', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_sikupilli', nimi: 'SIKUPILLI PUDEL', varv: 0x2b4a7a, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
