// Kihnu tuletorn (1864): the white cast iron tower at the south tip of the island, gallery and lantern; one climbs it in a striped Kihnu skirt. Frame: the middle of the tower, +z the door (east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf3f2ec, HA = 0xd6d6d0, TU = 0x34383c, PU = 0x8a3a2e, G0 = 22.3;
  let riie = null;
  const triibud = () => riie ||= (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 8; const g = c.getContext('2d'); ['#b8261f', '#b8261f', '#1f1c22', '#e8b52c', '#b8261f', '#2f6a3a', '#b8261f', '#f0ead8', '#b8261f', '#23427a', '#b8261f', '#b8261f', '#e06a1c', '#b8261f', '#f0ead8', '#1f1c22'].forEach((f, i) => { g.fillStyle = f; g.fillRect(i * 8, 0, 8, 8); }); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.repeat.x = 3; return new T.MeshLambertMaterial({ map: t, side: T.DoubleSide }); })();
  const seelik = (r0, r1, h) => new T.Mesh(new T.CylinderGeometry(r0, r1, h, 18, 1, true), triibud());
  const mees = G => G.ALL[G.who]?.m, onKort = G => !!mees(G)?.kort?.parent;
  function kort(G, on) { const m = mees(G); if (!m) return; if (on) { if (!m.kort) { m.kort = seelik(.2, .38, .62); m.kort.position.y = .6; } m.body.add(m.kort); } else m.kort?.removeFromParent(); }
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 12) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y || 0, r: o.r || 1.4, label, fn: () => { const G = K.G; if (o.fx) G.fx(o.fx); G.say(o.kes || G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    return { B, CY, tegu };
  };
  // the whole tower; the gallery room draws it again since the place outside is hidden then
  function torn(K, far) {
    const { B, CY } = abi(K);
    CY(0, -.6, 0, 2.95, 3, 1.3, HA, 16); CY(0, 0, 0, 2, 2.75, G0 - .3, VA, 16);
    for (const y of [5.5, 11, 16.5]) { const r = 2.75 - .75 * y / 22; CY(0, y, 0, r + .06, r + .08, .25, HA, 16); }
    CY(0, G0 - .6, 0, 3.05, 2, .4, HA, 16); CY(0, G0 - .2, 0, 3.15, 3.15, .2, TU, 24);
    CY(0, G0, 0, 1.2, 1.25, 1, VA); CY(0, G0 + 1, 0, 1.15, 1.15, 1.6, 0x9ac4d0); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; B(Math.sin(a) * 1.17 - .04, G0 + 1, Math.cos(a) * 1.17 - .04, Math.sin(a) * 1.17 + .04, G0 + 2.6, Math.cos(a) * 1.17 + .04, TU); }
    CY(0, G0 + 2.6, 0, 1.4, 1.4, .2, TU); K.mesh(new T.ConeGeometry(1.35, 1.2, 12), K.mat(PU), 0, G0 + 3.4, 0); K.mesh(new T.SphereGeometry(.22, 8, 6), K.mat(TU), 0, G0 + 4.15, 0); CY(0, G0 + 4.3, 0, .03, .03, 1.2, TU, 5);
    if (far) return;
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, x = Math.sin(a) * 3.05, z = Math.cos(a) * 3.05; CY(x, G0, z, .025, .025, 1.05, TU, 5); }
    for (const y of [.55, 1.05]) { const m = K.mesh(new T.TorusGeometry(3.05, .035, 4, 32), K.mat(TU), 0, G0 + y, 0); m.rotation.x = H2; }
    for (const [y, a] of [[4, .25], [8.5, -.3], [13, .2], [18, -.25]]) { const r = 2.76 - .75 * y / 22, x = Math.sin(a) * r, z = Math.cos(a) * r; for (const [w, h, d, c, o] of [[.62, .92, .12, HA, 0], [.42, .72, .16, 0x22343f, .02]]) { const m = K.mesh(new T.BoxGeometry(w, h, d), K.mat(c), x + Math.sin(a) * o, y, z + Math.cos(a) * o); m.rotation.y = a; } }
    B(-.72, 0, 2.6, .72, 2.35, 2.85, HA); B(-.52, 0, 2.82, .52, 2.1, 2.88, 0x3a4a5a); B(-.9, 2.35, 2.4, .9, 2.55, 3.2, TU);
  }
  function valis(K) {
    const A = abi(K), { B, CY, tegu } = A;
    torn(K); K.ring(0, 0, 2.78, 0, 26);
    K.uks(0, 2.9, 0, { to: 'jalg', label: 'Mine tuletorni', w: 1.1 });
    { const m = K.silt('KIHNU TULETORN\nvalgustab aastast 1864', 2.2, .7, { bg: '#f0ead8', fg: '#23427a' }); m.position.set(3.4, 1.3, 4.6); m.rotation.y = -.2; B(2.45, -.3, 4.5, 2.53, 1.65, 4.58, TU); B(4.27, -.3, 4.62, 4.35, 1.65, 4.7, TU); }
    // the sidecar motorcycle every Kihnu woman drives
    { const x = -4.6, z = 4.4; for (const [a, b] of [[0, -.8], [0, .8], [1.15, -.45]]) { const m = K.mesh(new T.CylinderGeometry(.34, .34, .14, 10), K.mat(0x17181a), x + a, .34, z + b); m.rotation.z = H2; } B(x - .14, .45, z - .8, x + .14, .8, z + .6, 0x23427a); B(x - .16, .8, z - .5, x + .16, .92, z + .1, 0x2a1c14); B(x - .45, 1.05, z + .66, x + .45, 1.1, z + .72, TU); B(x - .05, .6, z + .64, x + .05, 1.1, z + .76, TU); B(x + .55, .32, z - .9, x + 1.15, .78, z + .5, 0x23427a); B(x + .62, .7, z - .75, x + 1.08, .8, z + .1, 0x141416); K.takista(x - .3, 0, z - 1.1, x + 1.25, .8, z + 1.05);
      tegu('mootor', x - .9, z, 'Proovi käivitada', ['PÕRR põrr... ei', 'võti on perenaise põlletaskus', 'naised sõidavad, mehed on merel', 'keegi ütles: ära näpi, see on Liisi oma'], { fx: 'clank', p: [15, 'proovisid külgkorviga mootorratast'] }); }
    for (const x of [6.2, 7.8]) B(x - .06, 0, -.06, x + .06, .45, .06, 0x6a4a2a); B(6, .45, -.3, 8, .53, .3, 0x9a6a3a, true); K.iste(7, 0, 0, { h: .53 });
    tegu('meri', 7, 1.5, 'Vaata merd', ['meri igas suunas, ainult üks tee koju', 'seal kaugel on Läti, ta ei lehvita', 'hüljes vaatas vastu ja läks ära', 'tuul tuleb läänest ja juuksed lähevad itta'], { r: 1.8, p: [10, 'vaatasid merd'] });
    K.tick(() => { const G = K.G; if (!G.W.tuba && onKort(G)) { kort(G, false); G.toast('kört jäi ukse taha, laenutus'); } });
  }
  function ruum(K) {
    const A = abi(K), { B, CY, tegu } = A, R = 3.3, Y = 3.6, G = () => K.G;
    B(-R, -.2, -R, R, 0, R, 0x6a5a48); K.pind(-R, -R, R, R, 0); CY(0, Y, 0, R + .2, R + .2, .15, 0x4a4640, 8);
    const S = K.mat(0xe6e2d6), nurk = i => { const a = PI / 8 + i * PI / 4; return [Math.sin(a) * R, Math.cos(a) * R]; };
    for (let i = 0; i < 8; i++) K.sein(...nurk(i), ...nurk(i + 1), { h: Y, t: .2, m: S });
    B(-.6, 0, 2.93, .6, 2.15, 2.99, 0x3a4a5a); K.uks(0, 2.9, PI, { to: null, label: 'Mine välja', w: 1.2 });
    for (let i = 0; i < 7; i++) B(.7 - i * .2, 0, -3.0 + i * .03, 1.4 - i * .2, .18 * (i + 1), -2.55 + i * .03, 0x55595d); K.takista(-.1, 0, -3.1, 1.4, 1.6, -2.75);
    B(-.55, 0, -3.02, -.5, 2.2, -2.96, TU); K.uks(-.9, -2.55, .35, { to: 'tipp', label: 'Roni üles, 29 m', w: 1 });
    { const x = -2.5; B(x - .05, 1.75, -1, x + .05, 1.82, 1, 0x6a4a2a); for (const z of [-1, 1]) B(x - .04, 0, z - .04, x + .04, 1.8, z + .04, 0x6a4a2a); for (const z of [-.6, 0, .6]) { const m = seelik(.14, .3, .85); m.position.set(x, 1.32, z); K.g.add(K.lahti(m)); } K.takista(x - .35, 0, -1.1, x + .3, 1.8, 1.1); }
    const mm = K.inimene({ x: 2.1, z: .4, a: -H2, pose: 'seisab', look: { top: 0xf0ead8, woman: true, age: 68, pants: 0x1f1c22 }, nimi: 'tädi Anni', jutt: ['pükstes üles ei lasta, siin on Kihnu', 'triibud näitavad, kas sa oled rõõmus või leinas', 'sinul on triibud nagu võlgnikul', '29 meetrit, mina käin kaks korda päevas'] });
    { const m = seelik(.19, .42, .8); m.position.set(2.1, .55, .4); K.g.add(K.lahti(m)); }
    tegu('kort', -1.6, 0, 'Pane kört selga', ['triibud selga, nüüd oled kohalik', 'keerutasin, tõusis nagu vihmavari', 'sobib habemega paremini kui arvasin'], { r: 1.3, fx: 'pick', p: [40, 'kandsid Kihnu körti'], tee: () => kort(G(), true) });
    tegu('kama', 2.2, -1.4, 'Võta kamakäkk', ['suu on jahu täis', 'tädi vaatab, et sööksin lõpuni', 'maitseb nagu vanaema sahver'], { fx: 'gulp' });
    B(1.8, .72, -1.8, 2.7, .8, -1.1, 0x9a6a3a); B(2.2, 0, -1.5, 2.3, .72, -1.4, 0x6a4a2a); for (const q of [2, 2.25, 2.5]) K.mesh(new T.SphereGeometry(.09, 8, 6), K.mat(0x8a6a44), q, .88, -1.45); K.takista(1.8, 0, -1.8, 2.7, .8, -1.1);
    K.valgus(0, Y - .5, 0, 0xffe2b0, 8, 9); void mm;
  }
  function tipp(K) {
    const A = abi(K), { B, tegu } = A;
    torn(K); K.pind(-3.2, -3.2, 3.2, 3.2, (x, z) => Math.hypot(x, z) < 3.15 ? G0 : -1e9);
    K.ring(0, 0, 1.3, G0 - 1, G0 + 3); for (let i = 0; i < 52; i++) { const a = i / 52 * PI * 2; K.ring(Math.sin(a) * 3.15, Math.cos(a) * 3.15, .17, G0 - 1, G0 + 2.5); }
    B(-.45, G0, 1.19, .45, G0 + 1, 1.27, 0x3a4a5a); K.uks(0, 1.3, 0, { to: 'jalg', label: 'Mine alla', y: G0, w: 1 });
    tegu('vaade', 0, -2.2, 'Vaata kaugele', ['terve Kihnu on nagu pannkook', 'Ruhnu paistab, kui hästi valetada', 'alt karjutakse, et kört lehvib', 'üks naine sõidab külgkorviga, lehvitas', 'siit paistab, et mandril pole midagi teha'], { y: G0, r: 1.6, p: [60, 'ronisid Kihnu tuletorni tippu'] });
    tegu('huika', 2.2, 0, 'Hõika alla', ['HOOOI', 'alla jõudis ainult OO', 'kajakas vastas sama valjult'], { y: G0, r: 1.3 });
    tegu('lamp', -1.9, 0, 'Koputa laternale', ['lääts on suurem kui mina', 'ära jäta sõrmejälgi, ütles keegi', 'õhtul süttib ise, mind ei vaja'], { y: G0, r: 1.3, fx: 'clank' });
    K.tick(() => { const G = K.G; if (!onKort(G)) { kort(G, true); G.say(G.P, 'tädi toppis mulle trepil körti selga', 2.8); } });
  }
  Koht({ id: 'kihnu_tuletorn', nimi: 'Kihnu tuletorn', x: -43707.3, z: 148465.7, a: 1.867, r: 30, kaugus: 420, etak: [138320], valis, kauge(K) { torn(K, true); }, sees: { jalg: { h: 3.6, tee: ruum }, tipp: { valis: true, auk: false, h: 5, tee: tipp } }, takso: [-43676.5, 148462, .05], tapp: [] });
}
