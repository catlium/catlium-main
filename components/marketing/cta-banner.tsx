import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { GlassCard } from "./glass-card"
import { Section } from "./section"

interface CtaBannerProps {
  title?: string
  description?: string
}

export function CtaBanner({
  title = "Ready to grow your business?",
  description = "Tell us where you are and where you want to go. We'll help you figure out the right technology and the right next step.",
}: CtaBannerProps) {
  return (
    <Section>
      <GlassCard className="rounded-4xl p-10 text-center lg:p-16">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight text-balance md:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {description}
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-medium text-primary-foreground transition-all hover:bg-primary/80"
          >
            Let&apos;s Talk
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </GlassCard>
    </Section>
  )
}
