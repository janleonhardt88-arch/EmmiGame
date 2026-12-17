// Aus dem Projektordner mit node tests/book.mjs, ohne Browser oder Zusatzpakete.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { PLANTS, ANIMALS, DECOS } from '../app/js/data.js';
import { HOUSE_STAGES, FURNITURE } from '../app/js/house-data.js';

const root = new URL('../app/', import.meta.url);
const file = path => new URL(path, root);
const read = path => readFileSync(file(path), 'utf8');
const files = runInNewContext(read('sw.js') + '\nFILES', { self: { addEventListener() {} } });
assert.equal(new Set(files).size, files.length, 'Doppelte Cache-Einträge');
for (const path of files) assert.ok(existsSync(file(path)), path);
const check = path => assert.ok(files.includes(path), 'Fehlt offline: ' + path);
for (const name of readdirSync(file('book/'))) {
  check('book/' + name);
  const bytes = readFileSync(file('book/' + name));
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
  assert.equal(bytes.readUInt32LE(4), bytes.length - 8, name);
}
for (const {src, sizes} of JSON.parse(read('manifest.webmanifest')).icons) {
  check(src);
  const icon = readFileSync(file(src));
  assert.equal(icon.readUInt32BE(16) + 'x' + icon.readUInt32BE(20), sizes);
}
for (const [, path] of read('css/book.css').matchAll(/url\('\.\.\/(book\/[^']+)'\)/g)) check(path);
const picture = id => check('book/' + id + '.webp');
for (const [type, plant] of Object.entries(PLANTS)) {
  picture(type);
  for (let n = 0; n < plant.water; n++) picture(type + '-' + n);
}
for (const type of Object.keys(ANIMALS)) for (const pose of ['', '-hello', '-move']) picture(type + pose);
for (const type of Object.keys(DECOS)) picture(type === 'rainbow' ? 'room-rainbow' : type);
for (let i = 0; i <= HOUSE_STAGES.length; i++) picture('build-' + i);
for (const [key, item] of Object.entries(FURNITURE)) if (!item.svg) picture(key === 'star' ? key : 'room-' + key);
console.log(files.length, 'Offline-Einträge und', readdirSync(file('book/')).length, 'WebP-Motive geprüft.');
