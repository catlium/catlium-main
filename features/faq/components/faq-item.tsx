"use client"

import { useState } from "react"

import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

import type { FaqItem as FaqItemType } from "../types"

interface FaqItemProps {
  item: FaqItemType
}

export function FaqItem({ item }: FaqItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-border/50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left"
      >
        <span className="text-lg font-bold tracking-tight">{item.question}</span>

        <ChevronDown
          className={cn(
            "size-5 shrink-0 text-muted-foreground transition-transform duration-300",
            open && "rotate-180"
          )}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-6 leading-7 text-muted-foreground">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}
