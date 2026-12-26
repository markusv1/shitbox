// Kärdla bus station: the old brick house with a canopy, benches and a timetable, a small waiting room and the island bus that does come. Frame: +z out to the forecourt.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SININE = 0x1f4f8a, KOLL = 0xe8b830, TUME = 0x22343f, PUIT = 0x8a5c34, HALL = 0x8a9096;
  Koht({
    id: 'kardla_bussijaam', nimi: 'Kärdla bussijaam', x: -114017.5, z: 47016.8, a: 4.119, r: 30, kaugus: 300, etak: [5111], jata: true, takso: [-114024, 47040, 0], tapp: [],
    valis(K) {
      const { B, toru, silt, ytle, korra, maa } = LaasKardla(K), G = () => K.G, y = maa(0, 2);
      B(-7.6, y + 2.75, 0, 2.4, y + 2.92, 2.4, SININE); for (const x of [-7.3, 2.1]) B(x - .07, y - .2, 2.1, x + .07, y + 2.75, 2.24, HALL, true);
      silt('KÄRDLA BUSSIJAAM', 6.4, .6, -2.6, y + 3.25, 2.36, 0, { bg: '#1f4f8a' });
      K.uks(0, .2, 0, { to: 'ootesaal', label: 'Mine ootesaali', y });
      for (const x of [-5.6, -3]) K.asi('laas_pink', x, .42, 0, { y });
      { const x = 3.4; toru(x, y - .2, 1.6, .06, .06, 2.6, HALL); K.ring(x, 1.6, .15, y - 1, y + 2); silt('SÕIDUPLAAN\nKäina 8.10\nEmmaste 12.45\nKõrgessaare 17.00\nmandrile: küsi', 1.2, 1.5, x, y + 1.7, 1.68, 0, { bg: '#f4ecd0', fg: '#22343f' });
        K.tegu({ id: 'plaan', x, z: 2.7, y, label: 'Loe sõiduplaani', fn: () => ytle('plaan', ['8.10 on läinud. eile', 'pühapäeval sõidab, kui juht viitsib', 'pastakaga juurde: "umbes"']) }); }
      // the bus: comes when waited for long enough, stands a while and leaves
      const g = new T.Group(), osa = (x0, y0, z0, x1, y1, z1, c) => { const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), K.mat(c)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); };
      osa(-4.6, .45, -1.2, 4.6, 1.4, 1.2, KOLL); osa(-4.55, 1.4, -1.18, 4.55, 2.35, 1.18, TUME); osa(-4.6, 2.35, -1.2, 4.6, 2.9, 1.2, 0xeef0f2); for (const x of [-4.5, -2.2, 0, 2.2, 4.4]) osa(x, 1.4, -1.21, x + .14, 2.35, 1.21, KOLL); osa(-3.6, .5, -1.23, -2.6, 2.3, -1.19, 0x3a4a55);
      for (const x of [-3, 3]) for (const z of [-1.1, 1.1]) { const m = new T.Mesh(new T.CylinderGeometry(.5, .5, .3, 10), K.mat(0x17181a)); m.rotation.x = H2; m.position.set(x, .5, z); g.add(m); }
      const s = K.silt('HIIU LIINID', 3.6, .45, { bg: '#e8b830', fg: '#22343f' }); s.position.set(1, 1, -1.22); s.rotation.y = PI; g.add(s);
      const yb = maa(0, 4.6); g.position.set(34, yb, 4.6); g.visible = false; K.g.add(g); K.lahti(g);
      let t = -1; K.tick(dt => { if (t < 0) return; t += dt; const x = t < 6 ? -1 + 35 * (1 - t / 6) ** 2 : t < 20 ? -1 : -1 - 34 * ((t - 20) / 6) ** 2; g.position.x = x; g.visible = true; if (t > 26) { t = -1; g.visible = false; } });
      const oot = K.inimene({ x: 1.2, z: 1.5, y: maa(1.2, 1.5), a: 0, nimi: 'ootaja Elmar', jutt: ['ootan Käina bussi. kevadest', 'kui tuleb, siis tuleb', 'juht on mu vend. ei peatu', 'seisa mu taga, järjekord'], look: { top: 0x3f5a46, hat: 1, age: 74 } });
      K.tegu({ id: 'oota', x: -1.2, z: 2.4, y, label: () => t >= 6 && t < 20 ? 'Koputa bussiuksele' : 'Oota bussi', fn: () => { if (t >= 6 && t < 20) { ytle('uks', ['juht: täis. seal pole kedagi', 'juht: opeliga mehed jalgsi', 'juht: pilet on 2 eurot, naeratus 3']); return korra('buss', 25, 'ootasid bussi ära'); }
        const n = ytle('oota', ['oota. oota veel', 'kajakas tuli, buss mitte', 'NÄE, TULEB']); if (n % 3 == 0 && t < 0) { t = 0; G().fx('clank'); } else if (t < 0) G().hiljem(2.8, () => G().say(oot, 'kannatust, poiss', 2.2)); } });
    },
    sees: {
      ootesaal: {
        h: 3, tee(K) {
          const { B, toru, silt, ytle, osta, tuba } = LaasKardla(K), x0 = -7.2, x1 = 2.4, z0 = -8.4;
          tuba(x0, x1, z0, 3, 0x8a8478, 0xd5dccf);
          B(x0, 0, -6.6, -4.6, 1.1, -6.3, PUIT, true); B(-4.9, 0, z0, -4.6, 1.1, -6.6, PUIT, true); B(x0, 1.1, -6.62, -4.6, 2.2, -6.58, 0x9fc4d8); silt('KASSA', 1.4, .35, -5.9, 2.45, -6.55, 0, { bg: '#1f4f8a' });
          const kassa = K.inimene({ x: -5.9, z: -7.4, a: 0, nimi: 'kassapidaja Õie', jutt: ['piletit saab bussist', 'siin ainult küsimused', 'lõuna 11 kuni 15', 'kaotatud asjad: üks kalosš'], look: { top: SININE, woman: true, hair: 0x9a9a9a, glasses: 1, age: 63 } });
          K.tegu({ id: 'kassa', x: -5.9, z: -5.6, label: 'Küsi piletit', fn: () => ytle('kassa', ['täna ei müü, homme ei tööta', 'mandrile v. ujudes', 'võta istet, see on tasuta'], kassa) });
          for (const [x, z, a] of [[-6.6, -2.2, H2], [-6.6, -4.2, H2], [-1.8, -5.2, 0]]) { K.asi('rongipink', x, z, a, {}); }
          K.inimene({ x: .6, z: -6.6, a: -.4, nimi: 'memm Aino', jutt: ['lähen apteeki, kolm päeva ettevalmistust', 'korvis on kala, ära nuusuta', 'noored ei oska oodata'], look: { top: 0x7a3a5a, woman: true, hair: 0xe0e0e0, age: 81 } });
          K.asi('automaat', 1.8, -3.4, -H2, {});
          osta('snakk', .7, -3.4, 'Osta automaadist krõpsud', 2, null, ['jäid spiraali kinni. raputasid', 'aegunud, aga krõbedad', 'sai kaks pakki. ära räägi'], 15, 'raputasid automaati');
          silt('KUULUTUSED\nmüün paati, auk sees\nkaob hall kass\ntantsuõhtu laupäeval', 2.2, 1.3, -2, 1.8, z0 + .02, 0, { bg: '#c8a878', fg: '#22343f' });
          K.tegu({ id: 'kuulutus', x: -2, z: z0 + 1.2, label: 'Loe kuulutusi', fn: () => ytle('kuulutus', ['paat: "auk väike, omanik ka"', 'kass leiti. ta ei tulnud', 'tantsuõhtul tantsib üks mees']) });
          toru(1.9, 0, -.9, .24, .3, .5, 0x6a4a30); for (let i = 0; i < 5; i++) K.mesh(new THREE.ConeGeometry(.14, .8, 5), K.mat(0x3f7a38), 1.9 + Math.sin(i * 1.26) * .12, .8, -.9 + Math.cos(i * 1.26) * .12);
          K.valgus(-2.4, 2.6, -4, 0xfff0e0, 8, 11);
        }
      }
    }
  });
}
