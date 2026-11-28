export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  iconSrc: string;
  variant: "framed" | "full";
  innerClassName?: string;
}

export const footerData = {
  columns: {
    brand: "Luno",
    taglineShort: "Smart Finance, Made Simple",
    newsletterHeading: "Join our Newsletter",
  },
  newsletter: {
    placeholder: "Enter your email..",
    buttonLabel: "Subscribe",
    helperText:
      "Get practical money tips, financial insights, and updates to help you stay in control of your finances.",
  },
  displayQuote: "Clicked for control, stayed for financial clarity.",
  socials: [
    {
      id: "facebook",
      label: "Facebook",
      href: "#facebook",
      iconSrc: "/assets/social/facebook.svg",
      variant: "framed",
      innerClassName: "inset-[26.66%_35.3%_28.24%_37.25%]",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "#instagram",
      iconSrc: "/assets/social/instagram.svg",
      variant: "framed",
      innerClassName: "inset-[29.27%_29.28%_28.07%_28.04%]",
    },
    {
      id: "x",
      label: "X",
      href: "#x",
      iconSrc: "/assets/social/x.svg",
      variant: "framed",
      innerClassName: "left-[11.72px] top-[11.72px] size-[13.521px]",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "#linkedin",
      iconSrc: "/assets/social/linkedin.svg",
      variant: "full",
    },
  ] satisfies SocialLinkItem[],
  legal: {
    privacy: "Privacy Policy",
    copyright: "© Luno 2025. All rights reserved.",
    terms: "Term of service",
  },
};
