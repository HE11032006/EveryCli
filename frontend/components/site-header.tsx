"use client"

import { useState } from "react"
import Link from "next/link"
import { useChrome } from "@/components/locale-provider"
import { site } from "@/lib/site"
import { BrandMark } from "@/components/brand-mark"

export function SiteHeader({ active = "home" }: { active?: "home" | "docs" }) {
  const t = useChrome()
  const [open, setOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50 px-4 pt-4">
      <header className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#0B0B0D]/72 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-[18px]">
        <div className="flex h-[60px] items-center justify-between gap-4 px-4 sm:px-5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <BrandMark className="h-8 w-8 shrink-0" />
            <span className="font-headline text-[20px] font-bold tracking-tight text-[#F5F3F2]">EveryCli</span>
          </Link>

          <nav aria-label={t.home} className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.06] p-1 md:flex">
            <Link href="/#see-it-work" className="inline-flex min-h-9 items-center rounded-full px-4 text-[16px] font-medium text-[#A6A3A0] hover:bg-white/[0.08] hover:text-[#F5F3F2]">{t.navDemo}</Link>
            <Link href="/#how-it-compares" className="inline-flex min-h-9 items-center rounded-full px-4 text-[16px] font-medium text-[#A6A3A0] hover:bg-white/[0.08] hover:text-[#F5F3F2]">{t.navCompare}</Link>
            <Link href="/#what-you-get" className="inline-flex min-h-9 items-center rounded-full px-4 text-[16px] font-medium text-[#A6A3A0] hover:bg-white/[0.08] hover:text-[#F5F3F2]">{t.navWhat}</Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#F5F3F2] hover:bg-white/[0.12] sm:inline-flex"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            {active === "docs" ? (
              <Link href="/" className="hidden min-h-10 items-center rounded-full bg-[#F5F3F2] px-4 text-[16px] font-medium text-[#0B0B0D] hover:bg-white sm:inline-flex">{t.home}</Link>
            ) : (
              <Link href="/docs" className="hidden min-h-10 items-center rounded-full bg-[#F5F3F2] px-4 text-[16px] font-medium text-[#0B0B0D] hover:bg-white sm:inline-flex">{t.docs}</Link>
            )}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.08] text-[#F5F3F2] md:hidden"
              aria-expanded={open}
              aria-label={t.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="text-lg leading-none">{open ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div className="mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-2xl border border-white/10 bg-[#121215] p-3 shadow-lg md:hidden">
          <Link href="/#see-it-work" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[16px] text-[#F5F3F2] hover:bg-white/[0.06]">{t.navDemo}</Link>
          <Link href="/#how-it-compares" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[16px] text-[#F5F3F2] hover:bg-white/[0.06]">{t.navCompare}</Link>
          <Link href="/#what-you-get" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[16px] text-[#F5F3F2] hover:bg-white/[0.06]">{t.navWhat}</Link>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2.5 text-[16px] text-[#F5F3F2] hover:bg-white/[0.06]">Github</a>
          <Link href={active === "docs" ? "/" : "/docs"} onClick={() => setOpen(false)} className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#F5F3F2] px-4 font-medium text-[#0B0B0D]">
            {active === "docs" ? t.home : t.docs}
          </Link>
        </div>
      ) : null}
    </div>
  )
}
