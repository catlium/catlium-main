export function BackgroundGrid() {
  return (
    <div
      aria-hidden
      className="[background-image: linear-gradient(to_right,theme(colors.border/.08)_1px,transparent_1px), linear-gradient(to_bottom,theme(colors.border/.08)_1px,transparent_1px)] absolute inset-0 -z-20 mask-[radial-gradient(circle_at_center,black,transparent_90%)] bg-size-[48px_48px] opacity-30"
    />
  )
}
