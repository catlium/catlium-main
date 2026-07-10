import { cn } from "@/lib/utils"

interface HeadingProps {
  title: string
  description?: string
  centered?: boolean
  className?: string
}

export function Heading({
  title,
  description,
  centered = false,
  className,
}: HeadingProps) {
  return (
    <div
      className={cn(
        "space-y-6",
        centered && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <h2 className="text-4xl font-black tracking-tight text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="text-lg leading-8 text-muted-foreground md:text-xl">
          {description}
        </p>
      )}
    </div>
  )
}
