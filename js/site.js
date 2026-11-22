/* ══════════════════════════════════════════════════════════════════════════
   Kemek Enterprise — interactions for the Netlify-style pages
   header shade · mobile menu · investor calculator · 5-step engine · booking
   ══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const gbp = n => '£' + Math.round(n).toLocaleString('en-GB');

  /* ─── Header: solid once scrolled ─────────────────────────────────────── */
  const head = $('#kx-header');
  if (head) {
    const shade = () => head.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', shade, { passive: true });
    shade();
  }

  /* ─── Mobile menu ─────────────────────────────────────────────────────── */
  const btn = $('#kx-menu-btn'), menu = $('#kx-mobile-menu');
  if (btn && menu) {
    const set = open => {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      $('[data-icon="open"]', btn).toggleAttribute('hidden', open);
      $('[data-icon="close"]', btn).toggleAttribute('hidden', !open);
      head?.classList.toggle('is-scrolled', open || window.scrollY > 24);
    };
    btn.addEventListener('click', () => set(menu.hidden));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) set(false); });
  }

  /* ─── Investors: capital payout calculator ────────────────────────────── */
  const calc = $('#kx-calc');
  if (calc) {
    const ON = ['bg-white', 'text-[#111317]', 'border-white'];
    const OFF = ['bg-[#111317]', 'text-[#c4c7c5]', 'border-[#444846]'];
    const amount = $('[data-in="amount"]', calc), fee = $('[data-in="fee"]', calc);
    const out = k => $(`[data-out="${k}"]`, calc);
    let route = 'A';
    const render = () => {
      const a = +amount.value, f = +fee.value;
      const profit = route === 'A' ? a * f / 100 : a * 0.45;   // Route B mirrors the Netlify simulator (45% illustrative share)
      out('amount').textContent = gbp(a);
      out('fee').textContent = f + '%';
      out('payout').textContent = gbp(a + profit);
      out('split').textContent = `Principal (${gbp(a)}) + Profit (${gbp(profit)})`;
      out('profit').textContent = '+' + gbp(profit);
      out('duration').textContent = route === 'A' ? '~3 Months' : '6–9 Months';
      out('request').textContent = `Request Allocation for ${gbp(a)}`;
      calc.querySelector('[data-fee-block]').hidden = route !== 'A';
      $$('[data-route]', calc).forEach(b => {
        const on = b.dataset.route === route;
        b.classList.remove(...(on ? OFF : ON)); b.classList.add(...(on ? ON : OFF));
        b.setAttribute('aria-pressed', String(on));
      });
    };
    $$('[data-route]', calc).forEach(b => b.addEventListener('click', () => { route = b.dataset.route; render(); }));
    [amount, fee].forEach(i => i.addEventListener('input', render));
    render();
  }

  /* ─── Model: 5-step recycling engine ──────────────────────────────────── */
  const eng = $('#kx-engine');
  if (eng) {
    const ON = ['bg-[#1e2023]', 'border-[#e9c349]', 'ring-1', 'ring-[#e9c349]'];
    const OFF = ['bg-[#161a20]', 'border-[#444846]/35', 'hover:border-white/50'];
    const btns = $$('[data-step-btn]', eng), panels = $$('[data-step-panel]', eng);
    const show = i => {
      i = Math.max(0, Math.min(panels.length - 1, i));
      panels.forEach((p, n) => { p.hidden = n !== i; });
      btns.forEach((b, n) => { b.classList.remove(...(n === i ? OFF : ON)); b.classList.add(...(n === i ? ON : OFF)); b.setAttribute('aria-pressed', String(n === i)); });
      eng.dataset.step = i;
    };
    btns.forEach(b => b.addEventListener('click', () => show(+b.dataset.stepBtn)));
    $$('[data-step-nav]', eng).forEach(b => b.addEventListener('click', () => show(+(eng.dataset.step || 0) + (b.dataset.stepNav === 'next' ? 1 : -1))));
    show(0);
  }

  /* ─── Book a call: no server, so compose an email with the details ────── */
  const form = $('#kx-book-form');
  if (form) {
    const about = new URLSearchParams(location.search).get('about');
    const sel = $('select[name="about"]', form);
    if (about && sel && [...sel.options].some(o => o.value === about)) sel.value = about;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = n => (form.elements[n]?.value || '').trim();
      const status = $('#kx-book-status');
      if (!f('name') || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f('email'))) {
        if (status) status.textContent = 'Please add your name and a valid email address.';
        return;
      }
      const topic = sel ? sel.options[sel.selectedIndex].text : '';
      const time = form.elements.time ? form.elements.time.options[form.elements.time.selectedIndex].text : '';
      const body = [`Name: ${f('name')}`, `Email: ${f('email')}`, f('phone') && `Phone: ${f('phone')}`, `About: ${topic}`,
        f('date') && `Preferred date: ${f('date')}`, time && `Preferred time: ${time}`, '', f('notes')].filter(x => x !== '' && x !== undefined && x !== false).join('\n');
      location.href = `mailto:contact@kemekenterprise.com?subject=${encodeURIComponent('Discovery call request — ' + f('name'))}&body=${encodeURIComponent(body)}`;
      if (status) status.textContent = 'Your email app should now open with your request filled in. If it does not, email contact@kemekenterprise.com or call +44 7476 656712.';
    });
  }
})();
