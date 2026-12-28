import Link from 'next/link';
import { getAdminData } from '../lib/admin-store';
import { AgentPortrait } from '../components/AgentPortrait';

export const metadata={title:'About',description:'Meet the family-owned St. Mary’s Real Estate team and learn how we help buyers and sellers throughout Northeast Kansas.',alternates:{canonical:'https://www.smre.info/about'}};

const areas=[
  {name:'St. Marys',slug:'st-marys'},
  {name:'Wamego',slug:'wamego'},
  {name:'Rossville',slug:'rossville'},
  {name:'Silver Lake',slug:'silver-lake'},
  {name:'Manhattan',slug:'manhattan'},
  {name:'Topeka',slug:'topeka'},
];

export default async function About(){
  const {agents}=await getAdminData();
  const team=agents.filter(agent=>!agent.hidden).sort((a,b)=>(a.sort??99)-(b.sort??99));
  return <div className="about-v2">
    <section className="container about-v2-hero">
      <div className="about-v2-hero-copy">
        <p className="eyebrow">ST. MARYS, KANSAS</p>
        <h1>A local brokerage built around people and place.</h1>
        <p>St. Mary’s Real Estate is a second-generation, family-owned brokerage serving buyers and sellers from St. Marys to the Topeka–Manhattan area.</p>
      </div>
    </section>

    <section className="about-v2-proof" aria-label="St. Mary's Real Estate experience and reputation">
      <div className="container about-v2-proof-grid">
        <div><strong>20+ years</strong><span>Family-owned and serving Northeast Kansas</span></div>
        <div><strong>400+</strong><span>Verified real estate closings</span></div>
        <div><strong>5.0 <small>★★★★★</small></strong><span>Google rating</span></div>
        <div><strong>Nearly $70M</strong><span>Total sales volume</span></div>
      </div>
    </section>

    <section className="container about-v2-story">
      <div className="about-v2-story-heading">
        <p className="eyebrow">WHO WE ARE</p>
        <h2>Good real estate advice starts with knowing the area.</h2>
      </div>
      <div className="about-v2-story-copy">
        <p>Our first broker, Kevin Kirby, began his real estate career more than 20 years ago with a straightforward belief: real estate decisions deserve honest advice from people who know the area. That belief shaped the business and continues to guide how we work today.</p>
        <p>We help people buy and sell homes, land, acreage, rural properties, investments and commercial real estate. Some clients are buying their first home. Others are moving here from out of state, selling a property they have owned for years, or trying to understand what a piece of land will actually allow them to do.</p>
        <p>We take the time to understand what matters to each client, explain the details that affect a decision and stay involved when questions come up. Our approach is practical and personal, with local knowledge that comes from working in these communities every day.</p>
      </div>
    </section>

    <section className="container about-v2-bottom"><div className="about-v2-contact"><div><p className="eyebrow">PROPERTY OWNERS</p><h2>Need local support for a rental property?</h2><p>Our brokerage offers customizable property management support from Topeka to Manhattan.</p></div><div className="about-v2-contact-actions"><Link href="/property-management" className="button button-dark">Property management services</Link></div></div></section><section className="container about-v2-team">
      <div className="about-v2-section-heading">
        <div><p className="eyebrow">THE PEOPLE</p><h2>Meet the team.</h2></div>
        <Link href="/agents" className="text-link">View all profiles</Link>
      </div>
      <div className="about-v2-team-grid">
        {team.map(agent=><Link href={`/agents/${agent.slug}`} className="about-v2-agent" key={agent.slug}>
          <div className="about-v2-agent-photo"><AgentPortrait src={agent.photo} alt={`${agent.name}, ${agent.role} at St. Mary’s Real Estate`} name={agent.name}/></div>
          <div className="about-v2-agent-info"><span>{agent.role}</span><strong>{agent.name}</strong><small>View profile</small></div>
        </Link>)}
      </div>
    </section>

    <section className="container about-v2-feedback">
      <div className="about-v2-section-heading"><div><p className="eyebrow">CLIENT EXPERIENCES</p><h2>What clients remember.</h2></div><Link href="/testimonials" className="text-link">Read more reviews</Link></div>
      <div className="about-v2-feedback-grid">
        <blockquote><p>“Never missed a call from me throughout the entire two-month process.”</p><cite>Patrick, client review</cite></blockquote>
        <blockquote><p>“They walked us through the process and helped us with our first home purchase.”</p><cite>Jim, client review</cite></blockquote>
        <blockquote><p>“Michael Kirby made my purchase experience very easy for an out-of-state buyer moving to St. Marys.”</p><cite>Anne, client review</cite></blockquote>
      </div>
    </section>

    <section className="about-v2-areas">
      <div className="container about-v2-areas-inner">
        <div><p className="eyebrow">OUR SERVICE AREA</p><h2>Rooted in St. Marys. Working across Northeast Kansas.</h2></div>
        <div className="about-v2-area-resources">
          <div className="about-v2-area-links">{areas.map(area=><Link href={`/communities/${area.slug}`} key={area.slug}>{area.name}</Link>)}</div>
          <p className="about-v2-more-areas">Also serving St. George, Alma, Emmett, Maple Hill and nearby rural communities.</p>
        </div>
      </div>
    </section>

    <section className="container about-v2-bottom">
      <div className="about-v2-contact">
        <div><p className="eyebrow">ST. MARYS OFFICE</p><h2>Let’s talk about what you’re looking for.</h2><p>512 W Bertrand Ave<br/>St. Marys, KS 66536</p></div>
        <div className="about-v2-contact-actions"><a href="tel:7854652543">(785) 465-2543</a><a href="mailto:admin@smre.info">admin@smre.info</a><Link href="/contact" className="button button-light">Contact SMRE</Link></div>
      </div>
      <div className="about-v2-reviews"><div><h2>See what clients say about working with us.</h2><p>Read feedback from buyers and sellers who have worked with St. Mary’s Real Estate.</p></div><Link href="/testimonials" className="button button-dark">Read client reviews</Link></div>
    </section>
  </div>;
}