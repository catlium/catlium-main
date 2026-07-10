import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { ServicesGrid } from "./services-grid"

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        badge="Our Services"
        title="Digital Solutions That Help You Grow"
        description="From websites and custom web applications to SEO, deployment, and digital marketing, CatLium delivers end-to-end solutions designed to help businesses and organizations succeed online."
      />

      <ServicesGrid />
    </Section>
  )
}
