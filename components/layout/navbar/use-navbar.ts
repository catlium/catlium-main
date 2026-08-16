"use client"

import { useEffect, useState } from "react"

import { getLenis, onLenisReady } from "@/lib/lenis"

export function useNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let dispose: (() => void) | undefined

    const handleScroll = ({ scroll }: { scroll: number }) => {
      setScrolled(scroll > 80)
    }

    const lenis = getLenis()

    if (lenis) {
      lenis.on("scroll", handleScroll)

      dispose = () => lenis.off("scroll", handleScroll)
    } else {
      dispose = onLenisReady((readyLenis) => {
        readyLenis.on("scroll", handleScroll)

        dispose = () => readyLenis.off("scroll", handleScroll)
      })
    }

    return () => {
      dispose?.()
    }
  }, [])

  useEffect(() => {
    const lenis = getLenis()

    if (!lenis) return

    if (mobileOpen) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [mobileOpen])

  return {
    mobileOpen,
    setMobileOpen,
    scrolled,
  }
}
