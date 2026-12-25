// Mau Mau, the card game the boys play on their phones in the burger places. G.varu.maumau.mangi({ kes: ['boge', 'kerb'], panus, labi(tulemus) }) opens it from anywhere; without kes whoever is near plays.
// First the rules alone (Mau, plain JSON, tested by tools/l4/maumau.js without a browser), then the friends, their talk and the phone.
{
  // a card is 0..31: suit c >> 3 (0 ärtu, 1 ruutu, 2 poti, 3 risti), rank c & 7 (7 8 9 10 S E K Ä). g: { n players, kaed hands, pakk to draw from, hunnik played, soov wished suit or -1, v cards waiting for the next one, kord whose turn, votnud he has drawn, mau who has said it, unus who forgot it or -1, voit winner or -1, kaike }
  const SEITSE = 0, KAHEKSA = 1, SOLDAT = 4, mast = c => c >> 3, aste = c => c & 7, PUNKT = [7, 8, 9, 10, 20, 10, 10, 11];
  const Mau = {
    mast, aste, PUNKT, SEITSE, KAHEKSA, SOLDAT,
    sega(l, r = Math.random) { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; },
    uus(n, r = Math.random, algab = 0) { const pakk = Mau.sega([...Array(32).keys()], r), kaed = Array.from({ length: n }, () => pakk.splice(-5)); let i = pakk.length - 1; while ([SEITSE, KAHEKSA, SOLDAT].includes(aste(pakk[i]))) i--; if (i < 0) return Mau.uus(n, r, algab); return { n, kaed, hunnik: pakk.splice(i, 1), pakk, soov: -1, v: 0, kord: algab % n, votnud: false, mau: Array(n).fill(false), unus: -1, voit: -1, kaike: 0 }; },
    peal: g => g.hunnik[g.hunnik.length - 1],
    sobib(g, c) { const p = Mau.peal(g); if (g.v) return aste(c) == SEITSE; if (aste(c) == SOLDAT) return aste(p) != SOLDAT; return g.soov >= 0 ? mast(c) == g.soov : mast(c) == mast(p) || aste(c) == aste(p); },
    saab: (g, i) => g.voit < 0 && g.kord == i ? g.kaed[i].filter(c => Mau.sobib(g, c)) : [],
    jargmine: (g, i, k = 1) => (i + k) % g.n,
    // lays a card; false when it may not. soov is needed with a jack only
    lao(g, i, c, soov, r = Math.random) {
      if (g.voit >= 0 || g.kord != i || !g.kaed[i].includes(c) || !Mau.sobib(g, c) || aste(c) == SOLDAT && !(soov >= 0 && soov < 4)) return false;
      g.kaed[i].splice(g.kaed[i].indexOf(c), 1); Mau.peale(g, i, c, soov); return true;
    },
    peale(g, i, c, soov) { g.hunnik.push(c); g.soov = aste(c) == SOLDAT ? soov : -1; if (aste(c) == SEITSE) g.v += 2; g.votnud = false; g.kaike++; g.unus = g.kaed[i].length == 1 && !g.mau[i] ? i : -1; if (!g.kaed[i].length) { g.voit = i; g.v = 0; return; } g.kord = Mau.jargmine(g, i, aste(c) == KAHEKSA ? 2 : 1); },
    // one card from the pile; an empty pile is the played cards shuffled again. undefined when every card is in somebody's hand
    yks(g, r) { if (!g.pakk.length && g.hunnik.length > 1) g.pakk = Mau.sega(g.hunnik.splice(0, g.hunnik.length - 1), r); return g.pakk.pop(); },
    lisa(g, i, n, r) { const l = []; while (n--) { const c = Mau.yks(g, r); if (c === undefined) break; l.push(c); g.kaed[i].push(c); } if (l.length) g.mau[i] = false; if (g.unus == i && l.length) g.unus = -1; return l; },
    // draws on his turn: what the sevens ask (then his turn is over), else one card, once. null when it may not
    vota(g, i, r = Math.random) { if (g.voit >= 0 || g.kord != i || g.votnud) return null; if (g.v) { const l = Mau.lisa(g, i, g.v, r); g.v = 0; Mau.lopeta(g, i); return l; } const l = Mau.lisa(g, i, 1, r); if (!l.length && Mau.saab(g, i).length) return null; g.votnud = true; return l; },
    lopeta(g, i) { g.votnud = false; g.kaike++; g.unus = -1; g.kord = Mau.jargmine(g, i); },
    edasi(g, i) { if (g.voit >= 0 || g.kord != i || !g.votnud) return false; Mau.lopeta(g, i); return true; },
    vahele(g, i) { if (g.voit >= 0 || g.kord != i || g.v) return false; Mau.lopeta(g, i); return true; }, // he is not at the table just now
    // says it with the last card in the hand, or before laying the last but one
    mau(g, i) { if (g.voit >= 0 || g.kaed[i].length > 2 || g.kaed[i].length == 2 && g.kord != i) return false; g.mau[i] = true; if (g.unus == i) g.unus = -1; return true; },
    karista(g, i, r = Math.random) { if (g.unus != i || g.voit >= 0) return null; g.unus = -1; return Mau.lisa(g, i, 2, r); },
    // Alx: a card of his disappears under the played ones, or a wrong one is laid as if nothing happened. tagasi() puts it right again when he is caught, two more on top
    peida(g, i, c) { const k = g.kaed[i], j = k.indexOf(c); if (g.voit >= 0 || j < 0 || k.length < 3) return false; k.splice(j, 1); g.hunnik.unshift(c); return true; },
    vale(g, i, c) { const k = g.kaed[i], j = k.indexOf(c); if (g.voit >= 0 || g.kord != i || g.v || j < 0 || k.length < 3 || [SEITSE, KAHEKSA, SOLDAT].includes(aste(c)) || Mau.sobib(g, c)) return null; const enne = { soov: g.soov, votnud: g.votnud }; k.splice(j, 1); Mau.peale(g, i, c); return enne; },
    tagasi(g, i, c, enne, r = Math.random) { const j = enne ? g.hunnik.length - 1 : g.hunnik.indexOf(c); if (g.hunnik[j] === c && g.voit < 0 && g.hunnik.length > 1) { g.hunnik.splice(j, 1); g.kaed[i].push(c); if (enne) g.soov = enne.soov; } return Mau.lisa(g, i, 2, r); },
    punktid: g => g.kaed.map(k => k.reduce((s, c) => s + PUNKT[aste(c)], 0)),
    // who has the most points in the hand; of equals the one who comes later after the winner
    kaotaja(g) { const p = Mau.punktid(g); let b = -1; for (let k = 1; k < g.n; k++) { const i = (g.voit + k) % g.n; if (b < 0 || p[i] >= p[b]) b = i; } return b; },
    korras(g) { const l = [...g.kaed.flat(), ...g.pakk, ...g.hunnik]; return l.length == 32 && new Set(l).size == 32 && g.hunnik.length > 0; },

    // what somebody does on his turn, by his character: { lao: c, soov } | { vota: 1 } | { edasi: 1 }. nahtud: hand of the next player somebody has seen
    motle(g, i, kes = 'geg', r = Math.random, nahtud = null) {
      const k = g.kaed[i], l = Mau.saab(g, i), pick = a => a[Math.floor(r() * a.length)], eri = c => [SEITSE, KAHEKSA, SOLDAT].includes(aste(c)); if (!l.length) return g.votnud ? { edasi: 1 } : { vota: 1 }; const tyhi = !g.pakk.length && g.hunnik.length < 2;
      // Kak keeps the good ones for later. Later never comes
      if (kes == 'euro' && !g.votnud && !tyhi && k.length > 1) { if (g.v && r() < .6) return { vota: 1 }; if (l.every(eri) && r() < .75) return { vota: 1 }; if (!g.v && r() < .16) return { vota: 1 }; } if (kes == 'geg' && !g.votnud && !tyhi && r() < .15) return { vota: 1 };
      const loe = s => k.filter(c => mast(c) == s).length, hind = c => ({ habe: PUNKT[aste(c)] + (aste(c) == SEITSE ? 30 : 0), vargas: (aste(c) == SEITSE || aste(c) == KAHEKSA ? 25 : aste(c) == SOLDAT ? -5 : 0) + loe(mast(c)), kerb: loe(mast(c)) * 2 + r() * 6, euro: eri(c) ? -20 + loe(mast(c)) : loe(mast(c)) * 3 + PUNKT[aste(c)] / 5, boge: r() * 10 + (aste(c) == SOLDAT ? -4 : 0), geg: r() })[kes] ?? r();
      let b = l[0], bv = -1e9; for (const c of l) { const v = hind(c) + r() * .01; if (v > bv) { bv = v; b = c; } } if (aste(b) != SOLDAT) return { lao: b };
      const yle = k.filter(c => c != b && aste(c) != SOLDAT); let s = kes == 'geg' || !yle.length ? Math.floor(r() * 4) : [0, 1, 2, 3].sort((x, y) => yle.filter(c => mast(c) == y).length - yle.filter(c => mast(c) == x).length)[0]; if (nahtud && kes != 'geg') { const puudu = [0, 1, 2, 3].filter(m => !nahtud.some(c => mast(c) == m)); if (puudu.length) s = puudu.sort((x, y) => yle.filter(c => mast(c) == y).length - yle.filter(c => mast(c) == x).length)[0]; } return { lao: b, soov: s };
    }
  };
  if (typeof window == 'undefined') globalThis.MauReeglid = Mau;
}
