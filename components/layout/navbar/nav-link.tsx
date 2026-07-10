"use client"

import Link from "next/link"

import { cn } from "@/lib/utils"

interface NavLinkProps {
  title: string
  href: string
}

export function NavLink({ title, href }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative text-sm font-medium transition-colors",
        "hover:text-primary"
      )}
    >
      {title}

      <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
    </Link>
  )
}
