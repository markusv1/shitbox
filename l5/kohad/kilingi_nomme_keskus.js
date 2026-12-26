// Kilingi-Nõmme: Saarde Katariina church by the lake (the house of the map stays), its hall, and a pirukas stall by the door. Frame: the middle of the hall, +x east, the door at -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, L = 12;
  const pirukas = K => () => { const g = new T.Group(), m = World.mesh(new T.SphereGeometry(.1, 10, 7), K.mat(0xc8862e), 0, .04, 0, g); m.scale.set(1.5, .6, .8); return g; };
  Koht({
    id: 'kilingi_nomme_keskus', nimi: 'Saarde kirik', x: 15009.2, z: 142987.3, a: .332, r: 35, kaugus: 300, etak: [109798], jata: true, takso: [14985, 143000, 1.57],
    valis(K) {
      const y = LAAS_E.maa(K);
      K.uks(-L - .3, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      const x = -L - 2, z = 6.5, yy = y(x, z); K.asi('laas_lett', x, z, PI, { y: yy });
      for (let i = 0; i < 7; i++) { const m = K.mesh(new T.SphereGeometry(.1, 8, 6), K.mat(0xc8862e), x - .8 + i * .27, yy + 1.04, z - .1 + (i % 2) * .2); m.scale.set(1.2, .6, .8); }
      const t = K.inimene({ x, z: z + .8, a: PI, y: yy, nimi: 'pirukatädi Maie', pose: 'seisab', jutt: ['kapsaga ja lihaga. rohkem valikut pole', 'Kilingi on siit kilomeeter põhja poole, seal on turg', 'pühapäeval läheb enne jutlust kõik ära', 'järve ääres söö, pardile ära anna'], look: { top: 0xc87a8a, hair: 0x998877, age: 62 } });
      K.tegu({ id: 'pirukas', x, z: z - 1.2, y: yy, r: 1.4, label: 'Osta pirukas (2 €)', fn: () => LAAS_E.ost(K, 'kilingi_pirukas', 'soe pirukas', 2, pirukas(K), t, { sook: 1, t: 'soe veel. ära kõrveta suud' }) });
      LAAS_E.silt(K, 'SAARDE KIRIK', -L - 4, y(-L - 4, -4.5), -4.5, -H2);
    },
    sees: { kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
      LAAS_M.saal(K, { L, W: 6, h: 6, v: 2.6, uks: 'lann' });
      K.inimene({ x: -L + 2.4, z: -3.6, a: H2, nimi: 'köster Aino', pose: 'seisab', jutt: ['sein idas on veel vanast kirikust', 'torni kukk on ülekullatud. ära näpi', 'pirukas jääb ukse taha', 'istu ette, seal ei hammusta keegi'], look: { top: 0x39424e, hair: 0xaaaaaa, age: 66 } });
    } } }
  });
}
