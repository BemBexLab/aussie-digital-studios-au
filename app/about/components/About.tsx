"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import Image from "next/image";
import { useThemeMode } from "@/lib/useThemeMode";

const ABOUT_STATS = [
  { value: 596, label: "Happy Customers", suffix: "+" },
  { value: 1890, label: "Issues Solved", suffix: "+" },
  { value: 250, label: "Finished Projects", suffix: "" },
];

const About = () => {
  const { isLightMode: isLight } = useThemeMode();
  const headerRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [isHeaderInView, setIsHeaderInView] = useState(false);
  const [isBodyInView, setIsBodyInView] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0]);
  const [hasCounted, setHasCounted] = useState(false);

  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeaderInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = bodyRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsBodyInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = statsRef.current;
    if (!element || hasCounted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1600;

        ABOUT_STATS.forEach((stat, index) => {
          const start = performance.now();
          const animateCount = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            const current = Math.round(stat.value * eased);

            setCounts((previous) => {
              const next = [...previous];
              next[index] = current;
              return next;
            });

            if (progress < 1) requestAnimationFrame(animateCount);
          };

          requestAnimationFrame(animateCount);
        });

        setHasCounted(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasCounted]);

  return (
    <section
      className="relative w-full px-[5%] pb-[clamp(16px,1.25vw,24px)] pt-[clamp(56px,4.2vw,80px)]"
      style={{ background: "var(--background)" }}
    >
      <div className="mx-auto max-w-[1720px]">
        <div className="mb-[clamp(28px,2.3vw,44px)] grid grid-cols-1 gap-6 md:grid-cols-[0.86fr_1fr] md:items-start md:gap-[clamp(32px,3.1vw,60px)]">
          <div ref={headerRef} className="pt-0 md:pt-[clamp(14px,1vw,19px)]">
            <motion.p
              className="mb-[clamp(10px,0.75vw,14px)] text-[clamp(16px,1.4vw,27px)] font-medium leading-[1.15] text-[#4C8C74]"
              initial={{ opacity: 0, y: 8 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.6 }}
            >
              About Us
            </motion.p>
            <motion.h2
              className="text-[clamp(34px,2.6vw,50px)] font-semibold leading-[1.12] text-white"
              initial={{ opacity: 0, y: 10 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              Our Story
            </motion.h2>
          </div>

          <div ref={bodyRef} className="max-w-none">
            <motion.p
              className="text-[clamp(13px,1.04vw,20px)] leading-[1.4] text-[#AAAAAA]"
              data-text-sm-light
              initial={{ opacity: 0, y: 8 }}
              animate={isBodyInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.6, delay: 0.06 }}
            >
              Aussie Digital Studios was born from a passion for design and a love for helping
              businesses grow online. Based in Australia, we blend modern design, digital
              strategy, and creative thinking to build unique experiences that help brands
              stand out. We understand that each business is different, which is why we take a
              tailored approach to every project. Our goal is simple: deliver results that
              make a real difference.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-[clamp(14px,1vw,20px)] lg:grid-cols-[2.03fr_1fr]">
          <div className="relative aspect-[2.54/1] w-full overflow-hidden rounded-[16px]">
            <Image
              src="/About/Rectangle_42.webp"
              alt="A creative team collaborating around a table"
              fill
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="object-cover"
            />
          </div>

          <div
            className="min-h-[280px] w-full overflow-hidden rounded-[16px] bg-[#202423] lg:min-h-0"
            data-about-stat-card
            style={{
              backgroundImage:
                "url('/About/About_Section_img_02.webp'), linear-gradient(125deg, #202523, #19211f)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              ref={statsRef}
              className="flex h-full flex-col justify-center px-[clamp(24px,2.55vw,49px)] pb-[clamp(16px,1.65vw,32px)] pt-[clamp(24px,1.7vw,33px)]"
            >
              {ABOUT_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={index < ABOUT_STATS.length - 1 ? "mb-[clamp(14px,1.3vw,25px)] border-b border-white/[0.12] pb-[clamp(12px,0.95vw,18px)]" : ""}
                >
                  <h3
                    className="text-[clamp(38px,3.2vw,62px)] font-medium leading-[1.02]"
                    style={{ color: isLight ? "#417AB8" : "#F5B900" }}
                  >
                    {counts[index].toLocaleString()}{stat.suffix}
                  </h3>
                  <p className="mt-[clamp(3px,0.35vw,7px)] text-[clamp(12px,1.04vw,20px)] leading-[1.3] text-[#AAAAAA]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
