import Image from "next/image";
import { FiPhoneCall } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101010] text-white md:min-h-[min(53.7vw,64.5rem)]">
      <Image
        src="/Home/image 17.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[64%_bottom] opacity-45 md:object-bottom"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_98%_40%,rgba(135,99,12,0.13),transparent_38%),linear-gradient(to_top,#101010,transparent_12%)]"
      />

      <div className="mx-auto w-[90%] max-w-[1720px] pb-16 pt-36 md:pb-[min(6.25vw,7.5rem)] md:pt-[min(12.95vw,15.55rem)]">
        <h1 className="font-semibold">
          <span className="block text-[clamp(1.75rem,2.61vw,3.125rem)] leading-[1.2]">
            Modern
          </span>
          <span className="mt-[0.03em] block text-[clamp(3.75rem,9.4vw,11.25rem)] uppercase leading-[0.89] tracking-[-0.025em]">
            Digital<br />Design
          </span>
          <span className="block text-[clamp(1.6rem,2.61vw,3.125rem)] leading-[1.2] tracking-[-0.025em]">
            that helps your brand grow.
          </span>
        </h1>

        <p className="mt-[clamp(1.4rem,2vw,2.4rem)] max-w-[38rem] text-[clamp(0.875rem,1.25vw,1.5rem)] uppercase leading-[1.67] text-[#929292]">
          Clean visuals, smart strategy and creative{" "}
          <br className="hidden md:block" />work that makes an impact.
        </p>

        <a
          href="tel:+61468285539"
          aria-label="Call Aussie Digital Studios on 0468 285 539"
          className="mt-[clamp(1.25rem,2vw,2.4rem)] inline-flex items-center gap-[1em] rounded-full bg-[#4c8c74] py-[0.45em] pl-[1.65em] pr-[0.45em] text-[clamp(0.875rem,1.05vw,1.25rem)] leading-none text-[#fff] transition-colors hover:bg-[#3978ad] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          (0468) 285-539
          <span className="grid size-[2.2em] place-items-center rounded-full bg-[#060808]">
            <FiPhoneCall aria-hidden="true" className="size-[1em]" />
          </span>
        </a>
      </div>
    </section>
  );
}
