const industries = [
  "Real Estate & Property",
  "Construction & Renovation",
  "Automotive & Dealerships",
  "Trades & Home Services",
  "eCommerce & Retail",
  "Professional Services",
  "Law & Legal Services",
  "Accounting & Finance",
  "Health & Wellness",
  "Restaurants & Hospitality",
  "Beauty & Aesthetics",
  "Fashion & Lifestyle",
];

const stats = [
  { value: "5K", label: "Projects Completed" },
  { value: "3K", label: "Happy Customers" },
  { value: "10", label: "Years Experience" },
  { value: "20", label: "Awards Achievement" },
];

export default function IndustriesWeServe() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="w-full bg-[#111111] pt-[clamp(43px,4.25vw,82px)] pb-[clamp(43px,3.76vw,72px)] max-[1400px]:py-[43px]"
      style={{
        background:
          "radial-gradient(58% 105% at 100% 28%, rgba(82, 62, 25, .12), transparent 74%), radial-gradient(48% 110% at 0% 82%, rgba(26, 78, 63, .1), transparent 76%), #111111",
      }}
    >
      <div className="mx-auto grid w-[90%] max-w-[1720px] grid-cols-1 items-center gap-10 min-[900px]:grid-cols-[54.8%_33.6%] min-[900px]:justify-between min-[900px]:gap-0">
        <div className="min-w-0">
          <header className="mb-[clamp(18px,1.56vw,30px)]">
            <p className="mb-[clamp(6px,0.52vw,10px)] text-[clamp(18px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74]">
              Industries We Serve
            </p>
            <h2
              id="industries-heading"
              className="text-[clamp(30px,2.5vw,48px)] font-semibold leading-[1.15] tracking-[-0.02em] text-white"
            >
              Digital Solutions for Every Industry
            </h2>
          </header>

          <ul className="grid grid-cols-1 gap-x-[clamp(12px,1.04vw,20px)] gap-y-[clamp(17px,1.41vw,27px)] min-[560px]:grid-cols-2 min-[900px]:relative min-[900px]:top-[calc(8px_-_0.26vw)] min-[900px]:grid-cols-3">
            {industries.map((industry) => (
              <li
                key={industry}
                className="flex h-[clamp(36px,2.82vw,54px)] items-center justify-center whitespace-nowrap rounded-full border border-[#4C8C74] px-2 text-center text-[clamp(14px,0.94vw,18px)] leading-none text-[#AAAAAA]"
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-[clamp(14px,1.2vw,23px)] gap-y-[clamp(14px,1.04vw,20px)]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex aspect-[1.29/1] min-w-0 flex-col justify-center rounded-[clamp(10px,0.84vw,16px)] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat px-[clamp(24px,1.88vw,36px)] pt-2"
            >
              <p className="text-[clamp(56px,4.4vw,84px)] font-normal leading-[1.02] tracking-[-0.035em] text-white">
                {stat.value}
              </p>
              <p className="mt-[clamp(6px,0.63vw,12px)] whitespace-nowrap text-[clamp(14px,1.04vw,20px)] leading-[1.2] text-[#AAAAAA]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
