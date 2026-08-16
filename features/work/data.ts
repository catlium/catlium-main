import type { Project } from "./types"

// Case-study details (challenge, solution, outcome) are placeholders until
// the real project information is provided by CatLium. Nothing here is
// fabricated — please replace the placeholders with actual details.
export const projects: Project[] = [
  {
    slug: "ngo-management-system",
    title: "NGO Internal Management System",
    client: "Non-governmental organization",
    category: "Custom Web Application",
    status: "ongoing",
    summary:
      "A custom internal management system that gives an NGO one central platform for its day-to-day operations — replacing scattered spreadsheets and manual processes with a single, organized system built around how the organization actually works.",
    challenge:
      "Placeholder — challenge details to be provided by CatLium.",
    solution:
      "Placeholder — solution details to be provided by CatLium.",
    outcome:
      "Placeholder — outcome details to be provided by CatLium.",
  },

  {
    slug: "ngo-website",
    title: "NGO Website",
    client: "Non-governmental organization",
    category: "Website Design & Development",
    status: "ongoing",
    summary:
      "A modern website that gives an NGO a strong digital presence — telling its story, building credibility, and helping supporters and the communities it serves find it online.",
    challenge:
      "Placeholder — challenge details to be provided by CatLium.",
    solution:
      "Placeholder — solution details to be provided by CatLium.",
    outcome:
      "Placeholder — outcome details to be provided by CatLium.",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
