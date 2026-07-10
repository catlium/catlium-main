"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"

import { useRef } from "react"

export function useHeroAnimation() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      })

      timeline
        .from(".hero-badge", {
          opacity: 0,
          y: 20,
          duration: 0.6,
        })

        .from(
          ".hero-title",
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
          },
          "-=0.3"
        )

        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.4"
        )

        .from(
          ".hero-actions",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.3"
        )

        .from(
          ".hero-dashboard",
          {
            opacity: 0,
            scale: 0.9,
            y: 40,
            duration: 1,
          },
          "-=0.5"
        )

      gsap.to(".floating-card", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    },
    {
      scope: container,
    }
  )

  return {
    container,
  }
}
