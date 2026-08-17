import type { Metadata } from "next"

import { CtaBanner } from "@/components/marketing"
import { FaqSection } from "@/features/faq"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about CatLium's services, process, and how we work with clients.",
}

export default function FaqPage() {
  return (
    <>
      <FaqSection />

      <CtaBanner />
    </>
  )
}
