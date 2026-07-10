"use client"

import Link from "next/link"
import { Menu } from "lucide-react"

import { siteConfig } from "@/constants/site"

import { SiteContainer } from "./site-container"

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <SiteContainer>
        <nav className="mt-5 flex items-center justify-between rounded-2xl border border-border/50 bg-background/60 px-5 py-3 backdrop-blur-xl">
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Cat
            <span className="text-primary">Lium</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu */}
          <button
            type="button"
            className="rounded-xl border border-border p-2 md:hidden"
          >
            <Menu size={20} />
          </button>
        </nav>
      </SiteContainer>
    </header>
  )
}
