import Link from 'next/link';
import Image from 'next/image';
import { getListings } from '../lib/listings';
import { readMLSCacheUpdatedAt } from '../lib/mls-store';
import type { RESOProperty } from '../lib/mock-properties';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export const metadata = {
  title: 'Northeast Kansas Market Data',
  description: 'Current active and pending real estate inventory and asking-price trends for St. Marys, Wamego, Pottawatomie County and Shawnee County, Kansas.',
  alternates: { canonical: 'https://www.smre.info/market-data' },
};

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const integer = new Intl.NumberFormat('en-US');
const cityKey = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const isStMarys = (value: string) => ['stmarys', 'saintmarys'].includes(cityKey(value));
const median = (values: number[]) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const validPrice = (listing: RESOProperty) => Number.isFinite(listing.ListPrice) && listing.ListPrice > 0;
const bands = [
  { label: 'Under $200K', min: 0, max: 199999 },
  { label: '$200K to under $300K', min: 200000, max: 299999 },
  { label: '$300K to under $500K', min: 300000, max: 499999 },
  { label: '$500K+', min: 500000, max: null },
];
const propertyTypes = ['Residential', 'Land', 'Farm', 'Commercial'];
const countyCities: Record<string, Set<string>> = {
  // Include the two separately displayed Pottawatomie communities as a required
  // subset so the county estimate cannot be smaller than their combined totals.
  pottawatomie: new Set(['stmarys', 'saintmarys', 'wamego', 'belvue', 'emmett', 'havensville', 'louisville', 'olsburg', 'onaga', 'stgeorge', 'saintgeorge', 'westmoreland', 'wheaton']),
  shawnee: new Set(['topeka', 'auburn', 'rossville', 'silverlake']),
};

