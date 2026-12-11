import styles from "../services.module.css";

const steps = [
  { title: "Discover", description: "We learn your goals, customers and current results." },
  { title: "Plan", description: "You get a clear scope, timeline and priorities." },
  { title: "Build and launch", description: "We design, develop and publish, with your feedback." },
  { title: "Measure and grow", description: "We track results, report monthly and keep improving." },
];

export default function ServicesProcess({
  id = "process",
  title = "How we work",
  intro,
  items = steps,
  className = "",
}: {
  id?: string;
  title?: string;
  intro?: string;
  items?: ReadonlyArray<{ title: string; description: string }>;
  className?: string;
}) {
  return (
    <section id={id} className={`${styles.process} ${className}`} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.sectionTitle}>{title}</h2>
      {intro && <p className={styles.sectionIntro}>{intro}</p>}
      <ol className={styles.processSteps} role="list">
        {items.map(({ title: stepTitle, description }, index) => (
          <li key={stepTitle} className={styles.processStep}>
            <p className={styles.stepNumber}>Step {index + 1}</p>
            <h3>{stepTitle}</h3>
            <p className={styles.stepDescription}>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
