import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { GlassCard, Section, SectionHeader } from "@/components/marketing"

import { partner, features } from "../marketing/why-choose/data"

export function WhyChooseCompact() {
  const preview = features.slice(0, 3)

  return (
    <Section>
      <SectionHeader
        badge="Why CatLium"
        title={partner.title}
        description={partner.description}
      />

      <div className="mt-20 grid gap-6 md:grid-cols-3">
        {preview.map((feature) => {
          const Icon = feature.icon

          return (
            <GlassCard key={feature.title} className="h-full p-8">
              <Icon className="size-7 text-primary" />

              <h3 className="mt-6 text-xl font-bold tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {feature.description}
              </p>
            </GlassCard>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
        >
          More about CatLium
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
