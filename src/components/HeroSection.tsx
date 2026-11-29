import Image from "next/image";
import Link from "next/link";
import { heroData } from "@/data/hero";

export function HeroSection() {
  return (
    <section
      id="home"
      className="flex w-full flex-col items-center gap-[12px] bg-[#152023] p-[12px] lg:h-[900px] lg:flex-row"
      data-node-id="0:368"
    >
      {/* Left Narrative Column */}
      <div
        className="flex w-full flex-col items-center justify-center gap-[32px] px-4 py-12 lg:flex-1 lg:px-0 lg:py-0"
        data-node-id="0:369"
      >
        <div className="flex w-full flex-col items-center gap-[24px]">
          <div className="flex w-full flex-col items-center gap-[12px]">
            <h1
              className="max-w-[702px] text-center font-serif-display text-[48px] leading-[0.92] tracking-[-1.2px] text-[#c1ea8a] min-[380px]:text-[58px] min-[380px]:tracking-[-1.6px] sm:text-[92px] xl:text-[120px] xl:tracking-[-2.4px]"
              data-node-id="0:372"
            >
              {heroData.headline}
            </h1>

            <div
              className="flex flex-wrap items-center justify-center gap-[12px] sm:gap-[16px]"
              data-node-id="0:373"
            >
              <p className="font-inter-tight text-[16px] leading-[1.5] tracking-[0.22px] text-[#9b9c9d] whitespace-nowrap">
                {heroData.socialProofPrefix}
              </p>

              <div
                className="relative h-[32px] w-[124px] shrink-0"
                data-node-id="0:375"
              >
                {heroData.avatars.map((avatar) => (
                  <div
                    key={avatar.id}
                    className="absolute top-0 size-[32px] overflow-hidden rounded-full"
                    style={{ left: `${avatar.leftPx}px` }}
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      width={32}
                      height={32}
                      unoptimized
                      className="size-full object-cover"
                    />
                  </div>
                ))}
              </div>

              <p className="text-center font-inter-tight text-[16px] leading-[1.5] tracking-[0.22px] text-[#9b9c9d]">
                {heroData.socialProofSuffix}
              </p>
            </div>
          </div>

          <p
            className="max-w-[536px] text-center font-inter-tight text-[16px] leading-[1.5] tracking-[0.22px] text-white"
            data-node-id="0:382"
          >
            {heroData.subtitle}
          </p>
        </div>

        <Link
          href={heroData.cta.href}
          className="flex h-[48px] shrink-0 items-center justify-center gap-[8px] overflow-hidden rounded-[1000px] bg-white px-[16px] py-[8px] transition-transform hover:scale-[1.02]"
          data-node-id="0:383"
        >
          <span className="font-inter-tight text-[16px] font-medium leading-[1.2] text-black whitespace-nowrap">
            {heroData.cta.label}
          </span>
          <Image
            src={heroData.cta.iconSrc}
            alt=""
            width={20}
            height={20}
            unoptimized
            className="size-[20px] shrink-0"
          />
        </Link>
      </div>

      {/* Right Visual Showcase Column */}
      <div
        className="relative h-[385px] w-full overflow-hidden bg-[#9fe870] min-[375px]:h-[445px] min-[430px]:h-[530px] sm:h-[740px] lg:h-full lg:flex-1"
        data-node-id="0:386"
      >
        {/* Fixed 702x876 coordinate stage centered inside the green panel */}
        <div className="absolute left-1/2 top-0 h-[876px] w-[702px] -translate-x-1/2 origin-top scale-[0.42] min-[375px]:scale-[0.49] min-[430px]:scale-[0.58] sm:scale-[0.83] lg:scale-100">
          {/* iPhone 14 Pro Device Mockup */}
          <div
            className="absolute left-[calc(50%+0.3px)] top-[76px] h-[831px] w-[402.596px] -translate-x-1/2"
            data-node-id="0:387"
          >
            {/* Body */}
            <div className="absolute inset-[0_0.68%_0.02%_0.96%]">
              <div className="pointer-events-none absolute inset-[0.09%_0.95%_0.11%_1.22%] rounded-[59.393px] border-[4.663px] border-[#c9cbc8]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[59.393px] bg-[#0a0a0a]"
                />
                <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0.359px_5.022px_#3f3f3f]" />
              </div>
              <div className="pointer-events-none absolute inset-[0_0.68%_0.02%_0.96%] rounded-[61.697px] border-[0.717px] border-[#d9d9d9]">
                <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0.359px_1.794px_#77796b]" />
              </div>
              <div className="absolute inset-[0.09%_0.95%_0.11%_1.22%]">
                <Image
                  src={heroData.phoneAssets.strokeBodySrc}
                  alt=""
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="absolute left-[20.13px] top-[15.58px] h-[799.294px] w-[363.865px] overflow-hidden rounded-bl-[44.978px] rounded-br-[44.978px] rounded-tl-[48.665px] rounded-tr-[48.665px] bg-[#0d1618]">
                <Image
                  src={heroData.phoneAssets.phoneScreenSrc}
                  alt="Luno mobile banking dashboard"
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Antennas */}
            <div className="absolute inset-[99.31%_78.09%_0_20.59%] bg-[rgba(154,169,177,0.5)]" />
            <div className="absolute inset-[89.99%_97.62%_9.44%_0.9%] bg-[rgba(154,169,177,0.5)]" />
            <div className="absolute inset-[10.14%_97.56%_89.04%_0.96%] bg-[rgba(228,228,227,0.65)]" />
            <div className="absolute inset-[89.99%_0.63%_9.44%_97.88%] bg-[rgba(154,169,177,0.5)]" />
            <div className="absolute inset-[10.18%_0.63%_89.04%_97.88%] bg-[rgba(228,228,227,0.65)]" />
            <div className="absolute inset-[0_20.08%_99.32%_78.35%] bg-[rgba(228,228,227,0.65)]" />

            {/* Top Speaker */}
            <div className="pointer-events-none absolute inset-[0.89%_42.77%_98.42%_42.85%] rounded-[10.392px] border-[0.346px] border-[#0a0a0a]">
              <div className="absolute inset-0 rounded-[10.392px] bg-[#0a0a0a]" />
              <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-1.039px_0px_0px_0px_#2a2a2a,inset_1.039px_0px_0px_0px_#2a2a2a,inset_0px_0px_1.732px_0.346px_black]" />
            </div>

            {/* Side Buttons */}
            <div className="pointer-events-none absolute inset-[36.94%_98.88%_55.2%_0.13%] rounded-[1.329px] border-[0.266px] border-[#b6b9ab] bg-[#c8c9c4] shadow-[inset_-0.664px_0px_0px_0px_#f2f3ed,inset_0px_-1.329px_0.664px_0px_#f2f3ed,inset_0px_1.329px_0px_0px_#41423c,inset_-1.329px_0px_1.329px_0px_#41423c]" />
            <div className="pointer-events-none absolute inset-[27.32%_98.88%_64.73%_0.13%] rounded-[1.329px] border-[0.266px] border-[#b6b9ab] bg-[#c8c9c4] shadow-[inset_-0.664px_0px_0px_0px_#f2f3ed,inset_0px_-1.329px_0.664px_0px_#f2f3ed,inset_0px_1.329px_0px_0px_#41423c,inset_-1.329px_0px_1.329px_0px_#41423c]" />
            <div className="pointer-events-none absolute inset-[19.91%_98.96%_75.81%_0.05%] rounded-[1.329px] border-[0.266px] border-[#b6b9ab] bg-[#c8c9c4] shadow-[inset_-0.664px_0px_0px_0px_#f2f3ed,inset_0px_-1.329px_0.664px_0px_#f2f3ed,inset_0px_1.329px_0px_0px_#41423c,inset_-1.329px_0px_1.329px_0px_#41423c]" />
            <div className="pointer-events-none absolute inset-[29.97%_0.02%_58.05%_99.23%] rounded-[1.329px] border-[0.266px] border-[#b6b9ab] bg-[#c8c9c4] shadow-[inset_-0.664px_0px_0px_0px_#f2f3ed,inset_0px_-1.329px_0.664px_0px_#f2f3ed,inset_0px_1.329px_0px_0px_#41423c,inset_-1.329px_0px_1.329px_0px_#41423c]" />

            {/* Front Camera & Dynamic Island */}
            <div className="absolute left-[144.52px] top-[25.81px] h-[33.55px] w-[115.028px] rounded-[16.775px] bg-[#0a0a0a]" />
            <div className="absolute left-[222.6px] top-[28.24px] size-[27.242px]">
              <Image
                src={heroData.phoneAssets.lens1Src}
                alt=""
                width={27}
                height={27}
                unoptimized
                className="size-full"
              />
            </div>
            <div className="absolute inset-[4.17%_39.51%_94.04%_56.86%] opacity-70">
              <Image
                src={heroData.phoneAssets.lensSrc}
                alt=""
                width={16}
                height={16}
                unoptimized
                className="size-full object-contain"
              />
            </div>
            <div className="absolute inset-[4.17%_41.47%_94.04%_58.53%] flex items-center justify-center">
              <div className="h-[1px] w-[14px] rotate-90">
                <Image
                  src={heroData.phoneAssets.lineSrc}
                  alt=""
                  width={14}
                  height={2}
                  unoptimized
                  className="size-full"
                />
              </div>
            </div>
          </div>

          {/* Bottom Green Fade Over Device */}
          <div
            className="pointer-events-none absolute left-[-1px] top-[379px] h-[497px] w-[704px] bg-gradient-to-b from-[rgba(159,232,112,0)] to-[#9fe870] to-[43.75%]"
            data-node-id="0:388"
          />

          {/* Globe Wireframe Graphic */}
          <div
            className="pointer-events-none absolute left-[-262px] top-[593px] h-[780px] w-[1244px] mix-blend-luminosity"
            data-node-id="0:389"
          >
            <Image
              src={heroData.phoneAssets.globeGraphicSrc}
              alt=""
              width={1244}
              height={780}
              unoptimized
              className="absolute left-[-6.29%] top-0 h-full w-[112.57%] max-w-none"
            />
          </div>

          {/* 17 Circular Currency / Country Flags */}
          {heroData.flags.map((flag) => (
            <div
              key={flag.id}
              className="absolute size-[80px]"
              style={{ left: `${flag.leftPx}px`, top: `${flag.topPx}px` }}
            >
              <Image
                src={flag.src}
                alt={flag.name}
                width={80}
                height={80}
                unoptimized
                className="size-[80px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
