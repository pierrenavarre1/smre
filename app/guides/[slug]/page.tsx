import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAdminData } from '../../lib/admin-store';
import { SharePage } from '../../components/SharePage';
import { blogArticles } from '../../lib/blog';

const relatedBlogSlugs:Record<string,string[]>={
  'pottawatomie-county-building-permits-zoning':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'buying-land-pottawatomie-county':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'rural-water-vs-private-well':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important'],
  'septic-systems-rural-kansas':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important'],
  'buying-acreage-near-st-marys':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'st-marys-housing-market':['3-things-to-know-about-the-home-appraisal','the-ultimate-guide-to-selling-your-home-quickly'],
  'wamego-housing-market':['3-things-to-know-about-the-home-appraisal','top-housing-markets-to-watch-in-2025-where-should-investors-focus'],
  'buying-home-between-topeka-and-manhattan':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','smart-strategies-to-save-for-a-down-payment-on-your-dream-home'],
  'selling-home-st-marys':['the-ultimate-guide-to-selling-your-home-quickly','the-real-estate-commission-a-detailed-explanation','3-things-to-know-about-the-home-appraisal'],
  'first-time-home-buyer-northeast-kansas':['smart-strategies-to-save-for-a-down-payment-on-your-dream-home','what-is-due-diligence-when-buying-a-home-and-why-its-so-important'],
  'buying-land-northeast-kansas':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'five-acres-pottawatomie-county':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'building-on-acreage-northeast-kansas':['what-is-due-diligence-when-buying-a-home-and-why-its-so-important','what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions'],
  'home-selling-process-step-by-step':['the-ultimate-guide-to-selling-your-home-quickly','the-real-estate-commission-a-detailed-explanation']
};

