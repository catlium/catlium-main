"use client"

import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { SiteContainer } from "@/components/layout/site-container"

import { HeroBackground } from "./hero-background"
import { HeroDashboard } from "./hero-dashboard"

import { useSectionAnimation } from "@/hooks/use-section-animation"

export function Hero() {
  const sectionRef = useSectionAnimation((tl, section) => {
    tl.from(section.querySelectorAll("[data-animate='badge']"), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power3.out",
    })
      .from(
        section.querySelectorAll("[data-animate='title']"),
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.3"
      )
      .from(
        section.querySelectorAll("[data-animate='description']"),
        {
          opacity: 0,
          y: 30,
          duration: 0.7,
        },
        "-=0.4"
      )
      .from(
        section.querySelectorAll("[data-animate='buttons']"),
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
        },
        "-=0.4"
      )
      .from(
        section.querySelectorAll("[data-animate='image']"),
        {
          opacity: 0,
          scale: 0.9,
          duration: 1,
        },
        "-=0.6"
      )
  })
  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-32"
    >
      <HeroBackground />

      <SiteContainer>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div
              data-animate="badge"
              className="hero-badge mb-6 inline-flex rounded-full border px-4 py-2 text-sm text-muted-foreground"
            >
              Digital Consultancy
            </div>

            <h1
              data-animate="title"
              className="hero-title text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              Catalyzing
              <span className="text-gradient"> Business Growth</span>
              Through Technology
            </h1>

            <p
              data-animate="description"
              className="hero-description mt-6 max-w-xl text-lg text-muted-foreground"
            >
              We help businesses and organizations build, modernize, and grow
              through websites, custom applications, SEO, and digital solutions.
            </p>

            <div
              data-animate="buttons"
              className="hero-actions mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#services"
                className="rounded-xl border px-6 py-3 font-medium"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <HeroDashboard />
        </div>
      </SiteContainer>
    </section>
  )
}
