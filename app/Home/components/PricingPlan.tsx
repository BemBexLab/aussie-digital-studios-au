"use client";

import React from "react";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { motion } from "@/lib/motion";

const cardData = [
  {
    service: "Logo",
    data: [
      {
        title: "Starter Logo",
        price: "$149",
        discountedFrom: "$299",
        includes: [
          "2 Unique Logo Concepts",
          "1 Dedicated Designer",
          "3 Revisions",
          "48–72 Hour Delivery",
          "PNG, JPG, PDF Files",
          "100% Ownership Rights",
          "Money-Back Guarantee",
        ],
      },
      {
        title: "Professional Logo",
        price: "$249",
        discountedFrom: "$499",
        includes: [
          "5 Custom Logo Concepts",
          "2 Expert Designers",
          "Unlimited Revisions",
          "48-Hour Delivery",
          "AI, EPS, PSD, PNG, SVG, PDF",
          "Social Media Kit (Profile + Cover)",
          "Brand Color Palette",
          "Full Copyright Ownership",
        ],
      },
      {
        title: "Premium Brand Identity",
        price: "$499",
        discountedFrom: "$999",
        includes: [
          "Unlimited Logo Concepts",
          "Team of 4 Senior Designers",
          "Stationery Suite (Business Card, Letterhead, Envelope)",
          "Brand Style Guide (Fonts, Colors, Usage Rules)",
          "MS Word & Print Templates",
          "All Source + Web Files",
          "Dedicated Project Manager",
          "30-Day Post-Delivery Support",
        ],
      },
    ],
  },
  {
    service: "E-Commerce",
    data: [
      {
        title: "Basic Online Store",
        price: "$499",
        discountedFrom: "$999",
        includes: [
          "5 Product Pages",
          "Shopping Cart & Checkout",
          "Mobile-Responsive Design",
          "SSL Security",
          "PayPal + Stripe Integration",
          "Contact Form",
          "Basic SEO Setup",
          "1 Week Support",
        ],
      },
      {
        title: "Advanced E-Commerce",
        price: "$999",
        discountedFrom: "$1,999",
        includes: [
          "Up to 20 Products",
          "Category Filtering & Search",
          "User Accounts & Order History",
          "Email Notifications",
          "Google Analytics + Meta Pixel",
          "Inventory Management",
          "Speed Optimization",
          "30-Day Support",
        ],
      },
      {
        title: "Enterprise E-Commerce",
        price: "$1,999",
        discountedFrom: "$3,499",
        includes: [
          "Unlimited Products",
          "Multi-Vendor Ready (Optional)",
          "Custom Admin Dashboard",
          "CRM & ERP API Integration",
          "Abandoned Cart Recovery",
          "Multi-Currency & Language",
          "Advanced Reporting",
          "90-Day Developer Support",
        ],
      },
    ],
  },
  {
    service: "Website Design & Development",
    data: [
      {
        title: "Brochure Website",
        price: "$349",
        discountedFrom: "$599",
        includes: [
          "Custom homepage design (3 pages)",
          "Dynamic and sleek layout with responsive design (Desktop, iPhone, Android, etc.)",
          "Online reservation/appointment tools",
          "Hover effects & interactive jQuery slider banner",
          "10 services/products listing",
          "5 premium stock photos",
          "Parallax scrolling effect",
          "Complete deployment",
          "24-hour turnaround with dedicated account manager",
          "24/7 support",
          "10 Revisions",
          "100% ownership rights",
          "100% satisfaction guaranteed",
        ],
      },
      {
        title: "Business Website",
        price: "$749",
        discountedFrom: "$1,199",
        includes: [
          "Custom homepage design (6 pages)",
          "Dynamic and sleek layout with responsive design (Desktop, iPhone, Android, etc.)",
          "Online reservation/appointment tools",
          "Hover effects & interactive jQuery slider banner",
          "Payment Gateway Integration",
          "30 services/products listing",
          "10 premium stock photos",
          "Google-friendly sitemap",
          "Parallax scrolling effect",
          "Google Analytics & Webmaster Tools integration",
          "Social media integration (Facebook, Twitter, LinkedIn)",
          "Live social media feed widget (Facebook, Instagram, Pinterest)",
          "Complete deployment",
          "24-hour turnaround with dedicated account manager",
          "24/7 support",
          "10 Revisions",
          "100% ownership rights",
          "100% satisfaction guaranteed",
        ],
      },
      {
        title: "Custom Web Application",
        price: "$1,099",
        discountedFrom: "$2,499",
        includes: [
          "Fully custom homepage design",
          "Up to 10 professionally designed pages",
          "Strategic conversion-focused layout",
          "Modern, sleek, high-end UI/UX",
          "Fully responsive (Desktop, iPhone, Android, Tablet)",
          "Mobile-first optimization",
          "Advanced hover effects",
          "Interactive jQuery slider banner",
          "Parallax scrolling & smooth animations",
          "Video banner integration",
          "Online reservation / appointment system with automated confirmations",
          "Advanced booking management system",
          "Payment Gateway Integration (Stripe, PayPal, Square, etc.)",
          "Up to 50 services/products listing",
          "Lead capture forms with auto-email notifications",
          "Dedicated senior project manager",
          "24/7 priority support",
          "48-hour turnaround (depending on content readiness)",
          "Unlimited revisions during development phase",
          "30 days post-launch support",
          "100% ownership rights",
          "100% satisfaction guarantee",
        ],
      },
    ],
  },
  {
    service: "SMM",
    data: [
      {
        title: "Starter Social Plan",
        price: "$199/mo",
        discountedFrom: "$399/mo",
        includes: [
          "3 Platforms (FB, IG, LinkedIn)",
          "8 Posts/Month",
          "Basic Graphics",
          "Caption Writing",
          "Monthly Performance Report",
          "Community Engagement (5 hrs/week)",
        ],
      },
      {
        title: "Growth Social Plan",
        price: "$399/mo",
        discountedFrom: "$799/mo",
        includes: [
          "4 Platforms + Stories",
          "16 Posts + 8 Stories/Month",
          "Custom Visuals & Short Videos",
          "Hashtag Strategy",
          "Competitor Analysis",
          "Engagement (10 hrs/week)",
          "Bi-Weekly Reports",
        ],
      },
      {
        title: "Premium Social Management",
        price: "$799/mo",
        discountedFrom: "$1,499/mo",
        includes: [
          "All Major Platforms",
          "Daily Posting + Stories",
          "Reels & TikTok Content",
          "Influencer Outreach Coordination",
          "Ad Campaign Monitoring",
          "Dedicated Account Manager",
          "Weekly Strategy Calls",
          "Full Analytics Dashboard",
        ],
      },
    ],
  },
  {
    service: "Video Animation",
    data: [
      {
        title: "Explainer Video (30 sec)",
        price: "$299",
        discountedFrom: "$599",
        includes: [
          "Scriptwriting",
          "Storyboard",
          "Voiceover (English)",
          "2D Animation",
          "Background Music",
          "1 Revision",
          "MP4 Delivery (HD)",
        ],
      },
      {
        title: "Standard Animated Video (60 sec)",
        price: "$599",
        discountedFrom: "$1,199",
        includes: [
          "Professional Script",
          "Custom Illustrations",
          "Native Voiceover (Multiple Accents)",
          "Smooth 2D Motion",
          "Sound Effects + Music",
          "Unlimited Revisions",
          "Source Files + MP4",
        ],
      },
      {
        title: "Premium Brand Video (90 sec)",
        price: "$999",
        discountedFrom: "$1,999",
        includes: [
          "Concept to Final Delivery",
          "Character Animation",
          "Multi-Scene Storytelling",
          "Studio-Quality Voiceover",
          "Original Soundtrack",
          "Vertical + Horizontal Formats",
          "YouTube, Instagram, TikTok Cuts",
          "30-Day Edits Included",
        ],
      },
    ],
  },
  {
    service: "SEO",
    data: [
      {
        title: "Local SEO Starter",
        price: "$199/mo",
        discountedFrom: "$399/mo",
        includes: [
          "Google Business Profile Optimization",
          "Local Citation Building",
          "On-Page SEO (5 Pages)",
          "Keyword Research (5 Keywords)",
          "Monthly Ranking Report",
          "Review Generation Strategy",
        ],
      },
      {
        title: "National SEO Growth",
        price: "$499/mo",
        discountedFrom: "$999/mo",
        includes: [
          "Technical SEO Audit",
          "Content Optimization (10 Pages)",
          "Blog Writing (2 Articles/Month)",
          "Backlink Building (10 High-Quality Links)",
          "Competitor Gap Analysis",
          "Rank Tracking (20 Keywords)",
          "Bi-Monthly Strategy Call",
        ],
      },
      {
        title: "Enterprise SEO",
        price: "$999/mo",
        discountedFrom: "$1,999/mo",
        includes: [
          "Full-Site Technical SEO",
          "Content Strategy + Calendar",
          "4 Blog Posts + 1 Pillar Page/Month",
          "Link Building (25+ Premium Links)",
          "Schema Markup Implementation",
          "E-A-T Optimization",
          "Dedicated SEO Manager",
          "Custom Dashboard & Weekly Reports",
        ],
      },
    ],
  },
  {
    service: "Maintenance",
    data: [
      {
        title: "Basic Care Plan",
        price: "$49/mo",
        discountedFrom: "$99/mo",
        includes: [
          "Software Updates (CMS, Plugins)",
          "Daily Backups",
          "Uptime Monitoring",
          "Security Scans",
          "1 Hour of Edits/Month",
          "Malware Removal (If Detected)",
        ],
      },
      {
        title: "Pro Maintenance",
        price: "$99/mo",
        discountedFrom: "$199/mo",
        includes: [
          "All Basic Features",
          "Priority Support (<24h Response)",
          "3 Hours of Content Updates",
          "Broken Link Fixes",
          "Performance Optimization",
          "SSL Renewal Handling",
          "Monthly Health Report",
        ],
      },
      {
        title: "White-Glove Support",
        price: "$199/mo",
        discountedFrom: "$399/mo",
        includes: [
          "24/7 Monitoring & Fixes",
          "Unlimited Small Edits",
          "Emergency Hotline",
          "Speed & Core Web Vitals Tuning",
          "Staging Environment Access",
          "Quarterly Strategy Review",
          "Dedicated Tech Manager",
        ],
      },
    ],
  },
  {
    service: "Branding",
    data: [
      {
        title: "Core Brand Kit",
        price: "$399",
        discountedFrom: "$799",
        includes: [
          "Logo + Variations",
          "Color Palette (Primary + Secondary)",
          "Typography Pairing",
          "Brand Voice Guidelines",
          "Social Media Banners",
          "Basic Stationery (Card + Letterhead)",
        ],
      },
      {
        title: "Complete Brand Identity",
        price: "$799",
        discountedFrom: "$1,599",
        includes: [
          "Premium Logo Suite",
          "Full Brand Style Guide (20+ Pages)",
          "Extended Color System",
          "Custom Icon Set",
          "Email Signature Template",
          "Presentation (PPT) Template",
          "Social Media Content Templates",
          "Print + Digital Asset Library",
        ],
      },
      {
        title: "Enterprise Brand System",
        price: "$1,499",
        discountedFrom: "$2,999",
        includes: [
          "Multi-Platform Brand Architecture",
          "Sub-Brand Guidelines",
          "Motion Logo + Animations",
          "Brand Training Deck",
          "Internal Brand Playbook",
          "Merchandise Design Mockups",
          "Voice & Tone Handbook",
          "Ongoing Brand Consultation (3 Sessions)",
        ],
      },
    ],
  },
];

