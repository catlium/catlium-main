import { Badge } from "./badge"
import { Heading } from "./heading"

interface SectionHeaderProps {
  badge: string
  title: string
  description: string
}

export function SectionHeader({
  badge,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-8 text-center">
      <Badge>{badge}</Badge>

      <Heading centered title={title} description={description} />
    </div>
  )
}
