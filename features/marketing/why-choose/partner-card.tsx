"use client"

import { ArrowRight } from "lucide-react"

import { useSectionAnimation } from "@/hooks/use-section-animation"
import { GlassCard } from "@/components/marketing"

interface PartnerCardProps {
  icon: React.ElementType
  title: string
  description: string
}

export function PartnerCard({
  icon: Icon,
  title,
  description,
}: PartnerCardProps) {
  const ref = useSectionAnimation((tl) => {
    tl.from("[data-partner]", {
      y: 60,
      opacity: 0,
      duration: 0.8,
    })
  })

  return (
    <GlassCard
      ref={ref}
      className="group relative overflow-hidden rounded-4xl border p-10 lg:p-14"
    >
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 max-w-3xl">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Icon className="size-8" />
        </div>

        <h2 className="text-3xl font-bold lg:text-5xl">{title}</h2>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          {description}
        </p>

        <div className="mt-10 flex items-center gap-3 font-semibold text-primary">
          <span>You grow your business</span>

          <ArrowRight className="size-5" />

          <span>We&apos;ll handle the technology</span>
        </div>
      </div>
    </GlassCard>
  )
}
