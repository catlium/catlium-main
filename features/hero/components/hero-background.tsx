export function HeroBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-100 w-100 rounded-full bg-accent/20 blur-[120px]" />

      <div className="grid-background absolute inset-0 opacity-30" />
    </div>
  )
}
