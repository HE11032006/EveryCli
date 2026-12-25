"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { useChrome, useLocale } from "@/components/locale-provider"

type Heading = { id: string; label: string }

export function DocsTableOfContents() {
  const pathname = usePathname()
  const locale = useLocale()
  const t = useChrome()
  const [headings, setHeadings] = useState<Heading[]>([])

  useEffect(() => {
    const updateHeadings = () => {
      const found = Array.from(document.querySelectorAll<HTMLElement>("[data-doc-content] h2[id]"))
        .map((heading) => ({ id: heading.id, label: heading.textContent?.trim() ?? "" }))
        .filter((heading) => heading.label)
      setHeadings(found)
    }

    const frame = window.requestAnimationFrame(updateHeadings)
    const timer = window.setTimeout(updateHeadings, 80)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [pathname, locale])

  if (headings.length === 0) return null

  return (
    <aside className="hidden w-56 shrink-0 px-6 py-10 xl:block">
      <div className="sticky top-10">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#A6A3A0]">{t.onThisPage}</p>
        <nav className="mt-4 flex flex-col gap-3" aria-label={t.onThisPage}>
          {headings.map((heading) => (
            <a key={heading.id} href={`#${heading.id}`} className="text-[14px] text-[#A6A3A0] transition-colors hover:text-[#F5F3F2]">
              {heading.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  )
}
