import type {Metadata} from "next";
import Link from "next/link";
import {portfolioProjects} from "@/lib/data";
import ProjectDeviceMockup from "@/components/project-device-mockup";

export const metadata:Metadata={title:"Portfolio | Atlanta Infotech",description:"Explore 18 illustrative portfolio concepts across WordPress, Laravel, MERN, MEAN, Angular, Spring Boot, Joomla and CodeIgniter."};

export default function Portfolio(){return <main>
<section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">PORTFOLIO</span><h1>Digital products.<br/><em>Designed for every screen.</em></h1><p>Explore 18 illustrative project concepts across websites, business platforms and enterprise applications.</p></div></section>
<section className="section portfolio-catalogue"><div className="container">
<div className="portfolio-intro"><div><span className="eyebrow">SELECTED CAPABILITIES</span><h2>One portfolio. Multiple technologies.</h2></div><p>Each project is an illustrative capability concept, presented across desktop, tablet and mobile layouts.</p></div>
<div className="portfolio-grid portfolio-device-grid">{portfolioProjects.map((project,index)=><Link className="portfolio-card portfolio-device-card" href={"/portfolio/"+project.slug} key={project.slug} aria-label={"View "+project.title+" project details"}>
<div className="portfolio-device-thumb"><ProjectDeviceMockup title={project.title} category={project.category} variant={index} stack={project.stack}/><span className="portfolio-open">View project details ↗</span></div>
<div className="portfolio-card-body"><h2>{project.title}</h2></div></Link>)}</div>
<div className="portfolio-disclaimer">All 18 portfolio visuals and descriptions are illustrative concepts. They are not presented as named clients, completed engagements, testimonials or verified outcomes.</div>
</div></section>
<section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">HAVE A PROJECT IN MIND?</span><h2>Let’s discuss what you <em>want to build.</em></h2><p>Tell us about your goals and the solution you have in mind.</p></div><Link className="button button-white" href="/contact">Discuss your project ↗</Link></div></section>
</main>;}
