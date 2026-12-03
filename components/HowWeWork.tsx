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
    desktopLines: [
      "We design and develop, share",
      "progress along the way and launch",
      "only when you are happy.",
    ],
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Each month we report in plain English, test improvements and keep your results moving up.",
    desktopLines: [
      "Each month we report in plain English,",
      "test improvements and keep your",
      "results moving up.",
    ],
  },
];

export default function HowWeWork() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="relative w-full overflow-hidden bg-[#111111] pt-[clamp(30px,2.6vw,50px)] pb-[clamp(10px,calc(5.9vw_-_42px),71px)]"
      style={{
        background:
          "radial-gradient(50% 100% at 0% 18%, rgba(75, 56, 30, .08), transparent 72%), radial-gradient(54% 100% at 100% 100%, rgba(26, 78, 63, .12), transparent 72%), #111111",
      }}
    >
      <div className="mx-auto w-[90.4%] max-w-[1724px]">
        <header className="mb-[clamp(28px,3.02vw,58px)] text-center">
          <p className="mb-[clamp(4px,0.55vw,11px)] text-[clamp(12px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74]">
            How We Work
          </p>
          <h2
            id="how-we-work-heading"
            className="text-[clamp(24px,2.5vw,48px)] font-semibold leading-[1.2] text-white"
          >
            A Simple, Clear Process
          </h2>
        </header>

        <ol className="grid grid-cols-1 gap-[clamp(9px,1.04vw,20px)] min-[520px]:grid-cols-2 min-[880px]:grid-cols-4">
          {processSteps.map((step) => (
            <li
              key={step.number}
              className="relative flex aspect-[1.48/1] min-w-0 flex-col overflow-hidden rounded-[clamp(10px,4.5vw,20px)] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat px-[clamp(18px,1.875vw,36px)] pt-[clamp(20px,2.2vw,42px)] pb-[clamp(12px,1.8vw,34px)] min-[520px]:rounded-[clamp(10px,2.25vw,20px)] min-[880px]:rounded-[clamp(10px,1.04vw,20px)]"
            >
              <span className="mb-[clamp(16px,2.6vw,50px)] text-[clamp(20px,2.4vw,46px)] font-medium leading-none text-[#4C8C74] min-[1024px]:mb-[clamp(20px,2.75vw,53px)]">
                {step.number}
              </span>
              <h3 className="mb-[clamp(3px,0.42vw,8px)] text-[clamp(11px,1.042vw,20px)] font-medium leading-[1.2] text-[#FFB900] min-[1024px]:mb-[clamp(7px,0.625vw,12px)]">
                {step.title}
              </h3>
              <p className="max-w-[320px] text-[clamp(9px,0.938vw,18px)] leading-[1.4] text-[#AAAAAA]">
                {step.desktopLines ? (
                  <>
                    <span className="min-[1024px]:hidden">
                      {step.description}
                    </span>
                    <span className="hidden min-[1024px]:block">
                      {step.desktopLines.map((line, index) => (
                        <span key={line}>
                          {line}
                          {index < (step.desktopLines?.length ?? 0) - 1 && (
                            <br />
                          )}
                        </span>
                      ))}
                    </span>
                  </>
                ) : (
                  step.description
                )}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
