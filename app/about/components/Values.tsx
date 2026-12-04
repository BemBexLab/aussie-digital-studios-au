"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiBarChart2, FiLayers, FiTrendingUp, FiUsers } from "react-icons/fi";
import { motion } from "@/lib/motion";
import { useThemeMode } from "@/lib/useThemeMode";

const values = [
  {
    title: "Creativity",
    description:
      "Every work is research-based, and bringing success helps to stand out as we build authority, influence, and dominance.",
    icon: FiLayers,
  },
  {
    title: "Reliability",
    description:
      "Our services are based on consistency, transparency, and measurable results.",
    icon: FiUsers,
  },
  {
    title: "Australian Expertise",
    description:
      "Proudly Australian, we bring a local understanding with a global standard of execution.",
    icon: FiTrendingUp,
    framed: true,
  },
  {
    title: "Long-Term Growth",
    description:
      "Our approach is simple: calculated strategies, precise execution, and results that focus on building lasting partnerships and scalable strategies that grow with your brand.",
    icon: FiBarChart2,
    framed: true,
  },
];

const ValueCard = ({
  title,
  description,
  icon: Icon,
  framed = false,
  isLight,
}: {
  title: string;
  description: string;
  icon: typeof FiLayers;
  framed?: boolean;
  isLight: boolean;
}) => (
  <article
    className={`flex h-[clamp(180px,12.6vw,242px)] flex-col overflow-hidden rounded-[clamp(12px,1.04vw,20px)] bg-cover bg-center bg-no-repeat px-[clamp(20px,1.9vw,36px)] pt-[clamp(24px,2.2vw,42px)] ${
      isLight ? "bg-[#eeeeee]" : "bg-[#1F1F1F]"
    }`}
    style={{
      backgroundImage: isLight
        ? "url('/About/Frame_163_Light.svg')"
        : "url('/About/values_card_dark.webp')",
    }}
  >
    <span
      aria-hidden="true"
      className={`grid h-[clamp(32px,2.3vw,44px)] w-[clamp(32px,2.3vw,44px)] place-items-center ${
        framed
          ? `rounded-[9px] border ${isLight ? "border-[#417AB8]" : "border-[#4C8C74]"}`
          : ""
      }`}
    >
      <Icon
        className={`${framed ? "h-[58%] w-[58%]" : "h-full w-full"} stroke-[1.5] ${
          isLight ? "text-[#417AB8]" : "text-[#4C8C74]"
        }`}
      />
    </span>
    <h3
      className={`mt-[clamp(22px,1.8vw,34px)] text-[clamp(16px,1.25vw,24px)] font-medium leading-[1.2] ${
        isLight ? "text-[#417AB8]" : "text-[#FFB900]"
      }`}
    >
      {title}
    </h3>
    <p
      className={`mt-[clamp(5px,0.42vw,8px)] min-h-0 max-w-[390px] flex-1 overflow-y-auto pr-1 text-[clamp(16px,0.94vw,18px)] leading-[1.35] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        isLight ? "text-[#595959]" : "text-[#AAAAAA]"
      }`}
    >
      {description}
    </p>
  </article>
);

const Values = () => {
  const { isLightMode: isLight } = useThemeMode();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const sectionBackground = isLight
    ? "#ffffff"
    : "radial-gradient(54% 92% at 100% 38%, rgba(30, 78, 63, .12), transparent 76%), #111111";

  return (
    <section
      aria-labelledby="about-values-heading"
      className="w-full px-[5%] py-[clamp(40px,2.85vw,55px)]"
      style={{ background: sectionBackground }}
    >
      <div
        ref={sectionRef}
        className="mx-auto grid w-full max-w-[1720px] grid-cols-1 gap-10 xl:grid-cols-[1.16fr_1fr] xl:gap-[clamp(50px,10.5vw,200px)]"
      >
        <div className="min-w-0 xl:pt-[clamp(30px,3.5vw,67px)]">
          <motion.p
            className={`mb-[clamp(8px,0.65vw,12px)] text-[clamp(18px,1.4vw,27px)] font-medium leading-[1.2] ${
              isLight ? "text-[#417AB8]" : "text-[#4C8C74]"
            }`}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.6 }}
          >
            Our Values
          </motion.p>

          <motion.h2
            id="about-values-heading"
            className={`text-[clamp(34px,2.6vw,50px)] font-semibold leading-[1.2] ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Our Core Values
          </motion.h2>

          <motion.div
            className="mt-[clamp(27px,2.15vw,41px)] flex flex-col gap-[clamp(18px,1.5vw,29px)]"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <div className="grid w-full grid-cols-2 gap-[clamp(16px,1.3vw,25px)] xl:w-[87%]">
              {values.slice(0, 2).map((value) => (
                <ValueCard key={value.title} {...value} isLight={isLight} />
              ))}
            </div>
            <div className="grid w-full grid-cols-2 gap-[clamp(18px,1.5vw,29px)]">
              {values.slice(2).map((value) => (
                <ValueCard key={value.title} {...value} isLight={isLight} />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto aspect-[1.2/1] w-full max-w-[720px] overflow-hidden rounded-[clamp(16px,1.04vw,20px)] xl:my-0 xl:aspect-[0.89/1] xl:max-w-none"
          initial={{ opacity: 0, x: 18 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Image
            src="/About/Rectangle 43.webp"
            alt="People working together in a bright modern office"
            fill
            sizes="(min-width: 1280px) 37vw, (min-width: 768px) 80vw, 90vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Values;
