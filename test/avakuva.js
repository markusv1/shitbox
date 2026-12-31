// One Home Screen app across level changes, also when published below /shitbox/ on Pages.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f));
const manifest = JSON.parse(read('manifest.webmanifest'));
assert.equal(manifest.display, 'standalone');
const pages = JSON.parse(read('salv.js').toString().match(/LEVELID: (\[.*?\])/)[1].replaceAll("'", '"'));
function icon(file, size) {
  const b = read(file);
  assert.equal(b.toString('ascii', 1, 4), 'PNG');
  assert.equal(b.readUInt32BE(16), size);
  assert.equal(b.readUInt32BE(20), size);
}
icon('apple-touch-icon.png', 180);
for (const size of [192, 512]) icon(manifest.icons.find(i => i.sizes == size + 'x' + size).src, size);
for (const f of pages) {
  const html = read(f).toString();
  assert.match(html, /name="viewport"[^>]+viewport-fit=cover/, f);
  assert.match(html, /rel="apple-touch-icon"[^>]+href="apple-touch-icon.png"/, f);
  assert.match(html, /name="apple-mobile-web-app-capable" content="yes"/, f);
  for (const root of ['https://example.org/', 'https://example.org/shitbox/']) {
    const url = new URL(f + '?jatka=1', root);
    const m = new URL(html.match(/rel="manifest" href="([^"]+)"/)[1], url);
    assert.equal(m.href, root + 'manifest.webmanifest');
    for (const key of ['scope', 'id', 'start_url']) assert.equal(new URL(manifest[key], m).href, root);
  }
}
console.log(pages.length + ' levels share one app and valid icon sizes');
