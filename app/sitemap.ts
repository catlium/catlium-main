import type { MetadataRoute } from "next"

import { siteConfig } from "@/constants/site"
import { services } from "@/features/services/data"
import { teamMembers } from "@/features/team/data"
import { projects } from "@/features/work/data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl

  const staticRoutes = [
    "",
    "/services",
    "/work",
    "/about",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }))

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
  }))

  const workRoutes = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
  }))

  const teamRoutes = teamMembers.map((member) => ({
    url: `${baseUrl}/team/${member.slug}`,
    lastModified: new Date(),
  }))

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...teamRoutes]
}
