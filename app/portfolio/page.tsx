import type { Metadata } from "next";
import { projects } from "@/lib/data";
export const metadata: Metadata = { title: "Portfolio", description: "Explore the types of digital solutions Atlanta Infotech can help deliver." };
const images = [
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=82",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=82",
];
export default function Portfolio() { return <main><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">PORTFOLIO</span><h1>Ideas made <em>practical.</em></h1><p>Explore the kinds of digital products and business challenges our team can help bring to life.</p></div></section><section className="section"><div className="container projects">{projects.map((p,i)=><article className="project-card" key={p[0]}><div className="project-art"><img src={images[i]} alt={`${p[0]} illustrative project photography`} loading="lazy"/></div><div><span className="eyebrow">{p[1]}</span><h3>{p[0]}</h3><p>{p[2]}</p></div></article>)}</div><div className="container"><p className="demo-note">These are capability illustrations, not published client case studies. Verified projects and outcomes will be added after approval.</p></div></section></main>; }