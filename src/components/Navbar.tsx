"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navigationData } from "@/data/navigation";

export function Navbar() {
  const [selectedLang, setSelectedLang] = useState(navigationData.languages[0]);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-neutral-100/80 bg-white"
      data-node-id="0:341"
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-2 px-4 py-[16px] sm:px-[24px]">
        <Link
          href={navigationData.brand.href}
          className="flex shrink-0 items-center gap-[6px] lg:w-[226px]"
          data-node-id="0:344"
        >
          <span
            className="relative size-[33px] shrink-0 overflow-hidden rounded-[8.25px] border-[1.375px] border-[rgba(255,255,255,0.12)] shadow-[0px_2.063px_2.75px_-0.688px_rgba(42,42,42,0.14),0px_0.688px_0.688px_0px_rgba(42,42,42,0.08)]"
            data-node-id="0:345"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-[8.25px] bg-[#152023]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-[-1.38px_-16.38px_-16.38px_-1.38px]"
              style={{
                backgroundImage:
                  "linear-gradient(177.6140610211051deg, rgba(255, 255, 255, 0) 2%, rgba(255, 255, 255, 0.12) 98.167%)",
              }}
            />
            <span className="absolute left-1/2 top-1/2 h-[24.75px] w-[20.625px] -translate-x-1/2 -translate-y-1/2">
              <Image
                src={navigationData.brand.logomarkSrc}
                alt="Luno logomark"
                width={21}
                height={25}
                unoptimized
                className="h-full w-full object-contain"
              />
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_0.688px_rgba(0,0,0,0.2),inset_0px_2.063px_2.063px_0px_rgba(255,255,255,0.1),inset_0px_-2.063px_2.063px_0px_rgba(0,0,0,0.1)]"
            />
          </span>
          <span className="font-helvetica text-[22px] font-medium leading-[1.4] tracking-[-1px] text-[#060115] sm:text-[24px]">
            {navigationData.brand.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[16px] lg:flex"
          data-node-id="0:350"
        >
          {navigationData.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`px-[10px] font-inter-tight text-[16px] leading-[1.4] text-[#060115] transition-opacity hover:opacity-70 ${
                link.wideTracking ? "tracking-[0.2px]" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex h-[40px] shrink-0 items-center gap-2 sm:gap-[12px]">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-label="Select language"
              className="flex h-[36px] items-center justify-center gap-[6px] rounded-[12px] px-2 py-1 transition-colors hover:bg-neutral-100 sm:h-auto sm:gap-[8px] sm:px-[10px] sm:py-[4px]"
            >
              <Image
                src={selectedLang.flagSrc}
                alt={selectedLang.label}
                width={20}
                height={20}
                unoptimized
                className="size-[18px] shrink-0 rounded-full object-cover sm:size-[20px]"
              />
              <span className="font-helvetica text-[14px] font-medium leading-[1.4] text-[#060115] sm:text-[16px]">
                {selectedLang.code}
              </span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[168px] rounded-[12px] border border-neutral-200 bg-white p-1.5 shadow-lg">
                {navigationData.languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setSelectedLang(lang);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left text-[14px] font-inter-tight transition-colors ${
                      lang.code === selectedLang.code
                        ? "bg-[#f5ffee] font-medium text-[#113f19]"
                        : "text-[#060115] hover:bg-neutral-100"
                    }`}
                  >
                    <Image
                      src={lang.flagSrc}
                      alt={lang.label}
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] rounded-full object-cover"
                    />
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href={navigationData.cta.href}
            className="hidden h-[40px] items-center justify-center gap-[8px] rounded-[100px] bg-[#152023] py-[12px] pl-[16px] pr-[12px] transition-opacity hover:opacity-90 sm:flex"
            data-node-id="0:365"
          >
            <span className="font-inter-tight text-[16px] leading-[1.6] text-[#9fe870] whitespace-nowrap">
              {navigationData.cta.label}
            </span>
            <span className="flex size-[16px] shrink-0 items-center justify-center -rotate-90">
              <Image
                src={navigationData.cta.iconSrc}
                alt=""
                width={16}
                height={16}
                unoptimized
                className="size-[16px]"
              />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-[#060115] lg:hidden"
          >
            <span className="sr-only">Menu</span>
            {mobileMenuOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2 2L14 14M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                <path
                  d="M1 1.5H17M1 7H17M1 12.5H17"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-100 bg-white px-4 py-4 shadow-md sm:px-6 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {navigationData.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 font-inter-tight text-[16px] text-[#060115] transition-colors hover:bg-neutral-50"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href={navigationData.cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[100px] bg-[#152023] px-[16px] sm:hidden"
            >
              <span className="font-inter-tight text-[16px] font-medium text-[#9fe870]">
                {navigationData.cta.label}
              </span>
              <span className="flex size-[16px] shrink-0 items-center justify-center -rotate-90">
                <Image
                  src={navigationData.cta.iconSrc}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="size-[16px]"
                />
              </span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
