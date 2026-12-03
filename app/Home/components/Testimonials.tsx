"use client";

import React from "react";
import { motion } from "@/lib/motion";
import { FaStar } from "react-icons/fa";
import Image from "next/image";

type CardData = {
  review: string;
  image: string;
  name: string;
};

const TESTIMONIALS: CardData[] = [
  {
    image: "/Home/testimonials/sophie.jpg",
    name: "Sophie Bennett",
    review:
      "Aussie Digital Studios rebuilt our website and finally made it feel like a business asset instead of a brochure. Leads started coming in within weeks.",
  },
  {
    image: "/Home/testimonials/liam.jpg",
    name: "Liam Carter",
    review:
      "Their team understood our brand surprisingly fast. The new site looks sharper, loads faster, and gives our customers far more confidence.",
  },
  {
    image: "/Home/testimonials/mia.jpg",
    name: "Mia Thompson",
    review:
      "We needed clear messaging, stronger design, and better conversions. They delivered all three and made the process easy from start to finish.",
  },
  {
    image: "/Home/testimonials/noah.jpg",
    name: "Noah Edwards",
    review:
      "What stood out most was the strategy behind the design. Everything had a reason, and the final result feels premium without losing clarity.",
  },
  {
    image: "/Home/testimonials/chloe.jpg",
    name: "Chloe Harris",
    review:
      "Our old website looked dated and did nothing for sales. The new one feels polished, trustworthy, and much better aligned with our audience.",
  },
  {
    image: "/Home/testimonials/ethan.jpg",
    name: "Ethan Walker",
    review:
      "Communication was excellent, turnaround was fast, and the quality was genuinely impressive. We have already booked them for our next phase.",
  },
  {
    image: "/Home/testimonials/isla.jpg",
    name: "Isla Morgan",
    review:
      "They helped us simplify our offer and present it in a way customers actually understand. The difference in engagement has been massive.",
  },
  {
    image: "/Home/testimonials/jack.jpg",
    name: "Jack Foster",
    review:
      "From branding to layout to small UX details, everything felt considered. The site now looks like the level of company we want to be seen as.",
  },
];

