import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

import { SmoothScroll } from "@/components/animation"
import { Navbar } from "@/components/layout/navbar/navbar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "CatLium | Catalyzing Business Growth Through Technology",

  description:
    "CatLium helps businesses and organizations build modern digital solutions.",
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
      </body>
    </html>
  )
}
