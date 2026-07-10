export function BackgroundGlow() {
  return (
    <>
      <div
        aria-hidden
        className="absolute top-0 left-0 -z-10 h-125 w-125 rounded-full bg-primary/20 blur-[140px]"
      />

      <div
        aria-hidden
        className="absolute top-40 right-0 -z-10 h-112.5 w-112.5 rounded-full bg-violet-500/20 blur-[150px]"
      />
    </>
  )
}
