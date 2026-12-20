import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import PageHeroImage from "@/components/page-hero-image";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service
    ? { title: service.title, description: service.desc }
    : { title: "Service" };
}

export default async function Detail({ params }: P) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const bannerImage = slug.includes("android")
    ? "/images/services/android-development.svg"
    : slug.includes("api")
      ? "/images/services/backend-api.svg"
      : slug.includes("qa")
        ? "/images/services/qa-testing.svg"
        : slug.includes("cloud")
          ? "/images/services/cloud-deployment.svg"
          : slug.includes("ui")
            ? "/images/services/ui-ux-design.svg"
            : slug.includes("dedicated")
              ? "/images/services/dedicated-developers.svg"
              : slug.includes("custom")
                ? "/images/services/custom-software.svg"
                : "/images/services/web-development.svg";

  return (
    <main>
      <section className="page-hero">
        <PageHeroImage
          image={bannerImage}
          alt={`Illustrative banner for the ${service.title} service`}
        />
        <div className="container">
          <span className="eyebrow eyebrow-light">
            OUR SERVICES / {service.title.toUpperCase()}
          </span>
          <h1>
            {service.title}
            <br />
            <em>built around your goals.</em>
          </h1>
          <p>{service.desc}</p>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">HOW WE HELP</span>
            <h2>Technology should make progress feel possible.</h2>
            <p>{service.detail}</p>
            <Link className="button button-dark" href="/contact">
              Discuss your project ↗
            </Link>
          </div>
          <div className="detail-list">
            <h3>What we can help with</h3>
            {service.points.map((point, index) => (
              <div key={point}>
                <span>0{index + 1}</span>
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
