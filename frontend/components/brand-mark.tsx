export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <img
      src="/icon.png"
      alt=""
      className={`object-contain ${className}`}
      width={32}
      height={32}
    />
  )
}
