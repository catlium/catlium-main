import type { LucideIcon } from "lucide-react"

export interface Service {
  slug: string
  title: string
  description: string
  summary: string
  icon: LucideIcon
  problem: string
  solution: string
  features: string[]
  relatedWork?: string[]
}
