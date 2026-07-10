export interface TechnologyItem {
  name: string
  icon: string
}

export interface TechnologyCategory {
  title: string
  description: string
  items: TechnologyItem[]
}
