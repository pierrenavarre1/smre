import Link from 'next/link';
import Image from 'next/image';
import { getListings } from '../lib/listings';

export const metadata = {
  title: 'Northeast Kansas Market Data',
  description: 'Current active real estate inventory and local market resources for St. Marys and Wamego, Kansas.',
  alternates: { canonical: 'https://www.smre.info/market-data' },
};

export default async function MarketDataPage() {
  const listings = await getListings();
  const active = listings.filter((listing) => listing.StandardStatus === 'Active');
  const stMarys = active.filter((listing) => /^(st\.?\s*marys|saint marys)$/i.test(listing.City || '')).length;
  const wamego = active.filter((listing) => /^wamego$/i.test(listing.City || '')).length;
  const snapshotDate = new Date().toLocaleDateString('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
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
        .md-head p{max-width:700px;margin:12px 0 0;color:#dce3ed;font-size:15px;line-height:1.6}
        .md-snapshot{background:#eae6dd;padding:28px 0}
        .md-snapshot h2,.md-section h2,.md-final h2{font:400 clamp(25px,3vw,30px)/1.15 var(--serif);color:#172b49;margin:0 0 8px}
        .md-intro{max-width:760px;color:#626e7a;font-size:14px;line-height:1.65;margin:0}
        .md-snapshot-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}
        .md-snapshot-card{background:#fff;padding:20px 22px;display:flex;justify-content:space-between;align-items:center;gap:12px}
        .md-snapshot-card strong{font:400 23px var(--serif);color:#172b49}
        .md-snapshot-card span{font-size:14px;color:#39485b;font-weight:700}
        .md-note{font-size:11px;color:#66717d;margin:13px 0 0}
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
        @media(max-width:720px){.md-town-image{height:240px}.md-context-grid{grid-template-columns:1fr}.md-links-grid{grid-template-columns:1fr}}
        @media(max-width:480px){.md-wrap{padding:0 18px}.md-snapshot-card{padding:15px;align-items:flex-start;flex-direction:column}.md-snapshot-card strong{font-size:21px}}
      `}</style>
      <header className="md-head">
        <div className="md-town-image">
          <Image src="/images/guides/st-marys-housing-market.png" alt="Aerial view of St. Marys, Kansas" fill priority sizes="100vw"/>
        </div>
        <div className="md-wrap">
          <h1>Local market data, made clear.</h1>
          <p>Start with the homes currently on the market in St. Marys and Wamego, then explore local resources and talk through what the numbers mean for your next move.</p>
        </div>
      </header>
      <section className="md-snapshot">
        <div className="md-wrap">
          <h2>Current active inventory</h2>
          <p className="md-intro">A live snapshot of active listings in the two local markets. These counts describe current competition, not completed sales.</p>
          <div className="md-snapshot-grid">
            <div className="md-snapshot-card"><strong>St. Marys</strong><span>{stMarys} active listings</span></div>
            <div className="md-snapshot-card"><strong>Wamego</strong><span>{wamego} active listings</span></div>
          </div>
          <p className="md-note">Snapshot date: {snapshotDate}. Source: SMRE cached MLS listing feed. Active listings only.</p>
          <p className="md-note">Explore current properties: <Link href="/listings?city=St.%20Marys">St. Marys listings</Link> or <Link href="/listings?city=Wamego">Wamego listings</Link>.</p>
        </div>
      </section>
      <section className="md-section">
        <div className="md-wrap">
          <h2>Reading the local market</h2>
          <p className="md-intro">Active inventory gives a useful view of the choices buyers can consider today. It does not tell the full story on its own. Property type, condition, location, pricing and recent comparable sales all matter when evaluating a home or land.</p>
          <div className="md-context-grid">
            <article className="md-context-card"><h3>For buyers</h3><p>Compare available properties and their features. A local agent can help put asking prices, condition and competing listings into context.</p></article>
            <article className="md-context-card"><h3>For sellers</h3><p>Look at the homes buyers can choose from, then consider recent comparable sales before setting a pricing strategy.</p></article>
            <article className="md-context-card"><h3>For land and investment</h3><p>Compare like with like. Land, residential and commercial properties need different context and should not be blended into one measure.</p></article>
          </div>
        </div>
      </section>
      <section className="md-links">
        <div className="md-wrap">
          <div className="md-links-grid">
            <article className="md-link-card"><h3>Browse local listings</h3><p>See properties currently offered in the communities SMRE serves.</p><Link href="/listings">View listings</Link></article>
            <article className="md-link-card"><h3>Explore local guides</h3><p>Find practical information about buying, selling and owning property in the area.</p><Link href="/guides">Read local guides</Link></article>
            <article className="md-link-card"><h3>Understand your property's value</h3><p>Request a conversation about your home, land or investment property.</p><Link href="/valuation">Request a valuation</Link></article>
          </div>
        </div>
      </section>
      <section className="md-final">
        <div className="md-wrap"><h2>Questions about a local property?</h2><p>Talk with the SMRE team about your plans and the local market.</p><Link className="button button-dark" href="/contact">Contact SMRE</Link></div>
      </section>
    </main>
  );
}
