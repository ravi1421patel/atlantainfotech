import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Atlanta Infotech about your web, mobile app or custom software project.",
};

export default function Contact() {
  return (
    <main>
      <section className="page-hero">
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
            <p className="muted">Reach out directly by email or WhatsApp. We look forward to hearing from you.</p>
            <div className="contact-detail">
              ✉ <strong>Email</strong>
              <a href="mailto:ravi1421patel@gmail.com?subject=Project%20Enquiry%20-%20Atlanta%20Infotech&body=Hello%20Atlanta%20Infotech%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20your%20team.%20Please%20get%20back%20to%20me.%0A%0AThank%20you.">Click here to email us</a>
            </div>
            <div className="contact-detail">
              ◉ <strong>WhatsApp</strong>
              <a href="https://wa.me/917405479504?text=Hello%20Atlanta%20Infotech%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20your%20team.%20Please%20share%20the%20next%20steps." target="_blank" rel="noreferrer">Click here to WhatsApp message</a>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-row">
              <label>Your name<input required placeholder="Full name" /></label>
              <label>Work email<input required type="email" placeholder="you@company.com" /></label>
            </div>
            <div className="form-row">
              <label>Phone / WhatsApp<input placeholder="Country code + number" /></label>
              <label>Company<input placeholder="Company name (optional)" /></label>
            </div>
            <label>What do you need help with?
              <select defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Web development</option>
                <option>Android app development</option>
                <option>Custom software</option>
                <option>Dedicated developers</option>
                <option>Other</option>
              </select>
            </label>
            <label>Project details<textarea rows={5} placeholder="Tell us about your goals, timeline and requirements..." /></label>
            <p className="demo-note">The contact form is a frontend preview. Secure form submission and email notifications will be connected during backend development.</p>
            <button className="button button-dark" type="button" disabled>Form integration pending</button>
          </form>
        </div>
      </section>
    </main>
  );
}
