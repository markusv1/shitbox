// Antsla keskväljak: the small paved square between the town hall and the main street: a quiet monument, benches, lamps, flower beds, the fair stall and a very big chair. Frame: the middle of the square, +z towards the street.
{
  const T = THREE, PI = Math.PI, KIVI = 0xa8a49a, KIVI2 = 0x8e897f, MUST = 0x24262a, PUIT = 0x9a6c3c, TUME = 0x54381f, ROH = 0x4f7a3a;
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 20, add, fx, heli, kes, hind } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); } });
  Koht({
    id: 'antsla_keskvaljak', nimi: 'Antsla keskväljak', x: 108218, z: 175451, a: .34, r: 30, kaugus: 300, etak: [], takso: [-6, 14, 0],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
      const silt = (text, w, h, x, y, z, bg, fg, ry = 0) => { const s = K.silt(text, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = ry; };
      // paving that follows the ground
      for (const [c, odd] of [[KIVI, 0], [KIVI2, 1]]) {
        const P = [];
        for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 == odd) { const x = -12 + i * 1.5, z = -3.6 + j * 1.5, q = (u, v) => P.push(u, maa(u, v) + .06, v); q(x, z); q(x, z + 1.5); q(x + 1.5, z); q(x + 1.5, z); q(x, z + 1.5); q(x + 1.5, z + 1.5); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex([...Array(P.length / 3).keys()]); K.mesh(g, M(c));
      }
      // the monument of the War of Independence: black stone, quiet
      { const h = maa(0, -1.2), z = 3.4; box(-1.8, h - .5, z - 5.8, 1.8, h + .2, z - 3.4, 0x76726c); box(-.9, h + .2, z - 5.2, .9, h + .5, z - 4, MUST); box(-.6, h + .5, z - 4.95, .6, h + 2.4, z - 4.25, MUST); box(-.75, h + 2.4, z - 5.05, .75, h + 2.6, z - 4.15, MUST); box(-.09, h + 2.6, z - 4.65, .09, h + 3.5, z - 4.5, MUST); box(-.35, h + 3.05, z - 4.65, .35, h + 3.23, z - 4.5, MUST); K.takista(-1.8, h - .5, z - 5.8, 1.8, h + 2.6, z - 3.4);
        silt('1918 – 1920', 1, .25, 0, h + 1.75, z - 4.23, '#24262a', '#d8c890');
        for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.08, 6, 4), M(i % 3 ? 0xf0f0ea : 0x3a6ab0), -.55 + i * .13, h + .27, z - 3.65 + (i % 2) * .1);
        K.tegu({ id: 'vaikus', x: 0, z: z - 2.6, y: h, r: 1.3, label: 'Seisa hetk vaikselt', fn: () => K.G.say(K.G.P, '...', 3) }); }
      // flower beds with low spruces, street lamps
      for (const x of [-5, 5]) { const h = maa(x, -2.5); box(x - 1.6, h - .4, -3.3, x + 1.6, h + .3, -1.7, 0x6a5a48, true); box(x - 1.45, h + .3, -3.15, x + 1.45, h + .34, -1.85, 0x3a2a1a); for (let i = 0; i < 5; i++) { K.mesh(new T.ConeGeometry(.3, .8, 7), M(ROH), x - 1.1 + i * .55, h + .72, -2.5); K.mesh(new T.SphereGeometry(.1, 6, 4), M(i % 2 ? 0xc83a3a : 0xe8c83a), x - 1.1 + i * .55, h + .45, -1.95); } }
      for (const x of [-11, -4, 4, 11]) { const h = maa(x, 8.6); K.mesh(new T.CylinderGeometry(.06, .09, 3.6, 7), M(MUST), x, h + 1.8, 8.6); K.mesh(new T.SphereGeometry(.22, 8, 6), M(0xf4e8b8), x, h + 3.75, 8.6); K.mesh(new T.ConeGeometry(.3, .2, 8), M(MUST), x, h + 4, 8.6); K.ring(x, 8.6, .12, h, h + 3.6); }
      // benches facing the street, a man on one
      for (const x of [-7.5, 6]) { const h = maa(x, 6); box(x - 1, h + .4, 5.75, x + 1, h + .48, 6.2, PUIT); box(x - 1, h + .55, 5.65, x + 1, h + .95, 5.73, PUIT); for (const q of [-.9, .8]) box(x + q, h - .3, 5.8, x + q + .1, h + .4, 6.15, TUME); K.takista(x - 1, h, 5.65, x + 1, h + .45, 6.2); K.iste(x + .5, 5.95, 0, { h: .48, y: h }); }
      { const h = maa(-8, 6); const m = K.inimene({ x: -8.1, z: 5.95, y: h + .02, a: 0, nimi: 'Peeter', pose: 'istub', jutt: ['Antslas juhtub kõik, aeglaselt', 'ootan bussi, teist päeva', 'laadal nägin elevanti, vist', 'mööblivabrik teeb toole, mina istun'], look: { top: 0x55606c, hair: 0xb0b0b0, age: 72 } });
        nali(K, 'uudis', -8.1, 7.1, 'Küsi uudiseid', ['naabri kits sai lahti', 'vallas vahetati pirn', 'keegi ostis kolm saia, kahtlane', 'sina oled uudis'], { y: h, kes: m, add: 'said värsket kuulujuttu' }); }
      // the very big chair of a furniture town
      { const x = -9, z = .5, h = maa(x, z); for (const [a, b] of [[-.8, -.8], [.66, -.8], [-.8, .66], [.66, .66]]) box(x + a, h - .3, z + b, x + a + .14, h + 1.5, z + b + .14, TUME, true); box(x - .9, h + 1.5, z - .9, x + .9, h + 1.68, z + .9, PUIT); for (const a of [-.8, .66]) box(x + a, h + 1.68, z - .8, x + a + .14, h + 3.4, z - .66, TUME); for (const y of [2.3, 2.9]) box(x - .66, h + y, z - .78, x + .66, h + y + .3, z - .7, PUIT);
        silt('ANTSLA SUUR TOOL', 1.4, .25, x, h + 3.25, z - .64, '#e8dcc0', '#3a2010');
        nali(K, 'tool', x, z + 1.6, 'Roni suurele toolile', ['jalad ei ulatu', 'nüüd olen jälle väike', 'sain tooli, sain troonile', 'kukkusin, väärikalt'], { y: maa(x, z + 1.6), add: 'valitsesid Antslat', p: 40 }); }
      // the fair stall
      { const x = 8.5, z = .2, h = maa(x, z); box(x - 1.6, h - .3, z + .2, x + 1.6, h + .95, z + .8, PUIT, true); box(x - 1.7, h + .95, z + .15, x + 1.7, h + 1.02, z + .9, 0xe8e0cc); for (const [a, b] of [[-1.6, -1], [1.5, -1], [-1.6, .7], [1.5, .7]]) box(x + a, h - .3, z + b, x + a + .1, h + 2.4, z + b + .1, TUME, true); box(x - 1.8, h + 2.4, z - 1.2, x + 1.8, h + 2.52, z + 1.1, 0x8a3a30); for (let k = 0; k < 8; k++) box(x - 1.8 + k * .45, h + 2.18, z + 1.08, x - 1.35 + k * .45, h + 2.4, z + 1.12, k % 2 ? 0xc08a2a : 0xe8e0cc);
        silt('HAUKA LAAT', 2.2, .4, x, h + 2.72, z + 1.1, '#f0e6cc', '#3a2010');
        for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.11, .11, .22, 8), M([0xd89a20, 0x4f7a2a, 0xa83a2a][i % 3]), x - 1.2 + i * .48, h + 1.13, z + .5);
        const m = K.inimene({ x, z: z - .3, y: h, a: 0, nimi: 'Lehte', pose: 'seisab', jutt: ['täna on laat, igavene', 'sente ei loeta, eurosid küll', 'ära kauple, ma olen kange', 'moos on eilsest aastast'], look: { top: 0x8a3a4a, hair: 0xe0e0e0, age: 66, female: 1 } });
        nali(K, 'kali', x - .9, z + 1.6, 'Joo kalja (1 €)', ['kali kääris kõhus edasi', 'maitseb nagu suvi', 'mull läks ninna'], { y: maa(x - .9, z + 1.6), hind: 1, fx: 'gulp', add: 'jõid laadakalja', p: 30 });
        nali(K, 'saiake', x + .9, z + 1.6, 'Osta laadasai (2 €)', ['kaneel hammaste vahel', 'rosin oli kärbes, ei, rosin', 'soe, ime'], { y: maa(x + .9, z + 1.6), hind: 2, fx: 'gulp', add: 'sõid laadasaia', p: 40 }); }
      // signpost and notice board
      { const x = 11, z = 5.5, h = maa(x, z); box(x - .06, h - .3, z - .06, x + .06, h + 2.6, z + .06, MUST, true); silt('VÕRU 35 →', 1.3, .28, x, h + 2.4, z + .08, '#2a5a9a', '#fff'); silt('← VALGA 40', 1.3, .28, x, h + 2.05, z + .08, '#2a5a9a', '#fff');
        nali(K, 'viit', x - 1, z, 'Loe viita', ['siit saab ära, aga miks', 'Riia on ka kuskil', 'kõik teed viivad tagasi laadale'], { y: maa(x - 1, z), add: 'leidsid ilmakaared' }); }
      { const x = -2.5, z = 6.5, h = maa(x, z); for (const q of [-.75, .65]) box(x + q, h - .3, z - .05, x + q + .1, h + 1.9, z + .05, TUME, true); box(x - .75, h + .8, z - .04, x + .75, h + 1.85, z + .04, 0x6a8a5a); silt('ANTSLA\nKADUNUD: HALL KASS', 1.35, .85, x, h + 1.33, z + .06, '#f4f0e0', '#222');
        nali(K, 'kuulutus', x, z + 1, 'Loe kuulutusi', ['müüa: diivan, ühe inimese kujuline', 'kadunud hall kass, vastab nimele EI', 'pidu rahvamajas, pillimees võib tulla', 'otsin meest, kes viib prügi välja'], { y: maa(x, z + 1), add: 'kursis linna eluga' }); }
    }, tapp: []
  });
}
