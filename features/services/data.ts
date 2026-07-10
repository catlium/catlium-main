import {
  Brush,
  Code2,
  Laptop,
  RefreshCcw,
  ServerCog,
  Search,
  Megaphone,
  Clapperboard,
} from "lucide-react"

import type { Service } from "./types"

export const services: Service[] = [
  {
    title: "Web Design",
    description:
      "Beautiful, responsive websites focused on user experience and brand identity.",
    icon: Brush,
  },
  {
    title: "Web Development",
    description:
      "Modern websites built for performance, scalability and long-term growth.",
    icon: Code2,
  },
  {
    title: "Custom Web Applications",
    description:
      "Business systems including HRMS, CMS, dashboards and internal portals.",
    icon: Laptop,
  },
  {
    title: "Website Redesign",
    description: "Transform outdated websites into modern digital experiences.",
    icon: RefreshCcw,
  },
  {
    title: "Deployment & Maintenance",
    description:
      "Hosting, monitoring, updates and continuous technical support.",
    icon: ServerCog,
  },
  {
    title: "SEO & Performance",
    description: "Improve visibility, speed and search engine rankings.",
    icon: Search,
  },
  {
    title: "Social Media Management",
    description:
      "Build your online presence with strategic content and engagement.",
    icon: Megaphone,
  },
  {
    title: "Creative Content",
    description:
      "Professional graphics and video production for digital marketing.",
    icon: Clapperboard,
  },
]
