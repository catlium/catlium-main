import Link from "next/link"

import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

import type { Service } from "../types"

interface ServiceCardProps {
  service: Service
  featured?: boolean
}

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border/60 bg-card/50 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl",
        featured ? "p-10 lg:col-span-2 lg:row-span-2" : "p-8"
      )}
    >
      <Link
        href={`/services/${service.slug}`}
        className="absolute inset-0 z-20"
        aria-label={service.title}
      />

      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-7 w-7" />
          </div>

          <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
        </div>

        <div className="mt-8 flex-1">
          <h3
            className={cn(
              "font-bold tracking-tight",
              featured ? "text-3xl" : "text-2xl"
            )}
          >
            {service.title}
          </h3>

          <p
            className={cn(
              "mt-4 text-muted-foreground",
              featured ? "max-w-xl text-lg leading-8" : "leading-7"
            )}
          >
            {service.description}
          </p>
        </div>

        {featured && (
          <div className="mt-10">
            <span className="inline-flex rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              Most Requested Service
            </span>
          </div>
        )}
      </div>
    </article>
  )
}
