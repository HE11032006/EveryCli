import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { DocsShell } from "@/components/docs/docs-shell"
import { LocaleProvider } from "@/components/locale-provider"

export const metadata: Metadata = {
  title: "Documentation EveryCli",
  description:
    "EveryCli documentation: installation, quick start, guides, CLI reference, code examples, and troubleshooting.",
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <div className="docs-app min-h-screen bg-[#0B0B0D] text-[#EDE9E7]">
        <DocsShell>{children}</DocsShell>
        <div className="lg:pl-72 xl:pl-80">
          <Footer />
        </div>
      </div>
    </LocaleProvider>
  )
}
