// Pärnu, festival LIIVAKAST: Laudur past the gate in the stupidest ways there are. The story is l5/lood/parnu_laudur.js, the card stands outside the gate by the crate.
Ules({ id: 'parnu_laudur', nimi: 'Laudur läbi turva', koht: [-13056.4, 0, 117439.7], r: 4, nupp: 'Alusta salakaubavedu', todo: 'festivali värava ees: pudel sisse ei lähe. peaaegu', tasu: 80, korda: true, vaja: ['lovi_mang'] });
World.lae('lood/lovi_mang.js'); // the core forgets vaja when a saved story is continued, so the mini game kit is fetched with the card
