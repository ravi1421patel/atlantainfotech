import PageHeroImage from "@/components/page-hero-image";
import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Atlanta Infotech about your web, mobile app or custom software project.",
};

export default function Contact() {
  return (
    <main>
      <section className="page-hero"><PageHeroImage image="/images/services/backend-api.svg" alt="Illustrative banner for contact"/><PageHeroImage image="/images/services/backend-api.svg" alt="Illustrative banner for contact"/>
        <div className="container">
          <span className="eyebrow eyebrow-light">CONTACT ATLANTA INFOTECH</span>
          <h1>Let’s start a <em>conversation.</em></h1>
          <p>Tell us about your goals. We’ll work with you to understand the next step.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">TELL US ABOUT YOUR PROJECT</span>
            <h2>A good conversation is a great place to begin.</h2>
            <p className="muted">Tell us about your goals and requirements using the form. We look forward to hearing from you.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
