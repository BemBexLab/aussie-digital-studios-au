import Link from "next/link";
import shared from "../services.module.css";
import styles from "./seo-services.module.css";

const sectionLinks = [
  { href: "#whats-included", label: "What’s included" },
  { href: "#ai-search", label: "AI search" },
  { href: "#our-process", label: "Our process" },
  { href: "#what-you-receive", label: "What you receive" },
  { href: "#seo-timeline", label: "How long SEO takes" },
  { href: "#faq", label: "FAQ" },
];

const offerings = [
  {
    title: "SEO strategy & planning",
    description: (
      <>
        Keyword research, competitor analysis and a month-by-month SEO roadmap built around the searches your customers
        <br className={styles.desktopBreak} />{" "}
        use.
      </>
    ),
    bestFor: "businesses starting SEO",
  },
  {
    title: "Local SEO services",
    description: "Rank in the Google map pack and “near me” searches with location pages, citations and review growth.",
    bestFor: "local and service-area businesses",
  },
  {
    title: "On-page & off-page SEO",
    description: "Optimised titles, content and internal links, plus link building from relevant Australian websites.",
    bestFor: "sites stuck on page two",
  },
  {
    title: "Technical SEO audit & fixes",
    description: "Crawling, indexing, site speed, Core Web Vitals and schema fixes so Google and AI can read your site.",
    bestFor: "slow or older websites",
  },
  {
    title: "Google Business Profile optimisation",
    description: "Complete, active profiles with the right categories, services, photos and posts to drive calls and directions.",
    bestFor: "shopfronts and local services",
  },
];

const businessTypes = [
  {
    title: "SEO for small business",
    description: "Affordable SEO focused on the few searches that bring real enquiries, so a smaller budget goes further.",
  },
  {
    title: "E-commerce and Shopify SEO",
    description: "Category and product page optimisation, product schema and site speed fixes that help turn more visitors into buyers.",
  },
  {
    title: "Local service SEO",
    description: "For tradies, clinics, studios and shops: suburb pages, Google Business Profile and reviews that win the map pack on the NSW Central Coast and beyond.",
  },
];

export function SeoSectionNavigation() {
  return (
    <nav className={styles.sectionNav} aria-label="On this page">
      <ul>
        {sectionLinks.map(({ href, label }) => (
          <li key={href}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function SeoOfferings() {
  return (
    <section id="whats-included" className={styles.offerings} aria-labelledby="offerings-heading">
      <h2 id="offerings-heading" className={shared.sectionTitle}>What our SEO services include</h2>
      <p className={shared.sectionIntro}>
        Five connected SEO services, so every part of your search presence works together.
      </p>
      <div className={`${shared.threeColumns} ${styles.cards}`}>
        {offerings.map(({ title, description, bestFor }) => (
          <article key={title} className={shared.serviceCard}>
            <h3>{title}</h3>
            <p className={shared.serviceDescription}>{description}</p>
            <p className={`${shared.serviceDetails} ${styles.bestFor}`}>Best for: {bestFor}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SeoBusinessTypes() {
  return (
    <section className={styles.business} aria-labelledby="business-heading">
      <h2 id="business-heading" className={shared.sectionTitle}>SEO for your type of business</h2>
      <p className={shared.sectionIntro}>
        Different businesses search and buy differently. We tailor the plan to yours.
      </p>
      <div className={`${shared.threeColumns} ${styles.businessTypes}`}>
        {businessTypes.map(({ title, description }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
