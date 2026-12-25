export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <img
      src="/icon.png?v=gear2"
      alt="EveryCli"
      className={`object-contain ${className}`}
      width={40}
      height={40}
    />
  )
}
