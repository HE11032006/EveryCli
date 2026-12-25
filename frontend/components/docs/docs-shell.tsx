"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { DocsTableOfContents } from "@/components/docs/docs-table-of-contents"
import { useChrome } from "@/components/locale-provider"
import { BrandMark } from "@/components/brand-mark"

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const t = useChrome()

  return (
    <div className="w-full">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 overflow-y-auto bg-[#0B0B0D] px-6 py-6 lg:block xl:w-80 xl:px-8">
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <BrandMark className="h-10 w-10" />
          <span className="font-headline text-[20px] font-bold tracking-tight text-[#F5F3F2]">EveryCli</span>
        </Link>
        <DocsSidebar />
      </aside>

      <div className="flex min-h-[calc(100vh-1px)] lg:pl-72 xl:pl-80">
        <div className="min-w-0 flex-1 px-6 pb-10 pt-6 sm:px-10 lg:px-14 lg:pt-10">
          <Link href="/" className="mb-8 inline-flex items-center gap-2.5 lg:hidden">
            <BrandMark className="h-7 w-7" />
            <span className="font-headline text-[18px] font-bold tracking-tight text-[#F5F3F2]">EveryCli</span>
          </Link>
          {children}
        </div>
        <DocsTableOfContents />
      </div>

      <div className="fixed bottom-4 right-4 z-40 lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[#0B0B0D] px-4 py-2.5 text-[14px] font-medium text-[#F5F3F2]"
          aria-label={t.menu}
        >
          <Menu size={14} strokeWidth={2} />
          {t.menu}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto bg-[#0B0B0D] p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
                  <BrandMark className="h-7 w-7" />
                  <span className="font-headline text-[18px] font-bold text-[#F5F3F2]">EveryCli</span>
                </Link>
                <button onClick={() => setOpen(false)} aria-label={t.closeMenu} className="text-[#F5F3F2]">
                  <X size={16} strokeWidth={2} />
                </button>
              </div>
              <DocsSidebar onNavigate={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
