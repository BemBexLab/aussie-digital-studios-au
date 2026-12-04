"use client";

import { useThemeMode } from "@/lib/useThemeMode";

const journeyMilestones = [
  { year: "2015", title: "Where It All Began" },
  { year: "2024", title: "Expanding Our Expertise" },
  { year: "2026", title: "Embracing the Future" },
];

const description =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's";

export default function OurJourney() {
  const { isLightMode } = useThemeMode();

  return (
    <section
      aria-labelledby="our-journey-heading"
      className="w-full pt-[clamp(42px,2.9vw,56px)] pb-11 2xl:pb-7"
      style={{
        background: isLightMode
          ? "#ffffff"
          : "radial-gradient(46% 120% at 100% 0%, rgba(28, 83, 66, .19), transparent 74%), linear-gradient(180deg, transparent 0px, rgba(17, 17, 17, .82) 150px, #111111 230px)",
      }}
    >
      <div className="mx-auto w-[75%] max-w-[1430px] max-[639px]:w-[90%]">
        <header className="mb-[clamp(28px,2vw,38px)] text-center 2xl:-translate-y-1 2xl:mb-[41px]">
          <p
            className={`mb-[clamp(8px,0.85vw,16px)] text-[clamp(18px,1.4vw,27px)] font-medium leading-[1.2] 2xl:mb-[14px] ${
              isLightMode ? "text-[#417AB8]" : "text-[#4C8C74]"
            }`}
          >
            Our Journey
          </p>
          <h2
            id="our-journey-heading"
            className={`text-[clamp(34px,2.5vw,48px)] font-semibold leading-[1.2] ${
              isLightMode ? "text-[#111111]" : "text-white"
            }`}
          >
            How we got here
          </h2>
        </header>

        <ol className="grid grid-cols-1 gap-[clamp(12px,1.2vw,23px)] min-[640px]:grid-cols-3">
          {journeyMilestones.map((milestone) => (
            <li
              key={milestone.year}
              className={`relative flex aspect-[1.56/1] min-w-0 flex-col overflow-hidden rounded-[clamp(14px,1.04vw,20px)] bg-cover bg-center bg-no-repeat px-[clamp(24px,2.14vw,41px)] pt-[clamp(36px,2.9vw,56px)] ${
                isLightMode
                  ? "bg-[#eeeeee]"
                  : "bg-[#1F1F1F] text-white"
              }`}
              style={{
                backgroundImage: isLightMode
                  ? "url('/About/Frame_163_Light.svg')"
                  : "url('/Home/card_dark.svg')",
              }}
            >
              <span
                className={`mb-[clamp(18px,2.4vw,46px)] text-[clamp(20px,1.56vw,30px)] font-medium leading-none ${
                  isLightMode ? "text-[#417AB8]" : "text-[#4C8C74]"
                }`}
              >
                {milestone.year}
              </span>
              <h3
                className={`mb-[clamp(6px,0.55vw,11px)] text-[clamp(16px,1.25vw,24px)] font-medium leading-[1.2] ${
                  isLightMode ? "text-[#417AB8]" : "text-[#FFB900]"
                }`}
              >
                {milestone.title}
              </h3>
              <p
                className={`line-clamp-3 text-[clamp(12px,0.938vw,18px)] leading-[1.4] ${
                  isLightMode ? "text-[#595959]" : "text-[#AAAAAA]"
                }`}
              >
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
