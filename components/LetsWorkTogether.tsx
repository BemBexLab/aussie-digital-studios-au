import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function LetsWorkTogether() {
  return (
    <section
      aria-labelledby="lets-work-together-heading"
      className="flex min-h-[clamp(320px,30.78vw,590px)] w-full items-center justify-center overflow-hidden bg-[#151515] bg-cover bg-center bg-no-repeat px-5 text-center"
      style={{ backgroundImage: "url('/Home/CTA.svg')" }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center">
        <h2
          id="lets-work-together-heading"
          className="text-[clamp(36px,4.1vw,80px)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F4F7F5]"
        >
          Let’s <span className="text-[#FFD400]">Work</span> Together
        </h2>

        <p className="mt-[clamp(18px,2.5vw,48px)] w-full max-w-[58vw] text-[clamp(16px,1.4vw,27px)] leading-[1.45] text-[#F4F7F5] max-[640px]:max-w-[540px]">
          We’re ready to help your business grow online with smart design,
          strategy, and creative energy. Let’s talk about how we can take your
          brand to the next level.
        </p>

        <Link
          href="/contact"
          className="group mt-[clamp(22px,2.08vw,40px)] inline-flex h-[clamp(44px,3.25vw,62px)] w-[clamp(138px,10.7vw,205px)] items-center justify-between rounded-full bg-[#4C8C74] pl-[clamp(20px,1.7vw,33px)] pr-[clamp(4px,0.26vw,5px)] text-[clamp(13px,0.94vw,18px)] font-normal text-white transition-colors duration-300 hover:bg-[#3F7FA0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515]"
        >
          <span>Contact Us</span>
          <span className="flex aspect-square h-[82%] shrink-0 items-center justify-center rounded-full bg-black text-white">
            <FiArrowUpRight
              className="h-[58%] w-[58%] transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
