import Image from "next/image";
import { beliefData } from "@/data/belief";

export function BeliefSection() {
  const topBlocks = beliefData.cornerBlocks.slice(0, 2);
  const bottomBlocks = beliefData.cornerBlocks.slice(2, 4);

  return (
    <section
      id="features"
      className="relative flex w-full flex-col items-center gap-[40px] overflow-hidden bg-white px-[20px] py-[64px] sm:gap-[52px] md:px-[40px] lg:min-h-[1153px] lg:py-[80px]"
      data-node-id="0:417"
    >
      {/* Desktop Decorative Corner Editorial Photos matching Figma */}
      {beliefData.cornerBlocks.map((block) => {
        const desktopPosition =
          block.id === "bottom-left"
            ? "left-[40px] bottom-[61px] xl:left-[75px]"
            : block.id === "bottom-right"
              ? "right-[40px] bottom-[61px] xl:right-[75px]"
              : block.positionClass;

        return (
          <div
            key={block.id}
            className={`pointer-events-none absolute hidden w-[120px] overflow-hidden bg-[rgba(0,0,0,0.08)] lg:block xl:w-[150px] ${desktopPosition} ${block.heightClass}`}
          >
            <Image
              src={block.imageSrc}
              alt={block.imageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        );
      })}

      <p
        className="relative z-10 w-full max-w-[504px] text-center font-condensed text-[32px] leading-none text-[#113f19] md:text-[40px]"
        data-node-id="0:418"
      >
        {beliefData.eyebrow}
      </p>

      {/* Mobile & Tablet Top Editorial Photos */}
      <div className="relative z-10 grid w-full max-w-[560px] grid-cols-2 gap-[12px] sm:gap-[20px] lg:hidden">
        {topBlocks.map((block) => (
          <div
            key={block.id}
            className="relative aspect-[3/4] w-full overflow-hidden bg-[rgba(0,0,0,0.08)]"
          >
            <Image
              src={block.imageSrc}
              alt={block.imageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <h2
        className="relative z-10 flex w-full max-w-[660px] items-center justify-center text-center font-serif-display text-[42px] leading-[0.92] text-[#113f19] min-[380px]:text-[48px] sm:text-[72px] xl:h-[737px] xl:max-w-[800px] xl:text-[120px]"
        data-node-id="0:419"
      >
        {beliefData.headline}
      </h2>

      <div
        className="relative z-10 flex flex-col items-center gap-[32px] text-center text-[#113f19] sm:flex-row sm:items-start sm:gap-[64px]"
        data-node-id="0:424"
      >
        {beliefData.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="flex w-full max-w-[264px] shrink-0 flex-col items-center gap-[10px]"
          >
            <h3 className="h-[25px] w-full font-condensed text-[20px] leading-none">
              {pillar.title}
            </h3>
            <p className="w-full font-serif-display text-[16px] leading-[1.3]">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile & Tablet Bottom Editorial Photos */}
      <div className="relative z-10 grid w-full max-w-[560px] grid-cols-2 gap-[12px] sm:gap-[20px] lg:hidden">
        {bottomBlocks.map((block) => (
          <div
            key={block.id}
            className="relative aspect-[3/4] w-full overflow-hidden bg-[rgba(0,0,0,0.08)]"
          >
            <Image
              src={block.imageSrc}
              alt={block.imageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
