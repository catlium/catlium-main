import { Code2, Globe, Rocket } from "lucide-react"

export function HeroDashboard() {
  return (
    <div
      data-animate="image"
      className="hero-dashboard relative mx-auto w-full max-w-xl"
    >
      <div className="glass rounded-3xl p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>

          <Code2 size={20} className="text-primary" />
        </div>

        <div className="space-y-4">
          <div className="floating-card rounded-2xl border border-border bg-background/50 p-4">
            <div className="flex items-center gap-3">
              <Globe className="text-primary" />

              <div>
                <p className="font-medium">Modern Websites</p>

                <p className="text-sm text-muted-foreground">
                  Fast, scalable & SEO ready
                </p>
              </div>
            </div>
          </div>

          <div className="floating-card rounded-2xl border border-border bg-background/50 p-4">
            <div className="flex items-center gap-3">
              <Rocket className="text-primary" />

              <div>
                <p className="font-medium">Digital Growth</p>

                <p className="text-sm text-muted-foreground">
                  Strategy, SEO & support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
