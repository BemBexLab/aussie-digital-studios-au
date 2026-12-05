const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with a free call to learn about your business, customers, competitors and goals.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "You get a clear plan covering your website, search, content and ads, with timelines and fixed pricing.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We design and develop, share progress along the way and launch only when you are happy.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Each month we report in plain English, test improvements and keep your results moving up.",
  },
];

export default function HowWeWork() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="relative w-full bg-[#111111] pt-[clamp(30px,2.6vw,50px)] pb-[clamp(30px,3.7vw,71px)]"
      style={{
        background:
          "radial-gradient(50% 100% at 0% 18%, rgba(75, 56, 30, .08), transparent 72%), radial-gradient(54% 100% at 100% 100%, rgba(26, 78, 63, .12), transparent 72%), #111111",
      }}
    >
      <div className="mx-auto w-[90.4%] max-w-[1724px]">
        <header className="mb-[clamp(28px,3.02vw,58px)] text-center">
          <p className="mb-[clamp(4px,0.55vw,11px)] text-[clamp(1rem,1.46vw,1.75rem)] font-medium leading-[1.2] text-[#4C8C74]">
            How We Work
          </p>
          <h2
            id="how-we-work-heading"
            className="text-[clamp(24px,2.5vw,48px)] font-semibold leading-[1.2] text-white"
          >
            A Simple, Clear Process
          </h2>
        </header>

        <ol className="grid grid-cols-1 gap-[clamp(14px,1.04vw,20px)] sm:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step) => (
            <li
              key={step.number}
              className="min-w-0 rounded-[clamp(14px,1.04vw,20px)] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat px-[clamp(20px,1.875vw,36px)] pt-[clamp(22px,2.2vw,42px)] pb-[clamp(22px,1.8vw,34px)]"
            >
              <span className="mb-[clamp(18px,2.75vw,53px)] block text-[clamp(1.75rem,2.4vw,2.875rem)] font-medium leading-none text-[#4C8C74]">
                {step.number}
              </span>
              <h3 className="mb-[clamp(6px,0.625vw,12px)] text-[clamp(1.125rem,1.042vw,1.25rem)] font-medium leading-[1.2] text-[#FFB900]">
                {step.title}
              </h3>
              <p className="text-[clamp(1rem,0.938vw,1.125rem)] leading-[1.4] text-[#AAAAAA]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
