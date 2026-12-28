import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve, extname, relative } from 'node:path';

const dist = resolve('dist');
let html = readFileSync(resolve(dist, 'index.html'), 'utf8');
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, path) => {
  let javascript = readFileSync(resolve(dist, path), 'utf8');
  const mime = { '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
  for (const folder of ['themes', 'brand', 'icons']) {
    const directory = resolve(dist, folder);
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    const file = resolve(entry.parentPath ?? entry.path, entry.name);
    const type = mime[extname(file).toLowerCase()];
    if (!entry.isFile() || !type) continue;
    const path = './' + folder + '/' + relative(directory, file).replaceAll('\\', '/');
    const data = 'data:' + type + ';base64,' + readFileSync(file).toString('base64');
    javascript = javascript.replaceAll(path, data);
    }
  }
  return '<script type="module">' + javascript.replaceAll('</script', '<\\/script') + '</script>';
});
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, path) =>
  '<style>' + readFileSync(resolve(dist, path), 'utf8') + '</style>');
html = html.replace(/<link rel="manifest"[^>]*>/g, '');
html = html.replaceAll('./share-qr.svg', 'data:image/svg+xml;base64,' + readFileSync(resolve(dist, 'share-qr.svg')).toString('base64'));
writeFileSync('PinguPugging-preview.html', html);
console.log('Skrev PinguPugging-preview.html');
