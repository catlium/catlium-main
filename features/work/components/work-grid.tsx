import { cn } from "@/lib/utils"

import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { projects } from "../data"
import { WorkCard } from "./work-card"

interface WorkGridProps {
  className?: string
}

export function WorkGrid({ className }: WorkGridProps) {
  return (
    <Section className={cn(className)}>
      <SectionHeader
        badge="Our Work"
        title="Projects That Show What We Build"
        description="A look at recent CatLium projects — custom business software for day-to-day operations and modern websites that build a strong digital presence."
      />

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}
