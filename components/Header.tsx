"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiPhoneCall } from "react-icons/fi";
import ServicesDropdown from "./ServicesDropdown";
import MobileHeader from "./MobileHeader";
import { useThemeMode } from "@/lib/useThemeMode";

const NAV_ITEMS = [
  "Home",
  "About",
  "Services",
  "Portfolio",
  "Packages",
  "Blogs",
  "Contact",
] as const;

const Header = () => {
  const { isDarkMode } = useThemeMode();
  const pathname = usePathname();
  const currentPath = pathname ?? "";
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;

    const handleScroll = () => {
      const currentY = window.scrollY || 0;

      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const delta = currentY - lastScrollY.current;

        if (currentY <= 50) {
          setIsScrolled(false);
          setIsHeaderVisible(true);
        } else {
          setIsScrolled(true);
          if (delta > 5) setIsHeaderVisible(false);
          else if (delta < -5) setIsHeaderVisible(true);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (item: string) => {
    if (item === "Home") return currentPath === "/";
    if (item === "Services") return currentPath.startsWith("/services");
    return currentPath === `/${item.toLowerCase()}`;
  };

  const logoSrc = isDarkMode
    ? "/Group_1.webp"
    : "/Aussie_Header_Logo_Light.webp";

  return (
    <>
      <MobileHeader />

      <header
        className={`fixed inset-x-0 top-0 z-50 hidden w-full transition-all duration-300 ease-in-out lg:block ${
          isHeaderVisible ? "translate-y-0" : "-translate-y-full"
        } ${isScrolled ? "bg-[#111111]/85 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="mx-auto flex w-[90%] max-w-[1720px] items-start pt-[clamp(28px,2.5vw,48px)]">
          <Link
            href="/"
            aria-label="Aussie Digital Studios home"
            className="shrink-0"
          >
            <Image
              src={logoSrc}
              alt="Aussie Digital Studios"
              width={251}
              height={79}
              className="h-auto w-[clamp(150px,13.1vw,251px)]"
              sizes="(min-width: 1920px) 251px, 13.1vw"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="ml-[clamp(24px,7.56vw,145px)] mt-[clamp(16px,1.4vw,27px)] hidden flex-row items-start gap-[clamp(14px,2.1vw,40px)] lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const href =
                item === "Home"
                  ? "/"
                  : item === "Services"
                    ? "/services"
                    : `/${item.toLowerCase()}`;
              const active = isActive(item);

              if (item === "Services") {
                return (
                  <ServicesDropdown key={item} headerStyle />
                );
              }

              return (
                <Link
                  key={item}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-[2px] whitespace-nowrap text-[clamp(14px,1.042vw,20px)] font-semibold leading-[1.4] transition-colors ${
                    active
                      ? "text-[#4C8C74]"
                      : "text-[#B7B7B7] hover:text-white"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className={`mt-0 h-[7px] w-[7px] rounded-full ${
                      active ? "bg-[#4C8C74]" : "bg-transparent"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <Link
            href="tel:+61468285539"
            aria-label="Call (0468) 285-539"
            className="ml-auto mr-[clamp(0px,0.94vw,18px)] mt-[clamp(15px,1.51vw,29px)] hidden shrink-0 items-center gap-[14px] whitespace-nowrap text-[clamp(14px,1.042vw,20px)] leading-[1.4] text-white transition-colors hover:text-[#4C8C74] lg:flex"
          >
            <FiPhoneCall
              aria-hidden="true"
              className="h-[clamp(22px,1.56vw,30px)] w-[clamp(22px,1.56vw,30px)] shrink-0"
            />
            <span>(0468) 285-539</span>
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
