import { cn } from "@/lib/utils"

import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { teamMembers } from "../data"
import { TeamCard } from "./team-card"

interface TeamGridProps {
  className?: string
}

export function TeamGrid({ className }: TeamGridProps) {
  return (
    <Section className={cn(className)}>
      <SectionHeader
        badge="The Team"
        title="Meet the people behind CatLium"
        description="The team building CatLium's websites, applications, and digital solutions."
      />

      <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <TeamCard key={member.slug} member={member} />
        ))}
      </div>
    </Section>
  )
}
