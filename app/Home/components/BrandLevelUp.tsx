"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import { motion } from "@/lib/motion";
import BrandLevelUpMobile from "./BrandLevelUpMobile";

export default function BrandLevelUp() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsInView(true);
        observer.unobserve(entry.target);
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <BrandLevelUpMobile />

      <section
        ref={sectionRef}
        aria-labelledby="brand-level-up-heading"
        className="relative hidden w-full overflow-hidden bg-[#151515] bg-cover bg-center pt-[clamp(24px,1.83vw,35px)] pb-[clamp(24px,1.72vw,33px)] text-white sm:block"
        data-brandlevelup-bg
        style={{
          background:
            "radial-gradient(48% 82% at 0% 82%, rgba(76, 140, 116, 0.2), transparent 72%), url('/Home/CTA.svg') center center / cover no-repeat",
        }}
      >
        <div className="mx-auto grid w-[90%] max-w-[1720px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.94fr_1fr] lg:gap-[clamp(32px,3.76vw,72px)]">
          <div className="flex w-full flex-col justify-center lg:translate-y-[2px]">
            <motion.h1
              id="brand-level-up-heading"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="text-[clamp(42px,4.18vw,80px)] font-bold leading-[1.25] tracking-[-0.005em] text-[#F4F7F5]"
            >
              Ready to <span className="text-[#FFD400]">level up</span>
              <br />
              your brand?
            </motion.h1>

            <p className="mt-7 text-[clamp(18px,1.62vw,31px)] leading-[1.3] text-[#E0E7E3] lg:mt-[clamp(28px,2.04vw,39px)]">
              Let’s create something modern, simple and effective.
            </p>

            <button
              type="button"
              onClick={() => router.push("/contact")}
              className="group mt-10 inline-flex h-[62px] w-[287px] max-w-full items-center justify-between rounded-full bg-[#4C8C74] pl-[33px] pr-[9px] text-[20px] font-normal text-[#EAF1ED] transition-colors duration-300 hover:bg-[#3F7FA0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] lg:mt-[clamp(30px,1.88vw,36px)] lg:translate-x-[2px] lg:-translate-y-[2px]"
            >
              <span>Book a Strategy Call</span>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#080F0C] text-white">
                <FiArrowUpRight
                  strokeWidth={1.5}
                  className="size-5 transition-transform duration-300 group-hover:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>

          <div className="relative aspect-[1.627/1] w-full overflow-hidden rounded-[20px] lg:translate-x-[1px]">
            <Image
              src="/Home/Rectangle_1905.webp"
              alt="A digital team reviewing a website design together"
              fill
              sizes="(max-width: 1023px) 90vw, 45vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="relative flex aspect-square w-[clamp(100px,9.95vw,190px)] items-center justify-center">
                <Image
                  src="/Ellipse%2020.svg"
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100px, 190px"
                  aria-hidden="true"
                  className="object-fill"
                />
                <FiPlay
                  className="relative z-10 ml-1 h-[33%] w-[33%] text-white"
                  strokeWidth={2}
                />
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
