import { siHtml5, siCss, siJavascript, siTypescript, siReact, siAngular, siVuedotjs, siNuxt, siNextdotjs, siBootstrap, siTailwindcss, siJquery, siPhp, siLaravel, siCodeigniter, siNodedotjs, siExpress, siNestjs, siPython, siDjango, siFlask, siFastapi, siSpringboot, siDotnet, siOpenapiinitiative, siGraphql, siCloudflare, siWordpress, siJoomla, siShopify, siWoocommerce, siDrupal, siMysql, siPostgresql, siMongodb, siSqlite, siRedis, siFirebase, siMariadb, siGooglecloud, siDocker, siKubernetes, siGit, siGithub, siJenkins, siVercel, siGithubactions, siGitlab, siNginx, siLinux, siWebpack, siGulp, siVite, siBabel, siNpm, siYarn, siBun, siKotlin, siAndroid, siJetpackcompose, siFlutter, siDart, siSwift, siCypress, siSelenium, siJest, siVitest, siJunit5, siAppium, siPostman } from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { localImage } from "@/lib/assets";

type Technology = { name: string; icon?: string; devicon?: string; src?: string };
type TechnologyGroup = { category: string; items: Technology[] };
const iconLibrary: Record<string, SimpleIcon> = { siHtml5, siCss, siJavascript, siTypescript, siReact, siAngular, siVuedotjs, siNuxt, siNextdotjs, siBootstrap, siTailwindcss, siJquery, siPhp, siLaravel, siCodeigniter, siNodedotjs, siExpress, siNestjs, siPython, siDjango, siFlask, siFastapi, siSpringboot, siDotnet, siOpenapiinitiative, siGraphql, siCloudflare, siWordpress, siJoomla, siShopify, siWoocommerce, siDrupal, siMysql, siPostgresql, siMongodb, siSqlite, siRedis, siFirebase, siMariadb, siGooglecloud, siDocker, siKubernetes, siGit, siGithub, siJenkins, siVercel, siGithubactions, siGitlab, siNginx, siLinux, siWebpack, siGulp, siVite, siBabel, siNpm, siYarn, siBun, siKotlin, siAndroid, siJetpackcompose, siFlutter, siDart, siSwift, siCypress, siSelenium, siJest, siVitest, siJunit5, siAppium, siPostman };
const tech = (name: string, icon?: string, devicon?: string, src?: string): Technology => ({ name, icon, devicon, src });

