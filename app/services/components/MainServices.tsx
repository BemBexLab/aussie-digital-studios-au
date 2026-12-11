import Link from "next/link";
import styles from "../services.module.css";

const services = [
  {
    slug: "web-design-development",
    title: "Web design & development",
    description: "Fast, mobile-first websites and online stores built to turn visitors into customers.",
    topics: "Custom websites, E-commerce, Magento, WordPress",
  },
  {
    slug: "seo-services",
    title: "Search engine optimization",
    description: "SEO, AEO and GEO that put you on Google, in answer boxes and in AI search results.",
    topics: "SEO strategy, Local SEO, Technical SEO, Google Profile",
  },
  {
    slug: "performance-marketing",
    title: "Performance marketing",
    description: "Paid campaigns with tracking from clicks and impressions through to leads and sales.",
    topics: "Google, YouTube, Meta, TikTok Shop, LinkedIn, Shopping, Affiliate, App",
  },
  {
    slug: "logo-design-branding",
    title: "Logo design & branding",
    description: "Logos, brand guides and messaging that make your business easy to recognise and trust.",
    topics: "Logo design, Brand guide, Personal branding, Brand development",
  },
  {
    slug: "social-media-marketing-management",
    title: "Social media marketing & management",
    description: "A steady content system that grows reach and sends followers toward enquiries.",
    topics: "Profile optimization, Content systems, Trend intelligence",
  },
  {
    slug: "content-marketing",
    title: "Content marketing",
    description: "Emails, articles and copy that answer customer questions and drive action.",
    topics: "Email marketing, SEO content, Copywriting, CRO",
  },
];

function ServiceCard({ slug, title, description, topics }: (typeof services)[number]) {
  return (
    <article className={styles.serviceCard}>
      <h3>{title}</h3>
      <p className={styles.serviceDescription}>{description}</p>
      <div className={styles.serviceDetails}>
        <p>{topics}</p>
        <Link href={`/services/${slug}`} prefetch={false} aria-label={`View service: ${title}`}>
          View service
        </Link>
      </div>
    </article>
  );
}

export default function MainServices() {
  return (
    <section id="our-services" className={styles.services} aria-labelledby="services-heading">
      <h2 id="services-heading" className={styles.sectionTitle}>Our services</h2>
      <p className={styles.sectionIntro}>
        Six areas that cover how customers find, trust and buy from your business. Choose one or combine them.
      </p>
      <div className={styles.threeColumns}>
        {services.map((service) => <ServiceCard key={service.slug} {...service} />)}
      </div>
    </section>
  );
}
