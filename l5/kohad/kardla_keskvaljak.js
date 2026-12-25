// Kärdla keskväljak: the small green between wooden houses, with benches, a flagpole, a swing, a smoked fish stall and Hiiu islanders with their dry jokes. Frame: +x along the north street, +z away from it.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x9a6a3a, TUME = 0x4a3422, RAUD = 0x33383c, KIVI = 0xb8b2a4;
  const NALJAD = [['Kak küsis, mis kell on', 'hiidlane: praegu v üldse'], ['Torja küsis teed', 'hiidlane: on küll. ja läks ära'], ['Boge ütles, et kiire on', 'hiidlane: siis tule homme'], ['Greg küsis, kas siin on baar', 'hiidlane: kas sul on janu v kiire'], ['Alx kiitis saart tund aega', 'hiidlane: jah'], ['Kerb küsis, kas mütsi võib pähe jätta', 'hiidlane: pea on sinu oma'], ['meie mehed lubasid vaikselt olla', 'hiidlane naeris. esimest korda sel aastal'], ['Torja ütles, et ta on kaine', 'hiidlane: ma olen saarlane ka'], ['Kak pakkus hiidlasele õlut', 'hiidlane: paki. ma mõtlen nädala']];
  Koht({
    id: 'kardla_keskvaljak', nimi: 'Kärdla keskväljak', x: -113969, z: 47405.5, a: .32, r: 22, kaugus: 350, etak: [], jata: true, takso: [-113974, 47392, H2 + .32], tapp: [],
    valis(K) {
      const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false), G = () => K.G;
      const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), M(c), x, y + h / 2, z);
      const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
      const silt = (t, w, h, x, y, z, a, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = a; };
      const ytle = (id, l, kes, s = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; G().say(kes || G().P, l[(n - 1) % l.length], s); return n; };
      const korra = (id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, o = {}) => K.tegu({ id, x, z, y: maa(x, z), r: 1.6, label, fn, ...o });
      // paved circle and the flagpole
      { const y = maa(0, 0); toru(0, y - .3, 0, 3.2, 3.2, .34, KIVI, 16); toru(0, y + .04, 0, .9, .8, .25, 0x8d877a, 10); toru(0, y, 0, .09, .05, 8.5, 0xe8eaec); toru(0, y + 8.5, 0, .1, .1, .12, 0xd8b050); B(.08, y + 7.2, -.02, 1.9, y + 7.7, .02, 0x2c6ab0); B(.08, y + 7.7, -.02, 1.9, y + 8.3, .02, 0xf0ede4); K.ring(0, 0, .5, y - 1, y + 2); }
      // the story teller's benches round the circle
      let lugu = 0;
      const nali = () => { const n = K.o.nali = (K.o.nali || 0) + 1, [a, b] = NALJAD[(n - 1) % NALJAD.length], P = G().P; if (lugu) return; lugu = 1; G().say(P, a, 2.4); G().hiljem(2.6, () => { lugu = 0; G().say(ants, b, 3); }); if (n == 3) G().hiljem(5.8, () => { G().say(memm, 'naljakas. ma homme naeran', 2.6); korra('nali', 100, 'rääkisid hiidlase nalju'); }); };
      for (const [x, z, a] of [[0, 4.4, PI], [-4.4, 0, H2], [4.4, 0, -H2]]) {
        const y = maa(x, z), s = Math.sin(a), c = Math.cos(a), k = (lx, lz, w, d, y0, y1, col) => { const m = K.box(-w / 2, y + y0, -d / 2, w / 2, y + y1, d / 2, M(col), false); m.position.x = x + lx * c + lz * s; m.position.z = z - lx * s + lz * c; m.rotation.y = a; };
        k(0, 0, 2, .5, .4, .46, PUU); k(0, -.27, 2, .07, .46, 1.05, PUU); for (const i of [-.85, .85]) k(i, 0, .1, .45, -.1, .4, RAUD);
        K.kastR(x, z, a, 1, .28, y - 1, y + .45); K.iste(x, z, a, { h: .46, y });
        K.tegu({ id: 'nali_i' + Math.round(x * 2 + z), x, z, y, r: 1.3, sc: 1, on: () => !!K.G.P.sc?.iste, label: 'Räägi hiidlase nalja', fn: nali });
      }
      // trees and flower beds
      for (const [x, z, h] of [[-9, -5, 1], [-12, 3, 1.2], [-6, 7, .9], [8, 6, 1.1], [12, -3, 1], [6, -6, .85]]) { const y = maa(x, z); toru(x, y - .2, z, .24, .16, 2.6 * h, 0x6a4a30, 7); for (const [dx, dy, dz, r, c] of [[0, 3.4, 0, 1.6, 0x4f7a38], [.7, 2.8, .4, 1, 0x5c8a40], [-.6, 3, -.5, 1.1, 0x456c32]]) K.mesh(new T.IcosahedronGeometry(r * h, 0), M(c), x + dx, y + dy * h, z + dz); K.ring(x, z, .3, y - 1, y + 3); }
      for (const [x, z] of [[-2.8, -4.6], [2.8, -4.6]]) { const y = maa(x, z); B(x - 1, y - .2, z - .45, x + 1, y + .3, z + .45, TUME); for (let i = 0; i < 10; i++) toru(x - .8 + (i % 5) * .4, y + .3, z - .2 + (i >> 2 & 1) * .4, .03, .13, .22, [0xd83a4a, 0xf0d050, 0xe8e8f0][i % 3], 6); K.takista(x - 1, y - 1, z - .45, x + 1, y + .5, z + .45); }
      // the swing
      { const x = -10.5, z = -1, y = maa(x, z); for (const s of [-1.2, 1.2]) for (const q of [-1, 1]) { const m = toru(x + s, y - .1, z + q * .45, .07, .07, 2.6, 0xb8482c, 6); m.rotation.x = -q * .33; m.position.z = z + q * .42; } B(x - 1.35, y + 2.36, z - .07, x + 1.35, y + 2.5, z + .07, 0xb8482c); for (const s of [-1.2, 1.2]) K.takista(x + s - .12, y - 1, z - .8, x + s + .12, y + 2.4, z + .8);
        const g = new T.Group(); for (const s of [-.4, .4]) { const q = new T.Mesh(new T.CylinderGeometry(.02, .02, 1.8, 4), M(RAUD)); q.position.set(s, -.9, 0); g.add(q); } const l = new T.Mesh(new T.BoxGeometry(1, .08, .35), M(PUU)); l.position.y = -1.8; g.add(l); g.position.set(x, y + 2.36, z); K.g.add(g); K.lahti(g);
        let v = 0; K.tick((dt, t) => { v = Math.max(0, v - dt * .12); g.rotation.x = Math.sin(t * 2.6) * v * .7; });
        tegu('kiik', x, z + 1.4, 'Lükka kiike', () => { v = 1; ytle('kiik', ['kiik kriiksub hiiu keeles', 'tühi kiik, rahulik mees', 'Torja ei mahu']); }); }
      // the smoked fish stall
      { const x = 9.5, z = 1.5, y = maa(x, z); B(x - 1.3, y - .2, z - .6, x + 1.3, y + .95, z + .6, PUU); for (const s of [-1.25, 1.25]) for (const q of [-.55, .55]) B(x + s - .05, y + .9, z + q - .05, x + s + .05, y + 2.3, z + q + .05, TUME); B(x - 1.55, y + 2.3, z - .85, x + 1.55, y + 2.45, z + .85, 0x2c6ab0); for (let i = 0; i < 7; i++) { const m = K.mesh(new T.ConeGeometry(.09, .5, 6), M(0xb8843a), x - .9 + i * .3, y + 1.02, z - .1); m.rotation.x = H2; } silt('SUITSUKALA', 2, .4, x - 1.34, y + .55, z, -H2, { bg: '#f4ecd0', fg: '#2a3a5a' }); K.takista(x - 1.3, y - 1, z - .6, x + 1.3, y + 1, z + .6);
        const mm = K.inimene({ x, z: z + 1.3, y: maa(x, z + 1.3), a: PI, nimi: 'kalamees Ülo', jutt: ['lest on eilne, mina vanem', 'võta v ära võta, mul ükskõik', 'mandrimehed küsivad alati hinda'], look: { top: 0x3a4a2a, hat: 1, beard: 1, age: 61 } });
        tegu('kala', x - 2.2, z, 'Osta suitsulest, 4 €', () => { if (!G().maksa(4)) return G().say(mm, 'ilma rahata saad lõhna', 2.4); G().fx('gulp'); ytle('kala', ['soolane ja hea', 'rasv jookseb küünarnukini', 'luu kurgus, muidu viis']); korra('kala', 20, 'sõid saare suitsulesta'); }); }
      { const x = -3, z = 8.5, y = maa(x, z); B(x - .07, y - .2, z - .07, x + .07, y + 1.5, z + .07, TUME); silt('KÄRDLA\nKESKVÄLJAK', 1.8, .8, x, y + 1.8, z + .09, 0, { bg: '#2e4a34', fg: '#f4ecd0' }); silt('KÄRDLA\nKESKVÄLJAK', 1.8, .8, x, y + 1.8, z - .09, PI, { bg: '#2e4a34', fg: '#f4ecd0' }); K.ring(x, z, .15, y - 1, y + 2); }
      const ants = K.inimene({ x: -5.2, z: 3, y: maa(-5.2, 3), a: 2.1, nimi: 'hiidlane Ants', jutt: ['jah', 'võibolla', 'tuul on. eile ka oli', 'mandrile v. milleks', 'ma räägin kiiresti ainult pühade ajal'], look: { top: 0x44546a, hat: 1, stache: 1, age: 70 } });
      const memm = K.inimene({ x: 4.4, z: .5, y: maa(4.4, .5), a: -H2, pose: 'istub', nimi: 'memm Leida', jutt: ['istu, pink on tasuta', 'siin oli enne ring, käisime ringiga', 'teie auto teeb rohkem häält kui praam'], look: { top: 0x7a3a5a, woman: true, hair: 0xe0e0e0, glasses: 1, age: 78 } });
      tegu('nali', 1.8, 1.8, 'Räägi hiidlase nalja', nali);
      tegu('lipp', 0, -1.6, 'Vaata lippu', () => ytle('lipp', ['lehvib. tuul on tööl', 'sinine nagu meri, valge nagu Kak', 'masti otsas on kajakas']));
    }
  });
}
