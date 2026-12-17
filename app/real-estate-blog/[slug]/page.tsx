import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';
import { blogArticles, getBlogArticle } from '../../lib/blog';
import BlogMarkdown from '../../components/BlogMarkdown';

const relatedGuideSlugs:Record<string,string[]>={
  'the-real-estate-commission-a-detailed-explanation':['selling-home-st-marys','home-selling-process-step-by-step'],
  'what-is-due-diligence-when-buying-a-home-and-why-its-so-important':['pottawatomie-county-building-permits-zoning','buying-land-pottawatomie-county','rural-water-vs-private-well','septic-systems-rural-kansas'],
  'smart-strategies-to-save-for-a-down-payment-on-your-dream-home':['first-time-home-buyer-northeast-kansas','buying-home-between-topeka-and-manhattan'],
  'top-housing-markets-to-watch-in-2025-where-should-investors-focus':['st-marys-housing-market','wamego-housing-market','buying-home-between-topeka-and-manhattan'],
  '3-things-to-know-about-the-home-appraisal':['st-marys-housing-market','wamego-housing-market','selling-home-st-marys'],
  'the-ultimate-guide-to-selling-your-home-quickly':['selling-home-st-marys','home-selling-process-step-by-step'],
  'the-8-seconds-youll-love-a-home':['first-time-home-buyer-northeast-kansas','buying-home-between-topeka-and-manhattan'],
  'what-is-a-property-survey-exploring-its-importance-in-real-estate-transactions':['buying-land-pottawatomie-county','five-acres-pottawatomie-county','building-on-acreage-northeast-kansas'],
  'the-importance-of-indoor-air-quality-how-to-keep-your-home-healthy-and-eco-friendly':['buying-acreage-near-st-marys','building-on-acreage-northeast-kansas']
};

