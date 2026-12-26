// The Rapla pub by Viljandi mnt: the house stays with a sign and a smoking bench; inside a bar, a pool table, a jukebox and the regulars' table. Frame: the front door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const JUTT = ['Alu vahet käis kunagi ufo. tagasi ei tulnud', 'mu naabri lehm oskab väravat lahti teha', 'kirikul on kaks torni, et üks oleks varuks', 'Tallinnas pidavat õlu olema kaheksa euri. jutt', 'opel on hea auto, kuni ta sõidab'];
  Koht({
    id: 'rapla_pubi', nimi: 'Pubi Kaamel', x: 3727.4, z: 46982.9, a: -.768, r: 16, kaugus: 250, etak: [25128], jata: true, takso: [3702, 47019, -2.36], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      K.silt('PUBI KAAMEL', 3.6, .75, { bg: '#3a2414', fg: '#ffcc55', helk: .6 }).position.set(0, 3.55, .3);
      { const h = maa(3.2, .6); K.asi('pink', 3.2, .6, 0, { y: h }); K.iste(3.2, .6, 0, { h: .48, y: h }); }
      { const h = maa(-2.4, .9); K.asi('tynn', -2.4, .9, 0, { y: h }); K.tegu({ id: 'rplpubi_suits', x: -2.4, z: 1.9, y: h, r: 1.3, label: 'Tee nina tuulutust', fn: () => { const g = K.G; g.say(g.P, K.pick(['õues on värske. liiga värske', 'kaks minutit ja tagasi', 'keegi on tünni peale õlle jätnud']), 2.4); } }); }
      K.uks(0, .15, 0, { to: 'baar', label: 'Astu pubisse', w: 1.4 });
    },
    sees: {
      baar: { h: 3, valgus: { taevas: 0xffd8b0, maa: 0x503828 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), SE = M(0x3f5a46), PU = M(0x54361f), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id: 'rplpubi_' + id, x, z, r, label, fn });
        K.pind(-5, -8.5, 5, 0, 0); K.box(-5, -.1, -8.5, 5, 0, 0, M(0x80603e), false); K.box(-5, 3, -8.5, 5, 3.1, 0, M(0x2e241c), false);
        K.box(-5.2, 0, -8.7, -5, 3, .2, SE); K.box(5, 0, -8.7, 5.2, 3, .2, SE); K.box(-5, 0, -8.7, 5, 3, -8.5, SE); K.box(-5, 0, 0, 5, 3, .2, SE);
        for (const x of [-5, 4.96]) K.box(x, 0, -8.5, x + .04, 1.1, 0, PU, false); K.box(-5, 0, -8.5, 5, 1.1, -8.46, PU, false);
        K.box(-.65, 0, -.06, .65, 2.25, -.01, M(0x35251a), false); K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.3 });
        K.asi('baarilett', 2.4, -6.9, 0, { w: 3.4 }); K.asi('pudeliriiul', 2.4, -8.25, 0, { w: 3 }); K.asi('olletapp', 1.8, -6.9, 0, { y: 1.1, n: 2 });
        for (const x of [1.4, 3.4]) { K.asi('baaripukk', x, -6.2); K.iste(x, -6.2, PI, { h: .75 }); }
        const ylle = K.inimene({ x: 3, z: -7.6, a: 0, nimi: 'baaridaam Ülle', pose: 'seisab', jutt: ['kraanist tuleb ainult õlu', 'piljardikuulid on loetud', 'vaidle õues, joo sees'], look: { top: 0x1c1c22, hair: 0xc8a050, female: 1, age: 47 } });
        const olu = (x, z) => tegu('olu', x, z, 'Osta õlu (3 €)', () => { const g = G(); if (g.P.drink || g.S.hand) return g.say(ylle, 'käed on juba täis', 2); if (!g.maksa?.(3)) return g.say(ylle, 'võlga ei ole menüüs', 2.2); g.take('beer'); g.say(ylle, K.pick(['palun, külm', 'see on täna sulle viimane. vist']), 2.2); });
        olu(2.4, -5.6);
        // pool
        K.asi('piljard', -1.8, -4.4, H2);
        tegu('piljard', -1.8, -2.4, 'Löö kuuli', () => { const g = G(), n = o.loogid = (o.loogid || 0) + 1, p = g.pick([0, 1, 1, 2]); g.fx?.('click'); g.say(g.P, p == 2 ? 'KAKS KUULI KORRAGA' : p ? 'üks sees' : 'valge läks auku', 2.2); if (p) o.augus = (o.augus || 0) + p; if ((o.augus || 0) >= 7 && !o.voit) { o.voit = 1; g.add(130, 'tegid laua puhtaks'); } }, 1.5);
        K.asi('jukebox', -4.4, -7.9, .5);
        tegu('muss', -3.7, -6.9, 'Pane lugu peale', () => { const g = G(), n = o.muss = (o.muss || 0) + 1; g.fx?.('accordion'); g.say(g.P, ['vana hitt', 'jälle akordion', 'seda laulu teab terve Rapla'][(n - 1) % 3], 2.4); g.varu?.elu?.lahe(5); });
        // the regulars
        K.asi('laud_baar', 2.8, -2.4); const ants = K.inimene({ x: 3.6, z: -2.4, y: .38, a: -H2, nimi: 'püsiklient Ants', pose: 'istub', jutt: ['istu, teine tool on vaba', 'ma olen siin avamisest saati', 'naine arvab, et olen apteegis'], look: { top: 0x5a4a32, hair: 0x9a9a9a, age: 63 } }); K.asi('tool', 3.6, -2.4, -H2); K.asi('baaripukk', 2, -2.4); K.iste(2, -2.4, H2, { h: .75 });
        tegu('jutt', 2.8, -1.4, 'Aja juttu', () => { const g = G(), n = o.jutt = (o.jutt || 0) + 1; g.say(ants, JUTT[(n - 1) % JUTT.length], 3.4); if (n == 3) g.add(70, 'ajasid kohalikega juttu'); });
        K.asi('noolelaud', -4.96, -2.6, H2, { y: 1.4 });
        K.valgus(2, 2.6, -6.5, 0xffc070, 7, 8); K.valgus(-1.8, 2.3, -4.4, 0xe0ffd0, 6, 6); K.valgus(1, 2.7, -1.5, 0xffd8a0, 5, 7);
      } }
    }
  });
}
