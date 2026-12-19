import Link from "next/link";
import SectionTitle from "@/components/section-title";
import HeroSlideshow from "@/components/hero-slideshow";
import ContactForm from "@/components/contact-form";
import TechnologyStack from "@/components/technology-stack";
import ProjectDeviceMockup from "@/components/project-device-mockup";
import { services } from "@/lib/data";
import { localImage } from "@/lib/assets";

const serviceImages=["/images/services/web-development.svg","/images/services/android-development.svg","/images/services/custom-software.svg","/images/services/ui-ux-design.svg","/images/services/backend-api.svg","/images/services/qa-testing.svg","/images/services/cloud-deployment.svg","/images/services/dedicated-developers.svg"];
const whyChoose=[
["Business-focused development","We start with the business need, the people using the solution and the problem it should solve."],
["Scalable by design","We consider maintainability, future requirements and sensible architecture as a product evolves."],
["Quality-driven delivery","We make room for validation, testing and review throughout the development process."],
["Transparent communication","Clear discussions, shared priorities and regular feedback help keep work aligned."],
["Ongoing technical support","We can continue helping with improvements, maintenance and technical changes after launch."],
["Practical technology choices","We select tools and platforms according to project context rather than adding complexity without a reason."]
];
const projects=[
{title:"E-commerce Shopping Experience",category:"E-commerce",description:"A responsive storefront concept with product discovery, category browsing, product details and a smooth cart journey.",tags:["Next.js","React","TypeScript"]},
{title:"Healthcare Patient Experience",category:"Healthcare",description:"A patient-facing experience for discovering care services, booking appointments and reviewing personal health information.",tags:["Kotlin","Android","REST API"]},
{title:"Online Learning Platform",category:"Education",description:"A learning experience for exploring courses, continuing lessons, completing quizzes and tracking learning progress.",tags:["React","Node.js","PostgreSQL"]},
{title:"Business Analytics Experience",category:"Business Analytics",description:"A data exploration experience for reviewing business performance, trends, reports and decision-ready insights.",tags:["React","Python","Data visualization"]},
{title:"Android Mobile Application",category:"Android App Development",description:"A mobile-first application concept with daily activities, learning challenges, rewards and a clear personal progress journey.",tags:["Kotlin","Jetpack Compose","Firebase"]},
{title:"Corporate Website Experience",category:"Web Development",description:"A responsive corporate website concept with service discovery, company information, project enquiries and clear conversion paths.",tags:["Next.js","Tailwind CSS","TypeScript"]},
{title:"Customer Relationship Platform",category:"CRM Development",description:"A customer-focused CRM concept for lead capture, contact records, sales opportunities, follow-ups and communication history.",tags:["React","Node.js","PostgreSQL"]},
{title:"Business Operations Platform",category:"ERP Development",description:"A connected ERP concept for inventory, purchasing, order fulfilment and finance workflows across business teams.",tags:["Laravel","MySQL","REST API"]}
];
const processSteps=[
["01","Requirement analysis","Understand the business context, users, requirements and constraints."],
["02","Planning & architecture","Define scope, priorities, technical direction and delivery milestones."],
["03","UI/UX design","Map user journeys and shape clear, consistent interfaces before implementation."],
["04","Development","Build the agreed functionality in manageable, reviewable stages."],
["05","Testing & quality assurance","Validate core journeys, responsive behavior, integrations and edge cases."],
["06","Deployment","Prepare the release and deploy using the agreed hosting and infrastructure."],
["07","Support & maintenance","Address updates, improvements and ongoing technical needs."]
];
const faqs=[
["What software development services do you provide?","Services include web development, Android application development, custom software, UI/UX design, backend and API development, QA and testing, cloud deployment and dedicated developers."],
["How long does a software project take?","Timelines depend on scope, integrations, complexity and review cycles. After understanding the requirements, we can discuss a realistic scope and delivery plan."],
["Which technologies do you work with?","Technology choices depend on the project. Our current capabilities include modern web development, Android development, backend APIs, relational databases and cloud deployment."],
["Do you provide maintenance after launch?","Maintenance and ongoing technical support can be discussed as part of the project scope, including fixes, updates and future enhancements."],
["Can you build custom software for our business process?","We can discuss the workflow, users, data and business requirements to determine an appropriate custom software approach."],
["How do we start a project enquiry?","Share your contact details, the service you are interested in and a short description of your goals using the enquiry form. The team can then review the information and discuss next steps."]
];