function CityDashboard({ city, listings, snapshotDate, county = false }: { city: string; listings: RESOProperty[]; snapshotDate: string; county?: boolean }) {
  const countyKey = city === 'Pottawatomie County' ? 'pottawatomie' : 'shawnee';
  const local = listings.filter((listing) => county ? countyCities[countyKey].has(cityKey(listing.City || '')) : city === 'St. Marys' ? isStMarys(listing.City || '') : cityKey(listing.City || '') === 'wamego');
  const active = local.filter((listing) => listing.StandardStatus === 'Active');
  const pending = local.filter((listing) => listing.StandardStatus === 'Pending');
  const pricedActive = active.filter(validPrice);
  const prices = pricedActive.map((listing) => listing.ListPrice);
  const medianPrice = median(prices);
  const averagePrice = prices.length ? prices.reduce((sum, value) => sum + value, 0) / prices.length : null;
  const low = prices.length ? Math.min(...prices) : null;
  const high = prices.length ? Math.max(...prices) : null;
  const totalCurrent = active.length + pending.length;
  const pendingShare = totalCurrent ? pending.length / totalCurrent : null;
  const typeRows = propertyTypes
    .map((type) => ({
      type,
      active: active.filter((listing) => listing.PropertyType === type).length,
      pending: pending.filter((listing) => listing.PropertyType === type).length,
    }))
    .filter((row) => row.active + row.pending > 0);
  const otherTypes = [...new Set(local.map((listing) => listing.PropertyType).filter((type) => !propertyTypes.includes(type)))];
  const now = Date.now();
  const timestamps = local.map((listing) => Date.parse(listing.ModificationTimestamp || '')).filter((value) => Number.isFinite(value));
  const updated7 = timestamps.filter((value) => value <= now && value >= now - 7 * 86400000).length;
  const updated30 = timestamps.filter((value) => value <= now && value >= now - 30 * 86400000).length;
  const residentialPrices = active.filter((listing) => listing.PropertyType === 'Residential' && validPrice(listing)).map((listing) => listing.ListPrice);
  const landPrices = active.filter((listing) => listing.PropertyType === 'Land' && validPrice(listing)).map((listing) => listing.ListPrice);
  const multifamilyCount = local.filter((listing) => /multi[ -]?family|duplex|triplex|fourplex/i.test(listing.PropertySubType || '')).length;
  const link = (params: Record<string, string>) => '/listings?' + new URLSearchParams({ ...(county ? { county: countyKey } : { city }), ...params }).toString();

  return (
    <section className="md-city">
      <div className="md-city-heading">
        <h2>{city}</h2>
        <Link href={link({ status: 'Active' })}>Browse active listings</Link>
      </div>
      <div className="md-kpis">
        <Link className="md-kpi" href={link({ status: 'Active' })}><span>Active listings</span><strong>{integer.format(active.length)}</strong></Link>
        <Link className="md-kpi" href={link({ status: 'Pending' })}><span>Pending listings</span><strong>{integer.format(pending.length)}</strong></Link>
        <div className="md-kpi"><span>Pending share</span><strong>{pendingShare === null ? 'Not available' : (pendingShare * 100).toFixed(1) + '%'}</strong><small>Pending ÷ active and pending</small></div>
      </div>

      <div className="md-panel">
        <div className="md-panel-heading"><h3>Active asking prices</h3><span>{integer.format(prices.length)} priced active listings</span></div>
        {medianPrice === null ? <p className="md-empty">No active asking prices are available for this city in the current feed.</p> : (
          <>
            <div className="md-price-summary">
              <div><span>Median asking price</span><strong>{money.format(medianPrice)}</strong></div>
              <div><span>Average asking price</span><strong>{money.format(averagePrice!)}</strong></div>
              <div><span>Asking price range</span><strong>{money.format(low!)} to {money.format(high!)}</strong></div>
            </div>
            <p className="md-small-note">Asking prices only. Not sale prices. Calculated from active listings with a valid positive list price.{prices.length < 5 ? ' Small sample: fewer than 5 priced active listings.' : ''}</p>
          </>
        )}
      </div>

      <div className="md-two-col">
        <div className="md-panel">
          <div className="md-panel-heading"><h3>Inventory by property type</h3><span>Active / pending</span></div>
          {typeRows.length ? <div className="md-table-wrap"><table className="md-table"><thead><tr><th>Property type</th><th>Active</th><th>Pending</th></tr></thead><tbody>
            {typeRows.map((row) => <tr key={row.type}><td><Link href={link({ type: row.type })}>{row.type}</Link></td><td>{integer.format(row.active)}</td><td>{integer.format(row.pending)}</td></tr>)}
            {otherTypes.map((type) => <tr key={type}><td>{type}</td><td>{active.filter((listing) => listing.PropertyType === type).length}</td><td>{pending.filter((listing) => listing.PropertyType === type).length}</td></tr>)}
          </tbody></table></div> : <p className="md-empty">No categorized active or pending listings are currently available.</p>}
          {multifamilyCount > 0 && <p className="md-small-note">{integer.format(multifamilyCount)} current listing(s) have a multi-family, duplex, triplex or fourplex subtype. These remain within their feed PropertyType category.</p>}
        </div>
        <div className="md-panel">
          <div className="md-panel-heading"><h3>Active asking price bands</h3><span>Active listings only</span></div>
          <div className="md-band-list">
            {bands.map((band) => {
              const count = prices.filter((price) => price >= band.min && (band.max === null || price <= band.max)).length;
              const params: Record<string, string> = {};
              if (band.min > 0) params.min = String(band.min);
              if (band.max !== null) params.max = String(band.max);
              params.status = 'Active';
              return <Link className="md-band" key={band.label} href={link(params)}><span>{band.label}</span><strong>{integer.format(count)}</strong></Link>;
            })}
          </div>
        </div>
      </div>

      <div className="md-two-col">
        <div className="md-panel">
          <div className="md-panel-heading"><h3>Updated listings</h3><span>Modification timestamp</span></div>
          <div className="md-updates">
            <div><strong>{integer.format(updated7)}</strong><span>Updated in last 7 days</span></div>
            <div><strong>{integer.format(updated30)}</strong><span>Updated in last 30 days</span></div>
          </div>
          <p className="md-small-note">Counts current active and pending records with a valid ModificationTimestamp. This means updated, not newly listed. Timestamp coverage: {integer.format(timestamps.length)} of {integer.format(local.length)} current records.</p>
        </div>
        <div className="md-panel">
          <div className="md-panel-heading"><h3>Median asking price by type</h3><span>Active listings only</span></div>
          <div className="md-type-medians">
            {[
              { label: 'Residential', values: residentialPrices, type: 'Residential' },
              { label: 'Land', values: landPrices, type: 'Land' },
            ].map((item) => {
              const value = median(item.values);
              return <div key={item.type}><span>{item.label}</span><strong>{item.values.length >= 5 && value !== null ? money.format(value) : 'Small sample'}</strong><small>{integer.format(item.values.length)} listings with valid asking prices{item.values.length < 5 ? ', fewer than 5' : ''}</small></div>;
            })}
          </div>
        </div>
      </div>
      <p className="md-city-foot">Snapshot: {snapshotDate}. {integer.format(active.length)} active and {integer.format(pending.length)} pending listings in the current SMRE cached MLS feed.{county ? ' County estimate uses the city field for incorporated communities located wholly within this county. Rural listings and communities crossing county lines are excluded.' : ''}</p>
    </section>
  );
}

