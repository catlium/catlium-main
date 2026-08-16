import type { Metadata } from "next"

import { notFound } from "next/navigation"

import { CaseStudy } from "@/features/work"
import { getProject, projects } from "@/features/work/data"

interface CaseStudyPageParams {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: CaseStudyPageParams): Promise<Metadata> {
  const project = getProject((await params).slug)

  if (!project) return {}

  return {
    title: project.title,
    description: project.summary,
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageParams) {
  const project = getProject((await params).slug)

  if (!project) notFound()

  return <CaseStudy project={project} />
}
