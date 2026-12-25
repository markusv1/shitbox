// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Ülo', look: { naine: 0, vanus: 63, prillid: 1, hair: 0xb8b4ac, top: 0x1f7a3c, bottom: 0x3a3a3e, belly: .5 },
      jutt: R('mina ise ei joo, ainult töö juures ja kodus | enne oli siin piimapood, tulemus on sama | kui sa loed etiketti, oled juba võõras | kastiga võtad, ma lehvitan'),
      arvab: { viin: R('hea valik. kehv päev | see võtab rooste ka maha'), olu: R('õlu on leib vaesele ja vaene on kõik'), longero: R('longero on viin mis häbeneb'), energia: R('sellest tuleb südamerabandus, müün kaks'), muu: R('naisele v. ära valeta') } };
  Koht({ id: 'alko_parnu', nimi: 'CityAlko Pärnu mnt', x: 70.9, z: 1245.1, a: 78 * Math.PI / 180, r: 10, kaugus: 150, etak: [577448], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x1f7a3c), false); const s = K.silt('CityAlko', 3.2, .62, { bg: '#1f7a3c', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_parnu', nimi: 'CityAlko', varv: 0x1f7a3c, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
