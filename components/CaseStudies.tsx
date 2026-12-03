import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const caseStudies = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
];

const description =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,";

export default function CaseStudies() {
  return (
    <section
      aria-labelledby="case-studies-heading"
      className="w-full bg-[#111111] pt-[clamp(30px,2.83vw,54px)] pb-[clamp(72px,3.9vw,75px)]"
      style={{
        background:
          "radial-gradient(50% 100% at 0% 18%, rgba(75, 56, 30, .08), transparent 72%), radial-gradient(54% 100% at 100% 100%, rgba(26, 78, 63, .12), transparent 72%), #111111",
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1716px]">
        <header className="mb-[clamp(34px,3.3vw,63px)] text-center">
          <p className="mb-[clamp(4px,0.625vw,12px)] text-[clamp(13px,1.46vw,28px)] font-medium leading-[1.2] text-[#4C8C74]">
            Case Studies
          </p>
          <h2
            id="case-studies-heading"
            className="text-[clamp(22px,2.5vw,48px)] font-semibold leading-[1.2] text-white"
          >
            Proven results, real clients
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-[clamp(10px,1.04vw,20px)] min-[640px]:grid-cols-2 min-[900px]:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.id}
              className="flex aspect-[0.91/1] min-w-0 flex-col rounded-[clamp(10px,1.04vw,20px)] bg-[#1F1F1F] bg-[url('/Home/card_dark.svg')] bg-cover bg-center bg-no-repeat p-[clamp(12px,1.25vw,24px)]"
            >
              <div className="relative aspect-[1.58/1] w-full shrink-0 overflow-hidden rounded-[clamp(6px,0.625vw,12px)] bg-black">
                <Image
                  src="/368ed8c68684ca521926b7f37d0c46cfe1b98fde.png"
                  alt="A developer working at multiple computer screens"
                  fill
                  sizes="(max-width: 639px) 90vw, (max-width: 899px) 43vw, (max-width: 1912px) 28.3vw, 540px"
                  className="object-cover"
                />
              </div>

              <p className="mt-[clamp(14px,1.8vw,34px)] text-[clamp(9px,0.83vw,16px)] font-medium leading-[1.2] text-[#4C8C74]">
                Development
              </p>

              <h3 className="mt-[clamp(4px,0.625vw,12px)] text-[clamp(12px,1.25vw,24px)] font-medium leading-[1.2] text-[#FFB900]">
                Lorem Ipsum is simply dummy
              </h3>

              <p className="mt-[clamp(6px,0.625vw,12px)] text-[clamp(10px,1.04vw,20px)] leading-[1.4] text-[#AAAAAA]">
                {description}
              </p>

              <Link
                href="/portfolio"
                className="mt-auto inline-flex w-fit items-center gap-[clamp(6px,0.625vw,12px)] pt-3 text-[clamp(10px,0.94vw,18px)] leading-none text-[#AAAAAA] transition-colors hover:text-white"
              >
                <span className="flex h-[clamp(20px,1.875vw,36px)] w-[clamp(20px,1.875vw,36px)] shrink-0 items-center justify-center rounded-full border border-[#4C8C74] text-[#4C8C74]">
                  <FiArrowUpRight className="h-[58%] w-[58%]" aria-hidden="true" />
                </span>
                <span>Read More</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
