// Tracksuits "Abidas", two or four stripes. G.varu.dress = { riie(m, o), mees(look, o), kukk(m, d), anna(), pane(on), on, rek, tase }: clothes for the thugs of Lasnamäe (l4/lood/lasna.js), and the present that stays: a tracksuit the player can wear.
// Behind the Opel it is put on and off. After the evening in Lasna two of them squat in the yard as friends. S.dress = { oma, seljas, rek: { yard: points }, tase: { yard: how hard }, paus }
{
  const T = THREE, { sin, cos, hypot: hyp, atan2 } = Math, pick = l => l[Math.random() * l.length | 0];
  const TAHT = { A: [[0, 0, .2, 1], [.6, 0, .2, 1], [.2, .82, .4, .18], [.2, .38, .4, .16]], B: [[0, 0, .2, 1], [.2, .82, .42, .18], [.2, .42, .42, .16], [.2, 0, .42, .18], [.6, .12, .2, .3], [.6, .56, .2, .3]], I: [[.3, 0, .2, 1]], D: [[0, 0, .2, 1], [.2, .82, .4, .18], [.2, 0, .4, .18], [.6, .14, .2, .72]], S: [[0, .82, .8, .18], [0, .42, .8, .16], [0, 0, .8, .18], [0, .5, .2, .35], [.6, .14, .2, .32]] };
  // the five as in level4.js, without their own coats
  const POISID = { boge: [{ hair: 0x1c1411, hairStyle: 'mullet', belly: -.3, beard: true, stache: false }, {}], habe: [{ muscle: true, longBeard: true, hair: 0xe8c55a, hairStyle: 'short', belly: -.6, height: 1.12, stache: true }, { suur: 1 }], kerb: [{ hair: 0xeacb62, hairStyle: 'mane', belly: -.3, stache: true, beard: true, skin: 0xdca47e }, { lisa: ['kaabu', 'suits'] }], euro: [{ hair: 0x2b1c14, hairStyle: 'long', goatee: true, fit: true, belly: -.6, height: 1.08, stache: false }, {}], vargas: [{ hair: 0x5b3a22, belly: -.3, height: .97, stache: true }, { lisa: ['cap'] }] };
  const TERE = ['oo, meie mees', 'tervita jopet', 'võta semkit. koored jäta endale', 'mu lõug on sirge nüüd, aitäh', 'siin on nüüd rahulik, igav raisk', 'kükita natuke, põlved räägivad', 'ema küsis kes see viisakas peksja oli', 'kolm triipu on kadunud, otsime kohtust', 'me käime nüüd raamatukogus, soe on'], KYSIN = ['terviseks, naaber', 'mustikas peale, muidu on roog', 'lõuad kokku, pitsid kokku', 'selle hoovi ainus kultuurimaja'];
  Osa(G => {
    const { P, W } = G, H = Math.PI / 2, S = () => { const q = G.S.dress ||= {}; q.rek ||= {}; q.tase ||= {}; return q; }, varu = G.varu ||= {};
    // stripes: how many, col: their colour, suur: Torja's size, kett: gold chain, muts: 'nokk' | 'kaubik'
    function riie(m, { c = 0x1b2a5e, c2 = c, n = 4, col = 0xf4f4f0, suur, kett, muts, kiri = 1, lisa = [] } = {}) {
      const mat = W.mat, k = mat(col), B = (w, h, d, x, y, z, q, mt = k) => G.mesh(new T.BoxGeometry(w, h, d), mt, x, y, z, q); G.top(m, c, { long: 1, big: suur }); G.pants(m, c2, suur);
      const R = suur ? .308 : .27, zk = suur ? .92 : .89, kirjuta = (y0, s, taga) => { let x = -(6 * s * .95 - s * .15) / 2; for (const t of 'ABIDAS') { for (const [a, b, w, h] of TAHT[t]) { const u = (x + (a + w / 2) * s) / R, q = G.mesh(new T.PlaneGeometry(w * s, h * s * 1.15), k, 0, y0 + (b + h / 2) * s * 1.15, .012, m.torso), v = taga ? Math.PI + u : u; q.position.x = sin(v) * (R + .006); q.position.z += cos(v) * (R + .008) * zk; q.rotation.y = v; } x += s * .95; } };
      if (kiri) { kirjuta(.37, .062); kirjuta(.4, .078, 1); } B(.012, .5, .012, 0, .26, .012 + (R + .002) * zk, m.torso, mat(0xc9ccd2)); G.mesh(G.cyl(.12, .14, .1, 10), mat(c), 0, .625, -.005, m.torso);
      for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * .03; B(.012, .3, .015, s * (suur ? .127 : .093), -.12, z, a); B(.012, .25, .015, s * (suur ? .094 : .075), -.12, z, a.userData.k); }
      for (const [l, s] of [[m.legL, 1], [m.legR, -1]]) { for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * .034; B(.014, .4, .018, s * (suur ? .138 : .119), -.2, z, l); B(.014, .34, .018, s * (suur ? .116 : .1), -.19, z, l.userData.k); } B(.136, .085, .285, 0, -.43, .056, l.userData.k, mat(0xf2f0ea)); B(.14, .03, .29, 0, -.455, .056, l.userData.k, mat(0x8a8a88)); for (const z of [.02, .06]) B(.142, .05, .016, 0, -.425, z, l.userData.k, mat(c)); }
      if (kett) G.mesh(new T.TorusGeometry(.135, .014, 5, 14).rotateX(1.15), mat(0xe8b93a), 0, .56, .1, m.torso); if (muts) { const q = mat(muts == 'nokk' ? c : 0x2c2c30); G.mesh(new T.SphereGeometry(.172, 9, 5, 0, 7, 0, 1.45), q, 0, .25, 0, m.head); if (muts == 'nokk') B(.2, .016, .15, 0, .275, .2, m.head, q); else G.mesh(G.cyl(.21, .2, .035, 10), q, 0, .3, .03, m.head); } for (const q of lisa) Models.cloth[q]?.(m);
    }
    const mees = (look, o) => G.build(look, m => riie(m, o)); // one draw call, invisible, already in the scene
    // squatting, d 0 to 1: heels down, that is the point of it
    function kukk(m, d, t = 0) { const a = 2.15 * d, b = .3 * d; for (const [l, s] of [[m.legL, 1], [m.legR, -1]]) { l.rotation.set(-a, 0, .3 * d * s); l.userData.k.rotation.x = a + b; } m.body.position.y = -(.82 - .41 * (cos(a) + cos(b))) * m.body.scale.y; m.torso.rotation.x = .5 * d; m.head.rotation.x -= .4 * d; for (const [q, s] of [[m.armL, 1], [m.armR, -1]]) { q.rotation.set(-1.25 * d + sin(t * 1.3 + s) * .03, 0, -.12 * s * d); q.userData.k.rotation.x = -.5 * d; } }

    // ---- wearing it: the dressed model of the player is changed for this one, his own stays in d0
    const minu = {};
    function vaheta(q, uus) { if (q.d === uus) return; const n = q.n, a = G.S.alasti; if (q === G.ALL[G.who] && !a) { q.n = uus; G.alasti(true); q.n = n; q.d = uus; G.alasti(false); G.S.alasti = 0; } else { if (q.m === q.d) { q.m.g.visible = false; q.m = uus; } q.d = uus; } }
    function sea() { for (const q of Object.values(G.ALL)) { const on = q.id == G.who && S().oma && S().seljas && POISID[q.id]; if (on) { q.d0 ||= q.d; const [l, o] = POISID[q.id]; vaheta(q, minu[q.id] ||= mees(l, { c: 0x1d3f9c, n: 4, kett: 1, ...o })); } else if (q.d0) vaheta(q, q.d0); } }
    function pane(on) { S().seljas = on ? 1 : 0; sea(); G.fx('pick'); }
    varu.dress = { riie, mees, kukk, sea, pane, anna() { S().oma = 1; pane(1); }, get on() { return !!(S().oma && S().seljas); }, get rek() { return S().rek; }, get tase() { return S().tase; } };

    // ---- two who stayed friends, in the yard by J. Koorti 30
    const KOHT = [5305.5, -1537.5]; let omad = null, kaua = 0; const semud = () => { if (omad) return; omad = [[{ skin: 0xe8b48e, hair: 0x8a6a3a, hairStyle: 'short', belly: .3, stache: false }, { c: 0x23262e, n: 2, muts: 'nokk' }, 0], [{ skin: 0x8a5a3c, hair: 0x1a1410, hairStyle: 'bald', belly: -.2, beard: true, stache: false }, { c: 0x7a1f2a, n: 4 }, 1]].map(([l, o, i]) => ({ m: mees(l, o), p: new T.Vector3(KOHT[0] + i * 1.5, 0, KOHT[1] + i * .5), face: i ? -.9 : .9, i, h: 1.2 })); }, peida = () => omad?.forEach(q => q.m.g.visible = false);
    const siin = () => G.S.tehtud?.lasnaohtu && !G.S.lugu && !P.f && !W.ilm && !varu.rahu && hyp(P.p.x - KOHT[0], P.p.z - KOHT[1]) < 70 && W.on(...KOHT);
    return {
      id: 'dress', fresh: () => ({}), start() { sea(); peida(); }, cont() { sea(); peida(); }, sisse: peida, klahv(k) { varu.hoov?.klahv(k); }, karje() { varu.hoov?.karje(); },
      tick(dt, t) { if (!siin()) { if (kaua) { kaua = 0; peida(); } return; } semud(); kaua = 1; for (const q of omad) { const g = q.m.g; g.visible = true; q.p.y = W.support(q.p.x, q.p.z, W.ground(q.p.x, q.p.z) + 1); g.position.copy(q.p); const d = hyp(P.p.x - q.p.x, P.p.z - q.p.z), a = d < 7 ? atan2(P.p.x - q.p.x, P.p.z - q.p.z) : q.face; g.rotation.set(0, q.f = (q.f ?? q.face) + G.wrap(a - (q.f ?? q.face)) * Math.min(1, dt * 3), 0); G.pose(q.m, t, 0); kukk(q.m, 1, t + q.i * 2); if (d < 3.4 && !q.tere && !G.says.length) { q.tere = 1; G.say(q, pick(TERE), 2.6, 1.35); G.hiljem(25, () => q.tere = 0); } } },
      opts(o) {
        if (P.sc || P.f || W.ilm || G.S.lugu) return; const s = S(); if (s.oma && !P.car) { const c = G.autod?.find(q => q.id == 'opel'); if (c?.g.visible && !c.oma) { const q = G.loc(0, -2.5, c); if (hyp(P.p.x - q.x, P.p.z - q.z) < 1.7) o.push(G.op('dress', s.seljas ? 'Võta dress seljast' : 'Pane dress selga', () => { pane(!s.seljas); G.say(P, s.seljas ? pick(['neli triipu, üks rohkem kui vaja', 'kõht on peidus, triibud veavad', 'nüüd oskan ma kükitada']) : pick(['tagasi inimeseks', 'triibud jäid nahale', 'jahe hakkas']), 2.4); })); } }
        if (!P.car && siin() && omad && !P.drink && (s.paus || 0) < G.S.t && omad.some(q => hyp(P.p.x - q.p.x, P.p.z - q.p.z) < 1.9)) o.push(G.op('dress_pits', 'Joo semudega pits', () => { s.paus = G.S.t + 60; G.drink('laua'); G.say(omad[0], pick(KYSIN), 2.6, 1.35); }));
      }
    };
  });
}
