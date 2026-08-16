import { Badge } from "@/components/marketing/badge"
import { CtaBanner } from "@/components/marketing/cta-banner"
import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"

import type { Project } from "../types"

interface CaseStudyProps {
  project: Project
}

export function CaseStudy({ project }: CaseStudyProps) {
  return (
    <>
      <Section className="pt-36 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <Badge>{project.category}</Badge>

          <h1 className="text-4xl font-black tracking-tight text-balance md:text-6xl">
            {project.title}
          </h1>

          <p className="text-lg leading-8 text-muted-foreground md:text-xl">
            {project.summary}
          </p>
        </div>
      </Section>

      <Section className="pt-0 pb-24 md:pb-32">
        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold tracking-tight">The challenge</h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {project.challenge}
            </p>
          </GlassCard>

          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold tracking-tight">Our approach</h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {project.solution}
            </p>
          </GlassCard>

          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold tracking-tight">The outcome</h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {project.outcome}
            </p>
          </GlassCard>
        </div>
      </Section>

      <CtaBanner
        title="Want something similar for your business?"
        description="Whether you need custom internal systems or a stronger digital presence, let's talk about what you're trying to achieve."
      />
    </>
  )
}
