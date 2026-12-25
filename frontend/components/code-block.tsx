"use client"

import { useState } from "react"
import { useChrome } from "@/components/locale-provider"

interface CodeBlockProps {
  code: string
  label?: string
  shell?: boolean
}

export function CodeBlock({ code, label = "bash", shell = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const t = useChrome()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard not available
    }
  }

  const lines = code.split("\n")

  return (
    <div className="overflow-hidden rounded-xl border border-white/12 bg-[#121215]">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2">
        <span className="text-[12px] uppercase tracking-[0.08em] text-[#A6A3A0]">{label}</span>
        <button
          onClick={copy}
          className="ml-auto inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/16 bg-white/10 px-2.5 text-[13px] text-[#F5F3F2] hover:bg-white/18"
          aria-label={t.copy}
        >
          {copied ? t.copied : t.copy}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[14px] leading-6 text-[#EDE9E7]">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              {shell && <span className="mr-2 select-none text-[#FA4747]">$</span>}
              <span className="whitespace-pre">{line || " "}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
