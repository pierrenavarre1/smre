import Image from 'next/image';
import Link from 'next/link';
import { getAdminData } from '../lib/admin-store';

export const metadata={title:'Real Estate Guides',description:'Practical guides for buying, selling and owning property in St. Marys, Wamego, Topeka, Manhattan and Northeast Kansas.'};

const groups=[
  {title:'Buying a Home',category:'LOCAL BUYING',image:'/images/guide-buying.svg',alt:'Illustration of a home and front door'},
  {title:'Selling a Home',category:'LOCAL SELLING',image:'/images/guide-selling.svg',alt:'Illustration of a home with a sold sign'},
  {title:'Land & Rural Property',category:'LAND & ACREAGE',image:'/images/guide-land.svg',alt:'Illustration of rolling acreage, a fence and a tree'},
  {title:'Local Market',category:'LOCAL MARKET',image:'/images/guide-market.svg',alt:'Illustration of a small town skyline and market trend line'},
  {title:'County Rules & Permits',category:'COUNTY REGULATIONS',image:'/images/guide-regulations.svg',alt:'Illustration of a permit document and approval check'},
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

  return <section className="section container guides-page">
    <header className="guides-hero">
      <div className="guides-hero-copy">
        <h1>Real Estate Guides</h1>
        <p>Practical answers for buying, selling and owning property across Northeast Kansas.</p>
      </div>
    </header>
    <div className="guides-sections">
      {sections.map(section=><section className="guide-category" key={section.category}>
        <div className="guide-category-heading">
          <div className="guide-category-title"><h2>{section.title}</h2><span>{section.items.length} {section.items.length===1?'guide':'guides'}</span></div>
          {'image' in section && section.image ? <Image className="guide-category-image" src={section.image} alt={section.alt || ''} width={160} height={90}/> : null}
        </div>
        <div className="guide-grid">{section.items.map(g=><Link href={`/guides/${g.slug}`} className="guide-card" key={g.slug}>
          <h3>{g.title}</h3><p>{g.description}</p><span className="guide-link">Read guide</span>
        </Link>)}</div>
      </section>)}
    </div>
  </section>;
}