const Testimonials = () => {
  const [isPaused, setIsPaused] = React.useState(false);
  const [repeatCount, setRepeatCount] = React.useState(4);
  const [groupWidth, setGroupWidth] = React.useState(0);
  const headingRef = React.useRef<HTMLDivElement | null>(null);
  const marqueeContainerRef = React.useRef<HTMLDivElement | null>(null);
  const measureGroupRef = React.useRef<HTMLDivElement | null>(null);
  const [isHeadingInView, setIsHeadingInView] = React.useState(false);
  const cardsData = TESTIMONIALS;

  const CreateCard = ({ card }: { card: CardData }) => (
    <article
      className="mx-[clamp(5px,0.52vw,10px)] flex aspect-[1.94/1] w-[clamp(268px,29.167vw,560px)] shrink-0 flex-col overflow-hidden rounded-[clamp(12px,1.04vw,20px)] border border-[#292929] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat px-[clamp(16px,2.08vw,40px)] pb-[clamp(16px,2.08vw,40px)] pt-[clamp(14px,1.72vw,33px)] text-white"
      data-testimonial-card
    >
      <div className="flex items-center gap-[clamp(3px,0.31vw,6px)] text-[#FFD400]" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, index) => (
          <FaStar
            key={index}
            aria-hidden="true"
            className="h-[clamp(14px,1.46vw,28px)] w-[clamp(14px,1.46vw,28px)]"
          />
        ))}
      </div>
      <p className="mt-[clamp(10px,1.46vw,28px)] text-[clamp(9px,0.94vw,18px)] leading-[1.4] text-[#AAAAAA]">
        {card.review}
      </p>
      <div className="mt-auto flex items-center gap-[clamp(10px,1.04vw,20px)] pt-[clamp(12px,1.25vw,24px)]">
        <Image
          width={60}
          height={60}
          loading="eager"
          className="h-[clamp(28px,3.125vw,60px)] w-[clamp(28px,3.125vw,60px)] shrink-0 rounded-full object-cover"
          src={card.image}
          alt={card.name}
        />
        <p className="text-[clamp(10px,0.94vw,18px)] font-medium text-[#417AB8]">
          {card.name}
        </p>
      </div>
    </article>
  );

  const renderCardGroup = (groupKey: string) => (
    <div key={groupKey} className="flex w-max shrink-0 items-stretch">
      {cardsData.map((card, index) => (
        <CreateCard key={`${groupKey}-${card.name}-${index}`} card={card} />
      ))}
    </div>
  );

  React.useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeadingInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    const updateMarqueeMetrics = () => {
      const containerWidth = marqueeContainerRef.current?.offsetWidth ?? 0;
      const singleGroupWidth = measureGroupRef.current?.scrollWidth ?? 0;

      if (!containerWidth || !singleGroupWidth) {
        return;
      }

      setGroupWidth(singleGroupWidth);

      const requiredCopies = Math.max(
        3,
        Math.ceil((containerWidth * 2) / singleGroupWidth) + 2,
      );

      setRepeatCount((current) =>
        current === requiredCopies ? current : requiredCopies,
      );
    };

    updateMarqueeMetrics();

    const resizeObserver = new ResizeObserver(updateMarqueeMetrics);

    if (marqueeContainerRef.current) {
      resizeObserver.observe(marqueeContainerRef.current);
    }

    if (measureGroupRef.current) {
      resizeObserver.observe(measureGroupRef.current);
    }

    window.addEventListener("resize", updateMarqueeMetrics);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateMarqueeMetrics);
    };
  }, [cardsData]);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden pb-[clamp(42px,3.125vw,60px)] pt-[clamp(27px,2.4vw,46px)]"
    >
      <div ref={headingRef} className="flex flex-col items-center px-4">
        <motion.p
          className="text-center text-[clamp(12px,0.94vw,18px)] font-semibold leading-[1.2] text-[#4C8C74]"
          initial={{ opacity: 0, y: 8 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.6 }}
        >
          Testimonial
        </motion.p>
        <motion.h2
          id="testimonials-heading"
          className="mt-[clamp(6px,0.42vw,8px)] text-center text-[clamp(24px,2.5vw,48px)] font-semibold leading-[1.2] text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          What Client Say About us
        </motion.h2>
      </div>
      <style>{`
            @keyframes marqueeLeft {
                0% { transform: translate3d(0, 0, 0); }
                100% { transform: translate3d(calc(-1 * var(--marquee-distance, 0px)), 0, 0); }
                }

            @keyframes marqueeRight {
                0% { transform: translate3d(calc(-1 * var(--marquee-distance, 0px)), 0, 0); }
                100% { transform: translate3d(0, 0, 0); }
            }

            .marquee-track {
                display: flex;
                width: max-content;
                will-change: transform;
            }

            .marquee-left {
                animation: marqueeLeft 28s linear infinite;
            }

            .marquee-right {
                animation: marqueeRight 28s linear infinite;
            }

            .marquee-track.paused {
                animation-play-state: paused;
            }
        `}</style>

      {/* observe headings and trigger animation when visible (handled in hook above) */}

      <div className="absolute -z-10 invisible overflow-hidden pointer-events-none">
        <div ref={measureGroupRef}>{renderCardGroup("measure")}</div>
      </div>

      <div
        ref={marqueeContainerRef}
        className="marquee-row relative mx-auto mt-[clamp(28px,3.1vw,59px)] w-full overflow-hidden lg:mt-[clamp(33px,3.55vw,68px)]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`marquee-track marquee-left transform-gpu ${isPaused ? "paused" : ""}`}
          style={
            {
              "--marquee-distance": `${groupWidth}px`,
            } as React.CSSProperties
          }
        >
          {Array.from({ length: repeatCount }, (_, index) =>
            renderCardGroup(`top-${index}`),
          )}
        </div>
      </div>

      <div
        className="marquee-row relative mx-auto mt-[clamp(14px,1.78vw,30px)] w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`marquee-track marquee-right transform-gpu ${isPaused ? "paused" : ""}`}
          style={
            {
              "--marquee-distance": `${groupWidth}px`,
            } as React.CSSProperties
          }
        >
          {Array.from({ length: repeatCount }, (_, index) =>
            renderCardGroup(`bottom-${index}`),
          )}
        </div>
      </div>
    </section>
  );
};

export { Testimonials };
