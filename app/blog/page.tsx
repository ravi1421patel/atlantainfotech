import PageHeroImage from "@/components/page-hero-image";
import type {Metadata} from "next";
import {articles} from "@/lib/data";
import {localImage} from "@/lib/assets";
export const metadata:Metadata={title:"Insights & Blog",description:"Practical insights on web development, mobile applications and software quality."};
const images=["/images/services/web-development.svg","/images/services/android-development.svg","/images/services/qa-testing.svg"];
export default function Blog(){return <main><section className="page-hero"><PageHeroImage image="/images/services/qa-testing.svg" alt="Illustrative banner for blog"/><PageHeroImage image="/images/services/qa-testing.svg" alt="Illustrative banner for blog"/><div className="container"><span className="eyebrow eyebrow-light">INSIGHTS</span><h1>Ideas for building <em>what’s next.</em></h1><p>Perspectives and practical guidance from digital product development.</p></div></section>
<section className="section"><div className="container article-grid">{articles.map((article,index)=><article className="article-card" key={article[0]}><div className="article-art"><img src={localImage(images[index])} alt="" aria-hidden="true" loading="lazy"/></div><div className="article-body"><span className="eyebrow">{article[2]}</span><h2>{article[1]}</h2><p>{article[3]}</p><span className="text-link">Editorial preview ↗</span></div></article>)}</div><div className="container"><p className="demo-note">Starter editorial previews; review and approve content before publishing.</p></div></section></main>;}
