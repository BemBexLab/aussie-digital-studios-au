"use client";

import { useEffect, useRef, useState } from "react";

const openingText = "Built for Australian businesses";
const highlightedText =
  "tired of investing in websites that look good but fail to deliver results.";
const closingText = "We combine web design, development, SEO, digital marketing, and branding into one cohesive strategy, aligned with your business goals from day one.";

export default function AboutUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  let characterIndex = 0;
  const renderAnimatedText = (text: string, highlight = false) =>
    text.split("").map((character) => {
      const currentIndex = characterIndex++;
      return (
        <span
          key={`${highlight ? "highlight" : "copy"}-${currentIndex}`}
          className={
            isInView
              ? highlight
                ? "about-us-highlight"
                : "about-us-copy"
              : ""
          }
          style={{
            color: isInView ? undefined : "#989998",
            animationDelay: isInView ? `${currentIndex * 0.05}s` : "0s",
          }}
        >
          {character}
        </span>
      );
    });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-us-heading"
      className="w-full pt-[clamp(48px,3.61vw,69px)] pb-[clamp(48px,3.71vw,71px)]"
    >
      <style>{`
        @keyframes aboutUsColorShift {
          from { color: #989998; }
          to { color: #f4f4f4; }
        }
        @keyframes aboutUsHighlightShift {
          from { color: #989998; }
          to { color: #ffb900; }
        }
        .about-us-copy {
          animation: aboutUsColorShift 0.6s ease-out forwards;
        }
        .about-us-highlight {
          animation: aboutUsHighlightShift 0.6s ease-out forwards;
        }
      `}</style>

      <div className="mx-auto grid w-[90%] max-w-[1716px] grid-cols-1 gap-5 min-[900px]:grid-cols-[25.35%_74.65%] min-[900px]:gap-0">
        <p className="text-[clamp(18px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74]">
          About Us
        </p>

        <h2
          id="about-us-heading"
          className="max-w-full text-[clamp(30px,2.72vw,52px)] font-semibold leading-[1.2] tracking-[-0.02em]"
        >
          {renderAnimatedText(openingText)}
          {renderAnimatedText(` ${highlightedText}`, true)}
          {renderAnimatedText(` ${closingText}`)}
        </h2>
      </div>
    </section>
  );
}
