// Kuressaare tankla on the Pihtla road: a canopy over the pumps beside the little kiosk of the map (which stays), price pole, air hose and a sausage hatch. Frame: the pumps, +z away from the road.
{
  const T = THREE, PI = Math.PI, RO = 0x2f8a5a, VA = 0xf2f0e8, KO = 0xf2c21c;
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  function valis(K) {
    const G = () => K.G, o = K.o, y = maa(K, 0, 0), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), silt = (t, w, h, x, Y, z, a = 0, bg = '#2f8a5a') => { const m = K.silt(t, w, h, { bg, fg: '#ffffff' }); m.position.set(x, Y, z); m.rotation.y = a; };
    for (const x of [-5, 5]) box(x - .18, y - 1, -.2, x + .18, y + 4.4, .2, VA, true);
    box(-6.5, y + 4.4, -3.4, 6.5, y + 5, 3.4, VA); box(-6.55, y + 4.55, -3.45, 6.55, y + 4.75, 3.45, RO);
    silt('SAARE KÜTUS', 5, .55, 0, y + 4.73, 3.48); silt('SAARE KÜTUS', 5, .55, 0, y + 4.73, -3.48, PI);
    for (const x of [-2.2, 2.2]) { box(x - .8, y - .6, -.6, x + .8, y + .12, .6, 0x9a968a); box(x - .35, y + .12, -.25, x + .35, y + 1.55, .25, RO, true); box(x - .36, y + 1.55, -.28, x + .36, y + 1.85, .28, KO); for (const s of [-1, 1]) { box(x - .25, y + 1.1, s * .26 - .01, x + .25, y + 1.4, s * .26 + .01, 0x102030); box(x + .36, y + .7, s * .12 - .04, x + .46, y + 1.1, s * .12 + .04, 0x202020); } }
    { const x = -12, z = -8, h = maa(K, x, z); box(x - .14, h - .5, z - .14, x + .14, h + 2.8, z + .14, 0x9da2a8, true); for (const s of [1, -1]) silt('SAARE KÜTUS\n95   1.79\nD    1.69', 2.6, 2, x, h + 3.8, z + s * .03, s > 0 ? 0 : PI, '#16325c'); }
    // air post and the sausage hatch with its keeper
    const ay = maa(K, -7.5, 1.5); box(-7.7, ay - .3, 1.3, -7.3, ay + 1.2, 1.7, KO, true); box(-7.65, ay + .75, 1.7, -7.35, ay + 1.05, 1.73, 0x102030);
    const ly = maa(K, 7.6, 1); box(6.9, ly - .5, .2, 8.9, ly + 1.05, .9, RO, true); box(6.8, ly + 1.05, .1, 9, ly + 1.12, 1, VA); for (const x of [6.85, 8.95]) box(x - .04, ly, -.9, x + .04, ly + 2.5, -.82, VA); box(6.6, ly + 2.5, -1.2, 9.2, ly + 2.65, 1.2, KO); silt('KOHV VIINER', 2.2, .45, 7.9, ly + .6, .92);
    for (let i = 0; i < 5; i++) K.mesh(K.cyl(.035, .035, .3, 6), K.mat(0xa8522a), 7.3 + i * .16, ly + 1.16, .55).rotation.x = PI / 2;
    const mees = K.inimene({ x: 7.9, z: -.3, y: ly, a: 0, pose: 'seisab', nimi: 'tankur Raivo', look: { top: RO, hair: 0x6a5040, age: 47, beard: 1 }, jutt: ['sularaha või kaart', 'see opel joob või lekib', 'viiner on tänane. vist', 'praamile v. tangi enne täis', 'õhku saab tasuta. veel'] });
    const tee = (id, x, z, label, fn) => K.tegu({ id, x, z, y: maa(K, x, z), r: 1.4, label, fn: () => fn(G()) });
    tee('tangi', -2.2, 1.6, 'Tangi bensiini, 10 €', g => { if (!g.maksa?.(10)) return g.say(mees, 'kümpa pole. lükka siis', 2.4); g.fx?.('cash'); g.say(g.P, K.pick(['kuuskümmend senti läks maha', 'paak arvas et on pidu', 'nüüd jõuab praamini']), 2.4); if (!o.tangi) { o.tangi = 1; g.add(40, 'tankisid Kuressaares'); } });
    tee('ohk', -7.5, 2.8, 'Pumpa rehve', g => { g.say(g.P, K.pick(['PSSSS', 'üks rehv on nüüd ümaram', 'natuke palju. kõva nagu kivi']), 2.4); if (!o.ohk) { o.ohk = 1; g.add(20, 'pumpasid rehve'); } });
    tee('viiner', 7.3, 2, 'Söö viiner, 3 €', g => { if (!g.maksa?.(3)) return g.say(mees, 'lõhn on tasuta', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['viiner ütles prõks', 'sinep läks varrukale']), 2.4); if (!o.viiner) { o.viiner = 1; g.add(30, 'sõid tanklaviineri'); } });
    tee('kohv', 8.5, 2, 'Joo kohvi, 2 €', g => { if (!g.maksa?.(2)) return g.say(mees, 'kaevust saab vett', 2.4); g.fx?.('gulp'); g.say(g.P, 'kange. silm tõmbleb', 2.4); if (!o.kohv) { o.kohv = 1; g.add(20, 'jõid tankla kohvi'); } });
  }
  Koht({ id: 'kuressaare_tankla', nimi: 'Kuressaare tankla', x: -129859.75, z: 130016, a: .25, r: 20, kaugus: 350, etak: [], takso: [-129878, 129992, 1.8], tapp: [], valis });
}
