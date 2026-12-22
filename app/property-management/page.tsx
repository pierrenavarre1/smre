import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Property Management in St. Marys and Northeast Kansas',
  description: "Learn about property management offered by multiple agents at St. Mary's Real Estate for rental property owners in the St. Marys and Northeast Kansas area.",
  alternates: { canonical: '/property-management' },
};

export default function PropertyManagementPage() {
  return (
    <section className="section container">
      <div className="page-intro">
        <p className="eyebrow">ST. MARY'S REAL ESTATE</p>
        <h1>Property Management</h1>
        <p>St. Mary’s Real Estate offers property management for rental property owners in the St. Marys and Northeast Kansas area. Property management is offered by multiple agents at SMRE, so owners can contact the office to ask about the service and connect with the appropriate team member.</p>
      </div>

      <div className="property-management-content">
        <section aria-labelledby="owners-heading">
          <p className="eyebrow">FOR RENTAL PROPERTY OWNERS</p>
          <h2 id="owners-heading">Talk with our team about property management.</h2>
          <p>Whether you are considering professional management for a rental property or would like to learn more about the property management offered through SMRE, our office can help direct your inquiry.</p>
          <p>Contact the office to discuss your property and learn more. Multiple SMRE agents offer property management. No individual agent is presented as the sole contact for this service.</p>
        </section>

        <aside className="property-management-contact" aria-labelledby="property-contact-heading">
          <p className="eyebrow">CONTACT THE OFFICE</p>
          <h2 id="property-contact-heading">Property management inquiry</h2>
          <p>Call St. Mary’s Real Estate to ask about property management for your rental property.</p>
          <a className="button button-dark" href="tel:+17854652543">Call (785) 465-2543</a>
          <p className="property-management-note">You can also <Link href="/contact">send a message through our contact page</Link>.</p>
        </aside>
      </div>
      <style>{`
        .property-management-content{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);gap:70px;align-items:start;max-width:1050px}
        .property-management-content h2{font-family:var(--serif);font-size:clamp(30px,3.5vw,42px);font-weight:400;line-height:1.12;letter-spacing:-.03em;margin:0 0 18px}
        .property-management-content section>p:not(.eyebrow),.property-management-contact>p:not(.eyebrow){color:var(--muted);font-size:16px;line-height:1.75}
        .property-management-contact{border:1px solid var(--navy);padding:30px}
        .property-management-contact .button{margin:12px 0}
        .property-management-note{font-size:13px!important}
        .property-management-note a{color:var(--navy);text-underline-offset:3px}
        @media(max-width:760px){.property-management-content{grid-template-columns:1fr;gap:36px}.property-management-contact{padding:24px}}
      `}</style>
    </section>
  );
}
