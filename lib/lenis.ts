import Lenis from "lenis"

let lenis: Lenis | null = null

export function createLenis() {
  if (lenis) return lenis

  lenis = new Lenis({
    autoRaf: false,

    lerp: 0.08,

    smoothWheel: true,

    syncTouch: true,
  })

  return lenis
}

export function getLenis() {
  return lenis
}