type PricingFeatureListProps = {
  features: string[];
  listId: string;
};

type FeatureScrollbarMetrics = {
  hasOverflow: boolean;
  thumbHeight: number;
  thumbTop: number;
  scrollTop: number;
  scrollMax: number;
};

const PricingFeatureList = ({ features, listId }: PricingFeatureListProps) => {
  const listRef = React.useRef<HTMLUListElement | null>(null);
  const dragRef = React.useRef<{ pointerY: number; scrollTop: number } | null>(null);
  const [scrollbar, setScrollbar] = React.useState<FeatureScrollbarMetrics>({
    hasOverflow: false,
    thumbHeight: 0,
    thumbTop: 0,
    scrollTop: 0,
    scrollMax: 0,
  });

  const updateScrollbar = React.useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    const trackHeight = list.clientHeight;
    const scrollMax = Math.max(0, list.scrollHeight - trackHeight);
    const hasOverflow = scrollMax > 1;
    const thumbHeight = hasOverflow
      ? Math.min(trackHeight, Math.max(20, (trackHeight * trackHeight) / list.scrollHeight))
      : trackHeight;
    const thumbTop =
      hasOverflow && trackHeight > thumbHeight
        ? (list.scrollTop / scrollMax) * (trackHeight - thumbHeight)
        : 0;

    setScrollbar({
      hasOverflow,
      thumbHeight,
      thumbTop,
      scrollTop: list.scrollTop,
      scrollMax,
    });
  }, []);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    updateScrollbar();
    list.addEventListener("scroll", updateScrollbar, { passive: true });
    window.addEventListener("resize", updateScrollbar);

    const resizeObserver = new ResizeObserver(updateScrollbar);
    resizeObserver.observe(list);

    return () => {
      list.removeEventListener("scroll", updateScrollbar);
      window.removeEventListener("resize", updateScrollbar);
      resizeObserver.disconnect();
    };
  }, [updateScrollbar]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const list = listRef.current;
    const track = event.currentTarget;
    if (!list || !scrollbar.hasOverflow) return;

    event.preventDefault();
    const trackBounds = track.getBoundingClientRect();
    const thumbTop = scrollbar.thumbTop;
    const isOnThumb =
      event.clientY - trackBounds.top >= thumbTop &&
      event.clientY - trackBounds.top <= thumbTop + scrollbar.thumbHeight;

    if (!isOnThumb) {
      const trackTravel = Math.max(1, track.clientHeight - scrollbar.thumbHeight);
      const thumbTopAtClick = event.clientY - trackBounds.top - scrollbar.thumbHeight / 2;
      list.scrollTop =
        (Math.max(0, Math.min(trackTravel, thumbTopAtClick)) / trackTravel) *
        scrollbar.scrollMax;
      updateScrollbar();
    }

    dragRef.current = { pointerY: event.clientY, scrollTop: list.scrollTop };
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const list = listRef.current;
    const track = event.currentTarget;
    const drag = dragRef.current;
    if (!list || !drag) return;

    const trackTravel = Math.max(1, track.clientHeight - scrollbar.thumbHeight);
    const scrollTravel = Math.max(0, list.scrollHeight - list.clientHeight);
    list.scrollTop = Math.max(
      0,
      Math.min(
        scrollTravel,
        drag.scrollTop +
          ((event.clientY - drag.pointerY) / trackTravel) * scrollTravel,
      ),
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;

    const scrollStep = Math.max(40, list.clientHeight * 0.85);
    switch (event.key) {
      case "ArrowDown":
        list.scrollTop += 40;
        break;
      case "ArrowUp":
        list.scrollTop -= 40;
        break;
      case "PageDown":
        list.scrollTop += scrollStep;
        break;
      case "PageUp":
        list.scrollTop -= scrollStep;
        break;
      case "Home":
        list.scrollTop = 0;
        break;
      case "End":
        list.scrollTop = list.scrollHeight;
        break;
      default:
        return;
    }

    event.preventDefault();
    updateScrollbar();
  };

  return (
    <div className="relative mt-[clamp(9px,0.75vw,14px)]">
      <ul
        ref={listRef}
        id={listId}
        className="relative max-h-[clamp(220px,17vw,320px)] space-y-[clamp(4px,0.42vw,8px)] overflow-y-auto border-l-[4px] border-[#373932] pl-[clamp(12px,1.1vw,21px)] pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden 2xl:space-y-[clamp(4px,0.52vw,10px)]"
      >
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-[clamp(10px,0.84vw,16px)] text-[clamp(14px,0.94vw,18px)] leading-[1.4] text-[#999999]"
          >
            <FiCheckCircle
              className="mt-[1px] h-[clamp(18px,1.25vw,24px)] w-[clamp(18px,1.25vw,24px)] shrink-0 text-[#A5A5A5]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {scrollbar.hasOverflow && (
        <div
          role="scrollbar"
          aria-label="Scroll package features"
          aria-controls={listId}
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={Math.round(scrollbar.scrollMax)}
          aria-valuenow={Math.round(scrollbar.scrollTop)}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerCancel={() => {
            dragRef.current = null;
          }}
          onKeyDown={handleKeyDown}
          className="absolute inset-y-0 left-0 z-10 w-1 touch-none cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#4C8C74]"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 w-full rounded-full bg-[#4C8C74]"
            style={{
              height: `${scrollbar.thumbHeight}px`,
              transform: `translateY(${scrollbar.thumbTop}px)`,
            }}
          />
        </div>
      )}
    </div>
  );
};

