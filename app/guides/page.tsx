import Link from 'next/link';
import { getAdminData } from '../lib/admin-store';

export const metadata={title:'Real Estate Guides',description:'Practical guides for buying, selling and owning property in St. Marys, Wamego, Topeka, Manhattan and Northeast Kansas.',alternates:{canonical:'https://www.smre.info/guides'}};

const groups=[
  {title:'Buying a Home',category:'LOCAL BUYING'},
  {title:'Selling a Home',category:'LOCAL SELLING'},
  {title:'Land & Rural Property',category:'LAND & ACREAGE'},
  {title:'Local Market',category:'LOCAL MARKET'},
  {title:'County Rules & Permits',category:'COUNTY REGULATIONS'},
];

export default async function Guides(){
  const {guides}=await getAdminData();
  const published=guides.filter(g=>!g.draft);
  const used=new Set<string>();
  const sections=groups.map(group=>{
    const items=published.filter(g=>g.category===group.category);
    items.forEach(g=>used.add(g.slug));
    return {...group,items};
  }).filter(group=>group.items.length>0);
  const other=published.filter(g=>!used.has(g.slug));
  if(other.length)sections.push({title:'More Guides',category:'OTHER',items:other} as any);

  return <div className="guides-page">
    <style>{`
      @media(min-width:851px){
        .guides-page .guides-hero-copy{align-items:center}
        .guides-page .guides-hero-copy>h1,
        .guides-page .guides-hero-copy>p,
        .guides-page .guides-hero-copy>.guides-topic-links{
          width:100%;
          max-width:560px;
        }
      }
    `}</style>
    <header className="guides-hero">
      <div className="guides-hero-inner">
        <div className="guides-hero-copy">
          <h1>Real Estate Guides</h1>
          <p>Practical answers for buying, selling and owning property across Northeast Kansas.</p>
          <nav className="guides-topic-links" aria-label="Browse guide topics">
            <a href="#guide-category-local-buying">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></svg>
              <span>Buying</span>
            </a>
            <a href="#guide-category-local-selling">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="4" /><path d="m11 11 9 9m-4-4 2-2m-5-1 2-2" /></svg>
              <span>Selling</span>
            </a>
            <a href="#guide-category-land-acreage">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22v-7" /><path d="M7 15a5 5 0 0 1-1-9.9A6 6 0 0 1 17.5 4 5 5 0 0 1 18 14.9" /><path d="M8 12h8" /></svg>
              <span>Land &amp; acreage</span>
            </a>
          </nav>
        </div>
        <div className="guides-hero-image" role="img" aria-label="A welcoming Northeast Kansas home with a covered porch and mature landscaping" />
      </div>
    </header>
    <div className="guides-content">
    <div className="guides-sections">
      {sections.map(section=><section className="guide-category" id={`guide-category-${section.category.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} key={section.category}>
        <div className="guide-category-heading">
          <div className="guide-category-title"><h2>{section.title}</h2><span>{section.items.length} {section.items.length===1?'guide':'guides'}</span></div>
        </div>
        <div className="guide-grid">{section.items.map(g=><Link href={`/guides/${g.slug}`} className="guide-card" key={g.slug}>
          <div className="guide-card-photo"><img src={g.heroImage?.src || "/images/guides/real-estate-guides-hero.png"} alt={g.heroImage?.alt || "Northeast Kansas real estate"} loading="lazy" /></div><h3>{g.title}</h3><p>{g.description}</p><span className="guide-link">Read guide</span>
        </Link>)}</div>
      </section>)}
      <section className="guide-category" style={{marginTop:48,padding:'34px 0',borderTop:'1px solid var(--line)'}}>
        <h2>Owning and managing property locally.</h2>
        <p>Explore local market context or learn about customizable property management support from Topeka to Manhattan.</p>
        <div style={{display:'flex',gap:22,flexWrap:'wrap',marginTop:14}}>
          <Link className="text-link" href="/market-data">Northeast Kansas market data</Link>
          <Link className="text-link" href="/property-management">Property management services</Link>
        </div>
      </section>
      </div>
    </div>
  </div>;
}
