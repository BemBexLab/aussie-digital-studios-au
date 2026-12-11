import Link from "next/link";
import shared from "../services.module.css";
import styles from "./seo-services.module.css";

const aiSearchChecklist = [
  "Answer-first page structure",
  "FAQ and Service schema",
  "Consistent business details everywhere",
  "Brand mentions on trusted sites",
  "Clear, factual, quotable content",
  "AI crawler access checks",
];

const deliverables = [
  "Full technical SEO audit",
  "Keyword and competitor research",
  "Monthly SEO roadmap",
  "On-page optimisation of key pages",
  "New SEO content and service pages",
  "Google Business Profile management",
  "Backlink and citation building",
  "Schema markup implementation",
  "Rankings, traffic and lead reporting",
  "Monthly review call",
];

const relatedServices = [
  { href: "/services/web-design-development", label: "Web design & development" },
  { href: "/services/content-marketing", label: "Content marketing" },
  { href: "/services/performance-marketing", label: "Performance marketing" },
  { href: "/services/logo-design-branding", label: "Logo design & branding" },
];

function Checklist({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`${styles.checklist} ${className}`} role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function AiSearch() {
  return (
    <section id="ai-search" className={`${shared.journey} ${styles.aiSearch}`} aria-labelledby="ai-search-heading">
      <h2 id="ai-search-heading" className={shared.sectionTitle}>AI search optimisation: AEO and GEO</h2>
      <div className={`${shared.journeyCopy} ${styles.aiCopy}`}>
        <p>
          More customers now get answers from Google’s answer boxes, voice assistants and AI tools without clicking a single link. When these tools cite your business, customers can discover you right in the answer.
        </p>
        <p>
          AI search optimisation has two parts. AEO (answer engine optimisation) means structuring pages with direct answers, clear headings, FAQs and schema markup. GEO (generative engine optimisation) means building a consistent brand and entity presence across your website, directories and trusted sources, so AI tools can cite you with confidence.
        </p>
        <Checklist items={aiSearchChecklist} className={styles.aiChecklist} />
      </div>
    </section>
  );
}

export function SeoDeliverables() {
  return (
    <section id="what-you-receive" className={styles.deliverables} aria-labelledby="deliverables-heading">
      <h2 id="deliverables-heading" className={shared.sectionTitle}>What you receive</h2>
      <p className={shared.sectionIntro}>Clear deliverables for your SEO campaign.</p>
      <Checklist items={deliverables} className={styles.deliverablesList} />
    </section>
  );
}

export function SeoTimeline() {
  return (
    <section id="seo-timeline" className={`${shared.journey} ${styles.timeline}`} aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className={shared.sectionTitle}>How long does SEO take?</h2>
      <div className={`${shared.journeyCopy} ${styles.timelineCopy}`}>
        <p>
          Technical fixes and Google Profile improvements can show an effect within weeks. Competitive rankings usually take three to six months of steady content and authority building, and results keep compounding after that.
        </p>
        <p>
          Timing depends on your competition, your website’s current condition and how often you publish. We set realistic targets after the audit.
        </p>
        <p>
          SEO suits local service businesses, e-commerce stores, B2B companies and professionals who want steady enquiries without paying for every click.
        </p>
      </div>
    </section>
  );
}

export function SeoRelatedServices() {
  return (
    <section className={styles.related} aria-labelledby="related-heading">
      <h2 id="related-heading" className={shared.sectionTitle}>Pair SEO with other services</h2>
      <p className={shared.sectionIntro}>SEO works best alongside a fast website and strong content.</p>
      <ul className={styles.relatedLinks} role="list">
        {relatedServices.map(({ href, label }) => (
          <li key={href}>
            <Link className={shared.button} href={href} prefetch={false}>{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
