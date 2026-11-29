"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { footerData } from "@/data/footer";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "subscribed">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative flex w-full flex-col justify-between bg-white px-[24px] py-[40px] md:px-[80px] lg:h-[473px]"
      data-node-id="0:844"
    >
      {/* Top 4-column Metadata + Newsletter Row */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[32px] lg:flex-row lg:gap-[91px]">
        <p
          className="font-helvetica text-[16px] leading-[1.5] text-[#113f19] lg:flex-1"
          data-node-id="0:846"
        >
          {footerData.columns.brand}
        </p>

        <p
          className="font-inter-tight text-[16px] leading-[1.5] text-[#113f19] lg:w-[208px] lg:shrink-0"
          data-node-id="0:847"
        >
          {footerData.columns.taglineShort}
        </p>

        <p
          className="font-helvetica text-[16px] leading-[1.5] text-[#113f19] lg:flex-1"
          data-node-id="0:848"
        >
          {footerData.columns.newsletterHeading}
        </p>

        <div
          className="flex w-full shrink-0 flex-col items-start gap-[14px] lg:w-[406px]"
          data-node-id="0:849"
        >
          <form
            onSubmit={handleSubmit}
            className="flex w-full items-center justify-center gap-[10px] rounded-[1000px] border border-[#f1f1f1] bg-[#f3f3f3] p-[4px]"
            data-node-id="0:850"
          >
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "subscribed") setStatus("idle");
              }}
              placeholder={footerData.newsletter.placeholder}
              className="min-w-0 flex-1 bg-transparent px-[16px] font-inter-tight text-[16px] leading-[1.5] text-[#0a0a0a] placeholder:text-[#b2afb0] focus:outline-none"
              data-node-id="0:852"
            />
            <button
              type="submit"
              className="flex h-[44px] w-[108px] shrink-0 items-center justify-center rounded-[1000px] bg-[#152023] px-3 py-3 font-inter-tight text-[14px] font-medium leading-[1.5] text-[#9fe870] transition-opacity hover:opacity-90 sm:h-[48px] sm:w-[132px] sm:py-[16px] sm:pl-[16px] sm:pr-[8px] sm:text-[16px]"
              data-node-id="0:853"
            >
              {status === "subscribed"
                ? "Subscribed"
                : footerData.newsletter.buttonLabel}
            </button>
          </form>

          <p
            className="w-full font-inter-tight text-[14px] leading-[1.5] text-[#010c1a]"
            data-node-id="0:855"
          >
            {status === "subscribed"
              ? "Thanks for subscribing. Watch your inbox for our next financial update."
              : footerData.newsletter.helperText}
          </p>
        </div>
      </div>

      {/* Middle Display Tagline + Social Icons */}
      <div className="mx-auto my-10 flex w-full max-w-[1280px] flex-col items-start justify-between gap-8 lg:my-0 lg:flex-row lg:items-end lg:pb-[36px]">
        <p
          className="max-w-[599px] font-serif-display text-[40px] leading-[0.9] text-[#113f19] min-[380px]:text-[48px] sm:text-[64px] lg:mt-[-74px] lg:text-[80px]"
          data-node-id="0:861"
        >
          {footerData.displayQuote}
        </p>

        <div
          className="flex items-center justify-end gap-[17.391px]"
          data-node-id="0:862"
        >
          {footerData.socials.map((social) =>
            social.variant === "full" ? (
              <Link
                key={social.id}
                href={social.href}
                aria-label={social.label}
                className="relative size-[36.957px] shrink-0 transition-opacity hover:opacity-75"
              >
                <Image
                  src={social.iconSrc}
                  alt={social.label}
                  width={37}
                  height={37}
                  unoptimized
                  className="size-full"
                />
              </Link>
            ) : (
              <Link
                key={social.id}
                href={social.href}
                aria-label={social.label}
                className="relative size-[36.957px] shrink-0 rounded-[8.696px] border-[0.507px] border-[#e5e5e5] bg-white transition-colors hover:bg-neutral-50"
              >
                <span className={`absolute block ${social.innerClassName ?? ""}`}>
                  <Image
                    src={social.iconSrc}
                    alt={social.label}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </span>
              </Link>
            ),
          )}
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div
        className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4"
        data-node-id="0:856"
      >
        <Link
          href="#privacy"
          className="font-helvetica text-[16px] leading-[1.5] text-[#0a0a0a] transition-opacity hover:opacity-70"
          data-node-id="0:857"
        >
          {footerData.legal.privacy}
        </Link>
        <p
          className="font-helvetica text-[16px] leading-[1.5] text-[#0a0a0a]"
          data-node-id="0:859"
        >
          {footerData.legal.copyright}
        </p>
        <Link
          href="#terms"
          className="font-helvetica text-[16px] leading-[1.5] text-[#0a0a0a] transition-opacity hover:opacity-70"
          data-node-id="0:860"
        >
          {footerData.legal.terms}
        </Link>
      </div>
    </footer>
  );
}
