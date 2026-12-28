import { writeFileSync } from 'node:fs';

// QR Code Model 2, version 3, error correction L, byte mode, mask 0.
const url = 'https://evan-75.github.io/PinguPugging/';
const bytes = [...new TextEncoder().encode(url)];
if (bytes.length > 53) throw new Error('Adressen er for lang for QR-versjonen.');
const bits = [];
const append = (value, count) => {
  for (let i = count - 1; i >= 0; i--) bits.push((value >>> i) & 1);
};
append(4, 4);
append(bytes.length, 8);
bytes.forEach(byte => append(byte, 8));
append(0, Math.min(4, 440 - bits.length));
while (bits.length % 8) bits.push(0);
const data = [];
for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
for (let i = 0; data.length < 55; i++) data.push(i % 2 ? 0x11 : 0xec);
function multiply(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}
let divisor = [1];
let root = 1;
for (let i = 0; i < 15; i++) {
  const next = Array(divisor.length + 1).fill(0);
  divisor.forEach((v, j) => { next[j] ^= v; next[j + 1] ^= multiply(v, root); });
  divisor = next;
  root = multiply(root, 2);
}
const remainder = [...data, ...Array(15).fill(0)];
for (let i = 0; i < data.length; i++) {
  const factor = remainder[i];
  divisor.forEach((v, j) => { remainder[i + j] ^= multiply(v, factor); });
}
const stream = [...data, ...remainder.slice(-15)].flatMap(v => Array.from({ length: 8 }, (_, i) => (v >>> (7 - i)) & 1));
const size = 29;
const grid = Array.from({ length: size }, () => Array(size).fill(null));
const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < size && y < size) grid[y][x] = v; };
for (const [cx, cy] of [[3, 3], [25, 3], [3, 25]]) {
  for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const d = Math.max(Math.abs(dx), Math.abs(dy));
    set(cx + dx, cy + dy, d !== 2 && d !== 4);
  }
}
for (let i = 8; i < size - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++)
  set(22 + dx, 22 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
const format = 0x77c4;
const bit = i => ((format >>> i) & 1) !== 0;
for (let i = 0; i <= 5; i++) set(8, i, bit(i));
set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
set(8, size - 8, true);
let index = 0;
for (let right = size - 1; right >= 1; right -= 2) {
  if (right === 6) right = 5;
  for (let vert = 0; vert < size; vert++) {
    const y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
    for (let j = 0; j < 2; j++) {
      const x = right - j;
      if (grid[y][x] !== null) continue;
      const value = stream[index++] ?? 0;
      set(x, y, Boolean(value ^ Number((x + y) % 2 === 0)));
    }
  }
}
const path = grid.flatMap((row, y) => row.flatMap((v, x) => v ? [`M${x + 4} ${y + 4}h1v1h-1z`] : [])).join('');
writeFileSync('public/share-qr.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 37 37" shape-rendering="crispEdges"><rect width="37" height="37" fill="white"/><path d="${path}" fill="#111"/></svg>\n`);
