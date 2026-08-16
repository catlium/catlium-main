export interface Project {
  slug: string
  title: string
  client: string
  category: string
  status: "ongoing" | "live" | "on-hold"
  summary: string
  challenge: string
  solution: string
  outcome: string
  link?: string
  tech?: string[]
}
