import { Button } from "@/components/ui/button"
import { siteConfig } from "@/constants/site"

import { NavLink } from "./nav-link"

export function DesktopNav() {
  return (
    <div className="hidden items-center gap-8 lg:flex">
      <nav className="flex items-center gap-8">
        {siteConfig.navigation.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      <Button size="lg" className="rounded-full px-6">
        Start a Project
      </Button>
    </div>
  )
}
