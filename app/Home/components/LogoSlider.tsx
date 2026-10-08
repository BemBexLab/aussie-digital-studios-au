import Image from "next/image";
import React from "react";

const LogoSlider = () => {
  const logos = [
    "/Home/trustpilot.webp",
    "/Home/zoominfo.webp",
    "/Home/clutch.webp",
    "/Home/hashnode.webp",
    "/Home/designrush.webp",
    "/Home/s.webp",
  ];

  return (
    <div className="">
      <div className="h-[123px] w-full flex items-center overflow-hidden">
        <div className="flex gap-8 animate-scroll">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex h-16 w-[150px] shrink-0 items-center justify-center pointer-events-none sm:h-[50px] sm:w-[100px] md:h-16 md:w-[150px]"
            >
              <Image
                width={150}
                height={50}
                src={logo}
                alt="logo"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoSlider;
