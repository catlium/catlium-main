import Link from "next/link"

import { ArrowUpRight, CheckCircle2 } from "lucide-react"

import { Badge } from "@/components/marketing/badge"
import { CtaBanner } from "@/components/marketing/cta-banner"
import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"
import { getProject } from "@/features/work/data"

import type { Service } from "../types"

interface ServicePageProps {
  service: Service
}

export function ServicePage({ service }: ServicePageProps) {
  const relatedProjects = (service.relatedWork ?? [])
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined)

  return (
    <>
      <Section className="pt-36 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <Badge>Our Services</Badge>

          <h1 className="text-4xl font-black tracking-tight text-balance md:text-6xl">
            {service.title}
          </h1>

          <p className="text-lg leading-8 text-muted-foreground md:text-xl">
            {service.summary}
          </p>
        </div>
      </Section>

      <Section className="pt-0 pb-24 md:pb-32">
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard className="h-full p-8">
            <h2 className="text-2xl font-bold tracking-tight">The problem</h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {service.problem}
            </p>
          </GlassCard>

          <GlassCard className="h-full p-8">
            <h2 className="text-2xl font-bold tracking-tight">
              How we solve it
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {service.solution}
            </p>
          </GlassCard>
        </div>
      </Section>

      <Section className="pt-0 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight text-balance md:text-4xl">
            What&apos;s included
          </h2>

          <ul className="mt-10 space-y-5">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />

                <span className="text-lg leading-7 text-muted-foreground">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {relatedProjects.length > 0 && (
        <Section className="pt-0 pb-24 md:pb-32">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-black tracking-tight text-balance md:text-4xl">
              Related work
            </h2>

            <div className="mt-10 space-y-5">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-3xl border border-border/60 bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-xl"
                >
                  <div>
                    <p className="text-sm font-medium text-primary">
                      {project.category}
                    </p>

                    <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
                  </div>

                  <ArrowUpRight className="size-6 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      <CtaBanner
        title="Need this for your business?"
        description="Tell us where you are and where you want to go. We'll help you figure out the right technology and the right next step."
      />
    </>
  )
}
