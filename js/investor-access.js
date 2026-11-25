/* ═════════════════════════════════════════════════════════════════════
   Kemek investor access — a private selection of the public pipeline for
   one investor, opened two ways:

     • a password, on investor.html, opens that investor's room;
     • a private code, on the pipeline page, filters the list to their deals.

   investor-room/index.json lists the room ids. Each id has two locked files
   (the format js/deal-room.js opens): <id>.room.json — the room, an HTML
   fragment — and <id>.filter.json — { ids: [deal ids] }. The site holds only
   ciphertext, so nothing here says whose selection a file is, or what is in
   it, without the password or the code. Nothing leaves the browser.
   ═════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  const DIR = 'investor-room/';
  // A code is typed by hand, so case, spaces and hyphens do not matter. A password is taken exactly as typed.
  const normCode = s => String(s || '').toUpperCase().replace(/[\s-]+/g, '');

  async function rooms() {
    try { const list = await (await fetch(DIR + 'index.json', { cache: 'no-store' })).json(); return Array.isArray(list) ? list.filter(id => /^[a-z0-9]+$/.test(id)) : []; }
    catch (e) { return []; }
  }

  // Try the secret against every room's file of this kind; the first one it opens wins.
  async function openAny(kind, secret) {
    if (!secret) throw new Error('Nothing entered.');
    for (const id of await rooms()) {
      let payload;
      try { payload = await (await fetch(`${DIR}${id}.${kind}.json`, { cache: 'no-store' })).json(); } catch (e) { continue; }
      try { return await global.KemekRoom.open(payload, secret); } catch (e) { /* not this room */ }
    }
    throw new Error('Not recognised.');
  }

  const openRoom = password => openAny('room', String(password || '').trim());
  async function openFilter(code) {
    const data = JSON.parse(await openAny('filter', normCode(code)));
    const ids = Array.isArray(data.ids) ? data.ids.filter(x => typeof x === 'string' && /^KEM-\d+$/.test(x)) : [];
    if (!ids.length) throw new Error('Not recognised.');
    return ids;
  }

  global.KemekInvestor = { normCode, openRoom, openFilter };
})(typeof window !== 'undefined' ? window : globalThis);
