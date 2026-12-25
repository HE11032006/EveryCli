"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { docsFlat } from "@/lib/site"
import { docsNavCopy } from "@/lib/locale"
import { useChrome, useLocale } from "@/components/locale-provider"

interface DocPageProps {
  eyebrow: string
  title: string
  description: string
  href: string
  children: React.ReactNode
}

export function DocPage({ eyebrow, title, description, href, children }: DocPageProps) {
  const t = useChrome()
  const locale = useLocale()
  const titles = docsNavCopy[locale]
  const index = docsFlat.findIndex((i) => i.href === href)
  const prev = index > 0 ? docsFlat[index - 1] : null
  const next = index >= 0 && index < docsFlat.length - 1 ? docsFlat[index + 1] : null

  return (
    <article className="mx-auto max-w-3xl">
      <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.14em] text-[#FA4747]">
        {eyebrow}
      </p>

      <h1 className="font-headline text-[40px] leading-[1.15] tracking-tight text-[#F5F3F2] text-balance sm:text-[48px]">
        {title}
      </h1>
      <p className="mt-4 text-[20px] leading-8 text-[#C9C5C2] text-pretty">{description}</p>
      <div data-doc-content className="doc-content mt-8 flex flex-col gap-6">{children}</div>

      <div className="mt-14 grid grid-cols-1 gap-3 pt-7 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.href}
            className="group flex min-h-24 flex-col gap-1 rounded-xl border border-white/12 p-4 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
          >
            <span className="flex items-center gap-1.5 text-[13px] uppercase tracking-widest text-[#A6A3A0]">
              <ArrowLeft size={12} strokeWidth={2} /> {t.previous}
            </span>
            <span className="text-[16px] font-medium text-[#F5F3F2]">{titles[prev.href as keyof typeof titles] ?? prev.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={next.href}
            className="group flex min-h-24 flex-col gap-1 rounded-xl border border-white/12 p-4 text-right transition-colors hover:border-white/25 hover:bg-white/[0.04] sm:items-end"
          >
            <span className="flex items-center gap-1.5 text-[13px] uppercase tracking-widest text-[#A6A3A0]">
              {t.next} <ArrowRight size={12} strokeWidth={2} />
            </span>
            <span className="text-[16px] font-medium text-[#F5F3F2]">{titles[next.href as keyof typeof titles] ?? next.title}</span>
          </Link>
        ) : null}
      </div>
    </article>
  )
}
