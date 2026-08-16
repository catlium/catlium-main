"use client"

import Link from "next/link"

import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/constants/site"

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-60 bg-background transition-all duration-500 ${
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex h-20 items-center justify-between px-6">
        <h2 className="text-2xl font-bold">CatLium</h2>

        <Button variant="ghost" size="icon" onClick={onClose}>
          <X />
        </Button>
      </div>

      <nav className="flex flex-col px-8 pt-16">
        {siteConfig.navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="border-b py-6 text-3xl font-bold"
          >
            {item.title}
          </Link>
        ))}

        <Button
          size="lg"
          className="mt-12 h-14 rounded-full"
          render={<Link href="/contact" />}
        >
          Let&apos;s Talk
        </Button>
      </nav>
    </div>
  )
}
