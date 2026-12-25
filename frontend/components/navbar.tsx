"use client"

import { useState } from "react"
import Link from "next/link"
import { Github, Menu, X } from "lucide-react"
import { site } from "@/lib/site"
import { BrandMark } from "@/components/brand-mark"

const NAV_LINKS = [
  { label: "Why", href: "/#why" },
  { label: "Features", href: "/#features" },
  { label: "Contribute", href: "/#contribute" },
  { label: "Docs", href: "/docs" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#f05243]/20 bg-[#0a0908]/55 backdrop-blur-xl">
      <nav className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/" className="group flex min-h-11 items-center gap-3">
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="text-[22px] font-semibold tracking-tight text-white">{site.name}</span>
          <span className="hidden h-4 w-px bg-white/15 xl:block" aria-hidden="true" />
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 xl:block">
            Rust · Offline · FR/EN
          </span>
        </Link>

        <div className="hidden h-full items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative flex h-full items-center text-[13px] text-white/55 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#f05243] after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 text-[13px] text-white/80 transition-colors hover:border-[#f05243]/40 hover:text-white sm:inline-flex"
          >
            <Github size={15} strokeWidth={1.75} />
            GitHub
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0a0908]/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm text-white/80 hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-white/80 hover:bg-white/[0.05] hover:text-white"
            >
              <Github size={15} />
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
