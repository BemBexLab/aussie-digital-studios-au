import Link from "next/link";
import styles from "../services.module.css";

export default function ServicesCta({
  title = "Make your next digital move count.",
  description = "Tell us what you’re planning. We’ll help you find the right way forward.",
  actionLabel = "Schedule a strategy call",
  className = "",
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  className?: string;
}) {
  return (
    <section className={`${styles.cta} ${className}`} aria-labelledby="services-cta-heading">
      <div>
        <h2 id="services-cta-heading">{title}</h2>
        <p>{description}</p>
      </div>
      <Link className={`${styles.button} ${styles.ctaButton}`} href="/contact">
        {actionLabel}
      </Link>
    </section>
  );
}
