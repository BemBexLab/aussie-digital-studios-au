import type { Metadata } from "next";
import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import SectionFallback from "@/components/SectionFallback";
import LazySection from "@/components/LazySection";
import { buildMetadata } from "@/lib/seo";
import OurJourney from "@/components/OurJourney";
import WhyUs from "@/components/WhyUs";
import FAQs from "@/components/FAQs";
import LetsWorkTogether from "@/components/LetsWorkTogether";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn more about Aussie Digital Studios, our mission, values, and the creative approach we bring to digital growth for Australian businesses.",
  path: "/about",
});

const About = dynamic(() => import("./components/About"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const Values = dynamic(() => import("./components/Values"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const BrandLevelUp = dynamic(() => import("../Home/components/BrandLevelUp"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const Mission = dynamic(() => import("./components/Mission"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});

const AboutPage = () => {
  return (
    <div className="overflow-x-hidden">
      <Hero H="ABOUT US" />
      <About />
      <OurJourney />
      <Values />
      <WhyUs
        eyebrow="Our Approach"
        heading="How we turn strategy into growth"
        description="The same four steps guide every website, campaign and brand we build, whatever your size or industry."
        image={{
          src: "/Home/Rectangle_33.webp",
          alt: "Laptop displaying a website design",
        }}
        reasonIconSrc="/Group%2025.svg"
        initialActiveReasonId="local-australian-team"
        reasons={[
          {
            id: "local-australian-team",
            title: "Local Australian team",
            description:
              "You work with people in your timezone who understand Australian customers and search behaviour.",
          },
          {
            id: "honest-reporting",
            title: "Honest reporting",
            description:
              "Clear updates show what is working, what we are improving and where your investment goes.",
          },
          {
            id: "no-lock-in-contracts",
            title: "No lock-in contracts",
            description:
              "Stay because the work is delivering value, with straightforward terms and no long-term lock-in.",
          },
          {
            id: "support-after-launch",
            title: "Support after launch",
            description:
              "We stay available after launch to answer questions, make improvements and keep things running smoothly.",
          },
        ]}
      />
      <LetsWorkTogether />
      <LazySection heightClassName="min-h-72">
        <Mission />
      </LazySection>
      <FAQs />
    </div>
  );
};

export default AboutPage;
