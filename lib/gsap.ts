import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let initialized = false

export function initializeGsap() {
  if (initialized || typeof window === "undefined") {
    return
  }

  gsap.registerPlugin(ScrollTrigger)

  initialized = true
}

export { gsap, ScrollTrigger }
