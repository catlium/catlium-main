import Link from "next/link"

import { Mail } from "lucide-react"

import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"
import { SectionHeader } from "@/components/marketing/section-header"
import { siteConfig } from "@/constants/site"

import { contactConfig } from "../data"
import { ContactForm } from "./contact-form"

export function Contact() {
  return (
    <Section className="pt-36 pb-24 md:pb-32">
      <SectionHeader
        badge="Contact"
        title="Let&apos;s start a conversation."
        description="Tell us where you are and where you want to go. We'll figure out the right technology and the right next step together — no pressure, no jargon."
      />

      <div className="mt-20 grid gap-6 lg:grid-cols-5">
        <GlassCard className="h-fit p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold tracking-tight">
            Contact information
          </h2>

          <div className="mt-6 space-y-4">
            <a
              href={`mailto:${contactConfig.email}`}
              className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-5 text-primary" />

              <span>{contactConfig.email}</span>
            </a>
          </div>

          <div className="mt-8 border-t border-border/50 pt-8">
            <h3 className="text-sm font-medium">Follow us</h3>

            <div className="mt-4 flex gap-5">
              {siteConfig.socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-8 text-sm leading-6 text-muted-foreground">
            Prefer email? Write to us at{" "}
            <a
              href={`mailto:${contactConfig.email}`}
              className="font-medium text-primary"
            >
              {contactConfig.email}
            </a>{" "}
            and we&apos;ll reply as soon as we can.
          </p>
        </GlassCard>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
