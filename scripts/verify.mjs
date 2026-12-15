import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const manifest = JSON.parse(fs.readFileSync(new URL('migration/inventory.json', root)));
let copied = 0, skipped = 0;
const seen = new Set();
for (const item of manifest.entries) {
  if (item.status === 'already-present') { assert.ok(item.destinations.length); skipped++; continue; }
  assert.equal(item.status, 'transferred');
  assert.ok(!item.destination.startsWith('/') && !item.destination.split('/').includes('..'));
  assert.ok(!seen.has(item.destination)); seen.add(item.destination);
  const bytes = fs.readFileSync(new URL(item.destination, root));
  assert.equal(bytes.length, item.bytes, item.destination);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), item.sha256, item.destination);
  if (item.destination.endsWith('.json')) JSON.parse(bytes);
  assert.doesNotMatch(bytes.toString(), /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}\b|\bsbp_[a-f0-9]{30,}\b/);
  copied++;
}
assert.equal(manifest.comparedProductRepositories.length, 22);
console.log(`Verified ${copied} transferred files/fragments and ${skipped} existing destinations.`);
