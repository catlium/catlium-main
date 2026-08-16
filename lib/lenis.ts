import Lenis from "lenis"

let lenis: Lenis | null = null

const readyListeners = new Set<(lenis: Lenis) => void>()

export function createLenis() {
  if (lenis) return lenis

  lenis = new Lenis({
    autoRaf: false,

    lerp: 0.08,

    smoothWheel: true,

    syncTouch: true,
  })

  readyListeners.forEach((listener) => listener(lenis as Lenis))
  readyListeners.clear()

  return lenis
}

export function getLenis() {
  return lenis
}

export function onLenisReady(listener: (lenis: Lenis) => void) {
  if (lenis) {
    listener(lenis)
    return () => undefined
  }

  readyListeners.add(listener)

  return () => {
    readyListeners.delete(listener)
  }
}