const PricingPlan = () => {
  const wrapperRef = React.useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = React.useState(false);
  const [selectedService, setSelectedService] = React.useState("Logo");

  React.useEffect(() => {
    const section = wrapperRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsInView(true);
        observer.unobserve(entry.target);
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const selectedData = cardData.find((item) => item.service === selectedService);

  return (
    <section
      ref={wrapperRef}
      aria-labelledby="pricing-plan-heading"
      className="relative w-full overflow-hidden pt-8 pb-6 text-white md:pt-[34px] md:pb-[clamp(36px,2.7vw,52px)] 2xl:pt-[74px]"
      style={{
        background: "var(--pricing-section-background, var(--background))",
      }}
    >
      <div className="mx-auto w-[91%] max-w-[1720px] translate-x-0 md:translate-x-[6px] 2xl:translate-x-[2px]">
        <header className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.6 }}
            className="mb-1.5 text-[clamp(16px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74] md:text-[clamp(20px,1.46vw,28px)] 2xl:mb-[11px]"
          >
            Pricing Plans
          </motion.p>
          <motion.h1
            id="pricing-plan-heading"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-[clamp(28px,2.5vw,48px)] font-semibold leading-[1.2] text-white md:text-[clamp(36px,2.5vw,48px)]"
          >
            Our Packages
          </motion.h1>
        </header>

        <div className="mt-8 flex flex-nowrap items-center gap-[clamp(8px,1.04vw,20px)] overflow-x-auto pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-[54px] md:justify-center 2xl:mt-[78px]">
          {cardData.map((service) => {
            const isSelected = selectedService === service.service;
            const label = service.service;
            const hasLongLabel = [
              "E-Commerce",
              "Website Design & Development",
              "Video Animation",
              "Maintenance",
            ].includes(label);

            return (
              <button
                key={service.service}
                type="button"
                onClick={() => setSelectedService(service.service)}
                aria-pressed={isSelected}
                className={[
                  "h-[clamp(34px,2.56vw,49px)] shrink-0 rounded-[9px] border text-[clamp(14px,1.05vw,20px)] font-medium leading-none transition-colors duration-200",
                  hasLongLabel
                    ? "px-[clamp(17px,1.25vw,24px)]"
                    : "px-[clamp(15px,1.1vw,21px)]",
                  isSelected
                    ? "border-[#FFD400] bg-[#18211D] text-[#FFD400]"
                    : "border-transparent bg-[#171E1B] text-[#696D6A] hover:border-[#4C8C74] hover:text-[#4C8C74]",
                ].join(" ")}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-[clamp(12px,1.04vw,20px)] md:grid-cols-2 xl:mt-[37px] xl:grid-cols-3 2xl:mt-[51px]">
          {selectedData?.data.map((card, index) => (
            <article
              key={selectedService + "-" + index}
              data-pricing-bg
              className="flex min-h-[502px] min-w-0 flex-col overflow-hidden rounded-[clamp(14px,1.04vw,20px)] bg-[#1F1F1F] bg-[url('/Home/Frame_161.svg')] bg-cover bg-center bg-no-repeat px-[clamp(26px,2vw,38px)] pt-[clamp(27px,2.1vw,40px)] pb-[clamp(26px,1.4vw,27px)] 2xl:min-h-0 2xl:aspect-[560/714]"
            >
              <h2 className="text-[clamp(15px,1.1vw,21px)] font-medium leading-[1.25] text-[#FFD400]">
                {card.title}
              </h2>

              <div className="mt-[clamp(20px,1.46vw,28px)] flex items-baseline gap-[clamp(8px,0.65vw,12px)] leading-none">
                <span className="text-[clamp(42px,3.35vw,64px)] font-semibold text-white">
                  {card.price}
                </span>
                <span className="text-[clamp(14px,1.05vw,20px)] text-[#4C8C74] line-through">
                  {card.discountedFrom}
                </span>
              </div>

              <p className="mt-[clamp(18px,1.46vw,28px)] text-[clamp(14px,0.94vw,18px)] leading-[1.4] text-[#999999]">
                Up to <span className="font-semibold text-[#4C8C74]">$50%</span> referral AAR
              </p>

              <div className="mt-[clamp(30px,2.3vw,44px)]">
                <h3 className="text-[clamp(14px,1.04vw,20px)] font-semibold leading-[1.25] text-[#F2ECE8]">
                  Includes:
                </h3>
                <PricingFeatureList
                  key={`${selectedService}-${index}`}
                  listId={`pricing-features-${selectedService.replace(/\W+/g, "-")}-${index}`}
                  features={card.includes}
                />
              </div>

              <a
                href="/contact"
                className="group mt-auto inline-flex h-[clamp(44px,3.3vw,63px)] w-[clamp(181px,13.5vw,258px)] max-w-full items-center justify-between rounded-full bg-[#4C8C74] pl-[clamp(24px,1.72vw,33px)] pr-[8px] text-[clamp(14px,0.94vw,18px)] font-normal text-white transition-colors duration-200 hover:bg-[#3E75A6]"
              >
                <span>Place Your Order</span>
                <span className="flex h-[clamp(30px,2.35vw,45px)] w-[clamp(30px,2.35vw,45px)] shrink-0 items-center justify-center rounded-full bg-black text-white">
                  <FiArrowUpRight
                    className="h-[58%] w-[58%] transition-transform duration-300 group-hover:rotate-45"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlan;
