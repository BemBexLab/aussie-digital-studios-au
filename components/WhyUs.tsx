"use client";

import Image from "next/image";
import { useState } from "react";

const reasons = [
  {
    title: "Local Australian team",
    description:
      "You work with people in your timezone who understand Australian customers and search behaviour.",
  },
  {
    title: "Honest reporting",
    description:
      "Clear updates show what is working, what we are improving and where your investment goes.",
  },
  {
    title: "No lock-in contracts",
    description:
      "Stay because the work is delivering value, with straightforward terms and no long-term lock-in.",
  },
  {
    title: "Support after launch",
    description:
      "We stay available after launch to answer questions, make improvements and keep things running smoothly.",
  },
];

export default function WhyUs() {
  const [activeReason, setActiveReason] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="why-us-heading"
      className="w-full bg-[#111111] pt-[clamp(60px,4vw,76px)] pb-[clamp(60px,5vw,96px)]"
      style={{
        background:
          "radial-gradient(55% 100% at 100% 18%, rgba(82, 62, 25, .12), transparent 72%), radial-gradient(44% 95% at 0% 88%, rgba(26, 78, 63, .08), transparent 74%), #111111",
      }}
    >
      <div className="mx-auto grid w-[90%] max-w-[1720px] grid-cols-1 items-center gap-10 min-[900px]:grid-cols-[0.826fr_1fr] min-[900px]:gap-[9.4%]">
        <div className="relative aspect-[1.28/1] w-full overflow-hidden rounded-[clamp(12px,1.04vw,20px)] bg-[#1F1F1F]">
          <Image
            src="/Home/Rectangle_33.webp"
            alt="Laptop displaying a website design"
            fill
            priority
            sizes="(max-width: 899px) 90vw, (max-width: 1910px) 41vw, 705px"
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center">
          <header className="mb-[clamp(22px,1.4vw,28px)] min-[1600px]:mb-[calc(1.4vw_+_9px)]">
            <p className="mb-[clamp(6px,0.62vw,12px)] text-[clamp(18px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74]">
              WHY US
            </p>
            <h2
              id="why-us-heading"
              className="text-[clamp(30px,2.5vw,48px)] font-semibold leading-[1.15] text-white"
            >
              Why businesses stay with us
            </h2>
          </header>

          <div className="flex flex-col gap-[clamp(12px,1.04vw,20px)]">
            {reasons.map((reason, index) => {
              const isActive = activeReason === index;
              const panelId = `why-us-panel-${index}`;

              return (
                <button
                  key={reason.title}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() =>
                    setActiveReason(isActive ? null : index)
                  }
                  className={`flex w-full items-center gap-[clamp(14px,1.15vw,22px)] rounded-[clamp(12px,1.04vw,20px)] bg-[#1F1F1F] px-[clamp(24px,2.08vw,40px)] text-left transition-colors duration-200 ${
                    isActive
                      ? "min-h-[clamp(78px,6.44vw,123px)]"
                      : "min-h-[clamp(48px,4.03vw,77px)]"
                  }`}
                >
                  <span className="flex h-[clamp(20px,1.56vw,30px)] w-[clamp(20px,1.56vw,30px)] shrink-0 items-center justify-center">
                    <Image
                      src="/Group%2025.svg"
                      alt=""
                      width={30}
                      height={31}
                      className="h-full w-full object-contain"
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={`block leading-[1.2] ${
                        isActive
                          ? "text-[clamp(12px,1.04vw,20px)] font-medium text-[#FFB900]"
                          : "text-[clamp(12px,0.94vw,18px)] font-normal text-white"
                      }`}
                    >
                      {reason.title}
                    </span>
                    <span
                      id={panelId}
                      className={`block max-w-[clamp(415px,32.7vw,625px)] text-[clamp(12px,0.94vw,18px)] leading-[1.4] text-[#AAAAAA] ${
                        isActive
                          ? "mt-[clamp(3px,0.52vw,10px)]"
                          : "hidden"
                      }`}
                    >
                      {reason.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
