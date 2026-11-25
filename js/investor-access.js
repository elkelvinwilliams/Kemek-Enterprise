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
  // A code is typed or pasted by hand, so only its letters and digits count: case, spaces, hyphens and any lookalike dash,
  // invisible character or stray punctuation picked up when it is copied from a PDF, an email or a message are ignored.
  // A password is taken as typed (js/deal-room.js also accepts it when a hyphen arrives as a lookalike dash).
  const normCode = s => String(s || '').normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]+/g, '');

  // Fetch a JSON file, trying once more after a short pause; null when it cannot be reached.
  async function getJson(url) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try { const res = await fetch(url, { cache: 'no-store' }); if (res.ok) return await res.json(); } catch (e) { /* try again */ }
      if (!attempt) await new Promise(r => setTimeout(r, 800));
    }
    return null;
  }
  const unreachable = () => Object.assign(new Error('The selection could not be reached.'), { offline: true });

  async function rooms() {
    const list = await getJson(DIR + 'index.json');
    return Array.isArray(list) ? list.filter(id => /^[a-z0-9]+$/.test(id)) : null;
  }

  // Try the secret against every room's file of this kind; the first one it opens wins. If no file can be fetched at all,
  // the error says so (offline: true), so the page does not blame the code or password for a network problem.
  async function openAny(kind, secret) {
    if (!secret) throw new Error('Nothing entered.');
    const ids = await rooms();
    if (!ids) throw unreachable();
    let reached = 0;
    for (const id of ids) {
      const payload = await getJson(`${DIR}${id}.${kind}.json`);
      if (!payload) continue;
      reached++;
      try { return await global.KemekRoom.open(payload, secret); } catch (e) { /* not this room */ }
    }
    if (ids.length && !reached) throw unreachable();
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
