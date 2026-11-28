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
      <div className="relative h-[680px] w-full flex-1 overflow-hidden lg:h-full">
        <Image
          src={comparisonData.metric.panelBgSrc}
          alt=""
          fill
          unoptimized
          className="object-cover"
          data-node-id="0:457"
        />

        {/* 1.8% Metric Callout */}
        <div
          className="absolute left-[24px] top-[40px] flex w-[236px] flex-col items-start gap-[12px] sm:left-[56px] sm:top-[63px]"
          data-node-id="0:458"
        >
          <p
            className="w-full font-serif-display text-[120px] leading-[0.92] tracking-[-3px] text-[#9fe870] sm:text-[150px]"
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
          className="absolute bottom-[40px] left-[24px] w-[calc(100%-48px)] max-w-[384px] bg-white p-[16px] sm:bottom-auto sm:left-[56px] sm:top-[572px]"
          data-node-id="0:461"
        >
          <div className="flex w-full flex-col gap-[24px]">
            <h3
              className="font-inter-tight text-[18px] font-semibold leading-[26px] text-[#0a0a0a]"
              data-node-id="0:463"
            >
              {comparisonData.transactionsTitle}
            </h3>

            <div className="flex w-full flex-col gap-[24px]" data-node-id="0:465">
              {comparisonData.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex w-full items-center gap-[12px]"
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

                  <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-[2px] whitespace-nowrap">
                    <p className="font-inter-tight text-[16px] font-semibold leading-[24px] text-[#0a0a0a]">
                      {tx.merchant}
                    </p>
                    <div className="flex items-start gap-[4px] text-[12px] text-[#525252]">
                      <span className="font-inter-tight leading-[18px] whitespace-pre">
                        {tx.cadence}
                      </span>
                      <span className="font-jakarta font-bold leading-[18px]">
                        ·
                      </span>
                      <span className="font-inter-tight leading-[18px]">
                        {tx.nextDate}
                      </span>
                    </div>
                  </div>

                  <p className="shrink-0 text-center font-inter-tight text-[14px] font-medium leading-[22px] text-[#0a0a0a] whitespace-nowrap">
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
        className="relative flex w-full flex-1 flex-col items-center justify-center bg-[#f5ffee] px-6 pb-[80px] pt-[48px] lg:h-full lg:px-[100px] lg:pt-[24px]"
        data-node-id="0:432"
      >
        <div className="relative flex w-full max-w-[520px] flex-col items-center gap-[60px] lg:gap-[80px]">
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
            <div className="w-full overflow-x-auto sm:overflow-visible">
              <div
                className="relative mx-auto h-[510.758px] w-[440px]"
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
