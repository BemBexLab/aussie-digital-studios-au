"use client";

import { useState } from "react";
import { FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    question: "What Services Does Aussie Digital Studios Offer?",
    answer:
      "We work with Australian businesses on website design and development, branding, search engine optimisation, digital marketing, and ongoing support. We start by understanding your goals and customers, then recommend the right scope for your project. You’ll have a clear point of contact throughout, and we can tailor the work to your platform, timeline, and budget.",
  },
  {
    question: "How Long Does A Website Project Take?",
    answer:
      "Timing depends on the size of the website, the features it needs, and how quickly content and feedback are ready. After we understand your requirements, we’ll outline a practical timeline with clear milestones before work begins.",
  },
  {
    question: "Do You Work With Businesses Across Australia?",
    answer:
      "Yes. We work with businesses across Australia and can collaborate remotely from discovery through launch. You’ll have regular updates and a direct point of contact, with meeting times arranged to suit your location.",
  },
  {
    question: "Can You Improve My Existing Website And Search Rankings?",
    answer:
      "Yes. We can review your current website, identify opportunities to improve its design, usability, performance, and search visibility, then recommend a clear set of next steps. The work can focus on a few priority updates or a broader rebuild.",
  },
  {
    question: "How Much Does A Website Or Digital Project Cost?",
    answer:
      "The cost depends on the work involved, the features you need, and your goals. We’ll discuss your requirements first and provide a clear proposal so you can see what’s included and choose an approach that fits your business.",
  },
  {
    question: "What Support Is Available After Launch?",
    answer:
      "We can continue helping after launch with website updates, maintenance, troubleshooting, and ongoing digital marketing. Support is shaped around your needs, so you can get help with specific changes or plan ongoing improvements.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative isolate w-full overflow-hidden bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(76,140,116,0.12),transparent_75%),#111111] px-0 pb-[clamp(18px,1.6vw,30px)] pt-[clamp(18px,calc(3.43vw_-_9.5px),56px)] text-white"
    >
      <header className="relative -translate-x-[1.6vw] flex flex-col items-center text-center">
        <p className="text-[clamp(10px,1.05vw,20px)] font-medium leading-[1.2] text-[#4C8C74]">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-[clamp(8px,1vw,19px)] text-[clamp(24px,2.75vw,54px)] font-semibold leading-[1.15] tracking-[-0.025em] text-white"
        >
          Your Questions, Answered
        </h2>
      </header>

      <div className="mx-auto mt-[clamp(27px,3.15vw,60px)] flex w-[80%] max-w-[1520px] -translate-x-[1.6vw] flex-col gap-[clamp(8px,1.04vw,20px)]">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;

          return (
            <article
              key={faq.question}
              className={`overflow-hidden rounded-[clamp(10px,1.04vw,20px)] border border-white/[0.025] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat transition-[min-height] duration-300 ${
                isOpen
                  ? "min-h-[clamp(97px,10.45vw,200px)]"
                  : "min-h-[clamp(40px,4.38vw,84px)]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full items-center justify-between gap-4 px-[clamp(18px,1.875vw,36px)] py-[clamp(9px,0.94vw,18px)] text-left ${
                  isOpen
                    ? "min-h-[clamp(40px,4vw,76px)]"
                    : "min-h-[clamp(40px,4.38vw,84px)]"
                }`}
              >
                <span className="text-[clamp(11px,1.2vw,23px)] font-medium leading-[1.25] text-[#4C8C74]">
                  {faq.question}
                </span>
                <FiChevronUp
                  aria-hidden="true"
                  className="h-[clamp(14px,1.25vw,24px)] w-[clamp(14px,1.25vw,24px)] shrink-0 text-[#4C8C74]"
                />
              </button>

              <div
                id={answerId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-[clamp(18px,1.875vw,36px)] pb-[clamp(16px,1.56vw,30px)] text-[clamp(10px,1.04vw,20px)] leading-[1.3] min-[1024px]:leading-[1.55] text-[#AAAAAA]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
