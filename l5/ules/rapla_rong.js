// Rapla: one of the gang fell asleep on the train with everybody's money and keys. The story is l5/lood/rapla_rong.js, the card stands on the platform.
Ules({ id: 'rapla_rong', nimi: 'Magaja rongis', linn: 'Rapla', koht: [5862.3, 0, 48299.8], r: 5, nupp: 'Otsi magajat rongist', todo: 'üks meie oma sõitis rahaga minema', tasu: 60, korda: true, vaja: ['lovi_mang'] });
World.lae('lood/lovi_mang.js'); // the core forgets vaja when a saved story is continued, so the mini game kit is fetched with the card
