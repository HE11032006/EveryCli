function headingId(children: React.ReactNode) {
  if (typeof children !== "string") return undefined
  return children
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function DocH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 id={headingId(children)} className="mt-6 scroll-mt-28 font-headline text-[26px] font-semibold tracking-tight text-[#F5F3F2]">
      {children}
    </h2>
  )
}

export function DocH3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-2 text-[18px] font-medium text-[#FA4747]">
      {children}
    </h3>
  )
}

export function DocP({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[18px] leading-8 text-[#C9C5C2] text-pretty">
      {children}
    </p>
  )
}

export function DocList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[18px] leading-8 text-[#C9C5C2]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FA4747]" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function DocCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[14px] text-[#F5F3F2]">
      {children}
    </code>
  )
}

export function DocNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border border-[#FA4747]/30 bg-[#FA4747]/10 p-4">
      <div className="text-[16px] leading-7 text-[#EDE9E7] text-pretty">
        {children}
      </div>
    </div>
  )
}

interface DocTableProps {
  head: string[]
  rows: React.ReactNode[][]
}

export function DocTable({ head, rows }: DocTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/12">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-white/12 bg-white/[0.04]">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[#F5F3F2]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-white/8 last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top text-[15px] text-[#C9C5C2]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
