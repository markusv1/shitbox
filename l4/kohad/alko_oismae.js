// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Merle', look: { naine: 1, vanus: 39, hair: 0x2a1a10, top: 0x1a6a6a, bottom: 0x2b3446 },
      jutt: R('siin ring sõidab ja ikka jõuad minu juurde | eelmine klient otsib siiani oma maja | kõik majad on ühesugused, pudelid mitte'),
      arvab: { viin: R('joo kodus, kui kodu leiad'), siider: R('õun on arsti asi, see pole õun'), muu: R('ring peale ja tagasi') } };
  Koht({ id: 'alko_oismae', nimi: 'Ringi Märjuke', x: -5647.9, z: 1499.8, a: 278 * Math.PI / 180, r: 10, kaugus: 150, etak: [582349], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0x1a6a6a), false); const s = K.silt('RINGI MÄRJUKE', 3.2, .62, { bg: '#1a6a6a', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_oismae', nimi: 'RINGI MÄRJUKE', varv: 0x1a6a6a, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
