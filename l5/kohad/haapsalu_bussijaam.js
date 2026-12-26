// Haapsalu bus station on the forecourt of the old station house: two buses, platform with shelters, ticket booth with pirukas, a ride in the bus that ends where it began. Frame: +z the road, -z the station house.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KLAAS = 0x33495a, MUST = 0x1d1f22, VALGE = 0xf3ecda, PUNA = 0x8c3b2c, ROHI = 0x2f5a3c;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const kord = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const soo = (K, id, nimi, hind, make, repl) => { const g = K.G; if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(hind)) return g.say(g.P, 'raha on otsas', 2); g.item[id] ||= { n: nimi, sook: 1, make }; g.take(id); g.fx('pick'); g.say(g.P, repl, 2.4); return true; };
  const pirukas = K => () => { const m = new T.Group(); World.mesh(new T.SphereGeometry(.07, 8, 6), K.mat(0xc8843a), 0, .04, 0, m).scale.set(1.4, .7, 1); return m; };
  const BUSSID = [[-12, 0, 0xc23b2e, 'HAAPSALU - KODU'], [13, 25, 0x2f6a9a, 'HAAPSALU - ROHUKÜLA']];

  Koht({
    id: 'haapsalu_bussijaam', nimi: 'Haapsalu bussijaam', x: -68895, z: 54659, a: 1.997, r: 45, kaugus: 420, takso: [-68866, 54652, -1.14], tapp: [],
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-68895, 54659) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      // platform slabs and the kerb
      for (let x = -13; x < 33; x += 4) { const x1 = Math.min(33, x + 4), y = maa((x + x1) / 2, 4); B(x, y - .3, 1, x1, y + .07, 8, 0x9d9688); B(x, y + .07, 1, x1, y + .085, 1.3, 0xe8d24a); }
      // buses
      for (const [x0, x1, col, siht] of BUSSID) {
        const y = maa((x0 + x1) / 2, -2.5), z0 = -3.8, z1 = -1.2;
        B(x0, y + .4, z0, x1, y + 1.35, z1, col); B(x0, y + 1.35, z0 + .02, x1, y + 2.45, z1 - .02, KLAAS); B(x0, y + 2.45, z0, x1, y + 3, z1, VALGE); B(x0, y + 1.3, z0 - .02, x1, y + 1.45, z1 + .02, VALGE);
        for (let x = x0; x <= x1 - .1; x += 1.5) B(x, y + 1.35, z0 - .01, x + .1, y + 2.45, z1 + .01, col); B(x1 - .1, y + 1.35, z0, x1, y + 2.45, z1, col);
        for (const x of [x0 + 2, x1 - 2.2]) for (const z of [z0 + .1, z1 - .1]) { K.mesh(new T.CylinderGeometry(.5, .5, .35, 12), c(MUST), x, y + .5, z).rotation.x = H2; K.mesh(new T.CylinderGeometry(.2, .2, .38, 8), c(0xb8bcc0), x, y + .5, z).rotation.x = H2; }
        B(x1 - 2.6, y + .4, z1, x1 - 1.4, y + 2.45, z1 + .03, MUST); for (const x of [x1 - 2.55, x1 - 1.97]) B(x, y + 1, z1 + .03, x + .5, y + 2.3, z1 + .04, KLAAS);
        for (const z of [z0 + .3, z1 - .6]) { B(x1, y + .7, z, x1 + .04, y + .95, z + .3, 0xfff0b0); B(x0 - .04, y + .7, z, x0, y + .95, z + .3, 0xd83a2a); }
        B(x1 + .02, y + 1.4, z0 + .15, x1 + .04, y + 2.4, z1 - .15, KLAAS);
        teksti(K, siht, (x0 + x1) / 2, y + 2.72, z1 + .02, 0, 4.4, .42, { bg: '#1d1f22', fg: '#ffd24a' });
        K.takista(x0 - .05, -1, z0 - .02, x1 + .05, y + 3, z1 + .02);
      }
      // shelter with benches
      const S = maa(6, 6);
      for (const x of [1, 6, 11]) { B(x - .06, S, 7.3, x + .06, S + 2.7, 7.42, ROHI, true); }
      B(.6, S + 2.7, 4.9, 11.4, S + 2.86, 7.7, ROHI); B(.6, S + 2.6, 4.9, 11.4, S + 2.7, 5, VALGE); B(1, S + .9, 7.36, 11, S + 2.3, 7.4, 0x9fc4d8, true);
      for (const x of [3.5, 8.5]) { B(x - 1, S + .42, 6.5, x + 1, S + .49, 6.95, 0x7a5230); B(x - 1, S + .6, 7.05, x + 1, S + 1, 7.12, 0x7a5230); for (const e of [-.85, .8]) B(x + e, S, 6.55, x + e + .06, S + .42, 6.9, MUST); K.iste(x, 6.72, PI, { h: .49, y: S }); }
      teksti(K, 'BUSSIJAAM', 6, S + 3.15, 4.95, PI, 4, .56, { bg: '#2f5a3c', fg: '#f3ecda' });
      // ticket booth
      const Y = maa(30, 5.5);
      B(28, Y - .3, 4, 32.4, Y + 2.7, 7.6, 0xd9b56a, true); B(27.8, Y + 2.7, 3.6, 32.6, Y + 2.95, 7.8, PUNA); B(28.3, Y + 2.95, 4.5, 32, Y + 3.35, 7, PUNA);
      B(28.8, Y + 1.1, 3.95, 31.6, Y + 2.15, 4, KLAAS); B(28.7, Y + 1, 3.7, 31.7, Y + 1.1, 4, VALGE); for (const x of [28.7, 30.15, 31.6]) B(x, Y + 1.1, 3.93, x + .1, Y + 2.2, 3.97, VALGE);
      for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.09, 8, 6), c(0xc8843a), 29 + i * .28, Y + 1.16, 3.8).scale.set(1.3, .7, 1);
      teksti(K, 'PILETID ja PIRUKAD', 30.2, Y + 2.45, 3.94, PI, 3.4, .42, { bg: '#f3ecda', fg: '#6a1a26' });
      // timetable and bin
      const P = maa(-5, 6); for (const x of [-6, -4.1]) B(x, P, 6.4, x + .08, P + 2.2, 6.48, MUST, true); B(-6, P + .9, 6.42, -4.02, P + 2.2, 6.46, VALGE, true);
      teksti(K, 'VÄLJUMISED\nkodu     varsti\nTallinn  eile\nHiiumaa  ujudes', -5, P + 1.55, 6.4, PI, 1.8, 1.2, { bg: '#f3ecda', fg: '#1d1f22' });
      K.asi('prygikast', 13, 7, PI, { y: S });
      const juht = K.inimene({ x: -3.6, z: .4, y: maa(-3.6, .4), a: .3, nimi: 'bussijuht Vello', pose: 'seisab', jutt: ['väljume siis kui väljume', 'uks on lahti, astu sisse', 'pilet enne, jutt pärast', 'rong ei käi, mina käin', 'jalad puhtaks palun'], look: { top: 0x2f3a58, hair: 0x6a6a68, age: 58 } });
      K.inimene({ x: 8.5, z: 6.72, y: S, a: PI, nimi: 'memm Salme', pose: 'istub', jutt: ['ootan Tallinna bussi. juba ammu', 'mul on kotis viis kurki', 'noored ei oska bussi oodata', 'pirukas on täna hea'], look: { top: 0x5a3a5a, hair: 0xe0e0e0, glasses: 1, age: 80, female: 1 } });
      K.inimene({ x: 30.2, z: 4.3, y: Y, a: PI, nimi: 'kassiir Ülle', pose: 'seisab', jutt: ['sularaha, kulla mees', 'pirukas lihaga. enamvähem', 'piletit ei vahetata', 'aken jääb kinni kell kuus'], look: { top: 0x8c3b2c, hair: 0xc89a5a, age: 47, female: 1 } });
      K.tegu({ id: 'pilet', x: 29.3, z: 2.9, y: Y, r: 1.4, label: 'Osta bussipilet (2 €)', fn() { const g = G(); if (K.o.pilet) return g.say(g.P, 'pilet on juba taskus', 2); if (!g.maksa(2)) return g.say(g.P, 'raha on otsas', 2); K.o.pilet = 1; g.fx('clank'); g.say(g.P, 'üks kuhugi, palun', 2.4); if (!K.o.pilet1) { K.o.pilet1 = 1; g.add(30, 'ostsid bussipileti'); } } });
      K.tegu({ id: 'pirukas', x: 31.2, z: 2.9, y: Y, r: 1.4, label: 'Osta pirukas (1 €)', fn() { if (soo(K, 'pirukas', 'bussijaama pirukas', 1, pirukas(K), 'veel soe') && !K.o.pir) { K.o.pir = 1; G().add(30, 'ostsid jaamapiruka'); } } });
      K.tegu({ id: 'aeg', x: -5, z: 5.4, y: P, r: 1.3, label: 'Uuri sõiduplaani', fn() { const g = G(), [, s] = kord(K, 'aeg', ['kõik on juba läinud', 'keegi on siia nätsu pannud', 'pühapäeval ei sõida midagi']); g.say(g.P, s, 2.4); } });
      K.tegu({ id: 'rehv', x: 16, z: -.2, y: maa(16, -.2), r: 1.4, label: 'Löö vastu rehvi', fn() { const g = G(), [n, s] = kord(K, 'rehv', ['rehv on korras', 'varvas ei ole korras', 'juht vaatas']); g.fx('clank'); g.say(g.P, s, 2.2); if (n == 3) g.say(juht, 'jäta mu buss rahule', 2.4); } });
      K.uks(-2, -1.1, 0, { to: 'buss', label: 'Astu bussi', w: 1.2 });
    },
    sees: {
      buss: {
        h: 3, valis: true, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -12, X1 = 0, Z0 = -3.8, Z1 = -1.1;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x55585e); B(X0, 2.95, Z0, X1, 3.05, Z1, 0xe8e4d8);
          for (const [z, z2] of [[Z0 - .1, Z0], [Z1, Z1 + .1]]) { B(X0, 0, z, X1, .9, z2, 0xc23b2e, true); B(X0, 2.05, z, X1, 2.95, z2, 0xe8e4d8); for (let x = X0; x <= X1; x += 1.5) B(Math.min(x, X1 - .08), .9, z, Math.min(x + .08, X1), 2.05, z2, 0xc23b2e); K.takista(X0, .9, z, X1, 2.95, z2); }
          B(X0 - .1, 0, Z0, X0, 2.95, Z1, 0xc23b2e, true); B(X1, 0, Z0, X1 + .1, .9, Z1, 0x2b2e33, true); K.takista(X1, .9, Z0, X1 + .1, 2.5, Z1); for (const z of [Z0, -2.45, Z1 - .06]) B(X1, .9, z, X1 + .1, 2.05, z + .06, MUST);
          const iste = (x, z) => { B(x - .25, .35, z - .3, x + .2, .46, z + .3, 0x2f5a8a); B(x - .38, .46, z - .3, x - .25, 1.15, z + .3, 0x2f5a8a); B(x - .1, 0, z - .05, x + .05, .35, z + .05, MUST); K.iste(x, z, H2, { h: .46 }); };
          for (let x = -11.2; x < -3.8; x += 1.15) { iste(x, Z0 + .4); if (x < -4.5) iste(x, Z1 - .4); }
          for (const x of [-9, -6, -3]) B(x - .02, 0, -2.95, x + .02, 2.95, -2.91, 0xe8c24a);
          B(-1, .0, Z0 + .2, -.6, .5, Z0 + 1, MUST, true); K.mesh(new T.TorusGeometry(.24, .03, 6, 16), c(MUST), -.55, 1.05, Z0 + .6).rotation.set(0, H2, 0); B(-.3, .8, Z0, X1, 1.05, Z0 + 1.2, 0x2b2e33);
          teksti(K, 'ÄRA RÄÄGI JUHIGA\nta räägib ise', -.06, 2.25, -2.45, -H2, 2.2, .42, { bg: '#f3ecda', fg: '#6a1a26' });
          for (const x of [-9, -3]) { B(x - .3, 2.91, -2.6, x + .3, 2.95, -2.3, 0xfff6e0); K.valgus(x, 2.2, -2.45, 0xfff0d8, 4, 6); }
          K.uks(-2, Z1 - .08, PI, { to: null, label: 'Astu maha', w: 1.2 });
          const juht = K.inimene({ x: -1.3, z: Z0 + .6, a: H2, nimi: 'bussijuht Vello', pose: 'istub', jutt: ['istu maha, muidu kukud', 'käigukast teeb ise muusikat', 'see buss on vanem kui sina', 'aken lahti ei käi'], look: { top: 0x2f3a58, hair: 0x6a6a68, age: 58 } });
          K.inimene({ x: -9.4, z: Z0 + .4, a: H2, nimi: 'onu Kalju', pose: 'magab', jutt: ['mm... kas juba Tallinn', 'äratage kevadel'], look: { top: 0x4a4a2a, hair: 0x9a9288, age: 63 } });
          K.tegu({ id: 'soit', x: -2, z: -2.45, r: 1.3, label: 'Palu juhil sõita', fn() { const g = G(); if (!K.o.pilet) return g.say(juht, 'kassast pilet enne', 2.4); if (K.soidab) return; K.soidab = 1; K.o.pilet = 0; g.fx('crank'); g.say(juht, 'olgu, teeme ringi', 2.4);
            const l = [[3, 'vrrr... Lihula mnt'], [6, 'auk. kõik hüppasid'], [9, 'juht unustas peatuse'], [12, 'tagasi bussijaamas. sama koht']]; for (const [s, t] of l) g.hiljem(s, () => { if (g.kus.sees?.id != 'haapsalu_bussijaam') return; g.toast(t); g.fx(s == 6 ? 'clank' : 'horn'); if (s == 12) { K.soidab = 0; if (!K.o.soit) { K.o.soit = 1; g.add(150, 'sõitsid bussiga ringi'); } g.say(juht, 'lõpp-peatus, välja', 2.4); } }); g.hiljem(13, () => K.soidab = 0); } });
          K.tegu({ id: 'kell', x: -6, z: -2.45, r: 1.2, label: 'Vajuta STOP nuppu', fn() { const g = G(), [n, s] = kord(K, 'stop', ['PLIIN', 'buss ju seisab', 'juht ohkas sügavalt']); g.fx('ring'); g.say(g.P, s, 2.2); if (n == 3) g.say(juht, 'veel korra ja kõnnid', 2.4); } });
        }
      }
    }
  });
}
