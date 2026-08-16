import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { processSteps } from "../data"

export function HowWeWork() {
  return (
    <Section>
      <SectionHeader
        badge="How We Work"
        title="A clear path from idea to growth"
        description="No mystery, no jargon. A simple process that keeps you informed and in control at every stage."
      />

      <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {processSteps.map((step) => (
          <GlassCard key={step.number} className="h-full p-8">
            <span className="text-4xl font-black text-primary/40">
              {step.number}
            </span>

            <h3 className="mt-6 text-xl font-bold tracking-tight">
              {step.title}
            </h3>

            <p className="mt-3 leading-7 text-muted-foreground">
              {step.description}
            </p>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
