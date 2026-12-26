// The island filling station at Kärdla ("Olõrex"): a red canopy over two pumps, a payment post, a price pole by the road, a coffee machine and a bench. Frame: world axes, the main road is at -z.
{
  const PI = Math.PI, H2 = PI / 2, PUN = 0xc22b24, VA = 0xf4f2ea, TUME = 0x2b2e34;
  Koht({
    id: 'kardla_tankla', nimi: 'Kärdla Olõrex', x: -115432, z: 47802, a: 0, r: 22, kaugus: 350, etak: [], takso: [-115422, 47793, -H2], tapp: [],
    valis(K) {
      const { B, silt, ytle, korra, maa } = LaasKardla(K), y = maa(0, 0);
      // canopy on two posts between the pumps
      for (const z of [-5, 5]) B(-.2, y - .6, z - .2, .2, y + 4.5, z + .2, VA, true);
      B(-4.5, y + 4.5, -7, 4.5, y + 5.2, 7, VA); B(-4.55, y + 4.65, -7.05, 4.55, y + 4.9, 7.05, PUN);
      for (const s of [-1, 1]) { silt('OLÕREX', 3.6, .55, s * 4.58, y + 4.95, 0, s * H2, { bg: '#c22b24', fg: '#fff' }); silt('OLÕREX', 3.6, .55, 0, y + 4.95, s * 7.08, s > 0 ? 0 : PI, { bg: '#c22b24', fg: '#fff' }); }
      for (const z of [-2, 2]) { B(-1, y - .5, z - .8, 1, y + .14, z + .8, 0xb8b4aa, true); B(-.45, y + .14, z - .3, .45, y + 1.7, z + .3, PUN, true); B(-.5, y + 1.7, z - .34, .5, y + 1.95, z + .34, VA); for (const s of [-1, 1]) { B(s * .45 - .02, y + 1.05, z - .2, s * .45 + .02, y + 1.45, z + .2, 0x8abcd8); B(s * .52 - .05, y + .75, z - .12, s * .52 + .05, y + 1, z + .12, TUME); } }
      // price pole by the road
      B(-5.15, y - .5, -12.15, -4.85, y + 3, -11.85, 0x9da2a8, true); B(-6.4, y + 3, -12.1, -3.6, y + 4.8, -11.9, TUME);
      for (const s of [-1, 1]) silt('95  1.89\nD  1.84\nsaarel kallim', 2.6, 1.6, -5, y + 3.9, -12 + s * .13, s > 0 ? 0 : PI, { bg: '#10141c', fg: '#9fe07a' });
      // the payment post, coffee machine under a little roof, bench, a can of washer fluid
      B(-2.6, y - .3, -.3, -2.2, y + 1.5, .3, VA, true); B(-2.63, y + 1.05, -.2, -2.6, y + 1.35, .2, 0x3a8a5a); silt('MAKSA SIIN', .5, .14, -2.64, y + .92, 0, -H2);
      B(-3.6, y - .3, 7.6, -2.6, y + 1.8, 8.3, TUME, true); B(-3.4, y + 1, 7.56, -2.8, y + 1.45, 7.6, 0xf2c230); silt('KOHV', .8, .25, -3.1, y + 1.62, 7.57, PI, { bg: '#5a3418', fg: '#fff' }); B(-4, y + 2.2, 7.2, -2.2, y + 2.3, 8.6, PUN);
      K.asi('laas_pink', 0, 8.2, PI, { y: maa(0, 8.2) });
      const uudo = K.inimene({ x: 2.6, z: 7.6, y: maa(2.6, 7.6), a: PI, pose: 'joob', nimi: 'saarlane Heino', jutt: ['saarel on üks tee ja see on pikk', 'tangi täis, teine tankla on kaugel', 'mandri mees, ma näen kohe', 'see Opel joob rohkem kui sina v'], look: { top: 0x3a5a7a, beard: 1, age: 58 } });
      K.tegu({ id: 'tangi', x: 1.6, z: -2, y, r: 1.3, label: 'Tangi kanistrisse, 10 €', fn: () => { if (!K.G.maksa(10)) return K.G.say(uudo, 'raha pole, lükka siis', 2.4); K.G.fx('clank'); ytle('tangi', ['viis liitrit. saare hind', 'kanister täis, käed haisevad', 'Opel ütleb aitäh']); korra('tangi', 25, 'tankisid saarel'); } });
      K.tegu({ id: 'kohv', x: -3.1, z: 6.6, y, r: 1.3, label: 'Osta automaadikohv, 2 €', fn: () => { if (!K.G.maksa(2)) return K.G.say(uudo, 'münti ka pole v', 2.4); K.G.fx('gulp'); ytle('kohv', ['kuum ja hall', 'topsi põhjas on saladus', 'ajab silmad lahti küll']); K.G.varu.elu?.lahe(4); } });
      K.tegu({ id: 'makse', x: -3.4, z: 0, y, r: 1.2, label: 'Vajuta makseautomaati', fn: () => ytle('makse', ['"sisestage kaart". kaarti pole', 'ekraan mõtleb. mõtleb veel', 'tšekk: 0 liitrit, hea uudis']) });
    }
  });
}
