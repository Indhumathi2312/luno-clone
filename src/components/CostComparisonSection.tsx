import Image from "next/image";
import { comparisonData } from "@/data/comparison";

export function CostComparisonSection() {
  return (
    <section
      id="solutions"
      className="flex w-full flex-col bg-white lg:h-[900px] lg:flex-row"
      data-node-id="0:431"
    >
      {/* Left Half: 1.8% Metric & Latest Transactions Card */}
      <div className="relative h-[640px] w-full overflow-hidden bg-[#152023] sm:h-[720px] lg:h-full lg:flex-1">
        <Image
          src={comparisonData.metric.panelBgSrc}
          alt="Modern financial architecture interior"
          fill
          unoptimized
          className="object-cover"
          data-node-id="0:457"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#152023]/40 via-[#152023]/15 to-[#152023]/35"
        />

        {/* 1.8% Metric Callout */}
        <div
          className="absolute left-[24px] top-[32px] flex w-[236px] flex-col items-start gap-[12px] sm:left-[56px] sm:top-[63px]"
          data-node-id="0:458"
        >
          <p
            className="w-full font-serif-display text-[96px] leading-[0.92] tracking-[-2px] text-[#9fe870] sm:text-[150px] sm:tracking-[-3px]"
            data-node-id="0:459"
          >
            {comparisonData.metric.value}
          </p>
          <p
            className="w-full text-center font-inter-tight text-[16px] leading-[1.2] tracking-[-0.32px] text-[#9fe870]"
            data-node-id="0:460"
          >
            {comparisonData.metric.caption}
          </p>
        </div>

        {/* Latest Transactions Floating Card */}
        <div
          className="absolute bottom-[32px] left-[20px] w-[calc(100%-40px)] max-w-[384px] bg-white p-3.5 sm:bottom-[48px] sm:left-[56px] sm:p-[16px] lg:bottom-auto lg:top-[572px]"
          data-node-id="0:461"
        >
          <div className="flex w-full flex-col gap-[20px] sm:gap-[24px]">
            <h3
              className="font-inter-tight text-[18px] font-semibold leading-[26px] text-[#0a0a0a]"
              data-node-id="0:463"
            >
              {comparisonData.transactionsTitle}
            </h3>

            <div className="flex w-full flex-col gap-[18px] sm:gap-[24px]" data-node-id="0:465">
              {comparisonData.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex w-full items-center gap-[10px] sm:gap-[12px]"
                >
                  <div
                    className={`flex shrink-0 items-center justify-center rounded-[12px] bg-[#f5f5f5] ${tx.iconWrapperClass}`}
                  >
                    <Image
                      src={tx.iconSrc}
                      alt={tx.merchant}
                      width={Math.round(tx.iconWidth)}
                      height={Math.round(tx.iconHeight)}
                      unoptimized
                      style={{
                        width: `${tx.iconWidth}px`,
                        height: `${tx.iconHeight}px`,
                      }}
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-[2px]">
                    <p className="w-full truncate font-inter-tight text-[15px] font-semibold leading-[22px] text-[#0a0a0a] sm:text-[16px] sm:leading-[24px]">
                      {tx.merchant}
                    </p>
                    <div className="flex flex-wrap items-start gap-[4px] text-[11px] text-[#525252] sm:flex-nowrap sm:text-[12px]">
                      <span className="font-inter-tight leading-[18px] whitespace-pre">
                        {tx.cadence}
                      </span>
                      <span className="font-jakarta font-bold leading-[18px]">
                        ·
                      </span>
                      <span className="font-inter-tight leading-[18px] whitespace-nowrap">
                        {tx.nextDate}
                      </span>
                    </div>
                  </div>

                  <p className="shrink-0 text-right font-inter-tight text-[13px] font-medium leading-[22px] text-[#0a0a0a] whitespace-nowrap sm:text-center sm:text-[14px]">
                    {tx.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Half: Ascending Financial Cost Stair Chart */}
      <div
        className="relative flex w-full flex-col items-center justify-center bg-[#f5ffee] px-6 pb-[64px] pt-[48px] lg:h-full lg:flex-1 lg:px-[100px] lg:pb-[80px] lg:pt-[24px]"
        data-node-id="0:432"
      >
        <div className="relative flex w-full max-w-[520px] flex-col items-center gap-[48px] sm:gap-[60px] lg:gap-[80px]">
          <h2
            className="w-full max-w-[437px] text-center font-serif-display text-[36px] leading-[0.92] text-black sm:text-[45px]"
            data-node-id="0:433"
          >
            {comparisonData.chart.heading}
          </h2>

          <div
            className="flex w-full max-w-[440px] flex-col items-center gap-[24px]"
            data-node-id="0:434"
          >
            <div className="relative mt-[28px] flex h-[315px] w-full justify-center overflow-visible min-[375px]:h-[380px] min-[440px]:h-[435px] sm:mt-0 sm:h-[510.758px]">
              <div
                className="relative h-[510.758px] w-[440px] shrink-0 origin-top scale-[0.60] min-[375px]:scale-[0.72] min-[440px]:scale-[0.84] sm:scale-100"
                data-node-id="0:435"
              >
                {comparisonData.chart.bars.map((bar) => (
                  <div key={bar.id}>
                    <p
                      className="absolute font-serif-display text-[20px] leading-[0.92] text-black"
                      style={{
                        left: `${bar.leftPx}px`,
                        top: `${bar.topPx - 27}px`,
                      }}
                    >
                      {bar.label}
                    </p>
                    <div
                      className="absolute flex flex-col items-start"
                      style={{
                        left: `${bar.leftPx}px`,
                        top: `${bar.topPx}px`,
                        width: `${bar.widthPx}px`,
                        height: `${bar.heightPx}px`,
                      }}
                    >
                      <div className="h-[8.133px] w-full shrink-0 bg-[#152023]" />
                      <div
                        className={`w-full flex-1 bg-[#cfe8be] ${
                          bar.hasDashedRightBorder
                            ? "border-r-[0.813px] border-dashed border-[#9ebc8a]"
                            : ""
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p
              className="w-full max-w-[437px] font-inter-tight text-[16px] leading-[1.2] text-[#71796b]"
              data-node-id="0:451"
            >
              {comparisonData.chart.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
