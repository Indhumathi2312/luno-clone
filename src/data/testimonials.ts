export interface TestimonialItem {
  id: string;
  quote: string;
  quoteFont: "serif" | "inter";
  authorName: string;
  authorSuffix?: string;
  subtitle: string;
  uppercaseAll: boolean;
  subtitleColor: string;
  portraitWidthPx: number;
  portraitBackground: string;
  portraitSrc: string;
  portraitAlt: string;
  maskSrc: string;
  maskPosition: string;
  cardHeightClass?: string;
}

export const testimonialsData = {
  headingLine1: "Trusted by ",
  headingLine2: "Thousands of Users",
  transferShowcase: {
    worldMapSrc: "/assets/testimonials/world-map.jpg",
    flagSrc: "/assets/flags/us-sent.svg",
    statusLabel: "Sent",
    amount: "1,100.00 USD",
  },
  arrowIconSrc: "/assets/icons/arrow-right.svg",
  gridVerticalSrc: "/assets/testimonials/grid-v.svg",
  gridHorizontalSrc: "/assets/testimonials/grid-h.svg",
  testimonials: [
    {
      id: "testimonial-1",
      quote:
        "“This app makes managing my finances simple and stress-free. Everything I need is in one place.”",
      quoteFont: "serif",
      authorName: "Isabelle Amara",
      authorSuffix: " (SCHOOL OF BOTS COO),",
      subtitle: "32.3K FOLLOWERS",
      uppercaseAll: false,
      subtitleColor: "#888787",
      portraitWidthPx: 244.682,
      portraitBackground: "#d9d9d9",
      portraitSrc: "/assets/testimonials/portrait-1.jpg",
      portraitAlt: "Portrait of Isabelle Amara",
      maskSrc: "/assets/testimonials/mask-1.svg",
      maskPosition: "-10.875px -23.16px",
    },
    {
      id: "testimonial-2",
      quote:
        "“Clear insights, easy to use, and really helps me plan my financial future with confidence.”",
      quoteFont: "serif",
      authorName: "SaRAH Reynolds",
      subtitle: "Financial Analyst",
      uppercaseAll: true,
      subtitleColor: "#878787",
      portraitWidthPx: 244.682,
      portraitBackground:
        "linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), linear-gradient(90deg, rgb(217, 217, 217) 0%, rgb(217, 217, 217) 100%)",
      portraitSrc: "/assets/testimonials/portrait-2.jpg",
      portraitAlt: "Portrait of Sarah Reynolds",
      maskSrc: "/assets/testimonials/mask-2.svg",
      maskPosition: "-10.875px -23.16px",
    },
    {
      id: "testimonial-3",
      quote:
        "“Weve used Manychat to generate over $65 milion in sales for digital product and ecommerce businesses.”",
      quoteFont: "inter",
      authorName: "Isabelle Amara",
      authorSuffix: " (SCHOOL OF BOTS COO),",
      subtitle: "32.3K FOLLOWERS",
      uppercaseAll: false,
      subtitleColor: "#888787",
      portraitWidthPx: 233,
      portraitBackground:
        "linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), linear-gradient(90deg, rgb(217, 217, 217) 0%, rgb(217, 217, 217) 100%)",
      portraitSrc: "/assets/testimonials/portrait-3.jpg",
      portraitAlt: "Portrait of Luno customer",
      maskSrc: "/assets/testimonials/mask-3.svg",
      maskPosition: "-10.875px -29.16px",
    },
  ] satisfies TestimonialItem[],
};
