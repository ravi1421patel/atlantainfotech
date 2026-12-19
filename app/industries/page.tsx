import type {Metadata} from "next";
import {industries} from "@/lib/data";
import {localImage} from "@/lib/assets";
export const metadata:Metadata={title:"Industries",description:"Industries supported by Atlanta Infotech with digital products and software solutions."};
const images=["/images/services/custom-software.svg","/images/services/ui-ux-design.svg","/images/services/web-development.svg","/images/services/backend-api.svg","/images/services/dedicated-developers.svg","/images/services/cloud-deployment.svg","/images/services/android-development.svg","/images/services/qa-testing.svg"];
export default function Industries(){return <main><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">INDUSTRIES</span><h1>Solutions shaped around <em>your world.</em></h1><p>We adapt technology to the context, workflows and customers of each business.</p></div></section>
<section className="section"><div className="container industry-grid">{industries.map((industry,index)=><article className="industry-card" key={industry}><div className="article-art industry-art"><img src={localImage(images[index])} alt="" aria-hidden="true" loading="lazy"/></div><div className="industry-card-content"><h2>{industry}</h2><p>Digital experiences and software shaped around this sector’s needs.</p></div></article>)}</div></section></main>;}
