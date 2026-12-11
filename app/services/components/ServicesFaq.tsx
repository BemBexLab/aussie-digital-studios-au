import styles from "../services.module.css";

const faqs = [
  {
    question: "What digital marketing services does Aussie Digital Studios offer?",
    answer: "We offer web design and development, SEO (including AEO and GEO), performance marketing, logo design and branding, social media marketing and content marketing for businesses across Australia.",
  },
  {
    question: "What is the difference between SEO, AEO and GEO?",
    answer: "SEO helps your pages rank in search engines. AEO structures your content for direct answers and voice search. GEO helps AI tools understand and cite your business in generated answers.",
  },
  {
    question: "Do you work with businesses outside New South Wales?",
    answer: "Yes. We work with businesses across Australia and can collaborate remotely from discovery through launch.",
  },
  {
    question: "Can I choose just one service?",
    answer: "Yes. You can start with one service or combine several to suit your goals.",
  },
  {
    question: "How long does SEO take to show results?",
    answer: "SEO typically takes several months to show results. The timing depends on your website’s starting point, your competition and the work involved.",
  },
  {
    question: "How do I get started?",
    answer: "Schedule a strategy call and tell us what you’re planning. We’ll discuss your goals and recommend where to start.",
  },
];

export default function ServicesFaq({
  id = "services-faq",
  title = "Frequently asked questions",
  items = faqs,
}: {
  id?: string;
  title?: string;
  items?: ReadonlyArray<{ question: string; answer: string }>;
}) {
  return (
    <section id={id} className={styles.faq} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.sectionTitle}>{title}</h2>
      <div className={styles.faqList}>
        {items.map(({ question, answer }, index) => (
          <details key={question} name={id} open={index === 0} className={styles.faqItem}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
