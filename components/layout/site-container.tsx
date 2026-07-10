import { cn } from "@/lib/utils"

interface SiteContainerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SiteContainer({
  className,
  children,
  ...props
}: SiteContainerProps) {
  return (
    <div
      {...props}
      className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)}
    >
      {children}
    </div>
  )
}
