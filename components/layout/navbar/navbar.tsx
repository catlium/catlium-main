"use client"

import { cn } from "@/lib/utils"

import { DesktopNav } from "./desktop-nav"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import { MobileNav } from "./mobile-nav"
import { useNavbar } from "./use-navbar"

export function Navbar() {
  const { scrolled, mobileOpen, setMobileOpen } = useNavbar()

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <div className="mx-auto flex justify-center">
          <div
            className={cn(
              "relative flex h-20 items-center justify-between",
              "navbar-transition",

              scrolled
                ? [
                    "w-[92%]",
                    "max-w-7xl",
                    "rounded-full",

                    "border border-white/10",

                    "bg-background/70",

                    "backdrop-blur-2xl",

                    "shadow-[0_20px_60px_rgba(0,0,0,.15)]",

                    "px-8",
                  ]
                : [
                    "w-full",
                    "max-w-screen-2xl",

                    "rounded-none",

                    "bg-transparent",

                    "border-transparent",

                    "px-8",
                  ]
            )}
          >
            {/* Glass Overlay */}
            <div
              className={cn(
                "rounded-inherit pointer-events-none absolute inset-0",
                scrolled && "bg-gradient-to-b from-white/10 to-white/5"
              )}
            />

            <div className="relative z-10 flex w-full items-center justify-between">
              <Logo />

              <DesktopNav />

              <MobileNav onOpen={() => setMobileOpen(true)} />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
