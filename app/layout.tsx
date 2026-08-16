import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

import { SmoothScroll } from "@/components/animation"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar/navbar"
import { siteConfig } from "@/constants/site"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const defaultTitle = "CatLium | Catalyst for business"

const defaultDescription =
  "CatLium helps businesses establish, improve, and grow their digital presence through websites, custom web applications, SEO, and digital solutions."

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),

  title: {
    default: defaultTitle,
    template: "%s | CatLium",
  },

  description: defaultDescription,

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CatLium",
    title: defaultTitle,
    description: defaultDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navbar />

        <SmoothScroll>{children}</SmoothScroll>

        <Footer />
      </body>
    </html>
  )
}
