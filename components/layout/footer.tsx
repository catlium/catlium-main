import Link from "next/link"

import { siteConfig } from "@/constants/site"

import { SiteContainer } from "./site-container"

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <SiteContainer>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" className="text-xl font-semibold">
              Cat
              <span className="text-primary">Lium</span>
            </Link>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex gap-6">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="flex gap-5">
            {siteConfig.socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border/50 pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} CatLium. All rights reserved.
        </div>
      </SiteContainer>
    </footer>
  )
}
