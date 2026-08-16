import Link from "next/link"

import { ArrowUpRight } from "lucide-react"

import type { TeamMember } from "../types"

interface TeamCardProps {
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

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl">
      <Link
        href={`/team/${member.slug}`}
        className="absolute inset-0 z-20"
        aria-label={member.name}
      />

      <div className="relative z-10 flex h-full flex-col items-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 text-3xl font-black text-primary">
          {initials(member.name)}
        </div>

        <h3 className="mt-6 text-2xl font-bold tracking-tight">
          {member.name}
        </h3>

        <p className="mt-2 font-medium text-primary">{member.role}</p>

        <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
          View profile

          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </article>
  )
}
