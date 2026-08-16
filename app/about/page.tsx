import type { Metadata } from "next"

import { CtaBanner } from "@/components/marketing"
import { HowWeWork, Story, WhoWeHelp } from "@/features/about"
import { WhyChoose } from "@/features/marketing/why-choose"
import { TeamGrid } from "@/features/team"
import { Technologies } from "@/features/technologies"

export const metadata: Metadata = {
  title: "About",
  description:
    "CatLium is a digital consultancy helping startups, SMEs, NGOs, and established businesses establish, improve, and grow their digital presence.",
}

export default function AboutPage() {
  return (
    <>
      <Story />

      <HowWeWork />

      <WhoWeHelp />

      <WhyChoose />

      <TeamGrid />

      <Technologies />

      <CtaBanner />
    </>
  )
}
