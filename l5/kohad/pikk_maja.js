// Pikk Maja, the Hiiumaa museum: the long yellow wooden house by the old cloth factory, with a loom that still knocks. Frame: +z out of the end door, the house runs back along -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KOLL = 0xdcae48, VALGE = 0xf2eee0, KATUS = 0x7a3a2c, TUME = 0x3a2a1c, PUIT = 0x8a5c34, ROH = 0x2e4a34;
  Koht({
    id: 'pikk_maja', nimi: 'Pikk Maja (Hiiumaa muuseum)', x: -114052.4, z: 46778.7, a: 5.637, r: 65, kaugus: 500, etak: [7005], jata: false, takso: [-114045, 46793, 2.3], tapp: [],
    valis(K) {
      const { B, silt, ytle, maa, maja, nelik } = LaasKardla(K), y = maa(0, 2), h = y + 3.8, hr = y + 8.2;
      maja([[-9.5, -3.3], [-11.8, -58.8], [.7, -59.2], [3, -3.3]], h, KOLL, [[y + 1.2, 1.5]], { samm: 2.5, w: 1, piit: VALGE, y0: y, uks: 3.6 });
      maja([[-3.1, -3.6], [3, -3.6], [3, 0], [-3, 0]], h, KOLL, [[y + 1.2, 1.5]], { samm: 1.9, w: .85, piit: VALGE, y0: y });
      // the big roof, hipped at both ends, and the gable over the door
      const a = [-10, h, -2.8], b = [3.5, h, -2.8], c = [1.2, h, -59.8], d = [-12.4, h, -59.8], m = [-3.6, hr, -9], n = [-5.4, hr, -53.5];
      nelik([b, c, n, m], KATUS); nelik([d, a, m, n], KATUS); nelik([a, b, m], KATUS); nelik([c, d, n], KATUS);
      nelik([[-3.5, h, .4], [0, h + 1.9, .4], [0, h + 1.9, -5], [-3.5, h, -5]], KATUS); nelik([[0, h + 1.9, .4], [3.5, h, .4], [3.5, h, -5], [0, h + 1.9, -5]], KATUS); nelik([[-3.1, h, .02], [3.1, h, .02], [0, h + 1.7, .02]], KOLL);
      for (const z of [-18, -34, -46]) B(-5.1, hr - 1, z - .4, -4.3, hr + .9, z + .4, 0x8a4a3a);
      for (const x of [-3.05, 2.95]) B(x - .1, y - .3, -.05, x + .1, h, .1, VALGE);
      B(-.75, y, 0, .75, y + 2.55, .06, VALGE); B(-.6, y, .06, .6, y + 2.4, .09, ROH); B(.3, y + 1, .09, .42, y + 1.1, .14, 0xd8b050);
      silt('PIKK MAJA', 2.6, .5, 0, y + 3.05, .1, 0, { bg: '#f2eee0', fg: '#2e4a34' }); silt('HIIUMAA\nMUUSEUM', 1.3, .8, 1.9, y + 2, .2, 0, { bg: '#2e4a34', fg: '#f4ecd0' });
      K.uks(0, .3, 0, { to: 'muuseum', label: 'Mine muuseumi', y });
      { const x = 5, z = 1.5, q = maa(x, z); for (let i = 0; i < 2; i++) { K.mesh(new T.TorusGeometry(.55, .07, 6, 14), K.mat(PUIT), x, q + .7, z + i * .5 - .25); } B(x - .7, q - .1, z - .4, x + .7, q + .2, z + .4, TUME); K.takista(x - .7, q - 1, z - .4, x + .7, q + 1.3, z + .4);
        K.tegu({ id: 'vokk', x, z: z + 1.3, y: q, label: 'Keeruta vana ratast', fn: () => ytle('ratas', ['kriuks. 1835 helistas', 'ratas käib, vabrik mitte', 'muuseumitädi vaatab aknast']) }); }
      K.asi('laas_pink', -4.4, .5, 0, { y });
    },
    sees: {
      muuseum: {
        h: 3.3, tee(K) {
          const { B, toru, silt, ytle, korra, tuba } = LaasKardla(K), G = () => K.G, x0 = -8.6, x1 = .9, z0 = -24;
          tuba(x0, x1, z0, 3.3, 0x9a7a54, 0xe8dcc0);
          for (let z = -4; z > -23; z -= 4) for (const x of [x0 + .06, x1 - .06]) { B(x - .04, .9, z - .6, x + .04, 2.4, z + .6, VALGE); B(x - .07, 1, z - .5, x + .07, 2.3, z + .5, 0x9fc4d8); }
          for (let z = -5; z > -23; z -= 6) B(x0, 3.12, z - .12, x1, 3.3, z + .12, TUME);
          const pileta = K.inimene({ x: -2.4, z: -2.2, a: H2, pose: 'tootab', nimi: 'muuseumitädi Helju', jutt: ['tasuta pole, aga odav', 'näpuga ei puutu. kangast tohib', 'maja on pikk, mine lõpuni', 'hiidlane ehitas pikalt, et sõnu jaguks'], look: { top: ROH, woman: true, hair: 0xd0d0d0, glasses: 1, age: 66 } });
          B(-1.9, 0, -2.9, -1.3, .95, -1.5, PUIT, true);
          K.tegu({ id: 'pilet', x: -.4, z: -2.2, label: () => K.o.pilet ? 'Loe külalisraamatut' : 'Osta pilet, 3 €', fn: () => { if (K.o.pilet) return ytle('raamat', ['"pikk oli" (turist)', '"käisime. maja on tõesti pikk"', '"Kak was here" . kriipsutati maha']); if (!G().maksa(3)) return G().say(pileta, 'tule siis raha toomas tagasi'); K.o.pilet = 1; G().say(pileta, 'siin pilet, ära kaota ära'); korra('pilet', 30, 'käisid Hiiumaa muuseumis'); } });
          // the story of the cloth factory on the wall
          [['KALEVIVABRIK\n1829', -5], ['VILL, KANGAS\nSAJAD TÖÖLISED', -9], ['KÄRDLA KASVAB\nVABRIKU ÜMBER', -13], ['1941 SÕDA\nVABRIK HÄVIS', -17]].forEach(([t, z]) => silt(t, 1.9, 1, x0 + .14, 2.55, z + 2, H2, { bg: '#f4ecd0', fg: '#3a2a1c' }));
          K.tegu({ id: 'lugu', x: x0 + 1.3, z: -5, r: 1.6, label: 'Loe vabriku lugu', fn: () => { const n = ytle('lugu', ['1829 hakati siin kalevit tegema', 'vill toodi meritsi, kalev läks meritsi', 'töölised ehitasid majad ümber. nii tuli linn', '1941 vabrik hävis sõjas. maja jäi', 'kalev on paks villane riie, mitte komm'], null, 3.2); if (n == 4) korra('lugu', 50, 'õppisid Kärdla vabriku loo'); } });
          // the loom
          { const x = -5.8, z = -12.5; for (const sx of [-1, 1]) for (const sz of [-.9, .9]) B(x + sx - .08, 0, z + sz - .08, x + sx + .08, 1.9, z + sz + .08, PUIT); for (const sz of [-.9, .9]) { B(x - 1, 1.8, z + sz - .06, x + 1, 1.94, z + sz + .06, PUIT); B(x - 1, .75, z + sz - .1, x + 1, .9, z + sz + .1, TUME); } B(x - .85, .82, z - .8, x + .85, .84, z + .1, VALGE); B(x - .85, .82, z + .1, x + .85, .845, z + .85, 0x8a3a3a); K.takista(x - 1.1, 0, z - 1, x + 1.1, 1.9, z + 1);
            const g = new T.Group(), l = new T.Mesh(new T.BoxGeometry(1.9, .14, .08), K.mat(TUME)); l.position.y = -.8; g.add(l); for (const s of [-.92, .92]) { const q = new T.Mesh(new T.BoxGeometry(.06, .85, .06), K.mat(PUIT)); q.position.set(s, -.4, 0); g.add(q); } g.position.set(x, 1.8, z); K.g.add(g); K.lahti(g);
            let kob = 0; K.tick((dt, t) => { kob = Math.max(0, kob - dt); g.rotation.x = kob > 0 ? Math.sin(t * 6) * .4 : 0; });
            K.tegu({ id: 'teljed', x, z: z + 1.8, r: 1.5, label: 'Koo kangastelgedel', fn: () => { kob = 3; G().fx('clank'); if (ytle('teljed', ['KLOPP klopp', 'kolm sentimeetrit valmis. tunniga', 'niit sassis. vaata mujale', 'sall! Alxile. ühekordne']) == 4) korra('teljed', 40, 'kudusid jupi salli'); } }); }
          for (let i = 0; i < 5; i++) { const x = -7.6 + i * .5, r = K.mesh(new T.CylinderGeometry(.2, .2, 1.3, 10), K.mat([0x2c4a7a, 0x3a3a40, 0x8a2a2a, 0x3f5a46, 0x6a5a40][i]), x, 1.1, -19); r.rotation.x = H2; } B(-8, 0, -19.7, -5.2, .9, -18.3, PUIT, true);
          K.tegu({ id: 'kalev', x: -6.6, z: -17.4, label: 'Katsu kalevit', fn: () => ytle('kalev', ['sügeleb. seega päris', 'vanaisa mantel oli sama', 'Kerb tahab sellest mütsi']) });
          // ship model and old things
          B(-1.2, 0, -10.4, .4, .9, -8.6, PUIT, true); B(-.6, 1.05, -10.2, -.2, 1.25, -8.8, TUME); B(-.55, .9, -9.7, -.25, 1.05, -9.3, PUIT); for (const z of [-9.9, -9.4, -8.95]) { B(-.42, 1.25, z - .02, -.38, 1.95, z + .02, PUIT); B(-.65, 1.4, z - .01, -.15, 1.8, z + .01, VALGE); }
          K.tegu({ id: 'laev', x: -2.1, z: -9.5, label: 'Vaata laevamudelit', fn: () => ytle('laev', ['villalaev. väike aga aus', 'kapten on puudu. läks pudelisse', 'puhud purje. tädi köhatab']) });
          for (const [z, c] of [[-13.5, 0xb8bcc0], [-16, 0x8a6a3a]]) { B(-.6, 0, z - .7, .5, .85, z + .7, VALGE, true); toru(-.05, .85, z - .2, .2, .12, .35, c); toru(-.05, .85, z + .35, .1, .14, .2, c); }
          K.tegu({ id: 'vaasid', x: -1.5, z: -14.7, label: 'Vaata vanu asju', fn: () => ytle('asjad', ['triikraud, kaalub nagu Torja', 'hülgerasva lamp. haiseb siiani', 'vabriku kell. käib valesti, ausalt']) });
          toru(-4, 0, z0 + .8, .3, .3, 1.3, TUME); K.mesh(new T.SphereGeometry(.26, 10, 8), K.mat(0xe0b090), -4, 1.55, z0 + .8); B(-4.3, 1.75, z0 + .5, -3.7, 1.88, z0 + 1.1, TUME); K.ring(-4, z0 + .8, .4, 0, 2);
          silt('LÕPP\nedasi on ainult sein', 2.4, .7, -4, 2.6, z0 + .06, 0, { bg: '#f4ecd0', fg: '#3a2a1c' });
          K.tegu({ id: 'kuju', x: -4, z: z0 + 2.2, label: 'Tervita vabrikandi kuju', fn: () => ytle('kuju', ['kuju vaikib hiiu moodi', 'tegid kummarduse', 'müts on tal ilusam kui Kerbil']) });
          K.valgus(-4, 2.9, -6, 0xffe8c0, 7, 12); K.valgus(-4, 2.9, -13, 0xffe8c0, 7, 12); K.valgus(-4, 2.9, -20, 0xffe8c0, 7, 12);
        }
      }
    }
  });
}
