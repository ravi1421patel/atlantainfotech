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

  const bannerImage = slug.includes("android") || slug.includes("ui")
    ? "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?auto=format&fit=crop&w=2400&q=85"
    : slug.includes("api") || slug.includes("cloud")
      ? "https://images.unsplash.com/photo-1758691737212-3eebbc8f84ed?auto=format&fit=crop&w=2400&q=85"
      : slug.includes("qa")
        ? "https://images.unsplash.com/photo-1758873269317-51888e824b28?auto=format&fit=crop&w=2400&q=85"
        : slug.includes("dedicated") || slug.includes("custom")
          ? "https://images.unsplash.com/photo-1758518730083-4c12527b6742?auto=format&fit=crop&w=2400&q=85"
          : "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?auto=format&fit=crop&w=2400&q=85";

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
