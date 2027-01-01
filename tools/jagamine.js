// Social crawlers read the original HTML. Run node tools/jagamine.js after editing the copy.
const fs = require('fs'), path = require('path');
const pages = {
  'index.html': ['Shitbox – saunast suurele teele', 'Küta saun kuumaks, aja sõbrad Opelisse ja proovi jõuda Võrru enne, kui auto järve satub. Mängi otse brauseris.'],
  'level2.html': ['Shitbox – Opeliga maanteel', 'Sõbrad on autos ja Võru ootab. Kas püsid teel või paned Opelile propelleri külge?'],
  'level3.html': ['Shitbox – Võru saun', 'Päästa Gergor pagasnikust, tee lumeinglit ja meelita koer sauna.'],
  'level4.html': ['Shitbox – Tallinn', 'Hüppa tõuksile või võta takso. Kui palju pahandust jõuad Tallinnas ühe õhtuga teha?'],
  'eesti.html': ['Shitbox – Rapla ja Eesti teed', 'Võta suund Raplasse, hüppa rongile ja vaata, kuhu Eesti teed sind viivad.']
};
const site = 'https://shitbox-eta.vercel.app/';
const image = site + 'shitbox-opel.jpg';
const alt = 'Shitbox – sõbrad kihutavad halli Opeliga päikeseloojangus järveäärsest saunast mööda.';
function card(file) {
  const [title, description] = pages[file];
  const url = site + (file === 'index.html' ? '' : file);
  return `<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<meta name="description" content="${description}">
<meta property="og:site_name" content="Shitbox">
<meta property="og:type" content="website">
<meta property="og:locale" content="et_EE">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${alt}">`;
}
module.exports = card;

if (require.main === module) {
  for (const file of Object.keys(pages)) {
    const target = path.join(__dirname, '..', file), html = fs.readFileSync(target, 'utf8');
    const block = /<!-- jagamine -->[\s\S]*?<!-- jagamine lõpp -->/;
    const updated = '<!-- jagamine -->\n' + card(file) + '\n<!-- jagamine lõpp -->';
    if (!block.test(html)) throw Error('Puudub jagamise plokk: ' + file);
    const next = html.replace(block, () => updated);
    if (html === next) continue;
    if (process.argv.includes('--kontroll')) throw Error(file + ': node tools/jagamine.js');
    fs.writeFileSync(target, next);
  }
}
