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
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold tracking-tight lg:text-5xl">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
