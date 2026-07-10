import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/8 px-4 py-2 text-sm font-medium text-primary backdrop-blur-md",
        className
      )}
    >
      <span className="h-2 w-2 rounded-full bg-primary" />

      {children}
    </div>
  )
}
