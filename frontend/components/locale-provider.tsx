"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { chromeCopy, detectLocale, type Locale } from "@/lib/locale"

const LocaleContext = createContext<Locale>("en")

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")

  useEffect(() => {
    const next = detectLocale()
    setLocale(next)
    document.documentElement.lang = next
  }, [])

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}

export function useChrome() {
  const locale = useLocale()
  return chromeCopy[locale]
}
