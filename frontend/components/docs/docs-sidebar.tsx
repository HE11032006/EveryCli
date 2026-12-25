"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { docsNav } from "@/lib/site"
import { chromeCopy, docsNavCopy } from "@/lib/locale"
import { useLocale } from "@/components/locale-provider"
import { DocsSearch } from "@/components/docs/docs-navbar"

const sectionKeys = ["navGetStarted", "navGuides", "navReference", "navExamples", "navHelp"] as const

export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const locale = useLocale()
  const titles = docsNavCopy[locale]
  const chrome = chromeCopy[locale]

  return (
    <nav aria-label={chrome.documentation} className="flex flex-col gap-7">
      <DocsSearch />
      {docsNav.map((section, index) => (
        <div key={section.label} className="flex flex-col gap-2">
          <p className="mb-1 text-[12px] font-medium uppercase tracking-[0.16em] text-[#A6A3A0]">
            {chrome[sectionKeys[index]]}
          </p>
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href
              const label = titles[item.href as keyof typeof titles] ?? item.title
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`block rounded-lg px-3 py-2 text-[15px] transition-colors ${
                      active
                        ? "bg-[#F5F3F2] font-medium text-[#0B0B0D]"
                        : "text-[#C9C5C2] hover:bg-white/[0.06] hover:text-[#F5F3F2]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
