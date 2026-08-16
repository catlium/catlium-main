import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { audiences } from "../data"

export function WhoWeHelp() {
  return (
    <Section>
      <SectionHeader
        badge="Who We Help"
        title="Built for the way you work"
        description="From early-stage startups to established businesses and non-profits, we tailor our approach to your stage and your goals."
      />

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {audiences.map((audience) => (
          <GlassCard key={audience.title} className="h-full p-8">
            <h3 className="text-2xl font-bold tracking-tight">
              {audience.title}
            </h3>

            <p className="mt-3 leading-7 text-muted-foreground">
              {audience.description}
            </p>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
