import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { Section, SectionHeader } from "@/components/marketing"

import { services } from "../services/data"

export function ServicesOverview() {
  const preview = services.slice(0, 6)

  return (
    <Section>
      <SectionHeader
        badge="Services"
        title="Digital solutions that help you grow"
        description="From websites and custom applications to SEO and digital marketing — practical technology built around your business goals."
      />

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((service) => {
          const Icon = service.icon

          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
            >
              <Icon className="size-7 text-primary" />

              <h3 className="mt-6 text-xl font-bold tracking-tight">
                {service.title}
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {service.summary}
              </p>
            </Link>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
        >
          View all services
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
