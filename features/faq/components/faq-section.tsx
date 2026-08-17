import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"

import { faqItems } from "../data"
import { FaqItem } from "./faq-item"

export function FaqSection() {
  return (
    <Section className="pt-36 pb-24 md:pb-32">
      <SectionHeader
        badge="FAQ"
        title="Frequently asked questions"
        description="Answers to common questions about our services, process, and how we work with clients."
      />

      <div className="mx-auto mt-20 max-w-3xl">
        {faqItems.map((item) => (
          <FaqItem key={item.question} item={item} />
        ))}
      </div>
    </Section>
  )
}
