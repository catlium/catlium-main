"use client"

import { useEffect } from "react"

import { createLenis } from "@/lib/lenis"
import { gsap, initializeGsap, ScrollTrigger } from "@/lib/gsap"

interface SmoothScrollProps {
  children: React.ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    initializeGsap()

    const lenis = createLenis()

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)

    lenis.on("scroll", ScrollTrigger.update)

    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)

      lenis.off("scroll", ScrollTrigger.update)

      lenis.destroy()
    }
  }, [])

  return children
}
