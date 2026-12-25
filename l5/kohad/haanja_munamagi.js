// Suure Munamäe vaatetorn: the white tower on the highest hill, glass café at its foot, lift, glazed room and open gallery on top. Frame: the middle of the real outline, +z the front (west).
{
  const T = THREE, PI = Math.PI, VALGE = 0xf1efe8, HALL = 0xb9bcbb, KL = 0x6f93a8, TUME = 0x2e3a42, PU = 0x9a7244;
  const CX = -1.2, KLY = 21.8, ROY = 25.4;
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 20, add, fx, heli, kes, hind } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes?.() || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); } });
  // the tower as it is seen from outside; inside the high rooms it is drawn again, up to where one stands
  const keha = (K, kuni = 99, kova = true) => {
    const M = c => K.mat(c), box = (a, b, c, d, e, f, m, s = kova) => K.box(a, b, c, d, e, f, M(m), s);
    box(CX - 3.5, -2, -3.6, CX + 3.5, Math.min(21.6, kuni), 3.6, VALGE);
    const h = Math.min(21.6, kuni);
    K.mesh(new T.CylinderGeometry(2, 2, h + 2, 10, 1, false, -PI / 2, PI), M(VALGE), CX, (h - 2) / 2, 3.6); if (kova) K.ring(CX, 3.6, 1.95, -2, h);
    for (let y = 4.6; y < h - 1.5; y += 3.5) { for (const u of [-.85, 0, .85]) { const q = u * .8, m = K.mesh(new T.BoxGeometry(.34, 2, .1), M(TUME), CX + Math.sin(q) * 2, y + 1, 3.6 + Math.cos(q) * 2); m.rotation.y = q; }
      for (const s of [-1, 1]) box(CX + s * 3.5 - .05, y + .4, -.5, CX + s * 3.5 + .05, y + 1.8, .5, TUME, false); box(CX - .5, y + .4, -3.66, CX + .5, y + 1.8, -3.58, KL, false); }
    for (const x of [CX - 3.1, CX + 3]) box(x, 2, 3.58, x + .12, h, 3.66, HALL, false);
    box(-7.65, 3.7, -3.75, CX - 3.5, 4.05, 3.75, VALGE, false); box(CX + 3.5, 3.7, -3.75, 7.75, 4.05, 3.75, VALGE, false);
  };
  const ylemine = (K, kova) => {
    const M = c => K.mat(c), box = (a, b, c, d, e, f, m, s = kova) => K.box(a, b, c, d, e, f, M(m), s);
    box(CX - 4.1, 21.3, -4.2, CX + 4.1, KLY, 4.2, VALGE); box(CX - 4.1, ROY - .5, -4.2, CX + 4.1, ROY, 4.2, VALGE);
    box(CX - 3.9, KLY, -4, CX + 3.9, ROY - .5, 4, KL, false);
    for (let i = 0; i <= 6; i++) { const x = CX - 3.9 + i * 1.3; for (const z of [-4.02, 4.02]) box(x - .07, KLY, z - .05, x + .07, ROY - .5, z + .05, VALGE, false); for (const s of [-1, 1]) box(CX + s * 3.92 - .05, KLY, -3.9 + i * 1.3 - .07, CX + s * 3.92 + .05, ROY - .5, -3.9 + i * 1.3 + .07, VALGE, false); }
    for (let i = 0; i <= 8; i++) { const x = CX - 4 + i; for (const z of [-4.1, 4.1]) box(x - .03, ROY, z - .03, x + .03, ROY + 1.1, z + .03, TUME, false); for (const s of [-1, 1]) box(CX + s * 4 - .03, ROY, -4.1 + i * 1.02 - .03, CX + s * 4 + .03, ROY + 1.1, -4.1 + i * 1.02 + .03, TUME, false); }
    for (const z of [-4.1, 4.1]) box(CX - 4.05, ROY + 1.05, z - .05, CX + 4.05, ROY + 1.15, z + .05, TUME, false); for (const s of [-1, 1]) box(CX + s * 4 - .05, ROY + 1.05, -4.1, CX + s * 4 + .05, ROY + 1.15, 4.1, TUME, false);
    box(CX - 1.3, ROY, -1.3, CX + 1.3, 28.3, 1.3, VALGE);
    for (const x of [-3.2, 3.2]) for (const z of [-3.3, 3.3]) box(CX + x - .1, ROY, z - .1, CX + x + .1, 28.3, z + .1, VALGE);
    box(CX - 3.7, 28.3, -3.8, CX + 3.7, 28.65, 3.8, VALGE, false); box(CX - 1.6, 28.65, -1.6, CX + 1.6, 29.2, 1.6, HALL, false);
    K.mesh(new T.CylinderGeometry(.05, .08, 4, 5), M(HALL), CX, 31.2, 0); box(CX, 32.2, -.02, CX + 2, 32.62, .02, 0x2a6fc0, false); box(CX, 31.78, -.02, CX + 2, 32.2, .02, 0x111111, false); box(CX, 31.36, -.02, CX + 2, 31.78, .02, 0xffffff, false);
  };
  const silt = (K, text, w, h, x, y, z, ry = 0) => { const s = K.silt(text, w, h, { bg: '#f3f1ea', fg: '#26343c' }); s.position.set(x, y, z); s.rotation.y = ry; };
  Koht({
    id: 'haanja_munamagi', nimi: 'Suure Munamäe vaatetorn', x: 140345.75, z: 186961.75, a: 4.946, r: 40, kaugus: 700, etak: [6081676], takso: [6, 30, 0],
    kauge(K) { const m = K.mat(VALGE); K.box(CX - 3.5, -2, -3.6, CX + 3.5, 22, 3.6, m, false); K.box(CX - 4.1, 21.3, -4.2, CX + 4.1, 25.6, 4.2, m, false); K.box(CX - 3.9, 22, -4.25, CX + 3.9, 24.6, 4.25, K.mat(KL), false); K.box(CX - 1.3, 25, -1.3, CX + 1.3, 28.3, 1.3, m, false); K.box(CX - 3.7, 28.3, -3.8, CX + 3.7, 28.7, 3.8, m, false); },
    valis(K) {
      const M = c => K.mat(c), box = (a, b, c, d, e, f, m, s = true) => K.box(a, b, c, d, e, f, M(m), s);
      keha(K); ylemine(K, false);
      // the glass café in the two wings
      for (const [x0, x1] of [[-7.6, CX - 3.5], [CX + 3.5, 7.7]]) { box(x0, -2, -3.6, x1, .15, 3.6, HALL, false); box(x0 + .06, .15, -3.54, x1 - .06, 3.7, 3.54, KL); for (let x = x0; x <= x1 + .01; x += (x1 - x0) / Math.round((x1 - x0) / 1.1)) for (const z of [-3.6, 3.6]) box(x - .05, .15, z - .06, x + .05, 3.7, z + .06, VALGE, false); for (let z = -3.6; z <= 3.61; z += 1.2) for (const x of [x0 + .05, x1 - .05]) box(x - .06, .15, z - .05, x + .06, 3.7, z + .05, VALGE, false); }
      box(4.1, 0, 3.55, 5.5, 2.4, 3.66, TUME, false); box(4.75, .1, 3.66, 4.83, 2.3, 3.7, VALGE, false);
      box(CX - .7, 0, 5.56, CX + .7, 2.5, 5.66, 0x6a4a30, false); box(CX - .75, 0, -3.68, CX + .75, 2.4, -3.58, 0x9aa4aa, false); box(CX - .02, 0, -3.72, CX + .02, 2.4, -3.68, TUME, false);
      silt(K, 'SUUR MUNAMÄGI 318 m', 3.8, .55, CX, 3.3, 5.64); silt(K, 'KOHVIK', 1.6, .4, 4.8, 2.9, 3.72); silt(K, 'LIFT', 1, .35, CX, 2.75, -3.7, PI);
      for (const x of [3.2, 6.6]) { box(x - .4, .7, 5.3, x + .4, .76, 6.1, PU, false); box(x - .05, 0, 5.65, x + .05, .7, 5.75, TUME, false); K.takista(x - .4, 0, 5.3, x + .4, .76, 6.1); K.iste(x, 6.45, PI, { h: .45 }); box(x - .25, .38, 6.25, x + .25, .45, 6.65, PU, false); }
      K.uks(4.8, 3.6, 0, { to: 'kohvik', label: 'Mine kohvikusse' }); K.uks(CX, 5.66, 0, { to: 'klaas', label: 'Roni trepist üles' }); K.uks(CX, -3.68, PI, { to: 'rodu', label: 'Sõida liftiga üles' });
      nali(K, 'loe', CX + 2.6, 4.6, 'Loe silti', ['kõrgeim koht Baltikumis', '318 meetrit, muljetavaldav', 'torn on 29 meetrit', 'mägi on rohkem küngas'], { add: 'sa said targemaks' });
      nali(K, 'kive', -6, 5.5, 'Ole kõrgeim mees', ['ma olen Eesti tipus', 'hüppan veel kõrgemale, HOPP', 'emale: ma jõudsin tippu', 'hingeldan kergelt'], { p: 30, add: 'vallutasid tipu' });
    },
    sees: {
      kohvik: { h: 3.4, tee(K) {
        const M = c => K.mat(c), box = (a, b, c, d, e, f, m, s = true) => K.box(a, b, c, d, e, f, M(m), s);
        K.pind(-7.5, -3.5, 7.5, 3.5, 0); box(-7.6, -.2, -3.6, 7.6, 0, 3.6, 0xc9b48c, false); box(-7.6, 3.4, -3.6, 7.6, 3.5, 3.6, 0xf4f2ec, false);
        for (const z of [-3.6, 3.5]) { box(-7.6, 0, z, 7.6, .7, z + .1, VALGE); box(-7.6, 2.7, z, 7.6, 3.4, z + .1, VALGE); box(-7.6, .7, z, 7.6, 2.7, z + .1, 0x9cc4da); for (let x = -7.6; x <= 7.6; x += 1.52) box(x - .05, .7, z - .02, x + .05, 2.7, z + .12, VALGE, false); }
        box(-7.6, 0, -3.6, -7.5, 3.4, 3.6, VALGE); box(7.5, 0, -3.6, 7.6, 3.4, 3.6, VALGE);
        box(-6.4, 0, -2.2, -2.6, 1.05, -1.5, PU); box(-6.5, 1.05, -2.3, -2.5, 1.12, -1.4, TUME, false);
        box(-4.3, 1.12, -2, -3.7, 1.55, -1.6, 0x9aa4aa, false); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.06, .05, .12, 8), M(0xf4f2ec), -5.9 + i * .24, 1.18, -1.8); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.11, 8, 5).scale(1.2, .6, .9), M(0xc8903a), -3.3 + i * .2, 1.18, -1.75);
        silt(K, 'KOHV 2€  PIRUKAS 3€\nMÄEÕLU 4€  KAART 1€', 2.6, .8, -4.5, 2.3, -3.46);
        const m = K.inimene({ x: -4.6, z: -2.8, a: 0, nimi: 'Eve', pose: 'seisab', jutt: ['lift on tasuta vaatamisele', 'ülal on külm, all soe', 'Läti paistab, ära lehvita', 'kohv on mäe kõrgusel'], look: { top: 0x3f6a7a, hair: 0x8a5a2a, age: 46, female: 1 } });
        nali(K, 'kohv', -5.4, -.8, 'Osta kohvi (2 €)', ['kõrgmäestiku kohv', 'nüüd jõuan üles', 'maitseb nagu tippkohtumine'], { hind: 2, fx: 'gulp', add: 'jõid tipukohvi', p: 30 });
        nali(K, 'olu', -3.9, -.8, 'Osta mäeõlu (4 €)', ['pea käib ringi, hea', 'kõrgus lööb pähe', 'alla veeren ise'], { hind: 4, fx: 'gulp', add: 'jõid mäe otsas õlut', p: 60 });
        nali(K, 'kaart', -2.9, -.8, 'Osta postkaart (1 €)', ['kallis ema, olen mäel', 'pildil on torn, mina ka', 'marki ei ole, viin ise'], { hind: 1, add: 'ostsid postkaardi', p: 20 });
        for (const x of [-1, 2, 5.6]) { box(x - .45, .72, -.6, x + .45, .78, .3, PU, false); box(x - .05, 0, -.2, x + .05, .72, -.1, TUME, false); K.takista(x - .45, 0, -.6, x + .45, .78, .3); for (const [z, a] of [[-1.05, 0], [.75, PI]]) { box(x - .25, .4, z - .2, x + .25, .46, z + .2, PU, false); K.iste(x, z, a, { h: .46 }); } }
        K.inimene({ x: 2, z: -1.05, a: 0, y: -.02, nimi: 'Kalju', pose: 'istub', jutt: ['kolm korda käisin üleval', 'viimane kord unustasin mütsi', 'naine ootab autos', 'muna on väike, mägi suur'], look: { top: 0x5a4a3a, hair: 0xb8b8b8, age: 68, glasses: 1 } });
        K.uks(4.8, 3.5, PI, { to: null }); K.uks(-7.5, 1.6, PI / 2, { to: 'klaas', label: 'Roni trepist üles' }); K.uks(7.5, -1.6, -PI / 2, { to: 'rodu', label: 'Sõida liftiga üles' });
      } },
      klaas: { h: 3.1, valis: true, auk: false, tee(K) {
        const M = c => K.mat(c), box = (a, b, c, d, e, f, m, s = true) => K.box(a, b, c, d, e, f, M(m), s);
        keha(K, 21.3, false); box(CX - 4.1, 21.3, -4.2, CX + 4.1, KLY, 4.2, PU, false); K.pind(CX - 3.9, -4, CX + 3.9, 4, KLY); box(CX - 4.1, ROY - .4, -4.2, CX + 4.1, ROY, 4.2, VALGE, false);
        for (const z of [-4, 3.9]) { box(CX - 4, KLY, z, CX + 4, KLY + .5, z + .1, VALGE); box(CX - 4, KLY + .95, z + .02, CX + 4, KLY + 1.02, z + .08, VALGE, false); for (let i = 0; i <= 4; i++) box(CX - 4 + i * 2 - .05, KLY, z, CX - 4 + i * 2 + .05, ROY - .4, z + .1, VALGE, false); K.takista(CX - 4, KLY, z, CX + 4, ROY, z + .1); }
        for (const x of [CX - 4, CX + 3.9]) { box(x, KLY, -4, x + .1, KLY + .5, 4, VALGE); box(x + .02, KLY + .95, -4, x + .08, KLY + 1.02, 4, VALGE, false); for (let i = 0; i <= 4; i++) box(x, KLY, -4 + i * 1.97, x + .1, ROY - .4, -3.9 + i * 1.97, VALGE, false); K.takista(x, KLY, -4, x + .1, ROY, 4); }
        for (const [x, z, a] of [[-3, -3, 0], [.6, -3, 0], [-3, 3, PI], [.6, 3, PI]]) { box(x - .6, KLY + .4, z - .25, x + .6, KLY + .48, z + .25, PU, false); box(x - .55, KLY, z - .05, x + .55, KLY + .4, z + .05, TUME, false); K.iste(x, z, a, { h: .48, y: KLY }); }
        const m = K.inimene({ x: 1.6, z: .2, y: KLY, a: PI / 2, nimi: 'Arvo', pose: 'seisab', jutt: ['binokkel on isa oma', 'seal on Pihkva pool', 'näen oma kuuri', 'klaasi taga on soe mees'], look: { top: 0x44603a, hair: 0x999999, age: 63 } });
        nali(K, 'binokkel', 1.3, -1, 'Laena binoklit', ['näen põtra, põder näeb mind', 'keegi teeb sauna', 'oma Opel paistab', 'klaas on mustem kui vaade'], { y: KLY, add: 'vahtisid võõra binokliga', kes: () => null });
        nali(K, 'termos', CX - 2.8, 0, 'Võta termosest teed', ['keegi pani rummi sisse', 'soe läks jalgadesse', 'see oli kellegi termos'], { y: KLY, fx: 'gulp', add: 'jõid võõrast teed' });
        K.mesh(new T.CylinderGeometry(.09, .09, .34, 8), M(0xb03a3a), CX - 3.4, KLY + .67, 0); box(CX - 3.7, KLY, -.3, CX - 3.2, KLY + .5, .3, PU);
        K.uks(CX, 3.9, PI, { to: null, y: KLY, label: 'Mine trepist alla' }); K.uks(CX + 3.9, -2, -PI / 2, { to: 'rodu', y: KLY, label: 'Roni rõdule' });
      } },
      rodu: { h: 3, valis: true, auk: false, tee(K) {
        const g0 = () => K.G, g = () => null;
        keha(K, 21.3, false); ylemine(K, false);
        K.pind(CX - 4, -4.1, CX + 4, 4.1, ROY);
        for (const [a, b, c, d] of [[-4.15, -4.2, 4.15, -4.05], [-4.15, 4.05, 4.15, 4.2], [-4.15, -4.2, -4, 4.2], [4, -4.2, 4.15, 4.2]]) K.takista(CX + a, ROY, b, CX + c, ROY + 1.2, d);
        K.takista(CX - 1.3, ROY, -1.3, CX + 1.3, ROY + 3, 1.3);
        K.mesh(new T.CylinderGeometry(.06, .08, 1.1, 6), K.mat(TUME), CX - 3.4, ROY + .55, 3.4); const b = K.mesh(new T.CylinderGeometry(.14, .2, .55, 8), K.mat(0x3a6a8a), CX - 3.5, ROY + 1.2, 3.5); b.rotation.set(PI / 2, -PI / 4, 0, 'YXZ');
        nali(K, 'vaata', CX, 3.4, 'Vaata kaugele', ['metsad, künkad, veel metsad', 'seal on Läti, tere Läti', 'Vällamägi teeb näo, et on kõrgem', 'ilm on selge, pea mitte', 'näen 50 kilomeetrit, mõtlen kahte'], { y: ROY, r: 1.6, p: 80, add: 'vaatasid üle Eesti katuse' });
        nali(K, 'pikksilm', CX - 3, 2.9, 'Vaata pikksilmast (1 €)', ['lehm vaatab vastu', 'Lätis keegi grillib', 'sent sai otsa, pilt kustus', 'näen iseenda selga v'], { y: ROY, hind: 1, add: 'piilusid Lätit', p: 30 });
        nali(K, 'hoika', CX + 3.3, 2.8, 'Hõika üle Eesti', ['MA OLEN KÕIGE KÕRGEM', 'LÄTI, TOOGE ÕLUT', 'EMA, VAATA MIND', 'KAJA: tra, ole vait'], { y: ROY, fx: 'baa', add: 'sind kuuldi Valgas', p: 40 });
        nali(K, 'sulita', CX + 3.3, -2.8, 'Sülita alla', ['lendas kaua, ilus', 'tuul tõi tagasi', 'all keegi vaatab üles, peidus'], { y: ROY, add: 'mõõtsid torni süljega', p: 25 });
        nali(K, 'tuul', CX - 3, -2.8, 'Tunne tuult', ['müts läks Lätti', 'kõrvad on lipud', 'kainestab paremini kui kurk'], { y: ROY, p: 25, add: 'tuul tegi kaineks' });
        K.inimene({ x: CX + 2.4, z: 3.3, y: ROY, a: 0, nimi: 'Triinu', pose: 'seisab', jutt: ['pildista mind, ainult paremalt', 'kõrgust ma ei karda, alla küll', 'siin on wifi halvem', 'trepp või lift, lift muidugi'], look: { top: 0xc85a3a, hair: 0x3a2a1a, age: 27, female: 1 } });
        K.uks(CX, -1.35, PI, { to: null, y: ROY, label: 'Sõida liftiga alla' }); K.uks(CX + 1.35, 0, PI / 2, { to: 'klaas', y: ROY, label: 'Mine klaastuppa' });
      } }
    }, tapp: []
  });
}
