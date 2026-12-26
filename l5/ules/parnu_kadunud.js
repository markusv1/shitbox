// Pärnu, festival LIIVAKAST: one of the gang is lost in the crowd and only his phone knows. The story is l5/lood/parnu_kadunud.js, the card stands inside the gate.
Ules({ id: 'parnu_kadunud', nimi: 'Kadunud sõber', koht: [-13049.5, 0, 117458], r: 4, nupp: 'Alusta sõbra otsimist', todo: 'festivalil on üks meie oma puudu. telefon heliseb', tasu: 80, korda: true, vaja: ['lovi_mang'] });
World.lae('lood/lovi_mang.js'); // the core forgets vaja when a saved story is continued, so the mini game kit is fetched with the card
