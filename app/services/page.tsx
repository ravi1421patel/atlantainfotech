import type{Metadata}from"next";import Link from"next/link";import{services}from"@/lib/data";export const metadata:Metadata={title:"IT Services",description:"Web development, Android apps, custom software, UI/UX, APIs, QA and cloud services."};const serviceImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
];
export default function Services(){return <main><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">OUR SERVICES</span><h1>Everything you need to <em>build forward.</em></h1><p>Practical technology services for businesses at every stage of their digital journey.</p></div></section><section className="section"><div className="container service-grid">{services.map((s,i)=><Link className="service-card" style={{backgroundImage: `linear-gradient(110deg, rgba(5,20,43,.84), rgba(7,28,58,.68)), url("${serviceImages[i]}")`}} href={`/services/${s.slug}`} key={s.slug}><div className="service-icon">{s.icon}</div><small>0{i+1}</small><h3>{s.title}</h3><p>{s.desc}</p></Link>)}</div></section></main>}