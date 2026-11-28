import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luno — Smarter Finance for a Secure Tomorrow",
  description:
    "Our platform helps you manage, grow, and protect your finances with clarity and confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Condensed:wght@400&family=Instrument+Serif&family=Inter:wght@400&family=Inter+Tight:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700&family=Source+Code+Pro:wght@400&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#060115]">
        {children}
      </body>
    </html>
  );
}
