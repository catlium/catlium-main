import type { Metadata } from "next"

import { notFound } from "next/navigation"

import { ServicePage } from "@/features/services"
import { getService, services } from "@/features/services/data"

interface ServicePageParams {
  params: Promise<{ service: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }))
}

export async function generateMetadata({
  params,
}: ServicePageParams): Promise<Metadata> {
  const service = getService((await params).service)

  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServiceDetailPage({ params }: ServicePageParams) {
  const service = getService((await params).service)

  if (!service) notFound()

  return <ServicePage service={service} />
}
