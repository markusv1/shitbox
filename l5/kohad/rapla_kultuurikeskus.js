// Rapla kultuurikeskus on Tallinna mnt: the house stays, a porch on four white columns, the name and posters; inside one hall with a stage, red chairs, an art wall and a cloakroom. Frame: the front door, +z out to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'rapla_kultuurikeskus', nimi: 'Rapla kultuurikeskus', x: 3626.4, z: 47085.4, a: -1.676, r: 40, kaugus: 350, etak: [492219], jata: true, takso: [3611, 47084, 0], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), VA = M(0xeee9da);
      for (const x of [-3, -1.3, 1.3, 3]) { const h = maa(x, 1.7); K.mesh(new T.CylinderGeometry(.2, .24, 3.6 - h, 10), VA, x, (3.6 + h) / 2, 1.7); K.ring(x, 1.7, .24, h - .5, 3.6); }
      K.box(-3.4, 3.6, 0, 3.4, 4.1, 2, VA, false); K.box(-3.55, 4.1, 0, 3.55, 4.22, 2.15, M(0x8a4a38), false);
      K.silt('RAPLA KULTUURIKESKUS', 5.6, .42, { bg: '#eee9da', fg: '#4a2a22' }).position.set(0, 3.85, 2.02);
      for (const [x, t, bg] of [[-4.8, 'KONTSERT\nreedel\nOMA BÄND', '#7a2a3a'], [4.8, 'NÄITUS\nkassid ja\nkapsad', '#2a4a6a']]) { const h = maa(x, .6); K.box(x - .65, h - .3, .5, x + .65, h + 2.1, .6, M(0x3a3a40)); K.silt(t, 1.1, 1.5, { bg, fg: '#f8f0d8' }).position.set(x, h + 1.2, .62); }
      K.uks(0, .15, 0, { to: 'saal', label: 'Astu kultuurimajja', w: 1.8 });
    },
    sees: {
      saal: { h: 5, valgus: { taevas: 0xfff0e0, maa: 0x6a5048 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), SE = M(0xe4d8bc), PU = M(0x8a6038), PN = M(0x8a2430), tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id: 'rkk_' + id, x, z, y, r, label, fn });
        K.pind(-7, -14, 7, 0, 0); K.box(-7, -.1, -14, 7, 0, 0, M(0x9a7248), false); K.box(-7, 5, -14, 7, 5.1, 0, M(0xf0eadc), false);
        K.box(-7.2, 0, -14.2, -7, 5, .2, SE); K.box(7, 0, -14.2, 7.2, 5, .2, SE); K.box(-7, 0, -14.2, 7, 5, -14, SE); K.box(-7, 0, 0, 7, 5, .2, SE);
        K.box(-.9, 0, -.06, .9, 2.4, -.01, M(0x5a3420), false); K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.8 });
        // stage with two steps, curtains
        K.box(-4.5, 0, -14, 4.5, .9, -11, PU, false); K.takista(-4.5, 0, -11.05, -.9, .8, -11); K.takista(.9, 0, -11.05, 4.5, .8, -11); for (const x of [-4.55, 4.5]) K.takista(x, 0, -14, x + .05, 1.6, -11);
        K.pind(-4.5, -14, 4.5, -11, .9); K.pind(-.9, -11, .9, -9.6, (x, z) => .9 * (-9.6 - z) / 1.4);
        for (let i = 0; i < 3; i++) K.box(-.9, 0, -10.07 - i * .47, .9, .3 + i * .3, -9.6 - i * .47, PU, false);
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) K.box(s * (4.5 - i * .35) - .18, .9, -11.5 - (i % 2) * .12, s * (4.5 - i * .35) + .18, 4.6, -11.35 - (i % 2) * .12, PN, false);
        K.box(-4.7, 4.5, -11.6, 4.7, 5, -11.3, PN, false); K.box(-4.5, .9, -14, 4.5, 4.5, -13.93, M(0x2a2438), false);
        K.box(-1.05, .9, -12.9, -.95, 2.3, -12.8, M(0x222226)); K.mesh(new T.SphereGeometry(.09, 8, 6), M(0x9aa0a8), -1, 2.36, -12.85);
        tegu('lava', 0, -12.4, 'Esine laval', () => { const g = G(), n = o.lava = (o.lava || 0) + 1; g.fx?.('choir'); g.cheer?.(g.P); g.say(g.P, ['SEE ON MINU KONTSERT', 'järgmine laul on opelist', 'kas taga on kuulda', 'aitäh Rapla, olete kullad'][(n - 1) % 4], 2.8); g.hiljem?.(2, () => g.fx?.('cheer')); if (n == 1) g.add(120, 'astusid Raplas lavale'); }, 1.6, .9);
        // chairs, with a way up the middle
        const toolid = []; for (let r = 0; r < 4; r++) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) toolid.push([s * (1.5 + i * .75), -4 - r * 1.4, PI]); K.kobar('tool', toolid, { col: 0x9a2a34 });
        for (const [x, z] of [[1.5, -4], [-1.5, -6.8], [2.25, -8.2]]) K.iste(x, z, PI);
        K.inimene({ x: -2.25, z: -5.4, y: .38, a: PI, nimi: 'memm Salme', pose: 'istub', jutt: ['tulin hea koha peale. eile', 'kontsert algab, kui buss tuleb', 'ära ees seisa'], look: { top: 0x3a5a6a, hair: 0xe0e0e0, female: 1, glasses: 1, age: 79 } });
        const juht = K.inimene({ x: 5.4, z: -10, a: -.7, nimi: 'kultuurijuht Piret', pose: 'seisab', jutt: ['lava on vaba, julgus on sinu', 'piletit ei küsi, aplodeeri', 'näitus on seina peal, ära nõjatu', 'garderoobis kaob ainult mõistus'], look: { top: 0xb03a5a, hair: 0x3a2a1a, female: 1, age: 45 } });
        // the exhibition on the left wall
        const PILDID = [[0x4a7a3a, 0xd8d0a0, 'kapsas õhtuvalguses'], [0x3a5a8a, 0xe09040, 'kass nr 7. vihane'], [0x8a3a5a, 0x50b0a0, 'autoportree. vist']];
        PILDID.forEach(([a, b, nimi], i) => { const z = -2.8 - i * 2.8; K.box(-7, 1.2, z - .8, -6.96, 2.5, z + .8, M(0xc8a030), false); K.box(-7, 1.3, z - .7, -6.95, 2.4, z + .7, M(a), false); K.mesh(new T.SphereGeometry(.32 + i * .05, 10, 8).scale(.15, 1, 1), M(b), -6.94, 1.82, z + (i - 1) * .2); tegu('pilt' + i, -6, z, 'Vaata pilti', () => { const g = G(); g.say(g.P, nimi, 2.4); g.hiljem?.(2.4, () => g.say(g.P, ['oskaks ise ka', 'ta jälgib mind', 'ilus raam'][i], 2.2)); if (!(o.pildid ||= []).includes(i)) { o.pildid.push(i); if (o.pildid.length == 3) g.add(70, 'vaatasid näituse läbi'); } }); });
        // cloakroom by the door
        K.asi('nagi', 5.6, -.7, PI); K.asi('nagi', 6.5, -2, -H2); K.box(3.8, 0, -2.4, 3.95, 1.05, -1, PU);
        tegu('riie', 5, -1.6, 'Otsi oma jopet', () => { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['minu oma polnud. aga ilus', 'taskus oli komm', 'siin ripub ainult sall']), 2.4); });
        K.valgus(0, 4.5, -5, 0xfff0d0, 9, 14); K.valgus(0, 4, -11.8, 0xffd090, 8, 9);
      } }
    }
  });
}
