"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";


const introduction =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.";

const closingParagraph =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy";

const services = [
  {
    label: "Web Design",
    category: "WEB DESIGN & DEVELOPMENT",
    title: "A website that works as hard as you do",
  },
  {
    label: "SEO",
    category: "SEO",
    title: "Get found by the people looking for you",
  },
  {
    label: "AEO & GEO",
    category: "AEO & GEO",
    title: "Be the answer your audience finds",
  },
  {
    label: "Paid Marketing",
    category: "PAID MARKETING",
    title: "Make every click work harder",
  },
  {
    label: "Branding",
    category: "BRANDING",
    title: "Give your business a brand people remember",
  },
  {
    label: "Content Marketing",
    category: "CONTENT MARKETING",
    title: "Create content that keeps people coming back",
  },
] as const;

const OurDigitalServices = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const service = services[activeTab];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#111111] text-white"
      data-our-digital-services
      style={{
        minHeight: "clamp(586px, 63vw, 1210px)",
        paddingTop: "clamp(100px, 9.74vw, 187px)",
        paddingBottom: "24px",
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/Geometric_Shape_Silver.webp"
          alt=""
          width={300}
          height={390}
          priority={false}
          className="absolute opacity-70"
          style={{
            width: "clamp(166px, 18.75vw, 360px)",
            height: "clamp(198px, 20.3125vw, 390px)",
            top: "clamp(-132px, -6.875vw, -69px)",
            right: "-12px",
            objectFit: "fill",
            transform: "scaleX(-1)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <p
          className="font-medium text-[#4C8C74]"
          style={{
            fontSize: "clamp(13px, 1.458vw, 28px)",
            lineHeight: 1.2,
            marginBottom: "clamp(5px, 0.625vw, 12px)",
          }}
        >
          Our Digital Services
        </p>
        <h2
          className="font-semibold text-white"
          style={{
            fontSize: "clamp(22px, 2.604vw, 50px)",
            lineHeight: 1.2,
            marginBottom: "clamp(27px, 3.073vw, 59px)",
          }}
        >
          Everything You Need to Grow Online
        </h2>

        <div
          className="flex w-full flex-wrap items-center justify-center"
          role="tablist"
          aria-label="Digital services"
          style={{ gap: "clamp(10px, 1.094vw, 21px)" }}
        >
          {services.map((item, index) => {
            const isActive = activeTab === index;

            return (
              <button
                key={item.label}
                id={`digital-service-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="digital-service-panel"
                onClick={() => setActiveTab(index)}
                className={`rounded-full border border-[#4C8C74] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C8C74] ${
                  isActive
                    ? "bg-[#4C8C74] text-white"
                    : "bg-transparent text-[#4C8C74] hover:bg-[#4C8C74]/10"
                }`}
                style={{
                  fontSize: "clamp(9px, 1.042vw, 20px)",
                  lineHeight: 1.2,
                  padding: "clamp(3px, 0.521vw, 10px) clamp(16px, 1.823vw, 35px)",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative z-10 mx-auto mt-[5.625vw] grid w-[min(1716px,calc(90vw+4px))] grid-cols-1 md:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)]"
        style={{
          marginTop: "clamp(45px, calc(5.8vw - 8px), 103px)",
          columnGap: "clamp(110px, calc(15.57vw - 22px), 277px)",
        }}
      >
        <div
          id="digital-service-panel"
          role="tabpanel"
          aria-labelledby={`digital-service-tab-${activeTab}`}
          className="min-w-0"
        >
          <p
            className="font-medium uppercase text-[#4C8C74]"
            style={{
              fontSize: "clamp(13px, 1.354vw, 26px)",
              lineHeight: 1.2,
            }}
          >
            {service.category}
          </p>
          <h3
            className="font-semibold text-white"
            style={{
              fontSize: "clamp(23px, 2.5vw, 48px)",
              lineHeight: 1.3,
              marginTop: "clamp(4px, 0.42vw, 8px)",
              maxWidth: "clamp(350px, 39vw, 750px)",
            }}
          >
            {service.title}
          </h3>
          <div
            className="text-[#AAAAAA]"
            style={{
              fontSize: "clamp(10px, 1.042vw, 20px)",
              lineHeight: "clamp(14.8px, 1.563vw, 30px)",
              marginTop: "clamp(7px, calc(2.3vw - 10.3px), 34px)",
            }}
          >
            <p style={{ marginBottom: "clamp(8px, calc(2.24vw - 12px), 31px)" }}>
              {introduction}
            </p>
            <p>{closingParagraph}</p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/contact")}
            className="group inline-flex items-center rounded-full bg-[#4C8C74] font-medium text-white transition-colors hover:bg-[#3B73A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C8C74]"
            style={{
              height: "clamp(29px, 3.23vw, 62px)",
              gap: "clamp(10px, 1.042vw, 20px)",
              marginTop: "clamp(14px, calc(1.92vw - 6.9px), 30px)",
              paddingLeft: "clamp(16px, 1.667vw, 32px)",
              paddingRight: "clamp(3px, 0.313vw, 6px)",
              fontSize: "clamp(9px, 1.042vw, 20px)",
            }}
          >
            <span>Get Started</span>
            <span
              className="flex shrink-0 items-center justify-center rounded-full bg-black text-white"
              style={{
                width: "clamp(22px, 2.396vw, 46px)",
                height: "clamp(22px, 2.396vw, 46px)",
              }}
            >
              <FiArrowUpRight
                className="transition-transform duration-200 group-hover:rotate-45"
                style={{
                  width: "clamp(12px, 1.146vw, 22px)",
                  height: "clamp(12px, 1.146vw, 22px)",
                }}
              />
            </span>
          </button>
        </div>

        <div
          className="flex items-start justify-end"
          style={{
            marginTop: "clamp(41px, 4.48vw, 86px)",
          }}
        >
          <Image
            src="/download%201.svg"
            alt="A preview of a digital service dashboard"
            width={621}
            height={507}
            className="h-auto max-w-full md:max-w-none"
            style={{ width: "clamp(290px, 32.344vw, 621px)" }}
          />
        </div>
      </div>
    </section>
  );
};

export default OurDigitalServices;
