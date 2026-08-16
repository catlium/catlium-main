import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { Section } from "@/components/marketing"

export function ValueProposition() {
  return (
    <Section>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-black tracking-tight text-balance md:text-5xl">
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

        <Link
          href="/about"
          className="mt-8 inline-flex items-center gap-2 font-medium text-primary transition-all hover:gap-3"
        >
          More about CatLium
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
