"use client"

import { Section, SectionHeader } from "@/components/marketing"
import { partner, features } from "./data"
import { FeatureCard } from "./feature-card"
import { PartnerCard } from "./partner-card"

export function WhyChoose() {
  return (
    <Section id="about" className="py-32">
      <div className="mx-auto flex max-w-7xl flex-col items-center">
        <SectionHeader
          badge="Why CatLium"
          title="We Build Technology So You Can Build Your Business."
          description="We don't just deliver websites or applications. We become your long-term technology partner, helping you launch faster, operate more efficiently, and grow with confidence."
        />

        <div className="mt-20 w-full">
          <PartnerCard {...partner} />
        </div>

        <div className="mt-10 grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </Section>
  )
}
