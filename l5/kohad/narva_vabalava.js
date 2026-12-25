// Vaba Lava in Narva: the theatre in the old factory house on Linda street. The house stays as the generator draws it; here the black entrance with its sign and posters, the black hall with a stage and the small radio studio. Frame: the middle of the north-east wall, +z out to Linda street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const MUST = 0x1c1c20, PUN = 0xc83a30, PUIT = 0x8a6238, KOLL = 0xf0c030, HALL = 0x55565c;
  const kit = K => { const c = col => typeof col == 'number' ? K.mat(col) : col; return { c, B: (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s) }; };
  const sildid = K => { const m = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); };
    F('#1c1c20', 0, 0, 512, 96); S('VABA LAVA', 256, 50, 74, '#ffffff', 490); F('#c83a30', 0, 96, 512, 64); S('TEATER · RAADIO · ТЕАТР', 256, 130, 38, '#ffffff', 490);
    F('#f0c030', 0, 160, 160, 208); S('TÄNA', 80, 190, 34, '#17181a', 140); S('OPEL', 80, 245, 48, '#c83a30', 140); S('ei käivitu', 80, 290, 26, '#17181a', 140); S('kolm vaatust', 80, 345, 18, '#17181a', 140);
    F('#2a5a7a', 160, 160, 160, 208); S('HOMME', 240, 190, 30, '#ffffff', 140); S('ДВА БЕРЕГА', 240, 250, 28, '#f0c030', 144); S('kaks kallast', 240, 290, 24, '#ffffff', 140); S('üks õlu', 240, 345, 18, '#ffffff', 140);
    F('#c83a30', 320, 160, 192, 64); S('EETRIS', 416, 194, 42, '#ffffff', 180); F('#1c1c20', 320, 224, 192, 64); S('RAADIO 4,5', 416, 258, 32, '#f0c030', 180); F('#f4f2ea', 320, 288, 192, 80); S('vaikust palun', 416, 312, 24, '#17181a', 180); S('тишина', 416, 346, 24, '#17181a', 180);
  }); m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const A = { nimi: [0, 0, 512, 96], riba: [0, 96, 512, 64], opel: [0, 160, 160, 208], kaks: [160, 160, 160, 208], eetris: [320, 160, 192, 64], raadio: [320, 224, 192, 64], vaikus: [320, 288, 192, 80] };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const [u, v, W, H] = A[n], g = new T.PlaneGeometry(w, h), q = g.attributes.uv; for (let i = 0; i < 4; i++) q.setXY(i, (u + q.getX(i) * W) / 512, 1 - (v + (1 - q.getY(i)) * H) / 512); K.mesh(g, m, x, y, z).rotation.y = a; };
  const R = {
    naitleja: { nimi: 'näitleja Katja', look: { age: 27, woman: true, hair: 0x1a1210, top: 0x7a2a6a, skin: 0xf0c8a8 }, jutt: ['olla v не быть', 'mul on tekst meelest ära', 'proov algas tund tagasi', 'sa mängid puud'] },
    valgus: { nimi: 'valgustaja Priit', look: { age: 44, hair: 0x6a4a2a, beard: true, top: 0x26282c, skin: 0xe2ae8a }, jutt: ['ära seisa juhtme peal', 'punane v sinine', 'pirn läks jälle', 'ma olen nähtamatu'] },
    saatejuht: { nimi: 'saatejuht Dima', look: { age: 33, hair: 0xc8a060, top: 0x2a6a5a, skin: 0xeab898 }, jutt: ['eetris oleme', 'räägi mikrofoni, mitte lauda', 'Narva kuuleb sind', 'ema kuulab ka'] }
  };
  Koht({
    id: 'narva_vabalava', nimi: 'Vaba Lava', x: 196035.25, z: -1354.2, a: 2.06, r: 14, kaugus: 250, etak: [], jata: true, takso: [196048, -1361, 2.06],
    valis(K) {
      const { c, B } = kit(K), at = sildid(K), G = () => K.G;
      B(-7, -.6, -.1, 7, 4.3, .25, MUST); K.takista(-7, -.5, -.2, 7, 4.3, .25); B(-7.1, 4.3, -.1, 7.1, 4.55, .35, PUN);
      B(-2.4, 3, .2, 2.4, 3.2, 2.2, MUST, false); for (const x of [-2.3, 2.3]) B(x - .05, 0, 2.05, x + .05, 3, 2.15, HALL, true);
      pilt(K, at, 'nimi', 0, 5.3, .37, 8, 1.5); B(-4.2, 4.5, .1, 4.2, 6.1, .34, MUST); pilt(K, at, 'riba', 0, 3.75, .27, 5.4, .68);
      B(-1.5, 0, .25, 1.5, 2.75, .28, 0x9aa0a6); for (const x of [-1.38, .06]) B(x, .15, .28, x + 1.32, 2.6, .3, 0x3a5468);
      pilt(K, at, 'opel', -4.4, 2, .27, 1.7, 2.2); pilt(K, at, 'kaks', 4.4, 2, .27, 1.7, 2.2);
      B(-1.2, -.3, .25, 1.2, .03, 3.6, 0xa02a28); K.pind(-1.2, .25, 1.2, 3.6, .03);
      K.uks(0, .3, 0, { to: 'saal', label: 'Astu teatrisse', w: 2.6 });
      const k = K.inimene({ x: 3.2, z: 1.8, a: -.3, pose: 'seisab', ...R.valgus });
      K.tegu({ id: 'kuulutus', x: -4.4, z: 1.4, r: 1.3, label: 'Loe kuulutust', fn() { G().say(G().P, K.pick(['see on minu elu', 'kolm vaatust, ei käivitu', 'peaosas on aku']), 2.6); } });
      K.tegu({ id: 'valgus', x: 3.2, z: 3, r: 1.3, label: 'Küsi pääset', fn() { G().say(k, K.pick(['uks on lahti', 'proov on tasuta', 'vabriku aegu siin ei naerdud']), 2.8); } });
    },
    sees: {
      saal: { h: 5.4, tee(K) {
        const { c, B } = kit(K), at = sildid(K), G = () => K.G;
        K.pind(-8, -15, 8, -.3, .02); B(-8, -.2, -15, 8, .02, -.3, 0x3a3430); B(-8, 5.4, -15, 8, 5.55, -.3, 0x141416);
        for (const [x0, z0, x1, z1] of [[-8.2, -15, -8, -.3], [8, -15, 8.2, -.3], [-8, -15.2, 8, -15], [-8, -.3, 8, -.1]]) B(x0, 0, z0, x1, 5.4, z1, 0x2a2a30, true);
        for (const z of [-3, -8, -12]) { B(-8, 4.9, z - .06, 8, 5, z + .06, HALL); for (const x of [-5, -1.6, 1.6, 5]) { B(x - .18, 4.55, z - .18, x + .18, 4.9, z + .18, MUST); B(x - .13, 4.52, z - .13, x + .13, 4.55, z + .13, c(K.mat(0xfff0c0, { emissive: 0xffe8a0 }))); } }
        K.valgus(0, 4.4, -12.5, 0xffd8a0, 9, 11); K.valgus(-3, 4.4, -5, 0xc8d0ff, 5, 10); K.valgus(4, 4.4, -3, 0xffe0c0, 4, 8);
        B(-6, .02, -15, 6, .45, -10.4, PUIT); K.pind(-6, -15, 6, -10.4, .45); for (let x = -5.8; x < 6; x += .42) { const q = Math.abs(x) > 4.2; B(x, .45, q ? -11.4 : -14.95, x + .3, 4.6, q ? -11.2 : -14.75, 0xa02830); } B(-6, 4.2, -11.45, 6, 4.9, -11.15, 0x8a2028);
        B(-2.6, .45, -13.4, -1.4, 1.2, -12.8, 0x4a7ab0, true); K.mesh(new T.CylinderGeometry(.34, .34, .2, 10), c(MUST), 2.2, .79, -13).rotation.x = H2;
        const katja = K.inimene({ x: 1.2, z: -12.4, y: .45, a: -.3, pose: 'tantsib', ...R.naitleja });
        K.tegu({ id: 'lava', x: -.6, z: -11.6, y: .45, r: 1.4, label: 'Kummarda publikule', fn() { const g = G(), s = K.o; g.cheer?.(g.P); g.fx('choir'); g.say(katja, K.pick(['aplaus, peaaegu', 'sügavamalt kummarda', 'BRAVO']), 2.4); if (!s.lava) { s.lava = 1; g.add(30, 'astusid Narvas lavale'); } } });
        K.tegu({ id: 'repliik', x: 2.6, z: -11.6, y: .45, r: 1.3, label: 'Ütle oma repliik', fn() { G().say(G().P, K.pick(['kus mu opel on', 'üks õlu, palun', 'olla või mitte olla... kaine']), 2.6); G().hiljem?.(2.2, () => G().say(katja, K.pick(['seda tekstis pole', 'гениально', 'uuesti, tundega']), 2.4)); } });
        for (let r = 0; r < 4; r++) { const z = -8.2 + r * 1.35; for (const x of [-4.6, -3.7, -2.8, -1.9, 1.9, 2.8, 3.7, 4.6]) { B(x - .32, .4, z - .25, x + .32, .48, z + .25, PUN); B(x - .32, .48, z + .2, x + .32, 1.05, z + .3, PUN); B(x - .05, .02, z - .05, x + .05, .4, z + .05, HALL); K.takista(x - .34, 0, z - .2, x + .34, .9, z + .3); } for (const x of [-1.9, 1.9]) K.iste(x, z, PI, { h: .46, y: .02 }); }
        K.tegu({ id: 'plaks', x: 0, z: -6.5, y: .02, r: 1.6, label: 'Plaksuta', fn() { G().fx('clank'); G().say(katja, K.pick(['aitäh, üks vaataja', 'veel pole lõpp', 'спасибо']), 2.2); } });
        B(-6.8, .02, -2.6, -5, .9, -1.8, MUST, true); for (let i = 0; i < 6; i++) B(-6.6 + i * .28, .9, -2.4, -6.45 + i * .28, .94, -2, [PUN, KOLL, 0x3a8ae0][i % 3]);
        K.tegu({ id: 'pult', x: -5.9, z: -1.1, y: .02, r: 1.1, label: 'Näpi valguspulti', fn() { G().fx('clank'); G().say(G().P, K.pick(['kõik läks siniseks', 'keegi karjus lavalt', 'ma ei puutunud midagi']), 2.4); } });
        B(7.94, 0, -4.7, 8, 2.4, -3.3, PUIT); pilt(K, at, 'raadio', 7.92, 2.85, -4, 1.8, .6, -H2);
        K.uks(8, -4, -H2, { to: 'stuudio', label: 'Mine raadiosse', y: .02, w: 1.4 });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', y: .02, w: 2.4 }); B(-1.3, 0, -.32, 1.3, 2.6, -.3, PUIT);
      } },
      stuudio: { h: 3.2, tee(K) {
        const { c, B } = kit(K), at = sildid(K), G = () => K.G;
        K.pind(8.1, -8, 14, -.3, .02); B(8, -.2, -8, 14, .02, -.3, 0x6a4a5a); B(8, 3.2, -8, 14, 3.35, -.3, 0x2a2a30);
        for (const [x0, z0, x1, z1] of [[8, -8, 8.15, -.3], [14, -8, 14.2, -.3], [8, -8.2, 14, -8], [8, -.3, 14, -.1]]) B(x0, 0, z0, x1, 3.2, z1, 0x3a4a52, true);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) B(8.5 + i * .9, .9 + j * .7, -7.98, 9.2 + i * .9, 1.45 + j * .7, -7.92, (i + j) % 2 ? 0x26282c : 0x4a5a62);
        K.valgus(11, 2.8, -4, 0xffe0c0, 7, 9); B(10.4, 3.12, -4.5, 11.8, 3.2, -3.5, c(K.mat(0xfff6e0, { emissive: 0xfff0d0 })));
        B(10, .74, -5.3, 12.4, .82, -4, PUIT); for (const x of [10.15, 12.25]) B(x - .06, .02, -5.1, x + .06, .74, -4.2, MUST); K.takista(10, 0, -5.3, 12.4, .9, -4);
        const mikk = (x, z) => { K.mesh(new T.CylinderGeometry(.02, .02, .4, 6), c(HALL), x, 1.02, z); K.mesh(new T.CylinderGeometry(.07, .07, .2, 8), c(MUST), x, 1.28, z).rotation.x = H2; K.mesh(new T.CylinderGeometry(.14, .14, .02, 10), c(HALL), x, .84, z); };
        mikk(11.2, -4.25); mikk(11.2, -5); B(11.8, .82, -4.6, 12.2, .9, -4.2, HALL);
        const lamp = K.lahti(K.mesh(new T.BoxGeometry(.9, .3, .06), K.mat(0x501818), 11.2, 2.75, -7.9)); pilt(K, at, 'eetris', 11.2, 2.75, -7.85, .85, .28); const tuli = K.lahti(K.mesh(new T.SphereGeometry(.09, 6, 5), c(K.mat(0xff4030, { emissive: 0xff2010 })), 11.9, 2.75, -7.86)); tuli.visible = false;
        pilt(K, at, 'raadio', 13.98, 2.2, -4, 2, .66, -H2); pilt(K, at, 'vaikus', 11.6, 2, -.32, 1.3, .55, PI);
        B(10.95, .42, -6.1, 11.45, .49, -5.6, MUST); B(10.95, .49, -6.2, 11.45, 1.05, -6.12, MUST); B(11.15, .02, -5.9, 11.25, .42, -5.8, HALL); const dima = K.inimene({ x: 11.2, z: -5.8, y: .02, a: 0, pose: 'istub', ...R.saatejuht });
        let eeter = 0; K.tick(dt => { if (eeter > 0) { eeter -= dt; tuli.visible = eeter > 0; } });
        const eetrisse = (mina, tema, p) => { const g = G(), s = K.o; eeter = 6; g.say(g.P, mina, 2.6); g.hiljem?.(2.6, () => g.say(dima, tema, 2.8)); s.saade = (s.saade || 0) + 1; if (s.saade == 1) g.add(40, p); };
        K.tegu({ id: 'mikrofon', x: 11.2, z: -3.3, y: .02, r: 1.3, label: 'Lobise mikrofoni', fn() { G().vali('Mida eetrisse ütled?', [['Tervita ema', 'ema, ma olen Narvas', 'ema helistas juba'], ['Kuuluta kadunud õlu', 'kes nägi mu õlut', 'kuulajad otsivad juba'], ['Ütle ilmateade', 'väljas on ilm', 'täpsem kui eile'], ['Laula natuke', 'LA LAA LAAA', 'raadio läks kinni. peaaegu']].map(([label, a, b]) => ({ label, fn: () => eetrisse(a, b, 'lobisesid Narva raadios') }))); } });
        K.iste(9.6, -4.6, H2, { h: .47, y: .02 }); B(9.3, .42, -4.85, 9.85, .49, -4.35, MUST); B(9.25, .49, -4.85, 9.33, 1.05, -4.35, MUST); B(9.55, .02, -4.65, 9.65, .42, -4.55, HALL);
        B(13.2, .02, -2.4, 14, 1, -1.2, MUST, true); K.mesh(new T.CylinderGeometry(.28, .28, .04, 14), c(0x111114), 13.6, 1.03, -1.8);
        K.tegu({ id: 'plaat', x: 12.6, z: -1.8, y: .02, r: 1.1, label: 'Pane plaat peale', fn() { G().fx('choir'); G().say(dima, K.pick(['vana hea lugu', 'see plaat hüppab', 'keera vaiksemaks']), 2.4); } });
        K.uks(8.1, -4, H2, { to: 'saal', label: 'Mine saali', y: .02, w: 1.4 }); B(8.15, 0, -4.7, 8.2, 2.4, -3.3, PUIT);
      } }
    }
  });
}
