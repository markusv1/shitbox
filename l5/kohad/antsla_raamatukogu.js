// Antsla raamatukogu: the town library on the ground floor of the big house on Kreutzwaldi, where one has to be quiet. Frame: the door, +z out.
{
  const PI = Math.PI, H2 = PI / 2, TUME = 0x3a2a1c, PUIT = 0x9a6c3c;
  Koht({
    id: 'antsla_raamatukogu', nimi: 'Antsla raamatukogu', x: 108194.5, z: 175443.7, a: 5.044, r: 25, kaugus: 300, etak: [505348], jata: true, takso: [108186.2, 175443.5, -3.08], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, y = maa(0, 1);
      K.box(-1.7, y + 3.85, .02, 1.7, y + 4.45, .34, K.mat(0x2a4a5a), false);
      const s = K.silt('RAAMATUKOGU', 3.2, .5, { bg: '#2a4a5a', fg: '#f4ecd0' }); s.position.set(0, y + 4.15, .36);
      const t = K.silt('TASA!\nka õues', .7, .5, { bg: '#f4f0e0', fg: '#222' }); t.position.set(1.5, y + 1.5, .14);
      K.uks(0, .2, 0, { to: 'lugemissaal', label: 'Mine raamatukokku', y });
    },
    sees: {
      lugemissaal: { h: 3.4, valgus: { taevas: 0xfff6e4, maa: 0x80705a }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), x0 = -3.2, x1 = 9.2, z0 = -10, h = 3.4;
        const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
        const ytle = (id, l, who) => { const n = o[id] = (o[id] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); return n; };
        const punkt = (id, p, mis) => { if (!o['p_' + id]) { o['p_' + id] = 1; G().add(p, mis); } };
        const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        K.pind(x0, z0, x1, 0, 0); B(x0, -.06, z0, x1, 0, 0, 0x8a7458);
        B(x0 + 3, 0, -7, x1 - 2.5, .012, -2.5, 0x7a2a2a);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, 0, x1 + .2, .2]]) B(a, 0, b, c, h, d, 0xe4dcc4, true);
        B(x0, h, z0, x1, h + .1, 0, 0xf0ece0);
        B(-.7, 0, -.04, .7, 2.3, 0, PUIT); K.uks(0, -.2, PI, { to: null, label: 'Mine välja', w: 1.4 });
        for (const x of [2.6, 4.9, 7.2]) { B(x - .8, 1, z0 + .01, x + .8, 2.7, z0 + .04, 0xf4f0e6); B(x - .72, 1.08, z0 + .04, x + .72, 2.62, z0 + .06, 0xa8c8e0); B(x - .03, 1.08, z0 + .06, x + .03, 2.62, z0 + .08, 0xf4f0e6); }
        K.asi('kirjutuslaud', -1.4, -3, H2, {}); K.asi('arvuti', -1.4, -3.3, H2, { y: .75 });
        const tadi = K.inimene({ x: -2.5, z: -3, a: H2, nimi: 'raamatukoguhoidja Õie', pose: 'seisab', jutt: ['tasa', 'viivis on kakskümmend senti', 'see raamat on väljas aastast 1998', 'kohvi ja raamat ei sobi. mina tohin', 'kus su lugejakaart on v'], look: { top: 0x6a3a5a, hair: 0x8a5a3a, female: 1, age: 52, glasses: 1 } });
        tegu('laenuta', -.2, -3, 'Laenuta raamat', () => { const g = G(), n = ytle('laenuta', ['"Kuidas parandada Opelit". 3 lk', '"Sada suppi". plekk kaasas', 'kriminull, mõrvar alla joonitud', '"Tõde ja õigus". liiga raske kanda'], tadi); if (n > 2) g.hiljem?.(2.5, () => g.say(tadi, 'eelmised too enne tagasi', 2.4)); punkt('laen', 40, 'laenutasid raamatu'); });
        tegu('karju', -1.2, -1.5, 'Karju "TERE!"', () => { const g = G(); g.say(g.P, 'TERE!!!', 1.6); g.hiljem?.(1, () => g.say(tadi, K.pick(['TSSSS', 'välja tahad v', 'siin magab inimene']), 2.2)); punkt('karju', 15, 'segasid raamatukogu rahu'); });
        for (const x of [1.6, 4.4, 7.2]) { K.asi('raamaturiiul', x, -7.6, 0, { w: 2 }); K.asi('raamaturiiul', x, -7.95, PI, { w: 2 }); }
        for (const z of [-2, -4.4]) K.asi('raamaturiiul', x1 - .2, z, -H2, { w: 2 });
        tegu('riiul', 4.4, -6.7, 'Sobra riiulis', () => { ytle('riiul', ['luule. sulgen kiiresti', 'vahel oli 5 krooni', 'kõik kokaraamatud on kulunud', 'sein raamatuid, ei ühtki pildiga']); });
        tegu('taga', 6, -9, 'Piilu riiuli taha', () => { if (ytle('taga', ['keegi sööb siin salaja võileiba', 'tolm, kassikujuline', 'vaikne nurk. liiga vaikne']) == 1) punkt('taga', 20, 'leidsid salanurga'); });
        K.asi('laud', 4.4, -4.2, 0, { w: 2.4 });
        for (const [x, z, a] of [[3.7, -3.4, PI], [5.1, -3.4, PI], [3.7, -5, 0]]) { K.asi('tool', x, z, a, {}); }
        K.iste(5.1, -3.4, PI, { h: .47 });
        K.inimene({ x: 3.7, z: -5, a: 0, nimi: 'härra Enn', pose: 'istub', jutt: ['loen sama lehte teist tundi', 'psst. ma ei maga', 'kodus on lärm, siin ainult sina'], look: { top: 0x44546a, hair: 0xc8c8c8, age: 77 } });
        B(4.7, .77, -4.4, 5.3, .79, -4, 0xf0ede4);
        tegu('leht', 6.3, -4.2, 'Loe ajalehte', () => { ytle('leht', ['"Antslas avati uus pink"', '"kass tuli ise koju"', 'ristsõna on täidetud. valesti', 'ilm: on']); });
        K.asi('diivan', x0 + .6, -7.2, H2, {});
        tegu('uni', x0 + 1.6, -7.2, 'Tee diivanil uinak', () => { const g = G(); g.say(g.P, 'zzz...', 2); g.hiljem?.(2.2, () => g.say(tadi, 'siin ei norsata', 2.2)); punkt('uni', 20, 'magasid raamatukogus'); });
        const s = K.silt('PALUN VAIKUST', 2.2, .4, { bg: '#2a4a5a', fg: '#f4ecd0' }); s.position.set(x0 + .03, 2.6, -5); s.rotation.y = H2;
        K.valgus(0, 3, -3, 0xffe6bc, 6, 10); K.valgus(5, 3, -5, 0xffe6bc, 8, 12);
      } }
    }
  });
}
