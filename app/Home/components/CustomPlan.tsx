"use client";

import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import CustomPlanMobile from "./CustomPlanMobile";
import { useThemeMode } from "@/lib/useThemeMode";

type CustomPlanData = {
  heading?: React.ReactNode;
  body?: React.ReactNode;
  buttonText?: React.ReactNode;
  rightImageUrl?: string;
  rightImageAlt?: string;
  rightContent?: React.ReactNode;
  miniTagData?: React.ReactNode;
};

type CustomPlanProps = {
  data?: CustomPlanData;
};

const CustomPlan = ({ data }: CustomPlanProps) => {
  const { isDarkMode } = useThemeMode();
  const [hasBodyOverflow, setHasBodyOverflow] = useState(false);
  const [hasRightContentOverflow, setHasRightContentOverflow] = useState(false);
  const defaultButtonText = "Book A Consultation Call To Create Your Perfect Plan";
  const desktopPanelHeight = "clamp(276px, 20.4vw, 392px)";
  const defaultBody =
    "AussieDigitalStudios is a full-service digital studio built for modern, fast-growing brands. From strategy to standout design and digital execution, everything you need to build and grow your online presence lives here, powered by a creative, results-focused team.";
  const bodyContentRef = useRef<HTMLDivElement | null>(null);
  const bodyContentInnerRef = useRef<HTMLDivElement | null>(null);
  const rightContentRef = useRef<HTMLDivElement | null>(null);
  const rightContentInnerRef = useRef<HTMLDivElement | null>(null);

  const leftScrollbarClasses =
    "scrollbar-thin scrollbar-thumb-[#4C8C74] scrollbar-track-transparent [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#4C8C74]";

  const glassScrollbarClasses =
    "scrollbar-thin scrollbar-thumb-[#AAAAAA]/60 scrollbar-track-white/10 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#ffffff14] [&::-webkit-scrollbar-track]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-[#ffffff33] [&::-webkit-scrollbar-thumb]:bg-[#AAAAAA99]";

  useEffect(() => {
    const updateOverflowState = () => {
      const bodyEl = bodyContentRef.current;
      const bodyInnerEl = bodyContentInnerRef.current;
      const rightEl = rightContentRef.current;
      const rightInnerEl = rightContentInnerRef.current;

      setHasBodyOverflow(
        bodyEl && bodyInnerEl
          ? bodyInnerEl.scrollHeight > bodyEl.clientHeight + 6
          : false
      );
      setHasRightContentOverflow(
        rightEl && rightInnerEl
          ? rightInnerEl.scrollHeight > rightEl.clientHeight + 10
          : false
      );
    };

    updateOverflowState();

    const resizeObserver = new ResizeObserver(updateOverflowState);

    if (bodyContentRef.current) {
      resizeObserver.observe(bodyContentRef.current);
    }

    if (bodyContentInnerRef.current) {
      resizeObserver.observe(bodyContentInnerRef.current);
    }

    if (rightContentRef.current) {
      resizeObserver.observe(rightContentRef.current);
    }

    if (rightContentInnerRef.current) {
      resizeObserver.observe(rightContentInnerRef.current);
    }

    window.addEventListener("resize", updateOverflowState);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateOverflowState);
    };
  }, [data]);

  return (
    <>
      <CustomPlanMobile data={data} />
      <section className="mx-auto mb-12 hidden w-[91%] max-w-[1720px] translate-x-0 sm:block md:translate-x-[6px] 2xl:mb-[60px] 2xl:translate-x-[2px]">
        <div className="grid w-full grid-cols-1 items-stretch gap-[clamp(16px,1.36vw,26px)] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Custom Plan Content */}
          <div
            className="flex w-full flex-col rounded-[clamp(14px,1.04vw,20px)] border border-[#242424] px-[clamp(26px,2.82vw,54px)] py-[clamp(28px,3vw,58px)]"
            style={
              isDarkMode
                ? {
                    backgroundImage: `url('/Home/Custom_plans.webp')`,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    height: desktopPanelHeight,
                  }
                : {
                    backgroundColor: "#f9f1f1",
                    height: desktopPanelHeight,
                  }
            }
          >
            <h2 className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.1] text-white">
              {data?.heading || "Custom Plan"}
            </h2>
            <div
              ref={bodyContentRef}
              className={`mt-[clamp(14px,1.04vw,20px)] w-full max-w-[1060px] flex-1 min-h-0 px-1 text-[clamp(14px,1.04vw,20px)] leading-[1.4] text-[#999999] ${
                hasBodyOverflow
                  ? `overflow-y-auto pr-2 ${leftScrollbarClasses}`
                  : "overflow-hidden"
              }`}
            >
              <div ref={bodyContentInnerRef}>
                {data?.body || defaultBody}
              </div>
            </div>
            <div className="mt-[clamp(20px,2.5vw,48px)] flex flex-wrap items-center justify-between gap-4">
              <a
                href="/contact"
                className="group inline-flex min-h-[clamp(42px,2.6vw,50px)] w-fit max-w-full items-center justify-between gap-[clamp(10px,0.9vw,17px)] rounded-full bg-[#4C8C74] pl-[clamp(18px,1.46vw,28px)] pr-2 text-[clamp(12px,0.84vw,16px)] font-normal text-white transition-colors duration-200 hover:bg-[#3E75A6]"
              >
                <span className="max-w-[28rem] whitespace-nowrap">
                  {data?.buttonText || defaultButtonText}
                </span>
                <span className="flex h-[clamp(32px,2.35vw,45px)] w-[clamp(32px,2.35vw,45px)] shrink-0 items-center justify-center rounded-full bg-black text-white">
                  <FiArrowUpRight
                    className="h-[58%] w-[58%] transition-transform duration-300 group-hover:rotate-45"
                    aria-hidden="true"
                  />
                </span>
              </a>
              <div className="my-1 flex flex-row items-center justify-center self-start text-[clamp(14px,0.94vw,18px)] text-[#999999] sm:self-center">
                <p>{data?.miniTagData ?? "SMM Plans"}</p>
                <svg
                  className="m-2"
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <circle
                    cx="5.89511"
                    cy="5.89511"
                    r="5.89511"
                    fill="#4C8C74"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Image on right side */}
          <div className="flex w-full items-stretch justify-center lg:justify-end">
            {data?.rightContent ? (
              <div
                ref={rightContentRef}
                className={`w-full rounded-xl border border-white/10 bg-[#08110e] px-5 py-5 text-[#AAAAAA] sm:px-6 ${
                  hasRightContentOverflow
                    ? `overflow-y-auto ${glassScrollbarClasses}`
                    : "overflow-visible"
                }`}
                style={{ height: desktopPanelHeight }}
              >
                <div ref={rightContentInnerRef} className="flow-root">
                  {data.rightContent}
                </div>
              </div>
            ) : (
              <div
                className="flex w-full items-center justify-center overflow-hidden rounded-[clamp(14px,1.04vw,20px)]"
                style={{ height: desktopPanelHeight }}
              >
                <Image
                  src={data?.rightImageUrl || "/Home/performance_marketing.webp"}
                  alt={data?.rightImageAlt || "Custom Plan Illustration"}
                  width={560}
                  height={394}
                  sizes="(min-width: 1536px) 32vw, (min-width: 640px) 32vw, 100vw"
                  className="h-full w-full rounded-[clamp(14px,1.04vw,20px)] object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomPlan;
