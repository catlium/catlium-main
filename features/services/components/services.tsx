import { cn } from "@/lib/utils"

import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { ServicesGrid } from "./services-grid"

interface ServicesProps {
  className?: string
}

export function Services({ className }: ServicesProps) {
  return (
    <Section id="services" className={cn(className)}>
      <SectionHeader
        badge="Our Services"
        title="Digital Solutions That Help You Grow"
        description="From websites and custom web applications to SEO, deployment, and digital marketing, CatLium delivers end-to-end solutions designed to help businesses and organizations succeed online."
      />

      <ServicesGrid />
    </Section>
  )
}