const groups: TechnologyGroup[] = [
  { category: "Frontend", items: [
    tech("HTML5", "siHtml5"), tech("CSS3", "siCss"), tech("JavaScript", "siJavascript"),
    tech("TypeScript", "siTypescript"), tech("React", "siReact"), tech("Angular", "siAngular"),
    tech("Vue.js", "siVuedotjs"), tech("Nuxt", "siNuxt"), tech("Next.js", "siNextdotjs"),
    tech("Bootstrap", "siBootstrap"), tech("Tailwind CSS", "siTailwindcss"), tech("jQuery", "siJquery")
  ]},
  { category: "Backend", items: [
    tech("PHP", "siPhp"), tech("Laravel", "siLaravel"), tech("CodeIgniter", "siCodeigniter"),
    tech("Node.js", "siNodedotjs"), tech("Express.js", "siExpress"), tech("NestJS", "siNestjs"),
    tech("Python", "siPython"), tech("Django", "siDjango"), tech("Flask", "siFlask"),
    tech("FastAPI", "siFastapi"), tech("Java", undefined, "devicon-java-plain colored"), tech("Spring Boot", "siSpringboot"),
    tech(".NET", "siDotnet"), tech("REST APIs", "siOpenapiinitiative"), tech("GraphQL", "siGraphql"),
    tech("Cloudflare Workers", "siCloudflare")
  ]},
  { category: "CMS & E-commerce", items: [
    tech("WordPress", "siWordpress"), tech("Joomla", "siJoomla"), tech("Shopify", "siShopify"),
    tech("Magento", undefined, "devicon-magento-original colored"), tech("WooCommerce", "siWoocommerce"), tech("Drupal", "siDrupal")
  ]},
  { category: "Databases", items: [
    tech("MySQL", "siMysql"), tech("PostgreSQL", "siPostgresql"), tech("MongoDB", "siMongodb"),
    tech("SQLite", "siSqlite"), tech("Redis", "siRedis"), tech("Microsoft SQL Server", undefined, "devicon-microsoftsqlserver-plain colored"),
    tech("Firebase", "siFirebase"), tech("Firebase Firestore", "siFirebase"), tech("Cloudflare D1", "siCloudflare"), tech("MariaDB", "siMariadb")
  ]},
  { category: "Cloud & DevOps", items: [
    tech("AWS", undefined, "devicon-amazonwebservices-plain-wordmark colored"), tech("Microsoft Azure", undefined, "devicon-azure-plain colored"), tech("Google Cloud", "siGooglecloud"),
    tech("Cloudflare", "siCloudflare"), tech("Docker", "siDocker"), tech("Kubernetes", "siKubernetes"),
    tech("Git", "siGit"), tech("GitHub", "siGithub"), tech("Jenkins", "siJenkins"),
    tech("Vercel", "siVercel"), tech("GitHub Actions", "siGithubactions"), tech("GitLab CI/CD", "siGitlab"),
    tech("Nginx", "siNginx"), tech("Linux", "siLinux")
  ]},
  { category: "Build Tools & Package Managers", items: [
    tech("Webpack", "siWebpack"), tech("Gulp", "siGulp"), tech("Vite", "siVite"),
    tech("Babel", "siBabel"), tech("npm", "siNpm"), tech("Yarn", "siYarn"), tech("Bun", "siBun")
  ]},
  { category: "Mobile Development", items: [
    tech("Kotlin", "siKotlin"), tech("Android SDK", "siAndroid"), tech("Jetpack Compose", "siJetpackcompose"),
    tech("Flutter", "siFlutter"), tech("Dart", "siDart"), tech("React Native", "siReact"),
    tech("Swift", "siSwift"), tech("Firebase Cloud Messaging", "siFirebase")
  ]},
  { category: "Testing & Quality", items: [
    tech("Playwright", undefined, undefined, "/images/technologies/playwright.svg"), tech("Cypress", "siCypress"), tech("Selenium", "siSelenium"),
    tech("Jest", "siJest"), tech("Vitest", "siVitest"), tech("JUnit", "siJunit5"),
    tech("Appium", "siAppium"), tech("Postman", "siPostman"), tech("REST Assured", undefined, undefined, "/images/technologies/rest-assured.svg")
  ]}
];

export default function TechnologyStack() {
  return (
    <section className="section technology-section" id="technologies" aria-labelledby="technology-heading">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">TECHNOLOGIES</span>
          <h2 id="technology-heading">A practical toolkit for modern products</h2>
          <p>We choose technologies according to the needs of the product, its users and the environment in which it will run.</p>
        </div>
        <div className="technology-grid">
          {groups.map((group) => (
            <article className="technology-card" key={group.category}>
              <h3>{group.category}</h3>
              <ul className="technology-logo-grid" aria-label={group.category + " technologies"}>
                {group.items.map((item) => {
                  const icon = item.icon ? iconLibrary[item.icon] : undefined;
                  if (!icon && !item.devicon && !item.src) return null;
                  return (
                    <li className="technology-logo-item" key={item.name}>
                      <span className="technology-logo" role="img" aria-label={item.name} title={item.name} data-tooltip={item.name} tabIndex={0}>
                        {icon ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d={icon.path} fill="currentColor" />
                          </svg>
                        ) : item.devicon ? (
                          <i className={item.devicon} aria-hidden="true" />
                        ) : (
                          <img src={localImage(item.src ?? '')} alt="" aria-hidden="true" loading="lazy" />
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
        <p className="technology-note">The technology stack for each engagement is agreed during discovery and planning.</p>
      </div>
    </section>
  );
}
