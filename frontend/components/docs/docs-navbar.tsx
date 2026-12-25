"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { Search, X } from "lucide-react"
import { docsFlat } from "@/lib/site"
import { docsNavCopy } from "@/lib/locale"
import { useChrome, useLocale } from "@/components/locale-provider"

export function DocsSearch() {
  const t = useChrome()
  const locale = useLocale()
  const titles = docsNavCopy[locale]
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen(true)
      }
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    if (!open) return
    setQuery("")
    window.requestAnimationFrame(() => inputRef.current?.focus())
  }, [open])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const labeled = docsFlat.map((item) => ({
      ...item,
      label: titles[item.href as keyof typeof titles] ?? item.title,
    }))
    if (!term) return labeled.slice(0, 6)
    return labeled.filter((item) => `${item.label} ${item.href}`.toLowerCase().includes(term))
  }, [query, titles])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.searchDocs}
        className="flex h-11 w-full items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-3 text-left text-[15px] text-[#A6A3A0] transition-colors hover:border-white/25 hover:text-[#F5F3F2]"
      >
        <Search size={16} strokeWidth={1.75} />
        <span className="flex-1 truncate">{t.searchDocs}</span>
        <kbd className="hidden rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[#A6A3A0] sm:inline">Ctrl K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t.searchDocs} onMouseDown={() => setOpen(false)}>
          <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#121215] p-4 shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
            <div className="flex h-14 items-center gap-3 rounded-xl border border-white/12 bg-black/20 px-4">
              <Search size={18} className="text-[#A6A3A0]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-base text-[#F5F3F2] outline-none placeholder:text-white/35"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label={t.closeMenu} className="flex h-10 w-10 items-center justify-center text-[#A6A3A0] hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="pt-4">
              <p className="px-1 text-[12px] uppercase tracking-[0.14em] text-[#A6A3A0]">
                {query ? `${results.length} ${results.length === 1 ? t.result : t.results}` : t.documentation}
              </p>
              <div className="mt-3 max-h-[45vh] overflow-y-auto border-t border-white/10">
                {results.length > 0 ? results.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between gap-5 border-b border-white/10 px-4 py-4 transition-colors hover:bg-white/[0.045]">
                    <span className="text-[16px] text-[#EDE9E7]">{item.label}</span>
                    <span className="shrink-0 text-[12px] uppercase tracking-[0.12em] text-[#A6A3A0]">{t.docs}</span>
                  </Link>
                )) : (
                  <p className="px-4 py-8 text-[16px] text-[#A6A3A0]">{t.searchEmpty} “{query}”.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
