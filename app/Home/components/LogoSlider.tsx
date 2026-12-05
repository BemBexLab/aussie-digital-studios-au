import Image from "next/image";

const logos = [
  { file: "trustpilot", name: "Trustpilot" },
  { file: "zoominfo", name: "ZoomInfo" },
  { file: "clutch", name: "Clutch" },
  { file: "hashnode", name: "Hashnode" },
  { file: "designrush", name: "DesignRush" },
  { file: "s", name: "S" },
];

export default function LogoSlider() {
  return (
    <section
      aria-label="Featured platforms"
      className="overflow-hidden"
    >
      <div className="flex h-[clamp(5rem,7.9vw,9.5rem)] items-center [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className="animate-scroll flex w-max shrink-0 opacity-45 grayscale motion-reduce:animate-none"
          style={{ animationDuration: "32s" }}
        >
          {[0, 1, 2].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className="flex shrink-0 items-center gap-[clamp(2rem,4.17vw,5rem)] pr-[clamp(2rem,4.17vw,5rem)]"
            >
              {logos.map(({ file, name }) => (
                <li key={file} className="w-[clamp(7rem,10.65vw,12.75rem)]">
                  <Image
                    src={`/Home/${file}.webp`}
                    alt={copy === 0 ? name : ""}
                    width={204}
                    height={80}
                    className="block h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
