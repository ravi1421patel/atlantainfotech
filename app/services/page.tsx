import PageHeroImage from "@/components/page-hero-image";
import type {Metadata} from "next";
import Link from "next/link";
import {services} from "@/lib/data";
import {localImage} from "@/lib/assets";
export const metadata:Metadata={title:"IT Services",description:"Web development, Android apps, custom software, UI/UX, APIs, QA and cloud services from Atlanta Infotech."};
const images=["/images/services/web-development.svg","/images/services/android-development.svg","/images/services/custom-software.svg","/images/services/ui-ux-design.svg","/images/services/backend-api.svg","/images/services/qa-testing.svg","/images/services/cloud-deployment.svg","/images/services/dedicated-developers.svg"];
export default function Services(){return <main><section className="page-hero"><PageHeroImage image="/images/services/web-development.svg" alt="Illustrative banner for services"/><PageHeroImage image="/images/services/web-development.svg" alt="Illustrative banner for services"/><div className="container"><span className="eyebrow eyebrow-light">OUR SERVICES</span><h1>Technology services to <em>build forward.</em></h1><p>Practical development and IT services for businesses at every stage of their digital journey.</p></div></section>
<section className="section"><div className="container service-grid service-page-grid">{services.map((service,index)=><Link className="service-card service-photo-card" href={"/services/"+service.slug} key={service.slug}><img className="service-card-image" src={localImage(images[index])} alt="" aria-hidden="true" loading="lazy"/><span className="service-card-overlay" aria-hidden="true"/><div className="service-card-copy"><h3>{service.title}</h3><p>{service.desc}</p></div></Link>)}</div></section></main>;}
