import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ServicesPageLayout from "../components/ServicesSiteChrome";
import ServicesHero from "../components/ServicesHero";
import ServicesProcess from "../components/ServicesProcess";
import ServicesFaq from "../components/ServicesFaq";
import ServicesCta from "../components/ServicesCta";
import { SeoBusinessTypes, SeoOfferings, SeoSectionNavigation } from "./SeoServiceSections";
import { AiSearch, SeoDeliverables, SeoRelatedServices, SeoTimeline } from "./SeoDetailsSections";
import { seoFaqs, seoSteps } from "./content";
import styles from "./seo-services.module.css";

const auditLabel = "Get a free SEO audit";

export const metadata: Metadata = buildMetadata({
  title: "SEO Services in Australia",
  description:
    "Local SEO, technical SEO audits, on-page SEO, link building, AEO and GEO for Australian small businesses, online stores and service providers.",
  path: "/services/seo-services",
});

export default function SeoServicesPage() {
  return (
    <ServicesPageLayout className={styles.page}>
      <ServicesHero
        serviceName="SEO"
        title="SEO services in Australia that rank you higher on Google and AI search"
        description="Local SEO, technical SEO audits, on-page SEO and link building for small businesses, online stores and service providers, plus AEO and GEO for AI search."
        quickAnswer={(
          <>
            Aussie Digital Studios provides SEO, AEO and GEO services for Australian businesses. We improve technical health,
            <br className={styles.desktopBreak} />{" "}
            content and authority so you
            <br className={styles.desktopBreak} />{" "}
            rank on Google, appear in answer boxes and get cited by AI tools like ChatGPT, Gemini and Perplexity.
          </>
        )}
        primaryAction={{ href: "/contact", label: auditLabel }}
        secondaryAction={{ href: "#whats-included", label: "What’s included" }}
      />
      <SeoSectionNavigation />
      <SeoOfferings />
      <SeoBusinessTypes />
      <AiSearch />
      <ServicesProcess
        id="our-process"
        title="Our SEO process"
        intro="A clear sequence, so you always know what is happening and why."
        items={seoSteps}
        className={styles.process}
      />
      <SeoDeliverables />
      <SeoTimeline />
      <SeoRelatedServices />
      <ServicesFaq id="faq" title="SEO questions answered" items={seoFaqs} />
      <ServicesCta
        title="Ready to rank higher?"
        description="Share your website and goals. We’ll review it and tell you where the biggest SEO gains are."
        actionLabel={auditLabel}
        className={styles.cta}
      />
    </ServicesPageLayout>
  );
}
