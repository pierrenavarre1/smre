import type { Metadata } from 'next';
import { AgentPortrait } from '../../components/AgentPortrait';
import { AgentBio } from '../../components/AgentBio';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getListings } from '../../lib/listings';
import { ListingCard } from '../../components/ListingCard';
import { getAdminData } from '../../lib/admin-store';

const SITE_URL = 'https://www.smre.info';
const SERVICE_AREAS = ['St. Marys', 'Wamego', 'Rossville', 'Silver Lake', 'Manhattan', 'Topeka'];

function getAgentJobTitle(person: { slug: string; role: string }) {
  if (person.slug === 'joseph-kirby') return 'Principal Broker';
  if (person.slug === 'james-frazier') return 'Associate Broker';
  return 'Realtor';
}

function getAgentDescription(person: { name: string; slug: string; role: string }) {
  const role = getAgentJobTitle(person);
  return `${person.name}, ${role} with St. Mary's Real Estate, serves St. Marys, Wamego, Rossville, Silver Lake, Manhattan and Topeka, Kansas. Get local guidance on homes, land and acreage, and commercial real estate.`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { agents } = await getAdminData();
  const person = agents.find((agent) => agent.slug === slug);
  if (!person) return {};

  const title = slug === 'joseph-kirby'
    ? `Joseph Kirby, Principal Broker in St. Marys, KS | St. Mary's Real Estate`
    : `${person.name}, Realtor in St. Marys, KS | St. Mary's Real Estate`;
  const canonical = `${SITE_URL}/agents/${person.slug}`;

  return {
    title: { absolute: title },
    description: getAgentDescription(person),
    alternates: { canonical },
    openGraph: {
      type: 'profile',
      url: canonical,
      title,
      description: getAgentDescription(person),
      siteName: "St. Mary's Real Estate",
    },
  };
}

export default async function AgentPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const {agents}=await getAdminData();
  const person=agents.find(a=>a.slug===slug);
  if(!person)notFound();
  const listings=(await getListings()).filter(p=>p.ListAgentFullName===person.name && (p.StandardStatus==='Active'||p.StandardStatus==='Pending'));
  const jobTitle = getAgentJobTitle(person);
  const canonical = `${SITE_URL}/agents/${person.slug}`;
  const agentSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: person.name,
    jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: "St. Mary's Real Estate",
    },
    telephone: person.phone,
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': 'City', name })),
    url: canonical,
  };
  const safeAgentSchema = JSON.stringify(agentSchema).replace(/</g, '\\u003c');
  return <section className="section container">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeAgentSchema}} />
    <Link href="/agents" className="back">← Team</Link>
    <div className="agent-hero">
      <AgentPortrait src={person.photo} alt={`${person.name} - ${person.role}`} name={person.name} />
      <div>
        <p className="eyebrow">{person.role}</p><h1>{person.name}</h1>
        <AgentBio className="agent-bio" text={person.bio} />
        <p className="agent-snapshot">{person.snapshot}</p>
        <p className="agent-snapshot"><strong>Areas:</strong> {person.market}</p>
        <div className="agent-contact"><a className="button button-dark" href={`tel:${person.phone.replace(/\\D/g,'')}`}>Call {person.phone}</a><Link className="button button-light" href="/contact">Send a message</Link></div>
      </div>
    </div>
    <div className="agent-profile-grid">
      <div><p className="eyebrow">SPECIALTIES</p><div className="tag-list">{person.specialties.map(s=><span key={s}>{s}</span>)}</div></div>
      <div><p className="eyebrow">CLIENT FEEDBACK</p><p className="agent-review">{person.review}</p></div>
    </div>
    <div className="section-head compact"><div><p className="eyebrow">CURRENT LISTINGS</p><h2>{listings.length ? 'Properties represented by this agent.' : 'No current listings.'}</h2></div></div>
    {listings.length ? <div className="listing-grid">{listings.map(p=><ListingCard key={p.ListingId} p={p}/>)}</div> : <p className="lead">Check the full listings page for the brokerage’s current inventory.</p>}
    <div className="agent-related-links" style={{marginTop:48,paddingTop:28,borderTop:'1px solid var(--line)'}}>
      <p className="eyebrow">MORE FROM ST. MARY'S REAL ESTATE</p>
      <p><Link href="/property-management">Learn about property management</Link> and <Link href="/local-market-data">view local market data</Link> for St. Marys and Pottawatomie County.</p>
    </div>
  </section>
}
