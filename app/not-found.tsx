import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
  description: 'The page may have moved or the property listing is no longer available. Search current listings or explore local real estate guides.',
  robots: { index: false, follow: true },
};

const guides = [
  { href: '/guides/buying-land-pottawatomie-county', title: 'Buying Land in Pottawatomie County', detail: 'What to know before purchasing land.' },
  { href: '/guides/selling-home-st-marys', title: 'Selling a Home in St. Marys', detail: 'Local guidance for preparing and selling.' },
  { href: '/guides/first-time-home-buyer-northeast-kansas', title: 'First-Time Home Buyer', detail: 'A practical starting point for your purchase.' },
];

export default function NotFound() {
  return (
    <section className="section container" style={{ paddingTop: 'clamp(64px, 9vw, 112px)', paddingBottom: 'clamp(72px, 10vw, 128px)' }}>
      <style>{`
        .smre-not-found{max-width:920px;margin:0 auto}
        .smre-not-found-kicker{font-size:10px;letter-spacing:.24em;text-transform:uppercase;font-weight:700;color:#697080;margin:0 0 20px}
        .smre-not-found h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(46px,7vw,76px);line-height:1.02;letter-spacing:-.045em;color:#0f1447;margin:0 0 22px;max-width:760px}
        .smre-not-found-intro{font-size:17px;line-height:1.8;color:#59616b;max-width:650px;margin:0 0 32px}
        .smre-not-found-actions{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 66px}
        .smre-not-found-guides{border-top:1px solid rgba(15,20,71,.18);padding-top:28px}
        .smre-not-found-guides h2{font:400 32px/1.15 Georgia,'Times New Roman',serif;letter-spacing:-.025em;color:#0f1447;margin:0 0 20px}
        .smre-not-found-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .smre-not-found-card{display:flex;flex-direction:column;gap:10px;padding:22px;border:1px solid rgba(15,20,71,.18);text-decoration:none;color:#0f1447;min-height:148px;transition:background .18s,border-color .18s}
        .smre-not-found-card:hover{background:#f7f7f5;border-color:#0f1447}
        .smre-not-found-card strong{font:400 21px/1.2 Georgia,'Times New Roman',serif}
        .smre-not-found-card span{font-size:13px;line-height:1.55;color:#68717b}
        .smre-not-found-contact{margin-top:38px;color:#59616b;font-size:14px}
        .smre-not-found-contact a{color:#0f1447;font-weight:700;text-underline-offset:3px}
        @media(max-width:700px){.smre-not-found-grid{grid-template-columns:1fr}.smre-not-found-actions{margin-bottom:48px}.smre-not-found-card{min-height:0}}
      `}</style>
      <div className="smre-not-found">
        <p className="smre-not-found-kicker">St. Mary’s Real Estate</p>
        <h1>This page may have moved.</h1>
        <p className="smre-not-found-intro">The page you followed may have moved, or the property listing is no longer available. You can search the current listings or use one of our local real estate guides to find the information you need.</p>
        <div className="smre-not-found-actions">
          <Link href="/listings" className="button button-dark">Search Current Listings</Link>
          <Link href="/real-estate-blog" className="button" style={{ border: '1px solid #0f1447', color: '#0f1447', background: '#fff' }}>Read the Real Estate Blog</Link>
        </div>
        <div className="smre-not-found-guides">
          <h2>Popular local guides</h2>
          <div className="smre-not-found-grid">
            {guides.map((guide) => <Link className="smre-not-found-card" href={guide.href} key={guide.href}>
              <strong>{guide.title}</strong><span>{guide.detail}</span>
            </Link>)}
          </div>
        </div>
        <p className="smre-not-found-contact">Need help finding a property or information? Call our office at <a href="tel:+17854652543">(785) 465-2543</a>.</p>
      </div>
    </section>
  );
}
