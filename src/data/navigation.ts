export interface NavLinkItem {
  label: string;
  href: string;
  wideTracking?: boolean;
}

export interface LanguageOption {
  code: string;
  label: string;
  flagSrc: string;
}

export const navigationData = {
  brand: {
    name: "Luno",
    logomarkSrc: "/assets/nav/logomark.svg",
    href: "#home",
  },
  links: [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features", wideTracking: true },
    { label: "Solutions", href: "#solutions" },
    { label: "Resources", href: "#resources" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLinkItem[],
  languages: [
    { code: "ENG", label: "English (USD)", flagSrc: "/assets/flags/us-nav.svg" },
    { code: "EUR", label: "Europe (EUR)", flagSrc: "/assets/flags/netherlands.svg" },
    { code: "SGD", label: "Singapore (SGD)", flagSrc: "/assets/flags/singapore.svg" },
  ] satisfies LanguageOption[],
  cta: {
    label: "Get Started",
    href: "#contact",
    iconSrc: "/assets/icons/chevron-down.svg",
  },
};
