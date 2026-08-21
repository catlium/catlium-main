import Link from "next/link"

import { ArrowLeft, Globe, Mail } from "lucide-react"

import { Badge } from "@/components/marketing/badge"
import { GlassCard } from "@/components/marketing/glass-card"
import { Section } from "@/components/marketing/section"

import type { TeamMember } from "../types"

interface MemberProfileProps {
  member: TeamMember
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function SocialIcon({ label }: { label: string }) {
  if (label.toLowerCase().includes("email")) {
    return <Mail className="size-4" />
  }

  return <Globe className="size-4" />
}

export function MemberProfile({ member }: MemberProfileProps) {
  const roleLine = [member.role, member.additionalRole]
    .filter(Boolean)
    .join(" · ")

  return (
    <Section className="pt-36 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to About CatLium
        </Link>

        <div className="mt-10 flex items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-3xl font-black text-primary">
            {initials(member.name)}
          </div>

          <div>
            <Badge>CatLium Team</Badge>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-balance md:text-5xl">
              {member.name}
            </h1>

            <p className="mt-2 text-xl font-medium text-primary">{roleLine}</p>
          </div>
        </div>

        <p className="mt-10 text-lg leading-8 text-muted-foreground">
          {member.summary}
        </p>

        <div className="mt-8 space-y-6">
          {member.bio.map((paragraph) => (
            <p key={paragraph} className="leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-5xl">
        <h2 className="text-3xl font-black tracking-tight">Skills</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {member.skillGroups.map((group) => (
            <GlassCard key={group.title} className="h-full p-8">
              <h3 className="text-xl font-bold tracking-tight">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {member.projects && member.projects.length > 0 && (
        <div className="mx-auto mt-20 max-w-5xl">
          <h2 className="text-3xl font-black tracking-tight">
            Selected Projects
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {member.projects.map((project) => (
              <GlassCard key={project.title} className="p-8">
                {project.category && (
                  <span className="inline-flex rounded-full border border-primary/15 bg-primary/8 px-3 py-1 text-xs font-medium text-primary">
                    {project.category}
                  </span>
                )}

                <h3 className="mt-4 text-xl font-bold tracking-tight">
                  {project.title}
                </h3>

                {project.description && (
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {member.socials.length > 0 && (
        <div className="mx-auto mt-20 max-w-5xl">
          <h2 className="text-3xl font-black tracking-tight">Connect</h2>

          <div className="mt-8 flex flex-wrap gap-4">
            {member.socials.map((social) => {
              const isMail = social.href.startsWith("mailto:")

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/50 px-5 py-3 text-sm font-medium transition-all hover:border-primary/30 hover:text-primary"
                >
                  <SocialIcon label={social.label} />

                  {social.label}
                </a>
              )
            })}
          </div>
        </div>
      )}
    </Section>
  )
}
