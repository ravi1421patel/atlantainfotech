import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Atlanta Infotech | Technology. Innovation. Growth.",
    template: "%s | Atlanta Infotech",
  },
  description:
    "Atlanta Infotech partners with businesses to design, build and support web platforms, Android applications and custom software.",
  openGraph: {
    type: "website",
    siteName: "Atlanta Infotech",
    title: "Atlanta Infotech | Technology. Innovation. Growth.",
    description:
      "Technology partner for web platforms, Android applications and custom software.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Atlanta Infotech",
    ...(siteUrl ? { url: siteUrl } : {}),
    slogan: "Technology. Innovation. Growth.",
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
