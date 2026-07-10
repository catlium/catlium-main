"use client"

import { Icon } from "@iconify/react"

interface TechnologyItemProps {
  name: string
  icon: string
}

export function TechnologyItem({ name, icon }: TechnologyItemProps) {
  return (
    <div className="group flex flex-col items-center justify-center gap-4 rounded-3xl border border-border/60 bg-card/50 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl">
      <Icon
        icon={icon}
        width={48}
        className="transition-transform duration-300 group-hover:scale-110"
      />

      <span className="text-center text-sm font-medium">{name}</span>
    </div>
  )
}
