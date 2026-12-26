// Antsla koolimuuseum: an old classroom behind the west end door of the school house on Kooli tee, with benches, blackboard and a lesson to answer in. Frame: the door, +z out.
{
  const PI = Math.PI, H2 = PI / 2, PUIT = 0x8a5c34, TUME = 0x3a2a1c, VALGE = 0xe8e2d0;
  const TUND = [['kui palju on 7 korda 8 v', ['54', '56', 'palju'], 1], ['mis on Võrumaa pealinn v', ['Võru', 'Antsla', 'Riia'], 0], ['mitu silpi on sõnas koolimaja v', ['kolm', 'neli', 'maja on üks'], 1], ['mis puu on tamm v', ['lehtpuu', 'okaspuu', 'mööbel'], 0], ['mis aastal sai Eesti vabaks v', ['1918', '1819', 'neljapäeval'], 0]];
  Koht({
    id: 'antsla_koolimuuseum', nimi: 'Antsla koolimuuseum', x: 108319.4, z: 175156.4, a: 5.079, r: 25, kaugus: 300, etak: [509030], jata: true, takso: [108310.9, 175158.9, -2.8], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, y = maa(0, 1);
      const s = K.silt('ANTSLA KOOLIMUUSEUM', 3.6, .5, { bg: '#3a2a1c', fg: '#f4ecd0' }); s.position.set(0, y + 3.45, .42);
      K.box(-1.9, y + 3.15, .02, 1.9, y + 3.75, .4, K.mat(TUME), false);
      K.uks(0, .2, 0, { to: 'klass', label: 'Mine koolimuuseumi', y });
      const t = K.silt('AVATUD\nkoputa kõvasti', .8, .6, { bg: '#e8e2d0', fg: '#222' }); t.position.set(1.7, y + 1.5, .14);
    },
    sees: {
      klass: { h: 3.3, valgus: { taevas: 0xfff4dc, maa: 0x80705a }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), x0 = -5.6, x1 = 5.6, z0 = -11.5, h = 3.3;
        const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
        const ytle = (id, l, who) => { const n = o[id] = (o[id] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); return n; };
        const punkt = (id, p, mis) => { if (!o['p_' + id]) { o['p_' + id] = 1; G().add(p, mis); } };
        const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(x0, z0, x1, 0, 0); for (let i = 0; i < 16; i++) B(x0 + i * .7, -.06, z0, x0 + i * .7 + .7, 0, 0, i % 2 ? 0x8a6a42 : 0x7e603c);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, 0, x1 + .2, .2]]) { B(a, 0, b, c, h, d, 0xd8ccae, true); }
        for (const [a, b, c, d] of [[x0, z0, x0 + .02, 0], [x1 - .02, z0, x1, 0], [x0, z0, x1, z0 + .02]]) B(a, 0, b, c, 1.2, d, 0x5a7a68);
        B(x0, h, z0, x1, h + .1, 0, VALGE);
        B(-.7, 0, -.04, .7, 2.3, 0, PUIT); K.uks(0, -.2, PI, { to: null, label: 'Mine välja', w: 1.4 });
        for (const z of [-2.8, -6, -9.2]) { B(x1 - .05, 1, z - .8, x1 - .02, 2.7, z + .8, VALGE); B(x1 - .07, 1.08, z - .72, x1 - .05, 2.62, z + .72, 0xa8c8e0); B(x1 - .09, 1.08, z - .03, x1 - .07, 2.62, z + .03, VALGE); }
        B(-3, 0, z0, 3, .15, z0 + 1.7, 0x6a4a2a); K.pind(-3, z0, 3, z0 + 1.7, .15);
        K.asi('tahvel', -.2, z0 + .1, 0, { y: .15, w: 3.4, vana: 1, v: 1 });
        K.asi('kirjutuslaud', 2.2, z0 + 1.2, PI, { y: .15, vana: 1 });
        const op = K.inimene({ x: -2.4, z: z0 + 1, y: .15, a: .3, nimi: 'õpetaja Helju', pose: 'seisab', jutt: ['selg sirgu', 'näts suust välja', 'see tahvel on näinud kõike', 'vanasti toodi puid kooli kaasa', 'kell heliseb minu jaoks'], look: { top: 0x3a3a4a, hair: 0xd0d0d0, female: 1, age: 70, glasses: 1 } });
        for (const x of [-2.6, .2, 3]) for (const z of [-7.4, -5.4, -3.4]) K.asi('koolipink', x, z, PI, { vana: 1, col: 0x3a2a1c, v: 0 });
        K.inimene({ x: -2.3, z: -7.18, a: PI, nimi: 'Toomas, 3.b vilistlane', pose: 'istub', jutt: ['istun siin aastast 1974', 'pinal oli puust', 'spikker oli sokis'], look: { top: 0x6a5a3a, hair: 0x999999, age: 62 } });
        tegu('tund', .2, -8.5, 'Vasta tunnis', () => { const g = G(), n = o.tund = (o.tund || 0) + 1, [q, v, oige] = TUND[(n - 1) % TUND.length]; g.say(op, q, 3);
          g.vali(q, v.map((label, i) => ({ label, fn() { if (i == oige) { o.viis = (o.viis || 0) + 1; g.say(op, K.pick(['VIIS. istu', 'õige. imelik', 'tubli, lausa hirmus']), 2.4); punkt('viis', 60, 'said Antslas viie'); } else g.say(op, K.pick(['KAKS. istu', 'ei. jää peale tunde', 'kas sa kodus ka mõtled v']), 2.4); } }))); }, 1.5);
        tegu('nurk', x0 + .9, -.9, 'Seisa nurgas', () => { ytle('nurk', ['häbi on. natuke', 'siin on tuttav nurk', 'seinal on kellegi initsiaalid']); punkt('nurk', 20, 'seisid nurgas'); });
        for (const z of [-3, -5]) K.asi('raamaturiiul', x0 + .2, z, H2, { vana: 1, w: 1.6 });
        tegu('aabits', x0 + 1, -3, 'Loe aabitsat', () => { ytle('aabits', ['A nagu auto', 'B nagu... ei, seda ei ütle', 'kukk on pildil, nagu alati', 'lehe nurgas on vunts joonistatud']); });
        B(x0 + .1, 0, -8.3, x0 + .8, .9, -6.9, 0x54381f, true); B(x0 + .15, .9, -8.2, x0 + .75, .93, -7, 0x2a4a3a);
        K.mesh(new THREE.SphereGeometry(.22, 10, 8), M(0x3a6ab0), x0 + .45, 1.28, -7.3); B(x0 + .43, .93, -7.32, x0 + .47, 1.08, -7.28, TUME);
        for (let r = 0; r < 4; r++) { B(x0 + .2, 1 + r * .09, -8.15, x0 + .22, 1.015 + r * .09, -7.65, TUME); for (let i = 0; i < 5; i++) B(x0 + .18, .98 + r * .09, -8.13 + i * .07 + (i > 2 ? .12 : 0), x0 + .24, 1.04 + r * .09, -8.08 + i * .07 + (i > 2 ? .12 : 0), [0xc83a3a, 0xe8c83a][r % 2]); }
        tegu('gloobus', x0 + 1.3, -7.3, 'Keeruta gloobust', () => { ytle('gloobus', ['sõrm jäi ookeani', 'Antslat pole peal. skandaal', 'siin on veel riik, mida enam pole']); });
        tegu('arvelaud', x0 + 1.3, -8.3, 'Arvuta arvelaual', () => { G().fx('clank'); ytle('arvelaud', ['klõps, klõps, kaheksa', 'sain võla, mitte summa', 'patareisid ei taha']); });
        K.mesh(new THREE.ConeGeometry(.12, .2, 10), M(0xc9a03a), x1 - 1, 1.95, z0 + .25); B(x1 - 1.04, 2.05, z0, x1 - .96, 2.12, z0 + .3, TUME);
        tegu('kell', x1 - 1, z0 + 1, 'Helista koolikella', () => { const g = G(); g.varu?.helid?.mangi('kell', g.P?.p?.x, g.P?.p?.z, .8); g.toast('TRRRIINNN'); ytle('kell', ['tund ei ole veel läbi', 'kõik hüppasid püsti', 'see on MINU kell'], op); punkt('kell', 20, 'helistasid koolikella'); });
        const s = K.silt('VAIKUS TUNNIS', 1.6, .3, { bg: '#e8e2d0', fg: '#3a2a1c' }); s.position.set(-.2, 2.75, z0 + .05);
        K.valgus(0, 3, -3.5, 0xffe6bc, 7, 11); K.valgus(0, 3, -8.5, 0xffe6bc, 7, 11);
      } }
    }
  });
}
