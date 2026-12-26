"use client"

import Link from "next/link"
import { site } from "@/lib/site"
import { useChrome } from "@/components/locale-provider"
import { BrandMark } from "@/components/brand-mark"

export function Footer() {
  const t = useChrome()

  return (
    <footer className="bg-[#0B0B0D] pt-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 pb-12 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-5">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7 shrink-0" />
            <span className="font-headline text-[22px] font-semibold tracking-tight text-[#EDE9E7]">EveryCli</span>
          </Link>
          <p className="max-w-xs text-[16px] leading-6 text-[#A6A3A0]">{t.footerBlurb}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-7">
          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-medium text-[#EDE9E7]">{t.footerOnPage}</h3>
            <Link href="/#see-it-work" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.navDemo}</Link>
            <Link href="/#how-it-compares" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.navCompare}</Link>
            <Link href="/#what-you-get" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.navWhat}</Link>
            <Link href="/#get-everycli" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.footerGet}</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-medium text-[#EDE9E7]">{t.footerResources}</h3>
            <Link href="/docs" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.docs}</Link>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">GitHub</a>
            <a href={site.releases} target="_blank" rel="noopener noreferrer" className="text-[16px] text-[#A6A3A0] hover:text-[#EDE9E7]">{t.footerReleases}</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 pb-8 text-[#A6A3A0] sm:flex-row">
        <span className="text-[16px]">{t.footerCopyright}</span>
        <span className="text-[16px]">{t.footerFree}</span>
      </div>
    </footer>
  )
}
