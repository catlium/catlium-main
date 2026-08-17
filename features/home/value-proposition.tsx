import Link from "next/link"

import { ArrowRight, Code2, Globe, TrendingUp } from "lucide-react"

import { Badge, GlassCard, Section } from "@/components/marketing"

const pillars = [
  {
    icon: Globe,
    title: "Websites",
    description:
      "Modern, fast, and designed to turn visitors into customers — built for your brand, your audience, and your business goals.",
  },
  {
    icon: Code2,
    title: "Applications",
    description:
      "Custom web applications built around your business processes — from internal tools to client-facing platforms.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description:
      "SEO, digital strategy, and long-term support that help your business attract, engage, and retain customers.",
  },
]

export function ValueProposition() {
  return (
    <Section>
      <div className="mx-auto max-w-4xl text-center">
        <Badge>About CatLium</Badge>

        <h2 className="mt-8 text-3xl font-black tracking-tight text-balance md:text-5xl">
          We help businesses{" "}
          <span className="text-gradient">
            establish, improve, and grow
          </span>{" "}
          their digital presence.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Startups, SMEs, NGOs, and established businesses trust CatLium for
          websites, custom applications, SEO, and digital solutions that
          actually move the business forward.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon

          return (
            <GlassCard key={pillar.title} className="p-8 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                <Icon className="size-7 text-primary" />
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight">
                {pillar.title}
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {pillar.description}
              </p>
            </GlassCard>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
        >
          More about CatLium
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
