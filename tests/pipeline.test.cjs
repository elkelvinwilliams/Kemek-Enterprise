// Public-dataset and engine checks. Run with `npm test` (node --test).
// The private dataset (addresses, sources, comps) is never committed, so the lot/guide/address
// consistency check lives beside the source dataset; this file checks what the site actually ships.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

globalThis.window = globalThis;
require(path.join(__dirname, '..', 'js', 'pipeline-engine.js'));
require(path.join(__dirname, '..', 'data', 'pipeline.public.js'));
const data = globalThis.KEMEK_PIPELINE;
const E = globalThis.KemekPipeline;

const PRIVATE_KEYS = ['address', 'auctioneer', 'source', 'research', 'correction', 'original_claim', 'comps', 'flags',
  'costs', 'scenarios', 'size_sqft', 'income_pcm', 'commercial', 'lot', 'listing', 'stage_note', 'sources', 'bid_analysis'];

test('public export carries no private fields', () => {
  for (const d of data.deals) {
    for (const k of PRIVATE_KEYS) assert.ok(!(k in d), `${d.id} leaks private field "${k}"`);
  }
  const text = fs.readFileSync(path.join(__dirname, '..', 'data', 'pipeline.public.js'), 'utf8');
  for (const needle of ['Claygate', 'CR0 0RA', 'auctionhouse.co.uk', 'Hale End']) assert.ok(!text.includes(needle), `public export contains "${needle}"`);
});

test('every deal has a valid stage and a well-formed guide / value', () => {
  for (const d of data.deals) {
    assert.ok(data.stages.includes(d.stage), `${d.id}: stage "${d.stage}" not in ${data.stages}`);
    assert.equal(d.guide.length, 2); assert.equal(d.value.length, 3);
    assert.ok(d.guide[0] <= d.guide[1], `${d.id}: guide low > high`);
    assert.ok(d.value[0] <= d.value[1] && d.value[1] <= d.value[2], `${d.id}: value range not ordered`);
  }
});

test('lot number and guide match the source listing wherever a listing is published', () => {
  // The private dataset always carries `listing`; if the admin publishes it, the same rule holds here.
  for (const d of data.deals.filter(x => x.listing)) {
    assert.equal(d.lot, d.listing.lot, `${d.id}: lot ≠ listing`);
    assert.equal(d.guide[0], d.listing.guide_low, `${d.id}: guide ≠ listing`);
    if (d.address) assert.equal(d.address, d.listing.address, `${d.id}: address ≠ listing`);
  }
});

test('engine: cost model includes lender costs and holding when set', () => {
  const d = data.deals.find(x => x.pinned);   // the pinned deal always exists (see the pinned test below)
  const base = E.runCase(data, d, 'Base', { term_months: 8 });   // same term in both runs, so only the extras differ
  const withExtras = E.runCase(data, d, 'Base', { lender_costs: 1500, holding_month: 270, term_months: 8 });
  assert.equal(withExtras.lender_costs, 1500);
  assert.equal(withExtras.holding, 2160);
  assert.ok(withExtras.total_cost > base.total_cost);
});

test('engine: SDLT higher-rate bands at £220,000 = £12,900', () => {
  assert.equal(E.taxFor(data.tax_tables.SDLT_RES_HIGHER, 220000), 12900);
});

test('engine: SDLT standard bands (individual, only dwelling) at £480,000 = £14,000', () => {
  assert.equal(E.taxFor(data.tax_tables.SDLT_RES_STD, 480000), 14000);
});

test('exactly one deal is pinned and it leads the pipeline', () => {
  const pinned = data.deals.filter(d => d.pinned);
  assert.equal(pinned.length, 1, 'one pinned deal');
  assert.equal(pinned[0].id, 'KEM-027');
  assert.equal(pinned[0].stage, 'Exchanged');
});

test('every published photo is a local file under assets/deals and exists', () => {
  for (const d of data.deals) {
    for (const p of d.photos || []) {
      assert.match(p.src, /^assets\/deals\/[\w\-./]+$/, `${d.id}: photo path "${p.src}" must be a local path under assets/deals`);
      assert.ok(!p.src.includes('..'), `${d.id}: photo path "${p.src}" must not climb directories`);
      assert.ok(fs.existsSync(path.join(__dirname, '..', p.src)), `${d.id}: photo file missing: ${p.src}`);
    }
  }
});

test('the website uses purchase-price wording: no auction, bid or guide wording in public deal text or on any page', () => {
  const banned = /\bauctions?\b|\bbid(s|ding|der)?\b|\bguide\b|starting figure/i;
  for (const d of data.deals) {
    for (const f of ['headline', 'guide_label', 'value_source', 'config', 'stage', 'value_kind', 'area']) {
      assert.ok(!banned.test(String(d[f] || '')), `${d.id}.${f}: "${(String(d[f]).match(banned) || [])[0]}"`);
    }
  }
  assert.ok(!data.stages.some(s => banned.test(s)), 'a stage name uses auction or bid wording');
  for (const a of data.assumptions) assert.ok(!banned.test(`${a.label} ${a.note || ''}`), `assumption ${a.key} label or note`);
  assert.ok(!banned.test(data.disclaimer), 'disclaimer');
  const root = path.join(__dirname, '..');
  const pages = fs.readdirSync(root).filter(f => f.endsWith('.html')).concat(fs.readdirSync(path.join(root, 'admin')).filter(f => f.endsWith('.html')).map(f => 'admin/' + f));
  for (const page of pages) {
    const text = fs.readFileSync(path.join(root, page), 'utf8').replace(/<script[\s\S]*?<\/script>/g, ' ');
    assert.ok(!/\bauctions?\b|\bbid(s|ding|der)?\b/i.test(text), `${page}: "${(text.match(/\bauctions?\b|\bbid(s|ding|der)?\b/i) || [])[0]}"`);
  }
});

test('the pipeline opens in KEM order and says up front that the purchase price could be up to £20,000 more', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'pipeline.html'), 'utf8'), ui = fs.readFileSync(path.join(root, 'js', 'pipeline-ui.js'), 'utf8');
  assert.match(html, /<option value="id" selected>KEM number/);
  assert.match(ui, /sort: 'id'/);
  assert.match(html, /could be up to £20,000 more/);
  assert.match(html, /KEM code/);
  assert.match(ui, /could be up to £20,000 more/);
});

test('the pipeline shows 20 deals a page with page controls, and has an area filter', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'pipeline.html'), 'utf8'), ui = fs.readFileSync(path.join(root, 'js', 'pipeline-ui.js'), 'utf8');
  assert.match(html, /<nav id="deal-pager"/);
  assert.match(html, /data-filter-group="area" id="area-filter"/);
  assert.match(ui, /const PAGE = 20;/);
  for (const area of ['London', 'Essex', 'Kent', 'Milton Keynes', 'Cambridge', 'Birmingham', 'Coventry', 'Manchester', 'Darlington', 'Middlesbrough', 'Hartlepool']) {
    assert.ok(ui.includes(`['${area}',`), `area ${area} is not defined`);
  }
});
