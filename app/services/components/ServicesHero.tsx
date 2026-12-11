import Link from "next/link";
import type { ReactNode } from "react";
import styles from "../services.module.css";

type HeroAction = { href: string; label: string };

export default function ServicesHero({
  serviceName,
  title,
  description,
  quickAnswer,
  primaryAction,
  secondaryAction,
}: {
  serviceName?: string;
  title: string;
  description: string;
  quickAnswer: ReactNode;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
}) {
  return (
    <>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        {serviceName ? (
          <>
            <Link href="/services">Services</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{serviceName}</span>
          </>
        ) : (
          <span aria-current="page">Services</span>
        )}
      </nav>
      <section className={styles.hero} aria-labelledby="services-title">
        <div>
          <h1 id="services-title">{title}</h1>
          <p className={styles.heroIntro}>{description}</p>
          <div className={styles.heroActions}>
            <Link className={`${styles.button} ${styles.primaryButton}`} href={primaryAction.href}>
              {primaryAction.label}
            </Link>
            <Link className={`${styles.button} ${styles.outlineButton}`} href={secondaryAction.href}>
              {secondaryAction.label}
            </Link>
          </div>
        </div>
        <aside className={styles.quickAnswer} aria-labelledby="quick-answer-heading">
          <h2 id="quick-answer-heading">Quick answer</h2>
          <p>{quickAnswer}</p>
        </aside>
      </section>
    </>
  );
}
