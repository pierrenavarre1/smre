import Link from 'next/link';
import { blogArticles } from '../lib/blog';

export const metadata = {
  title: 'Real Estate Blog',
  description: 'Practical real estate articles for buyers, sellers, homeowners and property owners in Northeast Kansas.',
};

export default function RealEstateBlogPage() {
  return <main className="smre-blog">
    <style>{`
      .smre-blog{padding-bottom:76px}
      .blog-hero{background:#f5f2eb;padding:76px 24px 70px}
      .blog-hero-inner{max-width:1160px;margin:0 auto}
      .blog-hero .eyebrow{margin:0 0 16px}
      .blog-hero h1{font:400 clamp(42px,6vw,68px)/1.04 var(--serif);letter-spacing:-.04em;color:var(--navy);max-width:760px;margin:0 0 18px}
      .blog-hero p:not(.eyebrow){font-size:17px;line-height:1.75;color:#59616b;max-width:660px;margin:0}
      .blog-content{max-width:1160px;margin:0 auto;padding:54px 24px 0}
      .blog-intro-row{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:26px}
      .blog-intro-row h2{font:400 34px/1.1 var(--serif);color:var(--navy);margin:0}
      .blog-intro-row p{margin:0;color:#68717b;font-size:13px}
      .blog-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
      .blog-card{border:1px solid #e4e5e7;background:#fff;display:flex;flex-direction:column;min-height:260px;padding:27px 26px 24px;text-decoration:none;transition:transform .18s ease,border-color .18s ease}
      .blog-card:hover{transform:translateY(-3px);border-color:#aeb7c2}
      .blog-card .category{font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#68717b;margin:0 0 17px}
      .blog-card h3{font:400 27px/1.16 var(--serif);color:var(--navy);margin:0 0 13px}
      .blog-card .description{font-size:14px;line-height:1.7;color:#5d6570;margin:0 0 24px}
      .blog-card .card-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:auto;padding-top:17px;border-top:1px solid #eceef0;color:#737b85;font-size:12px}
      .blog-card .read-link{color:var(--navy);font-weight:700}
      .blog-note{margin-top:38px;padding:27px 30px;background:#f7f7f5;color:#626a74;font-size:14px;line-height:1.7}
      .blog-note strong{color:var(--navy)}
      @media(max-width:900px){.blog-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:600px){.blog-hero{padding:52px 22px 48px}.blog-content{padding:38px 18px 0}.blog-grid{grid-template-columns:1fr;gap:14px}.blog-card{min-height:0;padding:23px 21px}.blog-card h3{font-size:25px}.blog-intro-row{display:block}.blog-intro-row p{margin-top:8px}}
    `}</style>
    <section className="blog-hero">
      <div className="blog-hero-inner">
        <p className="eyebrow">SMRE / REAL ESTATE BLOG</p>
        <h1>Useful information for the decisions that come with a home.</h1>
        <p>Clear, practical articles for buying, selling, owning and investing in property. Written with the questions we hear from people across St. Marys, Wamego, Topeka, Manhattan and the surrounding communities in mind.</p>
      </div>
    </section>
    <section className="blog-content">
      <div className="blog-intro-row"><h2>Latest articles</h2><p>{blogArticles.length} articles</p></div>
      <div className="blog-grid">
        {blogArticles.map((article) => <Link className="blog-card" href={`/real-estate-blog/${article.slug}/`} key={article.slug}>
          <p className="category">{article.category}</p>
          <h3>{article.cardTitle}</h3>
          <p className="description">{article.description}</p>
          <div className="card-bottom"><span>{article.readTime}</span><span className="read-link">Read article →</span></div>
        </Link>)}
      </div>
      <div className="blog-note"><strong>Have a question about a property?</strong> Real estate decisions are rarely one-size-fits-all. If you are weighing a purchase, sale or property question in Northeast Kansas, <Link href="/contact">get in touch with SMRE</Link>.</div>
    </section>
  </main>;
}
