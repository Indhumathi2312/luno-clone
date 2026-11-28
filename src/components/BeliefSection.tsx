import { beliefData } from "@/data/belief";

export function BeliefSection() {
  return (
    <section
      id="features"
      className="relative flex w-full flex-col items-center gap-[52px] overflow-hidden bg-white px-[24px] py-[80px] md:px-[40px] xl:h-[1153px]"
      data-node-id="0:417"
    >
      {/* Decorative Corner Frames matching Figma */}
      {beliefData.cornerBlocks.map((block) => (
        <div
          key={block.id}
          aria-hidden="true"
          className={`pointer-events-none absolute hidden w-[150px] bg-[rgba(0,0,0,0.2)] lg:block ${block.positionClass} ${block.heightClass}`}
        />
      ))}

      <p
        className="relative z-10 w-full max-w-[504px] text-center font-condensed text-[32px] leading-none text-[#113f19] md:text-[40px]"
        data-node-id="0:418"
      >
        {beliefData.eyebrow}
      </p>

      <h2
        className="relative z-10 flex w-full max-w-[800px] items-center justify-center text-center font-serif-display text-[56px] leading-[0.92] text-[#113f19] sm:text-[84px] xl:h-[737px] xl:text-[120px]"
        data-node-id="0:419"
      >
        {beliefData.headline}
      </h2>

      <div
        className="relative z-10 flex flex-col items-start gap-[40px] text-center text-[#113f19] sm:flex-row sm:gap-[64px]"
        data-node-id="0:424"
      >
        {beliefData.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="flex w-[264px] shrink-0 flex-col items-center gap-[10px]"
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
    </section>
  );
}