export async function generateStaticParams(){const {guides}=await getAdminData();return guides.map(g=>({slug:g.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const {guides}=await getAdminData(); const g=guides.find(item=>item.slug===slug && !item.draft);
  return g?{title:g.title,description:g.description,alternates:{canonical:`https://www.smre.info/guides/${g.slug}`}}:{};
}

export default async function GuidePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const {guides}=await getAdminData(); const g=guides.find(item=>item.slug===slug); if(!g)notFound();
  const relatedArticles=(relatedBlogSlugs[g.slug]||[]).map(articleSlug=>blogArticles.find(article=>article.slug===articleSlug)).filter(Boolean);
  const marketTown = g.slug === 'st-marys-housing-market' ? 'St. Marys' : g.slug === 'wamego-housing-market' ? 'Wamego' : undefined;
  const hasLandFilter = ['buying-land-pottawatomie-county','buying-acreage-near-st-marys','buying-land-northeast-kansas','five-acres-pottawatomie-county','building-on-acreage-northeast-kansas','rural-water-vs-private-well','septic-systems-rural-kansas'].includes(g.slug);
  const listingsHref = marketTown ? `/listings?city=${encodeURIComponent(marketTown)}` : hasLandFilter ? '/listings?type=Land' : undefined;
  const guideUrl = `https://www.smre.info/guides/${g.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    author: { '@type': 'Organization', name: "St. Mary's Real Estate" },
    publisher: { '@type': 'Organization', name: "St. Mary's Real Estate", url: 'https://www.smre.info' },
    mainEntityOfPage: guideUrl,
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.smre.info/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.smre.info/guides' },
      { '@type': 'ListItem', position: 3, name: g.title, item: guideUrl },
    ],
  };
  return <main className="guide-detail-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([articleSchema,breadcrumbSchema])}} />
    <style>{`
      .guide-detail-page{padding-bottom:76px}
      .guide-detail-hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);grid-template-rows:minmax(0,1fr);height:clamp(440px,36vw,540px);min-height:0;overflow:hidden;background:#f5f2eb}
      .guide-detail-hero-copy{padding:44px clamp(36px,6vw,100px);align-self:center;min-width:0}
      .guide-detail-hero-copy .back{display:inline-block;margin:0 0 24px;color:var(--navy);font-size:12px;font-weight:700;text-decoration:none}
      .guide-detail-hero-copy .back:hover{text-decoration:underline;text-underline-offset:3px}
      .guide-detail-hero-copy .eyebrow{margin:0 0 12px}
      .guide-detail-hero-copy h1{font:400 clamp(38px,4.1vw,56px)/1.04 var(--serif);letter-spacing:-.04em;margin:0 0 16px;color:var(--navy);max-width:680px}
      .guide-detail-hero-copy .guide-intro{font-size:15px;line-height:1.7;color:#4d5663;max-width:610px;margin:0}
      .guide-detail-hero-copy .guide-updated{margin:14px 0 0;color:#68717b;font-size:12px}
      .guide-detail-hero-photo{position:relative;height:100%;min-width:0;min-height:0;overflow:hidden;background:#eeece6}
      .guide-detail-hero-photo img{position:absolute;inset:0;display:block;width:100%;height:100%;min-height:0;object-fit:cover;object-position:center}
      .guide-detail-content{max-width:1120px;margin:0 auto;padding:0 26px}
      .guide-content{max-width:760px;padding:56px 0 42px}
      .guide-content section{margin-bottom:42px}
      .guide-content h2{font-family:var(--serif);font-size:32px;line-height:1.1;font-weight:400;margin:0 0 12px;color:var(--navy)}
      .guide-content p{font-size:16px;line-height:1.8;color:#5c6470;margin:0}
      .guide-source-details{max-width:760px;border-top:1px solid var(--line);padding:24px 0;color:#5c6470;font-size:13px}
      .guide-source-details summary{cursor:pointer;color:var(--navy);font-weight:700}
      .guide-source-details summary span{margin-left:6px;color:#737b85;font-weight:400}
      .guide-source-details p{line-height:1.65}
      .guide-source-details ul{padding-left:19px;line-height:1.8}
      .guide-source-details a{color:var(--navy)}
      .guide-related{max-width:760px;padding:28px 0 34px;border-top:1px solid var(--line)}
      .guide-related h2{font:400 30px/1.15 var(--serif);color:var(--navy);margin:0 0 8px}
      .guide-related>p{font-size:14px;line-height:1.7;color:var(--muted);margin:0 0 16px}
      .guide-related-list{display:grid;gap:10px}
      .guide-related-list a{display:block;padding:14px 16px;border:1px solid var(--line);color:var(--navy);text-decoration:none;font-size:14px;font-weight:650;line-height:1.45}
      .guide-related-list a:hover{text-decoration:underline;text-underline-offset:3px;background:#faf9f6}
      .guide-cta{background:var(--wash);padding:38px;margin-top:10px;max-width:760px}
      .guide-cta h2{font-family:var(--serif);font-size:36px;font-weight:400;margin:0 0 12px;color:var(--navy)}
      .guide-cta p:not(.eyebrow){color:var(--muted);max-width:600px;line-height:1.7}
      .guide-cta .button{margin-top:8px}
      @media(max-width:800px){
        .guide-detail-hero{grid-template-columns:1fr}
        .guide-detail-hero-copy{padding:38px 24px 34px}
        .guide-detail-hero-photo{min-height:260px;max-height:340px}
        .guide-detail-hero-photo img{min-height:260px;max-height:340px}
        .guide-detail-content{padding:0 20px}
        .guide-content{padding:42px 0 34px}
      }
      @media(max-width:600px){
        .guide-detail-hero-copy h1{font-size:44px}
        .guide-detail-hero-copy .back{margin-bottom:24px}
        .guide-detail-hero-photo{min-height:220px;max-height:260px}
        .guide-detail-hero-photo img{min-height:220px;max-height:260px}
        .guide-content h2{font-size:29px}
        .guide-cta{padding:28px 24px}
        .guide-related h2{font-size:27px}
      }
    `}</style>
    <section className="guide-detail-hero">
      <div className="guide-detail-hero-copy">
        <Link href="/guides" className="back">← All Guides</Link>
        <p className="eyebrow">{g.category}</p>
        <h1>{g.title}</h1>
        <SharePage title={`${g.title} | St. Mary’s Real Estate`} description={g.description}/>
        <p className="guide-intro">{g.intro}</p>
        <p className="guide-updated">{g.updated}</p>
      </div>
      {g.heroImage ? <div className="guide-detail-hero-photo"><img src={g.heroImage.src} alt={g.heroImage.alt} fetchPriority="high" /></div> : null}
    </section>
    <div className="guide-detail-content">
      {listingsHref ? <section className="guide-related guide-listings-link"><h2>{marketTown ? `Homes for sale in ${marketTown}` : 'Explore land and acreage listings'}</h2><p>{marketTown ? `Browse current homes and properties listed in ${marketTown}, Kansas.` : 'See land listings and acreage opportunities across the local market.'}</p><Link href={listingsHref}>View matching listings</Link></section> : null}
      <div className="guide-content">{g.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div>
      {g.sources?.length ? <details className="guide-source-details"><summary>Sources & further reading <span>{g.sources.length}</span></summary><p>References used for this guide. Rules and programs can change, so confirm current requirements directly with the appropriate office.</p><ul>{g.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul></details> : null}
      {relatedArticles.length>0 ? <section className="guide-related"><h2>Related real estate articles</h2><p>More information on topics covered in this guide.</p><div className="guide-related-list">{relatedArticles.map(article=>article&&<Link key={article.slug} href={`/real-estate-blog/${article.slug}`}>{article.title} →</Link>)}</div></section> : null}
      <div className="guide-cta"><p className="eyebrow">HAVE A QUESTION?</p><h2>Talk through your property plans.</h2><p>Whether you’re buying, selling or looking at land, we’re happy to help you sort through the local questions.</p><Link href="/contact" className="button button-dark">Contact SMRE</Link></div>
    </div>
  </main>;
}
