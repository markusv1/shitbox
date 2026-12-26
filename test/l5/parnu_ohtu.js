// The player of the mission parnu_ohtu for test/l5.js: chops, grills against the mosquitoes, sits out the others, jumps, dodges the slippers, drags everybody to bed and lies down.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, o = () => game.S.lugu?.o || {}, mg = () => M()?.nyyd, tuba = () => game.G.kus?.sees?.room || null;
    // to the arrow, through the doors on the way: in a room one walks
    const mine = async (T, G) => {
      const m = G.G.looMark(); if (!m) return; const uks = { uks: /Mine tuppa|Mine sauna/, 'välja': /Mine välja/, sauna: /Mine sauna/, tuppa: /Mine tuppa/ }[m[3]];
      if (tuba()) await T.kond(m[0], m[2], .9, 6); else await T.margile(uks ? .9 : 1.2); await T.oota(.5); if (uks && T.vajuta(uks)) await T.oota(2.5);
    };
    const nupp = async (T, G, q) => { if (T.vajuta(q)) return true; await mine(T, G); return T.vajuta(q); };
    const oota = async T => { if (M()?.raagib) await T.oota(1); };
    return {
      puud: async (T, G) => { const q = mg(); if (q?.nimi == 'noel') { if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0'); await T.oota(.05); return; } if (!o().puud) await nupp(T, G, /lm:kirves/); else { if (!await nupp(T, G, /lm:ahju/)) await T.vajuta(/lm:halud/); } await T.oota(.3); },
      saiad: async (T, G) => { if (mg()?.nimi != 'grill') { await nupp(T, G, /lm:grill/); await T.oota(.3); return; } for (let i = 0; i < 900; i++) { const q = mg(); if (q?.nimi != 'grill') return; if (q.s > .6) T.vajuta(/Löö sääske/); else { const j = q.saiad.findIndex(s => s.k[s.side] > .85); if (j >= 0) T.vajuta('lm:g' + j); } await T.oota(.15); } },
      saun: async (T, G) => { if (mg()?.nimi != 'saun') { await nupp(T, G, /lm:lavale/); await T.oota(.5); return; } for (let i = 0; i < 600; i++) { const q = mg(); if (q?.nimi != 'saun') return; if (q.tulek > 0 && q.tulek < .7) T.vajuta(/põlvede/); else if (q.keris > .8 && q.leil <= 0 && !q.tulek) T.vajuta(/Viska leili/); await T.oota(.2); } },
      hupe: async (T, G) => { if (mg()?.nimi != 'hype') { if (tuba()) { await mine(T, G); return; } await nupp(T, G, /lm:koori/); await T.oota(.5); return; } for (let i = 0; i < 200 && mg()?.nimi == 'hype'; i++) { if (!T.vajuta(/Võta hoog/)) if (!T.vajuta(/Tee pomm/)) T.vajuta(/Roni sillale/); await T.oota(.3); } },
      valve: async (T, G) => {
        if (tuba()) { await mine(T, G); return; }
        if ((o().viskeid || 0) < 4) { await T.margile(5); for (let i = 0; i < 200 && (o().viskeid || 0) < 4 && G.S.lugu; i++) { G.cv.yaw += .25; G.cv.free = 1; G.key.KeyW = true; await T.oota(.3); } G.key.KeyW = false; return; }
        await oota(T); if (!M()?.raagib && !o().valve) { await T.margile(1.8); await T.oota(.5); T.vajuta(/lm:lepi/); } await T.oota(1);
      },
      tassimine: async (T, G) => {
        if (o().drag) {
          if (T.vajuta(/lm:tomba/)) { await T.oota(.3); return; } if (T.vajuta(/lm:voodi/)) { await T.oota(1); return; }
          const m = G.G.looMark(); if (!m) return; if (m[3] != 'voodi') { if (!await T.kond(m[0], m[2], 1.1, 6) && !tuba()) await T.margile(1); await T.oota(.3); T.vajuta({ uks: /Mine tuppa|Mine sauna/, 'välja': /Mine välja/, sauna: /Mine sauna/, tuppa: /Mine tuppa/ }[m[3]]); await T.oota(2.5); return; }
          if (!await T.kond(m[0], m[2], .8, 6) && !tuba()) await T.margile(1); await T.oota(1.5); return;
        }
        if (T.vajuta(/lm:haara/)) { await T.oota(.3); await T.hoia('KeyS', 1); return; } await mine(T, G); await T.oota(.5); if (!T.leia(/lm:haara/)) { const m = G.G.looMark(); if (m) await T.kond(m[0], m[2], 1.4, 5); }
      },
      magama: async (T, G) => { if (game.G.varu.lovimang?.raagib) { await T.oota(1); return; } if (T.leia(/lm:oota/)) { T.vajuta(/lm:oota/); await T.oota(1); return; } if (!T.vajuta(/lm:noud/)) await nupp(T, G, /lm:magama|lm:noud/); await T.oota(3); }
    };
  }
};
