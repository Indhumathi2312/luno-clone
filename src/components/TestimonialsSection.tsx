"use client";

import Image from "next/image";
import { useState } from "react";
import { testimonialsData } from "@/data/testimonials";

const CARD_GAP_PX = 30.115;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = testimonialsData.testimonials.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Compute exact center offset for active card in the 2777.69px Figma carousel track
  const cardCentersPx = testimonialsData.testimonials.reduce<number[]>(
    (acc, card, index) => {
      const cardWidth = card.portraitWidthPx + 665.032;
      if (index === 0) {
        acc.push(cardWidth / 2);
      } else {
        const prevCard = testimonialsData.testimonials[index - 1];
        const prevWidth = prevCard.portraitWidthPx + 665.032;
        const prevStart = acc[index - 1] - prevWidth / 2;
        const currentStart = prevStart + prevWidth + CARD_GAP_PX;
        acc.push(currentStart + cardWidth / 2);
      }
      return acc;
    },
    [],
  );

  return (
    <section
      id="resources"
      className="flex w-full flex-col items-center gap-[60px] overflow-hidden bg-[#152023] px-[20px] pb-[40px] pt-[80px] sm:px-[60px]"
      data-node-id="0:501"
    >
      {/* Headline */}
      <h2
        className="max-w-[1255px] text-center font-serif-display text-[44px] leading-[0.92] text-[#9fe870] min-[380px]:text-[56px] sm:text-[88px] xl:text-[120px]"
        data-node-id="0:502"
      >
        <span className="block">{testimonialsData.headingLine1}</span>
        <span className="block">{testimonialsData.headingLine2}</span>
      </h2>

      {/* Green Transfer Showcase Box */}
      <div
        className="relative h-[360px] w-full max-w-[1320px] overflow-hidden bg-[#9fe870] sm:h-[548px]"
        data-node-id="0:503"
      >
        <div
          className="absolute left-1/2 top-[21px] h-[318px] w-[92%] max-w-[1150px] -translate-x-1/2 overflow-hidden rounded-[1000px] bg-[#7ec057] sm:h-[505px]"
          data-node-id="0:504"
        >
          <Image
            src={testimonialsData.transferShowcase.worldMapSrc}
            alt="Global payment network world map"
            fill
            unoptimized
            className="object-cover object-center"
          />
        </div>

        <div
          className="absolute left-1/2 top-1/2 flex w-[calc(100%-32px)] max-w-[419px] -translate-x-1/2 -translate-y-1/2 items-center justify-between rounded-[1000px] bg-white py-[6px] pl-[6px] pr-[16px] sm:top-[243px] sm:translate-y-0"
          data-node-id="0:505"
        >
          <div className="flex items-center gap-[8px]" data-node-id="0:506">
            <Image
              src={testimonialsData.transferShowcase.flagSrc}
              alt="United States"
              width={65}
              height={65}
              unoptimized
              className="size-[40px] shrink-0 rounded-full min-[380px]:size-[48px] sm:size-[65px]"
            />
            <span className="font-inter-tight text-[18px] font-semibold leading-[1.4] text-[#0a0a0a] min-[380px]:text-[22px] sm:text-[28px]">
              {testimonialsData.transferShowcase.statusLabel}
            </span>
          </div>

          <span className="font-inter-tight text-[16px] font-semibold leading-[1.4] text-[#0a0a0a] whitespace-nowrap min-[380px]:text-[20px] sm:text-[28px]">
            {testimonialsData.transferShowcase.amount}
          </span>
        </div>
      </div>

      {/* Carousel Track + Controls */}
      <div
        className="flex w-full flex-col items-center gap-[45px]"
        data-node-id="0:510"
      >
        {/* Desktop Carousel Track (exact 910px card geometry) */}
        <div className="relative hidden h-[333px] w-full lg:block">
          <div
            className="absolute left-1/2 top-0 flex h-[333px] items-start gap-[30.115px] transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${cardCentersPx[activeIndex]}px)`,
            }}
            data-node-id="0:511"
          >
            {testimonialsData.testimonials.map((item, idx) => (
              <article
                key={item.id}
                aria-hidden={idx !== activeIndex}
                className="flex h-full shrink-0 items-start"
              >
                {/* Left Portrait Frame */}
                <div
                  className="relative h-full shrink-0 overflow-hidden"
                  style={{
                    width: `${item.portraitWidthPx}px`,
                    background: item.portraitBackground,
                  }}
                >
                  <Image
                    src={item.portraitSrc}
                    alt={item.portraitAlt}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>

                {/* Right Quote Card */}
                <div className="relative flex h-full w-[665.032px] shrink-0 flex-col items-start justify-between overflow-hidden rounded-[20.076px] bg-white p-[30.115px]">
                  {/* Subtle 64px Grid Pattern matching Figma Mask */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #0a0a0a 1px, transparent 1px), linear-gradient(to bottom, #0a0a0a 1px, transparent 1px)",
                      backgroundSize: "64px 64px",
                    }}
                  />

                  <p
                    className={`relative z-10 w-full ${
                      item.quoteFont === "inter"
                        ? "font-inter text-[38px] tracking-[-1.14px]"
                        : "font-serif-display text-[42px] tracking-[-1.26px]"
                    } leading-[1.2] text-black`}
                  >
                    {item.quote}
                  </p>

                  <div
                    className={`relative z-10 flex w-[422.86px] flex-col gap-[10.038px] font-code text-[16px] leading-[1.2] tracking-[-0.48px] ${
                      item.uppercaseAll ? "uppercase" : ""
                    }`}
                  >
                    <p className="w-full text-black">
                      <span className="uppercase">{item.authorName}</span>
                      {item.authorSuffix && <span>{item.authorSuffix}</span>}
                    </p>
                    <p
                      className="w-full"
                      style={{ color: item.subtitleColor }}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Single Card View */}
        <div className="w-full max-w-[680px] lg:hidden">
          {(() => {
            const item = testimonialsData.testimonials[activeIndex];
            return (
              <article className="flex flex-col overflow-hidden rounded-[20px] bg-white sm:flex-row">
                <div
                  className="relative h-[240px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[220px]"
                  style={{ background: item.portraitBackground }}
                >
                  <Image
                    src={item.portraitSrc}
                    alt={item.portraitAlt}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative flex flex-col gap-8 p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #0a0a0a 1px, transparent 1px), linear-gradient(to bottom, #0a0a0a 1px, transparent 1px)",
                      backgroundSize: "48px 48px",
                    }}
                  />
                  <p
                    className={`relative z-10 ${
                      item.quoteFont === "inter"
                        ? "font-inter text-[26px]"
                        : "font-serif-display text-[30px]"
                    } leading-[1.2] tracking-[-0.8px] text-black`}
                  >
                    {item.quote}
                  </p>
                  <div
                    className={`relative z-10 flex flex-col gap-2 font-code text-[14px] leading-[1.2] tracking-[-0.4px] ${
                      item.uppercaseAll ? "uppercase" : ""
                    }`}
                  >
                    <p className="text-black">
                      <span className="uppercase">{item.authorName}</span>
                      {item.authorSuffix && <span>{item.authorSuffix}</span>}
                    </p>
                    <p style={{ color: item.subtitleColor }}>{item.subtitle}</p>
                  </div>
                </div>
              </article>
            );
          })()}
        </div>

        {/* Prev / Next Navigation Buttons */}
        <div
          className="flex items-center justify-end gap-[16px]"
          data-node-id="0:839"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-[47px] w-[52px] items-center justify-center rounded-[12px] bg-[#f3f3f3] px-[16px] py-[13px] transition-colors hover:bg-[#e5e5e5]"
            data-node-id="0:840"
          >
            <Image
              src={testimonialsData.arrowIconSrc}
              alt=""
              width={20}
              height={20}
              unoptimized
              className="size-[20px] rotate-180"
            />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-[47px] w-[52px] items-center justify-center rounded-[12px] bg-[#f3f3f3] px-[16px] py-[13px] transition-colors hover:bg-[#e5e5e5]"
            data-node-id="0:842"
          >
            <Image
              src={testimonialsData.arrowIconSrc}
              alt=""
              width={20}
              height={20}
              unoptimized
              className="size-[20px]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
