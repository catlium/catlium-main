"use client"

import { useEffect, useState } from "react"

import { getLenis } from "@/lib/lenis"

export function useNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const lenis = getLenis()

    if (!lenis) return

    const handleScroll = ({ scroll }: { scroll: number }) => {
      setScrolled(scroll > 80)
    }

    lenis.on("scroll", handleScroll)

    return () => {
      lenis.off("scroll", handleScroll)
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
