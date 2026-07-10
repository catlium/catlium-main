import { TechnologyItem } from "./technology-item"

import type { TechnologyCategory as TechnologyCategoryType } from "../types"

interface TechnologyCategoryProps {
  category: TechnologyCategoryType
}

export function TechnologyCategory({ category }: TechnologyCategoryProps) {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h3 className="text-2xl font-bold tracking-tight">{category.title}</h3>

        <p className="mt-3 text-muted-foreground">{category.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {category.items.map((item) => (
          <TechnologyItem key={item.name} name={item.name} icon={item.icon} />
        ))}
      </div>
    </div>
  )
}
