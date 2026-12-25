// Hiiu Pann: the eating and beer place in the low house on Põllu street, a few steps from the Kärdla square. Frame: +z out of the front door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x8a5c34, TUME = 0x3a2a1c, ROH = 0x2e4a34;
  Koht({
    id: 'kardla_pubi', nimi: 'Kärdla söögikoht Hiiu Pann', x: -113945.9, z: 47429.5, a: 4.276, r: 22, kaugus: 300, etak: [7470], jata: true, takso: [-113962, 47440, 1.2], tapp: [],
    valis(K) {
      const { B, toru, silt, ytle, maa } = LaasKardla(K), y = maa(0, 1);
      B(-4.6, y + 3.25, .02, 4.6, y + 4.3, .35, ROH); silt('HIIU PANN · süüa ja õlut', 8.8, .8, 0, y + 3.77, .36, 0, { bg: '#2e4a34', fg: '#f4ecd0' });
      K.uks(0, .2, 0, { to: 'saal', label: 'Mine Hiiu Panni', y });
      for (const x of [-6.5, 4.5]) K.asi('laas_pink', x, .38, 0, { y });
      for (const x of [-8.3, 2.7]) { toru(x, y - .1, .6, .34, .34, 1, PUIT, 10); toru(x, y + .9, .6, .42, .42, .06, TUME, 10); toru(x + .1, y + .96, .55, .06, .07, .18, 0xe0a020); K.ring(x, .6, .4, y - 1, y + 1); }
      silt('TÄNA:\nräim ja kartul 6 €\nõlu 3 €', 1.1, 1.1, 1.9, y + 1.1, .2, 0, { bg: '#1b1c1e', fg: '#f4ecd0' });
      K.tegu({ id: 'menyy', x: 1.9, z: 1.4, y, label: 'Loe tahvlit', fn: () => ytle('menyy', ['räim ja kartul. eile oli sama', 'all väikselt: ära küsi pitsat', 'kriit on märg, hind jookseb']) });
    },
    sees: {
      saal: {
        h: 3, tee(K) {
          const A = LaasKardla(K), { B, toru, silt, ytle, korra, osta, olu, tuba } = A, G = () => K.G, x0 = -9.4, x1 = 9.6, z0 = -7.4;
          tuba(x0, x1, z0, 3, 0x8a6a48, 0xd8ccb0); for (const [a, b, c, d] of [[x0, z0, x0 + .05, 0], [x1 - .05, z0, x1, 0], [x0, z0, x1, z0 + .05]]) B(a, 0, b, c, 1.1, d, ROH);
          // the bar
          B(-3, 0, -5.7, 2.6, 1.05, -5.1, PUIT, true); B(-3.1, 1.05, -5.8, 2.7, 1.12, -5, TUME); K.asi('olletapp', -1.4, -5.4, 0, { y: 1.12, n: 3 }); K.asi('pudeliriiul', -.4, z0 + .25, 0, { w: 4 });
          silt('HIIU PANN', 2.6, .5, -.4, 2.6, z0 + .07, 0, { bg: '#2e4a34', fg: '#f4ecd0' });
          const kati = K.inimene({ x: .2, z: -6.3, a: 0, pose: 'tootab', nimi: 'baaridaam Kati', jutt: ['räim on värske, mina mitte', 'praam tõi uue vaadi', 'arve maksad kohe, mandri mees', 'suppi on, lusikaid otsime'], look: { top: 0x2e4a34, woman: true, hair: 0x8a3a1a, age: 39 } });
          olu(-1.4, -4.4, 3, kati);
          osta('raim', 0, -4.4, 'Telli räim ja kartul', 6, kati, ['luudega, nagu peab', 'kartul oli nagu memm tegi', 'taldrik tühi, püksinööp lahti'], 30, 'sõid Hiiu Pannis räime');
          osta('viin', 1.5, -4.4, 'Võta pits', 2, kati, ['soe tuli kõhtu', 'hapukurk peale', 'Torja noogutas lugupidavalt'], 10, 'võtsid Hiiu Pannis pitsi');
          // tables with the locals
          for (const [x, z] of [[-6.6, -3], [-6.6, -5.9], [6.2, -3.2]]) { toru(x, 0, z, .05, .05, .72, TUME); toru(x, .72, z, .55, .55, .06, PUIT, 12); toru(x, 0, z, .3, .3, .04, TUME); K.ring(x, z, .55, 0, .8); toru(x - .2, .78, z + .1, .06, .07, .18, 0xe0a020); toru(x + .2, .78, z - .1, .14, .14, .03, 0xf0ede4);
            for (const s of [-1, 1]) K.asi('tool', x + s * .9, z, -s * H2, {}); }
          K.inimene({ x: -7.5, z: -3, a: H2, pose: 'istub', nimi: 'Aadu', jutt: ['kuulsid v. Liisa ostis uue reha', 'no ja mis sa sellest arvad. mina ka mitte', 'mandril on kolm poodi kõrvuti, milleks'], look: { top: 0x44546a, hat: 1, age: 68 } });
          K.inimene({ x: -5.7, z: -3, a: -H2, pose: 'istub', nimi: 'Priit', jutt: ['ma olen tööl, see on lõuna. kolmas', 'jah. ei. võibolla', 'eile oli udu, ma ei leidnud ust'], look: { top: 0x6a4a30, beard: 1, age: 55 } });
          K.inimene({ x: 7.1, z: -3.2, a: -H2, pose: 'istub', nimi: 'tädi Maret', jutt: ['teie auto on see v, mis suitseb', 'ma ei kuula pealt, ma lihtsalt kuulen', 'söö enne, pärast räägid'], look: { top: 0x7a3a5a, woman: true, hair: 0xc8c8c8, glasses: 1, age: 72 } });
          K.tegu({ id: 'kuula', x: -6.6, z: -1.8, r: 1.3, label: 'Kuula külajutte', fn: () => { ytle('kuula', ['"see opeli-kamp magas sadamas"', '"hüljes käis poes. saba ees"', '"praam hilines, keegi ei märganud"', '"vaikne, nad kuulavad"']); korra('kuula', 15, 'kuulasid Kärdla külajutte'); } });
          K.asi('noolelaud', x1 - .08, -5, -H2, { y: 1.2 });
          K.tegu({ id: 'nooled', x: x1 - 1.6, z: -5, label: 'Viska noolt', fn: () => { G().fx('clank'); if (ytle('nooled', ['kakskümmend', 'seina', 'BULLSEYE', 'kellegi mütsi']) == 3) korra('nooled', 40, 'viskasid kümnesse'); } });
          const g = new T.Group(); for (const [w, h, x, y] of [[.7, .28, 0, 0], [.2, .34, -.42, 0], [.12, .12, .28, .05]]) { const m = new T.Mesh(new T.BoxGeometry(w, h, .08), K.mat(w == .12 ? 0x111111 : 0x8a9aa0)); m.position.set(x, y, w == .12 ? .02 : 0); g.add(m); } g.position.set(5, 1.9, z0 + .1); K.g.add(g); K.lahti(g);
          let vops = 0; K.tick((dt, t) => { vops = Math.max(0, vops - dt); g.rotation.z = Math.sin(t * 8) * vops * .1; });
          K.tegu({ id: 'kala', x: 5, z: z0 + 1.1, label: 'Patsuta seinakala', fn: () => { vops = 2; ytle('kala', ['kala liputas. vist', 'see on 1987. aasta latikas', 'ära näpi, ta on pensionil']); } });
          K.valgus(-5, 2.6, -4, 0xffd8a0, 7, 11); K.valgus(4, 2.6, -4, 0xffd8a0, 7, 11);
        }
      }
    }
  });
}
