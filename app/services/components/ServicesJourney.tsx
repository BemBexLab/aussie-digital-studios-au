import styles from "../services.module.css";

export default function ServicesJourney() {
  return (
    <section className={styles.journey} aria-labelledby="journey-heading">
      <h2 id="journey-heading" className={styles.sectionTitle}>
        One team for the whole customer journey
      </h2>
      <div className={styles.journeyCopy}>
        <p>
          Most businesses end up with a web designer, an SEO freelancer and an ad agency all working in isolation. The website, ads and brand send different messages to customers, and nobody owns the overall result.
        </p>
        <p>
          At Aussie Digital Studios, strategy, design, development and marketing sit together. You get one plan, one point of contact and reporting tied to enquiries and sales.
        </p>
      </div>
    </section>
  );
}
