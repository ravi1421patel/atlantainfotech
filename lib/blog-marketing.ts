export const servicePromotions: Record<string, { label: string; summary: string; link: string; cta: string }> = {
  "choosing-the-right-web-technology": { label: "Websites & web applications", summary: "Plan a business website, customer portal or web application around the people who will use it and the outcomes your business needs.", link: "/services/web-development", cta: "Explore web development" },
  "planning-an-android-app": { label: "Android, iOS & cross-platform apps", summary: "Turn your app idea into a focused product plan, from user journeys and interface design to development, integrations and release testing.", link: "/services/android-app-development", cta: "Explore mobile app development" },
  "quality-engineering": { label: "Software testing & release confidence", summary: "Build quality into every stage with practical test planning, functional validation, automation and release checks.", link: "/services/qa-testing", cta: "Explore QA & testing" },
  "custom-software-vs-off-the-shelf": { label: "Business platforms & SaaS products", summary: "Explore a tailored business platform or SaaS product when ready-made tools do not fit your workflows, integrations or customer experience.", link: "/services/custom-software-development", cta: "Explore custom software" },
  "website-performance-and-seo": { label: "Fast, responsive business websites", summary: "Improve the technical foundations of your website with responsive development, performance improvements and search-friendly structure.", link: "/services/web-development", cta: "Explore web development" },
  "ux-design-that-converts": { label: "Clear digital experiences", summary: "Shape intuitive user journeys, useful page structures and responsive interfaces that help visitors understand your offer and take action.", link: "/services/ui-ux-design", cta: "Explore UI/UX design" },
  "api-integration-strategy": { label: "Connected applications & integrations", summary: "Plan secure APIs, backend services and third-party integrations that connect your website, mobile app and business systems.", link: "/services/api-development", cta: "Explore backend & API development" },
  "cloud-deployment-ci-cd": { label: "Cloud deployment & product operations", summary: "Prepare applications for dependable releases with cloud deployment, CI/CD workflows, monitoring and ongoing technical improvements.", link: "/services/cloud-deployment", cta: "Explore cloud services" },
  "dedicated-development-team": { label: "Flexible product engineering support", summary: "Add development capacity for web applications, mobile apps, SaaS products, integrations and quality engineering.", link: "/dedicated-developers", cta: "Explore dedicated developers" },
  "data-security-by-design": { label: "Security-minded software foundations", summary: "Consider data flows, access controls, secure integrations and operational safeguards from discovery through delivery.", link: "/services/custom-software-development", cta: "Discuss a secure software project" }
} as const;

export const marketingPillars = [
  { title: "Web development", description: "Business websites, e-commerce experiences, customer portals and custom web applications.", href: "/services/web-development" },
  { title: "Mobile app development", description: "Android, iOS and cross-platform app planning, design, engineering and testing.", href: "/services/android-app-development" },
  { title: "SaaS application development", description: "Cloud-based products, business platforms, APIs and scalable application foundations.", href: "/services/custom-software-development" },
  { title: "Web products & digital solutions", description: "Purpose-built digital tools and product experiences for real business and customer needs.", href: "/products" }
];