const guideTitles:Record<string,string>={
  'pottawatomie-county-building-permits-zoning':'Pottawatomie County Building Permits, Zoning & Building Codes',
  'buying-land-pottawatomie-county':'Buying Land in Pottawatomie County',
  'rural-water-vs-private-well':'Rural Water vs. Private Well in Pottawatomie County',
  'septic-systems-rural-kansas':'Septic Systems in Rural Kansas',
  'buying-acreage-near-st-marys':'Buying Acreage Near St. Marys',
  'st-marys-housing-market':'St. Marys Housing Market',
  'wamego-housing-market':'Wamego Housing Market',
  'buying-home-between-topeka-and-manhattan':'Buying a Home Between Topeka and Manhattan',
  'selling-home-st-marys':'Selling a Home in St. Marys',
  'first-time-home-buyer-northeast-kansas':'First-Time Home Buyer in Northeast Kansas',
  'buying-land-northeast-kansas':'Buying Land in Northeast Kansas',
  'five-acres-pottawatomie-county':'What Does 5 Acres Actually Get You in Pottawatomie County?',
  'building-on-acreage-northeast-kansas':'Building on Acreage in Northeast Kansas',
  'home-selling-process-step-by-step':'Understanding the Home-Selling Process'
};

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/real-estate-blog/${article.slug}` },
    openGraph: { type: 'article', title: article.title, description: article.description, images: [{ url: `https://www.smre.info${article.image}`, alt: article.imageAlt || article.cardTitle }] },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [`https://www.smre.info${article.image}`] },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) permanentRedirect('/real-estate-blog');
  const relatedGuides=(relatedGuideSlugs[article.slug]||[]).map(guideSlug=>({slug:guideSlug,title:guideTitles[guideSlug]})).filter(guide=>guide.title);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.originalDate === 'December 1, 2026' ? '2026-12-01' : undefined,
    dateModified: '2026-12-03',
    author: { '@type': 'Organization', name: 'St. Mary’s Real Estate' },
    publisher: { '@type': 'Organization', name: 'St. Mary’s Real Estate', url: 'https://www.smre.info' },
    mainEntityOfPage: `https://www.smre.info/real-estate-blog/${article.slug}/`,
  };

  const references = article.slug === 'the-real-estate-commission-a-detailed-explanation'
    ? [{ label: 'National Association of REALTORS®: Consumer Guide to Written Buyer Agreements', url: 'https://www.nar.realtor/the-facts/consumer-guide-to-written-buyer-agreements' }, { label: 'National Association of REALTORS®: Settlement FAQs', url: 'https://www.nar.realtor/the-facts/nar-settlement-faqs' }]
    : article.slug === 'the-importance-of-indoor-air-quality-how-to-keep-your-home-healthy-and-eco-friendly'
    ? [{ label: 'U.S. Environmental Protection Agency: Indoor Air Quality', url: 'https://www.epa.gov/air-quality/indoor-air-quality' }, { label: 'U.S. Environmental Protection Agency: What Can I Do to Improve Indoor Air Quality in My Home?', url: 'https://www.epa.gov/indoor-air-quality-iaq/what-can-i-do-improve-indoor-air-quality-my-home' }]
    : [];

  return <main className="smre-blog-article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <style>{`
      .smre-blog-article{padding-bottom:76px}
      .article-hero{background:#f5f2eb;padding:0 24px 58px}
      .article-hero-inner{max-width:1080px;margin:0 auto}
      .article-hero-image{display:block;width:100%;height:330px;object-fit:cover;object-position:center 48%;margin-bottom:36px}
      .article-hero-copy{max-width:900px;margin:0 auto}
      .article-back{display:inline-block;color:var(--navy);font-size:12px;font-weight:700;text-decoration:none;margin:0 0 30px}
      .article-back:hover{text-decoration:underline;text-underline-offset:3px}
      .article-hero h1{font:400 clamp(40px,5.5vw,64px)/1.05 var(--serif);letter-spacing:-.04em;color:var(--navy);max-width:900px;margin:0 0 18px}
      .article-deck{font-size:17px;line-height:1.75;color:#59616b;max-width:760px;margin:0}
      .article-body-wrap{max-width:1080px;margin:0 auto;padding:0 24px}
      .article-body{max-width:760px;padding:52px 0 26px}
      .article-body>.article-intro{font-size:18px;line-height:1.85;color:#3f4854;margin:0 0 38px}
      .article-section{margin:0 0 36px}
      .article-section h2{font:400 32px/1.15 var(--serif);color:var(--navy);margin:0 0 14px}
      .article-section p{font-size:16px;line-height:1.85;color:#59616b;margin:0 0 14px}
      .article-section ul{padding-left:22px;margin:8px 0 16px;color:#59616b}
      .article-section li{font-size:15px;line-height:1.8;padding-left:4px;margin:4px 0}
      .article-markdown h2{font:400 32px/1.15 var(--serif);color:var(--navy);margin:34px 0 14px}
      .article-markdown h3{font:400 25px/1.2 var(--serif);color:var(--navy);margin:28px 0 12px}
      .article-markdown p{font-size:16px;line-height:1.85;color:#59616b;margin:0 0 17px}
      .article-markdown ul,.article-markdown ol{padding-left:24px;margin:8px 0 20px;color:#59616b}
      .article-markdown li{font-size:15px;line-height:1.8;padding-left:4px;margin:5px 0}
      .article-markdown a{color:var(--navy);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
      .article-markdown strong{color:#394452;font-weight:700}
      .article-takeaway{margin:8px 0 30px;padding:24px 27px;background:#f5f2eb;border-left:3px solid var(--navy)}
      .article-takeaway strong{display:block;color:var(--navy);font:400 24px/1.2 var(--serif);margin-bottom:8px}
      .article-takeaway p{margin:0;color:#59616b;font-size:15px;line-height:1.75}
      .article-references{border-top:1px solid #e2e5e8;padding:24px 0 30px;color:#606975;font-size:13px;line-height:1.8}
      .article-references strong{display:block;color:var(--navy);margin-bottom:8px}
      .article-references ul{padding-left:19px;margin:0}
      .article-references a{color:var(--navy);text-underline-offset:3px}
      .article-related{max-width:760px;padding:24px 0 28px;border-top:1px solid #e2e5e8}
      .article-related h2{font:400 29px/1.15 var(--serif);color:var(--navy);margin:0 0 8px}
      .article-related>p{font-size:14px;line-height:1.7;color:#59616b;margin:0 0 14px}
      .article-related-links{display:grid;gap:9px}
      .article-related-links a{display:block;padding:12px 14px;border:1px solid #e2e5e8;color:var(--navy);font-size:14px;font-weight:650;line-height:1.45;text-decoration:none}
      .article-related-links a:hover{text-decoration:underline;text-underline-offset:3px;background:#faf9f6}
      .article-next-steps{display:flex;flex-wrap:wrap;gap:10px 20px;margin-top:18px}
      .article-next-steps a{color:var(--navy);font-size:14px;font-weight:700;text-underline-offset:3px}
      .article-cta{max-width:760px;background:#f7f7f5;padding:30px;margin:12px 0 0}
      .article-cta h2{font:400 32px/1.15 var(--serif);color:var(--navy);margin:0 0 10px}
      .article-cta p{font-size:15px;line-height:1.75;color:#59616b;margin:0 0 18px}
      .article-cta .button{display:inline-block}
      @media(max-width:600px){.article-hero{padding:0 20px 42px}.article-hero-image{height:220px;margin-bottom:28px}.article-back{margin-bottom:23px}.article-hero h1{font-size:43px}.article-deck{font-size:16px}.article-body-wrap{padding:0 20px}.article-body{padding:38px 0 20px}.article-body>.article-intro{font-size:17px}.article-section h2{font-size:29px}.article-cta{padding:25px 22px}}
    `}</style>
    <section className="article-hero">
      <div className="article-hero-inner">
        <img className="article-hero-image" src={article.image} alt={article.imageAlt || article.cardTitle} />
        <div className="article-hero-copy"><Link className="article-back" href="/real-estate-blog">← All Articles</Link>
        <h1>{article.title}</h1>
        <p className="article-deck">{article.description}</p></div>
      </div>
    </section>
    <div className="article-body-wrap">
      <article className="article-body">
        {article.content ? <BlogMarkdown content={article.content} /> : <>
        <p className="article-intro">{article.intro}</p>
        {article.sections.map((section) => <section className="article-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.bullets?.length ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
        </section>)}
        <div className="article-takeaway"><strong>The takeaway</strong><p>{article.takeaway}</p></div>
        </>}
        {references.length ? <div className="article-references"><strong>Sources and further reading</strong><ul>{references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.label}</a></li>)}</ul><p>Information is general in nature and may change. Confirm current requirements and obtain professional advice for your specific circumstances.</p></div> : null}
        {relatedGuides.length>0 ? <section className="article-related"><h2>Related local real estate guides</h2><p>Explore more detailed information about buying, selling and owning property in Northeast Kansas.</p><div className="article-related-links">{relatedGuides.map(guide=><Link key={guide.slug} href={`/guides/${guide.slug}`}>{guide.title} →</Link>)}</div></section> : null}
        <div className="article-cta"><h2>Talk with a local real estate professional.</h2><p>If you are buying, selling or weighing a property decision in Northeast Kansas, we are happy to help you sort through the questions.</p><Link href="/contact" className="button button-dark">Contact SMRE</Link><div className="article-next-steps"><Link href="/listings">Search Listings</Link><Link href="/valuation">Get a Home Value</Link><Link href="/contact">Contact SMRE</Link></div></div>
      </article>
    </div>
  </main>;
}
