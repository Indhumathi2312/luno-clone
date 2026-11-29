export interface AvatarItem {
  id: string;
  src: string;
  alt: string;
  leftPx: number;
}

export interface FlagBadgeItem {
  id: string;
  name: string;
  src: string;
  leftPx: number;
  topPx: number;
}

export const heroData = {
  headline: "Smarter Finance for a Secure Tomorrow",
  socialProofPrefix: "You and thousands",
  socialProofSuffix: "of others are building a smarter financial life.",
  subtitle:
    "We respect your time. Our platform helps you manage, grow, and protect your finances with clarity and confidence.",
  cta: {
    label: "Open an Account",
    href: "#solutions",
    iconSrc: "/assets/icons/chevron-right.svg",
  },
  avatars: [
    { id: "avatar-1", src: "/assets/avatars/avatar-1.png", alt: "Luno member 1", leftPx: 0 },
    { id: "avatar-2", src: "/assets/avatars/avatar-2.png", alt: "Luno member 2", leftPx: 23 },
    { id: "avatar-3", src: "/assets/avatars/avatar-3.png", alt: "Luno member 3", leftPx: 46 },
    { id: "avatar-4", src: "/assets/avatars/avatar-4.png", alt: "Luno member 4", leftPx: 69 },
    { id: "avatar-5", src: "/assets/avatars/avatar-5.png", alt: "Luno member 5", leftPx: 92 },
  ] satisfies AvatarItem[],
  phoneAssets: {
    phoneScreenSrc: "/assets/hero/phone-screen.jpg",
    strokeBodySrc: "/assets/phone/stroke-body.svg",
    lens1Src: "/assets/phone/lens-1.svg",
    lensSrc: "/assets/phone/lens.png",
    lineSrc: "/assets/phone/line.svg",
    globeGraphicSrc: "/assets/hero/globe-graphic.png",
  },
  flags: [
    { id: "switzerland", name: "Switzerland", src: "/assets/flags/switzerland.svg", leftPx: 411, topPx: 526 },
    { id: "republic-of-macedonia", name: "North Macedonia", src: "/assets/flags/republic-of-macedonia.svg", leftPx: 325, topPx: 524 },
    { id: "finland", name: "Finland", src: "/assets/flags/finland.svg", leftPx: 650, topPx: 623 },
    { id: "belgium", name: "Belgium", src: "/assets/flags/belgium.svg", leftPx: 572, topPx: 582 },
    { id: "japan", name: "Japan", src: "/assets/flags/japan.svg", leftPx: 494, topPx: 548 },
    { id: "malaysia", name: "Malaysia", src: "/assets/flags/malaysia.svg", leftPx: 78, topPx: 579 },
    { id: "indonesia", name: "Indonesia", src: "/assets/flags/indonesia.svg", leftPx: 8, topPx: 621 },
    { id: "south-korea", name: "South Korea", src: "/assets/flags/south-korea.svg", leftPx: 159, topPx: 548 },
    { id: "australia", name: "Australia", src: "/assets/flags/australia.svg", leftPx: 242, topPx: 530 },
    { id: "united-states", name: "United States", src: "/assets/flags/united-states.svg", leftPx: 604, topPx: 666 },
    { id: "netherlands", name: "Netherlands", src: "/assets/flags/netherlands.svg", leftPx: 534, topPx: 633 },
    { id: "brunei", name: "Brunei", src: "/assets/flags/brunei.svg", leftPx: 465, topPx: 611 },
    { id: "micronesia", name: "Micronesia", src: "/assets/flags/micronesia.svg", leftPx: 385, topPx: 594 },
    { id: "hong-kong", name: "Hong Kong", src: "/assets/flags/hong-kong.svg", leftPx: 301, topPx: 591 },
    { id: "uruguay", name: "Uruguay", src: "/assets/flags/uruguay.svg", leftPx: 215, topPx: 599 },
    { id: "singapore", name: "Singapore", src: "/assets/flags/singapore.svg", leftPx: 137, topPx: 623 },
    { id: "cambodia", name: "Cambodia", src: "/assets/flags/cambodia.svg", leftPx: 67, topPx: 664 },
  ] satisfies FlagBadgeItem[],
};