export default async function MarketDataPage() {
  const listings = await getListings();
  const current = listings.filter((listing) => listing.StandardStatus === 'Active' || listing.StandardStatus === 'Pending');
  const cacheUpdatedAt = await readMLSCacheUpdatedAt();
  const snapshotDate = cacheUpdatedAt
    ? new Date(cacheUpdatedAt).toLocaleString('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })
    : 'Feed timestamp unavailable';

  // Runtime reconciliation uses the same deduplicated getListings() result and
  // exact Active/Pending definitions as every dashboard below.
  const auditCities = ['stmarys', 'saintmarys', 'wamego', 'belvue', 'emmett', 'havensville', 'louisville', 'olsburg', 'onaga', 'stgeorge', 'saintgeorge', 'westmoreland', 'wheaton', 'topeka', 'auburn', 'rossville', 'silverlake'];
  const cityAudit = new Map<string, { rawValues: Set<string>; active: number; pending: number }>(auditCities.map((city) => [city, { rawValues: new Set<string>(), active: 0, pending: 0 }]));
  for (const listing of current) {
    const normalized = cityKey(listing.City || '');
    const row = cityAudit.get(normalized);
    if (!row) continue;
    row.rawValues.add(listing.City || '(blank)');
    if (listing.StandardStatus === 'Active') row.active++;
    if (listing.StandardStatus === 'Pending') row.pending++;
  }
  const sumFor = (cities: Set<string>) => [...cityAudit.entries()].filter(([normalized]) => cities.has(normalized)).reduce((sum, [, row]) => ({ active: sum.active + row.active, pending: sum.pending + row.pending }), { active: 0, pending: 0 });
  const pottawatomieAudit = sumFor(countyCities.pottawatomie);
  const shawneeAudit = sumFor(countyCities.shawnee);
  console.info('[market-data county reconciliation]', {
    deduplicatedCurrentRecords: current.length,
    byNormalizedCity: [...cityAudit.entries()].map(([normalizedCity, row]) => ({ normalizedCity, rawValues: [...row.rawValues], active: row.active, pending: row.pending })),
    pottawatomie: { ...pottawatomieAudit, requiredCityComponents: sumFor(new Set(['stmarys', 'saintmarys', 'wamego'])), reconciles: pottawatomieAudit.active >= sumFor(new Set(['stmarys', 'saintmarys', 'wamego'])).active && pottawatomieAudit.pending >= sumFor(new Set(['stmarys', 'saintmarys', 'wamego'])).pending },
    shawnee: { ...shawneeAudit, requiredCityComponents: sumFor(new Set(['topeka', 'silverlake', 'rossville', 'auburn'])), reconciles: shawneeAudit.active >= sumFor(new Set(['topeka', 'silverlake', 'rossville', 'auburn'])).active && shawneeAudit.pending >= sumFor(new Set(['topeka', 'silverlake', 'rossville', 'auburn'])).pending }
  });

  return (
    <main className="md-page">
      <style>{`
        .md-page{color:#25354b;background:#fff}
        .md-wrap{max-width:1160px;margin:auto;padding:0 24px}
        .md-head{background:#172b49;color:#fff;padding:0 0 30px}
        .md-town-image{height:300px;position:relative;overflow:hidden;margin-bottom:25px}
        .md-town-image img{object-fit:cover;object-position:center 50%}
        .md-head h1{font:400 clamp(32px,4vw,46px)/1.08 var(--serif);margin:0;letter-spacing:-.025em}
        .md-head p{max-width:760px;margin:12px 0 0;color:#dce3ed;font-size:15px;line-height:1.6}
        .md-intro{max-width:780px;color:#626e7a;font-size:14px;line-height:1.65;margin:0}
        .md-snapshot{background:#eae6dd;padding:27px 0 30px}
        .md-snapshot h2,.md-section h2,.md-final h2{font:400 clamp(25px,3vw,30px)/1.15 var(--serif);color:#172b49;margin:0 0 8px}
        .md-city{max-width:1160px;margin:0 auto;padding:30px 24px 26px;border-bottom:1px solid #d9d5cc}
        .md-city-heading{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:16px}
        .md-city-heading h2{font:400 27px/1.15 var(--serif);color:#172b49;margin:0}
        .md-city-heading a,.md-table a{color:#172b49;text-decoration:underline;text-underline-offset:3px;font-size:13px;font-weight:700}
        .md-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:13px}
        .md-kpi{background:#fff;padding:16px 18px;display:flex;flex-direction:column;gap:5px;text-decoration:none;color:#25354b;border:1px solid #e5e0d7}
        .md-kpi span,.md-price-summary span,.md-type-medians span{font-size:12px;color:#66717d}
        .md-kpi strong{font:400 27px var(--serif);color:#172b49}
        .md-kpi small{font-size:11px;color:#77818b}
        .md-panel{background:#fff;border:1px solid #e5e0d7;padding:17px 18px;min-width:0}
        .md-panel-heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}
        .md-panel-heading h3{font:400 19px var(--serif);color:#172b49;margin:0}
        .md-panel-heading>span{font-size:11px;color:#7a838c}
        .md-price-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
        .md-price-summary>div,.md-type-medians>div{display:flex;flex-direction:column;gap:5px}
        .md-price-summary strong{font:400 19px var(--serif);color:#172b49}
        .md-small-note,.md-city-foot{font-size:11px;line-height:1.55;color:#727d87;margin:12px 0 0}
        .md-two-col{display:grid;grid-template-columns:1fr 1fr;gap:13px;margin-top:13px}
        .md-table{width:100%;border-collapse:collapse;font-size:12px}
        .md-table th,.md-table td{padding:8px 5px;border-bottom:1px solid #eee9e1;text-align:left}
        .md-table th{font-size:10px;color:#76808a;font-weight:700}
        .md-table td:not(:first-child),.md-table th:not(:first-child){text-align:right}
        .md-band-list{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .md-band{display:flex;justify-content:space-between;gap:8px;padding:10px 11px;background:#f5f3ee;color:#34445a;text-decoration:none;font-size:12px}
        .md-band strong{color:#172b49}
        .md-updates{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .md-updates>div{display:flex;flex-direction:column;gap:5px}
        .md-updates strong{font:400 24px var(--serif);color:#172b49}
        .md-updates span{font-size:12px;color:#65717d}
        .md-type-medians{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .md-type-medians strong{font:400 19px var(--serif);color:#172b49}
        .md-type-medians small{font-size:10px;color:#78828c}
        .md-empty{font-size:12px;color:#78828c;margin:4px 0}
        .md-snapshot-note{font-size:11px;color:#697581;margin:12px 0 0}
        .md-section{padding:34px 0}
        .md-context-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:18px}
        .md-context-card{background:#f5f3ee;padding:18px}
        .md-context-card h3{font:400 19px var(--serif);color:#172b49;margin:0 0 7px}
        .md-context-card p{font-size:13px;line-height:1.6;color:#626e7a;margin:0}
        .md-links{background:#f3f0e9;padding:26px 0}
        .md-links-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
        .md-link-card{background:#fff;border:1px solid #e3dfd6;padding:17px 18px;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
        .md-link-card h3{font:400 18px var(--serif);color:#172b49;margin:0}
        .md-link-card p{font-size:12px;line-height:1.5;color:#626e7a;margin:0;flex:1}
        .md-link-card a{font-size:13px;font-weight:700;color:#172b49;text-decoration:underline;text-underline-offset:3px}
        .md-final{padding:28px 0;text-align:center}
        .md-final p{font-size:13px;color:#65717e;margin:0 0 14px}
        @media(max-width:720px){.md-town-image{height:240px}.md-context-grid,.md-links-grid,.md-two-col{grid-template-columns:1fr}.md-kpis{grid-template-columns:1fr 1fr}.md-kpi:last-child{grid-column:1/-1}}
        @media(max-width:480px){.md-wrap,.md-city{padding-left:18px;padding-right:18px}.md-city-heading{align-items:flex-start;flex-direction:column}.md-price-summary{grid-template-columns:1fr 1fr}.md-price-summary>div:last-child{grid-column:1/-1}.md-panel{padding:14px}.md-band-list{grid-template-columns:1fr}}
      `}</style>
      <header className="md-head">
        <div className="md-town-image"><Image src="/images/guides/st-marys-housing-market.png" alt="Aerial view of St. Marys, Kansas" fill priority sizes="100vw"/></div>
        <div className="md-wrap"><h1>Local market data, made clear.</h1><p>Current homes and properties for sale in St. Marys, Wamego, Pottawatomie County and Shawnee County, with active and pending inventory and asking-price context.</p></div>
      </header>
      <section className="md-snapshot">
        <div className="md-wrap">
          <h2>Current active inventory</h2>
          <p className="md-intro">See the available choices in each community first. Pending listings are shown separately, and every price measure below is an asking price, not a sale price.</p>
          <p className="md-snapshot-note">Snapshot: {snapshotDate}. Source: SMRE cached MLS Grid feed, Sunflower MLS and FHAR MLS. Active and pending listings only.</p>
        </div>
        <CityDashboard city="St. Marys" listings={current} snapshotDate={snapshotDate}/>
        <CityDashboard city="Wamego" listings={current} snapshotDate={snapshotDate}/>
        <CityDashboard city="Pottawatomie County" county listings={current} snapshotDate={snapshotDate}/>
        <CityDashboard city="Shawnee County" county listings={current} snapshotDate={snapshotDate}/>
        <div className="md-wrap"><p className="md-snapshot-note">County figures are conservative city-based estimates, not parcel-level county totals. Pottawatomie includes St. Marys (including St, Saint and possessive punctuation variants), Wamego, Belvue, Emmett, Havensville, Louisville, Olsburg, Onaga, St. George, Westmoreland and Wheaton. Shawnee includes Topeka, Auburn, Rossville and Silver Lake. Manhattan, Willard and other boundary-ambiguous communities, plus unincorporated/rural place names that cannot be reliably assigned from the feed City field, are excluded. Properties without a city match are not counted.</p></div>
      </section>
      <section className="md-section">
        <div className="md-wrap">
          <h2>Reading the local market</h2>
          <p className="md-intro">Active inventory shows what buyers can consider today. Asking prices do not establish what a property will sell for. Property type, condition, location and comparable properties all matter when evaluating a home or land.</p>
          <div className="md-context-grid">
            <article className="md-context-card"><h3>For buyers</h3><p>Compare available properties, asking prices and competing listings. A local agent can help put each property in context.</p></article>
            <article className="md-context-card"><h3>For sellers</h3><p>See the homes buyers can choose from, then discuss relevant comparable properties before setting a pricing strategy.</p></article>
            <article className="md-context-card"><h3>For land and investment</h3><p>Compare similar property types. Land, residential, farm and commercial listings need different context.</p></article>
          </div>
        </div>
      </section>
      <section className="md-links"><div className="md-wrap"><div className="md-links-grid">
        <article className="md-link-card"><h3>Browse local listings</h3><p>See properties currently offered in the communities SMRE serves.</p><Link href="/listings">View listings</Link></article>
        <article className="md-link-card"><h3>Explore local guides</h3><p>Find practical information about buying, selling and owning property in the area.</p><Link href="/guides">Read local guides</Link></article>
        <article className="md-link-card"><h3>Understand your property's value</h3><p>Request a conversation about your home, land or investment property.</p><Link href="/valuation">Request a valuation</Link></article>
      </div></div></section>
      <section className="md-final"><div className="md-wrap"><h2>Questions about a local property?</h2><p>Talk with the SMRE team about your plans and the local market.</p><Link className="button button-dark" href="/contact">Contact SMRE</Link></div></section>
    </main>
  );
}
