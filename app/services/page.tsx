import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import MainServices from "./components/MainServices";
import ServicesHero from "./components/ServicesHero";
import ServicesJourney from "./components/ServicesJourney";
import SearchExplainer from "./components/SearchExplainer";
import ServicesProcess from "./components/ServicesProcess";
import ServicesFaq from "./components/ServicesFaq";
import ServicesCta from "./components/ServicesCta";
import ServicesPageLayout from "./components/ServicesSiteChrome";
import styles from "./services.module.css";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Explore Aussie Digital Studios services including web design, development, branding, SEO, paid advertising, social media, and digital strategy.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <ServicesPageLayout isOverview>
      <ServicesHero
        title="Digital marketing services that bring Australian businesses more customers"
        description="Websites, SEO, paid ads, branding, social media and content from one team in Kariong, NSW, built for Google and AI search."
        quickAnswer={(
          <>
            <span className={styles.answerLead}>Aussie Digital Studios is a</span>{" "}
            digital marketing agency in Kariong, NSW. We provide web design, SEO, AEO and GEO, performance marketing, branding, social media and content marketing for businesses across Australia.
          </>
        )}
        primaryAction={{ href: "#our-services", label: "Explore services" }}
        secondaryAction={{ href: "/contact", label: "Schedule a strategy call" }}
      />
      <MainServices />
      <ServicesJourney />
      <SearchExplainer />
      <ServicesProcess />
      <ServicesFaq />
      <ServicesCta />
    </ServicesPageLayout>
  );
}
