import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { Section, SectionHeader } from "@/components/marketing"

import { projects } from "../work/data"

export function WorkPreview() {
  return (
    <Section>
      <SectionHeader
        badge="Selected Work"
        title="Real projects, real progress"
        description="A glimpse of what we're building for our clients — from custom internal systems to modern digital presence."
      />

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
          >
            <span className="inline-flex rounded-full border border-primary/15 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary">
              {project.category}
            </span>

            <h3 className="mt-8 text-2xl font-bold tracking-tight">
              {project.title}
            </h3>

            <p className="mt-4 flex-1 leading-7 text-muted-foreground">
              {project.summary}
            </p>

            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
              Read case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
        >
          View all work
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
