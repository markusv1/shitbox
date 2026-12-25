// Jõhvi market: a few striped stalls between the little shops off Narva road, berries, greenhouse cucumbers, smoked fish and honey. Frame: the middle of the yard, +z south to the way in.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 152403, Z = 3046.5;
  const VALGE = 0xf1ede2, TUME = 0x2b2e34, PUIT = 0x8a5c34, PUNANE = 0xb8243a, ROH = 0x3f7a34, SININE = 0x2f6fb0, KOLLANE = 0xe8b830;
  Koht({
    id: 'johvi_turg', nimi: 'Jõhvi turg', x: X, z: Z, a: 0, r: 16, kaugus: 300, etak: [], jata: true, takso: [152412, 3082, 3.14],
    valis(K) {
      const maa = (x, z) => World.ground(X + x, Z + z) - World.ground(X, Z);
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      const lett = (x, z, a, triip, kaup, kes) => {
        const y = maa(x, z), s = Math.sin(a), c = Math.cos(a), P = (u, v) => [x + u * c + v * s, z - u * s + v * c];
        const k = (u, v, hu, hv, y0, y1, col, solid) => { const [px, pz] = P(u, v); K.kastR(px, pz, a, hu, hv, y + y0, y + y1, K.mat(col), solid); };
        k(0, 0, 1.3, .45, 0, .85, PUIT, true); k(0, 0, 1.4, .55, .85, .92, VALGE);
        for (const u of [-1.35, 1.35]) for (const v of [-.9, .55]) k(u, v, .035, .035, 0, v < 0 ? 2.45 : 2.25, TUME);
        for (let i = 0; i < 7; i++) k(-1.29 + i * .43, -.1, .215, 1, i % 2 ? 2.28 : 2.3, i % 2 ? 2.4 : 2.42, i % 2 ? VALGE : triip);
        kaup((u, v, h, geo, col) => { const [px, pz] = P(u, v); return K.mesh(geo, K.mat(col), px, y + h, pz); }, k);
        const [mx, mz] = P(0, -.95); return K.inimene({ x: mx, z: mz, y, a, pose: 'tootab', ...kes });
      };
      const pall = r => new T.SphereGeometry(r, 7, 5);
      const marjad = lett(-4.6, -2.5, .5, PUNANE, (m, k) => { for (let i = 0; i < 4; i++) { const u = -1 + i * .66; k(u, .05, .26, .26, .92, 1.08, 0xc8b184); for (let j = 0; j < 7; j++) m(u + Math.sin(j * 2.4) * .15, .05 + Math.cos(j * 2.4) * .15, 1.12, pall(.07), [0xb8243a, 0x2a3a7a, 0xd03a30, 0xe8902a][i]); } },
        { nimi: 'marjatädi Niina', look: { age: 66, woman: true, hair: 0xd8d4cc, top: PUNANE }, jutt: ['jõhvikad, oma soost', 'mustikas on tänane', 'klaas kaks eurot', 'Jõhvi ja jõhvikas, sugulased'] });
      const kurgid = lett(4.6, -2.5, -.5, ROH, (m, k) => { for (let i = 0; i < 16; i++) { const q = m(-1 + i % 8 * .28, -.12 + (i >> 3) * .26, 1, K.cyl(.06, .06, .34, 7), i % 3 ? 0x3f7a34 : 0x5a9a3a); q.rotation.set(H2, -.5, 0); } k(.95, 0, .22, .22, .92, 1.2, 0xbfe0c0); },
        { nimi: 'kurgikasvataja Kolja', look: { age: 58, hair: 0x8a8478, beard: true, top: ROH }, jutt: ['kasvuhoonest, hommikul korjatud', 'krõmps nagu peab', 'soolakurk ka olemas', 'see pole Hispaania kurk'] });
      const kala = lett(-4.6, -8, .15, SININE, (m, k) => { for (let i = 0; i < 6; i++) { const q = m(-.95 + i * .38, 0, .99, pall(.1), 0xb0803a); q.scale.set(.7, .5, 2.6); } k(0, -.9, 1.3, .02, 1.95, 1.99, TUME); for (let i = 0; i < 7; i++) m(-1.1 + i * .36, -.9, 1.75, pall(.08), 0xa0702a).scale.set(.7, 2.6, .5); },
        { nimi: 'kalamees Sergei', look: { age: 51, hair: 0x4a3a2a, top: SININE }, jutt: ['peipsi rääbis, suitsu', 'eile ujus veel', 'kalale õlu peale', 'sibul tuleb Mustveest'] });
      const mesi = lett(4.6, -8, -.15, KOLLANE, (m, k) => { for (let i = 0; i < 10; i++) { const u = -1 + i % 5 * .45, v = -.15 + (i / 5 | 0) * .3; m(u, v, 1.04, K.cyl(.12, .12, .22, 8), 0xd89a20); m(u, v, 1.17, K.cyl(.125, .125, .04, 8), VALGE); } },
        { nimi: 'mesinik Tõnu', look: { age: 72, hair: 0xe0e0e0, top: KOLLANE }, jutt: ['oma mesilaste oma', 'mesilane ei maksa makse', 'lusikaga proovi', 'köha vastu parim'] });
      for (const x of [-2.6, 2.6]) { const y = maa(x, 9); B(x - .08, y - .2, 8.92, x + .08, y + 3.1, 9.08, ROH, true); }
      { const y = maa(0, 9); B(-2.9, y + 2.9, 8.94, 2.9, y + 3.7, 9.06, ROH); for (const [z, a] of [[9.08, 0], [8.92, PI]]) { const s = K.silt('JÕHVI TURG · РЫНОК', 5.6, .7, { bg: '#3f7a34', fg: '#ffffff' }); s.position.set(0, y + 3.3, z); s.rotation.y = a; } }
      { const x = 0, z = -9.5, y = maa(x, z); B(x - .5, y, z - .3, x + .5, y + .75, z + .3, 0xc8b184, true); K.mesh(K.cyl(.32, .28, .1, 12), K.mat(0xc0c4c8), x, y + .8, z); K.mesh(pall(.14), K.mat(0x6a7078), x, y + .93, z);
        K.tegu({ id: 'kaal', x, z: z + 1.2, y, r: 1.2, label: 'Kaalu ennast', fn() { const g = K.G, s = K.o; g.say(g.P, K.pick(['üheksakümmend kilo jõhvikaid', 'kaal näitab tühja', 'see kaal valetab'],), 2.4); if (!s.kaal) { s.kaal = 1; g.add(10, 'kaalusid ennast turul'); } } }); }
      for (const [x, z] of [[-6.4, 2], [6.4, 1]]) { const y = maa(x, z); for (let i = 0; i < 3; i++) B(x - .35, y + i * .3, z - .3 + i * .05, x + .35, y + .26 + i * .3, z + .3 + i * .05, i % 2 ? 0x9a7248 : PUIT); K.takista(x - .4, y, z - .35, x + .4, y + .9, z + .45); }
      const osta = (id, x, z, label, hind, kes, read, p, t) => { const y = maa(x, z); K.tegu({ id, x, z, y, r: 1.2, label: `${label} ${hind} €`, fn() { const g = K.G, s = K.o; if (!g.maksa(hind)) return g.say(kes, 'tule rahaga tagasi'); g.fx('gulp'); g.say(g.P, K.pick(read), 2.6); s[id] = (s[id] || 0) + 1; if (s[id] == 1) g.add(p, t); } }); };
      osta('marjad', -3.9, -1.3, 'Söö jõhvikaid', 2, marjad, ['HAPU', 'nägu läks kortsu', 'vitamiin sees'], 20, 'sõid Jõhvis jõhvikaid');
      osta('kurk', 3.9, -1.3, 'Osta soolakurk', 1, kurgid, ['krõmps', 'pohmell taandus', 'till hamba vahel'], 20, 'sõid turu soolakurki');
      osta('raabis', -4.4, -6.6, 'Osta suitsukala', 4, kala, ['sõrmed läigivad', 'luud ka head', 'haised nüüd nagu sadam'], 25, 'sõid suitsurääbist');
      osta('mesi', 4.4, -6.6, 'Maitse mett', 1, mesi, ['magus, kleepub', 'lusikas jäi suhu', 'mesilane vaatab viltu'], 15, 'maitsesid turu mett');
      const ostja = K.inimene({ x: .6, z: -4.2, y: maa(.6, -4.2), a: -2, pose: 'seisab', nimi: 'ostja Maie', look: { age: 60, woman: true, hair: 0xb05a30, top: 0x5a3a6a }, jutt: ['vanasti oli odavam', 'kingi vähemalt till', 'ma ainult vaatan', 'kurgid on siin head'] });
      K.tegu({ id: 'kaubelda', x: .6, z: -3, y: maa(.6, -3), r: 1.2, label: 'Kauple hinna üle', fn() { const g = K.G, s = K.o; g.say(g.P, 'kümne sendiga saab v', 2); g.say(ostja, K.pick(['ära unista', 'proovi, ma vaatan', 'mina ei saanud kunagi']), 2.8); if (!s.kauba) { s.kauba = 1; g.add(15, 'kauplesid turul'); } } });
    }
  });
}
