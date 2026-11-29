export interface TransactionItem {
  id: string;
  merchant: string;
  cadence: string;
  nextDate: string;
  amount: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  iconWrapperClass: string;
}

export interface CostBarItem {
  id: string;
  label: string;
  heightPx: number;
  bodyHeightPx?: number;
  widthPx: number;
  leftPx: number;
  topPx: number;
  labelLeftPx: number;
  labelTopPx: number;
  labelWidthPx: number;
  hasDashedRightBorder: boolean;
}

export const comparisonData = {
  metric: {
    value: "1.8%",
    caption: "Based on aggregated user data over the last 12 months.",
    panelBgSrc: "/assets/features/panel-photo.jpg",
  },
  transactionsTitle: "Latest Transactions",
  transactions: [
    {
      id: "spotify",
      merchant: "Spotify",
      cadence: "Monthly  ",
      nextDate: "Next: 01 Sep 2025",
      amount: "-$70,57 USD",
      iconSrc: "/assets/brands/spotify.svg",
      iconWidth: 24,
      iconHeight: 24,
      iconWrapperClass: "p-[8px]",
    },
    {
      id: "amazon-prime",
      merchant: "Amazon Prime",
      cadence: "Monthly  ",
      nextDate: "Next: 08 Sep 2025",
      amount: "–$15.99 USD",
      iconSrc: "/assets/brands/amazon-prime.svg",
      iconWidth: 24.011,
      iconHeight: 26.69,
      iconWrapperClass: "size-[40px] p-[8px]",
    },
    {
      id: "gojek",
      merchant: "Gojek ",
      cadence: "Weekly",
      nextDate: "Next: 30 Sep 2025",
      amount: "–$32.09 USD",
      iconSrc: "/assets/brands/gojek.svg",
      iconWidth: 24,
      iconHeight: 24,
      iconWrapperClass: "p-[8px]",
    },
  ] satisfies TransactionItem[],
  chart: {
    heading: "Every day without financial planning costs you more",
    caption:
      "Small financial decisions compound over time. Without clear insights, the cost adds up faster than you realize.",
    bars: [
      {
        id: "bar-6500",
        label: "$6,500",
        heightPx: 90.277,
        bodyHeightPx: 82.144,
        widthPx: 88.651,
        leftPx: 0,
        topPx: 420.48,
        labelLeftPx: 140,
        labelTopPx: 615,
        labelWidthPx: 48,
        hasDashedRightBorder: true,
      },
      {
        id: "bar-4000",
        label: "$4000",
        heightPx: 208.207,
        widthPx: 88.651,
        leftPx: 87.84,
        topPx: 302.55,
        labelLeftPx: 228,
        labelTopPx: 494,
        labelWidthPx: 48,
        hasDashedRightBorder: true,
      },
      {
        id: "bar-2400",
        label: "$2,400",
        heightPx: 314.75,
        widthPx: 88.651,
        leftPx: 176.49,
        topPx: 196.01,
        labelLeftPx: 316,
        labelTopPx: 389,
        labelWidthPx: 48,
        hasDashedRightBorder: true,
      },
      {
        id: "bar-1200",
        label: "$1,200",
        heightPx: 367.616,
        widthPx: 88.651,
        leftPx: 265.14,
        topPx: 143.14,
        labelLeftPx: 405,
        labelTopPx: 336,
        labelWidthPx: 45,
        hasDashedRightBorder: true,
      },
      {
        id: "bar-500",
        label: "$500",
        heightPx: 510.758,
        widthPx: 87.024,
        leftPx: 352.98,
        topPx: 0,
        labelLeftPx: 493,
        labelTopPx: 195,
        labelWidthPx: 35,
        hasDashedRightBorder: false,
      },
    ] satisfies CostBarItem[],
  },
};
