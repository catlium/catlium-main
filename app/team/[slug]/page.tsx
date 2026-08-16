import type { Metadata } from "next"

import { notFound } from "next/navigation"

import { MemberProfile } from "@/features/team"
import { getTeamMember, teamMembers } from "@/features/team/data"

interface TeamMemberPageParams {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }))
}

export async function generateMetadata({
  params,
}: TeamMemberPageParams): Promise<Metadata> {
  const member = getTeamMember((await params).slug)

  if (!member) return {}

  return {
    title: member.name,
    description: member.summary,
  }
}

export default async function TeamMemberPage({ params }: TeamMemberPageParams) {
  const member = getTeamMember((await params).slug)

  if (!member) notFound()

  return <MemberProfile member={member} />
}
