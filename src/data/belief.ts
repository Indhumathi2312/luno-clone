export interface PillarItem {
  title: string;
  description: string;
}

export interface CornerBlock {
  id: string;
  positionClass: string;
  heightClass: string;
}

export const beliefData = {
  eyebrow: "What We Believe",
  headline:
    "We believe smart financial decisions start with clarity, confidence, and the right support at every step.",
  pillars: [
    {
      title: "Vision",
      description:
        "To become a trusted financial partner that empowers individuals and businesses to achieve long-term financial security.",
    },
    {
      title: "Values",
      description:
        "We prioritize honesty and clarity in every financial decision, ensuring our users always understand and feel confident.",
    },
  ] satisfies PillarItem[],
  cornerBlocks: [
    {
      id: "top-left",
      positionClass: "left-0 top-0",
      heightClass: "h-[226px]",
    },
    {
      id: "top-right",
      positionClass: "right-0 top-0",
      heightClass: "h-[222px]",
    },
    {
      id: "bottom-left",
      positionClass: "left-[75px] top-[866px]",
      heightClass: "h-[226px]",
    },
    {
      id: "bottom-right",
      positionClass: "right-[75px] top-[866px]",
      heightClass: "h-[226px]",
    },
  ] satisfies CornerBlock[],
};
