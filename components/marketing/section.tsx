import { cn } from "@/lib/utils"

interface SectionProps {
  id?: string
  className?: string
  children: React.ReactNode
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-hidden py-24 md:py-32", className)}
    >
      <div className="container-width relative z-10">{children}</div>
    </section>
  )
}