export default function Home(){
return <main>
<HeroSlideshow/>
<section className="section company-intro" id="about"><div className="container about-grid">
<div className="visual"><img src={localImage("/images/services/custom-software.svg")} alt="Illustration representing custom software and digital product development" loading="lazy"/><span className="visual-caption">THINK CLEARLY<br/>BUILD WITH PURPOSE</span></div>
<div className="about-copy"><span className="eyebrow">ABOUT ATLANTA INFOTECH</span><h2>Technology that starts with understanding your business.</h2>
<p>Atlanta Infotech is a technology and software development company focused on helping businesses plan, build and improve digital products and software solutions.</p>
<p>We bring business context, user experience and engineering considerations together so that the solution fits the people who use it and the goals it is meant to support.</p>
<ul className="check-list"><li>Understand the problem before choosing the technology</li><li>Keep communication and delivery expectations clear</li><li>Build with usability, quality and maintainability in mind</li></ul>
<Link className="button button-dark" href="/about">Learn more about us <span aria-hidden="true">↗</span></Link></div>
</div></section>
<section className="section services-showcase" id="services"><div className="container">
<SectionTitle eyebrow="OUR SERVICES" title="Technology services for your next stage of growth" description="From customer-facing applications to internal business systems, explore the services that can support your next project."/>
<div className="service-grid">{services.map((service,index)=><Link className="service-card service-photo-card" href={"/services/"+service.slug} key={service.slug}>
<img className="service-card-image" src={localImage(serviceImages[index])} alt="" aria-hidden="true" loading="lazy"/><span className="service-card-overlay" aria-hidden="true"/>
<div className="service-card-copy"><h3>{service.title}</h3><p>{service.desc}</p></div></Link>)}</div>
<p className="section-action"><Link className="text-link" href="/services">Explore all services →</Link></p>
</div></section>
<section className="section why-section" id="why-atlanta"><div className="container">
<SectionTitle eyebrow="WHY ATLANTA INFOTECH" title="A considered approach to building useful technology" description="Good delivery is about more than writing code. It is about understanding the goal, making sound decisions and staying aligned throughout the work."/>
<div className="value-grid why-grid">{whyChoose.map((item,index)=><article key={item[0]}><span className="value-index">{String(index+1).padStart(2,"0")}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div>
</div></section>
<TechnologyStack/>
<section className="section portfolio-showcase" id="portfolio"><div className="container">
<SectionTitle eyebrow="PORTFOLIO & CAPABILITIES" title="Examples of the digital experiences we can create" description="Explore illustrative concepts across websites, mobile applications, business software and product interfaces."/>
<div className="portfolio-preview-grid">{projects.map((project,index)=><article className="portfolio-preview-card" key={project.title}>
<div className="portfolio-preview-image portfolio-preview-device"><ProjectDeviceMockup title={project.title} category={project.category} variant={index} stack={project.tags}/></div>
<div className="portfolio-preview-content"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="technology-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
</article>)}</div>
<p className="portfolio-disclaimer">These visuals are illustrative capability concepts, not representations of completed client engagements or verified customer results.</p>
<p className="section-action"><Link className="text-link" href="/portfolio">Explore portfolio concepts →</Link></p>
</div></section>
<section className="section process-section" id="process"><div className="container">
<SectionTitle eyebrow="OUR DEVELOPMENT PROCESS" title="A clear path from first conversation to ongoing support" description="The process is adapted to each project, with clear checkpoints for decisions, feedback and quality."/>
<ol className="process-grid">{processSteps.map(step=><li className="process-card" key={step[0]}><span className="process-number">{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></li>)}</ol>
</div></section>
<section className="section expertise-section" id="expertise"><div className="container expertise-layout">
<div><span className="eyebrow">OUR TEAM & EXPERTISE</span><h2>Specialist capabilities, brought together around your requirements.</h2><p>Rather than presenting unverified employee profiles, we focus on the disciplines and engineering capabilities that can contribute to a project.</p><Link className="button button-dark" href="/dedicated-developers">Explore developer expertise ↗</Link></div>
<div className="expertise-list">{["Frontend & full-stack development","Android application development","Backend systems & API integration","UI/UX design & product thinking","Quality assurance & testing","Cloud deployment & maintenance"].map(item=><div key={item}><span aria-hidden="true">↗</span>{item}</div>)}</div>
</div></section>
<section className="section faq-section" id="faqs"><div className="container faq-layout">
<div><span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>Helpful answers before we get started.</h2><p>Have a question that is not covered here? Send us a project enquiry and tell us what you need.</p><Link className="text-link" href="/contact">Contact our team →</Link></div>
<div className="faq-list">{faqs.map(faq=><details key={faq[0]}><summary>{faq[0]}<span aria-hidden="true">+</span></summary><p>{faq[1]}</p></details>)}</div>
</div></section>
<section className="section contact-home-section" id="project-enquiry"><div className="container contact-home-grid">
<div className="contact-home-copy"><span className="eyebrow eyebrow-light">START A PROJECT</span><h2>Tell us what you are looking to build.</h2><p>Share a few details about your project. We will use your enquiry to understand the requirement and discuss possible next steps.</p>
<div className="contact-home-links"><a href="mailto:ravi1421patel@gmail.com">Email: Click here</a><a href="https://wa.me/917405479504" target="_blank" rel="noreferrer">WhatsApp: Click here</a></div></div>
<div className="contact-home-form"><ContactForm/></div>
</div></section>
</main>;
}
