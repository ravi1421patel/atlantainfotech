import type { Metadata } from "next";
import Link from "next/link";
import PageHeroImage from "@/components/page-hero-image";
import { marketingPillars } from "@/lib/blog-marketing";

export const metadata: Metadata = {
  title: "Web Products & SaaS Application Development",
  description: "Explore Atlanta Infotech's approach to web products, SaaS application development and custom digital solutions for businesses."
};

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero">
        <PageHeroImage image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2400&q=85" alt="Collaborative team workspace for digital product development" />
        <div className="container">
          <span className="eyebrow eyebrow-light">PRODUCTS & DIGITAL SOLUTIONS</span>
          <h1>From useful ideas to <em>digital products.</em></h1>
          <p>We plan and build web products, SaaS applications and business tools around real user needs and practical business goals.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">OUR PRODUCT CAPABILITIES</span>
            <h2>Build a product with a clear purpose.</h2>
            <p>Whether you are validating a new product idea or improving an existing platform, the work starts with the problem, the audience and the experience you want to deliver.</p>
          </div>
          <div className="service-grid product-capability-grid">
            {marketingPillars.map((pillar, index) => (
              <article className="product-capability-card" key={pillar.title}>
                <span className="value-index">0{index + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <Link className="text-link" href={pillar.href}>Explore capability ↗</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section why-section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">PRODUCT DEVELOPMENT APPROACH</span>
            <h2>Make the first release useful, then improve with evidence.</h2>
          </div>
          <div>
            <p>We help shape product scope, user journeys, interface requirements, technical architecture, integrations, testing and deployment. The delivery plan is adapted to the product rather than forcing every idea into the same template.</p>
            <p>This page describes our product development capabilities. Individual company-owned product listings can be added here as products are confirmed and ready to showcase.</p>
            <Link className="button button-dark" href="/contact">Discuss a product idea ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
