"use client"

import { useRef } from "react"

import { useGSAP } from "@gsap/react"

import { gsap, initializeGsap } from "@/lib/gsap"

interface UseSectionAnimationOptions {
  start?: string
  once?: boolean
}

export function useSectionAnimation(
  animation: (timeline: gsap.core.Timeline, element: HTMLDivElement) => void,
  options: UseSectionAnimationOptions = {}
) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    initializeGsap()

    if (!ref.current) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: options.start ?? "top 75%",
        once: options.once ?? true,
      },
    })

    animation(timeline, ref.current)

    return () => {
      timeline.kill()
    }
  }, [])

  return ref
}
