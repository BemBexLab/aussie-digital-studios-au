import React from "react";
import styles from "./backgrounds.module.css";
import dynamic from "next/dynamic";
import SectionFallback from "@/components/SectionFallback";
import LazySection from "@/components/LazySection";
import Hero from "./components/Hero";
import OurDigitalServices from "@/components/OurDigitalServices";
import HowWeWork from "@/components/HowWeWork";
import WhyUs from "@/components/WhyUs";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import CaseStudies from "@/components/CaseStudies";
import FAQs from "@/components/FAQs";

const LogoSlider = dynamic(() => import("./components/LogoSlider"), {
  loading: () => <SectionFallback heightClassName="min-h-32" />,
});

const AboutUs = dynamic(() => import("./components/AboutUs"), {
  loading: () => <SectionFallback heightClassName="min-h-48" />,
});
const Services = dynamic(() => import("./components/Services"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const PortfolioSection = dynamic(
  () => import("./components/PortfolioSection"),
  {
    loading: () => <SectionFallback heightClassName="min-h-96" />,
  },
);
const WhyChooseUs = dynamic(() => import("./components/WhyChooseUs"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const BrandLevelUp = dynamic(() => import("./components/BrandLevelUp"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const PricingPlan = dynamic(() => import("./components/PricingPlan"), {
  loading: () => <SectionFallback heightClassName="min-h-96" />,
});
const CustomPlan = dynamic(() => import("./components/CustomPlan"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});
const Testimonials = dynamic(
  () => import("./components/Testimonials").then((mod) => mod.Testimonials),
  {
    loading: () => <SectionFallback heightClassName="min-h-80" />,
  },
);
const ContactUs = dynamic(() => import("./components/ContactUs"), {
  loading: () => <SectionFallback heightClassName="min-h-72" />,
});

const HomePage = () => {
  return (
    <div className="overflow-hidden relative">
      <Hero />
      <div className="bg-[#101010] bg-[radial-gradient(ellipse_48%_105%_at_3%_100%,rgba(133,96,23,0.16),transparent),radial-gradient(ellipse_48%_100%_at_80%_100%,rgba(64,113,94,0.19),transparent)] [.light_&]:bg-white [.light_&]:bg-none">
        <LogoSlider />
        <AboutUs />
      </div>
      <LazySection heightClassName="min-h-72">
        <Services />
      </LazySection>
      <LazySection heightClassName="min-h-72">
        <OurDigitalServices />
      </LazySection>
      {/* <Image
        src="/Geometric_Shape_Silver.webp"
        alt="Portfolio Background"
        className="hidden md:block absolute w-[250px] translate-y-70 h-[300px] z-30"
        width={1920}
        height={1080}
      /> */}
      <LazySection heightClassName="min-h-96">
        <PortfolioSection />
      </LazySection>
      <LazySection heightClassName="min-h-72">
        <HowWeWork />
      </LazySection>
      <LazySection heightClassName="min-h-72">
        <WhyUs
          eyebrow="WHY US"
          heading="Why businesses stay with us"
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
      </LazySection>
      <LazySection heightClassName="min-h-72">
        <IndustriesWeServe />
      </LazySection>
      <LazySection heightClassName="min-h-72">
        <CaseStudies />
      </LazySection>
      {/* <LazySection heightClassName="min-h-72">
        <WhyChooseUs />
      </LazySection> */}
      <LazySection heightClassName="min-h-72">
        <BrandLevelUp />
      </LazySection>
      <div className={styles.lowerSections}>
        <LazySection heightClassName="min-h-96">
          <PricingPlan />
        </LazySection>
        <LazySection heightClassName="min-h-72">
          <CustomPlan />
        </LazySection>
        <LazySection heightClassName="min-h-80">
          <Testimonials />
        </LazySection>
        <LazySection heightClassName="min-h-72">
          <FAQs />
        </LazySection>
        <LazySection heightClassName="min-h-72">
          <ContactUs />
        </LazySection>
      </div>
    </div>
  );
};

export default HomePage;
