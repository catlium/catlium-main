export interface TeamMember {
  slug: string
  name: string
  role: string
  additionalRole?: string
  summary: string
  bio: string[]
  skillGroups: SkillGroup[]
  projects?: TeamProject[]
  socials: SocialLink[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface TeamProject {
  title: string
  category?: string
  description?: string
  technologies?: string[]
}

export interface SocialLink {
  label: string
  href: string
}
