"use client"

import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"

interface MobileNavProps {
  onOpen: () => void
}

export function MobileNav({ onOpen }: MobileNavProps) {
  return (
    <Button variant="ghost" size="icon" className="lg:hidden" onClick={onOpen}>
      <Menu className="size-6" />
    </Button>
  )
}
