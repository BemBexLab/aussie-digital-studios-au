import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import FooterMobile from "./FooterMobile";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/career", label: "Career" },
];

const legalLinks = [
  { href: "/packages", label: "Packages" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

const socialLinks = [
  { href: "https://www.facebook.com/", label: "Facebook", icon: FaFacebookF },
  { href: "https://www.instagram.com/", label: "Instagram", icon: FaInstagram },
  { href: "https://www.tiktok.com/", label: "Tiktok", icon: FaTiktok },
];

const footerLinkClass =
  "text-[clamp(14px,1.042vw,20px)] leading-[1.4] text-[#B7B7B7] transition-colors hover:text-[#4C8C74]";

const Footer = () => {
  return (
    <>
      <FooterMobile />

      <footer className="relative hidden w-full overflow-hidden bg-transparent text-[#B7B7B7] md:block">
        <div className="mx-auto grid w-[90%] max-w-[1720px] grid-cols-2 items-start gap-y-8 pt-[clamp(32px,2.82vw,54px)] min-[1100px]:grid-cols-[minmax(0,1.45fr)_minmax(0,1.02fr)_minmax(0,0.7fr)_minmax(0,0.85fr)] min-[1100px]:gap-y-0">
          <Link
            href="/"
            aria-label="Aussie Digital Studios home"
            className="flex items-start min-[1100px]:mt-[36px]"
          >
            <Image
              src="/Group_1.webp"
              alt="Aussie Digital Studios"
              width={251}
              height={79}
              sizes="(min-width: 1100px) 420px, 32vw"
              className="h-auto w-[clamp(230px,21.9vw,420px)]"
            />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-[max-content_max-content] gap-x-[clamp(24px,2vw,38px)]"
          >
            <div className="flex flex-col gap-y-[clamp(9px,0.9vw,17px)]">
              {primaryLinks.map((link) => (
                <Link key={link.href} href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-y-[clamp(9px,0.9vw,17px)]">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[14px] text-[clamp(14px,1.042vw,20px)] leading-[1.4] text-[#B7B7B7] transition-colors hover:text-[#4C8C74]"
              >
                <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#1E2B26] text-[#4C8C74]">
                  <Icon aria-hidden="true" className="h-[21px] w-[21px]" />
                </span>
                {label}
              </a>
            ))}
          </div>

          <p className="max-w-[370px] text-[clamp(14px,1.042vw,20px)] leading-[1.25] text-[#B7B7B7]">
            Copyright © 2025, Aussie Digital Studios.
            <br />
            All Rights Reserved.
          </p>
        </div>

        <Image
          src="/aussie_digital_stroke_light.webp"
          alt="Aussie Digital Studios"
          width={1896}
          height={190}
          sizes="100vw"
          className="mt-[clamp(80px,5.73vw,110px)] block h-auto w-full"
        />
      </footer>
    </>
  );
};

export default Footer;
