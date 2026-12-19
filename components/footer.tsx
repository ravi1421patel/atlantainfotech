import Link from "next/link";
import Brand from "@/components/brand";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Building thoughtful digital solutions for businesses ready to move forward.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/about">About us</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Insights</Link>
        </div>
        <div>
          <h4>Expertise</h4>
          <Link href="/services/web-development">Web development</Link>
          <Link href="/services/android-app-development">Android apps</Link>
          <Link href="/services/custom-software-development">Custom software</Link>
          <Link href="/dedicated-developers">Dedicated developers</Link>
        </div>
        <div>
          <h4>Let’s talk</h4>
          <p>Have an idea or challenge to solve?</p>
          <a href="mailto:ravi1421patel@gmail.com?subject=Project%20Enquiry%20-%20Atlanta%20Infotech&body=Hello%20Atlanta%20Infotech%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20your%20team.%20Please%20get%20back%20to%20me.%0A%0AThank%20you.">Click here to email us</a>
          <a href="https://wa.me/917405479504?text=Hello%20Atlanta%20Infotech%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20your%20team.%20Please%20share%20the%20next%20steps." target="_blank" rel="noreferrer">Click here to WhatsApp message</a>
          <Link href="/contact">Contact us ↗</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Atlanta Infotech. All rights reserved.</span>
        <span className="footer-legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}
