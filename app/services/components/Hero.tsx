"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "@/lib/motion";
import HeroMobile from "@/components/HeroMobile";
import DeferredCloudVideo from "@/components/DeferredCloudVideo";

type HeroProps = {
  H: string;
};

const Hero = ({ H }: HeroProps) => {
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [isHeadingInView, setIsHeadingInView] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeadingInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Mobile View */}
      <div className="md:hidden">
        <HeroMobile H={H} />
      </div>

      {/* Desktop View */}
      <div
        className="relative hidden w-full overflow-hidden md:flex md:min-h-[50vh] md:items-end md:justify-center md:pt-24 lg:min-h-[60vh] lg:pt-32"
        data-hero-bg-about
      >
      <Image
        src="/About/About Hero BG.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Clouds Video Overlay */}
      <DeferredCloudVideo
        className="hero-video-overlay"
        style={{ mixBlendMode: "overlay", filter: "brightness(2) contrast(1.1)" }}
      />

      {/* Content Wrapper */}
      <div
        ref={headingRef}
        className="relative z-10 flex w-full flex-col items-center justify-end px-4 pb-8 lg:pb-10"
      >
        {/* ThemeToggle: Stacked above text on small screens, top-right on medium+ */}
        {/* <div className="self-end mb-3 md:mb-0 md:absolute md:top-3 md:right-4 lg:top-4 lg:right-6 translate-y-20">
          <ThemeToggle />
        </div> */}

        {/* Heading from props */}
        <motion.h2
          className="text-center text-6xl font-medium leading-tight text-white uppercase md:text-7xl lg:text-[120px]"
          initial={{ opacity: 0, y: 10 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
        >
          {H}
        </motion.h2>
      </div>
    </div>
    </>
  );
};

export default Hero;
