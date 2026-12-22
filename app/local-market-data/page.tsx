import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Local Market Data | St. Marys and Pottawatomie County',
  description: 'Quarterly local real estate market data for St. Marys and Pottawatomie County, Kansas, including median price, days on market, inventory and recent sales.',
  alternates: { canonical: '/local-market-data' },
};

const marketSections = [
  { title: 'Median sale price', detail: 'Median sale price for the reporting area and quarter.', note: 'When published, the median will be shown with the number of closed sales included in its calculation.' },
  { title: 'Days on market', detail: 'Days on market for closed residential sales in the reporting period.', note: 'The measure and reporting period will be identified with each update.' },
  { title: 'Inventory', detail: 'A snapshot of available listing inventory for the reporting area.', note: 'The snapshot date and included listing categories will be identified with each update.' },
  { title: 'Recent sales', detail: 'A summary of recent closed sales in the reporting area.', note: 'Any published sales summary will identify its reporting period and data basis.' },
];

export default function LocalMarketDataPage() {
  return (
    <section className="section container">
      <div className="page-intro">
        <p className="eyebrow">LOCAL REAL ESTATE INFORMATION</p>
        <h1>Local Market Data</h1>
        <p>Quarterly market updates for St. Marys and Pottawatomie County, Kansas. This page is structured for updates in January, April, July and October.</p>
      </div>

      <div className="market-update-note">
        <p className="eyebrow">QUARTERLY UPDATE SCHEDULE</p>
        <p>Updates are planned for January, April, July and October. Figures will be added when the corresponding reporting data is available and reviewed.</p>
      </div>

      <div className="market-data-grid">
        {marketSections.map((section) => (
          <article className="market-data-card" key={section.title}>
            <p className="eyebrow">QUARTERLY MEASURE</p>
            <h2>{section.title}</h2>
            <p>{section.detail}</p>
            <div className="market-placeholder" aria-label="Placeholder data">
              <span className="market-placeholder-label">PLACEHOLDER DATA</span>
              <span>Quarterly data has not been added yet.</span>
            </div>
            <p className="market-data-note">{section.note}</p>
          </article>
        ))}
      </div>

      <style>{`
        .market-update-note{max-width:850px;padding:25px 28px;border:1px solid var(--line);margin:0 0 34px}
        .market-update-note p:last-child{margin:0;color:var(--muted);font-size:15px;line-height:1.7}
        .market-data-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
        .market-data-card{border:1px solid var(--line);padding:28px;min-width:0}
        .market-data-card h2{font-family:var(--serif);font-size:30px;line-height:1.12;font-weight:400;letter-spacing:-.025em;margin:0 0 12px}
        .market-data-card>p:not(.eyebrow){color:var(--muted);font-size:14px;line-height:1.65}
        .market-placeholder{min-height:112px;margin:22px 0 15px;padding:20px;background:var(--wash);display:flex;flex-direction:column;justify-content:center;gap:7px}
        .market-placeholder-label{font-size:10px;letter-spacing:.16em;font-weight:700;color:var(--navy)}
        .market-placeholder>span:last-child{font-size:14px;color:var(--muted)}
        .market-data-card .market-data-note{font-size:12px;margin:0}
        @media(max-width:700px){.market-data-grid{grid-template-columns:1fr}.market-data-card{padding:23px}.market-update-note{padding:21px}}
      `}</style>
    </section>
  );
}
