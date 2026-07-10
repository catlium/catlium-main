"use client"

import { GlassCard } from "@/components/marketing"
import { ArrowUpRight } from "lucide-react"

interface FeatureCardProps {
  icon: React.ElementType
  title: string
  description: string
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <GlassCard className="group h-full p-8">
      <div className="flex h-full flex-col">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-7" />
        </div>

        <h3 className="text-2xl font-semibold">{title}</h3>

        <p className="mt-4 flex-1 leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-8 flex items-center gap-2 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
          Learn More
          <ArrowUpRight className="size-4" />
        </div>
      </div>
    </GlassCard>
  )
}
