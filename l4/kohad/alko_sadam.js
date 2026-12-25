// A drink shop on a real one of the map (or on an ordinary shop house): the house stays, a sign hangs by the door, the room is the shared one of l4/osad/alko.js. The seller is invented. Frame: the door, +z out to the street.
{
  const R = s => s.trim().split(/\s*\|\s*/), muuja = { nimi: 'Marek', look: { naine: 0, vanus: 35, habe: 1, muts: 1, hat: 0xc94b3a, top: 0xc94b3a, bottom: 0x2b3446 },
      jutt: R('soomlased ostavad kärutäie, sina ostad häbiga | laev läheb kell kuus, kärusid tagasi ei too keegi | siin on suured kogused ja väikesed mured, vastupidi ka | ma kaalun kõiki pilguga, sina oled kerge'),
      arvab: { viin: R('üks v. soomlane võtab selle suutäiena'), olu: R('kast on odavam kui häbi'), longero: R('kakskümmend neli tükki on komplekt, üks on solvang'), muu: R('tollis ütle et see on silmatilk') } };
  Koht({ id: 'alko_sadam', nimi: 'SuperAlko', x: 1502.2, z: -1593.8, a: 173 * Math.PI / 180, r: 10, kaugus: 150, etak: [451325], jata: true,
    valis(K) {
      K.box(-1.7, 2.6, .05, 1.7, 3.3, .2, K.mat(0xc94b3a), false); const s = K.silt('SuperAlko', 3.2, .62, { bg: '#c94b3a', fg: '#ffe14a' }); s.position.set(0, 2.95, .22); K.g.add(s);
      const t = K.silt('VIIN  VEIN  VABANDUS', 2.2, .24, { bg: '#f4f0e6', fg: '#111' }); t.position.set(0, 2.42, .2); K.g.add(t);
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine viina järgi', w: 1.1 });
    },
    sees: { pood: { valis: false, h: 3, tee(K) { const a = K.G?.varu?.alko; if (a) return a.pood(K, { id: 'alko_sadam', nimi: 'SuperAlko', varv: 0xc94b3a, muuja }); K.pind(-6, -12.5, 3.4, -.8, 0); K.box(-6, -.1, -12.5, 3.4, 0, -.8, K.mat(0xa8a294), false); for (const [a, b, c, d] of [[-6.2, -12.7, -6, -.6], [3.4, -12.7, 3.6, -.6], [-6, -12.7, 3.4, -12.5], [-6, -.8, 3.4, -.6]]) K.box(a, 0, b, c, 3, d, K.mat(0xcfc8b6)); K.uks(0, -1, Math.PI, { to: null, label: 'Mine välja' }); } } } });
}
