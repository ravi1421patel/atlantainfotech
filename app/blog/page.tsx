import type { Metadata } from "next";
import { articles } from "@/lib/data";
export const metadata: Metadata = { title: "Insights & Blog", description: "Practical insights on web development, mobile applications and software quality." };
const images = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=82",
];
export default function Blog() { return <main><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">INSIGHTS</span><h1>Ideas for building <em>what’s next.</em></h1><p>Perspectives and practical guidance from digital product development.</p></div></section><section className="section"><div className="container article-grid">{articles.map((a,i)=><article className="article-card" key={a[0]}><div className="article-art"><img src={images[i]} alt={`Editorial image for ${a[1]}`} loading="lazy"/></div><div className="article-body"><span className="eyebrow">{a[2]}</span><h2>{a[1]}</h2><p>{a[3]}</p><span className="text-link">Editorial preview ↗</span></div></article>)}</div><div className="container"><p className="demo-note">Starter editorial previews; review and approve content before publishing.</p></div></section></main>; }