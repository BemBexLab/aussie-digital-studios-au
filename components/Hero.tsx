"use client";

import React from "react";
import Image from "next/image";
import { motion } from "@/lib/motion";
import HeroMobile from "./HeroMobile";
import DeferredCloudVideo from "./DeferredCloudVideo";

type HeroProps = {
  H: string;
};

const Hero = ({ H }: HeroProps) => {
  const headingRef = React.useRef<HTMLDivElement | null>(null);
  const [isHeadingInView, setIsHeadingInView] = React.useState(false);

  React.useEffect(() => {
    const element = headingRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeadingInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="md:hidden">
        <HeroMobile H={H} />
      </div>

      <section
        className="relative hidden h-[100svh] min-h-[520px] w-full items-center justify-center overflow-hidden md:flex"
        data-hero-bg-about
        aria-label={H}
      >
        <Image
          src="/About/About Hero BG.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <DeferredCloudVideo
          className="hero-video-overlay"
          style={{
            mixBlendMode: "overlay",
            filter: "brightness(1.3) contrast(1.1)",
          }}
        />

        <div
          ref={headingRef}
          className="absolute inset-0 z-10 flex translate-y-[3vh] items-center justify-center px-4 text-center"
        >
          <motion.h1
            className="max-w-[95vw] text-[clamp(72px,8vw,154px)] font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={
              isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.7 }}
          >
            {H}
          </motion.h1>
        </div>
      </section>
    </>
  );
};

export default Hero;
