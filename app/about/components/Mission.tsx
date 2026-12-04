"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";

const missionImages = [
  {
    src: "/About/Rectangle_44.webp",
    alt: "A team collaborating around a laptop",
    stagger: "translate-y-[32%]",
  },
  {
    src: "/About/Rectangle_45.webp",
    alt: "A designer reviewing work at a laptop",
    stagger: "",
  },
  {
    src: "/About/Rectangle_46.webp",
    alt: "Colleagues discussing a project in an office",
    stagger: "translate-y-[37%]",
  },
];

const Mission = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isContentInView, setIsContentInView] = useState(false);

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsContentInView(true);
        observer.unobserve(entry.target);
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="our-mission-heading"
      className="w-full overflow-hidden px-[5%] py-[clamp(48px,3.55vw,68px)]"
      style={{
        background:
          "radial-gradient(54% 92% at 100% 90%, rgba(30, 78, 63, .12), transparent 76%), #111111",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1720px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-[8.4%]">
        <div className="relative mx-auto aspect-[1.95/1] w-full max-w-[980px] lg:mx-0">
          <div className="grid h-full grid-cols-3 gap-[3.5%]">
            {missionImages.map((image) => (
              <div
                key={image.src}
                className={`relative aspect-[0.83/1] w-full overflow-hidden rounded-[clamp(12px,1.04vw,20px)] ${image.stagger}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1023px) 28vw, 17vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div
          ref={contentRef}
          className="flex min-w-0 flex-col justify-center text-center lg:text-left"
        >
          <motion.h2
            id="our-mission-heading"
            className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.2] text-[#F4F7F5]"
            initial={{ opacity: 0, y: 10 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6 }}
          >
            Our Mission
          </motion.h2>
          <motion.p
            className="mt-[clamp(12px,0.8vw,16px)] max-w-[650px] text-[clamp(16px,1vw,19px)] leading-[1.5] text-[#AAAAAA]"
            data-text-sm-light
            initial={{ opacity: 0, y: 8 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Our mission is to help businesses grow through strategic digital
            marketing and website development, using proven practices across
            SEO, content strategy, and performance marketing, and much more, to
            build strong, recognizable brands.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Mission;
