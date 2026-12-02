import { GuideCardLink, GuideTopicLinks } from '../components/GuideAnalyticsLinks';
import { getAdminData } from '../lib/admin-store';

export const metadata={title:'Real Estate Guides',description:'Practical guides for buying, selling and owning property in St. Marys, Wamego, Topeka, Manhattan and Northeast Kansas.'};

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
    <header className="guides-hero">
      <div className="guides-hero-inner">
        <div className="guides-hero-copy">
          <h1>Real Estate Guides</h1>
          <p>Practical answers for buying, selling and owning property across Northeast Kansas.</p>
          <GuideTopicLinks />    </nav>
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
        <div className="guide-grid">{section.items.map(g=><GuideCardLink href={`/guides/${g.slug}`} slug={g.slug} title={g.title} className="guide-card" key={g.slug}>
          <div className="guide-card-photo"><img src={g.heroImage?.src || "/images/guides/real-estate-guides-hero.png"} alt={g.heroImage?.alt || "Northeast Kansas real estate"} loading="lazy" /></div><h3>{g.title}</h3><p>{g.description}</p><span className="guide-link">Read guide</span>
        </GuideCardLink>)}</div>
      </section>)}
    </div>
    </div>
  </div>;
}
