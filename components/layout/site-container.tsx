import { cn } from "@/lib/utils"

interface SiteContainerProps {
  children: React.ReactNode
  className?: string
}

export function SiteContainer({ children, className }: SiteContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-10",
        className
      )}
    >
      {children}
    </div>
  )
}
