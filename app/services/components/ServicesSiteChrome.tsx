import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_NAME } from "@/lib/seo";
import styles from "../services.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/packages", label: "Packages" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

function ServicesHeader({ isOverview }: { isOverview: boolean }) {
  return (
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/">{SITE_NAME}</Link>
      <nav aria-label="Main navigation">
        <ul className={styles.navLinks}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={href === "/services" ? (isOverview ? "page" : "location") : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function ServicesFooter() {
  return (
    <footer className={styles.footer}>
      <span>© 2025 {SITE_NAME}. All rights reserved.</span>{" "}
      <span>16A Fox Cl, Kariong NSW 2250</span>{" "}
      <a href="tel:+61468285539">(0468) 285-539</a>{" "}
      <Link href="/terms">Terms &amp; Conditions</Link>{" "}
      <Link href="/privacy">Privacy Policy</Link>
    </footer>
  );
}

export default function ServicesPageLayout({
  children,
  className = "",
  isOverview = false,
}: {
  children: ReactNode;
  className?: string;
  isOverview?: boolean;
}) {
  return (
    <div className={`${styles.page} ${className}`} data-services-overview>
      <div className={styles.container}>
        <ServicesHeader isOverview={isOverview} />
        <main>{children}</main>
        <ServicesFooter />
      </div>
    </div>
  );
}
