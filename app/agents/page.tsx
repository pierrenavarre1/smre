import { AgentPortrait } from '../components/AgentPortrait';
import { AgentBio } from '../components/AgentBio';
import Link from 'next/link';
import { getAdminData } from '../lib/admin-store';

export const metadata={title:'Our Agents',description:'Meet the St. Mary’s Real Estate agents serving Northeast Kansas.',alternates:{canonical:'https://www.smre.info/agents'}};

export default async function Agents(){const {agents}=await getAdminData();return <>
  <section className="section container">
    <div className="page-intro"><p className="eyebrow">ST. MARY’S REAL ESTATE</p><h1>Meet the team.</h1><p>A local brokerage serving St. Marys, Wamego, Topeka, Manhattan and the smaller communities in between.</p></div>
    <div className="team-grid">{agents.map(person=><Link href={`/agents/${person.slug}`} className="person" key={person.slug}>
      <div className="team-photo-wrap"><AgentPortrait src={person.photo} alt={`${person.name} - ${person.role}`} name={person.name}/></div>
      <p className="eyebrow">{person.role}</p><h2>{person.name}</h2><p>{person.phone}</p><AgentBio className="person-bio" text={person.bio} /><span className="text-link">View profile →</span>
    </Link>)}</div>
  </section>
</>}