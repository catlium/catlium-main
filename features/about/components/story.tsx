import { Badge } from "@/components/marketing/badge"
import { Section } from "@/components/marketing/section"

import { story } from "../data"

export function Story() {
  return (
    <Section className="pt-36 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl space-y-8 text-center">
        <Badge>{story.badge}</Badge>

        <h1 className="text-4xl font-black tracking-tight text-balance md:text-6xl">
          {story.title}
        </h1>

        <div className="space-y-6">
          {story.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg leading-8 text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
