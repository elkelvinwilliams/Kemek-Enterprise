/* ══════════════════════════════════════════════════════════════════════════
   Kemek Deal Pipeline — public UI (cards, filters, comparison table,
   Conservative / Base / Upside calculator, evidence drawer, detail page).
   Reads window.KEMEK_PIPELINE (public dataset) + window.KemekPipeline (engine).
   Only fields the admin has published are present in the public dataset, so
   nothing private can be rendered here even by accident.
   ══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';
  const D = window.KEMEK_PIPELINE, E = window.KemekPipeline;
  if (!D || !E) return;
  const { gbp, gbpK, pct, range } = E;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = (d, f) => (d.public_fields || []).includes(f) && d[f] !== undefined && d[f] !== null;
  const fmtDate = iso => { const [y, m, d] = (iso || '').split('-'); return d ? `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m - 1]} ${y}` : ''; };
  const confClass = c => /low/i.test(c) ? 'conf-low' : /high/i.test(c) ? 'conf-high' : 'conf-med';
  const stageClass = s => /GO/.test(s) ? 'stage-go' : /Passed/.test(s) ? 'stage-passed' : /Shortlist/.test(s) ? 'stage-short' : 'stage-screen';
  const base = d => E.runCase(D, d, 'Base');

  /* ─── Photographs: optional `photos` on a record, [{ src, alt }], local files under assets/deals only ─ */
  const photosOf = d => (Array.isArray(d.photos) ? d.photos : [])
    .filter(p => p && typeof p.src === 'string' && /^assets\/deals\/[\w\-./]+$/.test(p.src) && !p.src.includes('..'));
  const cardPhoto = (d) => {
    const ph = photosOf(d); if (!ph.length) return '';
    return `<a class="deal-card__photo" href="deal.html?id=${encodeURIComponent(d.id)}"><img src="${esc(ph[0].src)}" alt="${esc(ph[0].alt || '')}" loading="lazy" decoding="async"><span class="deal-card__photo-count">${ph.length} photo${ph.length > 1 ? 's' : ''}</span></a>`;
  };
  const photoGallery = (d) => {
    const ph = photosOf(d); if (!ph.length) return '';
    return `<section class="mt-10 deal-photos"><span class="section-label">Photographs</span><span class="accent-line"></span>
      <div class="deal-gallery">${ph.map((p, k) => `<figure><a href="${esc(p.src)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="${esc(p.alt || '')}" loading="${k < 3 ? 'eager' : 'lazy'}" decoding="async"></a>${p.alt ? `<figcaption>${esc(p.alt)}</figcaption>` : ''}</figure>`).join('')}</div>
      <p class="deal-photos__credit">Photographs: the selling agent's marketing images.</p></section>`;
  };

  /* ─── Card ────────────────────────────────────────────────────────────── */
  const card = (d, i) => {
    const b = base(d);
    const cash = d.value_kind && /income/i.test(d.value_kind);
    const na = !d.value[1];
    const valNote = d.value_source ? `<b style="color:var(--ink);font-style:normal">${esc(d.value_source)}</b>.` : 'Analytical range — not a valuation.';
    return `
    <article class="deal-card reveal" data-id="${esc(d.id)}" style="transition-delay:${(i % 3) * 0.08}s">
      <div class="deal-card__media ph-prop-${(i % 6) + 1} ph-sheen">
        <span class="deal-card__id">${esc(d.id)}</span>
        <span class="deal-badge ${stageClass(d.stage)}">${esc(d.stage)}</span>${d.pinned ? '<span class="deal-badge" style="background:var(--gold);color:#0A1A30;top:40px">No. 1 · live deal</span>' : ''}
      </div>${cardPhoto(d)}
      <div class="deal-card__body">
        <span class="section-label" style="margin-bottom:.35rem">${esc(d.category)} · ${esc(d.nation)}</span>
        <h3 class="font-serif text-2xl text-ink leading-tight">${esc(d.headline)}</h3>
        <p class="deal-card__area">${esc(d.area)}${d.outcode ? ' · ' + esc(d.outcode) : ''} — ${esc(d.type)}${d.config ? ' · ' + esc(d.config) : ''}</p>
        <dl class="deal-kv">
          <div><dt>Purchase price</dt><dd>${d.guide[1] ? esc(d.guide_label || range(d.guide[0], d.guide[1])) : '<span class="na">' + esc(d.guide_label || 'Not published') + '</span>'}</dd></div>
          <div><dt>${cash ? 'Income value' : 'Indicative end value'}</dt><dd>${na ? '<span class="na">Not assessed</span>' : range(d.value[0], d.value[2]) + `<small>base ${gbpK(d.value[1])}</small>`}</dd></div>
          <div><dt>Base uplift</dt><dd class="${!na && b.gross_uplift < 0 ? 'neg' : ''}">${na ? '<span class="na">—</span>' : gbpK(b.gross_uplift) + `<small>${pct(b.gross_uplift_pct)} of price</small>`}</dd></div>
          <div><dt>Confidence</dt><dd><span class="conf ${confClass(d.confidence)}">${esc(d.confidence)}</span></dd></div>
        </dl>
        <p class="deal-card__note">${d.auction_date ? `<b style="color:var(--ink);font-style:normal">Key date ${fmtDate(d.auction_date)}</b> · ` : ''}${na ? '<b style="color:#8E2E22;font-style:normal">End value not yet assessed</b> — screening lead only.' : (cash ? 'Commercial — valued on rent ÷ yield, not GDV.' : valNote)} Checked ${fmtDate(d.date_checked)}.</p>
        <div class="deal-card__actions">
          <a class="btn-ink" href="deal.html?id=${encodeURIComponent(d.id)}">View deal</a>
          <button class="btn-outline-dark" data-calc="${esc(d.id)}">Run the numbers</button>
          <button class="deal-link" data-evidence="${esc(d.id)}">Evidence &amp; sources</button>
        </div>
      </div>
    </article>`;
  };

  /* ─── Calculator (modal on the pipeline page, inline on the detail page) ─ */
  const ASSUMPTION_GROUPS = [
    ['Purchase', ['bid_premium_pct', 'auction_fee', 'legal', 'survey']],
    ['Works', ['refurb', 'professional', 'contingency_pct']],
    ['Finance', ['ltv_pct', 'rate_month_pct', 'term_months', 'arrangement_pct']],
    ['Exit', ['exit_agent_pct', 'exit_legal']],
  ];
  const ROWS = [
    ['acquisition', 'Acquisition price'], ['auction_fee', 'Buyer / admin fee'], ['tax', 'Transaction tax (SDLT / LTT / LBTT)'],
    ['legal', 'Legal / conveyancing'], ['survey', 'Survey'], ['refurb', 'Refurbishment'], ['professional', 'Professional / planning'],
    ['contingency', 'Contingency'], ['finance', 'Finance (interest + arrangement)'], ['total_cost', 'TOTAL PROJECT COST', 'strong'],
    ['end_value', 'End value (indicative)', 'strong'], ['gross_uplift', 'Gross value uplift'], ['gross_profit', 'Gross project profit'],
    ['exit_costs', 'Exit costs'], ['net_profit', 'NET PROFIT', 'strong'], ['equity', 'Required equity'],
    ['roi', 'ROI (on equity)', 'pct'], ['roc', 'Return on cost', 'pct'], ['margin', 'Gross margin', 'pct'],
  ];
  const liveByDeal = {};
  const assumptionInputs = (d) => {
    const cur = E.assumptionsFor(D, d, liveByDeal[d.id]);
    return ASSUMPTION_GROUPS.map(([g, keys]) => `
      <fieldset class="calc-group"><legend>${g}</legend>
      ${keys.map(k => {
        const a = D.assumptions.find(x => x.key === k); if (!a) return '';
        const v = cur[k]; const tbd = v === null || v === undefined || v === '';
        return `<label class="calc-field ${tbd ? 'is-tbd' : ''}" title="${esc(a.note)}">
          <span>${esc(a.label)} <em>${esc(a.unit)}</em>${tbd ? '<b>TBD</b>' : ''}</span>
          <input type="number" step="any" data-key="${k}" value="${tbd ? '' : v}" placeholder="${tbd ? 'enter a quote' : ''}">
        </label>`;
      }).join('')}</fieldset>`).join('');
  };
  const scenarioTable = (d) => {
    const s = E.runDeal(D, d, liveByDeal[d.id]);
    const tbd = s.Base.tbd.length;
    const commercial = d.value_kind && /income/i.test(d.value_kind);
    return `
      ${tbd ? `<div class="calc-tbd"><b>${tbd} cost item${tbd > 1 ? 's' : ''} still TBD</b> — counted as £0 until a quote is entered. Net profit is therefore overstated by exactly those amounts.</div>` : ''}
      <table class="calc-table"><thead><tr><th></th>${E.CASES.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>
      ${ROWS.map(([k, label, kind]) => `<tr class="${kind === 'strong' ? 'strong' : ''}"><th>${label}</th>${E.CASES.map(c => {
        const v = s[c][k]; const neg = v < 0 ? ' neg' : '';
        return `<td class="num${neg}">${kind === 'pct' ? pct(v, 1) : gbp(v)}</td>`; }).join('')}</tr>`).join('')}
      ${commercial ? `<tr><th>Gross yield at purchase</th>${E.CASES.map(c => `<td class="num">${pct(s[c].gross_yield_at_purchase, 1)}</td>`).join('')}</tr>
      <tr><th>Reversionary yield (ERV ÷ price)</th>${E.CASES.map(c => `<td class="num">${pct(s[c].reversionary_yield, 1)}</td>`).join('')}</tr>` : ''}
      </tbody></table>
      <p class="calc-defs"><b>Conservative</b> buys at the top of the purchase price range and sells at the low end of the evidenced range · <b>Base</b> buys at its mid-point and sells at the base figure · <b>Upside</b> buys at the bottom of the purchase price range and sells at the high end. The purchase price could be up to £20,000 more than shown: raise “Price above the purchase price shown” to test it. Development / planning upside is never included.</p>`;
  };
  const calcMarkup = (d) => `
    <div class="calc" data-calc-for="${esc(d.id)}">
      <div class="calc__inputs">
        <div class="calc__inputs-head"><span class="section-label" style="margin:0">Your assumptions</span><button type="button" class="deal-link" data-reset>Reset</button></div>
        ${assumptionInputs(d)}
        <p class="calc-defs">Amber defaults are Kemek's stated modelling assumptions; red fields are TBD and need a real quote. Everything here is editable and nothing is a valuation.</p>
      </div>
      <div class="calc__output">${scenarioTable(d)}</div>
    </div>`;
  const wireCalc = (root, d) => {
    const refresh = () => { root.querySelector('.calc__output').innerHTML = scenarioTable(d); };
    root.querySelectorAll('input[data-key]').forEach(inp => inp.addEventListener('input', () => {
      liveByDeal[d.id] = liveByDeal[d.id] || {};
      liveByDeal[d.id][inp.dataset.key] = inp.value === '' ? null : Number(inp.value);
      inp.closest('.calc-field').classList.toggle('is-tbd', inp.value === '');
      refresh();
    }));
    root.querySelector('[data-reset]')?.addEventListener('click', () => { delete liveByDeal[d.id]; root.innerHTML = calcMarkup(d); wireCalc(root, d); });
  };

  /* ─── Evidence drawer ─────────────────────────────────────────────────── */
  const evidenceMarkup = (d) => {
    const items = [];
    items.push(`<div class="ev-row"><dt>Date checked</dt><dd>${fmtDate(d.date_checked)} (research cut-off ${fmtDate(D.research_date)})</dd></div>`);
    items.push(`<div class="ev-row"><dt>Confidence</dt><dd><span class="conf ${confClass(d.confidence)}">${esc(d.confidence)}</span></dd></div>`);
    items.push(`<div class="ev-row"><dt>Value basis</dt><dd>${esc(d.value_kind)}</dd></div>`);
    if (d.auction_date) items.push(`<div class="ev-row"><dt>Key date</dt><dd>${fmtDate(d.auction_date)}</dd></div>`);
    if (has(d, 'source')) items.push(`<div class="ev-row"><dt>Primary source</dt><dd><a href="${esc(d.source)}" target="_blank" rel="noopener">${esc(d.source_name || 'Listing')}</a></dd></div>`);
    if (has(d, 'research')) items.push(`<div class="ev-row"><dt>Research basis</dt><dd>${esc(d.research)}</dd></div>`);
    if (has(d, 'correction')) items.push(`<div class="ev-row"><dt>Correction</dt><dd>${esc(d.correction)}${has(d, 'original_claim') ? ` <small>(retired figure: ${esc(d.original_claim)})</small>` : ''}</dd></div>`);
    if (has(d, 'comps') && d.comps.length) items.push(`<div class="ev-row"><dt>Comparable evidence</dt><dd><table class="ev-comps">${d.comps.map(c => `<tr><td>${esc(c.label)}</td><td class="num">${gbp(c.price)}</td><td>${esc(c.date)}</td><td>${esc(c.note)}</td></tr>`).join('')}</table></dd></div>`);
    if (has(d, 'flags') && d.flags.length) items.push(`<div class="ev-row"><dt>Watch-points</dt><dd><ul class="ev-flags">${d.flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul></dd></div>`);
    if (has(d, 'address')) items.push(`<div class="ev-row"><dt>Address</dt><dd>${esc(d.address)}</dd></div>`);
    const gated = !has(d, 'comps') || !has(d, 'source');
    return `<dl class="ev-list">${items.join('')}</dl>
      ${gated ? `<div class="ev-gate"><b>Full evidence pack is released under NDA.</b> Comparable sales, the legal-pack review, the source listing and the address are on file for this record and are shared with registered clients and investors. <a href="contact.html#book">Request access →</a></div>` : ''}
      <p class="calc-defs">Indicative end values are analytical ranges built from the evidence above — they are not formal RICS valuations and must not be relied on as such.</p>`;
  };

  /* ─── Modal + drawer plumbing ─────────────────────────────────────────── */
  const overlay = document.getElementById('pl-overlay');
  const modal = document.getElementById('pl-modal');
  const drawer = document.getElementById('pl-drawer');
  const open = (el, title, html, sub) => {
    el.querySelector('[data-title]').textContent = title;
    el.querySelector('[data-sub]').textContent = sub || '';
    el.querySelector('[data-body]').innerHTML = html;
    el.classList.add('open'); overlay?.classList.add('open'); document.body.style.overflow = 'hidden';
    el.querySelector('[data-close]')?.focus();
  };
  const closeAll = () => { [modal, drawer].forEach(el => el?.classList.remove('open')); overlay?.classList.remove('open'); document.body.style.overflow = ''; };
  overlay?.addEventListener('click', closeAll);
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeAll));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  const openCalc = d => { if (!modal) return; open(modal, d.headline, calcMarkup(d), `${d.id} · Conservative / Base / Upside — illustrative, built on the purchase price and indicative range`); wireCalc(modal.querySelector('[data-body]'), d); };
  const openEvidence = d => { if (!drawer) return; open(drawer, 'Evidence & sources', evidenceMarkup(d), `${d.id} · ${d.headline}`); };
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-calc]'); if (c) { const d = D.deals.find(x => x.id === c.dataset.calc); if (d) openCalc(d); }
    const v = e.target.closest('[data-evidence]'); if (v) { const d = D.deals.find(x => x.id === v.dataset.evidence); if (d) openEvidence(d); }
  });

  /* ─── Pipeline page: filters + grid + comparison table ────────────────── */
  const grid = document.getElementById('deal-grid');
  if (grid) {
    const state = { nation: 'all', category: 'all', confidence: 'all', band: 'all', area: 'all', sort: 'id', q: '', only: null, page: 0 };   // default order: KEM-001 first   // only: a private selection (Set of deal ids) opened with an investor's code
    const bandOf = d => d.guide[1] < 250000 ? 'lt250' : d.guide[1] <= 400000 ? '250-400' : 'gt400';
    /* Areas, from the postcode district (and the region for London). Areas with fewer than three deals go under "Other areas". */
    const tsNum = d => (/^TS(\d+)$/.exec(d.outcode || '') || [])[1] * 1;
    const AREAS = [
      ['London', d => d.region === 'London'],
      ['Essex', d => /^(CO|CM|SS)\d/.test(d.outcode)],
      ['Kent', d => /^(ME|CT|TN)\d/.test(d.outcode) || (/^DA\d/.test(d.outcode) && d.region !== 'London')],
      ['Milton Keynes', d => /^MK\d/.test(d.outcode)],
      ['Cambridge', d => /^CB\d/.test(d.outcode)],
      ['Peterborough', d => /^PE\d/.test(d.outcode)],
      ['Suffolk', d => /^IP\d/.test(d.outcode)],
      ['Hampshire', d => /^(PO|SO|SP)\d/.test(d.outcode)],
      ['Birmingham', d => /^B\d/.test(d.outcode)],
      ['Black Country', d => /^(DY|WS|WV)\d/.test(d.outcode)],
      ['Coventry', d => /^CV\d/.test(d.outcode)],
      ['Manchester', d => /^(M|SK|OL|BL|WN)\d/.test(d.outcode)],
      ['Darlington', d => /^DL[1-3]$/.test(d.outcode)],
      ['County Durham', d => /^(DL\d+|DH\d+)$/.test(d.outcode) && !/^DL([6-9]|10|11)$/.test(d.outcode)],
      ['North Yorkshire', d => /^DL([6-9]|10|11)$/.test(d.outcode)],
      ['Middlesbrough', d => tsNum(d) >= 1 && tsNum(d) <= 9],
      ['Redcar & Cleveland', d => tsNum(d) >= 10 && tsNum(d) <= 14],
      ['Stockton-on-Tees', d => tsNum(d) >= 15 && tsNum(d) <= 23],
      ['Hartlepool', d => tsNum(d) >= 24 && tsNum(d) <= 27],
      ['Sunderland', d => /^SR\d/.test(d.outcode)],
      ['Scotland', d => d.nation === 'Scotland'],
      ['Wales', d => d.nation === 'Wales'],
    ];
    const rawArea = d => (AREAS.find(([, t]) => t(d)) || ['Other areas'])[0];
    const areaCount = D.deals.reduce((m, d) => (m[rawArea(d)] = (m[rawArea(d)] || 0) + 1, m), {});
    const areaOf = d => (areaCount[rawArea(d)] >= 3 ? rawArea(d) : 'Other areas');
    const areaBox = document.getElementById('area-filter');
    if (areaBox) {
      const counts = D.deals.reduce((m, d) => (m[areaOf(d)] = (m[areaOf(d)] || 0) + 1, m), {});
      const order = AREAS.map(a => a[0]).concat('Other areas').filter(a => counts[a]);
      areaBox.insertAdjacentHTML('beforeend', order.map(a => `<button class="filter-btn" data-value="${esc(a)}">${esc(a)} <small style="opacity:.6">${counts[a]}</small></button>`).join(''));
    }
    const PAGE = 20;   // deals per page
    const PAGE_KEY = 'kemek-pipeline-page';
    const sig = () => JSON.stringify([state.nation, state.category, state.confidence, state.band, state.area, state.sort, state.q, state.only ? [...state.only].sort().join(',') : '']);
    const pagerMarkup = (page, pages, total) => {
      if (!total) return '';
      if (pages <= 1) return `<p class="text-sm text-center" style="color:var(--muted)">Showing all ${total}</p>`;
      const nums = []; for (let i = 0; i < pages; i++) if (i === 0 || i === pages - 1 || Math.abs(i - page) <= 2) nums.push(i);
      let prev = -1, links = '';
      for (const i of nums) {
        if (i - prev > 1) links += '<span style="color:var(--muted);padding:0 .2rem">…</span>';
        links += `<button type="button" class="filter-btn${i === page ? ' active' : ''}" data-page="${i}"${i === page ? ' aria-current="page"' : ''}>${i + 1}</button>`; prev = i;
      }
      const from = page * PAGE + 1, to = Math.min(total, (page + 1) * PAGE);
      return `<div class="filter-row" style="justify-content:center;align-items:center">`
        + `<button type="button" class="filter-btn" data-page="${page - 1}"${page === 0 ? ' disabled' : ''}>← Previous</button>${links}`
        + `<button type="button" class="filter-btn" data-page="${page + 1}"${page >= pages - 1 ? ' disabled' : ''}>Next →</button></div>`
        + `<p class="text-sm text-center mt-3" style="color:var(--muted)">Page ${page + 1} of ${pages} · showing ${from}–${to} of ${total}</p>`;
    };
    const sorters = {
      uplift: (a, b) => base(b).gross_uplift_pct - base(a).gross_uplift_pct,
      guide: (a, b) => a.guide[0] - b.guide[0],
      value: (a, b) => b.value[1] - a.value[1],
      id: (a, b) => a.id.localeCompare(b.id),
    };
    const visible = () => D.deals.filter(d =>
      (state.nation === 'all' || d.nation === state.nation || d.region === state.nation) &&
      (state.category === 'all' || d.category === state.category) &&
      (state.confidence === 'all' || d.confidence === state.confidence) &&
      (state.band === 'all' || bandOf(d) === state.band) &&
      (state.area === 'all' || areaOf(d) === state.area) &&
      (!state.q || `${d.id} ${d.headline} ${d.area} ${d.type} ${d.outcode}`.toLowerCase().includes(state.q)) &&
      (!state.only || state.only.has(d.id))
    ).sort((a, b) => (state.sort === 'id' ? 0 : (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || sorters[state.sort](a, b));   // KEM order is strict; other sorts put the pinned deal first

    const render = () => {
      const list = visible();
      const pages = Math.max(1, Math.ceil(list.length / PAGE));
      state.page = Math.min(Math.max(0, state.page), pages - 1);
      const shown = list.slice(state.page * PAGE, state.page * PAGE + PAGE);
      grid.innerHTML = shown.length ? shown.map(card).join('') : `<p class="col-span-full text-center py-16" style="color:var(--muted)">No opportunities match those filters.</p>`;
      const pager = document.getElementById('deal-pager');
      if (pager) pager.innerHTML = pagerMarkup(state.page, pages, list.length);
      try { sessionStorage.setItem(PAGE_KEY, JSON.stringify({ sig: sig(), page: state.page })); } catch (e) { /* the page is not kept */ }
      grid.querySelectorAll('.reveal').forEach(el => requestAnimationFrame(() => el.classList.add('visible')));
      document.getElementById('deal-count').textContent = state.only ? `${list.length} of your ${state.only.size} selected` : `${list.length} of ${D.deals.length}`;
      renderTable(shown);   // the comparison table follows the page
    };
    document.querySelectorAll('[data-filter-group]').forEach(group => {
      group.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
        group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active');
        state[group.dataset.filterGroup] = btn.dataset.value; state.page = 0; render();
      }));
    });
    document.getElementById('deal-sort')?.addEventListener('change', e => { state.sort = e.target.value; state.page = 0; render(); });
    document.getElementById('deal-search')?.addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); state.page = 0; render(); });
    document.getElementById('deal-pager')?.addEventListener('click', e => {
      const b = e.target.closest('[data-page]'); if (!b || b.disabled) return;
      state.page = Number(b.dataset.page); render(); grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    /* Private selection: an investor's code filters the list to their deals (js/investor-access.js). The code itself is never kept;
       the deal ids it opened stay for this browser tab only, so the selection survives a visit to a deal page and back. */
    const codeForm = document.getElementById('private-code-form'), codeMsg = document.getElementById('private-code-msg'), KEY = 'kemek-private-selection';
    const setOnly = ids => {
      state.only = ids && ids.length ? new Set(ids) : null;
      try { state.only ? sessionStorage.setItem(KEY, JSON.stringify(ids)) : sessionStorage.removeItem(KEY); } catch (e) { /* storage unavailable: the selection lasts until the page is left */ }
      if (codeMsg) codeMsg.innerHTML = state.only ? `Private selection on · ${state.only.size} listing${state.only.size > 1 ? 's' : ''} · <button type="button" class="deal-link" id="private-code-clear" style="background:none;border:0;padding:0;cursor:pointer">show everything</button>` : '';
      document.getElementById('private-code-clear')?.addEventListener('click', () => { setOnly(null); state.page = 0; render(); });
    };
    if (codeForm && window.KemekInvestor) {
      try { const kept = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (Array.isArray(kept)) setOnly(kept.filter(id => D.deals.some(d => d.id === id))); } catch (e) { /* nothing kept */ }
      codeForm.addEventListener('submit', async e => {
        e.preventDefault();
        const input = document.getElementById('private-code'); codeMsg.textContent = 'Checking…';
        try { const ids = await window.KemekInvestor.openFilter(input.value); input.value = ''; setOnly(ids.filter(id => D.deals.some(d => d.id === id))); state.page = 0; render(); document.getElementById('deal-grid').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        catch (x) {
          const why = x && x.offline ? 'The selection could not be reached just now: please check your connection and try again.'
            : 'That code was not recognised: please check it and try again.';
          if (state.only) { setOnly([...state.only]); codeMsg.insertAdjacentText('afterbegin', why + ' '); }   // the earlier selection stays on, with "show everything"
          else codeMsg.textContent = why;
        }
      });
    }

    /* Comparison table (sortable by column) */
    const tbl = document.getElementById('compare-table');
    let tSort = { key: 'id', dir: 1 };   // KEM-001 first, like the cards
    const cols = [
      ['id', 'Deal', d => d.id], ['headline', 'Opportunity', d => `${esc(d.headline)}<br><small>${esc(d.area)}</small>`],
      ['guide', 'Purchase price', d => d.guide[1] ? esc(d.guide_label || range(d.guide[0], d.guide[1])) : `<span class="na">${esc(d.guide_label || 'Not published')}</span>`, d => d.guide[0]],
      ['value', 'Indicative end value', d => d.value[1] ? `${range(d.value[0], d.value[2])}<br><small>base ${gbpK(d.value[1])}</small>` : '<span class="na">Not assessed</span>', d => d.value[1]],
      ['uplift', 'Base uplift', d => d.value[1] ? gbpK(base(d).gross_uplift) : '—', d => d.value[1] ? base(d).gross_uplift : -1e12],
      ['uplift_pct', 'Uplift %', d => d.value[1] ? pct(base(d).gross_uplift_pct) : '—', d => d.value[1] ? base(d).gross_uplift_pct : -1e12],
      ['tax', 'Tax (base)', d => gbpK(base(d).tax), d => base(d).tax],
      ['net', 'Net after known costs', d => d.value[1] ? `<span class="${base(d).net_profit < 0 ? 'neg' : ''}">${gbpK(base(d).net_profit)}</span><br><small>${base(d).tbd.length} TBD</small>` : '<span class="na">Not assessed</span>', d => d.value[1] ? base(d).net_profit : -1e12],
      ['confidence', 'Confidence', d => `<span class="conf ${confClass(d.confidence)}">${esc(d.confidence)}</span>`, d => d.confidence],
      ['stage', 'Stage', d => `<span class="deal-badge ${stageClass(d.stage)}">${esc(d.stage)}</span>`, d => d.stage],
      ['auction', 'Key date', d => d.auction_date ? fmtDate(d.auction_date) : '—', d => d.auction_date || 'z'],
    ];
    const renderTable = (list) => {
      if (!tbl) return;
      const col = cols.find(c => c[0] === tSort.key);
      const rows = [...list].sort((a, b) => { const va = (col[3] || col[2])(a), vb = (col[3] || col[2])(b); return (va > vb ? 1 : va < vb ? -1 : 0) * tSort.dir; });
      tbl.innerHTML = `<thead><tr>${cols.map(c => `<th data-sort="${c[0]}" class="${tSort.key === c[0] ? (tSort.dir < 0 ? 'desc' : 'asc') : ''}">${c[1]}</th>`).join('')}<th></th></tr></thead>
        <tbody>${rows.map(d => `<tr>${cols.map(c => `<td class="${['guide','value','uplift','uplift_pct','tax','net'].includes(c[0]) ? 'num' : ''}">${c[2](d)}</td>`).join('')}<td><a class="deal-link" href="deal.html?id=${encodeURIComponent(d.id)}">Open →</a></td></tr>`).join('')}</tbody>`;
      tbl.querySelectorAll('th[data-sort]').forEach(th => th.addEventListener('click', () => {
        tSort = { key: th.dataset.sort, dir: tSort.key === th.dataset.sort ? -tSort.dir : -1 }; renderTable(visible().slice(state.page * PAGE, state.page * PAGE + PAGE));
      }));
    };
    try { const kept = JSON.parse(sessionStorage.getItem(PAGE_KEY) || 'null'); if (kept && kept.sig === sig()) state.page = kept.page; } catch (e) { /* start on page 1 */ }   // back from a deal page: same page
    render();
  }

  /* ─── Services page: live strip under Property Sourcing ───────────────── */
  const strip = document.getElementById('sourcing-pipeline');
  if (strip) {
    const top = [...D.deals].filter(d => d.value[1]).sort((a, b) => ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || base(b).gross_uplift_pct - base(a).gross_uplift_pct).slice(0, 3);
    strip.innerHTML = top.map((d, i) => {
      const b = base(d);
      return `<a class="mini-deal reveal" href="deal.html?id=${encodeURIComponent(d.id)}" style="transition-delay:${i * 0.08}s">
        <span class="mini-deal__id">${esc(d.id)} · ${esc(d.nation)}</span>
        <b class="font-serif">${esc(d.headline)}</b>
        <span class="mini-deal__meta">${esc(d.type)}${d.config ? ' · ' + esc(d.config) : ''}</span>
        <dl><div><dt>Purchase price</dt><dd>${d.guide[1] ? esc(d.guide_label || range(d.guide[0], d.guide[1])) : '<span class="na">' + esc(d.guide_label || 'Not published') + '</span>'}</dd></div>
            <div><dt>Indicative value</dt><dd>${range(d.value[0], d.value[2])}</dd></div>
            <div><dt>Base uplift</dt><dd class="${b.gross_uplift < 0 ? 'neg' : ''}">${gbpK(b.gross_uplift)} <small>(${pct(b.gross_uplift_pct)})</small></dd></div></dl>
        <span class="mini-deal__foot"><span class="conf ${confClass(d.confidence)}">${esc(d.confidence)}</span> <small>${/valuation by|RICS/i.test(d.value_source || '') ? 'valuation on file' : 'not a valuation'} · checked ${fmtDate(d.date_checked)}</small></span>
      </a>`;
    }).join('');
    const count = document.getElementById('sourcing-pipeline-count'); if (count) count.textContent = D.deals.length;
    strip.querySelectorAll('.reveal').forEach(el => {
      const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visible'); io.unobserve(x.target); } }), { threshold: 0.1 });
      io.observe(el);
    });
  }

  /* ─── Detail page ─────────────────────────────────────────────────────── */
  const detail = document.getElementById('deal-detail');
  if (detail) {
    const id = (new URLSearchParams(location.search).get('id') || '').trim().toUpperCase();
    const d = D.deals.find(x => x.id.toUpperCase() === id);
    if (!d) {
      detail.innerHTML = `<div class="max-w-3xl mx-auto text-center py-24"><span class="section-label">Deal Pipeline</span><h1 class="font-serif text-4xl text-ink">That opportunity isn't published</h1><p class="mt-4" style="color:var(--muted)">It may have moved into a private deal room or been withdrawn. <a class="deal-link" href="pipeline.html">Back to the pipeline →</a></p></div>`;
      return;
    }
    document.title = `${d.headline} | Deal Pipeline | Kemek Enterprise`;
    const b = base(d);
    const commercial = d.value_kind && /income/i.test(d.value_kind);
    const roomBtn = () => document.getElementById('btn-investor');
    const openRoom = async (pass) => {
      const err = document.getElementById('investor-err'); err.textContent = 'Checking…';
      let payload;
      try { const res = await fetch(d.deal_room, { cache: 'no-store' }); if (!res.ok) throw new Error(res.status); payload = await res.json(); }
      catch (x) { err.textContent = 'The room could not be reached just now: please check your connection and try again.'; return; }
      try {
        const box = document.getElementById('investor-content');
        box.innerHTML = await window.KemekRoom.open(payload, pass);   // js/deal-room.js · one or more passwords per room
        box.querySelectorAll('a[download][href^="data:"]').forEach(a => {   // a file inside the room (e.g. the deal-pack ZIP): a blob link downloads reliably on phones
          try {
            const [meta, b64] = a.getAttribute('href').split(',', 2), bin = atob(b64), bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            a.href = URL.createObjectURL(new Blob([bytes], { type: meta.slice(5).split(';')[0] || 'application/octet-stream' }));
          } catch (x) { /* keep the data: link */ }
        });
        document.getElementById('investor-gate').hidden = true; err.textContent = '';
      } catch (e) { err.textContent = 'That password did not open the room.'; }
    };
    setTimeout(() => {
      const b = roomBtn(); if (!b) return;
      b.addEventListener('click', () => { const r = document.getElementById('investor-room'); r.hidden = false; r.scrollIntoView({ behavior: 'smooth' }); document.getElementById('investor-pass').focus(); });
      document.getElementById('investor-form').addEventListener('submit', e => { e.preventDefault(); openRoom(document.getElementById('investor-pass').value); });
    }, 0);
    document.getElementById('deal-hero').innerHTML = `
      <span class="section-label fade-up fade-up-1" style="color:var(--gold)">${esc(d.id)} · ${esc(d.category)} · ${esc(d.nation)} · <span class="deal-badge ${stageClass(d.stage)}">${esc(d.stage)}</span></span>
      <h1 class="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-semibold fade-up fade-up-2">${esc(d.headline)}</h1>
      <p class="text-white/55 mt-4 max-w-2xl mx-auto fade-up fade-up-3">${esc(d.area)}${d.outcode ? ' · ' + esc(d.outcode) : ''} — ${esc(d.type)}${d.config ? ' · ' + esc(d.config) : ''}</p>`;
    const ask = `Hello Kemek, I'm interested in ${d.id}`;
    detail.innerHTML = `
      <div class="deal-notice" style="border-left:3px solid var(--gold);background:#FBF3DF;color:#1B2430;padding:.85rem 1.1rem;margin-bottom:1.4rem;font-size:.95rem"><b>Purchase price:</b> the price shown could be up to £20,000 more. <b>Interested?</b> Tell us the code <b>${esc(d.id)}</b>: <a href="https://wa.me/447476656712?text=${encodeURIComponent(ask)}" target="_blank" rel="noopener">WhatsApp</a> · <a href="mailto:contact@kemekenterprise.com?subject=${encodeURIComponent(d.id)}">email</a> · <a href="tel:+447476656712">call +44 7476 656712</a></div>
      <div class="deal-stats">
        <div><span>Purchase price</span><b>${esc(d.guide_label || range(d.guide[0], d.guide[1]))}</b></div>
        <div><span>${commercial ? 'Income value (rent ÷ yield)' : 'Indicative end value'}</span><b>${d.value[1] ? range(d.value[0], d.value[2]) : '<span class="na">Not assessed</span>'}</b><small>${d.value[1] ? `base ${gbpK(d.value[1])} · ${d.value_source ? esc(d.value_source) : 'not a valuation'}` : 'no end value evidence yet'}</small></div>
        <div><span>Base gross uplift</span><b class="${d.value[1] && b.gross_uplift < 0 ? 'neg' : ''}">${d.value[1] ? gbpK(b.gross_uplift) : '—'}</b><small>${d.value[1] ? pct(b.gross_uplift_pct) + ' of purchase price' : 'pending an end-value assessment'}</small></div>
        <div><span>Confidence</span><b><span class="conf ${confClass(d.confidence)}">${esc(d.confidence)}</span></b><small>checked ${fmtDate(d.date_checked)}${d.auction_date ? ' · key date ' + fmtDate(d.auction_date) : ''}</small></div>
      </div>
      <p class="deal-basis"><b>Value basis:</b> ${esc(d.value_kind)}. ${commercial ? 'This is a commercial investment — its value is modelled from current rent, ERV, yield and occupancy, and is never described as GDV.' : 'The range is an analytical estimate built from local evidence; it is not a formal valuation.'} ${/development upside separate/i.test(d.value_kind) ? 'Any planning or development upside is kept separate and is not included in any case.' : ''}</p>
      <div class="deal-actions"><button class="btn-outline-dark" data-evidence="${esc(d.id)}">Evidence &amp; sources</button><a class="btn-primary" href="contact.html#book">Register interest</a>${d.deal_room ? `<button class="btn-outline-dark" id="btn-investor">Investor access · password</button>` : ''}<a class="deal-link" href="pipeline.html">← All opportunities</a></div>${photoGallery(d)}
      <section class="mt-10" id="investor-room" hidden><span class="section-label" style="color:var(--gold)">Investor access · private</span><span class="accent-line"></span>
        <div id="investor-gate" style="max-width:520px;border:1px solid var(--border);padding:1.4rem 1.6rem;background:#fff">
          <p class="text-sm" style="color:var(--muted)">This deal's investor room holds the photographs, Kemek's purchase figures and the full numbers. Enter the password Kemek gave you; nothing is stored and nothing leaves your browser.</p>
          <form id="investor-form" class="mt-3" style="display:flex;gap:.6rem;flex-wrap:wrap"><input id="investor-pass" type="password" placeholder="Password" autocomplete="off" style="flex:1;min-width:200px;padding:.7rem .9rem;border:1.5px solid var(--border);font-family:Jost"><button class="btn-primary" type="submit">Open</button></form>
          <p id="investor-err" class="text-sm mt-2" style="color:#8E2E22;min-height:1.2em"></p></div>
        <div id="investor-content"></div></section>
      <section class="mt-14"><span class="section-label">Conservative · Base · Upside</span><span class="accent-line"></span><h2 class="font-serif text-3xl text-ink">Run the numbers</h2>
      <p class="mt-3 mb-6" style="color:var(--muted)">Every required calculation, live. Change any assumption and all three cases recalculate. Red fields are TBD — nothing is invented.</p>
      <div id="deal-calc">${calcMarkup(d)}</div></section>`;
    wireCalc(document.getElementById('deal-calc'), d);
  }
})();
