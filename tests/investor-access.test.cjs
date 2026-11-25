// Investor access: a password opens an investor's room and a private code filters the pipeline to their deals.
// The browser-side lock (js/room-lock.js) must write files the opener (js/deal-room.js) and the Node lock tool agree on,
// and everything published under investor-room/ must be ciphertext. Test secrets only — real ones are never committed.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const root = path.join(__dirname, '..');
const { lockFragment } = require(path.join(root, 'tools', 'lock-page.cjs'));
require(path.join(root, 'js', 'deal-room.js'));
require(path.join(root, 'js', 'room-lock.js'));
require(path.join(root, 'js', 'investor-access.js'));
const { open } = globalThis.KemekRoom, { lock } = globalThis.KemekRoomLock, { normCode } = globalThis.KemekInvestor;
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

test('a room locked in the browser opens with its password and refuses another', async () => {
  const room = await lock('<p>Kemek test selection · £85,000 · three sales</p>', 'test-investor-password');
  assert.equal(room.v, 1); assert.equal(room.kdf, 'PBKDF2-SHA256-310000');
  assert.equal(bytes(room.salt).length, 16); assert.equal(bytes(room.iv).length, 12);
  assert.equal(await open(room, 'test-investor-password'), '<p>Kemek test selection · £85,000 · three sales</p>');
  await assert.rejects(open(room, 'test-not-the-password'));
  await assert.rejects(lock('<p>x</p>', ''));
});

test('the browser lock and the Node lock tool write the same kind of file', async () => {
  const a = await lock('same room', 'test-shared'), b = lockFragment(Buffer.from('same room'), ['test-shared']);
  assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
  assert.equal(bytes(a.ct).length, bytes(b.ct).length);   // same plaintext → same ciphertext length (text + 16-byte tag)
  assert.equal(await open(b, 'test-shared'), 'same room');
});

test('a private code ignores case, spaces and hyphens; a filter file holds deal ids', async () => {
  assert.equal(normCode(' kx-7q2m 9wtp '), 'KX7Q2M9WTP');
  const filter = await lock(JSON.stringify({ ids: ['KEM-193', 'KEM-206'] }), normCode('kx-7q2m-9wtp'));
  assert.deepEqual(JSON.parse(await open(filter, normCode('KX 7Q2M 9WTP'))).ids, ['KEM-193', 'KEM-206']);
  await assert.rejects(open(filter, normCode('KX-0000-0000')));
});

test('investor-room/ holds an index of room ids and, for each, two well-formed locked files with no readable content', () => {
  const dir = path.join(root, 'investor-room');
  const ids = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
  assert.ok(Array.isArray(ids));
  const expected = new Set(['index.json']);
  for (const id of ids) {
    assert.match(id, /^[a-z0-9]+$/, `${id}: a room id is lower-case letters and digits, and names nobody`);
    for (const kind of ['room', 'filter']) {
      const f = `${id}.${kind}.json`; expected.add(f);
      const room = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      assert.deepEqual(Object.keys(room).sort(), ['ct', 'iv', 'kdf', 'salt', 'v'], `${f}: only the locked payload`);
      assert.equal(room.v, 1, `${f}: version`); assert.equal(room.kdf, 'PBKDF2-SHA256-310000', `${f}: kdf`);
      assert.equal(bytes(room.salt).length, 16, `${f}: salt`); assert.equal(bytes(room.iv).length, 12, `${f}: iv`);
      assert.ok(bytes(room.ct).length > 16, `${f}: ciphertext`);
    }
  }
  for (const f of fs.readdirSync(dir)) assert.ok(expected.has(f), `${f}: not listed in investor-room/index.json`);
});

test('a code or password copied with a lookalike dash, an invisible character or stray punctuation still opens', async () => {
  assert.equal(normCode('kx–7q2m‑9wtp.'), 'KX7Q2M9WTP');           // en dash, non-breaking hyphen, full stop
  assert.equal(normCode('​KX‐ 7Q2M -9WTP﻿'), 'KX7Q2M9WTP'); // zero-width space, hyphen, no-break space, BOM
  const room = await lock('<p>test room</p>', 'Test-Bird-Code-9AB');
  assert.equal(await open(room, 'Test‑Bird–Code‐9AB'), '<p>test room</p>');
  assert.equal(await open(room, ' Test-Bird-Code-9AB​ '), '<p>test room</p>');
  await assert.rejects(open(room, 'Test-Bird-Code-9AC'));
});

test('the Pages workflow publishes every page on the site and both locked-room folders', () => {
  const wf = fs.readFileSync(path.join(root, '.github', 'workflows', 'deploy.yml'), 'utf8');
  const copied = new Set((wf.match(/^\s*cp ([^\n]*\.html[^\n]*) _site\/\s*$/m) || ['', ''])[1].split(/\s+/));
  for (const page of fs.readdirSync(root).filter(f => f.endsWith('.html'))) assert.ok(copied.has(page), `${page} is not published by deploy.yml`);
  for (const dir of ['deal-room', 'investor-room']) assert.ok(wf.includes(`cp -r ${dir} _site/`), `${dir}/ is not published by deploy.yml`);
});
