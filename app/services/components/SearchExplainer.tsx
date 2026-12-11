import styles from "../services.module.css";

const searchTerms = [
  {
    term: "SEO",
    description: "Search Engine Optimization helps your pages rank in Google and Bing, through technical health, useful content and trusted links.",
  },
  {
    term: "AEO",
    description: "Answer Engine Optimization structures your content with direct answers, FAQs and schema, so it can appear in answer boxes and voice results.",
  },
  {
    term: "GEO",
    description: "Generative Engine Optimization makes your brand clear across the web, so AI tools like ChatGPT, Gemini and Perplexity can understand and cite you.",
  },
];

export default function SearchExplainer() {
  return (
    <section className={styles.search} aria-labelledby="search-heading">
      <h2 id="search-heading" className={styles.sectionTitle}>SEO, AEO and GEO explained</h2>
      <p className={styles.sectionIntro}>
        Search has changed. People still use Google, but they also ask voice assistants and AI tools. We optimise for all three.
      </p>
      <dl className={styles.threeColumns}>
        {searchTerms.map(({ term, description }) => (
          <div key={term} className={styles.searchTerm}>
            <dt>{term}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
