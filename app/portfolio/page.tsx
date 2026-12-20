import type {Metadata} from "next";
import Link from "next/link";
import {portfolioProjects} from "@/lib/data";

export const metadata:Metadata={title:"Portfolio | Atlanta Infotech",description:"Explore 18 illustrative project concepts across websites, mobile apps, CRM, ERP and custom software."};

function PortfolioFrontPage({project,index}:{project:(typeof portfolioProjects)[number];index:number}) {
  const headline = project.title.replace(/ Experience| Platform| Application/g,"");
  return <div className="portfolio-frontpage" data-tone={index%6} aria-hidden="true">
    <div className="portfolio-sitebar"><span className="portfolio-sitebrand"><i/> {index%3===0?"NOVA":index%3===1?"PULSE":"NORTH"}<small>DIGITAL</small></span><div className="portfolio-site-nav"><i/><i/><i/><b>Get started</b></div></div>
    <div className="portfolio-sitehero">
      <div className="portfolio-sitecopy"><span className="portfolio-site-kicker">{project.category} / DIGITAL EXPERIENCE</span><strong>{headline}<em> made simple.</em></strong><p>{project.summary}</p><span className="portfolio-site-cta">Explore the experience <b>↗</b></span><div className="portfolio-site-proof"><i/> Thoughtful design <i/> Built to scale</div></div>
      <div className="portfolio-site-art">
        <div className="portfolio-art-window"><div className="portfolio-art-head"><i/><i/><i/><span>OVERVIEW</span></div><div className="portfolio-art-body"><div className="portfolio-art-title"><small>YOUR WORKSPACE</small><b>{index%2===0?"Everything in one place.":"A clearer way forward."}</b></div><div className="portfolio-art-stats"><div><small>OVERVIEW</small><b>24.8k</b><i/></div><div><small>GROWTH</small><b>+32%</b><i/></div></div><div className="portfolio-art-chart"><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="portfolio-art-list"><i/><i/><i/></div></div></div>
        <div className="portfolio-art-float"><span>✦</span><b>{index%2===0?"Great progress":"All systems ready"}</b><small>Everything is on track</small></div>
      </div>
    </div>
    <div className="portfolio-site-foot"><span>{project.stack.slice(0,3).join("  ·  ")}</span><span>DESIGNED FOR PEOPLE <b>✳</b></span></div>
  </div>;
}

export default function Portfolio(){return <main>
<section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">PORTFOLIO</span><h1>Digital products.<br/><em>Designed for every screen.</em></h1><p>Explore 18 illustrative project concepts across websites, business platforms and enterprise applications.</p></div></section>
<section className="section portfolio-catalogue"><div className="container">
<div className="portfolio-intro"><div><span className="eyebrow">SELECTED CAPABILITIES</span><h2>One portfolio. Multiple technologies.</h2></div><p>Explore a full-page visual preview for every project. Select a project to see its concept and technology details.</p></div>
<div className="portfolio-grid portfolio-device-grid">{portfolioProjects.map((project,index)=><Link className="portfolio-card portfolio-device-card" href={"/portfolio/"+project.slug} key={project.slug} aria-label={"View "+project.title+" project details"}>
<div className="portfolio-device-thumb"><PortfolioFrontPage project={project} index={index}/><span className="portfolio-open">View project details ↗</span></div>
<div className="portfolio-card-body"><span className="portfolio-card-category">{project.category}</span><h2>{project.title}</h2><p>{project.summary}</p></div></Link>)}</div>
<div className="portfolio-disclaimer">All portfolio visuals and descriptions are illustrative concepts created to demonstrate Atlanta Infotech’s design and development capabilities. They are not presented as named clients, completed engagements, testimonials or verified outcomes.</div>
</div></section>
<section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">HAVE A PROJECT IN MIND?</span><h2>Let’s discuss what you <em>want to build.</em></h2><p>Tell us about your goals and the solution you have in mind.</p></div><Link className="button button-white" href="/contact">Discuss your project ↗</Link></div></section>
</main>;}