"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DESKTOP_SERVICE_NAVIGATION } from "@/lib/serviceNavigation";

type ServicesDropdownProps = {
  headerStyle?: boolean;
};

const ServicesDropdown = ({ headerStyle = false }: ServicesDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openDropdown = () => {
    clearCloseTimeout();
    setIsOpen(true);
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      closeTimeoutRef.current = null;
    }, 180);
  };

  const closeDropdown = () => {
    clearCloseTimeout();
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };
    const handleScroll = () => closeDropdown();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDropdown();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => () => clearCloseTimeout(), []);

  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const triggerClassName = headerStyle
    ? `flex flex-col items-center gap-[2px] whitespace-nowrap text-[clamp(14px,1.042vw,20px)] font-semibold leading-[1.4] transition-colors ${
        isServicesActive ? "text-[#4C8C74]" : "text-[#B7B7B7] hover:text-white"
      }`
    : `flex flex-col items-center gap-1 whitespace-nowrap text-sm font-semibold leading-none transition-colors ${
        isServicesActive
          ? "text-[#4C8C74]"
          : "text-white/60 hover:text-white"
      }`;

  return (
    <div
      ref={dropdownRef}
      className="relative flex flex-col items-center"
      onMouseEnter={openDropdown}
      onMouseLeave={scheduleCloseDropdown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          scheduleCloseDropdown();
        }
      }}
    >
      <Link
        ref={triggerRef}
        href="/services"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-current={isServicesActive ? "page" : undefined}
        onFocus={openDropdown}
        className={triggerClassName}
      >
        <span>Services</span>
        <span
          aria-hidden="true"
          className={`mt-0 h-[7px] w-[7px] rounded-full transition-colors ${
            isServicesActive ? "bg-[#4C8C74]" : "bg-transparent"
          }`}
        />
      </Link>

      {isOpen && (
        <div
          id={panelId}
          data-services-dropdown
          aria-label="Services navigation"
          className="fixed -translate-x-1/2 overflow-hidden rounded-xl z-[60]"
          style={{
            top: "clamp(100px, 6.4vw, 124px)",
            left: "50%",
            width: "min(1100px, calc(100vw - 32px))",
            height: "min(390px, calc(100vh - 140px))",
          }}
          onMouseEnter={openDropdown}
          onMouseLeave={scheduleCloseDropdown}
        >
          <Image
            src="/drop_down_2_dark.webp"
            alt=""
            fill
            sizes="(min-width: 1132px) 1100px, calc(100vw - 32px)"
            className="absolute inset-0 object-fill"
          />

          <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

          <div
            data-services-content
            className="relative columns-4 h-full overflow-y-auto p-6 md:p-4 text-white [column-gap:0px]"
          >
            {DESKTOP_SERVICE_NAVIGATION.map((section, index) => (
              <div
                key={section.title.href}
                className="service-col min-w-0 break-inside-avoid mb-7 space-y-0.5"
              >
                {(section.title.label === "Web Design & Development" ||
                  section.title.label === "Performance Marketing" ||
                  section.title.label === "Logo Design & Branding" ||
                  section.title.label === "Content Marketing") && <div className="h-8" />}
                <Link
                  prefetch={false}
                  onClick={closeDropdown}
                  aria-current={
                    pathname === section.title.href.replace(/\/$/, "") ||
                    pathname.startsWith(section.title.href)
                      ? "page"
                      : undefined
                  }
                  className="block text-md md:text-md font-light uppercase tracking-tight leading-tight transition-colors hover:text-green-400"
                  href={section.title.href}
                >
                  {section.title.label}
                </Link>
                <ul className="space-y-0.5 text-md font-light text-[#AAAAAA]">
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        prefetch={false}
                        onClick={closeDropdown}
                        aria-current={
                          pathname === item.href || pathname === `${item.href}/`
                            ? "page"
                            : undefined
                        }
                        href={item.href}
                        className="text-sm text-[#AAAAAA] transition-colors hover:text-green-400"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) and (max-width: 1098px) {
          [data-services-dropdown] {
            width: calc(95vw - 20px) !important;
            max-height: 550px !important;
            height: auto !important;
          }
          [data-services-content] {
            padding: 1rem !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ServicesDropdown;
