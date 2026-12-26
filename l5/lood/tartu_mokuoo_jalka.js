// The physics of Möku's table football, no pictures: u runs towards the opponents' goal, v across the table. Rods 3 and 5 are the player's, 0 and 1 his partner's, the rest the two regulars'.
Samm.tartu_mokuoo_jalka = () => {
  const L = 1.5, W = .9, R = .027, VV = .2, NN = [1, 2, 3, 4, 4, 3, 2, 1], ME = [1, 1, 0, 1, 0, 1, 0, 0], clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  return function uus({ kergem = 0, seis = [0, 0], rnd = Math.random } = {}) {
    const vardad = NN.map((n, i) => { const gap = n < 2 ? 0 : [0, .3, .24, .19][n - 1]; return { i, n, gap, meie: ME[i], oma: i == 3 || i == 5, u: -L / 2 + (i + .5) * L / 8, s: 0, vs: 0, raad: n < 2 ? .17 : Math.max(.08, W / 2 - (n - 1) / 2 * gap - .035), lyok: 0, puhka: 0, siht: 0, motle: 0, sihis: 0 }; });
    const b = { u: 0, v: 0, du: 0, dv: 0 }, mees = (r, j) => r.s + (j - (r.n - 1) / 2) * r.gap;
    const lahim = (r, v) => { let k = 0, d = 9; for (let j = 0; j < r.n; j++) { const q = Math.abs(mees(r, j) - v); if (q < d) { d = q; k = j; } } return k; };
    const ulatab = r => Math.abs(b.u - r.u) < .098 && Math.abs(b.v - mees(r, lahim(r, b.v))) < .068;
    let surnud = 0, ootab = .8, kylg = 1, kaua = 0;
    const M = {
      vardad, b, seis: [...seis], mees, lahim, ulatab, get ootab() { return ootab; },
      // the player's rod that has (or is about to have) the ball, and how far off its nearest man is
      get kaes() { return vardad.some(r => r.oma && ulatab(r)); },
      get viga() { const r = [3, 5].map(i => vardad[i]).sort((p, q) => Math.abs(b.u - p.u) - Math.abs(b.u - q.u))[0], v = clamp(b.v + b.dv * .06, -W / 2, W / 2); return v - mees(r, lahim(r, v)); },
      viska() { b.u = (rnd() - .5) * .2; b.v = kylg * (W / 2 - R - .005); b.du = (rnd() - .5) * .5; b.dv = -kylg * (.35 + rnd() * .25); kylg = -kylg; surnud = 0; },
      lyo(r, joud = 1) { if (r.puhka > 0) return false; r.lyok = .2; r.puhka = r.oma ? .7 : .34; return true; },
      // input: { x: -1..1 slide of the player's rods, lyok: true in the frame the button was pressed }. Returns what happened: 'meie' | 'nende' | 'pauk' | 'lyok' | null
      samm(dt, x = 0, lyok = false, keeruta = false) {
        let teade = null;
        if (ootab > 0 && (ootab -= dt) <= 0) M.viska();
        for (const r of vardad) {
          r.lyok -= dt; r.puhka -= dt; const s0 = r.s;
          if (r.oma) { r.s = clamp(r.s + clamp(x, -1, 1) * .85 * dt, -r.raad, r.raad); if (lyok) M.lyo(r); if (keeruta) r.lyok = .5; }
          else {
            const vas = clamp((kaua - 8) / 20, 0, 1), vastane = !r.meie, kiirus = (vastane ? .46 * (1 - .22 * kergem) : .34) * (1 - .75 * vas), hilja = (vastane ? .1 + .07 * kergem : .13) + .25 * vas;
            if ((r.motle -= dt) <= 0) { r.motle = vastane ? .17 + .08 * kergem : .2; const t = b.du * (r.u - b.u) > 0 ? clamp((r.u - b.u) / b.du, 0, .5) : 0; let v = b.v + b.dv * t * .7; const lim = W / 2 - R; if (v > lim) v = 2 * lim - v; if (v < -lim) v = -2 * lim - v; r.siht = clamp(r.s + v - mees(r, lahim(r, v)) + (rnd() - .5) * .05 * (vastane ? 1 + kergem : 1), -r.raad, r.raad); }
            r.s += clamp(r.siht - r.s, -kiirus * dt, kiirus * dt);
            if (ulatab(r)) { if ((r.sihis += dt) > hilja) { M.lyo(r); r.sihis = 0; } } else r.sihis = 0;
          }
          r.vs = (r.s - s0) / Math.max(dt, 1e-4);
        }
        if (ootab > 0) return teade;
        kaua += dt;
        for (let k = 0; k < 4; k++) {
          const h = dt / 4; b.u += b.du * h; b.v += b.dv * h;
          for (const r of vardad) {
            if (Math.abs(b.u - r.u) > .1) continue; const dir = r.meie ? 1 : -1;
            for (let j = 0; j < r.n; j++) {
              const du = b.u - r.u, dv = b.v - mees(r, j);
              if (r.lyok > .08) { if (Math.abs(du) < .098 && Math.abs(dv) < .068) { b.du = dir * (1.35 + rnd() * .5 + (keeruta && r.oma ? .7 : 0)); b.dv = dv * 13 + r.vs * .5 + (rnd() - .5) * (keeruta && r.oma ? 1.6 : .35); r.lyok = .08; if (r.oma) r.puhka = .3; teade = 'lyok'; } }
              else { const pu = .018 + R - Math.abs(du), pv = .028 + R - Math.abs(dv); if (pu > 0 && pv > 0) { if (pu < pv) { const s = Math.sign(du) || -dir; b.u += s * pu; if (b.du * s < 0) b.du *= -.55; } else { const s = Math.sign(dv) || 1; b.v += s * pv; if (b.dv * s < 0) b.dv *= -.55; b.dv += r.vs * .6; } } }
            }
          }
          const vl = W / 2 - R, ul = L / 2 - R;
          if (Math.abs(b.v) > vl) { b.v = Math.sign(b.v) * vl; b.dv *= -.8; if (Math.abs(b.dv) > .5) teade ||= 'pauk'; }
          if (Math.abs(b.u) > ul) { if (Math.abs(b.v) < VV) { const meie = b.u > 0; M.seis[meie ? 0 : 1]++; ootab = 1.3; kaua = 0; b.u = meie ? L / 2 + .02 : -L / 2 - .02; b.du = b.dv = 0; return meie ? 'meie' : 'nende'; } b.u = Math.sign(b.u) * ul; b.du *= -.7; teade ||= 'pauk'; }
        }
        const f = Math.exp(-.45 * dt); b.du *= f; b.dv *= f; const v = Math.hypot(b.du, b.dv); if (v > 2.6) { b.du *= 2.6 / v; b.dv *= 2.6 / v; }
        // an old table: a ball that stops rolls on by itself
        if (v < .09) { if ((surnud += dt) > .7) { surnud = 0; b.du = (rnd() - .5) * .8; b.dv = (rnd() - .5) * .8 - Math.sign(b.v) * .25; teade = 'pauk'; } } else surnud = 0;
        return teade;
      }
    };
    return M;
  };
};
