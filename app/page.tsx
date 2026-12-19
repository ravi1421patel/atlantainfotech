import Link from "next/link";
import SectionTitle from "@/components/section-title";
import TestimonialSlider from "@/components/testimonial-slider";
import { services, industries, projects } from "@/lib/data";

const serviceImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
];

const projectImages = [
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=82",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=82",
];

export default function Home() {
  return <main>
    <section className="hero"><div className="container hero-grid">
      <div><span className="eyebrow eyebrow-light">✦ YOUR TECHNOLOGY PARTNER</span><h1>Your Trusted IT Partner for a <em>Smarter Tomorrow.</em></h1><p>We design, build and support digital solutions that help ambitious businesses work smarter, serve better and grow with confidence.</p><div className="hero-actions"><Link className="button" href="/contact">Let’s Build Together ↗</Link><Link className="text-link light-link" href="/services">Explore our services →</Link></div></div>
      <div className="hero-art"><img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85" alt="Contemporary technology workspace with collaborative office desks"/><span className="image-label">Strategy · Design · Engineering</span></div>
    </div><div className="container hero-bottom">STRATEGY　 •　 DESIGN　 •　 ENGINEERING　 •　 CONTINUOUS GROWTH</div></section>
    <section className="section services-showcase"><div className="container"><SectionTitle eyebrow="WHAT WE DO" title="Technology that moves your business forward" description="From the first idea to ongoing improvement, we bring the right people and technology together to solve meaningful challenges."/><div className="service-grid">{services.map((s,i)=><Link className="service-card" href={`/services/${s.slug}`} key={s.slug}><img className="service-card-image" src={serviceImages[i % serviceImages.length]} alt="" aria-hidden="true" loading="lazy"/><span className="service-card-overlay" aria-hidden="true"/><div className="service-icon">{s.icon}</div><small>0{i+1}</small><h3>{s.title}</h3><p>{s.desc}</p></Link>)}</div><p style={{textAlign:"center",marginTop:30}}><Link className="text-link" href="/services">Discover all services →</Link></p></div></section>
    <section className="section about-band"><div className="container about-grid"><div className="visual"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="Technology professionals collaborating around a table"/><span className="visual-caption">THINK BIG<br/>BUILD BETTER<br/>GROW TOGETHER</span></div><div className="about-copy"><span className="eyebrow">WHO WE ARE</span><h2>Building innovative solutions for a <em>digital world.</em></h2><p>Atlanta Infotech is a technology partner for organizations looking to turn ideas into dependable digital products. We combine thoughtful design, practical engineering and collaborative delivery.</p><ul className="check-list"><li>Solutions aligned with real business goals</li><li>Clear communication and collaborative delivery</li><li>Focus on quality, performance and maintainability</li></ul><Link className="button button-dark" href="/about">Get to know us ↗</Link></div></div></section>
    <section className="section industries-showcase"><div className="container"><SectionTitle eyebrow="INDUSTRIES" title="Built around the way your business works" description="A flexible technology team for products, platforms and processes."/><div className="pills">{industries.map(x=><span key={x}>{x}</span>)}</div></div></section>
    <section className="section soft"><div className="container"><SectionTitle eyebrow="OUR WORK" title="Turning ideas into real-world impact" description="A look at the kinds of digital challenges we help solve."/><div className="projects">{projects.map((p,i)=><article className="project-card" key={p[0]}><div className="project-art"><img src={projectImages[i]} alt={`${p[0]} — illustrative technology project`} loading="lazy"/></div><div><span className="eyebrow">{p[1]}</span><h3>{p[0]}</h3><p>{p[2]}</p></div></article>)}</div><p className="demo-note">Capability illustrations only. Verified client case studies will be added after approval.</p></div></section>
    <section className="section testimonial-section"><div className="container testimonial-layout"><div><SectionTitle eyebrow="CLIENT VOICES" title="Good work is built on good partnerships." description="The best outcomes come from listening closely, working openly and staying focused on what matters."/><p className="demo-note">These 10 testimonials are sample placeholders, not genuine client endorsements. Replace with approved customer feedback before launch.</p></div><TestimonialSlider/></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">HAVE A PROJECT IN MIND?</span><h2>Let’s make your next idea <em>happen.</em></h2><p>Tell us where you want to go. We’ll help you find a practical way to get there.</p></div><Link className="button button-white" href="/contact">Start a conversation ↗</Link></div></section>
  </main>;
}