"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import GradientASCII from "@/components/GradientASCII"
import { Terminal } from "@/components/ui/terminal"
import { site } from "@/lib/site"

const installMethods = [
  {
    label: "Linux / macOS",
    badge: "bash",
    command: "curl -fsSL https://raw.githubusercontent.com/HE11032006/EveryCli/main/install.sh | bash",
  },
  {
    label: "Windows",
    badge: "pwsh",
    command: "irm https://raw.githubusercontent.com/HE11032006/EveryCli/main/install.ps1 | iex",
  },
]

const terminalCommands = [
  'everycli search "undo my last commit"',
  'everycli search "remove unused Docker images"',
  'everycli plan "remove unused Docker images safely"',
  "everycli list",
]

const terminalOutputs = {
  0: ["--> intent: undo last commit", "git reset --soft HEAD~1", "OK changes preserved in working tree"],
  1: ["--> intent: remove unused Docker images", "docker image prune -a", "OK reclaimed 1.84 GB"],
  2: ["--> Sentinel review", "command: docker image prune -a", "risk: medium - review before executing", "OK no command will be run"],
  3: ["local corpus: 3 entries", "my_git_alias  git: squash last 3 commits", "deploy_stg    rsync -avz ./dist user@server:/var/www", "ssh_keygen    ssh-keygen -t ed25519 -C \"me@example.com\""],
}

export function HeroSection() {
  const [activeMethod, setActiveMethod] = useState(0)
  const [copied, setCopied] = useState(false)
  const method = installMethods[activeMethod]

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(method.command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <GradientASCII
          colors={["#c12222", "#f39a9a", "#e97b7b", "#fa4747"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={19}
          density={0.52}
          glow={0}
          flicker={0.23}
          softness={0.73}
          flow={0.55}
          speed={0.4}
          variation={16}
          scrambleRadius={0.22}
          mouseInteraction={false}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0a0908]/80 to-transparent" aria-hidden="true" />
      <div className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-52" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,1.05fr)] lg:gap-12 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff7566]">
            Natural language for your terminal
          </p>
          <h1 className="max-w-3xl font-pixel text-5xl leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[5.4rem]">
            Describe the task.
            <span className="block text-white/45">Get the command.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            {site.description} Describe an intent, review the result, and stay in control of what runs.
          </p>

          <div className="mt-8 w-full max-w-xl rounded-2xl border border-white/15 bg-[#141416]/85 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <div role="tablist" aria-label="Installation platform" className="flex w-full gap-1 rounded-xl border border-white/10 bg-black/40 p-1 sm:w-auto">
              {installMethods.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={activeMethod === index}
                  onClick={() => {
                    setActiveMethod(index)
                    setCopied(false)
                  }}
                  className={`min-h-10 flex-1 rounded-lg px-3 text-[12px] transition-colors sm:flex-none sm:px-4 ${
                    activeMethod === index
                      ? "bg-white/10 text-white"
                      : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-3 rounded-xl border border-white/10 bg-black/55 px-3 py-3 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <span className="mb-2 inline-flex rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                  {method.badge}
                </span>
                <code className="block break-all font-mono text-[12px] leading-6 text-white/85">
                  <span className="mr-2 text-[#f05243]">$</span>
                  {method.command}
                </code>
              </div>
              <button
                type="button"
                onClick={copyCommand}
                aria-label={copied ? "Command copied" : `Copy ${method.label} install command`}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#161619] px-3 text-[12px] text-white/80 transition-colors hover:border-[#f05243]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f05243]"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/30">
            Self-contained releases · no Rust or Python required
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono uppercase tracking-[0.15em]">
            <Link href="/docs" className="group flex min-h-11 items-center gap-2 text-white transition-colors hover:text-[#ff7566]">
              Read the docs
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <span className="text-white/20">{`v${site.version}`}</span>
          </div>
        </div>

        <div className="relative lg:-translate-y-4">
          <div className="relative border border-white/10 bg-[#171314]/88 p-2 backdrop-blur-sm sm:p-3">
            <Terminal
              commands={terminalCommands}
              outputs={terminalOutputs}
              username="everycli"
              typingSpeed={38}
              delayBetweenCommands={900}
              initialDelay={700}
              enableSound={false}
              className="max-w-none px-0 text-[11px] sm:text-xs"
            />
          </div>
          <p className="mt-4 text-right font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
            local command discovery
          </p>
        </div>
      </div>
    </section>
  )
}
