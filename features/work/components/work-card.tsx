import Link from "next/link"

import { ArrowUpRight } from "lucide-react"

import type { Project } from "../types"

interface WorkCardProps {
  project: Project
}

export function WorkCard({ project }: WorkCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl">
      <Link
        href={`/work/${project.slug}`}
        className="absolute inset-0 z-20"
        aria-label={project.title}
      />

      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="inline-flex rounded-full border border-primary/15 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary">
            {project.category}
          </span>

          <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
        </div>

        <h3 className="mt-8 text-2xl font-bold tracking-tight">
          {project.title}
        </h3>

        <p className="mt-4 flex-1 leading-7 text-muted-foreground">
          {project.summary}
        </p>

        <p className="mt-8 text-sm font-medium text-primary">
          Read case study
        </p>
      </div>
    </article>
  )
}
