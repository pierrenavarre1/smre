import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAdminData } from '../../lib/admin-store';
import { SharePage } from '../../components/SharePage';

export async function generateStaticParams(){const {guides}=await getAdminData();return guides.map(g=>({slug:g.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const {guides}=await getAdminData(); const g=guides.find(item=>item.slug===slug && !item.draft);
  return g?{title:g.title,description:g.description}:{}; 
}

export default async function GuidePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const {guides}=await getAdminData(); const g=guides.find(item=>item.slug===slug); if(!g)notFound();
  return <article className="section container guide-detail">
    <Link href="/guides" className="back">← All Guides</Link>
    <div className="guide-detail-intro">
      <p className="eyebrow">{g.category}</p><h1>{g.title}</h1><SharePage title={`${g.title} | St. Mary’s Real Estate`} description={g.description}/><p className="guide-intro">{g.intro}</p><p className="guide-updated">{g.updated}</p>
    </div>
    {g.heroImage ? <div className="guide-hero-visual" style={{maxWidth:900,margin:'0 auto 34px',border:'1px solid #e3e2dc',borderRadius:12,overflow:'hidden',background:'#f6f5f1'}}><Image src={g.heroImage.src} alt={g.heroImage.alt} width={1200} height={675} priority style={{display:'block',width:'100%',height:'auto'}} /></div> : null}
    <div className="guide-content">{g.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div>
    {g.sources?.length ? <div className="guide-source-note"><p className="eyebrow">SOURCES & FURTHER READING</p><p>Sources are provided so you can verify the information and dig deeper. Regulations, programs and market conditions can change.</p><div>{g.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>)}</div></div> : null}
    <div className="guide-cta"><p className="eyebrow">HAVE A QUESTION?</p><h2>Talk through your property plans.</h2><p>Whether you’re buying, selling or looking at land, we’re happy to help you sort through the local questions.</p><Link href="/contact" className="button button-dark">Contact SMRE</Link></div>
  </article>;
}
