import { Section } from "@/components/marketing/section"
import { technologyCategories } from "../data"
import { TechnologyCategory } from "./technology-category"
import { SectionHeader } from "@/components/marketing/section-header"

export function Technologies() {
  return (
    <Section id="technologies">
      <SectionHeader
        badge="Technologies & Platforms"
        title="Modern Tools. Proven Results."
        description="We use industry-leading technologies, creative tools, and trusted platforms to build secure, scalable, and high-performing digital solutions for businesses and organizations."
      />

      <div className="mt-20 space-y-20">
        {technologyCategories.map((category) => (
          <TechnologyCategory key={category.title} category={category} />
        ))}
      </div>
    </Section>
  )
}
