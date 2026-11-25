/* ═════════════════════════════════════════════════════════════════════
   Kemek rooms — lock a room in the browser (WebCrypto), the mirror of
   js/deal-room.js. Used where the person who owns a password sets it
   themselves, so the password never has to be typed anywhere else.

   Writes the same v1 file tools/lock-page.cjs writes: { v, kdf, salt, iv, ct }
   — AES-256-GCM under a key derived from the password (PBKDF2-SHA256,
   310,000 rounds). Nothing leaves the browser.
   ═════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  const ROUNDS = 310000;
  const b64 = buf => { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s); };

  async function lock(plain, password) {
    if (!password) throw new Error('A password is needed.');
    const subtle = global.crypto.subtle, enc = new TextEncoder();
    const salt = global.crypto.getRandomValues(new Uint8Array(16)), iv = global.crypto.getRandomValues(new Uint8Array(12));
    const material = await subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ROUNDS, hash: 'SHA-256' }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, key, typeof plain === 'string' ? enc.encode(plain) : plain);
    return { v: 1, kdf: 'PBKDF2-SHA256-310000', salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }

  global.KemekRoomLock = { lock };
})(typeof window !== 'undefined' ? window : globalThis);
